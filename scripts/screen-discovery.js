#!/usr/bin/env node
// 주간 심층 발굴(C 모드)의 후보 스크린 — LLM 토큰 0 (순수 스크립트)
//
// 왜: 신규 후보 탐색이 웹 검색 스니펫에 걸리는 종목(기사·'유망주 리스트')에서만 후보를 얻어, 7월에 나온
//     후보(코세스·고려아연·BNK…)를 석 달째 돌려 막고 있었다(2026-10-12 점검 — 9/13 이후 루틴 탐색 교체 2건).
//     시장 전체를 같은 잣대로 훑어 '검증할 만한 후보'를 먼저 뽑고, 세션은 검색 예산을 후보 검증에만 쓴다.
//
// 무엇을: 네이버 증권 시가총액 순위(한국 KOSPI 250·KOSDAQ 150, 미국 NASDAQ 250·NYSE 350)를 받아
//   종목별 연간·분기 재무(매출·영업이익/EBIT·순이익·ROE/ROA·부채비율·배당)와 컨센서스·밸류(PER·PBR·배당수익률)를
//   모은 뒤, 주제 정의(core 우량·growth 성장·value 저평가·dividend 배당)에 맞는 '하드 조건 + 점수'로
//   (국가×주제) 그룹마다 후보 상위 10개와, 같은 잣대로 잰 현 편성 9종목을 함께 data/discovery-candidates.js 에 쓴다.
//
// ★ 이것은 '후보 생성'이지 '선정 규칙'이 아니다(CLAUDE.md §6 — 검증 안 된 팩터를 선정에 쓰지 않는다).
//   편입·교체는 세션이 웹 검색으로 검증하고 §5 교체 기준(편출 종목 결격 등)을 그대로 따른다.
//   한국 점수에는 컨센서스 상승여력을 넣지 않는다(백테스트상 한국 upside 선별력 없음 — §7). 미국만 일부 반영.
//
// 사용법: node scripts/screen-discovery.js            # 받기 + 기록
//         node scripts/screen-discovery.js --if-stale [일]  # 그 일수(기본 6) 이내 생성본이 있으면 건너뜀
//         node scripts/screen-discovery.js --if-stale 0.75  # Action: 매일 다시 만든다
//           (2026-10-18 매일 결격 점검 도입 — 편성 종목의 주제 기준 미달을 매일 보려면 스크린이 매일 새로워야 한다)
//         node scripts/screen-discovery.js --limit 40  # 시험용(국가별 상위 N종목만)
const fs = require("fs");
const path = require("path");
const { execFile } = require("child_process");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "data", "discovery-candidates.js");
const argVal = (n) => { const i = process.argv.indexOf("--" + n); return i >= 0 ? process.argv[i + 1] : null; };
const LIMIT = Number(argVal("limit") || 0);
const IF_STALE = process.argv.includes("--if-stale");
const numArg = (n, d) => { const v = Number(argVal(n)); return isFinite(v) && v > 0 ? v : d; };
const STALE_DAYS = numArg("if-stale", 6);
const NOFX_N = 5;    // 재무 팩터가 없는 후보(대개 IFRS 로 공시하는 외국 ADR)는 판정한 후보 뒤에 이만큼만(2026-11-14 사용자 승인 — 아래 cands)
const ISS_CA = -0.20; // 주식 수가 한 해 20% 넘게 줄었으면 분할·병합 같은 자본 거래로 보고 점수에서 0(변화 없음)으로 둔다(lib-picks ISS_CA 와 같은 기준, 2026-11-14)
const TOP_N = 25;   // 2026-10-18 10→25 — 사용자 지시 '최선의 종목'으로 그룹당 검증 후보를 넓힘
const today = new Date().toISOString().slice(0, 10);

if (IF_STALE && fs.existsSync(OUT)) {
  try {
    global.window = {}; require(OUT);
    const b = (global.window.DISCOVERY_CANDIDATES || {}).builtAt;
    if (b && (Date.now() - Date.parse(b)) / 86400000 < STALE_DAYS) { console.log("discovery-candidates.js 신선(" + b + ") — 건너뜀"); process.exit(0); }
  } catch (_e) { /* 다시 만든다 */ }
}

global.window = {};
require(path.join(ROOT, "data", "recommendations.js"));
const D = global.window.STOCK_DATA;

// ── 네트워크: node fetch 우선, 막히면(세션 환경은 네이버 egress 차단) curl 로 — 비동기라 동시성 유지 ──
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
let useCurl = false;
function curlJson(url) {
  return new Promise((resolve) => {
    execFile("curl", ["-s", "--max-time", "15", "-A", UA, url], { maxBuffer: 16 * 1024 * 1024 }, (err, out) => {
      if (err || !out || out.trim().charAt(0) !== "{") return resolve(null);
      try { resolve(JSON.parse(out)); } catch (_e) { resolve(null); }
    });
  });
}
async function getJson(url) {
  for (let i = 0; i < 2; i++) {
    if (!useCurl) {
      try {
        const ctrl = new AbortController(); const to = setTimeout(() => ctrl.abort(), 12000);
        const r = await fetch(url, { signal: ctrl.signal, headers: { "User-Agent": UA, "Accept": "application/json" } });
        clearTimeout(to);
        if (r.ok) return await r.json();
        if (r.status === 404) return null;
        if (r.status === 403) useCurl = true;   // 프록시 egress 차단 — 이후 전부 curl
      } catch (_e) { useCurl = true; }
    }
    const j = await curlJson(url);
    if (j) return j;
  }
  return null;
}
async function mapLimit(items, limit, fn) {
  const out = new Array(items.length); let i = 0;
  async function worker() { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}
const num = (v) => { if (v == null) return null; const n = parseFloat(String(v).replace(/[,%배원$]/g, "").trim()); return isFinite(n) ? n : null; };

// ── 재무표 파싱: {periods:[{key,title,est}], rows:{제목:{key:값}}} ──
function finTable(j) {
  const fi = j && (j.financeInfo || j);
  if (!fi || !Array.isArray(fi.trTitleList) || !Array.isArray(fi.rowList)) return null;
  const periods = fi.trTitleList.map((t) => ({ key: t.key, title: t.title, est: t.isConsensus === "Y" }));
  const rows = {};
  fi.rowList.forEach((r) => { const m = {}; Object.keys(r.columns || {}).forEach((k) => { m[k] = num(r.columns[k] && r.columns[k].value); }); rows[r.title] = m; });
  return { periods, rows };
}
// 실적(확정) 기간 값 배열(오래된→최신)과 추정치
function series(t, title) {
  if (!t || !t.rows[title]) return { act: [], est: null };
  const act = t.periods.filter((p) => !p.est).map((p) => t.rows[title][p.key]);
  const e = t.periods.find((p) => p.est);
  return { act, est: e ? t.rows[title][e.key] : null };
}
const last = (a, k = 1) => (a.length >= k ? a[a.length - k] : null);
const growth = (cur, prev) => (cur != null && prev != null && prev > 0 ? cur / prev - 1 : null);
const sum4 = (a) => (a.length >= 4 && a.slice(-4).every((x) => x != null) ? a.slice(-4).reduce((s, x) => s + x, 0) : null);

// ── 유니버스 ──
async function rankKR(market, pages) {
  const out = [];
  for (let p = 1; p <= pages; p++) {
    const j = await getJson("https://m.stock.naver.com/api/stocks/marketValue/" + market + "?page=" + p + "&pageSize=100");
    if (!(j && j.stocks && j.stocks.length)) throw new Error("시총 순위 " + market + " " + p + "쪽 받기 실패 — 이전 결과를 둔다");
    (j && j.stocks || []).forEach((s) => out.push(s));
  }
  return out.filter((s) => s.stockEndType === "stock" && /0$/.test(s.itemCode) && !/스팩|SPAC/i.test(s.stockName))
    .map((s) => ({ c: "korea", code: s.itemCode, ticker: s.itemCode, name: s.stockName, market,
      price: num(s.closePriceRaw) || num(s.closePrice), mcap: num(s.marketValueRaw) }));
}
async function rankUS(exch, pages) {
  const out = [];
  for (let p = 1; p <= pages; p++) {
    const j = await getJson("https://api.stock.naver.com/stock/exchange/" + exch + "/marketValue?page=" + p + "&pageSize=100");
    if (!(j && j.stocks && j.stocks.length)) throw new Error("시총 순위 " + exch + " " + p + "쪽 받기 실패 — 이전 결과를 둔다");
    (j && j.stocks || []).forEach((s) => out.push(s));
  }
  return out.filter((s) => s.stockEndType === "stock" && s.reutersCode)
    // 네이버는 클래스 주식을 공백으로 쓴다('BRK B') — 편성 표기('BRK.B')와 맞춘다. 예전엔 편성 버크셔가 순위 줄과 짝을 못 지어
    //   시총 없는 보충 줄로 들어가 재무 팩터가 비었다(2026-11-07 — Top Pick '점수 자료 없음'·주목 관문 '재무 자료 없음').
    .map((s) => ({ c: "us", code: s.reutersCode, ticker: String(s.symbolCode || "").trim().replace(/\s+/g, "."), name: s.stockNameEng || s.stockName, nameKo: s.stockName,
      market: exch, industry: s.industryCodeType && s.industryCodeType.industryGroupKor, price: num(s.closePriceRaw),
      mcap: num(s.marketValueRaw), divYieldRank: num(s.dividendYield) }));
}
const FIN_RE = /(금융|은행|보험|증권|화재|생명|카드|캐피탈|투자|리츠|REIT)/i;
// 네이버 업종 코드(integration.industryCode) — 은행 301·손해보험 315·증권 321·생명보험 330·카드 337.
// 예전엔 이름에 금융 낱말이 없으면 '부채비율 400% 초과'로 금융을 추정했는데, 방산 선수금으로 부채비율이 높은
// LIG디펜스(446%)·한국항공우주(447%)가 금융으로 잡혀 비금융 부채비율·ROIC 조건을 건너뛰었다(2026-10-18 C 모드).
// 업종 코드가 없을 때만 부채비율 추정을 쓴다.
const KR_FIN_INDUSTRY = new Set(["301", "315", "321", "330", "337"]);
// 같은 회사의 다른 주식(GOOGL·GOOG, BRK.A·BRK.B …)을 한 회사로 묶는 이름 키
const coKey = (n) => String(n || "").toLowerCase().replace(/\bclass\s+[a-z]\b/g, "").replace(/\b(inc|corp|corporation|co|company|ltd|plc|holdings?|group|the|n\.?v|s\.?a|ag|se)\b\.?/g, "")
  .replace(/[^a-z0-9가-힣]/g, "");
const US_FIN_RE = /(은행|보험|대출|금융|투자 관리|투자 은행|중개|자산 관리|증권|리츠|REIT|캐피털|신용)/;
// 원자재 가격에 실적이 좌우되는 업종 — 성장 후보에서 뺀다(금값·유가 급등이 '구조적 성장'처럼 보이는 착시 방지)
const US_CYCL_RE = /^(금|은|귀금속)$|광업|광산|탐사 및 생산|석탄|철강|알루미늄|구리/;
// 합자회사(MLP 등) — 미국 K-1 세금 처리로 개인 투자에 부적합
const PARTNERSHIP_RE = /\b(units?|l\.?p\.?)\b/i;

// ── 종목별 지표 ──
async function enrichKR(s) {
  const base = "https://m.stock.naver.com/api/stock/" + s.code;
  const [a, q, it] = await Promise.all([getJson(base + "/finance/annual"), getJson(base + "/finance/quarter"), getJson(base + "/integration")]);
  const A = finTable(a), Q = finTable(q);
  if (!A) return null;
  const rev = series(A, "매출액"), op = series(A, "영업이익"), np = series(A, "지배주주순이익").act.length ? series(A, "지배주주순이익") : series(A, "당기순이익");
  const roe = series(A, "ROE"), opm = series(A, "영업이익률"), debt = series(A, "부채비율"), dps = series(A, "주당배당금"), eps = series(A, "EPS");
  const qrev = series(Q, "매출액"), qop = series(Q, "영업이익");
  const ti = {}; ((it && it.totalInfos) || []).forEach((x) => { ti[x.code] = x.value; });
  const ci = (it && it.consensusInfo) || {};
  const price = s.price || num(ti.lastClosePrice);
  const tp = num(ci.priceTargetMean), tpDate = ci.createDate || null;
  const fresh = tpDate && (Date.now() - Date.parse(tpDate)) / 86400000 <= 60;
  const ind = it && it.industryCode != null ? String(it.industryCode) : null;
  const fin = FIN_RE.test(s.name) || (ind ? KR_FIN_INDUSTRY.has(ind) : (last(debt.act) != null && last(debt.act) > 400));
  return Object.assign(s, {
    fin, price,
    revG: growth(last(rev.act), last(rev.act, 2)), revE: growth(rev.est, last(rev.act)),
    opG: growth(last(op.act), last(op.act, 2)), opE: growth(op.est, last(op.act)),
    qRevYoY: qrev.act.length >= 5 ? growth(last(qrev.act) || null, last(qrev.act, 5)) : null,   // 분기 매출 0 = 출처 결측(−100% 가 아니다)
    qOpYoY: qop.act.length >= 5 ? growth(last(qop.act), last(qop.act, 5)) : null,
    opPos: op.act.length >= 2 && last(op.act) > 0 && last(op.act, 2) > 0, ttmOp: sum4(qop.act),
    npPos: last(np.act) != null && last(np.act) > 0, npE: np.est,
    roe: last(roe.act), opm: last(opm.act), debt: last(debt.act),
    per: num(ti.per), cnsPer: num(ti.cnsPer), pbr: num(ti.pbr),
    divY: num(ti.dividendYieldRatio) != null ? num(ti.dividendYieldRatio) : (last(dps.act) && price ? last(dps.act) / price * 100 : null),
    payout: last(dps.act) != null && last(eps.act) > 0 ? last(dps.act) / last(eps.act) : null,
    tp, tpDate, upside: tp && price && fresh ? tp / price - 1 : null, recomm: num(ci.recommMean),
    hi52: num(ti.highPriceOf52Weeks),
  });
}
async function enrichUS(s) {
  const base = "https://api.stock.naver.com/stock/" + s.code;
  const [a, q, it, b] = await Promise.all([getJson(base + "/finance/annual"), getJson(base + "/finance/quarter"), getJson(base + "/integration"), getJson(base + "/basic")]);
  const A = finTable(a), Q = finTable(q);
  if (!A && !Q) return null;
  const rev = series(A, "매출액"), ebit = series(A, "EBIT"), ni = series(A, "당기순이익"), roa = series(A, "ROA");
  const qrev = series(Q, "매출액"), qebit = series(Q, "EBIT"), qni = series(Q, "당기순이익");
  const ti = {}; ((b && b.stockItemTotalInfos) || []).forEach((x) => { ti[x.code] = x.value; });
  const ci = (it && it.consensusInfo) || {};
  const tp = num(ci.priceTargetMean), tpDate = ci.createDate || null;
  const fresh = tpDate && (Date.now() - Date.parse(tpDate)) / 86400000 <= 60;
  const ttmRev = sum4(qrev.act), ttmEbit = sum4(qebit.act), ttmNi = sum4(qni.act);
  const hi = num(ci.priceTargetHigh), lo = num(ci.priceTargetLow);
  return Object.assign(s, {
    fin: US_FIN_RE.test(s.industry || ""), cycl: US_CYCL_RE.test(s.industry || ""), lp: PARTNERSHIP_RE.test(s.name || ""),
    revG: growth(last(rev.act), last(rev.act, 2)),
    qRevYoY: qrev.act.length >= 5 ? growth(last(qrev.act) || null, last(qrev.act, 5)) : null,   // 분기 매출 0 = 출처 결측(−100% 가 아니다)
    ebitYoY: qebit.act.length >= 5 ? growth(last(qebit.act), last(qebit.act, 5)) : null,
    ttmEbit, ttmNi, ebitM: ttmEbit != null && ttmRev > 0 ? ttmEbit / ttmRev : null,
    roa: last(roa.act), per: num(ti.per), pbr: num(ti.pbr),
    divY: num(ti.dividendYieldRatio) != null ? num(ti.dividendYieldRatio) : s.divYieldRank,
    payout: num(ti.dividend) != null && num(ti.eps) > 0 ? num(ti.dividend) / num(ti.eps) : null,
    tp, tpDate, upside: tp && s.price && fresh ? tp / s.price - 1 : null, recomm: num(ci.recommMean),
    tpSingle: hi != null && lo != null && hi === lo, hi52: num(ti.highPriceOf52Weeks),
  });
}

// ── 주제별 하드 조건과 점수(백분위 가중합) — 2026-10-17 주제 기준 연구로 다시 짰다(scripts/research/theme · docs/HISTORY.md '주제 기준 연구') ──
// ok = 주제의 정체성 조건(규모·흑자·배당수익률·저평가 등, 예전과 같음) · ex = 검증된 건전성 필터 · w = 검증된 점수 지표
//   점수 지표는 '같은 주제 모집단에서 다음 6개월 초과수익을 미국 14년 전반·후반 모두 가른' 것만 남겼다(사전 등록 기준 통과 = 주 지표,
//   넓은 유니버스 통과 + 주제 안 전반·후반 양(+) + 한국 반대 아님 = 보조 지표). 배당 주제의 이익 안정성·배당 연속성은 다음 해 배당 삭감 확률을 낮춘 지표.
//   검증에서 떨어진 예전 항목(시총·매출/이익 성장·영업이익률·PER·PBR·ROE·배당수익률 크기)은 점수에서 뺐다:
//   성장주 안에서 매출 성장이 가장 빠른 쪽은 이후 수익이 오히려 낮았고(미국 t −2.6·한국 t −2.9), 배당주 안에서 배당수익률 최상위는
//   수익 우위 없이 다음 해 배당 삭감 확률만 5배였다(28% vs 5%). 미국 컨센서스 상승여력(upside)은 과거 이력이 없어 판정하지 않았다 — 예전 가중 유지(§7).
// 팩터(s.fx)는 scripts/screen-factors.js 가 붙인다(한국 기업현황·미국 SEC/야후 — 정의는 scripts/lib-factors.js, 연구 패널과 같은 계산식).
const g0 = (v) => (v == null ? -Infinity : v);
const EX = {   // 걸러지는 쪽이 전반·후반 모두 6개월 초과수익이 낮고 12개월 −30% 대폭락 확률이 높았던 조건(미국 검증 — 데이터가 없으면 거르지 않는다)
  loss: { label: "순이익 적자", f: (s) => s.fx && s.fx.niPos === 0 },
  dil: { label: "주식 수 연 5% 초과 증가(희석)", f: (s) => s.fx && s.fx.ISS != null && s.fx.ISS > 0.05 },
  // 금융(은행·보험·카드 등)의 '매출'은 이자·보험 수익이라 금리·업황에 따라 움직인다 — 금융을 뺀 표본에서도 이 필터가 성립해(미국 전반·후반) 비금융에만 적용
  revDown: { label: "매출 역성장(가치 함정)", f: (s) => !s.fin && s.fx && s.fx.SG1 != null && s.fx.SG1 < 0 },
  payout: { label: "배당성향 100% 초과", f: (s) => s.fx && s.fx.PAYOUT != null && s.fx.PAYOUT > 1 },
  agTop: { label: "자산 급증(주제 안 상위 10%)", dec: "AG" },
  sroaTop: { label: "이익 변동 큼(주제 안 상위 10%)", dec: "SROA" },
  // 사용자 결정(2026-10-17) — 수익 개선이 검증된 필터가 아니라 '추세가 완전히 무너진 종목은 추천하지 않는다'는 위험 회피 규칙(CLAUDE.md §6)
  trend: { label: "추세 붕괴(월봉 10·20개월선 아래·두 선 하락)", f: (s) => !!(s.fx && s.fx.trendBroken) },
};
// ── 2차 연구(2026-10-17 같은 날, '주제다움' — README '2차 연구'): 주제가 약속하는 것(우량=다음 해 ROIC 유지·성장=다음 해 매출 성장·
//   저평가=다음 해 이익 붕괴 없음·배당=삭감 없음)을 실제로 지킨 회사를 가르는 지표로 점수를 다시 짰다. 우량·성장·저평가에서는
//   배당 의존 지표(FCF 배당 커버리지·주주환원수익률의 배당분)를 뺐다 — 배당을 안 주는 회사가 불리하지 않게(사용자 요청).
//   gate = 정체성 조건 중 모집단 분포로 정하는 부분(우량: 비금융 3년 평균 ROIC 상위 절반, 저평가: EBIT/EV 또는 FCF/시총 상위 30%).
const pctOf = (arr, f) => { const xs = arr.map(f).filter((v) => v != null && isFinite(v)).sort((a, b) => a - b); return (v) => { if (v == null || !isFinite(v) || xs.length < 10) return null; let lo = 0; while (lo < xs.length && xs[lo] < v) lo++; return lo / (xs.length - 1); }; };
const fxv = (k) => (s) => (s.fx ? s.fx[k] : null);
// 우량: 비금융은 3년 평균 ROIC 가 같은 적격 후보 안 상위 절반. 금융은 투하자본 개념이 맞지 않고 연구에서 따로 검증하지 않아 이 조건을 면제한다
const coreGate = (base) => { const pn = pctOf(base.filter((s) => !s.fin), fxv("ROIC3")); return (s) => { if (s.fin) return true; const v = pn(s.fx && s.fx.ROIC3); return v == null ? true : v >= 0.5; }; };
// 저평가: 순위 안 전체에서 EBIT/EV 또는 FCF/시총 상위 30%(이익 대비가 아니라 기업가치·현금 대비 싼 쪽 — 가치 함정이 적었다).
//   금융은 EBIT/EV·FCF 가 정의되지 않아 예전 PER·PBR 조건을 쓴다
const valueGate = (pool, rankMax, perMax, pbrMax) => { const u = pool.filter((s) => !s.extra && s.rank <= rankMax && !s.fin); const pe = pctOf(u, fxv("EBITEV")), pf = pctOf(u, fxv("FCFP"));
  return (s) => (s.fin ? (s.per != null && s.per > 0 && s.per <= perMax) || (s.pbr != null && s.pbr > 0 && s.pbr <= pbrMax) : Math.max(pe(s.fx && s.fx.EBITEV) ?? -1, pf(s.fx && s.fx.FCFP) ?? -1) >= 0.7); };
const RULES = {
  korea: {
    core: { label: "KOSPI · 시총 상위 60 · 영업이익 2년 연속 흑자 · ROE ≥ 7% · 부채비율 ≤ 150%(금융 제외) · 3년 평균 ROIC 상위 절반(비금융) — 점수: 3년 평균 ROIC·주식 수 감소(배당 무관)",
      ok: (s) => s.market === "KOSPI" && s.rank <= 60 && s.opPos && s.roe >= 7 && (s.fin || s.debt == null || s.debt <= 150), gate: (base) => coreGate(base),
      ex: ["trend"], w: { roic3: 0.5, iss: 0.5 } },
    growth: { label: "시총 상위 150 · 금융 제외 · 매출 성장률(올해 추정 또는 최근 연도) ≥ 15% · 영업이익 흑자 · 순이익 흑자 · 자산 급증·이익 변동 상위 10% 제외 — 점수: 성장 지속성(3년 매출 연평균·FCF 마진·3년 평균 ROIC)·주식 수 감소(1년 성장 크기·배당은 뺌)",
      ok: (s) => s.rank <= 150 && !s.fin && Math.max(g0(s.revE), g0(s.revG)) >= 0.15 && s.opPos,
      ex: ["loss", "agTop", "sroaTop", "trend"], w: { sg3: 0.3, fcfm: 0.25, roic3: 0.25, iss: 0.2 } },
    value: { label: "시총 상위 200 · EBIT/EV 또는 FCF/시총 상위 30%(금융은 PER ≤ 12 또는 PBR ≤ 0.9) · 순이익 흑자 · 이익 개선 · 매출 역성장·희석 5% 초과·자산 급증 상위 10% 제외 — 점수: 이익 안정성(영업이익률·ROA 변동 작음)·이익의 현금 전환·주식 수 감소",
      ok: (s) => s.rank <= 200 && s.npPos && (g0(s.opE) > 0 || g0(s.qOpYoY) > 0), gate: (base, pool) => valueGate(pool, 200, 12, 0.9),
      ex: ["agTop", "dil", "revDown", "trend"], w: { sopm: 0.25, sroa: 0.25, fcfni: 0.25, iss: 0.25 } },
    dividend: { label: "배당수익률 ≥ 3.5% · 배당성향 ≤ 90% · 순이익 흑자 · 시총 상위 250 · 매출 역성장·희석 5% 초과·자산 급증 상위 10% 제외 — 점수: 이익 안정성·배당 연속 비감소·주식 수 감소(배당수익률 크기는 점수에서 뺌)",
      ok: (s) => s.rank <= 250 && s.divY >= 3.5 && s.npPos && (s.payout == null || s.payout <= 0.9),
      ex: ["agTop", "dil", "payout", "revDown", "trend"], w: { sroa: 0.35, streak: 0.35, iss: 0.3 } },
  },
  us: {
    core: { label: "시총 상위 120 · TTM EBIT 흑자 · EBIT 마진 ≥ 10% · ROA ≥ 5%(금융 제외) · 3년 평균 ROIC 상위 절반(비금융) — 점수: 3년 평균 ROIC·매출총이익/자산·주식 수 감소·순자사주 매입·상승여력(배당 무관)",
      ok: (s) => s.rank <= 120 && s.ttmEbit > 0 && (s.fin || (s.ebitM >= 0.10 && s.roa >= 5)), gate: (base) => coreGate(base),
      ex: ["trend"], w: { roic3: 0.25, gpa: 0.2, iss: 0.2, buyy: 0.2, upside: 0.15 } },
    growth: { label: "시총 상위 300 · 금융·원자재(금·광업·석유 탐사) 제외 · 최근 분기 매출 YoY ≥ 15%(또는 최근 연도) · TTM EBIT 흑자 · 순이익 흑자 · 자산 급증·이익 변동 상위 10% 제외 — 점수: 성장 지속성(3년 매출 연평균·FCF 마진·매출총이익/자산·순현금)·3년 평균 ROIC·주식 수 감소·상승여력(1년 성장 크기·배당은 뺌)",
      ok: (s) => s.rank <= 300 && !s.fin && !s.cycl && Math.max(g0(s.qRevYoY), g0(s.revG)) >= 0.15 && s.ttmEbit > 0,
      ex: ["loss", "agTop", "sroaTop", "trend"], w: { sg3: 0.15, fcfm: 0.15, gpa: 0.15, netcash: 0.15, roic3: 0.15, iss: 0.1, upside: 0.15 } },
    value: { label: "시총 상위 400 · EBIT/EV 또는 FCF/시총 상위 30%(금융은 PER ≤ 16 또는 PBR ≤ 2) · TTM 순이익 흑자 · 매출 또는 EBIT 증가 · 매출 역성장·희석 5% 초과·자산 급증 상위 10% 제외 — 점수: 이익 안정성(영업이익률·ROA 변동 작음)·이익의 현금 전환·순자사주 매입·주식 수 감소·상승여력",
      ok: (s) => s.rank <= 400 && s.ttmNi > 0 && (g0(s.qRevYoY) > 0 || g0(s.ebitYoY) > 0), gate: (base, pool) => valueGate(pool, 400, 16, 2),
      ex: ["agTop", "dil", "revDown", "trend"], w: { sopm: 0.17, sroa: 0.17, fcfni: 0.17, buyy: 0.17, iss: 0.17, upside: 0.15 } },
    dividend: { label: "배당수익률 ≥ 2.5% · 배당성향 ≤ 100% · TTM 순이익 흑자 · 시총 상위 450 · 합자회사(MLP) 제외 · 매출 역성장·희석 5% 초과·자산 급증 상위 10% 제외 — 점수: 이익 안정성·배당 연속 비감소·주식 수 감소·주주환원·상승여력",
      ok: (s) => s.rank <= 450 && !s.lp && s.divY >= 2.5 && s.ttmNi > 0 && (s.payout == null || s.payout <= 1.0),
      ex: ["agTop", "dil", "payout", "revDown", "trend"], w: { sroa: 0.2, streak: 0.2, iss: 0.15, shy: 0.15, upside: 0.3 } },
  },
};
// ── 편성 종목의 '정체성 조건 미달' 진단(2026-11-14 — 출력만 더함, 판정은 위 RULES.ok·gate 그대로) ──
//   예전엔 "정체성 조건 미달" 한 마디라 결격 판정(세션·ai-defects)이 어느 조건이 왜 미달인지 몰랐다
//   ('어느 정체성 조건이 미달인지 확인 전까지 감시' 같은 형식 판정이 쌓였다). ok 의 각 조건을 같은 식으로 다시 적어 걸린 조건과 값을 보인다.
//   WHY[나라][주제] = [[통과 조건, 미달일 때 문구, 기계용 키, (선택) 문턱에 가까운 미달인가], …] — 모든 조건의 AND 가 RULES.ok 와 같아야 한다
//   (scripts/test-screen-why.js 가 무작위 입력으로 확인). 넷째 칸은 '근접 후보'용 — 숫자 문턱의 약 20~25% 안쪽 미달만 근접으로 본다(업종·흑자 같은 예/아니오 조건은 근접이 없다).
//   어긋나면(조건을 고치고 여기를 안 고친 경우) whyNot 이 빈 목록을 내고 예전 문구로 돌아간다.
const neg = (x) => String(x).replace(/^-/, "−");   // 화면 표기 — 음수 부호
const p1 = (v) => (v == null || !isFinite(v) ? "자료 없음" : neg(Math.round(v * 1000) / 10) + "%");   // 비율(0.153) → 15.3%
const n1 = (v, u) => (v == null || !isFinite(v) ? "자료 없음" : neg(Math.round(v * 10) / 10) + (u || ""));
const rankIn = (n) => [(s) => s.rank <= n, (s) => "시총 순위 " + (s.rank ? s.rank + "위" : "밖(받은 순위 목록에 없음)") + " — 상위 " + n + " 안이어야 한다", "rank", (s) => s.rank <= n * 1.25];
const W = {
  opPos: [(s) => s.opPos, () => "영업이익 2년 연속 흑자가 아니다", "opPos"],
  npPos: [(s) => s.npPos, () => "최근 결산 순이익 흑자가 아니다", "npPos"],
  notFin: [(s) => !s.fin, () => "금융 업종(이 주제는 금융 제외)", "fin"],
  ttmEbit: [(s) => s.ttmEbit > 0, () => "최근 4분기 EBIT 흑자가 아니다(또는 자료 없음)", "ttmEbit"],
  ttmNi: [(s) => s.ttmNi > 0, () => "최근 4분기 순이익 흑자가 아니다(또는 자료 없음)", "ttmNi"],
};
const WHY = {
  korea: {
    core: [[(s) => s.market === "KOSPI", (s) => "KOSPI 상장이 아니다(" + (s.market || "시장 모름") + ")", "market"], rankIn(60), W.opPos,
      [(s) => s.roe >= 7, (s) => "ROE " + n1(s.roe, "%") + " — 7% 이상이어야 한다", "roe", (s) => s.roe >= 5.6],
      [(s) => s.fin || s.debt == null || s.debt <= 150, (s) => "부채비율 " + n1(s.debt, "%") + " — 150% 이하여야 한다", "debt", (s) => s.debt <= 180]],
    growth: [rankIn(150), W.notFin,
      [(s) => Math.max(g0(s.revE), g0(s.revG)) >= 0.15, (s) => "매출 성장률 올해 추정 " + p1(s.revE) + " · 최근 연도 " + p1(s.revG) + " — 둘 중 하나가 15% 이상이어야 한다", "revGrowth", (s) => Math.max(g0(s.revE), g0(s.revG)) >= 0.12], W.opPos],
    value: [rankIn(200), W.npPos,
      [(s) => g0(s.opE) > 0 || g0(s.qOpYoY) > 0, (s) => "이익 개선 없음 — 올해 추정 영업이익 " + p1(s.opE) + " · 최근 분기 영업이익 전년 대비 " + p1(s.qOpYoY) + "(둘 중 하나가 증가여야 한다)", "improve", (s) => Math.max(g0(s.opE), g0(s.qOpYoY)) >= -0.05]],
    dividend: [rankIn(250), [(s) => s.divY >= 3.5, (s) => "배당수익률 " + n1(s.divY, "%") + " — 3.5% 이상이어야 한다", "divY", (s) => s.divY >= 2.8], W.npPos,
      [(s) => s.payout == null || s.payout <= 0.9, (s) => "배당성향 " + p1(s.payout) + " — 90% 이하여야 한다", "payout", (s) => s.payout <= 1.03]],
  },
  us: {
    core: [rankIn(120), W.ttmEbit,
      [(s) => s.fin || s.ebitM >= 0.10, (s) => "EBIT 마진 " + p1(s.ebitM) + " — 10% 이상이어야 한다(비금융)", "ebitM", (s) => s.ebitM >= 0.08],
      [(s) => s.fin || s.roa >= 5, (s) => "ROA " + n1(s.roa, "%") + " — 5% 이상이어야 한다(비금융)", "roa", (s) => s.roa >= 4]],
    growth: [rankIn(300), W.notFin, [(s) => !s.cycl, () => "원자재 업종(금·광업·석유 탐사 — 성장 주제 제외)", "cycl"],
      [(s) => Math.max(g0(s.qRevYoY), g0(s.revG)) >= 0.15, (s) => "매출 성장률 최근 분기 " + p1(s.qRevYoY) + " · 최근 연도 " + p1(s.revG) + " — 둘 중 하나가 15% 이상이어야 한다", "revGrowth", (s) => Math.max(g0(s.qRevYoY), g0(s.revG)) >= 0.12], W.ttmEbit],
    value: [rankIn(400), W.ttmNi,
      [(s) => g0(s.qRevYoY) > 0 || g0(s.ebitYoY) > 0, (s) => "매출·EBIT 모두 줄었다 — 최근 분기 매출 " + p1(s.qRevYoY) + " · EBIT " + p1(s.ebitYoY) + "(둘 중 하나가 증가여야 한다)", "improve", (s) => Math.max(g0(s.qRevYoY), g0(s.ebitYoY)) >= -0.05]],
    dividend: [rankIn(450), [(s) => !s.lp, () => "합자회사(MLP)", "lp"], [(s) => s.divY >= 2.5, (s) => "배당수익률 " + n1(s.divY, "%") + " — 2.5% 이상이어야 한다", "divY", (s) => s.divY >= 2], W.ttmNi,
      [(s) => s.payout == null || s.payout <= 1.0, (s) => "배당성향 " + p1(s.payout) + " — 100% 이하여야 한다", "payout", (s) => s.payout <= 1.15]],
  },
};
// 걸린 정체성 조건 문구 목록 — ok 와 어긋나면(진단이 낡았으면) 빈 목록
function whyNot(c, th, s, keys) {
  try {
    const parts = (WHY[c] || {})[th] || [], bad = parts.filter((p) => !p[0](s));
    if (!!RULES[c][th].ok(s) !== !bad.length) return [];
    return bad.map((p) => (keys ? "id:" + p[2] : p[1](s)));
  } catch (_e) { return []; }
}
// 근접 미달인가 — 정체성 조건을 딱 하나 못 채웠고 그 조건이 문턱 가까이(넷째 칸)일 때만
function nearOne(c, th, s) {
  try {
    const bad = ((WHY[c] || {})[th] || []).filter((p) => !p[0](s));
    return bad.length === 1 && typeof bad[0][3] === "function" && !!bad[0][3](s) ? bad[0][1](s) : null;
  } catch (_e) { return null; }
}
// 분포 문턱에 가까운가 — 우량: 3년 평균 ROIC 가 중앙값의 80% 이상, 저평가: EBIT/EV·FCF/시총이 문턱의 80% 이상(금융은 PER·PBR 상한의 120% 안)
function gateNear(c, th, s, gi) {
  const x = s.fx || {}, pc = (v) => (v == null || !isFinite(v) ? null : v * 100);
  if (th === "core") return gi && gi.roic3Median != null && pc(x.ROIC3) != null && pc(x.ROIC3) >= gi.roic3Median * 0.8;
  if (th === "value") {
    if (s.fin) return (s.per > 0 && s.per <= (c === "korea" ? 12 : 16) * 1.2) || (s.pbr > 0 && s.pbr <= (c === "korea" ? 0.9 : 2) * 1.2);
    return !!gi && ((gi.ebitevP70 != null && pc(x.EBITEV) != null && pc(x.EBITEV) >= gi.ebitevP70 * 0.8) || (gi.fcfpP70 != null && pc(x.FCFP) != null && pc(x.FCFP) >= gi.fcfpP70 * 0.8));
  }
  return false;
}
// 분포 문턱(gate)에 걸린 값 — 우량: 3년 평균 ROIC vs 적격 후보 중앙값, 저평가: EBIT/EV·FCF/시총 vs 70백분위(금융은 PER·PBR)
function gateWhy(c, th, s, gi) {
  try {
    const x = s.fx || {};
    if (th === "core") return "3년 평균 ROIC " + p1(x.ROIC3) + (gi && gi.roic3Median != null ? " — 적격 후보 중앙값 " + gi.roic3Median + "% 이상이어야 한다" : "");
    if (th === "value") return s.fin ? "금융: PER " + n1(s.per, "배") + " · PBR " + n1(s.pbr, "배") + " — PER " + (c === "korea" ? 12 : 16) + "배 이하 또는 PBR " + (c === "korea" ? 0.9 : 2) + "배 이하여야 한다"
      : "EBIT/EV " + p1(x.EBITEV) + " · FCF/시총 " + p1(x.FCFP) + (gi ? " — 둘 중 하나가 문턱(" + gi.ebitevP70 + "% · " + gi.fcfpP70 + "%) 이상이어야 한다" : "");
  } catch (_e) { /* 진단 실패 — 예전 문구만 */ }
  return "";
}
// 점수용 파생값(높을수록 좋게) — 주제 기준 연구에서 검증된 지표만
function feat(s) {
  const x = s.fx || {};
  return {
    iss: x.ISS != null ? (x.ISS < ISS_CA ? 0 : -x.ISS) : null, shy: x.SHY != null ? x.SHY : null, cov: x.COV != null ? x.COV : null, roic: x.ROIC != null ? x.ROIC : null,
    sroa: x.SROA != null ? -x.SROA : null, streak: x.DSTREAK != null ? x.DSTREAK : null, upside: s.upside,
    roic3: x.ROIC3 != null ? x.ROIC3 : null, gpa: x.GPA != null ? x.GPA : null, buyy: x.BUYY != null ? x.BUYY : null, sg3: x.SG3 != null ? x.SG3 : null,
    fcfm: x.FCFM != null ? x.FCFM : null, netcash: x.NETCASH != null ? x.NETCASH : null, sopm: x.SOPM != null ? -x.SOPM : null, fcfni: x.FCFNI != null ? x.FCFNI : null,
  };
}
// 건전성 필터 적용: 상위 10% 필터는 그 주제 적격 후보 안의 분포로 문턱을 정한다
function exFilter(rule, elig) {
  const cut = {};
  (rule.ex || []).forEach((k) => {
    const e = EX[k]; if (!e.dec) return;
    const xs = elig.map((s) => s.fx && s.fx[e.dec]).filter((v) => v != null && isFinite(v)).sort((a, b) => a - b);
    cut[k] = xs.length >= 10 ? xs[Math.floor(xs.length * 0.9)] : null;
  });
  const fn = (s) => (rule.ex || []).filter((k) => { const e = EX[k]; return e.dec ? cut[k] != null && s.fx && s.fx[e.dec] != null && s.fx[e.dec] >= cut[k] : e.f(s); }).map((k) => EX[k].label);
  fn.cuts = cut;   // 상위 10% 필터 문턱(자산 증가율·이익 변동) — 스크린 밖 후보를 같은 잣대로 재도록 출력에 남긴다
  return fn;
}
// 정체성 조건 중 모집단 분포로 정하는 문턱(우량 3년 평균 ROIC 중앙값, 저평가 EBIT/EV·FCF/시총 70백분위) — 스크린 밖 후보(외국 ADR·순위 밖 종목)를
// 서브에이전트가 같은 기준으로 판정할 수 있게 값으로 남긴다. 계산은 coreGate·valueGate 와 같은 모집단.
function gateInfo(c, th, base0, pool) {
  const q = (arr, p) => { const xs = arr.filter((v) => v != null && isFinite(v)).sort((a, b) => a - b); return xs.length >= 10 ? xs[Math.ceil((xs.length - 1) * p)] : null; };
  const pc = (v) => (v == null ? null : Math.round(v * 1000) / 10);
  if (th === "core") return { roic3Median: pc(q(base0.filter((s) => !s.fin).map((s) => s.fx && s.fx.ROIC3), 0.5)) };
  if (th === "value") {
    const u = pool.filter((s) => !s.extra && s.rank <= (c === "korea" ? 200 : 400) && !s.fin);
    return { ebitevP70: pc(q(u.map((s) => s.fx && s.fx.EBITEV), 0.7)), fcfpP70: pc(q(u.map((s) => s.fx && s.fx.FCFP), 0.7)) };
  }
  return null;
}
function pctRank(vals) {
  const xs = vals.filter((v) => v != null && isFinite(v)).sort((a, b) => a - b);
  return (v) => { if (v == null || !isFinite(v) || !xs.length) return 0.5; let lo = 0; while (lo < xs.length && xs[lo] < v) lo++; return xs.length === 1 ? 1 : lo / (xs.length - 1); };
}
const r1 = (v, d = 1) => (v == null || !isFinite(v) ? null : Math.round(v * Math.pow(10, d)) / Math.pow(10, d));
function view(s, score) {
  const pct = (v) => (v == null || !isFinite(v) ? null : r1(v * 100));
  return { ticker: s.ticker, code: s.code, name: s.name, market: s.market, rank: s.rank, score: r1(score, 3),
    price: s.price, mcap: s.mcap, upside: pct(s.upside), tp: s.tp, tpDate: s.tpDate, recomm: s.recomm,
    revG: pct(s.revG), revE: pct(s.revE), qRevYoY: pct(s.qRevYoY), opG: pct(s.opG), opE: pct(s.opE), qOpYoY: pct(s.qOpYoY), ebitYoY: pct(s.ebitYoY),
    roe: r1(s.roe), opm: r1(s.opm), roa: r1(s.roa), ebitM: pct(s.ebitM), debt: r1(s.debt, 0), per: r1(s.per), cnsPer: r1(s.cnsPer), pbr: r1(s.pbr),
    divY: r1(s.divY, 2), payout: pct(s.payout), fin: s.fin || undefined, industry: s.industry || undefined, tpSingle: s.tpSingle || undefined,
    fx: s.fx ? { year: s.fxYear, iss: pct(s.fx.ISS), shy: pct(s.fx.SHY), cov: r1(s.fx.COV, 2), roic: pct(s.fx.ROIC), sroa: pct(s.fx.SROA), streak: s.fx.DSTREAK,
      ag: pct(s.fx.AG), sg1: pct(s.fx.SG1), payoutFy: pct(s.fx.PAYOUT), niPos: s.fx.niPos,
      roic3: pct(s.fx.ROIC3), gpa: pct(s.fx.GPA), buyy: pct(s.fx.BUYY), sg3: pct(s.fx.SG3), fcfm: pct(s.fx.FCFM), netcash: pct(s.fx.NETCASH), sopm: pct(s.fx.SOPM), fcfni: r1(s.fx.FCFNI, 2),
      ebitev: pct(s.fx.EBITEV), fcfp: pct(s.fx.FCFP) } : undefined };
}

(async () => {
  const t0 = Date.now();
  const krPages = LIMIT ? 1 : null;
  let kr = (await rankKR("KOSPI", krPages || 5)).slice(0, LIMIT || 250).concat((await rankKR("KOSDAQ", krPages || 2)).slice(0, LIMIT || 150));
  let us = (await rankUS("NASDAQ", LIMIT ? 1 : 3)).slice(0, LIMIT || 250).concat((await rankUS("NYSE", LIMIT ? 1 : 4)).slice(0, LIMIT || 350));
  // 현 편성 종목은 순위 밖이어도 비교용으로 반드시 포함
  const roster = {};
  ["korea", "us"].forEach((c) => (D[c] || []).forEach((s) => { (roster[c + ":" + s.ticker] = roster[c + ":" + s.ticker] || []).push(s); }));
  const have = new Set(kr.map((s) => "korea:" + s.ticker).concat(us.map((s) => "us:" + s.ticker)));
  Object.keys(roster).forEach((k) => {
    if (have.has(k)) return;
    const [c, t] = k.split(":"); const s0 = roster[k][0];
    if (c === "korea") kr.push({ c, code: t, ticker: t, name: s0.name, market: s0.market, price: null, mcap: null, extra: true });
    else { const m = String(s0.chartUrl || "").match(/\/worldstock\/stock\/([^/]+)\//); if (m) us.push({ c, code: m[1], ticker: t, name: s0.name, market: s0.market, price: null, mcap: null, extra: true }); }
  });
  // 시총 순위(국가 내, 받은 순위 목록 기준)
  [kr, us].forEach((arr) => { arr.filter((s) => !s.extra).sort((a, b) => (b.mcap || 0) - (a.mcap || 0)).forEach((s, i) => { s.rank = i + 1; }); });
  console.log("유니버스: 한국 " + kr.length + " · 미국 " + us.length + " (편성 보충 포함)");

  const done = { korea: 0, us: 0 }, fail = [];
  const enr = await mapLimit(kr.concat(us), 10, async (s) => {
    const r = s.c === "korea" ? await enrichKR(s) : await enrichUS(s);
    if (!r) fail.push(s.c + ":" + s.ticker); else done[s.c]++;
    if ((done.korea + done.us) % 100 === 0) console.log("  … " + (done.korea + done.us) + "종목 (" + Math.round((Date.now() - t0) / 1000) + "초)");
    return r;
  });
  const all = enr.filter(Boolean);
  // 편성 보충 종목은 price 가 없을 수 있다 — 통합 시세로 채운 값 사용(한국), 미국은 순위 밖이면 순위 null
  console.log("지표 수집: 한국 " + done.korea + " · 미국 " + done.us + " · 실패 " + fail.length + (useCurl ? " (curl)" : ""));

  // 주제 기준 팩터(검증된 점수·필터 지표) — 한국 기업현황·미국 SEC/야후
  const { addKrFactors, addUsFactors } = require("./screen-factors");
  await addKrFactors(all.filter((s) => s.c === "korea"), console.log);
  await addUsFactors(all.filter((s) => s.c === "us"), console.log);

  // 저장 전 검사(2026-12-23) — 순위 한 쪽이나 재무 자료를 못 받은 채 저장하면 AAPL·MSFT 같은 종목에 '시총 순위 밖'이라는 거짓 주제 미달이 붙고,
  //   새 시각이 찍혀 약 18시간 동안 다시 돌지도 않는다. 이전 결과보다 20% 넘게 줄었으면 쓰지 않고 실패로 끝낸다(이전 파일 유지).
  if (!LIMIT) {
    let pv = null; try { const w = {}; new Function("window", fs.readFileSync(path.join(ROOT, "data", "discovery-candidates.js"), "utf8"))(w); pv = w.DISCOVERY_CANDIDATES; } catch (_e) { pv = null; }
    let pu = null; try { pu = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "screen-universe.json"), "utf8")).items; } catch (_e) { pu = null; }
    ["korea", "us"].forEach((c) => {
      const nowN = all.filter((s) => s.c === c).length, nowFx = all.filter((s) => s.c === c && s.fx).length;
      const wasN = pv && pv.universe ? pv.universe[c] : 0, wasFx = pu ? pu.filter((s) => s.c === c && s.fx).length : 0;
      if (nowN < wasN * 0.8 || nowFx < wasFx * 0.8) throw new Error(c + " 지표 " + nowN + "종목(이전 " + wasN + ")·재무 팩터 " + nowFx + "(이전 " + wasFx + ") — 받기 실패로 보고 이전 결과를 둔다");
    });
  }

  const groups = {};
  ["korea", "us"].forEach((c) => {
    const pool = all.filter((s) => s.c === c);
    Object.keys(RULES[c]).forEach((th) => {
      const rule = RULES[c][th];
      const key = c + "|" + th;
      const members = (D[c] || []).filter((s) => s.theme === th);
      const inGroup = new Set(members.map((s) => s.ticker));
      const base0 = pool.filter((s) => !s.extra && rule.ok(s));
      const gate = rule.gate ? rule.gate(base0, pool) : () => true;
      const okAll = (s) => rule.ok(s) && gate(s);
      const base = base0.filter(gate);
      const whyEx = exFilter(rule, base);
      const elig = base.filter((s) => !whyEx(s).length);
      // 백분위는 '적격 후보 + 현 편성'을 한 모집단으로 — 편성 종목도 같은 잣대로 나란히 본다
      const memRows = pool.filter((s) => inGroup.has(s.ticker));
      const popn = elig.concat(memRows.filter((s) => !elig.includes(s)));
      const F = new Map(popn.map((s) => [s, feat(s)]));
      const pr = {}; Object.keys(rule.w).forEach((k) => { pr[k] = pctRank(popn.map((s) => F.get(s)[k])); });
      // 이익 안정성(5년 ROA 변동)은 금융·비금융을 따로 순위 매긴다 — 은행은 ROA 수준 자체가 1% 안팎이라 변동이 작게 재져 업종 간 비교가 안 된다
      const prFin = {}, prNon = {};
      ["sroa"].filter((k) => k in rule.w).forEach((k) => { prFin[k] = pctRank(popn.filter((s) => s.fin).map((s) => F.get(s)[k])); prNon[k] = pctRank(popn.filter((s) => !s.fin).map((s) => F.get(s)[k])); });
      const rk = (k, s) => (k in prFin ? (s.fin ? prFin[k] : prNon[k])(F.get(s)[k]) : pr[k](F.get(s)[k]));
      const score = (s) => Object.keys(rule.w).reduce((acc, k) => acc + rule.w[k] * rk(k, s), 0);
      const otherTheme = (t) => (roster[c + ":" + t] || []).map((x) => x.theme).filter((x) => x !== th);
      // 이미 정식 편성(어느 주제든)에 있는 종목·같은 회사(다른 주식 종류)는 '새 종목'이 아니라 뺀다.
      // 주목·관심·보유(정식 밖 목록) 종목은 후보로 남기되 alsoIn 으로 표시한다. 후보끼리도 같은 회사는 한 번만.
      const formalRows = (D[c] || []).filter((m) => !/^(spotlight|watch|hold)$/.test(m.theme));
      const formalT = new Set(formalRows.map((m) => m.ticker));
      const groupCos = new Set(formalRows.map((m) => coKey(m.name)).concat(pool.filter((s) => formalT.has(s.ticker)).map((s) => coKey(s.name))));
      const seenCo = new Set();
      // 재무 팩터가 없는 종목(대개 IFRS 로 공시하는 외국 ADR)은 건전성 필터·점수 재료를 잴 수 없어 '걸리지 않음·중립 점수'로 통과한다.
      //   그대로 점수순으로 세우면 판정하지 못한 종목이 목록을 채운다(2026-11-13 미국 배당 후보 25개 중 21개·우량 14개 — KB·신한 같은 한국 금융지주 ADR 포함).
      //   판정한 종목을 먼저 TOP_N 개, 판정하지 못한 종목은 그 뒤에 NOFX_N 개까지만 싣는다(세션이 문턱으로 직접 판정 — CLAUDE.md §3-6). 적격 판정(elig)·점수는 그대로.
      const ranked = elig.filter((s) => !formalT.has(s.ticker) && !groupCos.has(coKey(s.name)))
        .map((s) => ({ s, sc: score(s) })).sort((a, b) => b.sc - a.sc);
      const oneCo = ({ s }) => (seenCo.has(coKey(s.name)) ? false : seenCo.add(coKey(s.name)));
      const judged = ranked.filter(({ s }) => !!s.fx).filter(oneCo).slice(0, TOP_N);
      const blind = ranked.filter(({ s }) => !s.fx).filter(oneCo).slice(0, NOFX_N);
      const cands = judged.concat(blind)
        .map(({ s, sc }) => Object.assign(view(s, sc), otherTheme(s.ticker).length ? { alsoIn: otherTheme(s.ticker) } : {}));
      const inc = members.map((m) => {
        const row = pool.find((s) => s.ticker === m.ticker);
        const v = row ? view(row, score(row)) : { ticker: m.ticker, name: m.name, score: null };
        // 편성 종목의 추세 붕괴는 엔진 세 신호(stock-ta.js)로 판정한다(CLAUDE.md §6) — 월봉 근사는 신호가 없는 후보용이라 여기선 뺀다
        // 미달 문구 — 걸린 조건과 값을 함께 적는다(whyNot·gateWhy, 2026-11-14 — 판정은 그대로)
        const idFail = (r) => { if (rule.ok(r)) { const g = gateWhy(c, th, r, gateInfo(c, th, base0, pool)); return "정체성 조건 미달(" + (th === "core" ? "3년 평균 ROIC 상위 절반" : "EBIT/EV·FCF 수익률 상위 30%") + ")" + (g ? ": " + g : ""); }
          const w = whyNot(c, th, r); return "정체성 조건 미달" + (w.length ? ": " + w.join(" · ") : ""); };
        const fails = row ? (okAll(row) ? [] : [idFail(row)]).concat(whyEx(row).filter((w0) => w0 !== EX.trend.label)) : null;
        // 걸린 조건의 기계용 키(문구는 숫자가 매일 바뀐다) — 결격 점검이 '판정 뒤에 새로 걸린 조건'을 가려내는 데 쓴다(check-defects)
        let failKeys = null;
        if (fails && fails.length) {
          try {
            const idk = okAll(row) ? [] : rule.ok(row) ? ["gate"] : whyNot(c, th, row, true);
            failKeys = (idk.length || okAll(row) ? idk : ["id"]).concat((rule.ex || []).filter((k) => k !== "trend" && whyEx(row).indexOf(EX[k].label) >= 0).map((k) => "ex:" + k));
          } catch (_e) { failKeys = null; }
        }
        return Object.assign(v, { tier: m.tier, passesRule: row ? !fails.length : null }, fails && fails.length ? { fails } : {}, failKeys && failKeys.length ? { failKeys } : {});
      }).sort((a, b) => (a.score == null) - (b.score == null) || (a.score - b.score));
      const cutsPct = {}; Object.keys(whyEx.cuts || {}).forEach((k) => { const v = whyEx.cuts[k]; if (v != null) cutsPct[k] = Math.round(v * 1000) / 10; });
      // 근접 후보(2026-11-14 — 출력만 더함): 건전성 필터는 모두 통과하고 정체성 조건을 딱 하나, 그것도 문턱 가까이에서 못 채운 종목
      //   (예: 우량 '시총 상위 60'에 64위, 배당 '수익률 3.5%'에 3.1%, 저평가 EBIT/EV 문턱의 80% 이상). 적자·희석·자산 급증 같은 건전성 필터에 걸린 종목은 근접이 아니다.
      //   결격이 14일 넘게 대체 없이 남으면 후보 범위를 '스크린 26~50위·근접 후보'로 넓히게 돼 있는데(CLAUDE.md §3-7) 이 목록을 낸 적이 없었다
      //   (check-defects·deep-packets 는 nearMiss 를 읽기만 했다 — 한국 우량처럼 적격 후보가 4개뿐인 그룹은 넓힐 자료가 없었다).
      //   후보(candidates)·편성 판정·점수는 그대로다. 그림자 편성(shadow-track)은 candidates·incumbents 만 읽어 영향 없음.
      let nearMiss = [];
      try {
        const featOf = (s) => F.get(s) || feat(s);
        const scoreAny = (s) => Object.keys(rule.w).reduce((acc, k) => acc + rule.w[k] * ((k in prFin ? (s.fin ? prFin[k] : prNon[k]) : pr[k])(featOf(s)[k])), 0);
        const gi = gateInfo(c, th, base0, pool);
        nearMiss = pool.filter((s) => !s.extra && !formalT.has(s.ticker) && !groupCos.has(coKey(s.name)) && !elig.includes(s)).map((s) => {
          if (!s.fx) return null;                                             // 재무 자료가 없으면 건전성 필터를 '통과'했다고 볼 수 없다
          if (whyEx(s).length) return null;                                   // 건전성 필터(추세 포함)에 걸리면 근접 아님
          let f = null;
          if (!rule.ok(s)) { const w = nearOne(c, th, s); if (w && gate(s)) f = "정체성 조건 미달: " + w; }
          else if (!gate(s) && gateNear(c, th, s, gi)) { const g = gateWhy(c, th, s, gi); f = "정체성 조건 미달(" + (th === "core" ? "3년 평균 ROIC 상위 절반" : "EBIT/EV·FCF 수익률 상위 30%") + ")" + (g ? ": " + g : ""); }
          return f ? { s, f, sc: scoreAny(s) } : null;
        }).filter(Boolean).sort((a, b) => b.sc - a.sc)
          .filter(({ s }) => (seenCo.has(coKey(s.name)) ? false : seenCo.add(coKey(s.name)))).slice(0, 15)
          .map(({ s, f, sc }) => Object.assign(view(s, sc), { fails: [f] }, otherTheme(s.ticker).length ? { alsoIn: otherTheme(s.ticker) } : {}));
      } catch (e) { console.log("  근접 후보 계산 실패(" + key + ") — 건너뜀: " + (e && e.message)); nearMiss = []; }
      groups[key] = { rule: rule.label, weights: rule.w, eligible: elig.length, filtered: base.length - elig.length,
        gateThresholds: gateInfo(c, th, base0, pool) || undefined, filterCuts: Object.keys(cutsPct).length ? cutsPct : undefined, incumbents: inc, candidates: cands,
        nearMiss: nearMiss.length ? nearMiss : undefined };
    });
  });

  // 주제 팩터를 못 받은 종목(미국은 대개 IFRS 로 공시하는 외국 ADR — SEC us-gaap frames 에 없다). 저평가 정체성(EBIT/EV·FCF)은 팩터가 없으면 통과할 수 없어
  // 이 목록의 종목은 저평가 후보에서 빠진다 — 서브에이전트가 gateThresholds 로 직접 판정할 수 있게 남긴다.
  const noFx = (c, cap) => all.filter((s) => s.c === c && !s.extra && !s.fx && s.rank <= cap).sort((a, b) => a.rank - b.rank).map((s) => s.ticker + " " + s.name + " #" + s.rank);
  // 주목·관심 종목의 재무 값(같은 잣대) — Top Pick 후보에 주목·관심 편성 종목도 넣는다(2026-10-30 사용자 요청, lib-picks.js). 출력만 더한다(주제 후보·편성 판정 불변).
  const personal = { korea: {}, us: {} };
  //   보유 종목도 같은 값을 남긴다(2026-11-14 — 종목 상세 '건강 점검' 표시용. 보유는 Top Pick 후보가 아니다 — lib-picks canPick)
  ["korea", "us"].forEach((c) => (D[c] || []).filter((m) => m.theme === "spotlight" || m.theme === "watch" || m.theme === "hold").forEach((m) => {
    const row = all.find((s) => s.c === c && s.ticker === m.ticker);
    if (row && !personal[c][m.ticker]) personal[c][m.ticker] = view(row, null);
  }));
  const outObj = { asOf: today, builtAt: new Date().toISOString(), source: "네이버 증권 시가총액 순위·재무(연간·분기)·컨센서스 — scripts/screen-discovery.js",
    universe: { korea: kr.length, us: us.length, failed: fail.length }, note: "후보 생성용 스크린 — 편입·교체 판단은 세션 검증과 CLAUDE.md §5 기준으로만",
    noFactors: { us: noFx("us", 450), korea: noFx("korea", 250) }, personal, groups };
  // 전 유니버스 재무 값 — 주목 스크린(screen-watch.js)의 '우량 기업' 관문용(2026-10-30). 가격에 따라 매일 바뀌는 값(시세·시총·PER·PBR·배당수익률·
  //   상승여력)은 빼고 한 줄에 한 종목으로 쓴다(매일 커밋의 차이를 줄인다). 앱은 읽지 않는다.
  const uni = all.filter((s) => s.c === "korea" || s.c === "us").sort((a, b) => (a.c < b.c ? -1 : a.c > b.c ? 1 : 0) || ((a.rank || 1e9) - (b.rank || 1e9)) || (a.ticker < b.ticker ? -1 : 1))
    .map((s) => {
      const v = view(s, null); ["price", "mcap", "upside", "tp", "tpDate", "per", "cnsPer", "pbr", "divY", "score", "recomm"].forEach((k) => delete v[k]);
      // 주목 스크린 관문 재료 중 view 에 없는 것 — 영업이익 1년 성장·ROA 변화(%)·피오트로스키 F(0~9)
      if (v.fx && s.fx) { const p1 = (x) => (x == null || !isFinite(x) ? null : r1(x * 100)); v.fx.opg = p1(s.fx.OPG); v.fx.droa = p1(s.fx.DROA); v.fx.f = s.fx.F == null ? null : s.fx.F; }
      return JSON.stringify(Object.assign({ c: s.c }, v));
    });
  fs.writeFileSync(path.join(ROOT, "data", "screen-universe.json"), "{\"asOf\":\"" + today + "\",\"note\":\"발굴 스크린 유니버스의 재무 값(시총 순위·연간·분기 성장·lib-factors 팩터) — screen-discovery.js 가 쓰고 screen-watch.js 가 읽는다\",\"items\":[\n" + uni.join(",\n") + "\n]}\n");
  fs.writeFileSync(OUT,
    "// 주간 심층 발굴 후보 — scripts/screen-discovery.js 가 생성(LLM 토큰 0). 앱은 로드하지 않는다(sw.js SHELL 에 넣지 말 것).\n" +
    "// groups[\"<country>|<theme>\"] = {rule 하드 조건, weights 점수 가중, eligible 적격 수, incumbents 현 편성(점수 낮은 순·같은 잣대), candidates 상위 후보}\n" +
    "// 수치 단위: 성장률·upside·마진·배당성향 %, ROE·ROA·opm %, debt 부채비율 %, per·pbr 배, divY %. 시세·재무는 생성 시점 네이버 값.\n" +
    "window.DISCOVERY_CANDIDATES = " + JSON.stringify(outObj, null, 1) + ";\n");
  console.log("discovery-candidates.js 기록 — " + Object.keys(groups).map((k) => k + " 적격 " + groups[k].eligible).join(" · ") +
    " (" + Math.round((Date.now() - t0) / 1000) + "초)");
})().catch((e) => { console.error((process.env.GITHUB_ACTIONS ? "::warning::" : "") + "screen-discovery 실패: " + (e && e.message)); process.exit(1); });
