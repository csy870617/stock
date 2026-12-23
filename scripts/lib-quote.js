// Yahoo 시세 1건 — '현재가'와 '마지막으로 끝난 정규장 종가'를 함께 돌려준다(update-quotes·daily-maintenance 공용).
//
// 왜 둘을 나누나(2026-10-08 점검): refresh-quotes 예약 실행이 GitHub 지연으로 '21:00 UTC' 분이 다음날
// 00~01시 UTC(한국 장중), '07:00 UTC' 분이 13~15시 UTC(미국 장중)에 돈다. regularMarketPrice 만 쓰면
// 그 시각의 장중가가 스냅샷(history.js)에 들어가고, 세션이 지수 인자 없이 snapshot.js 를 다시 돌리면
// '종가로 바뀐 종목 가격 + 장중 지수'가 한 스냅샷에 섞였다(10/8 KOSPI 기록 6,763 vs 실제 종가 6,626).
// 화면용 현재가(price)는 장중가 그대로 두고, 성과 기록용 close/closeDate 는 끝난 장의 종가만 쓴다.
//
// 반환: { price, date, prevClose, changePct, close, closeDate, inSession }
//   price·date     — regularMarketPrice 와 그 시각의 거래소 현지 날짜(장중이면 장중가)
//   prevClose      — 직전 거래일 종가(등락률 기준)
//   close·closeDate — 마지막으로 '끝난' 정규장 종가와 그 날짜(장중이면 전 거래일 종가)
//   inSession      — 지금 정규장이 열려 있거나 마감 직후 정산 중이면 true
const STALE_QUOTE_DAYS = 7;          // 이보다 오래된 시세(거래정지·상장폐지 심볼)는 거부
const SETTLE_SEC = 40 * 60;          // 마감 후 이 시간까지는 장중으로 본다(KRX 는 야후 end 06:00Z 뒤 06:30Z 동시호가 마감)
// 거의 24시간 거래하는 상품(원/달러 KRW=X·달러인덱스 DX-Y.NYB·WTI CL=F·금 GC=F) — 야후가 정규장을 현지 하루 전체(00:00~23:59,
// 원/달러는 런던·나머지는 뉴욕)로 준다. 정규장 길이로 알아본다(instrumentType 은 쓰지 않는다 — DX-Y.NYB 는 'INDEX'라 빠진다).
const ROUND_CLOCK_SEC = 20 * 3600;
// 외환·미국 선물(CME·ICE)의 주말 휴장 — 뉴욕 시각 금요일 17:00(주간 마감) ~ 일요일 17:00(외환 재개, CME 는 18:00). 서머타임은 Intl 이 맞춘다.
const FX_WEEK_CLOSE_MIN = 17 * 60 + 10;   // 금요일 17:10 ET 부터(마지막 체결이 봉에 들어갈 여유 10분)
const FX_WEEK_OPEN_MIN = 17 * 60;         // 일요일 17:00 ET 까지

// 거래소 현지 날짜(YYYY-MM-DD) — 봉마다 '그 시각'의 시간대 규칙(서머타임 포함)으로 센다(2026-11-07 감사 AUTO-4).
//   예전엔 지금의 gmtoffset 하나로 10년치를 셌다 — 서머타임이 끝나자 런던·뉴욕 자정에 찍힌 여름 봉(23:00Z·04:00Z)이 하루 앞으로
//   밀려 일요일 봉·일요일에 끝나는 주봉이 생겼다. 주식·지수·ETF 는 장중 시각에 찍혀 어느 방식으로 세도 같은 날짜다.
//   시간대 이름이 없거나 Intl 이 모르는 이름이면 예전처럼 gmtoffset 으로 센다. 15분 칸마다 한 번만 센다(시간대 차이는 15분의 배수).
const TZ_DAY = {};
function tzDay(tz) {
  if (Object.prototype.hasOwnProperty.call(TZ_DAY, tz)) return TZ_DAY[tz];
  let f = null;
  try {
    const dtf = new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" });
    const memo = new Map();
    f = (sec) => {
      const k = Math.floor(sec / 900);
      let d = memo.get(k);
      if (d === undefined) {
        const p = {};
        dtf.formatToParts(new Date(k * 900000)).forEach((x) => { p[x.type] = x.value; });
        d = p.year + "-" + p.month + "-" + p.day;
        memo.set(k, d);
      }
      return d;
    };
  } catch (_e) { f = null; }
  TZ_DAY[tz] = f;
  return f;
}
function exchangeDate(sec, meta) {
  const f = meta && meta.exchangeTimezoneName ? tzDay(meta.exchangeTimezoneName) : null;
  return f ? f(sec) : new Date((sec + ((meta && meta.gmtoffset) || 0)) * 1000).toISOString().slice(0, 10);
}
const isWeekendDate = (d) => { const w = new Date(d + "T00:00:00Z").getUTCDay(); return w === 0 || w === 6; };
function roundClock(meta) {
  const reg = meta && meta.currentTradingPeriod && meta.currentTradingPeriod.regular;
  return !!(reg && typeof reg.start === "number" && typeof reg.end === "number" && reg.end - reg.start >= ROUND_CLOCK_SEC);
}
const weekendTrades = (meta) => !!(meta && meta.instrumentType === "CRYPTOCURRENCY");   // 암호화폐는 주말에도 거래한다
let NY_CLOCK = null;
function fxWeekend(sec) {
  try {
    if (!NY_CLOCK) NY_CLOCK = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    const p = {};
    NY_CLOCK.formatToParts(new Date(sec * 1000)).forEach((x) => { p[x.type] = x.value; });
    const m = +p.hour * 60 + +p.minute;
    return p.weekday === "Sat" || (p.weekday === "Fri" && m >= FX_WEEK_CLOSE_MIN) || (p.weekday === "Sun" && m < FX_WEEK_OPEN_MIN);
  } catch (_e) { return false; }
}

// 지금 정규장이 열려 있으면(마감 후 정산 여유 포함) 그 장의 거래소 현지 날짜, 아니면 null
// 24시간 상품(2026-11-07 감사 AUTO-3·F4): ①마감 동시호가가 없어 정산 여유를 두지 않는다(야후 정규장 = 현지 하루가 끝나면 끝난 장)
// ②외환·선물 주말 휴장(뉴욕 금 17:10 ~ 일 17:00) 동안엔 진행 중인 장이 없다 — 예전엔 야후 정규장이 토요일 00:00Z(원/달러)·
// 05:00Z(뉴욕 자정)까지 이어져 그 사이 실행이 금요일 봉을 잘랐고, 주말에 다시 돌지 않아 금요일 값이 약 57시간 빠졌다(10/31~11/2).
// 평일 저녁(뉴욕 18:00 이후)에는 그대로 자른다 — 야후는 다음 거래일 장의 체결을 그날 봉에 섞어 두었다가 뉴욕 자정 뒤 공식 정산값으로
// 다시 쓴다(liquidity-flow 기록: 11/3 02:30Z 달러인덱스 11/2 봉 101.85 → 공식 101.75).
function openSessionDate(meta, nowMs) {
  const reg = meta && meta.currentTradingPeriod && meta.currentTradingPeriod.regular;
  if (!reg || typeof reg.start !== "number" || typeof reg.end !== "number") return null;
  const nowSec = (nowMs != null ? nowMs : Date.now()) / 1000;
  const h24 = roundClock(meta);
  if (!(nowSec >= reg.start && nowSec < reg.end + (h24 ? 0 : SETTLE_SEC))) return null;
  if (h24 && !weekendTrades(meta) && fxWeekend(nowSec)) return null;
  return exchangeDate(reg.start, meta);
}

// 차트 응답(result)에서 진행 중인 장의 미완성 일봉을 잘라낸다(제자리 수정, 잘라낸 봉 수 반환).
// 장중에 돈 실행이 미완성 봉으로 기술 신호·지표를 계산하면, 같은 asOf 아래 신호가 바뀌어 세션이 쓴
// techNote 와 어긋나고(2026-10-08 미국 18건) 2단계 이상이면 validate 가 커밋을 막는다.
// 24시간 상품(주말에 쉬는 것)은 끝에 붙은 '오늘(현지)보다 뒤 날짜' 봉과 '주말 날짜' 봉도 뺀다 — 다음 거래일 장이 미리 붙은 진행 중 봉이거나
// 야후의 주말 임시 봉이다(2026-10-24 원/달러 토요일 봉 O=H=L=C 1,325.40 — 그날 원/달러 기준일이 토요일로 찍혔다). 서머타임을 맞춘
// 날짜로 세면 네 상품 10년 일봉에 주말 날짜 봉은 하나도 없다(2026-11-07 확인).
function trimOpenBar(res, nowMs) {
  if (!res || !Array.isArray(res.timestamp) || !res.timestamp.length) return 0;
  const meta = res.meta || {};
  const sd = openSessionDate(meta, nowMs);
  const guard = roundClock(meta) && !weekendTrades(meta);
  if (!sd && !guard) return 0;
  const today = guard ? exchangeDate((nowMs != null ? nowMs : Date.now()) / 1000, meta) : null;
  const open = (d) => (sd && d >= sd) || (guard && (d > today || isWeekendDate(d)));
  let n = res.timestamp.length;
  while (n > 0 && open(exchangeDate(res.timestamp[n - 1], meta))) n--;
  const cut = res.timestamp.length - n;
  if (!cut) return 0;
  res.timestamp = res.timestamp.slice(0, n);
  const trimArrs = (o) => { if (o) Object.keys(o).forEach((k) => { if (Array.isArray(o[k])) o[k] = o[k].slice(0, n); }); };
  const ind = res.indicators || {};
  (ind.quote || []).forEach(trimArrs);
  (ind.adjclose || []).forEach(trimArrs);
  return cut;
}

async function yahooQuote(symbol, opts) {
  opts = opts || {};
  const nowSec = (opts.now != null ? opts.now : Date.now()) / 1000;
  const url = "https://query1.finance.yahoo.com/v8/finance/chart/" + encodeURIComponent(symbol) + "?interval=1d&range=5d";
  // 요청당 타임아웃 — 응답 지연으로 전체 갱신이 매달리지 않게(본문 수신까지 포함)
  const ctrl = new AbortController();
  const to = setTimeout(function () { ctrl.abort(); }, opts.timeoutMs || 8000);
  let j;
  try {
    const r = await fetch(url, { signal: ctrl.signal, headers: { "User-Agent": "Mozilla/5.0", "Accept": "application/json" } });
    if (!r.ok) throw new Error("HTTP " + r.status);
    j = await r.json();
  } finally {
    clearTimeout(to);
  }
  const res = j && j.chart && j.chart.result && j.chart.result[0];
  const m = res && res.meta;
  if (!m || typeof m.regularMarketPrice !== "number" || !isFinite(m.regularMarketPrice)) throw new Error("no price");
  // regularMarketTime 이 없으면 신선도를 판정할 수 없다 — 폐지·정지 심볼의 옛 시세가 필드 하나 빠졌다고 통과하지 않게 거부
  if (!m.regularMarketTime) throw new Error("no regularMarketTime (신선도 판정 불가)");
  const date = exchangeDate(m.regularMarketTime, m);
  const ageDays = (nowSec - m.regularMarketTime) / 86400;
  if (isFinite(ageDays) && ageDays > STALE_QUOTE_DAYS) throw new Error("stale quote (" + date + ", " + Math.round(ageDays) + "일 경과)");
  await fillPrevSessionClose(res, symbol, nowSec * 1000);   // 직전 장 일봉 종가가 비었으면 채운다(아래 함수 주석)

  // 일봉(거래소 현지 날짜, 종가 있는 것만)
  const ts = res.timestamp || [];
  const cl = (res.indicators && res.indicators.quote && res.indicators.quote[0] && res.indicators.quote[0].close) || [];
  const bars = [];
  // 일봉 종가는 float32 잔여(336.6700134277344)가 붙어 오므로 소수 4자리로 정리
  ts.forEach(function (t, i) { const c = cl[i]; if (typeof c === "number" && isFinite(c)) bars.push({ d: exchangeDate(t, m), c: Math.round(c * 10000) / 10000 }); });

  // 5일 일봉에서 빠진 거래일은 지난 차트 파일의 종가로 메운다(opts.prevBars — lib-bars). 이틀치 움직임이 '전일 대비'가 되지 않게
  if (opts.prevBars && opts.prevBars.length) {
    const have = {}; bars.forEach((b) => { have[b.d] = b.c; });
    const both = opts.prevBars.filter((p) => have[p.d]);
    if (both.length >= 2 && both.filter((p) => Math.abs(p.close / have[p.d] - 1) <= 0.006).length >= both.length * 0.7) {
      opts.prevBars.forEach((p) => { if (!have[p.d] && bars.length && p.d > bars[0].d && p.d < date) bars.push({ d: p.d, c: p.close }); });
      bars.sort((a, b) => (a.d < b.d ? -1 : 1));
    }
  }

  // 직전 거래일 종가 — price 날짜보다 앞선 마지막 일봉. 없으면 야후 previousClose
  let prevClose = null;
  for (let i = bars.length - 1; i >= 0; i--) { if (bars[i].d < date) { prevClose = bars[i].c; break; } }
  if (prevClose == null && typeof m.previousClose === "number" && isFinite(m.previousClose)) prevClose = m.previousClose;
  const changePct = prevClose && prevClose > 0 ? Math.round(((m.regularMarketPrice - prevClose) / prevClose) * 1000) / 10 : null;

  // 지금 정규장이 열려 있나 — currentTradingPeriod.regular 구간(+정산 여유) 안이면 장중
  const sessionDate = openSessionDate(m, nowSec * 1000);
  const inSession = !!sessionDate;
  let close = m.regularMarketPrice, closeDate = date;
  if (inSession) {
    // 진행 중인 장의 날짜보다 앞선 마지막 일봉 = 마지막으로 끝난 장
    close = null; closeDate = null;
    for (let i = bars.length - 1; i >= 0; i--) { if (bars[i].d < sessionDate) { close = bars[i].c; closeDate = bars[i].d; break; } }
    // meta 시각이 진행 중인 장보다 앞선 날이면 그 시세가 끝난 장의 확정 종가다 — 그 날 일봉 종가가 비어 있어도(야후 한국 지수,
    // fillLastClose 주석) 한 장 더 전의 종가로 밀리지 않게
    if (date < sessionDate && (!closeDate || date > closeDate)) { close = m.regularMarketPrice; closeDate = date; }
  }
  return { price: m.regularMarketPrice, date: date, prevClose: prevClose, changePct: changePct,
    close: close, closeDate: closeDate, inSession: inSession };
}

// 끝난 장의 마지막 일봉 종가가 비어 있으면(null) meta 의 확정 시세로 채운다(제자리 수정, 채웠으면 true).
// 야후 장기(1y·10y) 일봉은 한국 종목의 당일 종가를 몇 시간씩 null 로 두곤 한다(2026-10-08 15시 UTC
// 005930·^KS11 등 — 5d 범위엔 값이 있음). 그대로 두면 그 봉이 건너뛰어져 기준일(asOf)이 하루 뒤로 밀리거나,
// 다른 시장 봉이 asOf 를 끌어올려 '날짜는 오늘·한국 신호는 어제'가 된다. 그 봉의 장이 끝났고(그 날짜의 장이
// 진행 중이 아님) 날짜가 regularMarketTime 날짜와 같을 때만 채운다(장중 값으로 채우지 않는다). 그 뒤 날짜의 빈 봉
// (다음 장 자리)은 건너뛴다 — 비어 있어 어차피 지표 계산에서 빠진다.
function fillLastClose(res, nowMs) {
  if (!res || !Array.isArray(res.timestamp) || !res.timestamp.length) return false;
  const m = res.meta || {};
  // 장중이면 meta 시세가 진행 중인 장의 값이라 채우지 않는다 — 단 meta 시각이 진행 중인 장보다 앞선 날이면 그 시세는
  // 끝난 장의 확정 시세다. 야후 한국 지수는 다음 장이 열린 뒤에도 전날 확정 시세에 머물고 전날 일봉 종가는 비워 둔다
  // (2026-10-27 09:2x KST ^KS11·^KQ11 — 그대로 두면 장중 실행이 코스피·코스닥을 하루 전으로 되돌렸다).
  const sd = openSessionDate(m, nowMs);
  if (sd && !(m.regularMarketTime && exchangeDate(m.regularMarketTime, m) < sd)) return false;
  if (typeof m.regularMarketPrice !== "number" || !isFinite(m.regularMarketPrice) || !m.regularMarketTime) return false;
  const q = res.indicators && res.indicators.quote && res.indicators.quote[0];
  if (!q || !Array.isArray(q.close)) return false;
  const rd = exchangeDate(m.regularMarketTime, m);
  let i = res.timestamp.length - 1;
  // meta 날짜 뒤의 빈 봉(다음 장 자리 — 장 시작 무렵 생긴다)은 건너뛰고 meta 날짜의 봉을 찾는다
  while (i > 0 && q.close[i] == null && exchangeDate(res.timestamp[i], m) > rd) i--;
  if (q.close[i] != null || exchangeDate(res.timestamp[i], m) !== rd) return false;
  const px = m.regularMarketPrice;
  q.close[i] = px;
  // 다음 장이 열리기 전 meta 는 당일 고가·저가·거래량이 0 이다(코스피·코스닥 07시대 KST) — 0 을 그대로 채우면 저가 0 이 일목·ADX·스토캐스틱에
  // 들어가 같은 종가인데 신호가 한 단계 내려갔다가 다음 실행에서 되돌아왔다(2026-12-15~23 미국 마감 회차 7번 중 6번)
  if (Array.isArray(q.high)) q.high[i] = m.regularMarketDayHigh > 0 ? Math.max(m.regularMarketDayHigh, px) : px;
  if (Array.isArray(q.low)) q.low[i] = m.regularMarketDayLow > 0 ? Math.min(m.regularMarketDayLow, px) : px;
  if (Array.isArray(q.open) && q.open[i] == null) q.open[i] = px;
  if (Array.isArray(q.volume) && q.volume[i] == null && m.regularMarketVolume > 0) q.volume[i] = m.regularMarketVolume;
  const adj = res.indicators.adjclose && res.indicators.adjclose[0];
  if (adj && Array.isArray(adj.adjclose) && adj.adjclose[i] == null) adj.adjclose[i] = px;
  return true;
}

// 기준 장(장중이면 진행 중인 장, 아니면 meta 의 장) 바로 앞 일봉의 종가가 비어 있으면 range=1d 응답의 chartPreviousClose
// (= 그 앞 장의 확정 종가)로 채운다(제자리 수정, 채웠으면 true). 야후 한국 지수는 장이 끝난 뒤에도 그날 일봉 종가를 비워 두고,
// 다음 장이 열려 meta 가 새 장의 실시간 값으로 넘어가면 fillLastClose 로도 못 채운다 — 그대로 두면 장중 실행이 코스피·코스닥을
// 하루 전으로 되돌리고 quotes.js 종가일도 밀렸다(2026-10-27 09:02 KST ^KS11: 일봉 10/26 비어 있음, range=1d chartPreviousClose 5469.47).
// 비어 있을 때만 한 번 더 받는다.
async function prevCloseOf(symbol, timeoutMs) {
  if (typeof fetch !== "function") return null;
  const ctrl = new AbortController(), to = setTimeout(function () { ctrl.abort(); }, timeoutMs || 8000);
  try {
    const r = await fetch("https://query1.finance.yahoo.com/v8/finance/chart/" + encodeURIComponent(symbol) + "?interval=1d&range=1d",
      { signal: ctrl.signal, headers: { "User-Agent": "Mozilla/5.0", "Accept": "application/json" } });
    if (!r.ok) return null;
    const j = await r.json(), m = j && j.chart && j.chart.result && j.chart.result[0] && j.chart.result[0].meta;
    return m && typeof m.chartPreviousClose === "number" && isFinite(m.chartPreviousClose) && m.chartPreviousClose > 0 ? m.chartPreviousClose : null;
  } catch (_e) { return null; } finally { clearTimeout(to); }
}
async function fillPrevSessionClose(res, symbol, nowMs) {
  if (!res || !Array.isArray(res.timestamp) || !res.timestamp.length) return false;
  const m = res.meta || {}, off = m.gmtoffset || 0;
  // 한국 거래소와 미국 정규장 종목·지수만(미국도 전날 봉이 통째로 빈 날이 있었다 — 2026-12-23 저녁, 12-22 봉).
  // 선물·외환은 일요일 저녁 장 같은 빈 봉이 있어 '앞 장'으로 볼 수 없다
  const kr = m.exchangeTimezoneName ? m.exchangeTimezoneName === "Asia/Seoul" : off === 32400;
  if (!kr && !(m.exchangeTimezoneName === "America/New_York" && !roundClock(m))) return false;
  const q = res.indicators && res.indicators.quote && res.indicators.quote[0];
  if (!q || !Array.isArray(q.close) || !m.regularMarketTime) return false;
  const ref = openSessionDate(m, nowMs) || exchangeDate(m.regularMarketTime, m);
  // range=1d 의 '전 장'은 meta 의 장 기준이다 — meta 가 아직 앞 장에 머물러 있으면(그 값은 fillLastClose 가 채운다) 하루 더 앞 종가가 온다
  if (exchangeDate(m.regularMarketTime, m) !== ref) return false;
  let i = res.timestamp.length - 1;
  while (i >= 0 && exchangeDate(res.timestamp[i], m) >= ref) i--;
  if (i < 0 || q.close[i] != null) return false;
  const px = await prevCloseOf(symbol);
  if (px == null) return false;
  if (!kr) {   // 쉬는 날에 붙은 빈 봉이면 '전 장 종가'가 그 앞 봉의 종가와 같다 — 헛봉을 만들지 않는다
    let k = i - 1; while (k >= 0 && q.close[k] == null) k--;
    if (k >= 0 && Math.abs(q.close[k] / px - 1) < 1e-6) return false;
  }
  q.close[i] = px;
  ["open", "high", "low"].forEach(function (k) { if (Array.isArray(q[k]) && q[k][i] == null) q[k][i] = px; });
  const adj = res.indicators.adjclose && res.indicators.adjclose[0];
  if (adj && Array.isArray(adj.adjclose) && adj.adjclose[i] == null) adj.adjclose[i] = px;
  return true;
}

// 일봉을 '끝난 장' 기준으로 정리 — 진행 중인 장의 미완성 봉은 버리고, 끝난 장의 비어 있는 마지막 종가는 확정 시세로 채운다.
function settleDailyBars(res, nowMs) {
  const cut = trimOpenBar(res, nowMs);
  const filled = fillLastClose(res, nowMs);
  return { cut: cut, filled: filled };
}

module.exports = { yahooQuote, trimOpenBar, fillLastClose, fillPrevSessionClose, settleDailyBars, openSessionDate, exchangeDate, roundClock, STALE_QUOTE_DAYS };
