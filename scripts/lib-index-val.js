// 지수 PER·선행 PER·PBR 추정(2026-12-22 사용자 '지수를 선택했을 때 각 지수의 pbr과 per을 추정해서 표시해줘') — update-indices.js 가 매일 indices.js 의 val 로 쓴다.
//
// 왜 추정인가: 한국거래소 지수 PER·PBR 은 로그인이 필요하고 나스닥 종합·다우는 매일 공개되는 무료 값이 없다 → 구성 종목 값을 더해 직접 잰다.
//   코스피·코스닥·나스닥 종합 = 시가총액 합 ÷ (최근 4분기 순이익 합 | 예상 순이익 합 | 순자산 합). 순이익 합에는 적자 기업의 손실도 넣는다(거래소 방식).
//   다우 = 구성 30종목 주가 합 ÷ 주당순이익(주당순자산) 합 — 다우는 주가 가중 지수라서.
// 출처: 한국 = 네이버 증권 전 종목 목록(EPS 최근 4분기·PBR·상장주식수) + 상위 종목 통합(BPS·추정 EPS — FnGuide 올해 추정)
//       미국 = 네이버 지수 구성 종목(주식 종류별 시총) + 야후 시세 묶음(최근 4분기 EPS·다음 회계연도 예상 EPS·BPS)
// 빼는 종목: 한국은 우선주(코스피는 보통주 지수)·리츠만. 나스닥은 상장 1년 미만(상장 전 회계가 섞인다 — 2026-11 상장한 앤스로픽 하나가 PBR 을 6.9 → 8.1 로 바꿨다),
//   달러로 보고하지 않는 종목(EPS·BPS 통화가 섞인다), 순이익이 시총보다 크거나 순자산이 시총의 10배를 넘는 값(잦은 주식 병합으로 생긴 자료 오류 —
//   시총 0.1억 달러 회사가 순이익 278조 달러로 잡힌다). 한국은 이런 값이 실제 손실이라(코스닥 69종목 합 −1.7조원 = 결산 순이익 합과 같음) 빼지 않는다.
// 검산(2026-12-22): 야후가 주는 DIA PER 19.7·PBR 5.2, ONEQ PER 23.5(적자 기업 뺌)·PBR 6.4 — 이 계산은 다우 19.3·5.3, 나스닥 27.9(흑자만 23.8)·6.7. 코스피 7.1·1.29 는 EWY(MSCI 한국) 6.8·1.40 과 비슷하다.
// 값은 끝난 장의 종가 기준. 받기에 실패하거나 시총의 일정 비율을 못 덮으면 그 지수는 null(호출한 쪽이 이전 값을 그 날짜 그대로 남긴다).
"use strict";
const { execFile } = require("child_process");
const fs = require("fs"), os = require("os"), path = require("path");

const UA = "Mozilla/5.0", YEAR = 365 * 864e5;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const curl = (args) => new Promise((res) => execFile("curl", ["-s", "--max-time", "25", "-A", UA].concat(args), { maxBuffer: 64 << 20 }, (e, out) => res(e ? null : out)));
async function getJson(url, extra) {
  for (let i = 0; i < 3; i++) { const o = await curl((extra || []).concat([url])); try { return JSON.parse(o); } catch (_e) { /* 다시 */ } await wait(700 * (i + 1)); }
  return null;
}
async function mapLimit(items, limit, fn) {
  const out = new Array(items.length); let i = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } }));
  return out;
}
const num = (v) => { if (v == null || v === "") return null; const n = parseFloat(String(v).replace(/,/g, "")); return isFinite(n) ? n : null; };
const r2 = (v) => (v != null && isFinite(v) ? Math.round(v * 100) / 100 : null);
const pct = (v) => Math.round(v * 100);

// rows: [{cap, e, f, b, young}] — e·f·b 는 회사 전체 금액(시총과 같은 통화), 모르면 null. total = 지수에 드는 전체 시총
function aggregate(rows, total, minCov, trim) {
  const use = rows.filter((r) => r.cap > 0 && !r.young);
  const sum = (key, lim, only) => {
    let c = 0, v = 0;
    use.forEach((r) => { const x = r[key]; if (x == null || (trim && Math.abs(x) > r.cap * lim) || (only && !only(x))) return; c += r.cap; v += x; });
    return { ratio: v > 0 ? r2(c / v) : null, cov: total > 0 ? c / total : 0 };
  };
  const e = sum("e", 1), pos = sum("e", 1, (x) => x > 0), f = sum("f", 1), b = sum("b", 10);
  if (e.cov < minCov || b.cov < minCov) return null;
  return { per: e.ratio, perPos: pos.ratio, fper: f.cov >= Math.min(minCov, 0.6) ? f.ratio : null, pbr: b.ratio, cov: pct(Math.min(e.cov, b.cov)), fcov: pct(f.cov), n: use.length };
}

// ── 한국 ──
const KR_LIST = "https://stock.naver.com/api/domestic/market/stock/default?tradeType=KRX&marketType=ALL&orderType=marketSum&pageSize=100&startIdx=";
const KR_TOP = 200;   // 추정 EPS·BPS 를 종목 통합에서 직접 받는 코스피 종목 수(시총의 94%). 코스닥은 상위 150종목을 받아도 추정치가 시총의 29%뿐이라 선행 PER 을 내지 않는다
// ref = 그날(끝난 장) 삼성전자 확정 종가 — 목록의 현재가가 그날 값인지 전날 값인지 가른다
async function korea(ref) {
  const all = new Map();
  for (let p = 0; p < 48; p += 6) {
    const got = await Promise.all([0, 1, 2, 3, 4, 5].map((k) => getJson(KR_LIST + (p + k))));
    if (got.some((g) => !Array.isArray(g))) return null;   // 한 쪽이라도 빠지면 합계가 틀린다
    const before = all.size;
    got.forEach((g) => g.forEach((x) => all.set(x.itemcode, x)));
    if (all.size === before) break;
  }
  // 보통주만(코드 끝 0) — 리츠·외국주권·펀드(type)는 뺀다
  const list = [...all.values()].filter((x) => x.type === "ST" && /0$/.test(x.itemcode) && (x.sosok === "0" || x.sosok === "1"));
  if (list.length < 1500) return null;
  // 끝난 장 기준 — 장중·장 전 거래에 돌면 전날 종가로. 상태값(OPEN)만으로 고르면 넥스트레이드 애프터마켓(~20:00 KST) 동안도 OPEN 이라
  // 저녁 회차가 전날 종가로 계산하고 오늘 날짜를 붙였다(2026-12-23 18:14 KST: 코스피 +0.97%·코스닥 −0.86% 인 날 PER·PBR 이 전날과 모든 자리 같음)
  // → 그날 확정 종가(ref)를 알면 가까운 쪽을 쓴다.
  const lead = list.reduce((a, x) => (+x.marketSum > +a.marketSum ? x : a));
  const now_ = (x) => num(x.nowPrice), prevC = (x) => num(x.nowPrice) - (num(x.prevChangePrice) || 0);
  const sam = ref > 0 && list.find((x) => x.itemcode === "005930");
  const open = sam ? Math.abs(prevC(sam) / ref - 1) < Math.abs(now_(sam) / ref - 1)
    : lead.marketStatus === "OPEN" || lead.tradingSessionType === "PRE_MARKET";
  const px = open ? prevC : now_;
  const top = list.filter((x) => x.sosok === "0").sort((a, b) => b.marketSum - a.marketSum).slice(0, KR_TOP);
  const info = {};
  await mapLimit(top, 8, async (x) => {
    const j = await getJson("https://m.stock.naver.com/api/stock/" + x.itemcode + "/integration"), t = {};
    ((j && j.totalInfos) || []).forEach((y) => { t[y.code] = num(y.value); });
    if (j) info[x.itemcode] = { bps: t.bps, feps: t.cnsEps };
  });
  // 목록의 PBR 이 어느 종가로 나눈 값인지(대개 전날 종가 — 하루 늦게 바뀐다) 통합의 BPS 와 견줘 정한다
  const off = (f) => { const a = top.map((x) => { const i = info[x.itemcode], p = num(x.pbr); return i && i.bps > 0 && p > 0 ? Math.abs(f(x) / p / i.bps - 1) : null; }).filter((v) => v != null).sort((p, q) => p - q); return a.length ? a[a.length >> 1] : 9; };
  const base = off(prevC) <= off(now_) ? prevC : now_;
  const est = await getJson("https://m.stock.naver.com/api/stock/005930/finance/annual");
  const ep = (((est && est.financeInfo) || {}).trTitleList || []).find((t) => t.isConsensus === "Y");
  const fwd = ep ? String(ep.title).slice(0, 4) + "년 예상 실적" : "올해 예상 실적";
  const out = {};
  [["kospi", "0"], ["kosdaq", "1"]].forEach(([key, m]) => {
    let total = 0;
    const rows = list.filter((x) => x.sosok === m).map((x) => {
      const sh = num(x.listedStockCnt), p = px(x), i = info[x.itemcode] || {}, pb = num(x.pbr), eps = num(x.eps), cap = sh * p;
      const bps = i.bps != null ? i.bps : pb > 0 ? base(x) / pb : null;
      total += cap;
      return { cap, e: eps != null ? eps * sh : null, f: i.feps != null ? i.feps * sh : null, b: bps != null ? bps * sh : null };
    });
    const a = aggregate(rows, total, 0.8);
    if (a) out[key] = Object.assign(a, { fwd });
  });
  return out;
}

// ── 미국 ──
async function members(ix) {
  const out = new Map();
  for (let p = 1; p < 61; p += 6) {
    const got = await Promise.all([0, 1, 2, 3, 4, 5].map((k) => getJson("https://api.stock.naver.com/index/" + ix + "/enrollStocks?page=" + (p + k) + "&pageSize=100")));
    if (got.some((g) => !g || !Array.isArray(g.stocks))) return null;   // 한 쪽이라도 빠지면 합계가 틀린다
    got.forEach((g) => g.stocks.forEach((x) => out.set(x.symbolCode, x)));
    if (got[5].stocks.length < 100) break;
  }
  return [...out.values()];
}
async function yahooQuotes(syms) {
  const jar = path.join(os.tmpdir(), "index-val-yahoo-" + process.pid + ".txt"), Q = {};
  try {
    // 야후가 가끔 토큰을 바로 주지 않는다(429 — 2026-12-22 확인) — 간격을 늘려 세 번까지만 더, 그래도 안 되면 이전 값을 쓴다
    let c = "";
    for (let i = 0; i < 4 && !c; i++) {
      if (i) await wait(3000 * i);
      await curl(["-c", jar, "-o", "/dev/null", "https://fc.yahoo.com"]);
      const t = ((await curl(["-b", jar, "https://query2.finance.yahoo.com/v1/test/getcrumb"])) || "").trim();
      if (t && t.length < 40 && !/[<{\s]/.test(t)) c = t;
    }
    if (!c) return Q;
    const ch = []; for (let i = 0; i < syms.length; i += 200) ch.push(syms.slice(i, i + 200));
    await mapLimit(ch, 4, async (g) => {
      const j = await getJson("https://query2.finance.yahoo.com/v7/finance/quote?symbols=" + g.map(encodeURIComponent).join(",") +
        "&fields=regularMarketPrice,regularMarketPreviousClose,epsTrailingTwelveMonths,epsForward,bookValue,financialCurrency&crumb=" + encodeURIComponent(c), ["-b", jar]);
      (((j && j.quoteResponse) || {}).result || []).forEach((x) => { Q[x.symbol] = x; });
    });
  } finally { try { fs.unlinkSync(jar); } catch (_e) { /* 없음 */ } }
  return Q;
}
async function us(now) {
  const [ix, dj] = await Promise.all([members(".IXIC"), members(".DJI")]);
  if (!ix && !dj) return null;
  const ys = (x) => x.symbolCode.replace(/[./]/g, "-");
  const Q = await yahooQuotes([...new Set((ix || []).concat(dj || []).map(ys))]);
  const px = (y) => (y.marketState === "REGULAR" ? y.regularMarketPreviousClose : y.regularMarketPrice);   // 장중이면 전날 종가
  const out = {}, fwd = "다음 회계연도 예상 실적";
  if (dj && dj.length === 30) {
    const s = (k) => { let p = 0, v = 0, n = 0; dj.forEach((x) => { const y = Q[ys(x)]; if (y && px(y) > 0 && y[k] != null) { p += px(y); v += y[k]; n++; } }); return n >= 29 && v > 0 ? r2(p / v) : null; };
    const per = s("epsTrailingTwelveMonths"), pbr = s("bookValue");
    if (per && pbr) out.dow = { per, perPos: null, fper: s("epsForward"), pbr, cov: 100, fcov: 100, n: 30, fwd };
  }
  if (ix && ix.length > 1500) {
    let total = 0; const young = [];
    const rows = ix.map((x) => {
      const y = Q[ys(x)], np = num(x.closePrice), mv = num(x.marketValueRaw), sh = np > 0 && mv > 0 ? mv / np : null;
      const p = y && px(y) > 0 ? px(y) : np, cap = sh && p ? sh * p : 0; total += cap;
      if (!y || !cap) return { cap: 0 };
      const r = { cap, e: null, f: null, b: null, young: y.firstTradeDateMilliseconds > now - YEAR };
      if (r.young) young.push([cap, x.stockName || x.symbolCode]);
      if ((y.financialCurrency || "USD") !== "USD") return r;
      if (y.epsTrailingTwelveMonths != null) r.e = y.epsTrailingTwelveMonths * sh;
      if (y.epsForward != null) r.f = y.epsForward * sh;
      if (y.bookValue != null) r.b = y.bookValue * sh;
      return r;
    });
    const a = aggregate(rows, total, 0.7, true);
    // 화면 설명에 적을 큰 신규 상장(시총 1% 이상)
    if (a) out.nasdaq = Object.assign(a, { fwd, young: young.filter((z) => z[0] > total * 0.01).sort((p, q) => q[0] - p[0]).map((z) => z[1]) });
  }
  return out;
}

// dates = {korea, us}(끝난 장 날짜), krRef(그날 삼성전자 종가 — quotes.js, 없으면 null) → {nasdaq, dow, kospi, kosdaq} 중 성공한 것만
async function indexValuation(dates) {
  const now = Date.now();
  const [k, u] = await Promise.all([korea(dates.krRef).catch(() => null), us(now).catch(() => null)]);
  const out = {};
  Object.entries(k || {}).forEach(([key, v]) => { out[key] = Object.assign({ asOf: dates.korea || null }, v); });
  Object.entries(u || {}).forEach(([key, v]) => { out[key] = Object.assign({ asOf: dates.us || null }, v); });
  return out;
}
module.exports = { indexValuation, aggregate };
if (require.main === module) indexValuation({}).then((o) => console.log(JSON.stringify(o, null, 1)));
