#!/usr/bin/env node
"use strict";
//
// 풀 업데이트 완료 게이트 — "정말 전량 끝냈는가"를 기계적으로 판정한다 (LLM 토큰 0, 순수 스크립트).
//
//   node scripts/coverage.js                # 기본: 오늘 기준으로 점검
//   node scripts/coverage.js --date 2026-07-27
//   node scripts/coverage.js --remaining techNote   # 미완료 티커만 줄단위 출력(배치 재시도용)
//
// validate-reco.js 가 '값이 올바른가'(정합성)를 본다면, 이 스크립트는 '전부 했는가'(커버리지)를 본다.
// 미완료가 하나라도 있으면 exit 1 → 루틴이 이 코드를 보고 남은 종목만 재배치해 100% 까지 반복한다.
//
// 판정 기준(항목별):
//   techNote   : 단기·중기·장기 3기간 대응+신호 + techNote.asOf == T (최신 거래일 = stock-ta.js asOf)
//   valueNote  : 비어 있지 않음
//   verified   : 7일 회전 — 전 종목의 verifiedAt 이 7일 이내(큐는 --quota 만큼만 준다)
//   discovery  : 7일 회전 — 8개 (주제×국가) 그룹의 D.discovery["<country>|<theme>"] 가 7일 이내
//   aiTarget   : 7일 회전 — 전 종목의 aiCheckedAt(재시도한 날)이 7일 이내. 값 자체가 없는 건
//                정상이지만(입력값 검증 실패) 재시도조차 안 하는 건 갱신 누락이라 게이트다.
//   tier       : 7일 회전(그룹 단위) — 8개 (주제×국가) 그룹 전부 tierAsOf 가 7일 이내.
//                큐(--remaining tier)는 만료 그룹 + 선행(LOOKAHEAD 일+) 그룹, 최대 3그룹. 관심·보유 제외.
//   topPicks·liquidity·시황 : asOf ≥ T(최신 거래일) — '== 오늘'이 아니다(2026-10-03 개정).
//                주말·휴장일엔 T 가 그대로라 직전 거래일 판단이 그대로 유효하다. 예전 '== 오늘' 게이트는
//                새 데이터가 없는 토요일에도 tier 90종목·시황·유동성을 날짜만 바꿔 다시 찍게 만들었다.
//   indexNotes : INDEX_NOTES.asOf == indices.js asOf + 4개 지수·환율·유가 7개 필드
//   topPicks   : topPicks.asOf == 오늘 + korea/us 각 3종목
//   liquidity  : liquidity.js asOf == 오늘 + 통합·미국·한국 headline
//   backbone   : stock-ta.js·indices.js 의 builtAt(재생성 시각)이 오늘 — 이 단계를 건너뛰면
//                어제자 T 로 techNote 를 써 놓고 100% 로 오판하게 된다(2026-08-05 실측).
//   flows      : indices.js 코스피·코스닥 flows.asOf(투자자별 순매수 마지막 날)가 지수 차트
//                (data/chart/idx-<key>.json) asOf 와 같음 — 수급 받기 실패를 잡는다(2026-10-27).
//   trend      : 편성 종목마다 data/trend-summary.js 항목이 있고 그 나라 최신 기준일까지 왔음 — update-trend.js 는 야후 실패 시
//                이전 파일을 그대로 둬서(다시 계산하면 판정이 달라진다) 밀린 항목을 따로 본다(2026-11-07).
//
// 매일 전량인 항목(techNote·valueNote·tier·indexNotes·topPicks·liquidity·시황)과
// 7일 회전 항목(verified·discovery·aiTarget)이 합쳐져, 앱 데이터 전체가 최소 주 1회 갱신된다.

const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
// 관심(watch)·보유(hold)는 사용자 개인 목록이라 tier 구조·주제 커버리지에서 제외한다.
const { isFormalTheme } = require("./validate-reco.js");

function argVal(name) {
  const i = process.argv.indexOf("--" + name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : null;
}

function load(rel, key) {
  const f = path.join(ROOT, rel);
  if (!fs.existsSync(f)) return null;
  try {
    global.window = {};
    delete require.cache[require.resolve(f)];
    require(f);
    return global.window[key] || null;
  } catch (_e) { return null; }
}

const D  = load("data/recommendations.js", "STOCK_DATA");
const TA = load("data/stock-ta.js", "STOCK_TA");
const IX = load("data/indices.js", "INDEX_TA");
const IN = load("data/index-notes.js", "INDEX_NOTES");
const LQ = load("data/liquidity.js", "LIQUIDITY_DATA");

if (!D) { console.error("recommendations.js 를 읽을 수 없습니다."); process.exit(2); }

// '오늘'은 UTC 달력일 기준 — Action·루틴(09:07·22:13 UTC 발화)·verifiedAt/tierAsOf 기록이 모두
// 같은 UTC 기준을 쓰므로 내부 정합이 유지된다. (KST 자정~09시 사이 수동 실행 시 KST 달력일과
// 하루 어긋나 보일 수 있으나 게이트 비교 기준은 일관된다 — 필요하면 --date 로 강제.)
const today = argVal("date") || new Date().toISOString().slice(0, 10);
// 최신 거래일 T 는 stock-ta.js 가 유일한 출처다. 로드 실패 시 today 로 폴백하면
// 전 종목 techNote 가 '오늘'과 비교돼 커버리지가 통째로 오판되므로 실패로 멈춘다.
if (!TA || !TA.asOf) {
  console.error("stock-ta.js 를 읽을 수 없거나 asOf 가 없습니다 — 먼저 node scripts/update-stock-ta.js 를 실행하세요.");
  process.exit(2);
}
const T = TA.asOf;                            // 최신 거래일

const all = [].concat(D.korea || [], D.us || []);
const label = (s) => s.ticker + "(" + s.name + ")";

// ── 종목 단위 항목 ──
// 기술 대응은 단기(일봉)·중기(주봉)·장기(월봉) 3기간 전부 + 각 신호 등급이 있어야 완료다.
const missTech  = all.filter((s) => !s.techNote ||
                                    !s.techNote.short || !s.techNote.mid || !s.techNote.long ||
                                    !s.techNote.sigShort || !s.techNote.sigMid || !s.techNote.sigLong ||
                                    s.techNote.asOf !== T);
const missValue = all.filter((s) => !s.valueNote || !String(s.valueNote).trim());
// ── 목표가 재검증은 '회전(rotation)' 이다 ──
// WebSearch 예산은 세션 전체 공유 ~200회라 전 종목(110) 재검증은 한 회차에 물리적으로
// 불가능하다(종목당 25~35회 → 2,750회+ 필요). 게이트는 '전 종목이 CYCLE_DAYS 이내인가'로 보고,
// 세션이 받아 가는 큐는 verifiedAt 이 오래된 순 QUOTA 종목으로 자른다.
const VERIF_CYCLE_DAYS = 7;                          // ★ 목표: 전 종목이 7일 이내에 한 번은 재검증된다
const VERIF_QUOTA = Number(argVal("quota") || 15);   // 한 세션이 감당할 큐 크기 — 종목당 검색 ~10회 × 15종목 ≈ 150회(세션 예산 ~200회 안)
const daysAgo = (d) => {
  if (!d) return Infinity;
  const t = Date.parse(d + "T00:00:00Z");
  return Number.isNaN(t) ? Infinity : Math.round((Date.parse(today + "T00:00:00Z") - t) / 86400000);
};
// ── 회전 큐 정렬 — 오래된 순, 동률이면 국가를 번갈아 ──────────────────────────
// all 은 korea 다음 us 라 단순 안정 정렬만 하면 '경과일이 같을 때 항상 한국이 먼저'가 된다.
// 큐가 QUOTA(20)에서 잘리므로 동률 종목이 많으면 미국이 매 회차 밀려 굶는다.
// (2026-08-05 실측: aiCheckedAt 7일 초과가 한국 0 · 미국 24 로 벌어졌다. 한국은 전량
//  처리되고 미국 24종목만 8일째 방치된 상태였다.)
// 그래서 같은 경과일 안에서는 각 국가의 순번(0,1,2…)을 2차 키로 삼아 한·미를 번갈아 낸다.
function fairQueue(list, dateOf) {
  const rank = new Map();
  ["korea", "us"].forEach((c) => {
    list.filter((s) => (D.korea || []).includes(s) === (c === "korea"))
      .sort((a, b) => daysAgo(dateOf(b)) - daysAgo(dateOf(a)))
      .forEach((s, i) => rank.set(s, i));
  });
  return list.slice().sort((a, b) =>
    daysAgo(dateOf(b)) - daysAgo(dateOf(a)) ||          // 오래된 순
    (rank.get(a) - rank.get(b)) ||                       // 동률이면 국가별 순번으로 교대
    ((D.korea || []).includes(a) ? -1 : 1));             // 그래도 같으면 한국 먼저(결정적)
}
// 게이트는 '오늘 몇 종목 했나'가 아니라 **전 종목이 7일 이내인가**로 본다. 그래야 하루
// 몇 번을 발화하든(현재 2회) 밀린 만큼만 자동으로 소화되고, 한 세션이 실패해도 다음
// 세션이 그 몫까지 이어받는다.
const staleVerif = fairQueue(all.filter((s) => daysAgo(s.verifiedAt) > VERIF_CYCLE_DAYS), (s) => s.verifiedAt);
const missVerif = staleVerif;
// ── 선행(look-ahead) 채움 ─────────────────────────────────────────────
// 큐가 '7일 초과'만 내주면 재검증일이 하루에 몰린 종목들이 같은 날 한꺼번에 만료된다.
// (2026-10-03 실측: verifiedAt 09-30 이 45종목 — 10-08 하루에 45종목이 만료되는데 하루 처리량은
//  A 15 + B 15 = 30이라 사나흘 게이트가 red. 반면 그 전 며칠은 큐가 0~5종목이라 B 예산이 놀았다.)
// 그래서 만료분이 QUOTA 에 못 미치면 남는 자리를 LOOKAHEAD 일 이상 지난 종목(오래된 순)으로 미리
// 채운다. 게이트 기준(7일)은 그대로이고, 노는 예산을 몰리는 날 이전으로 당겨 쓰는 것뿐이다.
const LOOKAHEAD_DAYS = Number(argVal("lookahead") || 4);
function withLookahead(stale, pool, dateOf, quota, minAge) {
  const head = stale.slice(0, quota);
  if (head.length >= quota) return head;
  const inStale = new Set(stale);
  const extra = fairQueue(pool.filter((x) => !inStale.has(x) && daysAgo(dateOf(x)) >= minAge), dateOf);
  return head.concat(extra.slice(0, quota - head.length));
}
// 세션에 한 번에 던질 수 있는 양은 예산이 정한다 — 큐는 오래된 순으로 QUOTA 만큼만 준다.
// 목표가 소진(현재가 ≥ 목표가) 종목은 7일을 기다리지 않고 큐 맨 앞에 당긴다 — validate-reco 가
// '재평가 우선 대상'으로 경고만 하고 아무도 집어 가지 않던 구멍(TMO·Deere 가 몇 주째 소진 상태로 방치).
// 3일 이내 재검증분은 빼서 같은 종목을 매 회차 다시 검색하지 않게 한다.
const QT = load("data/quotes.js", "STOCK_QUOTES");
const curPrice = (s) => { const q = QT && QT.quotes && QT.quotes[s.ticker]; return q && typeof q.price === "number" ? q.price : s.price; };
// 2026-10-05: 목표가는 네이버 컨센서스로 매일 자동 갱신되므로(update-consensus.js), 그 값이 없거나(tpSource≠naver)
// 집계 기준일이 30일을 넘은(tpStale) 종목도 같은 우선 큐에 넣는다 — 웹 검색으로 목표가를 확인해야 하는 종목은 이들뿐이다.
const needsTpCheck = (s) => typeof s.targetPrice === "number" &&
  (curPrice(s) >= s.targetPrice || s.tpStale === true || s.tpSource !== "naver");
const exhausted = fairQueue(all.filter((s) => needsTpCheck(s) && daysAgo(s.verifiedAt) >= 3), (s) => s.verifiedAt);
const verifQueue = exhausted.concat(withLookahead(staleVerif.filter((s) => !exhausted.includes(s)),
  all.filter((s) => !exhausted.includes(s)), (s) => s.verifiedAt, VERIF_QUOTA, LOOKAHEAD_DAYS)).slice(0, VERIF_QUOTA);
const verifiedToday = all.filter((s) => s.verifiedAt === today);

const tierable  = all.filter((s) => isFormalTheme(s.theme));   // 주목·관심·보유는 tier 가 없다
// ── tier 재평가 — 7일 회전(그룹 단위, 2026-10-03 개정) ──
// tier 는 그룹 내 품질 순위라 잘 변하지 않는다(10/2 변경 4건·10/3 0건). 매일 90종목 전량은
// 날짜만 찍는 의식이 돼서, 다른 회전 항목처럼 '전 그룹이 7일 이내'로 게이트한다.
// 그룹 나이 = 그 그룹에서 가장 오래된 tierAsOf. 큐는 만료 그룹 먼저, 남는 자리는 선행(LOOKAHEAD 일+) 그룹,
// 동률이면 한·미 교대. A 하루 1회 × 3그룹이면 8그룹이 7일 안에 넉넉히 돈다.
// (실적 발표·가이던스 급변이 있는 그룹은 회전과 무관하게 즉시 재평가 — CLAUDE.md)
const TIER_QUOTA = Number(argVal("tierQuota") || 3);
const tierGroups = {};
tierable.forEach((s) => {
  const g = ((D.korea || []).includes(s) ? "korea" : "us") + "|" + s.theme;
  (tierGroups[g] = tierGroups[g] || []).push(s);
});
const tierAge = (g) => tierGroups[g].reduce((m, s) => Math.max(m, daysAgo(s.tierAsOf)), 0);
const staleTierGroups = Object.keys(tierGroups).filter((g) => tierAge(g) > VERIF_CYCLE_DAYS);
const missTier  = tierable.filter((s) => s.tierAsOf == null || staleTierGroups.some((g) => tierGroups[g].includes(s)));
const tierRank = {};
["korea", "us"].forEach((c) => Object.keys(tierGroups).filter((g) => g.startsWith(c + "|"))
  .sort((a, b) => tierAge(b) - tierAge(a)).forEach((g, i) => (tierRank[g] = i)));
const tierQueueGroups = Object.keys(tierGroups).filter((g) => tierAge(g) >= LOOKAHEAD_DAYS)
  .sort((a, b) => tierAge(b) - tierAge(a) || tierRank[a] - tierRank[b] || (a < b ? -1 : 1)).slice(0, TIER_QUOTA);
const tierQueue = [].concat(...tierQueueGroups.map((g) => tierGroups[g]));

// ── 문서 단위 항목 ──
const IX_ASOF = IX && IX.asOf;
// 지수 4개 + 환율·유가(indices.js macro — 2026-10-23~, 같은 형식의 분석을 index-notes.js 에 함께 쓴다)
const idxKeys = ["nasdaq", "dow", "kospi", "kosdaq"].concat(((IX && IX.macro) || []).map((m) => m.key));
const missIdx = [];
if (!IN) missIdx.push("index-notes.js 없음");
else {
  if (IX_ASOF && IN.asOf !== IX_ASOF) missIdx.push("asOf " + IN.asOf + " ≠ indices " + IX_ASOF);
  idxKeys.forEach((k) => {
    const it = IN.items && IN.items[k];
    if (!it) return missIdx.push(k + " 없음");
    ["value", "short", "mid", "long", "sigShort", "sigMid", "sigLong"].forEach((f) => {
      if (!it[f] || !String(it[f]).trim()) missIdx.push(k + "." + f);
    });
  });
}

const tp = D.topPicks || {};
const missTop = [];
if (!tp.asOf) missTop.push("topPicks 없음");
else {
  if (!(tp.asOf >= T)) missTop.push("asOf " + tp.asOf + " < 최신 거래일 " + T);
  [["korea", tp.korea], ["us", tp.us]].forEach(([n, arr]) => {
    if (!Array.isArray(arr) || arr.length !== 3) missTop.push(n + " " + ((arr || []).length) + "/3");
  });
  // 종목·순서가 지금 순위(lib-picks 1~3위)와 같은가 — 날짜와 개수만 보면 순위와 다른 Top Pick 도 '완료'로 읽혔다(2026-11-14 점검). §4-6
  try {
    const win = (f, k) => { const p = path.join(ROOT, "data", f); if (!fs.existsSync(p)) return null; const w = {}; new Function("window", fs.readFileSync(p, "utf8"))(w); return w[k] || null; };
    const DC = win("discovery-candidates.js", "DISCOVERY_CANDIDATES"), TA0 = win("stock-ta.js", "STOCK_TA");
    if (DC && TA0) {
      const R = require("./lib-picks").rankPicks({ D, TA: TA0, EV: (win("events.js", "STOCK_EVENTS") || {}).items || {}, CA: win("candidates.js", "CANDIDATES") || { groups: {} }, DC,
        FU: (win("fundamentals.js", "STOCK_FUND") || {}).items || {}, RV: (win("revisions.js", "STOCK_REVISIONS") || {}).items || {} });
      ["korea", "us"].forEach((c) => {
        const want = R[c].top, got = (tp[c] || []).map((x) => x && x.ticker);
        if (want.length === 3 && want.join() !== got.join()) missTop.push(c + " 순위 1~3위(" + want.join(", ") + ")와 다름(" + got.join(", ") + ") — node scripts/pick-score.js 순서로 다시 쓴다");
      });
    }
  } catch (e) { missTop.push("순위 확인 실패: " + (e && e.message)); }
}

const missLiq = [];
if (!LQ) missLiq.push("liquidity.js 없음");
else {
  if (!(LQ.asOf >= T)) missLiq.push("asOf " + LQ.asOf + " < 최신 거래일 " + T);
  ["headline", "headlineUS", "headlineKR"].forEach((f) => {
    if (!LQ[f] || !String(LQ[f]).trim()) missLiq.push(f);
  });
}

// 신규 후보 탐색 — 재검증과 같은 7일 회전이다. 8개 (주제×국가) 그룹 각각을 마지막으로
// 탐색한 날을 D.discovery["<country>|<theme>"] 에 기록하고, 전 그룹이 7일 이내이면 통과한다.
// (전 그룹을 매일 도는 건 예산상 불가능하고, 굶게 두면 발굴이 영영 안 된다 — 그 사이가 회전이다.)
const DISC_GROUPS = [];
["korea", "us"].forEach((c) => {
  const seen = new Set((D[c] || []).filter((s) => isFormalTheme(s.theme)).map((s) => s.theme));
  [...seen].sort().forEach((t) => DISC_GROUPS.push(c + "|" + t));
});
const discMap = D.discovery || {};
const byDiscAge = (a, b) => daysAgo(discMap[b]) - daysAgo(discMap[a]);
const staleDisc = DISC_GROUPS.filter((g) => daysAgo(discMap[g]) > VERIF_CYCLE_DAYS).sort(byDiscAge);
const missDisc = staleDisc.map((g) => g + "(" + (discMap[g] || "기록 없음") + ")");
// 2026-10-12: 매주 C 모드(주간 심층 발굴)가 8그룹을 한꺼번에 깊게 훑으므로 평일 회차의 '선행' 얕은 탐색은 없앴다
// (B 회차가 그룹당 검색 몇 번으로 4그룹씩 훑어 같은 7월 후보만 돌려 막던 문제). 여기 큐는 C 를 놓쳐
// 7일을 넘긴 그룹만 담는 안전망이다.
const DISC_QUOTA = Number(argVal("discQuota") || 4);
const discQueue = staleDisc.slice(0, DISC_QUOTA);

// 주간 심층 발굴(C 모드) — 일요일 A 회차(또는 사용자 요청)가 스크린(screen-discovery.js) 후보와 8그룹 편성을
// 함께 검증하고 D.deepDiscovery = {asOf, …} 를 남긴다. 7일을 넘기면 미완료 — 다음 A 회차가 C 모드를 돈다.
const DEEP = D.deepDiscovery || {};
const deepAge = daysAgo(DEEP.asOf);
const missDeep = deepAge > VERIF_CYCLE_DAYS ? ["마지막 " + (DEEP.asOf || "기록 없음") + " — 다음 A 회차에 C 모드(주간 심층 발굴) 수행"] : [];

// aiTarget — '산출됐는가'가 아니라 '최근에 재시도했는가'를 본다. 입력값 검증 실패로 값이
// 없는 건 정상이지만, 몇 주째 재시도조차 안 하는 건 갱신 누락이다. 그래서 시도한 날을
// aiCheckedAt 에 남기고(산출 성공 시 aiAsOf 도 함께), 전 종목 7일 회전으로 게이트한다.
// ── 반복 실패 백오프 ──
// 값이 없는 채로 연속 실패(aiFailCount ≥ 2)한 종목은 같은 이유로 또 실패할 가능성이 높아,
// 7일마다 검색 4회씩 다시 쓰는 대신 주기를 14일로 늘린다(2026-09-30 B 회차: 24종목 중 19 실패).
// 실패 시 세션이 aiFailCount(+1)·aiFailReason 을, 성공 시 aiFailCount=0 을 기록한다.
const AI_BACKOFF_DAYS = 14;
const aiCycle = (s) => (s.aiTarget == null && (s.aiFailCount || 0) >= 2 ? AI_BACKOFF_DAYS : VERIF_CYCLE_DAYS);
const staleAi = fairQueue(all.filter((s) => daysAgo(s.aiCheckedAt) > aiCycle(s)), (s) => s.aiCheckedAt);
// 선행 채움 — 백오프 종목은 선행 대상에서도 뺀다(백오프의 의미가 사라지므로).
const aiQueue = withLookahead(staleAi, all.filter((s) => aiCycle(s) === VERIF_CYCLE_DAYS),
  (s) => s.aiCheckedAt, Number(argVal("aiQuota") || 20), LOOKAHEAD_DAYS);

// ── backbone 최신화 게이트 ──────────────────────────────────────────────
// techNote 는 'asOf == T(최신 거래일)' 로 판정하는데, T 는 stock-ta.js 가 정한다.
// 세션이 ★★ 1번(backbone 최신화)을 건너뛰고 어제자 T 로 techNote 를 쓰면 그 순간엔
// 100% 로 보이지만, 뒤이어 refresh-quotes Action 이 T 를 올리는 순간 전 종목이 구식이 된다.
// (2026-08-05 실측: A 루틴이 08:43 에 '매일 항목 7/7 100%' 로 끝냈으나 09:30 Action 이
//  T 를 08-04→08-05 로 올리자 techNote 116종목이 통째로 0/116 이 됐다.)
// 그래서 '오늘 backbone 을 실제로 돌렸는가'를 builtAt 로 따로 검사한다.
const missBackbone = [];
const builtDay = (v) => (v && typeof v === "string" ? v.slice(0, 10) : null);
[["stock-ta.js", TA], ["indices.js", IX]].forEach(([name, obj]) => {
  const b = builtDay(obj && obj.builtAt);
  if (!b) missBackbone.push(name + " builtAt 없음(스크립트 재실행 필요)");
  // 오늘 재생성했거나, T 의 양국 장 마감 뒤(T 21:00Z — 평일 21:00 Action 이후)에 재생성했으면 통과.
  // 후자는 주말·휴장일에 금요일 밤 데이터가 그대로 최신인 경우다(그날 다시 돌려도 바뀌는 게 없다).
  else if (b !== today && !(obj.builtAt >= T + "T21:00:00Z")) missBackbone.push(name + " 마지막 생성 " + obj.builtAt + " — 오늘 재실행 필요");
  // '오늘 생성'이어도 오늘 한국장 마감(06:30Z) 전에 만든 것이면 그 뒤 마감분이 빠져 T 가 하루 늦다 — 평일 07:30Z(16:30 KST) 이후엔 그 뒤 생성본만 인정한다
  //   (16:30 전 생성본의 한국 종가는 잠정일 수 있다 — close-gate.js 가 16:30 뒤 첫 슬롯에서 다시 돈다, 2026-11-07).
  // (2026-10-20 실측: A 루틴이 00:08Z 생성본을 '오늘 재실행됨'으로 보고 backbone 을 건너뛰어 T=10-19 로 매 거래일 항목을 통과 처리 →
  //  12:25Z 에 늦게 돈 Action 이 T 를 10-20 으로 올리자 시황·유동성·지수·Top Pick 이 한꺼번에 미갱신이 됐다.)
  else {
    const now = new Date(), wd = now.getUTCDay(), krClose = today + "T07:30:00Z";
    if (wd >= 1 && wd <= 5 && now.toISOString() >= krClose && obj.builtAt < krClose)
      missBackbone.push(name + " 마지막 생성 " + obj.builtAt + " — 오늘 한국장 마감(06:30Z) 전 생성본이라 재실행 필요");
  }
});

// ── 수급(코스피·코스닥 투자자별 순매수 — 2026-10-27 사용자 '수급도 매일 자동으로 업데이트 되어야해') ──
// update-indices.js 가 매 실행 다음 금융에서 받아 쌓는데, 받기에 실패하면 이전 기록을 그대로 쓴다. 그래서 지수 차트
// (data/chart/idx-<key>.json — 같은 실행이 쓰는 마지막 끝난 장)보다 수급 마지막 날이 밀렸는지를 따로 본다.
// 밀렸으면 update-indices.js 를 다시 돌린다(backbone). builtAt 만 보는 backbone 게이트로는 이 실패가 안 보인다.
const FLOW_KEYS = ["kospi", "kosdaq"];
const missFlows = [];
FLOW_KEYS.forEach((k) => {
  const x = IX && (IX.indices || []).find((i) => i.key === k);
  let last = null;
  try { last = JSON.parse(fs.readFileSync(path.join(ROOT, "data/chart/idx-" + k + ".json"), "utf8")).asOf || null; } catch (_e) { /* 차트 없음 — 수급만 본다 */ }
  const f = x && x.flows && x.flows.asOf;
  if (!f) missFlows.push(k + " 수급 없음(update-indices.js 재실행)");
  else if (last && f < last) missFlows.push(k + " 수급 " + f + " — 지수 마지막 거래일 " + last + "보다 늦음(update-indices.js 재실행)");
});

// ── 현재 추세(2026-11-07) — 편성 종목마다 항목이 있고 그 나라 최신 기준일까지 왔는가(밀렸으면 update-trend.js 재실행) ──
const missTrend = [];
let trendTotal = 0;
try {
  global.window = {}; const tp = path.join(ROOT, "data/trend-summary.js"); delete require.cache[require.resolve(tp)]; require(tp);
  const TS = (global.window.TREND_SUMMARY || {}).items || {}, maxBy = {}, tk = {};
  Object.keys(TS).forEach((t) => { const m = TS[t]; if (m && m.asOf && (!maxBy[m.c] || m.asOf > maxBy[m.c])) maxBy[m.c] = m.asOf; });
  ["korea", "us"].forEach((c) => (D[c] || []).forEach((s) => { if (s && s.ticker) tk[s.ticker] = c; }));
  trendTotal = Object.keys(tk).length;
  Object.keys(tk).forEach((t) => {
    const m = TS[t];
    if (!m) missTrend.push(t + " 현재 추세 없음(update-trend.js 재실행)");
    else if (m.asOf && maxBy[m.c] && m.asOf < maxBy[m.c]) missTrend.push(t + " 현재 추세 " + m.asOf + " — " + maxBy[m.c] + "보다 늦음(update-trend.js 재실행)");
  });
} catch (_e) { missTrend.push("data/trend-summary.js 읽기 실패(update-trend.js 재실행)"); }

// ── 매일 결격 점검(2026-10-18 사용자 지시 — '매일 결격 검사, 발생 시 바로 교체', CLAUDE.md §3-7) ──
// check-defects.js 를 다시 돌려 candidate-notes.json 의 최신 판정을 반영한 뒤 판정한다:
// 자동 신호가 뜬 편성 종목을 모두 판정했는가 + 실질 결격마다 최신 거래일(T) 이후 교체를 시도했는가.
const missDefect = [];
try {
  require("child_process").execFileSync(process.execPath, [path.join(__dirname, "check-defects.js")], { stdio: "ignore" });
  global.window = {}; const cp = path.join(ROOT, "data/candidates.js"); delete require.cache[require.resolve(cp)]; require(cp);
  const CS = (global.window.CANDIDATES || {}).summary || {};
  if (CS.review) missDefect.push("점검 필요 " + CS.review + "종목(node scripts/check-defects.js)");
  if (CS.untried) missDefect.push("오늘 교체 시도 안 한 결격 " + CS.untried + "종목");
} catch (e) { missDefect.push("check-defects 실패: " + (e && e.message ? e.message.split("\n")[0] : e)); }

const missMarket = ["marketNote", "marketNoteUS", "marketNoteKR"].filter((f) => !D[f] || !String(D[f]).trim());
// generatedAt 은 daily-maintenance 가 매일 올려 시황 신선도를 가리므로,
// 시황 문구를 실제로 다시 쓴 날(marketNoteAsOf)을 별도로 게이트한다.
if (!(D.marketNoteAsOf >= T)) missMarket.push("marketNoteAsOf " + (D.marketNoteAsOf || "없음") + " < 최신 거래일 " + T);

// ── --remaining: 남은 티커만 출력(배치 재시도 입력용) ──
const REMAIN = {
  techNote: missTech, valueNote: missValue, verified: verifQueue, tier: tierQueue, aiTarget: aiQueue,
};
// deep: 주간 심층 발굴이 필요한가(오늘이 일요일이거나 7일 경과) — 필요하면 exit 1
if (argVal("remaining") === "deep") {
  const sunday = new Date(today + "T00:00:00Z").getUTCDay() === 0;
  const need = missDeep.length > 0 || (sunday && DEEP.asOf !== today);
  console.log(need ? "C 모드 필요 — 마지막 " + (DEEP.asOf || "기록 없음") + (sunday ? " · 오늘 일요일" : " · 7일 경과") : "C 모드 불필요 — 마지막 " + DEEP.asOf);
  process.exit(need ? 1 : 0);
}
// discovery 는 종목이 아니라 그룹 목록이라 따로 처리한다.
if (argVal("remaining") === "discovery") {
  discQueue.forEach((g) => console.log(g.replace("|", " "), discMap[g] || "기록없음",
    staleDisc.includes(g) ? "" : "(선행)"));
  process.exit(discQueue.length ? 1 : 0);
}
const which = argVal("remaining");
if (which) {
  const list = REMAIN[which];
  if (!list) {
    console.error("--remaining 값은 " + Object.keys(REMAIN).join("|") + "|discovery|deep 중 하나여야 합니다.");
    process.exit(2);
  }
  // 선행 채움 종목은 끝에 '(선행)'을 붙인다 — 만료분이 먼저, 선행분이 뒤에 온다.
  const staleSet = new Set(which === "verified" ? staleVerif.concat(exhausted) : which === "aiTarget" ? staleAi :
    which === "tier" ? missTier : list);
  // 같은 티커가 여러 주제에 있으면(예: SK하이닉스 core+watch) update-reco 가 국가+티커로 전부 merge 하므로 한 번만 낸다.
  const seenT = new Set();
  // 단, tier 는 주제별 값이라(같은 티커도 그룹마다 tier 가 다르다) 중복 제거 없이 주제를 함께 낸다.
  list.filter((s) => { if (which === "tier") return true;
    const k = (D.korea.includes(s) ? "korea" : "us") + ":" + s.ticker;
    return seenT.has(k) ? false : seenT.add(k); })
    .forEach((s) => console.log(s.country || (D.korea.includes(s) ? "korea" : "us"), s.ticker, s.name,
    which === "tier" ? s.theme : "", staleSet.has(s) ? "" : "(선행)"));
  process.exit(list.length ? 1 : 0);
}

const N = all.length;

// ── --emit: 앱이 읽을 신선도 상태 파일 생성(refresh-quotes Action 이 매일 호출) ──
// 게이트(exit 1)와 달리 이건 '보고'라 항상 exit 0 으로 끝난다 — 미완료여도 워크플로우를 깨지 않는다.
if (process.argv.includes("--emit")) {
  // 날짜가 있는 것 중 가장 오래된 것 — 날짜 없는 항목(새 편입)이 하나라도 있으면 무한대가 되어 밀림 경고가 통째로 꺼지던 것을 막는다
  const oldest = (arr, pick) => arr.reduce((m, x) => { const d = daysAgo(pick(x)); return Number.isFinite(d) ? Math.max(m, d) : m; }, 0);
  const finite = (v) => (Number.isFinite(v) ? v : null);
  const status = {
    asOf: today,
    T: T,
    total: N,
    cycleDays: VERIF_CYCLE_DAYS,
    daily: [
      { key: "techNote",  label: "기술 대응",   done: N - missTech.length,  total: N },
      { key: "valueNote", label: "밸류 설명",   done: N - missValue.length, total: N },
      { key: "indexNotes", label: "지수 대응",  done: missIdx.length ? 0 : idxKeys.length, total: idxKeys.length },
      { key: "topPicks",  label: "Top Pick",   done: missTop.length ? 0 : 6, total: 6 },
      { key: "liquidity", label: "유동성 판단", done: missLiq.length ? 0 : 1, total: 1 },
      { key: "market",    label: "시황",        done: missMarket.length ? 0 : 1, total: 1 },
      // backbone(오늘 재실행)이 빠지면 CLI 게이트는 빨강인데 패널만 초록인 불일치가 났다(감사).
      { key: "backbone",  label: "지표 재생성",  done: missBackbone.length ? 0 : 2, total: 2 },
      { key: "flows",     label: "수급(코스피·코스닥)", done: FLOW_KEYS.length - missFlows.length, total: FLOW_KEYS.length },
      { key: "trend",     label: "현재 추세",   done: Math.max(0, trendTotal - missTrend.length), total: trendTotal },
      { key: "defects",   label: "결격 점검",   done: missDefect.length ? 0 : 1, total: 1 },
    ],
    rotation: [
      { key: "verified", label: "목표가 재검증", fresh: N - staleVerif.length, total: N,
        oldestDays: (oldest(all, (s) => s.verifiedAt)) },
      { key: "discovery", label: "신규 후보 탐색", fresh: DISC_GROUPS.length - staleDisc.length,
        total: DISC_GROUPS.length, unit: "그룹",
        oldestDays: (oldest(DISC_GROUPS, (g) => discMap[g])) },
      { key: "deepDiscovery", label: "주간 심층 발굴", fresh: missDeep.length ? 0 : 1, total: 1, unit: "회",
        // 일부만 마쳐 asOf 를 남기지 않은 회차 뒤에도 밀림을 센다 — 그룹별 탐색일 중 가장 오래된 날
        oldestDays: Number.isFinite(deepAge) ? deepAge : oldest(DISC_GROUPS, (g) => discMap[g]) },
      { key: "aiTarget", label: "AI 적정가 재시도", fresh: N - staleAi.length, total: N,
        // 주기가 14일인 종목(두 번 연속 실패)은 늘어난 만큼 빼고 센다 — 15일째가 '8일 밀림'이 아니라 주기를 하루 넘긴 것이다
        oldestDays: all.reduce((m, s) => { const d = daysAgo(s.aiCheckedAt) - (aiCycle(s) - VERIF_CYCLE_DAYS); return Number.isFinite(d) ? Math.max(m, d) : m; }, 0) },
      { key: "tier", label: "tier 재평가", fresh: Object.keys(tierGroups).length - staleTierGroups.length,
        total: Object.keys(tierGroups).length, unit: "그룹",
        oldestDays: Object.keys(tierGroups).reduce((m, g) => { const d = tierAge(g); return Number.isFinite(d) ? Math.max(m, d) : m; }, 0) },
    ],
  };
  status.daily.forEach((r) => (r.ok = r.done === r.total));
  status.rotation.forEach((r) => (r.ok = r.fresh === r.total));
  status.ok = status.daily.every((r) => r.ok) && status.rotation.every((r) => r.ok);
  // 밀림(2026-11-04 사용자 '원인을 직접 막게') — 회전 항목이 주기+1일(8일) 넘게 밀리면 앱 상태 줄에 빨간 경고,
  //   Action 이 backlog-alert.js 로 '업데이트 요청 — 밀린 회전' 이슈를 연다(CLAUDE.md §2·§3-5).
  status.overdue = status.rotation.filter((r) => !r.ok && r.oldestDays != null && r.oldestDays > VERIF_CYCLE_DAYS + 1)
    .map((r) => ({ key: r.key, label: r.label, days: r.oldestDays }));
  // 데이터 지문 — 분석·시세·추세 파일 내용이 바뀌면 이 파일도 바뀌어 켜 둔 앱이 '새 분석 도착'을 띄운다(2026-11-07 점검: 저녁 U 회차가
  // recommendations.js 를 80줄 바꿨는데 이 파일이 그대로라 알림이 안 떴다). 내용이 같으면 지문도 같아 빈 커밋이 생기지 않는다.
  try {
    const h = require("crypto").createHash("sha1");
    ["recommendations.js", "quotes.js", "stock-ta.js", "indices.js", "trend-summary.js", "index-notes.js", "liquidity.js", "candidates.js"].forEach((f) => {
      try { h.update(fs.readFileSync(path.join(ROOT, "data", f))); } catch (_e) {}
    });
    status.dataHash = h.digest("hex").slice(0, 12);
  } catch (_e) {}
  const out = path.join(ROOT, "data/coverage-status.js");
  fs.writeFileSync(out, "// 자동 생성 — scripts/coverage.js --emit (refresh-quotes Action, 토큰 0)\n" +
    "// 앱 상단 '데이터 신선도' 패널이 읽는다. 직접 수정하지 말 것.\n" +
    "window.COVERAGE_STATUS = " + JSON.stringify(status, null, 1) + ";\n");
  console.log("data/coverage-status.js 갱신 — 매일 " + status.daily.filter((r) => r.ok).length + "/" +
    status.daily.length + " · 회전 " + status.rotation.filter((r) => r.ok).length + "/" + status.rotation.length);
  process.exit(0);
}

// ── 리포트 ──
const rows = [
  ["techNote  (asOf==" + T + ")", N - missTech.length, N, missTech],
  ["valueNote", N - missValue.length, N, missValue],
  ["목표가 재검증 (전 종목 " + VERIF_CYCLE_DAYS + "일 이내)", N - staleVerif.length, N, missVerif],
  ["tier 재평가 (전 그룹 " + VERIF_CYCLE_DAYS + "일 이내)", tierable.length - missTier.length, tierable.length, missTier],
];

console.log("풀 업데이트 커버리지 — 오늘 " + today + " · 최신 거래일 T " + T + " · 종목 " + N + "\n");
rows.forEach(([name, done, total, miss]) => {
  const ok = done === total;
  console.log((ok ? "  ✅ " : "  ❌ ") + name + ": " + done + "/" + total +
    (ok ? "" : "  ← 남음 " + miss.length + "종목: " + miss.slice(0, 8).map(label).join(", ") +
      (miss.length > 8 ? " 외 " + (miss.length - 8) : "")));
});

[["index-notes", missIdx], ["topPicks", missTop], ["liquidity", missLiq],
 ["backbone 최신화 (오늘 재실행)", missBackbone],
 ["수급 (코스피·코스닥 — 지수 마지막 거래일까지)", missFlows],
 ["현재 추세 (편성 종목 — 그 나라 최신 기준일까지)", missTrend],
 ["결격 점검 (자동 신호 판정 + 결격 교체 시도)", missDefect],
 ["신규 후보 탐색 (전 " + DISC_GROUPS.length + "그룹 " + VERIF_CYCLE_DAYS + "일 이내)", missDisc],
 ["주간 심층 발굴 (C 모드 " + VERIF_CYCLE_DAYS + "일 이내)", missDeep],
 ["aiTarget 재시도 (전 종목 " + VERIF_CYCLE_DAYS + "일 이내)",
   staleAi.length ? [staleAi.length + "종목 경과: " + staleAi.slice(0, 6).map(label).join(", ") +
     (staleAi.length > 6 ? " 외 " + (staleAi.length - 6) : "")] : []],
 ["시황·generatedAt", missMarket]]
  .forEach(([name, miss]) => {
    console.log((miss.length ? "  ❌ " : "  ✅ ") + name + (miss.length ? ": " + miss.join(", ") : ""));
  });

// aiTarget 보유율은 참고 지표다(값이 없는 것 자체는 정상 — 게이트는 위의 '재시도 7일 회전').
const hasAi = all.filter((s) => s.aiTarget != null);
const freshAi = hasAi.filter((s) => s.aiAsOf === today);
console.log("  ℹ️  aiTarget 보유(참고): " + hasAi.length + "/" + N + " · 오늘 산출 " + freshAi.length +
  " · 미보유 " + (N - hasAi.length) +
  " (백오프 " + all.filter((s) => aiCycle(s) !== VERIF_CYCLE_DAYS).length + ")" + (aiQueue.length ? " → 이번 세션 재시도 큐 " + aiQueue.length + "종목" : ""));

// 회전 진척(참고) — 오늘 처리량과 이번 세션이 받아 갈 큐 크기
console.log("  ℹ️  재검증 회전(참고): 오늘 " + verifiedToday.length + "종목 · 7일 초과 " +
  staleVerif.length + "종목" + (verifQueue.length ? " → 이번 세션 큐 " + verifQueue.length +
  "종목(--remaining verified): " + verifQueue.slice(0, 5).map(label).join(", ") +
  (verifQueue.length > 5 ? " 외 " + (verifQueue.length - 5) : "") +
  (verifQueue.some((x) => !staleVerif.includes(x) && !exhausted.includes(x)) ? " — 선행 " +
    verifQueue.filter((x) => !staleVerif.includes(x) && !exhausted.includes(x)).length + "종목 포함" : "")
  : " (전 종목 주기 내)"));

console.log("  ℹ️  tier 회전(참고): " + Object.keys(tierGroups).length + "그룹 중 7일 초과 " + staleTierGroups.length +
  (tierQueueGroups.length ? " → 이번 세션 큐 " + tierQueueGroups.length + "그룹(--remaining tier): " + tierQueueGroups.join(", ")
    : " · 큐 없음(전 그룹 " + LOOKAHEAD_DAYS + "일 미만)") +
  (exhausted.length ? " · 목표가 우선 재검증(소진·컨센서스 없음/낡음) " + exhausted.length + "종목: " + exhausted.slice(0, 5).map(label).join(", ") : ""));

const blockers = missTech.length + missValue.length + missVerif.length + missTier.length +
  missIdx.length + missTop.length + missLiq.length + missDisc.length + missDeep.length + staleAi.length +
  missBackbone.length + missFlows.length + missTrend.length + missMarket.length + missDefect.length;

console.log("");
if (blockers === 0) {
  console.log("✓ 풀 업데이트 완료 — 전 항목 100%");
  process.exit(0);
}
console.log("✗ 미완료 " + blockers + "건 — 남은 종목만 재배치해 100% 까지 반복할 것");
console.log("  (남은 티커 목록: node scripts/coverage.js --remaining techNote|valueNote|verified|tier|aiTarget|discovery|deep)");
process.exit(1);
