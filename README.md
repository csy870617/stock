# 📈 주식 분석 · 종목 추천 페이지

`stock-recommender` · `macro-liquidity-monitor` 스킬(claude.ai)의 분석 결과를 웹페이지로 보여주는 저장소입니다.

- **`index.html`** — 대시보드 (거시 유동성 게이지 + 한국/미국 탭, Tier 1·2·3 필터, 목표가·상승여력·배당·리스크·네이버 차트 링크)
- **`data/recommendations.js`** — 종목 **분석** 데이터 (`stock-recommender` 스킬 결과, thesis·리스크·목표가 등). 시세는 빠짐.
- **`data/quotes.js`** — **시세 스냅샷** (`scripts/update-quotes.js` 가 자동 생성, LLM 토큰 0). 분석과 분리되어 매일 저비용 갱신.
- **`data/indices.js`** — **지수 기술적 분석 스냅샷** (`scripts/update-indices.js` 가 자동 생성, LLM 토큰 0). 나스닥·다우·코스피·코스닥을 **단기(1–3M: 5·20·60일선·RSI14)·장기(6–12M+: 60·120·200일선·골든크로스)** 로 분리 계산. 없으면 지수 섹션 자동 숨김. 원/달러('미국 USD')·달러인덱스·WTI·국제 금도 `macro` 에 같은 방식으로 담고, 기간 등락·52주 위치·변동성·시장과 같이 움직인 종목을 함께 계산한다(홈 '오늘의 시장' 칸 → 상세). 코스피·코스닥은 **투자자별 순매수**(개인·외국인·기관, `scripts/lib-flows.js` — 다음 금융의 한국거래소 집계를 `data/market-flows.json` 에 10년치 쌓음)를 `flows`(최근일·5·20·60일 합·연속 일수)와 지수 차트 행에 함께 써서, 지수 상세 차트 아래 수급 막대와 '수급'(누적 순매수 꺾은선 — 20일·60일·1년·3년 — 과 기간 합 표)으로 보인다.
- **`data/stock-ta.js`** — **개별 종목 기술적 분석 스냅샷** (`scripts/update-stock-ta.js` 가 자동 생성, LLM 토큰 0). 전 종목의 단기·장기 추세·신호·RSI·이동평균·지지/저항을 Yahoo 2년 일봉에서 매일 계산해 종목 카드에 표시. (지수·종목 공통 계산은 `scripts/lib-ta.js`.)
- **`data/liquidity-flow.js`** — **돈의 흐름(유동성)** (`scripts/update-liquidity-flow.js`, LLM 토큰 0). 연준 순유동성·신용 스프레드·금융여건·달러·실질 M2(미국), 투자자예탁금·신용융자·외국인·원/달러·회사채 스프레드(한국)의 흐름 점수·5단계·미국 신용 경고 — 사전 등록 검증(`scripts/research/liquidity/`)을 통과한 신호. 월말 원자료는 `data/liquidity-hist.json`.
- **`data/liquidity-auto.js`** — **시장 여건 게이지(참고 — 검증 미달)** (`scripts/update-liquidity-gauge.js` 가 자동 생성, LLM 토큰 0). 금리·일드커브·VIX·HY신용·달러·원달러·코스피를 가중 합성해 미국·한국 단기/중기 게이지를 매일 산출.
- **`data/liquidity.js`** — 거시 유동성 **판단층** (`macro-liquidity-monitor` 스킬 결과, 온디맨드). 하이브리드: 있으면 이 값을 우선 표시하고 auto baseline 을 병기, 없으면 baseline 이 게이지. 둘 다 없으면 섹션 자동 숨김.

### 💡 토큰 절약 구조 (시세 분리 + 증분 갱신)

시세와 분석을 분리해, 비싼 LLM 리서치는 정말 필요할 때만 돌린다.

| 갱신 대상 | 방법 | 주기 | LLM 토큰 |
|---|---|---|---|
| **시세** (`data/quotes.js`) | `scripts/update-quotes.js` (Yahoo 조회) — 자동화: `.github/workflows/refresh-quotes.yml` | 매일 | **0** |
| **지수 기술적 분석** (`data/indices.js`) | `scripts/update-indices.js` (Yahoo 일봉 → 단기/장기 MA·RSI·추세·지지/저항·신호) — 같은 워크플로우 | 매일 | **0** |
| **종목 기술적 분석** (`data/stock-ta.js`) | `scripts/update-stock-ta.js` (Yahoo 2년 일봉 → 전 종목 단기/장기 TA, 공유 `lib-ta.js`) — 같은 워크플로우 | 매일 | **0** |
| **돈의 흐름** (`data/liquidity-flow.js`) | `scripts/update-liquidity-flow.js` (FRED·금융투자협회·한국은행·야후 → 흐름 점수·지표·신용 경고) — 같은 워크플로우 | 매일 | **0** |
| **시장 여건 게이지** (`data/liquidity-auto.js`) | `scripts/update-liquidity-gauge.js` (Yahoo 금리·커브·VIX·신용·달러·FX → 5단계 합성) — 같은 워크플로우 | 매일 | **0** |
| **분석** (`data/recommendations.js`) | `scripts/update-reco.js` 로 **바뀐 종목만** 패치 | 필요 시 | 변경분만 |
| **유동성 판단층** (`data/liquidity.js`) | `macro-liquidity-monitor` 스킬 — 이벤트·내러티브로 baseline 보정 | 온디맨드 | 요청 시 |

- 페이지 가격 우선순위: **실시간 API(`data/config.js`) > `data/quotes.js` 스냅샷 > `recommendations.js` 종가(폴백)**.
- 예전처럼 매일 90종목을 통째로 재리서치할 필요가 없다.

### 🛡️ 재평가 신뢰도 가드레일

매일 자동 재평가(LLM Routine)는 사람이 지켜보지 않으므로, "그럴듯하지만 틀린" 변경이
조용히 배포되는 것을 **코드 레벨에서 차단**한다. 3중 방어선:

| 방어선 | 무엇을 | 어떻게 |
|---|---|---|
| **1. 패치 가드레일** (`update-reco.js`) | 위험한 변경 자체를 거부 | 일일 최대 10교체(add+remove ≤ 20), 목표가 ±50% 급변 차단·±25% 경고(단일 증권사 최고치 오인 방지), 목표가·논거 변경 시 근거 URL 필수. 위반 시 저장 취소(우회는 `--force` 명시로만) |
| **2. 데이터 검증기** (`validate-reco.js`) | 결과 무결성 보장 | (주제×국가) 9종목·Tier 3×3 구조, 티커/시장 형식, 한국어 강제, upside=계산값 일치, 출처 1~3개. `update-reco.js` 저장 직전 + CI 커밋·배포 전 이중 실행 — 깨진 데이터는 커밋·배포 자체가 불가능 |
| **3. 성과 측정** (`performance-report.js`) | 추천 능력을 사후 검증 | `history.js` 스냅샷 기반 수익률 vs KOSPI/S&P500 벤치마크, 티어별 순위(Tier1>3 확인), 목표가 소진·-15% 하락 종목 자동 스크리닝 → 루틴이 판단 전 실행해 재평가 우선순위를 데이터로 받음 |

재평가 판단 규칙(체크리스트)은 `data/recommendations.js` 파일 상단 주석에 있어,
매일 루틴이 데이터를 읽는 순간 함께 읽힌다: **컨센서스만 사용(단일 증권사 금지)·출처
발행일 확인·2개 이상 교차 확인·확신 없으면 변경 0건.**

```
node scripts/validate-reco.js          # 데이터 검증 (오류 시 exit 1)
node scripts/performance-report.js     # 성과 리포트 (--json 으로 기계용 출력)
```

## 페이지 보는 법

### GitHub Pages 자동 배포 (권장)
`.github/workflows/deploy-pages.yml` 워크플로우가 이 브랜치에 푸시될 때마다
(주간 자동 갱신 포함) 자동으로 GitHub Pages에 배포합니다.
배포되면 `https://<계정>.github.io/stock/` 에서 볼 수 있습니다.

> **최초 1회 설정** — 저장소 **Settings → Pages → Build and deployment → Source**
> 를 **`GitHub Actions`** 로 지정하세요. 그 뒤부터는 푸시할 때마다 자동 배포됩니다.
> (배포 브랜치가 기본 브랜치가 아니어서 `github-pages` 환경의 배포 브랜치 정책에
> 막히면, Settings → Environments → github-pages 에서 이 브랜치를 허용해 주세요.)

### 로컬
`index.html` 을 브라우저로 열면 됩니다 (서버 불필요).

## 스킬 ↔ 페이지 연결 구조

claude.ai 스킬은 웹페이지가 직접 실행할 수 없으므로, **스킬이 만든 분석 결과를
`data/recommendations.js` 에 저장**하고 페이지가 그것을 렌더링하는 구조입니다.

```
[stock-recommender 스킬 실행]  →  data/recommendations.js 갱신  →  git push  →  페이지 자동 반영
```

### 1) 시세 갱신 (매일 · LLM 토큰 0)

시세는 분석과 분리되어 있으므로 LLM 없이 스크립트로 갱신한다.

```
node scripts/update-quotes.js            # Yahoo 조회 → data/quotes.js 갱신
node scripts/update-quotes.js --seed     # (네트워크 없이) recommendations.js 종가로 seed
```

`.github/workflows/refresh-quotes.yml` 이 평일 자동으로 이 스크립트를 돌려 `data/quotes.js`
만 커밋한다. (조회 실패 종목은 기존 시세 → 종가 순으로 폴백해 항상 전체가 채워진다.)

### 2) 분석 갱신 (필요 시 · 바뀐 종목만 = 증분)

thesis·목표가·리스크 등 **분석**이 실제로 바뀔 때만, 전체가 아니라 **변경분만** 패치한다.

Claude Code 세션에서 이렇게 요청하세요:

> stock-recommender 스킬 기준으로 **바뀐 종목만** 골라서, 아래 형식의 패치 JSON 을 만들고
> `node scripts/update-reco.js <패치파일>` 로 적용한 뒤 커밋·푸시해줘.

패치 JSON 형식 (모든 항목 선택):

```json
{
  "generatedAt": "2026-07-11",
  "marketNote": "…",
  "stocks": [
    { "country": "korea", "ticker": "005930", "targetPrice": 460000, "thesis": "…" }
  ],
  "add":    [ { "country": "us", "theme": "growth", "tier": 2, "name": "…", "ticker": "…" } ],
  "remove": [ { "country": "korea", "ticker": "000810" } ]
}
```

- `stocks` 는 (국가+티커[+주제])로 찾아 **넣은 필드만** merge 한다. 시세는 넣지 않는다(quotes.js 담당).
- 전체 파일을 통째로 다시 쓰지 않으므로 LLM 출력 토큰이 크게 줄어든다.
- 미리보기: `node scripts/update-reco.js <패치> --out /tmp/preview.js` (원본을 건드리지 않음).

> 전체를 새로 만들어야 하는 큰 개편이 아니라면, 매번 `recommendations.js` 를 통째로
> 재생성하도록 요청하지 마세요 — 그게 토큰을 가장 많이 씁니다.

## 데이터 형식

`data/recommendations.js` 는 `window.STOCK_DATA` 전역 객체 하나를 정의합니다.
구조는 **정식 주제(theme) 4개 × 국가 2개 × 각 9종목 = 72종목**이며, 각 (주제×국가) 9종목은
**기업·주식의 질(우수성)**에 따라 Tier 1(최우수)·2(우수)·3(양호)으로 3종목씩 나뉩니다(재무 건전성·수익성·해자·성장·주주환원·밸류·논거 종합, 과거 성과 아님).
그 밖에 **주목**(`spotlight` — 차트가 신고가·턴어라운드 모양인 훌륭한 기업, 티어 없이 나라·모양별 5종목까지, `watchTag` 가 모양 — 2026-10-30~)과
사용자가 직접 담는 **관심**(`watch`)·**보유**(`hold`) 목록이 같은 배열에 들어 있습니다(셋 다 9종목·티어 구조 면제).

```js
window.STOCK_DATA = {
  generatedAt: "2026-07-03",        // 분석 기준일
  marketNote: "...",                // 시장 코멘트 한 줄
  disclaimer: "...",                // 투자 유의 문구
  themes: [                         // 4개 주제 정의
    { key: "core",     label: "핵심·안정",   emoji: "🛡️", desc: "..." },
    { key: "growth",   label: "성장·균형",   emoji: "🚀", desc: "..." },
    { key: "value",    label: "저평가·기회", emoji: "💎", desc: "..." },
    { key: "dividend", label: "고배당·하방", emoji: "💰", desc: "..." }
  ],
  korea: [ /* 종목 카드 36개 (주제별 9개) */ ],
  us:    [ /* 종목 카드 36개 (주제별 9개) */ ]
};
```

종목 카드 필드:

| 필드 | 설명 |
|---|---|
| `theme` | 주제 키 (정식 `core` / `growth` / `value` / `dividend`, 그 밖 `spotlight` 주목 / `watch` 관심 / `hold` 보유) |
| `tier` | 정식 주제 안 **기업 질(우수성)** 등급 — 1 최우수 / 2 우수 / 3 양호 (각 주제당 3종목씩, 성과 아닌 품질 기준). 주목·관심·보유엔 없다 |
| `watchTag` | 주목 종목의 차트 모양 — `신고가` / `턴어라운드` |
| `tierAsOf` | 그 종목의 티어를 품질 평가한 기준일 — 티어를 항상 최신 데이터로 유지하기 위한 신선도 추적(14일 경과 시 validate 경고, 오래된 그룹부터 회전 재평가·실적 발표 시 즉시 재평가) |
| `name` / `ticker` / `market` | 종목명 / 코드 / 거래소 |
| `price` / `priceDate` | 현재가와 기준일 (한국: 원, 미국: USD) |
| `targetPrice` / `upside` | 컨센서스 목표가 / 상승여력 % |
| `dividendYield` | 배당수익률 % |
| `earnings` | 최근 실적 한 줄 요약 |
| `thesis` | 투자 논거 (중장기 안정·재무 건전성·주주친화·성장·저평가 관점) |
| `risks` | 리스크 배열 |
| `chartUrl` | 네이버 차트 링크 |
| `sources` | 근거 출처 URL (최대 3개) |

> 주제와 국가 모두에 잘 맞는 대형주(예: 삼성바이오로직스, TSMC 등)는 두 주제에 함께 등장할 수 있으며,
> 이때 가격·목표가 등 수치는 동일하게 맞추고 주제별 논거만 다르게 서술합니다.

`data/liquidity.js` 는 `window.LIQUIDITY_DATA` 를 정의합니다:

```js
window.LIQUIDITY_DATA = {
  asOf: "2026-07-03",
  headline: "미국·한국 종합 한 줄 결론",
  us:    { shortTerm: "우호", midTerm: "신중", drivers: ["근거…"] },
  korea: { shortTerm: "신중", midTerm: "신중", drivers: ["근거…"] },
  nextCheck: "다음 체크 이벤트",
  sources: ["url…"]
};
```

게이지 단계는 `"매우 우호" / "우호" / "신중" / "부정" / "매우 부정"` 다섯 중 하나입니다.

## 자동 갱신

이 저장소에는 Claude Code Remote **루틴**이 걸려 있습니다 (운영 규칙 전문은 `CLAUDE.md`).

- **A 풀 업데이트** — 매일 09:07 UTC(한국시간 오후 6시, 한국 마감 반영): 전 종목 기술 대응·시황·유동성·지수·Top Pick 과 회전 항목. 주말·휴장일엔 새 종가가 없어 회전 항목만 처리합니다.
- **U 미국 마감 회차** — 매일 22:13 UTC(한국시간 오전 7시, 미국 마감 반영): 미국 종가 backbone·결격 판정과 교체·회전 항목(재검증·AI 적정가·신규 후보 탐색·tier). 수동으로 회전만 돌리려면 `재검증 돌려줘`(B).
- 시세·기술지표·유동성 baseline 은 `refresh-quotes` Action 이 한국·미국 장 마감 직후(마감 뒤 여러 예약 슬롯 + `close-gate.js` 가 새 마감일 때만 실행) 토큰 없이 갱신합니다.
- 종목 상세 **현재 추세**(`data/trend/<ticker>.json`, `scripts/update-trend.js` + `lib-trend.js`, 토큰 0)도 같은 Action 이 매일 다시 계산합니다 — 지금 상승·하락 중 어느 추세인지와 그 시작점(마지막 전환점: 그 종목 변동성 기준의 의미 있는 되돌림 — 고정 기간이 아님. 2016-11-07 부터 받은 일봉을 앞으로만 굴려 정해서 이미 확정된 시작점·확인일은 다시 바뀌지 않습니다 — 2026-11-07 전엔 매일 최근 약 3년을 다시 그려 지난 날짜가 바뀌었습니다, `scripts/research/trend-repaint/`. 2026-10-25 비교로 '3개월 정체 = 보합' 규칙은 뺐다, `scripts/research/trend-method/` — 대신 추세 방향으로 3개월 넘게 새 고점(저점)이 없으면 'N개월째 새 고점 없음'을 사실로 보입니다). 추세추종에 쓸 수 있게 규칙의 **확인일**(판정이 실제로 바뀐 날 — 시작점에서 그날 기준 폭을 넘긴 날, 그날까지 움직인 폭·그 뒤 수익)과 **전환 기준가**(다음 거래일 종가가 그 아래·위로 마감하면 판정이 바뀌는 가격 — 기준 폭은 매일 다시 잽니다)를 보이고, 목록 단·중·장 옆 **'추' 칸**에 종목마다 현재 추세를 표시하고, 홈 **'최근 추세 전환'**에 최근 10거래일 안에 판정이 바뀐 종목을 최신순으로 모읍니다(숨긴 종목·상장 500거래일 미만 종목 제외)(`data/trend-summary.js`). 홈 **'쿼드 크라운'**은 기술 신호 단·중·장이 모두 상승세(강한 상승세 포함)이고 현재 추세도 상승인 편성·관심·보유 종목 — 목록 네 칸이 모두 빨강인 종목 — 을 편성 → 관심 → 보유 순으로 모읍니다(순위·예측이 아닌 상태 요약). 이 판정대로 사고판 검증(2019~2026, 956종목 — 여러 종목에 나눠 적용하면 최대 낙폭 −40%→−15%, 수익은 줄어듦)은 `scripts/research/trend-follow/README.md`, 현금 없이 상승 추세 종목만 골라 계속 투자한 검증(그때 시총 상위 한국 300·미국 500 — 그냥 보유보다 연 1.7~1.8%p 낮음, 그냥 보유를 확실히 이긴 추세 종목 고르기 없음)은 `scripts/research/trend-select/README.md` 에 있습니다. 판정에는 그 추세 구간의 시장 몫(β×지수)과 종목 고유 몫, 추세 안의 단계, 핵심 날짜(시장보다 유난히 크게 움직인 날)와 그때의 공시·실적 발표·투자자별 매매, 직전 추세를 붙입니다.
- **T 추세 설명 회차** — 매일 04:37 UTC(한국시간 오후 1시 37분): 루틴 세션이 '현재 추세'의 구간·핵심 날짜가 왜 그렇게 움직였는지 기사로 확인해 출처와 함께 붙입니다(`scripts/trend-notes.js` + `docs/TREND-AGENT.md`, API 비용 없음 — 회차당 최대 40종목, 설명이 없거나 추세·핵심 날짜가 바뀐 종목, 21일 지난 종목 순). 앱에는 분석 요약을 한 줄씩(원인·시장 대비·지금 위치·주요 날짜 최대 3개·수급·실적·직전 추세) 보입니다 — 펼쳐 보는 상세 목록은 두지 않습니다.

푸시되면 배포 워크플로우가 이어서 실행돼 사이트까지 자동 갱신됩니다. cron 은 UTC 고정이라 서머타임 전환 때 옮기지 않습니다(한국시간은 연중 동일, LA 시각만 1시간 바뀜).

## 성과 추적 (추천 능력 검증)

페이지의 **📊 성과** 뷰는 "추천이 실제로 좋았는지"를 데이터로 검증합니다.

- **`data/history.js`** — 매일 자동 갱신 때마다 `scripts/snapshot.js` 가 전 종목의 (2026-10-25 부터 기록을 지우지 않고 한 줄 = 한 기록일로 쓴다 — 그 전엔 앱 로딩 때문에 90일만 남겨 성과 기록이 잘렸다. 앱은 시작할 때 작은 색인 `data/history-index.js` 만 받고 이 파일은 '과거 보기'를 열 때 받는다)
- **`data/pick-scores.js`** — **오늘의 Top Pick 순위** (`scripts/pick-score.js --emit`, 매일 자동, LLM 토큰 0 — 2026-10-27~). 정식 추천 종목을 건강 관문(강한 하락세·추세 붕괴·수급 과열·실질 결격·적자·희석·자산 급증·이익 변동 제외)으로 거른 뒤 상승 가능성 점수(미국: 주식 수 감소·주주환원·ROIC 백분위 평균, 한국: 주식 수 감소·배당수익률 — 2026-10-27 3차 연구)로 줄 세운다(`scripts/lib-picks.js`, 검증 `scripts/research/top-pick/`). 결산 뒤 합병·증자로 주식 수가 크게 바뀐 한국 종목은 `fundamentals.js` `sh` 로 거른다. 나라별 1~3위가 Top Pick 이고(미국은 업종마다 한 종목 — 업종은 `fundamentals.js` `sec`, 분류표 `scripts/lib-sectors.js`, 2026-10-27 4차 연구) AI·세션은 이유만 쓴다. 한국은 증권사 목표가 평균이 3개월 새 10% 넘게 내린 종목도 뺀다(2026-10-28 6차 연구).
- **`data/earn-risk.js`** — **실적 발표 전 변동 위험** (`scripts/update-earn-risk.js`, 매일 자동, LLM 토큰 0 — 2026-10-30~). 편성 종목의 다음 실적 발표 전 '실적 주의' — 미국은 위험 신호 4개(목표가 하향·직전 실적 충격·주가 약세·목표가 내림 우세) 중 3개 이상이면 발표가 얼마나 남았든 표시(발표 때 크게 움직일 가능성, 방향 아님 — 발표 3개월 전에 잰 신호도 2배), 한국은 발표 20거래일 안에 최근 30일 증권사 프리뷰의 부정적인 말이 긍정적인 말보다 많으면 표시(기대에 못 미칠 가능성 — 반응 평균 −1.5%p, 큰 상승이 절반; 2026-10-31 사용자 선택). 날짜를 모르면 지난해 발표일로 '추정', 잠정실적 공시를 하지 않는 한국 회사는 정기보고서 제출 기한('보고서 기한')으로(검증 `scripts/research/earn-shock/`).
- **`data/revisions.js`** — 한국 편성 종목의 **증권사 목표가 평균과 3개월 변화** (`scripts/update-revisions.js`, 매일 자동, LLM 토큰 0 — 2026-10-28~). 네이버 리서치 리포트에서 지난 180일 안 증권사마다 최신 목표가를 평균하고(2곳 이상), 새 리포트만 받아 `data/analyst-kr.json`(400일)에 쌓는다. Top Pick 한국 관문 '목표가 급락'에 쓴다(앱은 읽지 않는다).
- **`data/perf.json`** — **성과 탭 사전 계산** (`scripts/perf-track.js`, 매일 자동, LLM 토큰 0). 스냅샷으로 잰 보유 기준 성적(편출 종목 포함 — 빠진 날 하루는 야후 종가)을 정식 전체·주제·티어·Top Pick(그날 고른 3종목 — 홈 Top Pick 아래 '지난 성적')·관심·보유별로 쓰고, 누적 곡선·종목별·교체 성과·3개월 검증(그림자 대비)과 '우연 범위' 판정(일간 초과수익 t)을 함께 담는다. 계산은 `scripts/lib-perf.js`(performance-report.js 와 공유). 한국 정식 전체는 2026-10-26 구간부터 삼성전자·SK하이닉스 각 15%·나머지 70% 동일비중(`weights` — 코스피 절반이 두 종목이라 시장 민감도를 맞추려는 것, CLAUDE.md §6).
  가격·목표가·티어와 **KOSPI·S&P 500 종가**를 스냅샷으로 축적합니다 (추가만, 수정·삭제 없음).
- 성과 뷰가 보여주는 것:
  - 종목별 **첫 추천일 대비 수익률** (기록 시작: 2026-07-03)
  - **승률** (수익 종목 비율)
  - **시장 대비 초과수익** — 같은 기간 KOSPI/S&P 500 수익률을 뺀 값
  - **Tier 1 vs 2 vs 3 평균 수익률** — 품질 등급(티어 배정)이 성과로도 뒷받침되는지 **참고 점검**(성과로 tier 를 바꾸지는 않음)
- 수동 스냅샷: `node scripts/snapshot.js --kospi <종가> --sp500 <종가>`

## 실시간 시세 백엔드 (선택 — Cloudflare Worker)

페이지를 열 때 **현재가를 실시간으로** 보여주는 기능입니다. 브라우저에서 Yahoo 를 직접 부르면
CORS 로 막히므로, **본인 전용 Cloudflare Worker**(무료)를 프록시로 두어 안정적으로 받아옵니다.

구조: `페이지 → 내 Worker → Yahoo Finance` (Worker가 CORS 헤더를 붙여 돌려줌)

### 배포 (한 번만)

1. **Worker 만들기** — [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** →
   **Create application** → **Create Worker** → 이름 예: `stock-quotes` → **Deploy**.
2. **코드 넣기** — 방금 만든 Worker의 **Edit code** 에서 기본 코드를 지우고
   `worker/quotes-worker.js` 내용을 **전부 붙여넣기** → **Deploy**.
   - (또는 CLI: `npm i -g wrangler` 후 `wrangler deploy worker/quotes-worker.js --name stock-quotes`)
3. **주소 확인** — 배포되면 `https://stock-quotes.<계정>.workers.dev` 같은 주소가 나옵니다.
   브라우저로 `…workers.dev/?symbols=005930.KS,AAPL` 를 열어 JSON 이 나오면 정상.
4. **페이지에 연결** — `data/config.js` 의 `quotesApi` 에 그 주소를 넣고 커밋·푸시:
   ```js
   window.APP_CONFIG = { quotesApi: "https://stock-quotes.<계정>.workers.dev" };
   ```
5. 배포 후 페이지를 새로고침하면 카드·표의 현재가 옆에 **🟢 실시간** 이 뜹니다.

### 동작·비용

- **배치 조회**: 보이는 종목(≈9개)을 한 번의 요청으로 가져오고, 60초 엣지 캐시로 야후 부하를 줄입니다.
- **무료 티어**: Cloudflare Worker 무료 한도는 하루 10만 요청 — 개인 사용엔 넉넉합니다.
- **폴백**: `quotesApi` 가 비어 있거나 조회가 실패하면 조용히 **매일 갱신된 종가(스냅샷)** 를 표시합니다.
- 티커 매핑은 페이지가 자동 처리합니다(한국 `코드.KS`, 미국 심볼 그대로, `BRK.B`→`BRK-B`).

### 기술분석용 과거 시계열 (같은 백엔드가 함께 제공)

카드·표의 **기술분석(매수/매도 신호)** 은 RSI14·이동평균(MA20/MA200)·골든/데드 크로스를 쓰는데,
이는 **신뢰할 만한 기간의 일봉 종가**가 있어야 정확합니다. 특히 **200일선(장기 국면 필터)** 과
**정통 골든/데드 크로스(50일선↔200일선)** 는 200일 이상이 필요합니다. 누적 스냅샷(`history.js`)만으로는
기간이 짧아, 같은 시세 백엔드에 **과거 시계열 모드**를 두어 **2년치 일봉**을 받아옵니다.

- **엔드포인트**: `GET …/?symbols=005930.KS,AAPL&history=1&range=2y`
  → 응답 `{"AAPL":{"closes":[…오래된→최신…],"dates":[…]}}` (서버가 Yahoo 를 서버-사이드로 조회해 CORS 로 반환)
  → `range` 허용값: `1mo·3mo·6mo·1y·2y` (기본·앱 사용값은 `2y`)
- **앱 동작**: 페이지가 보이는 종목의 2년 종가를 받아 기술분석에 사용합니다. 200일선 국면 필터와
  정통 50/200 골든크로스가 활성화되고, 카드 지표 끝에 **`480일 실측`**(실측 시계열) 또는
  **`14일 누적`**(폴백)으로 데이터 출처·길이를 표시합니다. 데이터가 짧으면 같은 비율로 축소해
  동작하고(예: 22일→5/20 크로스), 60거래일 미만이면 200일선 국면 판단은 생략합니다.
- **폴백**: 백엔드가 `history` 를 지원하지 않거나(구버전) 실패하면 조용히 **누적 스냅샷**으로 계산합니다.
  → 이 기능을 켜려면 위 배포 단계로 **최신 `worker/quotes-worker.js`(또는 `worker/valtown-quotes.ts`)를 재배포**하면 됩니다. 앱 코드 변경은 필요 없습니다.
- **캐시**: 과거 시계열은 하루 단위로만 바뀌므로 엣지에서 30분 캐시합니다.

## AI 연결 (선택 — Claude API)

두 곳에서 따로 연결합니다. 둘 다 없어도 앱은 지금처럼 동작합니다.

### 1) 매일 자동 분석 — GitHub Action (서버 키)

키를 등록하면 `refresh-quotes` Action 이 평일 아침·저녁 시세 갱신 직후 Claude 로:

- **시황·거시 유동성·연준/한은 판단·지수 대응·오늘의 Top Pick 이유** 를 같은 날 데이터로 씁니다(`scripts/ai-daily.js`, Opus 5.6 + 웹 검색 최대 6회 — Top Pick 종목은 `pick-score.js` 순위 1~3위 그대로). 루틴 세션이 같은 날 쓴 문장은 덮지 않습니다 — 다만 그 뒤 미국 장이 끝나 새 종가가 나왔는데 아무도 고치지 않았으면, 저녁 실행이 시황·유동성·지수 대응을 새 종가로 다시 씁니다(Top Pick 은 세션 것 유지).
- **결격 '점검 필요' 종목**을 웹 검색으로 실질·형식·없음 판정합니다(`scripts/ai-defects.js`, Sonnet 5.6). 종목 교체는 하지 않습니다.
- 종목마다 **최근 뉴스 한 줄**을 붙입니다(`scripts/ai-news.js`, 무료 헤드라인 + Haiku 5.5).

등록: GitHub 저장소 → **Settings → Secrets and variables → Actions → New repository secret** → 이름 `ANTHROPIC_API_KEY`, 값은 [console.anthropic.com](https://console.anthropic.com/settings/keys) 에서 만든 키.
결과·사용량·오류는 `data/ai-status.js` 에 남고 앱 헤더 ✦ **AI 연결** 창의 '매일 자동 분석' 칸에 보입니다.
의존성은 `@anthropic-ai/sdk` 하나(`package.json`, 버전 고정)이고 AI 스텝에서만 `npm ci` 합니다.

### 2) 앱 안 질문 — 이 기기 키 (BYOK)

앱 헤더 ✦ **AI 연결**에 키를 넣으면 종목·지수 상세의 **AI에게 묻기**와 홈 '오늘의 시장'의 **AI 질문**에서
그 화면의 데이터(카드·실적·신호·뉴스·유동성)를 맥락으로 바로 물어볼 수 있습니다.

- 키는 **그 브라우저에만** 저장되고(끄면 탭을 닫을 때 지움) `api.anthropic.com` 으로만 전송됩니다. 서버 키와 별개입니다.
- 모델(Fable 5.2·Opus 5.6·Sonnet 5.6·Haiku 5.5)과 웹 검색 사용 여부를 고를 수 있고, 답변마다 토큰·추정 비용이 표시됩니다.
- Console 의 **Limits** 에서 월 지출 한도를 걸어 두길 권합니다. 같은 기기를 쓰는 사람은 그 키로 질문할 수 있습니다.

## 데이터 정확성

데이터의 정확성이 최우선입니다. 자동 갱신 작업에는 다음 정확성 규칙이 포함돼 있습니다.

- 종목별로 **가장 최근 날짜의 종가**를 취하고 카드에 **기준일(priceDate)** 을 정직하게 표기 (오늘 날짜로 억지로 맞추지 않음)
- 각 가격을 **최소 2개 독립 출처로 교차확인**, 5% 이상 차이 나면 재검색해 판별
- 기억/직전 값 대비 배수로 어긋나면 **액면분할 여부 확인**
- 확인 못 한 값은 추측하지 않고 기존 값·기준일 유지 (커밋 메시지에 명시)

### 출처 신뢰도 정책 (WebSearch 결과의 품질을 코드로 강제)

검색 기반 재평가의 약점(부정확한 웹 문서 인용)을 **프롬프트 지침이 아니라 코드
가드레일**로 막습니다. 도메인 등급은 `scripts/validate-reco.js` 상단에 정의되어 있습니다.

| 등급 | 도메인 | 강제 방식 |
|---|---|---|
| **신뢰(TRUSTED)** | 컨센서스 집계(FnGuide·WiseReport·TipRanks·MarketBeat·Investing 등), 공시(DART·KRX·SEC), 주요 경제언론(한경·매경·연합·로이터·블룸버그 등), 증권사 리서치 | 분석 변경(`targetPrice`/`thesis`/`earnings`)·신규 편입엔 **신뢰 출처 ≥2개 필수**(교차확인의 양쪽 모두 신뢰 출처) — 미달이면 `update-reco.js` 가 저장 거부 |
| **미상** | 목록 밖 도메인 | 보조 출처로 허용. 단 신뢰 출처 0개인 종목은 검증기가 경고 → **재평가 우선 대상**으로 표시 |
| **차단(BLOCKED)** | 커뮤니티·개인 블로그·SNS·유튜브·위키(thinkpool, blog.naver, tistory, dcinside, fmkorea, youtube, reddit, namu.wiki 등) | 새 패치에서 **`--force` 로도 불가** — 즉시 거부. 기존 데이터에 남은 것은 경고로 표시해 교체 유도 |

추가 규칙(체크리스트로 매 실행 시 루틴에 주입 — `data/recommendations.js` 상단):
수치는 스니펫에 실제로 적힌 것만 사용(기억·추론 금지), 두 출처가 5% 이상 다르면 세 번째
출처로 판별해 다수/중앙값 채택, 신뢰 출처 우선 확보엔 `site:comp.fnguide.com 종목명` 식
도메인 한정 검색 활용.

### 실행 환경의 제약 — 자동 재평가는 **검색(WebSearch) 기반**

이 실행 환경(샌드박스)의 **네트워크 정책**상 Yahoo·금융 사이트/API 는 물론 대부분의 외부
뉴스 사이트로의 **직접 접근(WebFetch·직접 API 호출)이 403 으로 차단**됩니다(`Full` 로 열어도
막힘). 과거 Yahoo API 직접 호출 방식(`update_prices.js`)을 넣었다가 바로 이 차단 때문에
롤백한 이력이 있습니다. 따라서 **자동 재평가 Routine 은 오직 `WebSearch` 로만** 외부
정보(목표가 컨센서스·실적·뉴스·유동성)를 확보합니다 — WebSearch 는 Anthropic 을 경유하므로
차단 대상이 아니고, 스니펫에 컨센서스·수치·출처가 함께 담겨 옵니다.

- **403 을 만나도 멈추지 않는다:** 외부 URL 을 WebFetch 하려다 403 이 나면 실패로 간주해
  중단하지 말고, 그 정보를 `WebSearch` 로 대체해 끝까지 진행합니다.
- **시세(현재가)는 이미 정확합니다.** `refresh-quotes` GitHub Action 이 Yahoo 에서 직접
  받아 `data/quotes.js` 로 매일 기록합니다 — GitHub 러너는 이 정책의 적용 대상이 아니라
  차단되지 않습니다. (그래서 시세만은 검색이 아닌 실제 API 값입니다.)
- 이 403 은 **GitHub 권한과 무관**합니다 — push·clone·Actions 는 별도 전용 프록시로
  나가므로 정책과 상관없이 항상 동작합니다.

## 투자 유의

본 페이지의 내용은 정보 제공 목적이며 투자 권유가 아닙니다.
모든 투자 판단과 책임은 투자자 본인에게 있습니다.

