#!/usr/bin/env node
// 증분 분석 갱신 스크립트 — 전체 재생성 대신 "바뀐 종목만" 패치
//
// 왜: data/recommendations.js(약 90종목)를 통째로 다시 쓰면 LLM 출력 토큰이 크다.
//     대신 바뀐 종목/필드만 담은 작은 JSON 패치를 만들어 이 스크립트로 merge 하면,
//     LLM 은 변경분만 생성하면 되므로 토큰이 크게 줄어든다. (시세는 quotes.js 로 이미 분리)
//
// 사용법:
//   node scripts/update-reco.js patch.json            # patch.json 을 recommendations.js 에 적용
//   node scripts/update-reco.js patch.json --out /tmp/preview.js   # 원본 대신 다른 경로로 미리보기
//
// patch.json 형식 (모든 항목 선택):
//   {
//     "generatedAt": "2026-07-11",              // 상단 필드 갱신
//     "marketNote":  "...",
//     "disclaimer":  "...",
//     "themes":      [ ... ],                    // 주제 정의 교체(있을 때만)
//     "discovery":   { "korea|core": "2026-10-12" },   // 그룹별 탐색일 — 기존 지도에 '병합'(일부 그룹만 보내도 됨)
//     "deepDiscovery": { "asOf": "2026-10-12", ... },  // 주간 심층 발굴(C 모드) 기록 — 통째 교체
//     "stocks": [                                 // (국가+티커[+주제])로 찾아 필드만 merge
//       { "country": "korea", "ticker": "005930", "targetPrice": 450000, "thesis": "..." }
//     ],
//     "add":    [ { "country": "us", "theme": "growth", "tier": 2, "name": "...", "ticker": "...", ... } ],
//     "remove": [ { "country": "korea", "ticker": "000810" } ]   // theme 생략 시 해당 티커 전부
//               // "reason": "…" — 결격 판정 메모가 없는 제외(주목 이탈·관문 탈락 등)의 제외 사유(앱 '제외 사유', 가격 의존 수치 금지)
//   }
//
// 시세(price·priceDate·upside)는 quotes.js 가 담당하므로 패치에 넣을 필요가 없다.
//
// 신뢰도 가드레일 (자동 재평가의 기계적 안전장치):
//   1) 일일 편입+편출 합계가 20건(=10교체) 초과 → --force 없이 거부 — 하루(UTC) 누적을
//      data/reco-ops.json 레저로 추적하므로 실행을 나눠도 우회되지 않는다
//   2) 기존 종목의 targetPrice 를 ±50% 초과 변경 → --force 없이 거부, ±25% 초과는 경고
//      (단일 증권사 최고치를 컨센서스로 착각하는 실수 차단)
//   3) targetPrice/thesis/earnings 를 바꾸는 stocks 항목은 sources(근거 URL) 필수
//      (--consensus: update-consensus.js 전용 — 목표가'만' 바꾸고 출처 맨 앞이 네이버 컨센서스 페이지인 항목은
//       '신뢰 도메인 2개' 대신 그 집계 1곳으로 인정한다. 집계값 자체가 다수 증권사 평균이라 교차확인 규칙의
//       대상이 아니고, 세션이 바꾼 다른 출처 때문에 107종목 동기화 전체가 취소되던 문제(2026-10-08) 방지)
//   4) 적용 결과가 validate-reco.js 전체 검증(구조 9·3×3, 형식, 계산 정합성)을 통과해야 저장
//   5) thesis·valueNote·risks·earnings·topPicks 이유에 가격 의존 수치(상승여력·목표가·AI적정가·PER·PBR·배당수익률) → 거부
//      (다음 날부터 카드 상단 자동 값과 어긋나고 상승여력 착시를 키운다 — 2026-10-16, validate-reco.js priceNumberIn)
//   6) techNote 는 gen-technote.js(auto:true)만 쓴다 — 세션이 쓴 techNote 패치는 거부(신규 편입 add 의 techNote 는 버린다)
//   7) 교체 원칙(CLAUDE.md §5·§6 — 2026-11-14 점검: 문서에만 있고 코드가 막지 않았다):
//      · 정식 추천 종목(우량·성장·저평가·배당)의 제외는 그 자리에 '실질' 결격 판정(data/candidate-notes.json)이나 중복 편성(data/candidates.js dup)이
//        있을 때만 — '더 좋아 보여서' 바꾸는 교체와 지수 대표 종목 제외를 막는다. 사용자가 직접 빼 달라고 한 경우 등은 --allow-remove "<사유>"(레저에 기록).
//      · 엔진 단·중·장기 신호가 모두 매도 이하(추세 붕괴)인 종목은 정식 주제에 편입할 수 없다(신호가 아직 없는 새 종목은 편입 뒤 확인 — §6).
//      · topPicks 의 종목·순서를 바꾸는 패치는 지금 순위(scripts/lib-picks.js rankPicks 의 1~3위)와 같아야 한다(§4-6 — 종목은 규칙이 고른다).
//        종목·순서를 그대로 둔 나라는 다시 보지 않는다(이유·날짜만 고치는 패치, 다른 나라만 고치는 수리 — 순위와 달라진 목록은 coverage·validate 가 알린다).

const fs = require("fs");
const path = require("path");
const { concentration, GROUP_CAP, FIN_CAP, validate, loadTa, isTrustedSource, isBlockedSource, sourceHost, trustedDomainOf, priceNumberIn } = require("./validate-reco");

const ROOT = path.join(__dirname, "..");
const RECO = path.join(ROOT, "data", "recommendations.js");

const patchPath = process.argv[2];
if (!patchPath || patchPath.startsWith("--")) {
  console.error("사용법: node scripts/update-reco.js <patch.json> [--out <경로>] [--force] [--allow-remove \"<사유>\"]");
  process.exit(1);
}
const outIdx = process.argv.indexOf("--out");
// --out 은 절대경로로 정규화한다 — "--out data/recommendations.js" 처럼 상대경로로 실제
// 파일을 가리키면 문자열 비교(OUT === RECO)가 어긋나 레저·--emit 이 건너뛰어졌다(감사 확정).
const OUT = outIdx >= 0 ? path.resolve(process.argv[outIdx + 1]) : RECO;
const IS_REAL_SAVE = OUT === path.resolve(RECO);
const FORCE = process.argv.includes("--force");
const CONSENSUS = process.argv.includes("--consensus");
// --allow-remove "<사유>" — 결격 판정 없이 정식 추천 종목을 빼는 예외(사용자 '편성 제외 요청' 등)를 사유와 함께 남긴다(아래 가드레일 7)
const arIdx = process.argv.indexOf("--allow-remove");
const ALLOW_REMOVE = arIdx >= 0 ? String(process.argv[arIdx + 1] || "").trim() : "";
if (arIdx >= 0 && (!ALLOW_REMOVE || ALLOW_REMOVE.startsWith("--"))) { console.error("✗ --allow-remove 뒤에 사유를 적는다(예: --allow-remove \"편성 제외 요청 #123\")"); process.exit(1); }
const FORMAL = new Set(["core", "growth", "value", "dividend"]);
const NAVER_PAGE = /^https:\/\/m\.stock\.naver\.com\/(domestic|worldstock)\/stock\/[^/]+\/total$/;

const patch = JSON.parse(fs.readFileSync(patchPath, "utf8"));

// ── 가드레일: 과도한 변경 차단 — '하루' 누적 상한(UTC 기준) ──
// 패치를 여러 번 나눠 실행해 실행당 상한을 우회하는 경로를 막기 위해, 오늘 소진한
// 편입+편출 건수를 data/reco-ops.json(레저, 커밋 대상)에 기록해 하루 누적으로 강제한다.
// 날짜가 바뀌면(UTC) 레저는 자동 리셋된다. --force 는 상한을 무시하되 소진량은 기록한다.
const MAX_DAILY_OPS = 20;   // add+remove 하루 합계 (교체 1건 = add 1 + remove 1) → 하루 최대 10교체
const LEDGER = path.join(ROOT, "data", "reco-ops.json");
const todayUTC = new Date().toISOString().slice(0, 10);
let ledgerOps = 0;
// 오늘 처음 목표가를 바꾸기 전의 원본값(기준선). ±50% 급변 검사를 이 기준선에 대해 하면
// 실행을 나눠 +49%×2 로 체이닝하는 우회가 막힌다(하루 누적 상한과 같은 원리).
let ledgerTp = {};
let ledgerAllow = [];   // 오늘 결격 판정 없이 뺀 정식 종목 기록(--allow-remove)
try {
  const lj = JSON.parse(fs.readFileSync(LEDGER, "utf8"));
  if (lj && lj.date === todayUTC) {
    if (typeof lj.ops === "number" && lj.ops >= 0) ledgerOps = lj.ops;
    if (lj.tp && typeof lj.tp === "object") ledgerTp = lj.tp;
    if (Array.isArray(lj.allow)) ledgerAllow = lj.allow;
  }
} catch (_e) { /* 레저 없음/손상 → 0 부터 */ }
const ops = (patch.add || []).length + (patch.remove || []).length;
if (ops > 0 && ledgerOps + ops > MAX_DAILY_OPS && !FORCE) { // 편입·편출 없는 패치(목표가 동기화 등)는 막지 않는다 — --force 로 한도를 넘긴 날에도
  console.error("✗ 가드레일: 오늘 누적 편입+편출 " + ledgerOps + "건 + 이번 " + ops + "건 > 하루 허용 " + MAX_DAILY_OPS + "건.");
  console.error("  보수적 교체 원칙 위반 가능성 — 정말 의도한 대규모 개편이면 --force 로 재실행.");
  process.exit(1);
}

global.window = {};
require(RECO);
const D = global.window.STOCK_DATA;
if (!D) { console.error("recommendations.js 로드 실패"); process.exit(1); }
const CONC_BEFORE = concentration(D);   // 분산 가드레일 — 적용 뒤와 비교해 '더 나빠지는' 편입을 거부한다
const TP_BEFORE = JSON.parse(JSON.stringify(D.topPicks || {}));   // 패치 전 Top Pick — 이번 패치가 바꾸지 않는 나라는 순위 검사에서 뺀다
D.korea = D.korea || [];
D.us = D.us || [];

const TA_NOW = loadTa();   // 엔진 신호(stock-ta.js) — 편입 가드(추세 붕괴)
const warnings = [];
let merged = 0, added = 0, removed = 0;
const removedCards = [];   // 이번 패치로 빠진 카드 — 저장 뒤 data/removed.json 에 남긴다

// ── 상단 필드 ──
["generatedAt", "generatedAtTs", "marketNote", "marketNoteUS", "marketNoteKR", "marketNoteAsOf", "disclaimer", "topPicks", "deepDiscovery"].forEach((k) => {
  if (patch[k] !== undefined) D[k] = patch[k];
});
// discovery 는 그룹별 날짜 지도라 '병합'한다 — 통째 교체였을 때 일부 그룹만 담은 패치가 나머지 그룹 기록을
// 지워 8개 그룹이 '기록 없음'이 된 적이 있다(2026-10-01). 그룹을 지우려면 값을 null 로 보낸다.
if (patch.discovery !== undefined && patch.discovery !== null) {
  const merged = Object.assign({}, D.discovery || {}, patch.discovery);
  Object.keys(merged).forEach((g) => { if (merged[g] === null) delete merged[g]; });
  D.discovery = merged;
}
// generatedAt 만 패치하고 정확한 시각을 안 준 경우 지금 시각으로 채운다 —
// 앱의 '기준일 (한국 …)' 병기가 이 타임스탬프로 KST 달력일을 계산한다.
if (patch.generatedAt !== undefined && patch.generatedAtTs === undefined) {
  D.generatedAtTs = new Date().toISOString().slice(0, 19) + "Z";
}
if (patch.themes !== undefined) D.themes = patch.themes;

function narrativeNumberErrors(f, who) {
  const out = [];
  ["valueNote", "thesis", "earnings"].forEach((k) => {
    const hit = typeof f[k] === "string" ? priceNumberIn(f[k]) : null;
    if (hit) out.push(who + " — " + k + " 에 가격 의존 수치('" + hit + "') 금지: 수치는 카드 상단 칸(목표가·현재가 대비·PER·PBR·배당, 자동)이 맡는다 — 수치 없이 다시 쓸 것");
  });
  if (Array.isArray(f.risks)) f.risks.forEach((r, i) => {
    const hit = priceNumberIn(r);
    if (hit) out.push(who + " — risks[" + i + "] 에 가격 의존 수치('" + hit + "') 금지 — 수치 없이 다시 쓸 것");
  });
  return out;
}
// ── 종목 필드 merge (국가+티커[+주제]) ──
const guardErrors = [];
// 제외 사유(remove.reason)도 앱에 그대로 보인다 — 같은 규칙
(patch.remove || []).forEach((r, i) => {
  const hit = r && typeof r.reason === "string" ? priceNumberIn(r.reason) : null;
  if (hit && !FORCE) guardErrors.push("remove[" + i + "] — 제외 사유에 가격 의존 수치('" + hit + "') 금지 — 수치 없이 쓸 것");
});
// Top Pick 이유도 같은 규칙 — 상승여력 크기로 고르지 않으므로(§4-6) 이유에 그 수치를 쓰지 않는다
if (patch.topPicks && typeof patch.topPicks === "object" && !FORCE) {
  ["korea", "us"].forEach((g) => (Array.isArray(patch.topPicks[g]) ? patch.topPicks[g] : []).forEach((it, i) => {
    const hit = it && priceNumberIn(it.reason);
    if (hit) guardErrors.push("topPicks." + g + "[" + i + "] — 이유에 가격 의존 수치('" + hit + "') 금지(§4-6) — 품질·실적·밸류 근거로 수치 없이 쓸 것");
  }));
}
const tpChanged = {};   // 이번 실행으로 목표가가 바뀐 카드의 "변경 전 값" — 레저 기준선 기록용
// 목표가 급변 검사는 '패치 적용 전 원본값' 기준 — 같은 패치에 동일 티커 entry 를 2개 넣어
// +49% × 2 = +122% 로 체이닝하는 우회를 막는다.
const origTp = {};
["korea", "us"].forEach((c) => (D[c] || []).forEach((st) => {
  origTp[c + ":" + st.ticker + ":" + st.theme] = st.targetPrice;
}));
(patch.stocks || []).forEach((entry) => {
  const country = entry.country, ticker = entry.ticker, theme = entry.theme;
  if (!country || !D[country] || !ticker) { warnings.push("stocks 항목에 country/ticker 필요: " + JSON.stringify(entry)); return; }
  const fields = Object.assign({}, entry);
  delete fields.country; delete fields.ticker; delete fields.theme;   // theme 은 대상 지정용(값 변경 안 함)
  const matches = D[country].filter((s) => s.ticker === ticker && (theme == null || s.theme === theme));
  if (!matches.length) { warnings.push("merge 대상 없음: " + country + ":" + ticker + (theme ? "/" + theme : "")); return; }

  // 가드레일: 화면 문장에 가격 의존 수치(상승여력·목표가·AI적정가·PER·PBR·배당수익률) 금지 — 다음 날부터 카드 상단 값과
  // 어긋나고 큰 상승여력을 한 번 더 강조한다(2026-10-16). 그런 수치는 카드 상단 칸(자동)이 맡는다.
  const pnErr = narrativeNumberErrors(fields, country + ":" + ticker);
  if (pnErr.length && !FORCE) { pnErr.forEach((e) => guardErrors.push(e)); return; }
  // techNote 는 gen-technote.js(auto:true)만 쓴다 — 세션이 손으로 쓴 문장이 자동 문장을 덮으면 같은 날 숫자와 어긋난다(§4-2)
  if (fields.techNote !== undefined && !(fields.techNote && fields.techNote.auto === true) && !FORCE) {
    guardErrors.push(country + ":" + ticker + " — techNote 는 scripts/gen-technote.js 가 자동 생성한다(세션 작성 금지, §4-2)");
    return;
  }

  // 가드레일: 분석 필드 변경엔 근거 URL 필수
  const changesAnalysis = ["targetPrice", "thesis", "earnings"].some((k) => fields[k] !== undefined);
  const hasSources = Array.isArray(fields.sources) && fields.sources.length >= 1;
  if (changesAnalysis && !hasSources && !FORCE) {
    guardErrors.push(country + ":" + ticker + " — targetPrice/thesis/earnings 변경에는 sources(근거 URL 1~3개) 필수");
    return;
  }

  // 가드레일: 출처 신뢰도 (WebSearch 결과의 품질을 기계적으로 강제)
  //  - 커뮤니티/블로그/SNS 출처는 --force 로도 불가 (풍문은 어떤 경우에도 근거가 아님)
  //  - 분석 변경엔 신뢰 출처(컨센서스 집계·공시·주요 언론·증권사) 2개 이상 필수
  //    → '2개 독립 출처 교차확인' 규칙의 양쪽이 모두 신뢰 출처가 되도록 강제
  if (hasSources) {
    const blocked = fields.sources.filter(isBlockedSource);
    if (blocked.length) {
      guardErrors.push(country + ":" + ticker + " — 커뮤니티/블로그/SNS 는 근거 출처로 쓸 수 없음: " +
        blocked.map(sourceHost).join(", ") + " (컨센서스 집계·공시·주요 언론으로 교체)");
      return;
    }
    // 신뢰 출처는 '서로 다른 도메인' 기준으로 센다(동일 도메인·동일 URL 2개로 '교차확인' 우회 방지)
    const trustedN = new Set(fields.sources.map(trustedDomainOf).filter(Boolean)).size;
    const consensusSync = CONSENSUS && fields.thesis === undefined && fields.earnings === undefined &&
      fields.tpSource === "naver" && NAVER_PAGE.test(fields.sources[0]);
    if (changesAnalysis && trustedN < 2 && !FORCE && !consensusSync) {
      guardErrors.push(country + ":" + ticker + " — targetPrice/thesis/earnings 변경엔 서로 다른 신뢰 출처(FnGuide·WiseReport·TipRanks·MarketBeat·공시·주요 언론·증권사 등) 2개 이상 필수 (현재 신뢰 도메인 " +
        trustedN + "개: " + fields.sources.map(sourceHost).join(", ") + ")");
      return;
    }
  }

  // 가드레일: 목표가 급변 차단 (단일 증권사 최고치 오인 방지) — 영향받는 모든 매치를 개별 검사
  // (theme 생략 시 동일 티커의 여러 주제 항목이 모두 갱신되므로 matches[0] 만 보면 우회됨)
  if (typeof fields.targetPrice === "number") {
    let blocked = false;
    for (const m of matches) {
      const ok = country + ":" + ticker + ":" + m.theme;
      // 오늘 이미 바꾼 적이 있으면 그 전의 값이 기준 — 순차 실행 체이닝(+49%×2) 차단
      const prevTp = (ok in ledgerTp) ? ledgerTp[ok] : ((ok in origTp) ? origTp[ok] : m.targetPrice);
      if (typeof prevTp !== "number" || prevTp <= 0) continue;
      const chg = (fields.targetPrice - prevTp) / prevTp * 100;
      if (Math.abs(chg) > 50 && !FORCE) {
        guardErrors.push(country + ":" + ticker + (m.theme ? "/" + m.theme : "") + " — 목표가 " + prevTp + " → " + fields.targetPrice +
          " (" + chg.toFixed(1) + "%) 급변. 컨센서스(다수 증권사 평균) 맞는지 재확인 후 --force 로만 허용");
        blocked = true;
      } else if (Math.abs(chg) > 25) {
        warnings.push(country + ":" + ticker + (m.theme ? "/" + m.theme : "") + " — 목표가 " + chg.toFixed(1) + "% 변경. 단일 증권사 목표가가 아닌 컨센서스인지 확인 요망");
      }
    }
    if (blocked) return;
  }

  if (typeof fields.targetPrice === "number") {
    matches.forEach((m) => {
      if (m.targetPrice !== fields.targetPrice) {
        const ok = country + ":" + ticker + ":" + m.theme;
        // 오늘 첫 변경 전 값만 기준선으로 — 같은 패치의 앞선 entry 가 이미 바꾼 값(m.targetPrice)을
        // 기준선으로 남기면 다음 실행에서 +45%→+45% 식 체이닝이 통과된다. 원본값을 기록한다.
        if (!(ok in ledgerTp) && !(ok in tpChanged)) tpChanged[ok] = (ok in origTp) ? origTp[ok] : m.targetPrice;
      }
    });
  }
  matches.forEach((s) => Object.assign(s, fields));
  merged += matches.length;
});

// ── 가드레일 7: 정식 추천 종목은 결격이 있을 때만 뺀다 ──
const allowedRemoves = [];
{
  let notes = null, cands = null;
  try { notes = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "candidate-notes.json"), "utf8")); } catch (_e) { notes = null; }
  try { const cw = {}; new Function("window", fs.readFileSync(path.join(ROOT, "data", "candidates.js"), "utf8"))(cw); cands = cw.CANDIDATES || null; } catch (_e) { cands = null; }
  const hasDefect = (c, th, t) => {
    const v = notes && notes.defects && notes.defects[c + "|" + th] && notes.defects[c + "|" + th][t];
    if (v && v.verdict === "실질") return true;
    const d = cands && cands.groups && cands.groups[c + "|" + th] && (cands.groups[c + "|" + th].defects || []).find((x) => x.ticker === t);
    return !!(d && (d.dup || (d.state === "결격" && d.verdict === "실질")));
  };
  (patch.remove || []).forEach((r) => {
    if (!r || !r.country || !D[r.country] || !r.ticker) return;
    D[r.country].filter((x) => x.ticker === r.ticker && (r.theme == null || x.theme === r.theme) && FORMAL.has(x.theme)).forEach((x) => {
      if (hasDefect(r.country, x.theme, x.ticker)) return;
      // 같은 패치가 같은 자리(나라·종목·주제)에 카드를 다시 넣으면 '카드 교체'지 제외가 아니다
      if ((patch.add || []).some((a) => a && a.name && a.country === r.country && a.ticker === x.ticker && a.theme === x.theme)) return;   // 이름 없는 add 는 뒤에서 건너뛰므로 교체로 치지 않는다
      if (ALLOW_REMOVE || FORCE) { allowedRemoves.push(r.country + ":" + x.ticker + "/" + x.theme); return; }
      guardErrors.push("remove " + r.country + ":" + x.ticker + "/" + x.theme + " (" + x.name + ") — 정식 추천 종목은 '실질' 결격 판정(candidate-notes.json)이나 중복 편성이 있을 때만 뺀다(§5 ④ — '더 좋아 보인다'만으로는 교체하지 않는다). " +
        "결격을 먼저 판정해 기록하거나, 사용자가 직접 빼 달라고 한 경우 등은 --allow-remove \"<사유>\" 로 다시 실행");
    });
  });
}
// ── 종목 추가 ──
// ── 종목 제거 (add 보다 먼저 — 같은 패치에서 동일 티커 '카드 교체' 시 신규분이 지워지지 않도록) ──
(patch.remove || []).forEach((r) => {
  if (!r.country || !D[r.country] || !r.ticker) { warnings.push("remove 에 country/ticker 필요"); return; }
  // 주제를 빼먹으면 같은 종목의 보유·관심·주목 카드까지 함께 지워진다(사용자 목록이 조용히 줄어든다) — 자리를 지정하게 한다
  if (r.theme == null) {
    const ths = D[r.country].filter((x) => x.ticker === r.ticker).map((x) => x.theme);
    if (ths.length > 1 && ths.some((t) => !FORMAL.has(t))) {
      guardErrors.push("remove " + r.country + ":" + r.ticker + " — theme 를 적어야 한다: 이 종목은 " + ths.join("·") + " 에 함께 있어 주제 없이 빼면 사용자 목록 카드까지 지워진다");
      return;
    }
  }
  const before = D[r.country].length;
  // 편출 카드의 목표가도 오늘 기준선으로 남긴다 — 남기지 않으면 '오늘 편출 → 다음 실행에서 재편입'으로
  // 기준선이 사라져 ±50% 급변 검사를 건너뛴다(실행을 나눈 remove/add 우회).
  D[r.country].forEach((s) => {
    if (s.ticker !== r.ticker || !(r.theme == null || s.theme === r.theme)) return;
    const ok = r.country + ":" + s.ticker + ":" + s.theme;
    const base = (ok in origTp) ? origTp[ok] : s.targetPrice;
    if (typeof base === "number" && base > 0 && !(ok in ledgerTp) && !(ok in tpChanged)) tpChanged[ok] = base;
  });
  // 지우기 직전 카드를 보관 — 앱이 편성에서 빠진 종목도 '제외 당시 분석'으로 열 수 있게(data/removed.json, lib-removed.js)
  const why = typeof r.reason === "string" && r.reason.trim() ? r.reason.trim() : null;   // 패치가 준 제외 사유(결격 판정 메모보다 앞선다)
  D[r.country].forEach((s) => { if (s.ticker === r.ticker && (r.theme == null || s.theme === r.theme)) removedCards.push({ c: r.country, card: JSON.parse(JSON.stringify(s)), why }); });
  D[r.country] = D[r.country].filter((s) => !(s.ticker === r.ticker && (r.theme == null || s.theme === r.theme)));
  removed += before - D[r.country].length;
});

(patch.add || []).forEach((s) => {
  const country = s.country;
  if (!country || !D[country]) { warnings.push("add 국가 오류: " + JSON.stringify(s).slice(0, 80)); return; }
  const obj = Object.assign({}, s); delete obj.country;
  if (!obj.ticker || !obj.name) { warnings.push("add 에 ticker/name 필요: " + JSON.stringify(s).slice(0, 80)); return; }
  const pnAdd = narrativeNumberErrors(obj, "add " + country + ":" + obj.ticker);
  if (pnAdd.length && !FORCE) { pnAdd.forEach((e) => guardErrors.push(e)); return; }
  if (obj.techNote !== undefined && !(obj.techNote && obj.techNote.auto === true)) delete obj.techNote;   // 신규 편입 뒤 gen-technote.js 가 채운다

  // 가드레일: 신규 편입은 근거 전체가 새로 만들어지므로 출처 신뢰도를 가장 엄격히 본다
  const srcs = Array.isArray(obj.sources) ? obj.sources : [];
  const blocked = srcs.filter(isBlockedSource);
  if (blocked.length) {
    guardErrors.push("add " + country + ":" + obj.ticker + " — 커뮤니티/블로그/SNS 는 근거 출처로 쓸 수 없음: " + blocked.map(sourceHost).join(", "));
    return;
  }
  const trustedN = new Set(srcs.map(trustedDomainOf).filter(Boolean)).size;
  if (trustedN < 2 && !FORCE) {
    guardErrors.push("add " + country + ":" + obj.ticker + " — 신규 편입엔 서로 다른 신뢰 출처(컨센서스 집계·공시·주요 언론·증권사) 2개 이상 필수 (현재 신뢰 도메인 " +
      trustedN + "개: " + (srcs.length ? srcs.map(sourceHost).join(", ") : "없음") + ")");
    return;
  }

  // 가드레일: 같은 패치의 remove+add(카드 교체)로 ±50% 급변 검사를 우회하는 경로 차단(감사 확정).
  // 원본 스냅샷(origTp)·오늘 기준선(ledgerTp)에 같은 (국가,티커) 카드가 있었으면 그 목표가 대비 검사한다.
  if (typeof obj.targetPrice === "number") {
    const keys = Object.keys(origTp).concat(Object.keys(ledgerTp))
      .filter((k) => k.indexOf(country + ":" + obj.ticker + ":") === 0);
    let baseline = null;
    // 같은 주제 카드가 있으면 그것을, 없으면 아무 주제의 원본 목표가를 기준으로 삼는다
    const exact = country + ":" + obj.ticker + ":" + obj.theme;
    if (typeof ledgerTp[exact] === "number") baseline = ledgerTp[exact];
    else if (typeof origTp[exact] === "number") baseline = origTp[exact];
    else for (const k of keys) { const v = (k in ledgerTp) ? ledgerTp[k] : origTp[k]; if (typeof v === "number" && v > 0) { baseline = v; break; } }
    if (typeof baseline === "number" && baseline > 0) {
      if (obj.targetPrice !== baseline && !(exact in ledgerTp)) tpChanged[exact] = baseline;
      const chg = (obj.targetPrice - baseline) / baseline * 100;
      if (Math.abs(chg) > 50 && !FORCE) {
        guardErrors.push("add " + country + ":" + obj.ticker + " — 재편입 목표가 " + baseline + " → " + obj.targetPrice +
          " (" + chg.toFixed(1) + "%) 급변. 컨센서스 재확인 후 --force 로만 허용");
        return;
      } else if (Math.abs(chg) > 25) {
        warnings.push("add " + country + ":" + obj.ticker + " — 재편입 목표가 " + chg.toFixed(1) + "% 변경. 컨센서스인지 확인 요망");
      }
    }
  }

  // 가드레일 7: 추세가 무너진 종목(엔진 단·중·장기 모두 매도 이하)은 정식 주제에 편입하지 않는다(§6) — 신호가 아직 없는 새 종목은 편입 뒤 확인
  if (FORMAL.has(obj.theme) && !FORCE) {
    const tx = (TA_NOW && TA_NOW.ta && TA_NOW.ta[obj.ticker]) || null;
    const sg = tx ? ["short", "mid", "long"].map((k) => tx[k] && tx[k].signal) : null;
    if (sg && sg.every((v) => v === "매도" || v === "적극매도")) {
      guardErrors.push("add " + country + ":" + obj.ticker + " — 엔진 단·중·장기 신호가 모두 매도 이하(추세 붕괴: " + sg.join("·") + ") — 정식 주제에 편입할 수 없다(§6)");
      return;
    }
  }

  D[country].push(obj);
  added++;
});

// 분산 가드레일(2026-10-21): 편입이 중복 자리를 늘리거나, 상한을 넘긴(또는 넘기게 되는) 그룹·금융 업종을 늘리면 거부
if ((patch.add || []).length && !FORCE) {
  const A = concentration(D), B = CONC_BEFORE;
  if (A.dup > B.dup) guardErrors.push("분산: 정식 주제 중복이 " + B.dup + " → " + A.dup + "자리로 늘어난다 — 한 종목은 정식 주제 한 곳에만(§6)");
  Object.keys(A.groups.korea).forEach((g) => {
    const a = A.groups.korea[g], b = B.groups.korea[g] || 0;
    if (a > b && a > GROUP_CAP) guardErrors.push("분산: 한국 " + g + "그룹이 " + b + " → " + a + "종목(상한 " + GROUP_CAP + ") — 다른 그룹 후보로");
  });
  if (A.fin.korea > B.fin.korea && A.fin.korea > FIN_CAP) guardErrors.push("분산: 한국 금융 업종이 " + B.fin.korea + " → " + A.fin.korea + "종목(상한 " + FIN_CAP + ") — 다른 업종 후보로");
}
// 가드레일 7: topPicks 는 지금 순위 1~3위와 같아야 한다 — 패치 적용 뒤 편성으로 다시 매긴 순위(lib-picks)와 비교
if (patch.topPicks && typeof patch.topPicks === "object" && !FORCE) {
  try {
    const win = (f, k) => { const p = path.join(ROOT, "data", f); if (!fs.existsSync(p)) return null; const w = {}; new Function("window", fs.readFileSync(p, "utf8"))(w); return w[k] || null; };
    const DC = win("discovery-candidates.js", "DISCOVERY_CANDIDATES");
    if (DC && TA_NOW) {
      const R = require("./lib-picks").rankPicks({ D, TA: TA_NOW, EV: (win("events.js", "STOCK_EVENTS") || {}).items || {}, CA: win("candidates.js", "CANDIDATES") || { groups: {} }, DC,
        FU: (win("fundamentals.js", "STOCK_FUND") || {}).items || {}, RV: (win("revisions.js", "STOCK_REVISIONS") || {}).items || {} });
      ["korea", "us"].forEach((c) => {
        if (!Array.isArray(patch.topPicks[c])) return;
        const want = R[c].top, got = patch.topPicks[c].map((x) => x && x.ticker);
        // 이번 패치가 그 나라 종목·순서를 바꾸지 않으면 보지 않는다(다른 나라만 고치는 패치·이유만 다듬는 패치가 막히지 않게 — 어긋남은 validate·coverage 가 알린다)
        if ((TP_BEFORE[c] || []).map((x) => x && x.ticker).join() === got.join()) return;
        if (want.length === 3 && want.join() !== got.join()) guardErrors.push("topPicks." + c + " — 지금 순위 1~3위는 " + want.join(", ") + " 인데 패치는 " + (got.join(", ") || "없음") +
          " — 종목과 순서는 규칙이 고른다(§4-6): node scripts/pick-score.js 의 ★ Top Pick 순서 그대로 쓰고 이유만 쓴다");
      });
    }
  } catch (e) { warnings.push("Top Pick 순위 확인 실패(건너뜀): " + e.message); }
}
if (guardErrors.length) {
  console.error("✗ 가드레일 위반 " + guardErrors.length + "건 — 저장 취소:");
  guardErrors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}

// 하루 상한 재검사 — 사전 검사(ops)는 패치 항목 수 기준이라, theme 생략 remove 가 여러 카드를
// 지우면 실제 반영 건수가 더 클 수 있다. 실측치(added+removed)로 한 번 더 막는다.
if (added + removed > 0 && ledgerOps + added + removed > MAX_DAILY_OPS && !FORCE) {
  console.error("✗ 가드레일: 오늘 누적 " + ledgerOps + "건 + 이번 실제 반영 " + (added + removed) + "건 > 하루 허용 " + MAX_DAILY_OPS + "건.");
  process.exit(1);
}

// ── 폴백 시세 동기화 — quotes.js 에 시세가 있는 종목은 price·priceDate 를 그 값(앱 표시가와 같은 값)으로 맞춘다 ──
// 폴백 price 가 7월 값으로 남아 있어, 파일을 직접 읽은 세션이 저장 upside 로 '거짓 목표가 소진'(삼성물산 저장 -9.8%,
// 실제 +58%)을 판정하거나 실제 소진(PLTR 저장 +55%, 실제 -4%)을 놓쳤다(2026-10-12). 이 스크립트는 Action 의
// update-consensus 가 매일 부르므로 폴백값도 매일 따라온다.
let quotes = {};
{
  const QUOTES = path.join(ROOT, "data", "quotes.js");
  if (fs.existsSync(QUOTES)) {
    try {
      global.window = {};
      delete require.cache[require.resolve(QUOTES)];
      require(QUOTES);
      quotes = (global.window.STOCK_QUOTES || {}).quotes || {};
    } catch (_e) {}
  }
}
["korea", "us"].forEach((c) => (D[c] || []).forEach((s) => {
  const q = quotes[s.ticker];
  if (q && typeof q.price === "number" && q.price > 0 && /^\d{4}-\d{2}-\d{2}$/.test(q.date || "")) {
    s.price = q.price;
    s.priceDate = q.date;
  }
}));

// ── 파생 필드 재계산 — upside 는 price·targetPrice 에서 유도 (수기 값 불일치 방지) ──
["korea", "us"].forEach((c) => (D[c] || []).forEach((s) => {
  if (typeof s.price === "number" && s.price > 0 && typeof s.targetPrice === "number") {
    s.upside = Math.round((s.targetPrice - s.price) / s.price * 1000) / 10;
  }
}));

// ── 직렬화 (종목 1개 = 1줄 → 다음 패치의 diff 가 최소화된다) ──
function serialize(D) {
  const L = [];
  L.push("// stock-recommender 분석 결과 — 시세는 data/quotes.js 로 분리(update-quotes.js).");
  L.push("// 증분 갱신: node scripts/update-reco.js <patch.json> 로 바뀐 종목만 merge (README 참고).");
  L.push("// price·priceDate·upside 는 quotes.js 미보유 종목용 폴백값일 뿐, 표시는 quotes.js 가 우선.");
  L.push("//");
  L.push("// ★ 재평가 체크리스트 (자동 루틴 필독 — 어기면 update-reco.js 가드레일이 저장을 거부한다):");
  L.push("//  1. 목표가는 반드시 '컨센서스(다수 증권사 평균)'. 단일 증권사 최고치 금지. 출처에서 발행일 확인 — 4주 이상 지난 기사를 '최신'으로 취급 금지.");
  L.push("//  2. 편입·편출·목표가 변경엔 WebSearch 로 서로 다른 출처 2개 이상을 교차 확인. 수치는 스니펫에 실제로 적힌 것만 사용(기억·추론으로 채우기 금지),");
  L.push("//     두 출처가 5% 이상 다르면 세 번째 출처로 판별해 다수/중앙값 채택. 확인 못 한 수치는 추정 금지(기존값 유지).");
  L.push("//  3. 출처 등급 — 분석 변경·신규 편입의 sources 에는 반드시 신뢰 출처 2개 이상(교차확인 양쪽 모두): ① 컨센서스 집계(FnGuide·WiseReport·TipRanks·MarketBeat·Investing·StockAnalysis 등)");
  L.push("//     ② 공시·IR(DART·KRX·SEC) ③ 주요 경제언론(한경·매경·연합·로이터·블룸버그 등) ④ 증권사 리서치. 커뮤니티·개인 블로그·SNS·유튜브·위키는");
  L.push("//     근거 금지(가드레일이 저장 거부). 신뢰 출처를 먼저 찾으려면 'site:comp.fnguide.com 종목명' 처럼 도메인 한정 검색을 활용하라.");
  L.push("//  4. 외부 사이트 WebFetch·금융 API 직접 호출은 이 샌드박스에서 403 으로 막힌다 — 쓰지 말 것. 403 을 만나도 멈추지 말고 WebSearch 로 대체해");
  L.push("//     계속 진행한다. (시세는 refresh-quotes GitHub Action 이 담당하므로 price·priceDate·upside 는 검색·기록 대상이 아니다)");
  L.push("//  5. 근거가 약하면 그날은 바꾸지 않는다(변경 0건이 정상). 하루 최대 10교체.");
  L.push("//  6. 판단 전 scripts/performance-report.js 와 scripts/validate-reco.js 실행 — 목표가 소진·성과 부진·'신뢰 출처 0개' 경고 종목이 재평가 우선 대상.");
  L.push("window.STOCK_DATA = {");
  ["generatedAt", "generatedAtTs", "marketNote", "marketNoteUS", "marketNoteKR", "marketNoteAsOf", "discovery", "deepDiscovery", "disclaimer"].forEach((k) => {
    if (D[k] !== undefined) L.push("  " + k + ": " + JSON.stringify(D[k]) + ",");
  });
  if (D.topPicks !== undefined) {
    // 오늘의 Top Pick — 국가별(korea·us) 3종목씩, 한 줄에 하나씩(일간 diff 최소화)
    const tp = D.topPicks;
    L.push("  topPicks: {");
    L.push("    asOf: " + JSON.stringify(tp.asOf) + ",");
    if (tp.note !== undefined) L.push("    note: " + JSON.stringify(tp.note) + ",");
    ["korea", "us", "items"].forEach((g) => {
      if (!Array.isArray(tp[g])) return;
      L.push("    " + g + ": [");
      tp[g].forEach((it) => L.push("      " + JSON.stringify(it) + ","));
      L.push("    ],");
    });
    L.push("  },");
  }
  if (Array.isArray(D.themes)) {
    L.push("  themes: [");
    D.themes.forEach((t) => L.push("    " + JSON.stringify(t) + ","));
    L.push("  ],");
  }
  ["korea", "us"].forEach((c) => {
    if (!Array.isArray(D[c])) return;
    L.push("  " + c + ": [");
    D[c].forEach((s) => L.push("    " + JSON.stringify(s) + ","));
    L.push("  ],");
  });
  const known = ["generatedAt", "generatedAtTs", "marketNote", "marketNoteUS", "marketNoteKR", "marketNoteAsOf", "discovery", "deepDiscovery", "disclaimer", "topPicks", "themes", "korea", "us"];
  Object.keys(D).forEach((k) => {
    if (known.includes(k)) return;
    L.push("  " + k + ": " + JSON.stringify(D[k]) + ",");
  });
  L.push("};");
  return L.join("\n") + "\n";
}

const out = serialize(D);

// 쓰기 전에 결과가 다시 로드되는지 검증(깨진 파일 방지)
try {
  const test = {};
  new Function("window", out)(test);
  if (!test.STOCK_DATA || !Array.isArray(test.STOCK_DATA.korea)) throw new Error("검증 실패");
} catch (e) {
  console.error("직렬화 결과 검증 실패, 저장 취소: " + e.message);
  process.exit(1);
}

// ── 전체 데이터 검증 (구조 9·3×3, 티커/시장/출처 형식, upside 정합성) — 실패 시 저장 취소 ──
{
  const res = validate(D, { quotes, ta: loadTa() });
  if (res.warnings.length) {
    console.log("⚠ 검증 경고 " + res.warnings.length + "건:");
    res.warnings.forEach((w) => console.log("  - " + w));
  }
  if (res.errors.length) {
    console.error("✗ 데이터 검증 실패 " + res.errors.length + "건 — 저장 취소:");
    res.errors.forEach((e) => console.error("  - " + e));
    console.error("  (패치를 수정해 9종목·Tier 3×3 구조와 필드 형식을 맞춘 뒤 재실행)");
    process.exit(1);
  }
}

fs.writeFileSync(OUT, out);

// 하루 편입+편출 레저 갱신 — 실제 저장(원본 경로)에 성공했고 소진이 있을 때만 기록.
// (--out 미리보기는 소진하지 않는다. 레저 파일도 함께 커밋해야 다음 세션에 이어진다.)
const realOps = added + removed;
if (IS_REAL_SAVE && (realOps > 0 || Object.keys(tpChanged).length)) {
  const tp = Object.assign({}, ledgerTp, tpChanged);
  const led = { date: todayUTC, ops: ledgerOps + realOps, tp: tp };
  // 결격 판정 없이 뺀 정식 종목(--allow-remove·--force) — 무엇을 왜 뺐는지 그날 레저에 남긴다
  const allow = ledgerAllow.concat(allowedRemoves.length ? [{ items: allowedRemoves, reason: ALLOW_REMOVE || "(--force)" }] : []);
  if (allow.length) led.allow = allow;
  fs.writeFileSync(LEDGER, JSON.stringify(led) + "\n");
}
if (allowedRemoves.length) console.log("  결격 판정 없는 정식 종목 제외 " + allowedRemoves.length + "건 허용 — " + allowedRemoves.join(", ") + " · 사유: " + (ALLOW_REMOVE || "(--force)"));

// 편출 카드 보관(data/removed.json) — 실제 저장이고 편입·편출이 있을 때만(시세·컨센서스만 바꾸는 Action 실행은 이 파일을 건드리지 않는다).
//   사유 = 패치의 remove.reason → 지금 candidate-notes.json 의 결격 판정 메모 → candidates.js 의 결격 신호. 다시 편입된 종목은 보관에서 뺀다.
if (IS_REAL_SAVE && (removedCards.length || added > 0)) {
  try {
    const LR = require("./lib-removed");
    let notes = null, cands = null;
    try { notes = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "candidate-notes.json"), "utf8")); } catch (_e) { notes = null; }
    try { const cw = {}; new Function("window", fs.readFileSync(path.join(__dirname, "..", "data", "candidates.js"), "utf8"))(cw); cands = cw.CANDIDATES || null; } catch (_e) { cands = null; }
    const recs = removedCards.map((x) => ({ c: x.c, card: x.card, removedAt: todayUTC,
      reason: (x.why ? { verdict: null, note: x.why, asOf: todayUTC } : null) || LR.defectNote(notes, x.c, x.card.theme, x.card.ticker) || LR.defectFlags(cands, x.c, x.card.theme, x.card.ticker) }));
    const n = LR.upsertRemoved(recs, todayUTC, LR.presentSet(D));
    if (n != null) console.log("  data/removed.json 갱신 — 편출 카드 " + recs.length + "건 보관 · 전체 " + n + "종목(함께 커밋)");
  } catch (e) { console.log("  ⚠ 편출 카드 보관 실패(본 작업은 저장됨): " + e.message); }
}

console.log("recommendations.js 갱신 → " + OUT);
console.log("  merge " + merged + "종목 · add " + added + " · remove " + removed +
  " · 총 " + (D.korea.length + D.us.length) + "종목");
if (warnings.length) { console.log("  ⚠ 경고:"); warnings.forEach((w) => console.log("   - " + w)); }

// 앱 상단 '데이터 신선도' 패널 파일을 함께 다시 찍는다(토큰 0, 순수 계산).
// recommendations.js 가 바뀌면 커버리지도 바뀌므로, 세션이 --emit 을 잊어도 패널이
// 이전 회차 상태로 남지 않게 여기서 보장한다. 실패해도 본 작업은 성공으로 둔다
// (stock-ta.js 미존재 등으로 coverage 가 exit 2 를 낼 수 있다 — 패널은 부가 산출물).
if (IS_REAL_SAVE) {
  const r = require("child_process").spawnSync(process.execPath,
    [path.join(__dirname, "coverage.js"), "--emit"], { encoding: "utf8" });
  if (r.status === 0) console.log("  " + String(r.stdout || "").trim());
  else console.log("  ⚠ coverage --emit 생략(신선도 패널은 다음 실행에서 갱신됨)");
}
