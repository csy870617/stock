#!/usr/bin/env node
// 매일 분석 자동화(Claude API) — 시황(통합·미국·한국)·거시 유동성 판단·연준/한은 뉴스 판단·지수 대응 4개·오늘의 Top Pick.
//
// 왜(2026-10-21 사용자 요청 'API 로 바꿔서 좋아지는 것 다 넣어줘'): 이 항목들은 A 루틴 세션이 써야만 갱신돼,
//   루틴이 조용히 실패하거나 순서를 건너뛰면 그날 화면이 비거나 하루 늦었다(10/20 '데이터 신선도' 사례).
//   refresh-quotes Action 이 시세·지표를 만든 직후 이 스크립트가 같은 숫자로 쓰면 세션 없이도 매 거래일 채워진다.
//
// 흐름: ①research — 웹 검색(Opus 5.6, 최대 6회)으로 최근 미·한 증시 원인·연준/한은 발언·이번 주 일정을 메모로
//       ②compose — 검색 없이 데이터(지수·유동성 baseline·금리 경로·편성 표) + 메모 → 정해진 JSON
//       ③검사 — 매매 지시 문구·Top Pick 규칙(lib-picks 순위 1~3위 그대로 — 건강 관문·점수(주주환원·자본효율 절반 + 성장 절반, 2026-11-26~), 2026-10-27~ · 가격 의존 수치 금지)·출처 번호
//       ④반영 — recommendations.js(시황·Top Pick, update-reco.js 가드레일 통과) · liquidity.js · index-notes.js · ai-status.js
//
// 덮어쓰기 규칙(세션 작업을 지우지 않는다):
//   --if-stale(Action) — 항목별로 '오늘 데이터(T)로 아직 안 쓴 것' 또는 'AI 가 쓴 것인데 새 종가·바뀐 재료가 생긴 것'만 쓴다
//     (바뀐 재료 = 종가일은 같아도 지수 종가·등락·한국 수급·신호가 달라짐 — 잠정 → 확정 종가, Top Pick 은 순위 1~3위 종목이 달라짐).
//     세션이 같은 T 로 쓴 문장은 그대로 둔다. 저녁(미국 마감 뒤) 실행은 AI 가 쓴 문장을 새 종가로 다시 쓰고,
//     세션이 쓴 시황·유동성·지수 대응도 '새 종가가 나온 뒤 아무도 고치지 않았으면' 다시 쓴다(Top Pick 은 세션 것 유지).
//   인자 없이 실행하면 네 항목을 모두 다시 쓴다(수동).
//   매 실행 맨 앞에 결정적 정리(API·키 없이): 지수 대응 신호(sig*)를 indices.js 등급으로, Top Pick 이 순위 1~3위와 같은 세 종목이면 순서를 맞춘다.
//   --reapply — API 를 부르지 않고 이번 실행의 결과(.ai-cache/daily.json)를 다시 얹는다(Action rebase 충돌 복구용).
//     이번 실행이 계획할 때 본 문장이 원격에서 바뀌었으면(그 사이 세션이 씀) 원격을 남긴다.
//
//   --who — API 를 부르지 않고 지금 화면 문장을 누가 썼는지(AI 작성분·세션 작성분·미작성)와 결정적 정리 할 일만 보인다(세션 점검용, 키 불필요).
//   --sync — 결정적 정리만 하고 끝낸다(API·키 불필요 — 세션용).
//   --seen — --sync 에 더해 지금 문장 지문을 지금 종가 기준으로 daily.seen 에 적는다. 미국 마감 뒤(그 마감 Action 전)에 시황·유동성·지수 대응을
//     쓴 세션이 돌린다 — 안 돌리면 다음 실행은 처음 보는 세션 문장을 미국 마감 전에 쓴 것으로 본다(아래 nextSeen).
//
// 사용법: ANTHROPIC_API_KEY=… node scripts/ai-daily.js [--if-stale] [--reapply] [--dry] | node scripts/ai-daily.js --who | --sync [--seen]
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");
const L = require("./lib-claude");
const LP = require("./lib-picks");
const { isBlockedSource, priceNumberIn, indexSigDiff, IDX_SIG } = require("./validate-reco");

const args = process.argv.slice(2);
const IF_STALE = args.includes("--if-stale"), REAPPLY = args.includes("--reapply"), DRY = args.includes("--dry"), WHO = args.includes("--who");
const SYNC = args.includes("--sync"), SEEN = args.includes("--seen");
const today = new Date().toISOString().slice(0, 10);
const IDX_KEYS = ["nasdaq", "dow", "kospi", "kosdaq"];
const MACRO_KEYS = ["usdkrw", "dxy", "wti", "gold"];   // 환율·원자재(indices.js macro, 2026-10-23~) — 지수와 같은 형식의 분석을 index-notes.js 에 함께 쓴다
const ITEMS = ["market", "liquidity", "indexNotes", "topPicks"];

let IX_CACHE = null;
const macroOf = (k) => ((IX_CACHE && IX_CACHE.macro) || []).find((m) => m.key === k) || null;
function loadAll() {
  return {
    D: L.loadWin("recommendations.js", "STOCK_DATA"), IX: (IX_CACHE = L.loadWin("indices.js", "INDEX_TA")), IN: L.loadWin("index-notes.js", "INDEX_NOTES"),
    LQ: L.loadWin("liquidity.js", "LIQUIDITY_DATA"), A: L.loadWin("liquidity-auto.js", "LIQUIDITY_AUTO"), FW: L.loadWin("liquidity-flow.js", "LIQUIDITY_FLOW"), TA: L.loadWin("stock-ta.js", "STOCK_TA"),
    EV: (L.loadWin("events.js", "STOCK_EVENTS") || {}).items || {}, FU: (L.loadWin("fundamentals.js", "STOCK_FUND") || {}).items || {},
    Q: L.loadWin("quotes.js", "STOCK_QUOTES") || {}, CA: L.loadWin("candidates.js", "CANDIDATES") || { groups: {} },
    DC: L.loadWin("discovery-candidates.js", "DISCOVERY_CANDIDATES"), RV: (L.loadWin("revisions.js", "STOCK_REVISIONS") || {}).items || {},
    SE: L.loadWin("sentiment.js", "MARKET_SENTIMENT"),
  };
}
// 마지막으로 끝난 정규장 날짜(한국·미국) — 저녁 실행이 '새 종가가 생겼나'를 본다
function basisOf(Q) {
  const ix = Q.indices || {};
  return { kr: (ix.kospi && ix.kospi.closeDate) || null, us: (ix.sp500 && ix.sp500.closeDate) || null };
}
// 지금 보이는 문장이 AI 가 쓴 것인지 — 지난 실행이 남긴 지문과 비교(항목 화면 문장 전체 지문 — lib-claude aiSig)
function sigs(S) {
  const X = { D: S.D, LQ: S.LQ, IN: S.IN }, o = {};
  ITEMS.forEach((k) => { o[k] = L.aiSig(k, X); });
  return o;
}
// 세션이 쓴 문장도 '새 종가가 나온 뒤 아무도 고치지 않았으면' 저녁에 새 종가로 다시 쓰는 항목(Top Pick 은 세션 판단이라 제외).
// 왜: A 루틴(09:07 UTC)은 미국 장 시작 전에 쓰고, 예약 Action 은 몇 시간씩 늦게 돌아(아침 ~12:30·저녁 ~00:00 UTC)
//   세션이 쓴 날은 미국 마감 뒤에도 하루 묵은 시황이 다음 아침까지 남았다(2026-10-21 점검).
const REFRESH_SESSION = ["market", "liquidity", "indexNotes"];
const newer = (a, b) => !!(a && b && ((a.kr || "") > (b.kr || "") || (a.us || "") > (b.us || "")));
// seen = 실행마다 본 문장 지문과 '그 문장이 기대는 종가 기준'(+ basis: 그 실행이 본 종가 기준). 지문이 그대로면 적어 둔 기준을 잇고,
//   이번 실행이 쓴 항목(fresh)과 --seen(exact)은 지금 기준으로 적는다.
// 처음 보는 지문(지난 관찰 뒤 세션이 쓴 문장)은 한국은 지금 기준, 미국은 지난 관찰 때 기준으로 적는다 — 세션 문장은 A 루틴
//   (09:07 UTC, 한국 마감 뒤·미국 마감 전)이 쓴다. 2026-11-07 점검: 예전엔 지금 기준으로 적어, A 가 고친 시황·지수 대응을 미국 마감 뒤
//   실행이 처음 보면(그 사이 한국 마감 실행이 없던 날) '새 종가 뒤 아무도 고치지 않음'이 영영 성립하지 않았다 — 11/05 미국장 문장이 주말 내내 남음.
//   미국 마감 뒤(그 마감 Action 전)에 쓴 세션은 --seen 으로 지금 기준을 적어 두면 다시 쓰이지 않는다.
function firstBasis(prevSeen, basis, fallback) {
  const pb = (prevSeen && prevSeen.basis) || fallback || null;   // 예전 기록엔 seen.basis 가 없어 지난 성공 실행의 종가 기준으로 대신한다
  return { kr: basis.kr, us: pb && pb.us && basis.us && pb.us < basis.us ? pb.us : basis.us };
}
function nextSeen(prevSeen, cur, basis, o) {
  o = o || {};
  const items = {}, p = (prevSeen && prevSeen.items) || {}, first = o.exact ? basis : firstBasis(prevSeen, basis, o.prevBasis);
  ITEMS.forEach((k) => {
    items[k] = (o.fresh || []).includes(k) ? { sig: cur[k], basis }
      : p[k] && L.sameSig(p[k].sig, cur[k]) ? { sig: cur[k], basis: p[k].basis } : { sig: cur[k], basis: first };
  });
  return { at: new Date().toISOString(), basis, items };
}
// 문장이 기대는 재료의 지문 — AI 가 쓴 항목마다 쓸 때 daily.inputs 에 남기고, 종가일이 같아도 재료가 바뀌면 그 AI 문장을 다시 쓴다.
//   2026-11-07 점검: 15:45 KST 직후 실행이 잠정 종가(코스피 5,050.29·−6.19%)로 쓴 시황·지수 대응이, 16:30 KST 뒤 확정 종가(5,059.69·−6.02%)로
//   다시 돈 실행에선 종가일이 같아 그대로 남았다. 시황 = 지수 4개 종가·등락 + 코스피·코스닥 최근일 수급, 지수 대응 = 그것 + 8개 항목의
//   단·중·장기 등급(환율·원자재 값은 거의 24시간 움직여 넣지 않는다 — 실행마다 다시 쓰게 된다).
const INPUT_ITEMS = ["market", "indexNotes"];
function inputsOf(IX) {
  const idx = (IX && IX.indices) || [], sg = (x) => x.key + " " + IDX_SIG.map((p) => (x[p[1]] && x[p[1]].signal) || "").join("/");
  const nums = idx.map((i) => { const f = (i.flows && i.flows.last) || {}; return i.key + " " + i.level + " " + i.change + " " + [f.f, f.o, f.p].join("/"); });
  return { market: L.fpOf(nums.join("\n")), indexNotes: L.fpOf(nums.concat(idx.concat((IX && IX.macro) || []).map(sg)).join("\n")) };
}
// 다음 daily.inputs — 이번에 쓴 항목은 지금 지문. 재료가 바뀌었는데 못 쓴 AI 문장은 예전 지문을 남겨(없으면 'pending') 다음 실행이 다시 시도하고,
//   지문 없는 AI 문장(이 기록 전에 쓴 것)은 처음 본 지금 재료로 적는다.
function nextInputs(pin, P, wrote) {
  const o = Object.assign({}, pin || {});
  INPUT_ITEMS.forEach((k) => {
    const x = P.items[k];
    if (wrote.includes(k)) o[k] = P.inputs[k];
    else if (!o[k] && x.mine) o[k] = x.moved ? "pending" : P.inputs[k];
  });
  return o;
}
// o.sigDiff = 결정적 정리가 맞추기 전의 지수 대응 신호 어긋남, o.top = 오늘의 Top Pick 순위 1~3위(나라별)
function plan(S, st, o) {
  o = o || {};
  const T = S.TA && S.TA.asOf, basis = basisOf(S.Q), prev = st.daily || {}, cur = sigs(S), inputs = inputsOf(S.IX), pin = prev.inputs || {}, top = o.top;
  const stale = {
    market: !(S.D.marketNoteAsOf >= T),
    liquidity: !(S.LQ && S.LQ.asOf >= T),
    indexNotes: !(S.IN && S.IX && S.IN.asOf === S.IX.asOf),
    topPicks: !(S.D.topPicks && S.D.topPicks.asOf >= T),
  };
  const newClose = !!(prev.basis && (prev.basis.kr !== basis.kr || prev.basis.us !== basis.us));
  // AI 문장의 재료가 바뀌었나 — 시황·지수 대응은 재료 지문(지수 대응은 신호 어긋남도 — 문장이 옛 신호를 설명한다),
  //   Top Pick 은 순위 1~3위 종목(같은 세 종목이면 순서는 결정적 정리가 맞춘다)
  const tpSet = (c) => (((S.D.topPicks || {})[c]) || []).map((x) => x.ticker).sort().join();
  const moved = {
    market: !!(pin.market && pin.market !== inputs.market),
    liquidity: false,
    indexNotes: !!(pin.indexNotes && pin.indexNotes !== inputs.indexNotes) || (o.sigDiff || []).length > 0,
    topPicks: !!top && ["korea", "us"].some((c) => top[c].length === 3 && top[c].slice().sort().join() !== tpSet(c)),
  };
  // 순위가 3종목 미만인 나라가 있으면 Top Pick 은 쓸 수 없다(검사가 막는다) — 할 일에서 빼 빈 호출을 막는다
  const blocked = { topPicks: !!top && ["korea", "us"].some((c) => top[c].length < 3) };
  const seen = prev.seen || {}, seenItems = seen.items || {}, first = firstBasis(seen, basis, prev.basis);
  const out = {};
  ITEMS.forEach((k) => {
    const mine = L.sameSig(prev.sig && prev.sig[k], cur[k]);
    const sn = seenItems[k], snBasis = sn && L.sameSig(sn.sig, cur[k]) ? sn.basis : first;   // 처음 보는 지문은 nextSeen 과 같은 규칙으로
    const outdated = !stale[k] && !mine && REFRESH_SESSION.includes(k) && newer(basis, snBasis);
    const can = !blocked[k];
    out[k] = { stale: stale[k], mine, moved: moved[k], outdated, blocked: !can,
      need: can && (stale[k] || (mine && (newClose || moved[k])) || outdated), write: can && (!IF_STALE || stale[k] || mine || outdated) };
  });
  return { T, basis, newClose, inputs, items: out, cur, run: !IF_STALE || ITEMS.some((k) => out[k].need) };
}
const MOVED_KO = { market: "종가 숫자 바뀜", indexNotes: "숫자·신호 바뀜", topPicks: "순위 종목 바뀜" };
const planLine = (P) => "ai-daily: T " + P.T + " · 종가 한국 " + P.basis.kr + " 미국 " + P.basis.us + " · " + ITEMS.map((k) => {
  const x = P.items[k];
  return k + (x.blocked ? "(순위 3종목 미만 — 유지)" : x.stale ? "(미작성)" : x.mine ? (x.moved && !P.newClose ? "(AI 작성분 — " + MOVED_KO[k] + ")" : "(AI 작성분)")
    : x.outdated ? "(세션 작성분 — 새 종가로 갱신)" : "(세션 작성분)");
}).join(" ");

// ── 프롬프트 재료 ──
const n2 = (v) => (v == null || !isFinite(v) ? "–" : (Math.round(v * 100) / 100).toString());
const sgn = (v) => (v == null || !isFinite(v) ? "–" : (v > 0 ? "+" : "") + n2(v));
// 코스피·코스닥 수급 줄 — indices.js flows(한국거래소 집계 확정치, 억원 — lib-flows.js)
const flowSgn = (v) => (v > 0 ? "+" : "") + Math.round(v || 0).toLocaleString("en-US");
const flowPart = (o) => "외국인 " + flowSgn(o && o.f) + "·기관 " + flowSgn(o && o.o) + "·개인 " + flowSgn(o && o.p);
function flowLine(F) {
  if (!F || !F.last) return null;
  const sk = F.streak || {}, st = (v) => (v > 0 ? "순매수 " : "순매도 ") + Math.abs(v || 0) + "일";
  return "  수급(투자자별 순매수, 억원, " + F.asOf + "까지): 최근일 " + flowPart(F.last) + " | 5일 " + flowPart(F.s5) + " | 20일 " + flowPart(F.s20) +
    " | 60일 " + flowPart(F.s60) + " | 연속 외국인 " + st(sk.f) + "·기관 " + st(sk.o) + "·개인 " + st(sk.p);
}
function indexBlock(IX) {
  const per = { short: "단기(일봉)", mid: "중기(주봉)", long: "장기(월봉)" };
  return (IX.indices || []).map((i) => {
    const lines = ["short", "mid", "long"].map((k) => {
      const x = i[k] || {};
      return "  " + per[k] + ": 등급 " + (x.signal || "–") + " · 추세 " + (x.trend || "–") + " · " + (x.metrics || []).map((m) => m[0] + " " + m[1]).join(" | ");
    });
    const fl = flowLine(i.flows);
    if (fl) lines.push(fl);
    const v = i.val;
    if (v) lines.push("  밸류에이션(구성 종목 합산 추정, " + v.asOf + " 종가): PER " + v.per + "배(최근 4분기" + (v.perPos ? ", 흑자 기업만 " + v.perPos + "배" : "") + ")" +
      (v.fper ? " · 선행 PER " + v.fper + "배(" + v.fwd + ")" : "") + " · PBR " + v.pbr + "배");
    return "- " + i.key + " (" + i.name + "): " + i.level + " " + i.change + " (" + (i.period || "") + ")\n" + lines.join("\n");
  }).join("\n") + macroBlock(IX);
}
// 환율·원자재 — 엔진 등급(USD 는 달러 기준: 매수 쪽 = 원/달러 상승·원화 약세)과 관련 정보(사실 숫자)
function macroBlock(IX) {
  const per = { short: "단기(일봉)", mid: "중기(주봉)", long: "장기(월봉)" };
  const pc = (v) => (v == null ? "–" : (v > 0 ? "+" : "") + v + "%");
  return (IX.macro || []).map((m) => {
    const f = m.facts || {}, ch = f.chg || {}, rel = f.rel || {}, mk = rel.market || {};
    const lines = ["short", "mid", "long"].map((k) => {
      const x = m[k] || {};
      return "  " + per[k] + ": 등급 " + (x.signal || "–") + " · 추세 " + (x.trend || "–") + " · " + (x.metrics || []).map((q) => q[0] + " " + q[1]).join(" | ");
    });
    lines.push("  관련 정보: 1주 " + pc(ch.w1) + " · 1개월 " + pc(ch.m1) + " · 3개월 " + pc(ch.m3) + " · 올해 " + pc(ch.ytd) + " · 1년 " + pc(ch.y1) +
      " · 52주(종가) " + f.lo52 + "~" + f.hi52 + " 중 " + f.pos52 + "% 위치 · 50일선 대비 " + pc(f.ma50) + " · 200일선 대비 " + pc(f.ma200) + " · 60일 변동성 " + f.vol60 + "%(10년 중 " + f.volPct + "백분위)");
    const mkt = Object.keys(mk).map((k) => (k === "kospi" ? "코스피" : "나스닥") + " 상관 " + mk[k].corr + "(β " + mk[k].beta + ")").join(" · ");
    if (mkt) lines.push("  최근 " + rel.weeks + "주 주간 상관: " + mkt);
    const mv = (a) => (a || []).map((x) => x.name + "(" + x.th + " " + x.corr + ")").join(", ");
    if ((rel.pos || []).length) lines.push("  같이 움직인 편성·주목·관심·보유 종목: " + mv(rel.pos));
    if ((rel.neg || []).length) lines.push("  반대로 움직인 종목: " + mv(rel.neg));
    return "\n- " + m.key + " (" + m.name + " · " + m.sub + "): " + m.level + m.unit + " " + m.change + " (" + m.asOf + " 마감" + (m.key === "usdkrw" ? ", 등급은 달러 기준" : "") + ")\n" + lines.join("\n");
  }).join("");
}
// 돈의 흐름(update-liquidity-flow.js — 사전 등록 검증을 통과한 흐름 점수·지표, 2026-10-30~)
function flowBlock(FW) {
  if (!FW || !FW.us) return "";
  const one = (c, nm) => {
    const o = FW[c]; if (!o) return "";
    const comps = (o.comps || []).map((x) => x.name + " " + (x.value == null ? "–" : x.value + (x.unit ? " " + x.unit : "")) + (x.chg != null ? "(3개월 " + (x.chg > 0 ? "+" : "") + x.chg + x.chgUnit + ")" : "") + " " + (x.state || "")).join(" · ");
    return "돈의 흐름 " + nm + "(" + FW.asOf + "): " + (o.level ? o.level + " — 흐름 점수 " + o.score + ", 최근 5년 중 하위부터 " + Math.round(o.pct * 100) + "% 위치" : "흐름 점수 계산 못 함(자료 부족 — 단계를 말하지 말 것)") + " · " + comps +
      (o.risk ? " · 신용 경고 " + (o.risk.of < 4 ? "(4개 중 " + o.risk.of + "개만 확인 — 나머지는 자료 없음) " : "") + o.risk.on + "/" + o.risk.of + "(" + o.risk.items.filter((x) => x.on).map((x) => x.name).join("·") + ")" : "");
  };
  const E = FW.evidence || {};
  return [one("us", "미국"), one("korea", "한국"),
    "검증(사전 등록): 미국 — " + ((E.us || {}).flow || "") + " " + ((E.us || {}).risk || "") + " / 한국 — " + ((E.korea || {}).flow || "") + " " + ((E.korea || {}).risk || "") + " / " + (E.gauge || "")].filter(Boolean).join("\n");
}
// 시장 심리 온도계(update-sentiment.js — 공포 ↔ 환호 0~100, 2026-11-06~). 지금 분위기(사실)이고, 검증은 미국 '극도의 공포 뒤 3개월 추가 급락'만 통과
function sentimentBlock(SE) {
  if (!SE) return "";
  const one = (c, nm) => {
    const o = SE[c]; if (!o) return "";
    const comps = (o.comps || []).map((x) => x.name + " " + (x.value == null ? "–" : x.value + (x.unit ? x.unit : "")) + "(환호 쪽 " + (x.pct == null ? "–" : x.pct) + ")").join(" · ");
    return "시장 심리 " + nm + "(" + o.asOf + "): " + o.score + " " + o.level + "(0 극도의 공포~100 극도의 환호, 직전 5년 안 위치) · 1주 전 " + (o.prev || {}).w1 + " · 1개월 전 " + (o.prev || {}).m1 + " · " + comps +
      " · 검증: " + ((o.evidence || {}).verdict || "") + (o.evidence && o.evidence.fearCrash && o.evidence.fearCrash.pass ? " " + o.evidence.fearCrash.line : "");
  };
  return [one("us", "미국"), one("korea", "한국")].filter(Boolean).join("\n");
}
function liquidityBlock(A, LQ, FW, SE) {
  if (!A) return [flowBlock(FW), sentimentBlock(SE)].filter(Boolean).join("\n") || "(baseline 없음)";
  const g = (x) => x ? "단기 " + x.shortTerm + "(" + sgn(x.shortScore) + ") · 중기 " + x.midTerm + "(" + sgn(x.midScore) + ") · 근거 " + (x.drivers || []).join(", ") : "–";
  const inp = A.inputs || {};
  const out = [
    flowBlock(FW),
    sentimentBlock(SE),
    "시장 여건 baseline(" + A.asOf + ", 과거 검증 미달 — 참고) 미국: " + g(A.us),
    "시장 여건 baseline 한국: " + g(A.korea),
    "지표: 미 10년물 " + inp.us10y + "% · 장단기 금리차 " + inp.curve + "%p · VIX " + inp.vix + " · HY 채권 20일 " + inp.hyg20 + "% · 달러지수 " + inp.dxy + " · 원/달러 " + inp.usdkrw,
  ];
  if (A.fed && A.fed.meetings) out.push("연준 금리 경로(연방기금금리 선물, " + A.fed.asOf + "): 현재 실효 " + n2(A.fed.current) + "% · " +
    A.fed.meetings.slice(0, 4).map((m) => m.date + " 기대 " + n2(m.rate) + "%(" + m.outcomes.map((o) => (o.n > 0 ? "+" : "") + o.n * 25 + "bp " + o.p + "%").join("/") + ")").join(" · "));
  if (A.bok) out.push("한국은행(" + A.bok.asOf + "): 기준금리 " + A.bok.base + "% · " + [A.bok.exp3m, A.bok.exp12m].filter(Boolean).map((e) => e.label + "(기대 " + e.rate + "%)").join(" · "));
  if (A.rateModel && A.rateModel.us) out.push("금리 예측 모델(표본 밖 검증 통과): 미국 3·6·12개월 " + A.rateModel.us.forecasts.map((f) => f.rate + "%").join("/") +
    (A.rateModel.us.taylor ? " · 테일러 준칙 참고 " + A.rateModel.us.taylor.rate + "%" : "") + " · 한국은 '변화 없음'이 시장 금리보다 나았다(유지 " + (A.rateModel.korea && A.rateModel.korea.policy) + "%)");
  if (LQ) {
    const p = (x) => x ? "단기 " + x.shortTerm + " · 중기 " + x.midTerm : "–";
    out.push("직전 판단(" + LQ.asOf + "): 미국 " + p(LQ.us) + " / 한국 " + p(LQ.korea) + " — " + (LQ.headline || ""));
    if (LQ.policyNews) out.push("직전 정책 판단(" + LQ.policyNews.asOf + "): 연준 " + ((LQ.policyNews.us || {}).stance || "–") + " — " + ((LQ.policyNews.us || {}).note || "") +
      " / 한은 " + ((LQ.policyNews.korea || {}).stance || "–") + " — " + ((LQ.policyNews.korea || {}).note || ""));
  }
  return out.join("\n");
}
// Top Pick — lib-picks 순위(건강 관문 + 점수, 2026-10-27 사용자 요청 '건강하면서 상승 가능성이 가장 높은 종목' — 점수의 절반은 성장, 2026-11-26 사용자 요청
//   '안정성도 중요하지만 동일하게 성장성도 중요해')의 나라별 1~3위.
//   종목은 규칙이 고르고 AI 는 그 세 종목의 이유 문장만 쓴다 — 검사가 순서까지 강제한다.
const ranking = (S) => LP.rankPicks({ D: S.D, TA: S.TA, EV: S.EV, CA: S.CA, DC: S.DC, FU: S.FU, RV: S.RV });
const topOf = (R) => ({ korea: R.korea.top, us: R.us.top });
function pickTable(S, R) {
  R = R || ranking(S);
  const ta = (S.TA && S.TA.ta) || {}, rows = { korea: [], us: [] }, top = { korea: [], us: [] }, excluded = [];
  ["korea", "us"].forEach((c) => {
    const r = R[c];
    r.excluded.forEach((x) => excluded.push(c + ":" + x.ticker + " " + x.name + "(" + x.why + ")"));
    top[c] = r.top;
    r.top.map((t) => r.ranked.find((x) => x.ticker === t)).forEach((x, i) => {
      const s = ((S.D[c] || []).find((y) => y.ticker === x.ticker && y.theme === x.theme)) || {};
      const t = ta[x.ticker] || {}, sg = ["short", "mid", "long"].map((k) => (t[k] && t[k].signal) || "–");
      const ev = S.EV[x.ticker] || {}, fu = S.FU[x.ticker] || {}, q = fu.q || {};
      const parts = [(i + 1) + "위 " + x.ticker + " " + x.name + (x.rank !== i + 1 ? "(점수 " + x.rank + "위 — 앞 순위가 같은 업종이라 업종마다 한 종목)" : ""),
        LP.slotKo(x) + (x.secKo ? " · " + x.secKo : ""), "점수 " + x.score + "(주주환원·자본효율 " + x.sA + " · 성장 " + x.sG + (x.gNA ? "(성장 자료 없음 — 가운데로 봄)" : "") + " — " + LP.partsLine(x, c) + ")", "신호 " + sg.join("/")];
      if (t.risk) parts.push("60일 변동성 " + t.risk.vol + "% · 1년 최대낙폭 " + t.risk.mdd + "%");
      const yo = (k, lab) => (q[k] && q[k].yoy != null ? lab + " " + sgn(q[k].yoy) + "%" : null);
      const qq = [yo("rev", "매출"), yo("op", q.opLabel === "EBIT" ? "EBIT" : "영업이익"), yo("np", "순이익")].filter(Boolean);
      if (qq.length) parts.push((q.period || "") + " 분기 전년 대비 " + qq.join(" "));
      if (q.next && q.next.op != null) parts.push("다음 분기(" + q.next.period + ") 영업이익 컨센서스 " + q.next.op);
      if (fu.rev4w) parts.push("최근 4주 EPS 추정 상향 " + fu.rev4w.up + "·하향 " + fu.rev4w.down);
      const nx = ev.next && ev.next.date;
      if (nx && nx >= today) parts.push("실적 발표 " + nx);
      if (s.thesis) parts.push("논거: " + String(s.thesis).slice(0, 160));
      rows[c].push("- " + parts.join(" | "));
    });
  });
  return { rows, top, excluded, counts: { korea: R.korea.ranked.length, us: R.us.ranked.length } };
}

// ── 출력 스키마(structured outputs — 모든 필드 필수, 추가 필드 없음) ──
const STR = { type: "string" };
const IDXS = { type: "array", items: { type: "integer" } };
const G5 = { type: "string", enum: ["매우 우호", "우호", "신중", "부정", "매우 부정"] };
const STANCE = { type: "string", enum: ["매파", "중립", "비둘기파"] };
const obj = (p) => ({ type: "object", properties: p, required: Object.keys(p), additionalProperties: false });
const region = obj({ shortTerm: G5, midTerm: G5, drivers: { type: "array", items: STR } });
const pick = obj({ ticker: STR, reason: STR });
// 모델 출력(indexNotes 배열) → 내부 형식(indexNotes 지도). 같은 key 가 두 번 오면 앞의 것을 쓴다.
function normIdx(data) {
  if (!data || !Array.isArray(data.indexNotes)) return data;
  const m = {};
  data.indexNotes.forEach((x) => { if (x && x.key && !m[x.key]) m[x.key] = { value: x.value, short: x.short, mid: x.mid, long: x.long }; });
  return Object.assign({}, data, { indexNotes: m });
}
// Top Pick ticker 는 코드만 — 모델이 순위표 줄('1위 139130 iM금융지주')을 그대로 옮겨 적어(2026-10-27~11-07 거의 모든 실행)
//   검사가 매번 '1위는 139130' 오류를 내고 다시 쓰기 호출을 한 번 더 했다. 순위 표기를 떼고 첫 코드 토큰만 남긴다(검사·반영 모두 이 값).
const tickerOnly = (t) => {
  const s = String(t == null ? "" : t).trim().replace(/^\d+\s*위[\s.:)\-]*/, ""), m = s.match(/[A-Za-z0-9][A-Za-z0-9.\-]*/);
  return m ? m[0] : s;
};
function normOut(data) {
  const d = normIdx(data), tp = d && d.topPicks;
  if (tp) ["korea", "us"].forEach((c) => (Array.isArray(tp[c]) ? tp[c] : []).forEach((it) => { if (it && it.ticker != null) it.ticker = tickerOnly(it.ticker); }));
  return d;
}
const SCHEMA = obj({
  marketNote: STR, marketNoteUS: STR, marketNoteKR: STR,
  liquidity: obj({ headline: STR, headlineUS: STR, headlineKR: STR, us: region, korea: region, nextCheck: STR, sources: IDXS }),
  policyNews: obj({ us: obj({ stance: STANCE, note: STR, sources: IDXS }), korea: obj({ stance: STANCE, note: STR, sources: IDXS }) }),
  // 항목마다 같은 객체를 8번 펼치면 structured outputs 문법이 너무 커져 400 으로 거부된다(2026-10-23 23:16Z 실측 —
  //   환율·원자재 4개를 더한 뒤 "compiled grammar is too large"). key 가 든 배열 하나로 받고 normIdx 로 지도형으로 바꾼다.
  indexNotes: { type: "array", items: obj({ key: { type: "string", enum: IDX_KEYS.concat(MACRO_KEYS) }, value: STR, short: STR, mid: STR, long: STR }) },
  topPicks: obj({ note: STR, korea: { type: "array", items: pick }, us: { type: "array", items: pick } }),
});

const RESEARCH_SYSTEM = [
  "너는 한국어로 일하는 증시·거시경제 리서처다. 웹 검색으로 사실을 확인하고 확인한 것만 날짜와 함께 메모한다.",
  "- 추측·전망은 쓰지 않는다. 기사가 전한 해석은 '누가 그렇게 봤다'로 쓴다.",
  "- 숫자(지수 등락·금리·환율·수급)는 기사에 실제로 적힌 값만 쓴다.",
  "- 메모는 한국어 900단어 이내, 항목별 글머리표. 각 사실 끝에 날짜를 붙인다.",
].join("\n");

function researchPrompt(S, ctx) {
  return [
    "오늘(UTC) " + today + ". 마지막으로 끝난 정규장: 한국 " + ctx.basis.kr + " · 미국 " + ctx.basis.us + ".",
    "",
    "[참고 데이터 — 이미 알고 있는 숫자이니 다시 찾지 말 것]",
    indexBlock(S.IX),
    "",
    "[조사할 것]",
    "1. 미국 증시: " + ctx.basis.us + " 정규장에서 나스닥·다우·S&P500 이 움직인 원인(금리·실적·정책·지정학), 시장이 주목한 이슈.",
    "2. 한국 증시: " + ctx.basis.kr + " 정규장에서 코스피·코스닥이 움직인 원인, 외국인·기관 수급, 원/달러.",
    "3. 연준: 최근 7일 위원 발언·의사록·결정과 다음 FOMC 에 대한 시장 해석.",
    "4. 한국은행: 최근 7일 총재·위원 발언·금통위 결정·일정.",
    "5. 이번 주 남은 주요 일정: 미국·한국 거시 지표, 중앙은행 회의, 대형 실적 발표.",
    "6. 원/달러 환율·달러인덱스와 국제 유가(WTI)·금: 최근 며칠 움직임의 원인(달러 흐름·연준/한은·외국인 수급·당국 발언 / OPEC+·재고·지정학·수요 전망 / 실질금리·안전자산 수요·중앙은행 매입).",
    "",
    "검색은 꼭 필요한 만큼만 한다. 신뢰할 만한 언론·기관(로이터·블룸버그·CNBC·WSJ·연합뉴스·한국경제·매일경제·연준·한국은행 등)을 우선한다.",
  ].join("\n");
}

const COMPOSE_SYSTEM = [
  "너는 한국 개인 투자자용 주식 대시보드의 매일 시황·거시 판단을 쓰는 애널리스트다. 출력은 지정된 JSON 하나다.",
  "",
  "공통 규칙",
  "- 한국어, 존댓말(~습니다·~입니다) 없이 평서체(~다)·명사형으로 핵심만 짧게 쓴다(앱 전체 문체). 첫 문장에 핵심을 둔다. 앱이 그대로 보여 주므로 처리 메모·작업 경위를 쓰지 않는다 — 확인하지 못한 수치·자료는 '확인되지 않았다'고 쓰지 말고 아예 언급하지 않는다.",
  "- 숫자는 [데이터]나 [조사 메모]에 있는 것만 쓴다. 없는 수치를 만들지 않는다.",
  "- 매매 지시를 쓰지 않는다('매수하라·비중 확대·추격 매수·손절' 금지). 무엇이 일어났고 어떻게 읽히는지만 쓴다.",
  "- 기술 신호 등급은 이미 일어난 움직임의 요약이지 예측이 아니다. 하락 추세면 반등은 '반등 시도'로만 쓴다.",
  "- 지지·저항은 '그 아래로 내려가면 단기 근거가 약해진다'처럼 조건으로만 쓴다. 매물대는 '거래가 몰린 가격'이라는 사실로만 쓴다.",
  "- [데이터]의 '시장 심리'(공포 ↔ 환호 점수)는 지금 분위기의 사실이다. '공포에 사라·반등 기회·과열이라 곧 꺾인다' 같은 역발상 표현을 쓰지 않는다 — 과거 시험에서 두 나라 모두 근거가 없었다. 미국 극도의 공포 구간에서 3개월 안 추가 급락이 잦았다는 것만 검증됐다.",
  "- sources 배열은 [출처 목록]의 번호만 넣는다(없으면 빈 배열).",
  "",
  "항목별",
  "- marketNote: 미국·한국 통합 시황 2~4문장. marketNoteUS·marketNoteKR: 각 나라 시황 2~4문장(지수 등락·원인·이번 주 일정).",
  "- liquidity: 미국·한국 거시 유동성 단기(1~3개월)·중기(6~12개월) 5단계(매우 우호/우호/신중/부정/매우 부정).",
  "  출발점은 [데이터]의 '돈의 흐름'(검증을 통과한 흐름 점수·지표 — 미국은 흐름 점수→다음 12개월, 한국은 예탁금·신용융자→다음 3개월, 미국 신용 경고→급락 위험)이고,",
  "  '시장 여건 baseline'(금리 수준·VIX·하이일드·코스피 모멘텀)은 과거 검증을 통과하지 못한 참고값이다. 거시 이벤트(FOMC·금통위·지정학)·내러티브로 보정한다.",
  "  drivers 에 돈의 흐름 지표(예탁금·신용융자·외국인·신용 스프레드·순유동성 등)의 지금 값·3개월 변화를 근거로 쓰고, 검증 범위를 넘는 확신('오른다')은 쓰지 않는다.",
  "  baseline 과 다른 등급을 주면 drivers 에 그 근거 수치를 쓴다. drivers 는 나라별 2~4개, 각 1문장.",
  "  headline(통합 1문장)·headlineUS·headlineKR(각 1~2문장). nextCheck: 다음에 확인할 가격·지표·일정 1문장.",
  "- policyNews: 연준·한국은행 각각 stance(매파·중립·비둘기파)와 note(누가·무엇을 말하거나 결정했는지 사실 1~2문장). 조사 메모에 근거가 없으면 note 에 직전 판단을 유지한다고 쓰지 말고 sources 를 빈 배열로 둔다.",
  "- indexNotes: 나스닥·다우·코스피·코스닥(+ 아래 환율·원자재) 각각",
  "  value = 지수 밸류(멀티플은 입력의 밸류에이션 추정이나 메모에 수치가 있을 때만, 추정값이라고 밝힌다 — 없으면 멀티플을 언급하지 않는다)와 그 지역 유동성 국면 1~2문장(미국=나스닥·다우, 한국=코스피·코스닥),",
  "  코스피·코스닥의 외국인·기관·개인 순매수 금액은 [데이터]의 수급 줄(한국거래소 집계 확정치)을 쓴다 — 기사의 장중·잠정 숫자와 다르면 데이터를 따른다.",
  "  short/mid/long = 일봉·주봉·월봉 등급과 그 근거(이평·구름·지지/저항·RSI 등 [데이터]의 사실) 1~2문장. 등급은 앱과 같은 추세 상태 이름으로 쓴다",
  "  (적극매수=강한 상승세, 매수=상승세, 중립=횡보, 매도=하락세, 적극매도=강한 하락세 — 2019~2026 995종목에서 다섯 상태의 이후 수익·낙폭이 같아 매수·매도로 부르지 않는다).",
  "  usdkrw(원/달러 환율)·dxy(달러인덱스)·wti(국제 유가)·gold(국제 금)도 같은 형식으로 쓴다 — value 는 '영향': 최근 움직임의 원인(조사 메모)과 그것이 한국·미국 주식에 주는 영향",
  "  (환율: 수출주·외국인 수급·미국 주식의 원화 환산 수익 / 유가: 물가·금리·에너지·운송) 1~2문장, [데이터]의 관련 정보(상관·같이 움직인 종목)를 근거로.",
  "  (달러인덱스: 원화·신흥국 자금·원자재 / 금: 실질금리·안전자산 수요)",
  "  usdkrw 상태는 달러 기준이다(상승세 = 원/달러 상승·원화 약세). 환율·원자재의 방향을 예측하지 않는다.",
  "- topPicks: 한국·미국 각 [Top Pick 순위]의 1·2·3위를 그 순서 그대로 쓴다 — 종목은 규칙(건강 관문 + 점수, 미국은 업종마다 한 종목)이 이미 골랐다. 고르지도 바꾸지도 않는다.",
  "  ticker 는 종목 코드만 쓴다(예: 139130·MTB — 순위·이름을 붙이지 않는다).",
  "  reason 은 한국어 1문장 — 그 종목이 건강 조건(흑자·희석 없음·자산 급증·이익 변동 없음)을 통과하고 점수가 높은 이유를",
  "  [Top Pick 순위]의 사실(주식 수 감소·자사주 소각·배당·주주환원 계획·ROIC·증권사 예상 이익 성장·3년 매출 성장·최근 분기 실적·논거)로 쓴다.",
  "  점수 = 주주환원·자본효율 절반(미국 = 주식 수 감소·주주환원·ROIC, 한국 = 주식 수 감소·배당) + 성장 절반(증권사 예상 이익 성장·3년 매출 연평균 성장 — 두 나라 같다)이다.",
  "  그 종목이 두 쪽 중 어디서 점수를 받았는지(성장 쪽이면 예상 이익 성장·매출 성장·최근 분기 실적, 주주환원 쪽이면 주식 수 감소·자사주 소각·배당 확대)를 짚는다",
  "  (한국은 주식 수를 줄인 사실 — 자사주 소각 등 — 과 배당 사실 — 배당 확대·주주환원 계획 — 을 쓰되 배당수익률 숫자는 쓰지 않는다). 앞에 주제·tier 를 붙이지 않는다('가치 주제 Tier1 —' 금지).",
  "  reason 에 상승여력 %, 목표가·적정가 금액, PER·PBR 배수, 배당수익률·주주환원 수익률 %, 'N만원' 같은 가격 의존 수치를 쓰지 않는다.",
  "  매출·이익 증가율·ROIC·주식 수 감소율 같은 회사 수치는 된다. '오른다·유망하다' 같은 예측 표현을 쓰지 않는다.",
  "  note: 선정 기준 1문장(앱은 정해진 기준 문구를 쓴다).",
].join("\n");

function composePrompt(S, ctx, memo, urls, picks) {
  const tp = S.D.topPicks || {};
  const prevPicks = ["korea", "us"].map((c) => (c === "korea" ? "한국" : "미국") + ": " + ((tp[c] || []).map((x) => x.ticker + " " + x.name).join(", ") || "–")).join(" / ");
  return [
    "오늘(UTC) " + today + " · 최신 거래일 T " + ctx.T + " · 마지막 정규장 한국 " + ctx.basis.kr + " · 미국 " + ctx.basis.us,
    "",
    "[데이터 — 지수(엔진 등급·사실 지표)]",
    indexBlock(S.IX),
    "",
    "[데이터 — 거시 유동성·금리]",
    liquidityBlock(S.A, S.LQ, S.FW, S.SE),
    "",
    "[조사 메모]",
    memo || "(조사 실패 — 데이터만으로 쓰고, 뉴스 사실은 쓰지 않는다)",
    "",
    "[출처 목록]",
    urls.length ? urls.map((u, i) => (i + 1) + ". " + u.url + (u.title ? " — " + u.title : "")).join("\n") : "(없음)",
    "",
    "[Top Pick 순위 — 건강 관문(강한 하락세·추세 붕괴·수급 과열·실질 결격·적자·희석·자산 급증·이익 변동 제외)을 통과한 정식 추천·주목·관심 종목의 점수 1~3위 — 점수 = 주주환원·자본효율(미국: 주식 수 감소·주주환원·ROIC, 한국: 주식 수 감소·배당) 절반 + 성장(증권사 예상 이익 성장·3년 매출 성장) 절반, 미국은 업종마다 한 종목]",
    "한국(통과 " + picks.counts.korea + "종목):", picks.rows.korea.join("\n") || "(없음)",
    "미국(통과 " + picks.counts.us + "종목):", picks.rows.us.join("\n") || "(없음)",
    "직전 Top Pick: " + prevPicks + (tp.asOf ? " (" + tp.asOf + ")" : ""),
  ].join("\n");
}

// ── 결과 검사 — 항목별 오류(있으면 그 항목은 반영하지 않는다) ──
// 조사 경위 문구 — 못 찾은 자료를 화면 문장에 적은 것(2026-10-26 지수 대응 4개가 '멀티플 수치는 확인되지 않았고,'로 시작했다).
//   '원인 보도는 확인되지 않았고'처럼 보도가 없었다는 사실은 읽는 사람에게 정보라 막지 않는다.
const PROCESS = /(?:수치|자료|데이터|멀티플|밸류에이션|PER|PBR|지표)\S{0,2}\s*(?:확인되지\s*않|확인하지\s*못|확인\s*못|찾지\s*못|파악되지\s*않|파악하지\s*못)|조사\s*메모|검색\s*결과|출처\s*목록/;
function check(out, picks) {
  const err = { market: [], liquidity: [], policy: [], indexNotes: [], topPicks: [] };
  const txt = (k, label, s) => {
    if (!s || !String(s).trim()) err[k].push(label + " 비어 있음");
    else if (L.DIRECTIVE.test(s)) err[k].push(label + " 매매 지시 문구('" + String(s).match(L.DIRECTIVE)[0] + "') — 사실과 해석만 쓸 것");
    else if (PROCESS.test(s)) err[k].push(label + " 조사 경위 문구('" + String(s).match(PROCESS)[0] + "') — 확인 못 한 자료는 언급하지 말 것");
  };
  txt("market", "marketNote", out.marketNote); txt("market", "marketNoteUS", out.marketNoteUS); txt("market", "marketNoteKR", out.marketNoteKR);
  const lq = out.liquidity || {};
  ["headline", "headlineUS", "headlineKR", "nextCheck"].forEach((f) => txt("liquidity", "liquidity." + f, lq[f]));
  ["us", "korea"].forEach((r) => {
    const x = lq[r] || {};
    if (!Array.isArray(x.drivers) || !x.drivers.length || x.drivers.length > 5) err.liquidity.push("liquidity." + r + ".drivers 는 1~5개");
    else x.drivers.forEach((d, i) => txt("liquidity", "liquidity." + r + ".drivers[" + i + "]", d));
  });
  const pn = out.policyNews || {};
  ["us", "korea"].forEach((r) => txt("policy", "policyNews." + r + ".note", (pn[r] || {}).note));
  IDX_KEYS.concat(MACRO_KEYS.filter((k) => macroOf(k))).forEach((k) => ["value", "short", "mid", "long"].forEach((f) => txt("indexNotes", "indexNotes." + k + "." + f, ((out.indexNotes || {})[k] || {})[f])));
  const tp = out.topPicks || {};
  ["korea", "us"].forEach((c) => {
    const arr = tp[c];
    if (picks.top[c].length < 3) { err.topPicks.push("topPicks." + c + " — 순위 종목이 3개 미만(" + picks.top[c].length + ") — 이번엔 쓰지 않는다"); return; }
    if (!Array.isArray(arr) || arr.length !== 3) { err.topPicks.push("topPicks." + c + " 는 정확히 3종목(현재 " + (Array.isArray(arr) ? arr.length : 0) + ")"); return; }
    const seen = new Set();
    arr.forEach((it, i) => {
      const tag = "topPicks." + c + "[" + i + "]";
      if (it.ticker !== picks.top[c][i]) err.topPicks.push(tag + " '" + it.ticker + "' — " + (i + 1) + "위는 '" + picks.top[c][i] + "'(순위 1~3위를 그 순서 그대로)");
      if (seen.has(it.ticker)) err.topPicks.push(tag + " '" + it.ticker + "' 중복");
      seen.add(it.ticker);
      if (!/[가-힣]/.test(it.reason || "")) err.topPicks.push(tag + " reason 한국어 아님");
      const hit = priceNumberIn(it.reason);
      if (hit) err.topPicks.push(tag + " reason 에 가격 의존 수치('" + hit + "') 금지");
      if (L.DIRECTIVE.test(it.reason || "")) err.topPicks.push(tag + " reason 매매 지시 문구");
      if (PROCESS.test(it.reason || "")) err.topPicks.push(tag + " reason 조사 경위 문구");
    });
  });
  return err;
}
const errCount = (e) => Object.values(e).reduce((a, x) => a + x.length, 0);
// 다시 쓰게 할 오류 — 이번에 쓰는 항목(todo)의 것만(정책 뉴스는 유동성과 함께). 2026-11-07 점검: 쓰지도 않는 Top Pick 의 검사 오류로
//   매번 한 번 더 불렀다(11/07 00:17Z 실행 — 유동성만 쓰면서 Opus 작성 2회·$1.78).
const retryErrors = (err, todo) => todo.reduce((a, k) => a.concat(err[k] || []), []).concat(todo.includes("liquidity") ? err.policy : []);

const cleanReason = (r) => String(r || "").replace(/^\s*(?:우량|성장|가치|저평가|배당)(?:\s*주제)?\s*(?:Tier|T)\s*\d\s*[—\-–:]\s*/i, "").replace(/^\s*(?:주목|관심)(?:\s*\((?:신고가|턴어라운드)\))?\s*[—\-–:]\s*/, "").trim();
function srcList(idxs, urls) {
  const out = [];
  (idxs || []).forEach((i) => {
    const u = urls[i - 1];
    if (u && !isBlockedSource(u.url) && !out.includes(u.url)) out.push(u.url);
  });
  return out.slice(0, 4);
}

// ── 파일 쓰기 ──
function writeWin(file, key, obj, fallbackHead) {
  const p = path.join(L.DATA, file);
  let head = fallbackHead;
  if (fs.existsSync(p)) {
    const t = fs.readFileSync(p, "utf8"), i = t.indexOf("window." + key);
    if (i > 0) head = t.slice(0, i);
  }
  fs.writeFileSync(p, head + "window." + key + " = " + JSON.stringify(obj, null, 1) + ";\n");
}
function applyReco(patch) {
  fs.mkdirSync(L.CACHE_DIR, { recursive: true });
  const pp = path.join(L.CACHE_DIR, "daily-patch.json");
  fs.writeFileSync(pp, JSON.stringify(patch));
  const r = spawnSync(process.execPath, [path.join(__dirname, "update-reco.js"), pp], { encoding: "utf8" });
  if (r.status !== 0) throw new Error("update-reco 거부: " + String(r.stderr || r.stdout || "").trim().split("\n").slice(-4).join(" / "));
}
function buildOutputs(S, out, urls, ctx, ok) {
  const res = {};
  if (ok.market || ok.topPicks) {
    const patch = {};
    if (ok.market) Object.assign(patch, { marketNote: out.marketNote.trim(), marketNoteUS: out.marketNoteUS.trim(), marketNoteKR: out.marketNoteKR.trim(), marketNoteAsOf: today });
    if (ok.topPicks) {
      const by = {};
      ["korea", "us"].forEach((c) => (S.D[c] || []).forEach((s) => { if (LP.canPick(s.theme) && !by[c + ":" + s.ticker]) by[c + ":" + s.ticker] = s; }));
      const tp = { asOf: today, note: LP.NOTE };
      ["korea", "us"].forEach((c) => {
        tp[c] = out.topPicks[c].map((it, i) => { const s = by[c + ":" + it.ticker]; return { rank: i + 1, ticker: it.ticker, market: s.market, name: s.name, reason: cleanReason(it.reason) }; });
      });
      patch.topPicks = tp;
    }
    res.patch = patch;
  }
  if (ok.liquidity) {
    const prev = S.LQ || {}, lq = out.liquidity;
    const L2 = Object.assign({}, prev, {
      asOf: today, headline: lq.headline.trim(), headlineUS: lq.headlineUS.trim(), headlineKR: lq.headlineKR.trim(),
      us: { shortTerm: lq.us.shortTerm, midTerm: lq.us.midTerm, drivers: lq.us.drivers.map((d) => d.trim()) },
      korea: { shortTerm: lq.korea.shortTerm, midTerm: lq.korea.midTerm, drivers: lq.korea.drivers.map((d) => d.trim()) },
      nextCheck: lq.nextCheck.trim(),
    });
    const ls = srcList(lq.sources, urls);
    if (ls.length) L2.sources = ls;
    // 정책 뉴스 — 출처가 하나라도 있는 쪽만 갱신(근거 없는 판단으로 덮지 않는다)
    if (ok.policy) {
      const pn = Object.assign({}, prev.policyNews || {});
      let touched = false;
      ["us", "korea"].forEach((r) => {
        const x = out.policyNews[r], s = srcList(x.sources, urls);
        if (s.length) { pn[r] = { stance: x.stance, note: x.note.trim(), sources: s }; touched = true; }
      });
      if (touched) { pn.asOf = today; L2.policyNews = pn; }
    }
    res.liquidity = L2;
  }
  if (ok.indexNotes) {
    const items = {};
    IDX_KEYS.forEach((k) => {
      const ix = (S.IX.indices || []).find((i) => i.key === k) || {}, n = out.indexNotes[k];
      items[k] = { value: n.value.trim(), short: n.short.trim(), mid: n.mid.trim(), long: n.long.trim(),
        sigShort: (ix.short && ix.short.signal) || "", sigMid: (ix.mid && ix.mid.signal) || "", sigLong: (ix.long && ix.long.signal) || "" };
    });
    MACRO_KEYS.forEach((k) => {
      const m = macroOf(k), n = out.indexNotes[k];
      if (!m || !n) return;
      items[k] = { value: n.value.trim(), short: n.short.trim(), mid: n.mid.trim(), long: n.long.trim(),
        sigShort: (m.short && m.short.signal) || "", sigMid: (m.mid && m.mid.signal) || "", sigLong: (m.long && m.long.signal) || "" };
    });
    res.indexNotes = { asOf: S.IX.asOf, items };
  }
  return res;
}
const LQ_HEAD = "// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.\n" +
  "// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.\n";
const IN_HEAD = "// 지수 기술+밸류 대응 — 지수별 밸류(유동성 포함) + 단기(일봉)/중기(주봉)/장기(월봉) 기술 대응 + 신호 등급(indices.js 기준).\n";
// 항목마다 따로 쓴다 — recommendations.js 패치가 가드레일에 막혀도 유동성·지수 대응은 남긴다
function writeOutputs(res, errors) {
  const wrote = [];
  if (res.liquidity) { writeWin("liquidity.js", "LIQUIDITY_DATA", res.liquidity, LQ_HEAD); wrote.push("liquidity"); }
  if (res.indexNotes) { writeWin("index-notes.js", "INDEX_NOTES", res.indexNotes, IN_HEAD); wrote.push("indexNotes"); }
  if (res.patch && Object.keys(res.patch).length) {
    try {
      applyReco(res.patch);
      if (res.patch.marketNote) wrote.push("market");
      if (res.patch.topPicks) wrote.push("topPicks");
    } catch (e) {
      // Top Pick 이 가드레일(지금 순위와 다름 — rebase 뒤 다시 얹을 때 순위가 달라졌을 수 있다)에 막혀도 시황까지 잃지 않게, Top Pick 을 빼고 한 번 더 얹는다
      const rest = Object.assign({}, res.patch); delete rest.topPicks;
      let saved = false;
      if (res.patch.topPicks && Object.keys(rest).length) {
        try { applyReco(rest); saved = true; if (rest.marketNote) wrote.push("market"); } catch (e2) { console.error("ai-daily: " + e2.message); }
      }
      const msg = e.message + (saved ? " (Top Pick 만 빼고 반영)" : "");
      if (errors) errors.push(msg); else if (!saved) throw e;
      console.error("ai-daily: " + msg);
    }
  }
  return wrote;
}

// ── 결정적 정리(API 없음) — 매 실행 맨 앞·--sync·--reapply 뒤. write=false 면 할 일만 돌려준다(--who·--dry) ──
// Top Pick 순서(§4-6, 누가 썼든): 순위 1~3위와 같은 세 종목인데 순서만 다르면 순위대로 다시 세운다(이유·이름·asOf 그대로, rank 만).
//   2026-11-07 점검: 미국 마감 뒤 CI·ORLY 점수가 뒤바뀌어 순위가 MTB·CI·ORLY 가 됐는데 세션이 쓴 MTB·ORLY·CI 가 주말 내내 남았다.
//   종목이 다르면 여기서 고치지 않는다 — 새 종목의 이유를 써야 해서 AI(AI 작성분일 때)나 세션이 쓴다.
function reorderPicks(tp, top) {
  if (!tp || !top) return null;
  const out = Object.assign({}, tp), moved = [];
  ["korea", "us"].forEach((c) => {
    const cur = Array.isArray(tp[c]) ? tp[c] : [], want = top[c] || [], got = cur.map((x) => x && x.ticker);
    if (cur.length !== 3 || want.length !== 3 || got.join() === want.join() || got.slice().sort().join() !== want.slice().sort().join()) return;
    out[c] = want.map((t, i) => Object.assign({}, cur.find((x) => x.ticker === t), { rank: i + 1 }));
    moved.push(c + " " + got.join(",") + " → " + want.join(","));
  });
  return moved.length ? { tp: out, moved } : null;
}
// Top Pick 고장 수리 — 편성에서 빠졌거나 추세 붕괴가 된 Top Pick 이 있으면 순위 1~3위로 다시 세운다(lib-picks repairTopPicks — 보통은 gen-technote 가
//   신호가 바뀐 실행에서 먼저 고친다. 여기서는 편출 등 그 밖의 경우를 잡는다)
const repairPicks = (tp, R, S) => LP.repairTopPicks(tp, R, S && S.D, S && S.TA);
// 지수 대응 신호(sig*)는 indices.js 엔진 등급 그대로(§4-2) — 어긋나면 신호만 맞추고 문장은 그대로 둔다(AI 문장이면 plan 이 다시 쓰게 한다).
//   2026-11-07 점검: 같은 asOf 아래 다우 단·중기·코스피 장기 배지가 엔진과 달랐다(잠정 종가 뒤 신호 변경·세션 수정).
function tidy(S, st, top, write, R) {
  // 수리(고를 수 없는 종목이 든 나라)와 순서 맞추기(같은 세 종목인데 순서만 다른 나라)를 한 번에 — 한 나라를 수리했다고 다른 나라의 순서 정리를 건너뛰지 않는다
  const tp0 = S.D && S.D.topPicks, rp = repairPicks(tp0, R, S), ro = reorderPicks(rp ? rp.tp : tp0, top);
  const res = { sigDiff: indexSigDiff(S.IN, S.IX), picks: ro ? { tp: ro.tp, moved: (rp ? rp.moved : []).concat(ro.moved) } : rp, wrote: [], errors: [] };
  if (!write) return res;
  if (res.sigDiff.length) {
    const IN = JSON.parse(JSON.stringify(S.IN));
    res.sigDiff.forEach((d) => IDX_SIG.forEach((p, i) => { IN.items[d.key][p[0]] = d.to[i]; }));
    writeWin("index-notes.js", "INDEX_NOTES", IN, IN_HEAD);
    res.wrote.push("indexNotes");
  }
  if (res.picks) {
    const d0 = st.daily || {}, mine = L.sameSig(d0.sig && d0.sig.topPicks, L.aiSig("topPicks", { D: S.D }));
    try {
      applyReco({ topPicks: res.picks.tp });
      res.wrote.push("topPicks");
      // AI 가 쓴 Top Pick 이면 지문을 새 순서로 — 계속 'AI 작성분'으로 알아보게(앱 AI 표시·새 종가 때 다시 쓰기)
      if (mine) L.writeStatus("daily", Object.assign({}, d0, { sig: Object.assign({}, d0.sig, { topPicks: L.aiSig("topPicks", { D: L.loadWin("recommendations.js", "STOCK_DATA") }) }) }));
    } catch (e) { res.errors.push(e.message); }
  }
  return res;
}
const PER3 = ["단기", "중기", "장기"];
const tidyLine = (t, preview) => "ai-daily: 결정적 정리" + (preview ? "(할 일)" : "") + " — " + ([
  t.sigDiff.length ? "지수 대응 신호 " + t.sigDiff.map((d) => d.key + " " + PER3.map((p, i) => (d.from[i] !== d.to[i] ? p + " " + (d.from[i] || "–") + "→" + d.to[i] : null)).filter(Boolean).join("·")).join(", ") : null,
  t.picks ? "Top Pick " + t.picks.moved.join(" / ") : null,
].filter(Boolean).join(" · ") || "없음") + (t.errors.length ? " · 오류 " + t.errors.join(" / ") : "");

// --reapply: 원격 최신 위에 이번 실행 결과를 다시 얹는다 — 원격이 같은 날 이후로 쓴 항목은 원격을 남긴다
function reapply() {
  const c = L.readCache("daily.json");
  if (!c || !c.res) { console.log("ai-daily --reapply: 캐시 없음 — 건너뜀"); return; }
  const S = loadAll(), res = {};
  // 이번 실행이 계획할 때 본 문장(seenSig)이 원격에 그대로일 때만 다시 얹는다 — 그 사이 세션이 고쳤으면 원격을 남긴다.
  //   (예전 캐시엔 seenSig 가 없어 날짜로 판단)
  const now = sigs(S), untouched = (k, byDate) => (c.seenSig ? L.sameSig(c.seenSig[k], now[k]) : byDate);
  if (c.res.patch) {
    const p = {};
    if (c.res.patch.marketNote && untouched("market", !(S.D.marketNoteAsOf >= c.today))) Object.assign(p, { marketNote: c.res.patch.marketNote, marketNoteUS: c.res.patch.marketNoteUS, marketNoteKR: c.res.patch.marketNoteKR, marketNoteAsOf: c.res.patch.marketNoteAsOf });
    if (c.res.patch.topPicks && untouched("topPicks", !(S.D.topPicks && S.D.topPicks.asOf >= c.today))) p.topPicks = c.res.patch.topPicks;
    if (Object.keys(p).length) res.patch = p;
  }
  if (c.res.liquidity && untouched("liquidity", !(S.LQ && S.LQ.asOf >= c.today))) res.liquidity = c.res.liquidity;
  if (c.res.indexNotes && untouched("indexNotes", !(S.IN && S.IN.asOf >= c.res.indexNotes.asOf))) res.indexNotes = c.res.indexNotes;
  const errs = [];
  const wrote = writeOutputs(res, errs);
  console.log("ai-daily --reapply: " + (wrote.length ? wrote.join(", ") + " 다시 반영" : "원격이 최신 — 반영 없음") + (errs.length ? " · 오류 " + errs.join(" / ") : ""));
  // 결정적 정리도 원격 위에서 다시(API 없음) — 원격 세션의 지수 대응 신호·Top Pick 순서를 이번 실행의 indices.js·순위로
  const S2 = loadAll();
  if (S2.D && S2.IX && S2.TA) { const R2 = ranking(S2), t = tidy(S2, L.readStatus(), topOf(R2), true, R2); if (t.sigDiff.length || t.picks) console.log(tidyLine(t)); }
}

async function main() {
  if (REAPPLY) return reapply();
  const S0 = loadAll();
  if (!S0.D || !S0.IX || !S0.TA) { console.log("ai-daily: 데이터 파일 부족 — 건너뜀"); return; }
  // ① 결정적 정리 — 키·API 없이 먼저(--who·--dry 는 할 일만 보인다). 여기서 실패해도 AI 단계는 막지 않는다
  let top0 = null, T0 = { sigDiff: [], picks: null, wrote: [], errors: [] };
  try { const R0 = ranking(S0); top0 = topOf(R0); T0 = tidy(S0, L.readStatus(), top0, !(WHO || DRY), R0); } catch (e) { T0.errors.push(L.describeError(e)); }
  if (WHO) { console.log(planLine(plan(S0, L.readStatus(), { top: top0, sigDiff: T0.sigDiff }))); console.log(tidyLine(T0, true)); return; }
  if (T0.sigDiff.length || T0.picks || T0.errors.length || SYNC || SEEN) console.log(tidyLine(T0, DRY));
  if (SEEN) {   // 세션이 방금 쓴 문장 — 지금 종가 기준으로 적는다(AI 기록이 없으면 다시 쓸 일도 없어 건너뜀)
    const S1 = loadAll(), st1 = L.readStatus(), b = basisOf(S1.Q);
    if (st1.daily) L.writeStatus("daily", Object.assign({}, st1.daily, { seen: nextSeen(st1.daily.seen, sigs(S1), b, { exact: true }) }));
    console.log("ai-daily --seen: " + (st1.daily ? "지금 문장 지문을 적음 — 종가 기준 한국 " + b.kr + " · 미국 " + b.us : "AI 기록 없음 — 건너뜀"));
  }
  if (SYNC || SEEN) return;
  const S = T0.wrote.length ? loadAll() : S0;
  const cl = L.client();
  if (!cl) { console.log("ai-daily: ANTHROPIC_API_KEY 없음 — 건너뜀(그날 몫은 A 루틴 세션이 쓴다)"); return; }
  let R = null;
  try { R = ranking(S); } catch (e) { console.log("ai-daily: Top Pick 순위 계산 실패 — " + L.describeError(e)); }
  const st = L.readStatus(), P = plan(S, st, { top: R && topOf(R), sigDiff: T0.sigDiff });
  const todo = ITEMS.filter((k) => P.items[k].write);
  console.log(planLine(P));
  const prev = st.daily || {}, prevSeen = prev.seen, seenOpt = { prevBasis: prev.basis };
  if (!P.run || !todo.length) {
    console.log("ai-daily: 쓸 항목 없음 — 오늘 몫이 이미 최신이거나 세션이 썼다");
    // 건너뛴 사실도 남긴다(앱 'AI 연결' 창) — 지난 성공의 지문·종가 기준은 그대로 두고, 본 문장 지문(seen)·재료 지문만 갱신
    L.writeStatus("daily", Object.assign({}, prev, { checkedAt: new Date().toISOString(), seen: nextSeen(prevSeen, P.cur, P.basis, seenOpt), inputs: nextInputs(prev.inputs, P, []),
      skipped: "오늘(" + P.T + ") 몫이 이미 최신 — " + (ITEMS.some((k) => P.items[k].mine) ? "AI 작성분 유지" : "루틴 세션이 작성") }));
    return;
  }

  const model = L.MODELS.daily, startedAt = new Date().toISOString();
  let usage = L.newUsage(), memo = "", urls = [], note = [];
  // skipped·checkedAt 은 새 실행에서 지운다. 실패하면 seen·inputs 는 이 값 — 못 쓴 AI 문장의 예전 재료 지문이 남아 다음 실행이 다시 시도한다
  const status = { at: startedAt, T: P.T, basis: P.basis, model, ok: false, seen: nextSeen(prevSeen, P.cur, P.basis, seenOpt), inputs: nextInputs(prev.inputs, P, []) };
  const refreshed = ITEMS.filter((k) => P.items[k].outdated);
  if (refreshed.length) note.push("새 종가로 세션 문장 갱신: " + refreshed.join(", "));
  try {
    try {
      const r = await L.research(cl, { model, system: RESEARCH_SYSTEM, prompt: researchPrompt(S, P), maxSearches: +(process.env.AI_DAILY_SEARCHES || 6), effort: "medium" });
      usage = L.mergeUsage(usage, r.usage); memo = r.text; urls = r.urls.slice(0, 40);
      if (r.searchErrors.length) note.push("검색 오류 " + r.searchErrors.join(","));
    } catch (e) {
      note.push("조사 실패 — " + L.describeError(e));
      console.log("ai-daily: 조사 단계 실패(데이터만으로 계속) — " + L.describeError(e));
    }
    const picks = pickTable(S, R);
    let prompt = composePrompt(S, P, memo, urls, picks);
    let c1 = await L.compose(cl, { model, system: COMPOSE_SYSTEM, prompt, schema: SCHEMA, effort: "high" });
    usage = L.mergeUsage(usage, c1.usage);
    let out = normOut(c1.data), err = check(out, picks);
    const list = retryErrors(err, todo);   // 쓰지 않는 항목의 오류로는 다시 부르지 않는다
    if (errCount(err) > list.length) console.log("ai-daily: 쓰지 않는 항목의 검사 오류 " + (errCount(err) - list.length) + "건 — 무시");
    if (list.length) {
      console.log("ai-daily: 검사 오류 " + list.length + "건 — 한 번 고쳐 쓰게 한다\n  - " + list.join("\n  - "));
      const fix = prompt + "\n\n[직전 출력]\n" + JSON.stringify(c1.data) + "\n\n[직전 출력의 문제 — 이것만 고쳐 같은 형식으로 다시 써라]\n- " + list.join("\n- ");
      const c2 = await L.compose(cl, { model, system: COMPOSE_SYSTEM, prompt: fix, schema: SCHEMA, effort: "high" });
      usage = L.mergeUsage(usage, c2.usage);
      out = normOut(c2.data); err = check(out, picks);
    }
    const ok = {};
    ITEMS.forEach((k) => { ok[k] = todo.includes(k) && !err[k].length; });
    ok.policy = ok.liquidity && !err.policy.length;
    const skipped = ITEMS.filter((k) => todo.includes(k) && !ok[k]);
    if (skipped.length) note.push("검사 미통과로 유지: " + skipped.map((k) => k + "(" + err[k][0] + ")").join(" · "));
    const res = buildOutputs(S, out, urls, P, ok);
    if (DRY) { console.log(JSON.stringify(res, null, 1)); return; }
    L.writeCache("daily.json", { at: startedAt, today, T: P.T, res, seenSig: P.cur });
    const wErr = [];
    const wrote = writeOutputs(res, wErr);
    if (wErr.length) note.push(wErr.join(" · "));
    const after = loadAll(), afterSig = sigs(after);
    Object.assign(status, { ok: wrote.length > 0, wrote, sig: Object.assign({}, (st.daily && st.daily.sig) || {}, pickSig(afterSig, wrote)), sources: urls.length,
      seen: nextSeen(prevSeen, afterSig, P.basis, Object.assign({ fresh: wrote }, seenOpt)), inputs: nextInputs(prev.inputs, P, wrote) });
    console.log("ai-daily: 반영 " + (wrote.join(", ") || "없음") + " · 검색 결과 " + urls.length + "건");
  } catch (e) {
    status.error = L.describeError(e);
    console.error("ai-daily 실패: " + status.error);
    process.exitCode = 1;
  } finally {
    if (!DRY) {
      status.usage = L.roundUsage(usage); status.model = L.usedModel(model);
      if (L.downNote(model)) note.push(L.downNote(model));
      if (note.length) status.note = note.join(" · ");
      // 실패해도 지난 성공 기록(지문·종가 기준)은 남긴다 — 다음 실행이 'AI 작성분'을 알아보고 같은 종가로 다시 시도하게
      if (!status.ok && st.daily) {
        status.sig = st.daily.sig; status.basis = st.daily.basis || null;
        status.lastOk = st.daily.ok ? st.daily.at : st.daily.lastOk;
      }
      L.writeStatus("daily", status);
      console.log("ai-daily: 사용량 " + JSON.stringify(status.usage));
    }
  }
}
function pickSig(cur, wrote) { const o = {}; wrote.forEach((k) => { o[k] = cur[k]; }); return o; }

if (require.main === module) main().catch((e) => { console.error("ai-daily 오류: " + L.describeError(e)); process.exitCode = 1; });
// 판단 함수(시험용 — 불러오기만 하면 아무것도 실행하지 않는다)
module.exports = { plan, planLine, nextSeen, firstBasis, inputsOf, nextInputs, sigs, basisOf, loadAll, check, normOut, tickerOnly, retryErrors, errCount,
  reorderPicks, tidy, tidyLine, ranking, topOf, pickTable, buildOutputs, main };
