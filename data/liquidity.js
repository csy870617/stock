// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-10",
 "headline": "미국은 돈의 흐름이 5년 하위 13%까지 빠졌고 한국은 예탁금·신용융자가 함께 줄어, 두 나라 모두 단기 부정·중기 신중 국면이다.",
 "headlineUS": "흐름 점수 -0.68(5년 하위 13%)로 돈이 많이 빠지는 중이고 연준이 추가 인상을 시사했다. 금융여건 신용 경고 1개가 켜져 있어 단기 부정, 12개월 시계는 신중이다.",
 "headlineKR": "투자자예탁금 3개월 -12.2%, 신용융자 -23.6%로 개인 자금이 빠지고 외국인 매도가 이어진다. 한은도 긴축 기조를 유지해 단기 부정·중기 신중이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수 -0.68로 5년 중 하위 13% 위치이며, 과거 하위 3분의 1 구간의 다음 12개월 평균 초과수익은 +9.9%로 세 구간 중 가장 낮았다.",
   "금융여건지수 3개월 +0.116 악화로 신용 경고 1/4가 켜졌고, 시장 심리 10.4 극도의 공포는 과거 3개월 안 10% 추가 하락 비율이 31%였던 구간이다.",
   "연준 순유동성 5.88조 달러(3개월 +0.3%)와 신용 스프레드 1.57%p(3개월 +2bp)는 보통 수준이다.",
   "달러인덱스 3개월 +6.7% 상승과 연방기금 선물의 2027년 6월 기대 4.66%가 긴축 부담을 키운다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금 90.3조원으로 3개월 -12.2% 줄어, 과거 예탁금 감소 하위 3분의 1 구간의 다음 3개월 평균 코스피 초과수익은 -1.9%였다.",
   "신용융자 24.5조원으로 3개월 -23.6% 감소해 개인 레버리지 자금이 빠지는 중이다.",
   "외국인 순매수 누적 -54.7조원, 코스피 60일 외국인 순매도 49조3,688억원으로 매도가 이어진다.",
   "흐름 점수 -0.21(5년 하위 37%)이고 원/달러·회사채 스프레드 0.68%p는 보통이다."
  ]
 },
 "nextCheck": "나스닥 22,513·코스피 5,281 지지 유지 여부, 투자자예탁금 흐름, 2027-01-27 연준 회의(선물 +25bp 74%)를 확인한다.",
 "sources": [
  "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-214633896.html",
  "https://vistapglobal.com/stock-market-today-december-10-2026-dow-falls-1587-points-as-sticky-cpi-a-hawkish-fed-and-ai-funding-worries-rattle-wall-street-aapl-ant-avgo-bmy-cat-cost-eprx-googl-modd-nvda-psky/",
  "https://247wallst.com/economy/2026/12/10/kevin-warshs-fed-defied-white-house-demands-and-hiked-rates-to-4-25-hours-later-november-cpi-showed-rising-groceries-and-3-7-inflation-wiping-out-22-bracket-gains-on-4-70-treasuries/",
  "https://journalarta.com/en/2026/12/10/fed-rate-hike-december-2026-cpi-3-7-percent/"
 ],
 "policyNews": {
  "asOf": "2026-12-10",
  "us": {
   "stance": "매파",
   "note": "FOMC는 12/9 12대 0으로 기준금리를 0.25%p 올려 4.00~4.25%로 정했고 2027년 금리 중간값 전망을 4.6%로 높였다. 워시 의장은 주식시장이 흔들려도 연준 경로는 바뀌지 않는다고 밝혔다.",
   "sources": [
    "https://247wallst.com/economy/2026/12/10/kevin-warshs-fed-defied-white-house-demands-and-hiked-rates-to-4-25-hours-later-november-cpi-showed-rising-groceries-and-3-7-inflation-wiping-out-22-bracket-gains-on-4-70-treasuries/",
    "https://journalarta.com/en/2026/12/10/fed-rate-hike-december-2026-cpi-3-7-percent/",
    "https://tldrdailynews.com/news/business/economy/fed-hikes-rates-to-425percent-despite-white-house-pressure-november-cpi-shows-37percent-inflation-iy8nhrkwk"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "신현송 총재는 12/8 물가 상승률이 2%로 수렴한다고 확신할 때까지 긴축 기조를 유지하겠다고 했다. 권민수 부총재는 12/10 한·미 금리차가 1%p로 벌어진 가운데 미국 긴축의 국내 시장 영향을 경계감을 갖고 점검하겠다고 밝혔다.",
   "sources": [
    "https://www.wowtv.co.kr/NewsCenter/News/Read?articleId=A202612100066",
    "https://m.news.nate.com/view/20261210n03242",
    "https://m.news.nate.com/view/20261208n34017"
   ]
  }
 }
};
