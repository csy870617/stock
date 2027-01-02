// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2027-01-02",
 "headline": "두 나라 모두 단기 유동성은 위축 쪽이고, 중기 흐름 점수는 최근 5년의 중간 부근이다.",
 "headlineUS": "신용 경고가 4개 중 2개 켜졌고 1월 추가 인상이 선물 가격에 90% 반영돼 단기 여건은 빡빡하다. 연준 순유동성과 실질 통화량은 들어오는 쪽이라 중기는 신중으로 읽힌다.",
 "headlineKR": "예탁금과 신용융자가 3개월 새 크게 줄어 단기 자금 여력이 약해졌다. 중기는 흐름 점수가 중간 부근이고 미국 순유동성이 늘고 있어 신중으로 읽힌다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용 스프레드가 1.59%p로 3개월 새 12bp 벌어지고 금융여건지수도 0.048 올라 신용 경고 4개 중 2개가 켜졌으며, 과거 이런 때 3개월 안 S&P500 10% 하락 빈도는 28%로 그 밖의 7%보다 높아 단기를 baseline(신중)보다 낮게 본다.",
   "연방기금 선물은 1월 0.25%p 인상을 90% 반영하고 6월 기대 금리도 4.81%로 현재 실효 4.14%보다 높다.",
   "달러인덱스가 107.44로 3개월 새 5.2% 올라 유동성을 조이는 쪽이다.",
   "연준 순유동성은 5.85조 달러로 3개월 새 1.2% 늘고 실질 M2도 2.4% 증가했으며, 흐름 점수 -0.15가 최근 5년 중 하위 52% 위치라 중기는 baseline(부정)보다 높은 신중으로 본다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금이 87.2조원으로 3개월 새 16.6% 줄었고, 과거 예탁금 증감이 하위권일 때 다음 3개월 코스피 초과수익은 평균 -1.9%였다.",
   "신용융자도 25.8조원으로 3개월 새 20.4% 줄어 개인 자금의 위축을 보여 준다.",
   "외국인은 코스피에서 20일간 12조5,801억원, 60일간 41조9,756억원을 순매도했다.",
   "흐름 점수 -0.15가 최근 5년 중 하위 43% 위치이고 미국 연준 순유동성이 1.2% 늘어, 중기는 baseline(부정)보다 높은 신중으로 본다."
  ]
 },
 "nextCheck": "1월 8일 미국 고용, 13일 미국 소비자물가, 14일 한은 금통위와 함께 미국 신용 스프레드 1.59%p·한국 예탁금 87.2조원의 방향을 확인할 차례다.",
 "sources": [
  "https://www.gurufocus.com/news/9277140/market-today-stocks-end-2026-up-6-as-10year-yield-hits-52",
  "https://en.sedaily.com/world/2026/12/31/fed-officials-back-more-rate-hikes-in-2027-some-eye-half",
  "https://www.stocktitan.net/articles/fed-minutes-december-2026-january-rate-decision",
  "https://www.regardsofwallstreet.com/news/fomc-minutes-december-30-2026-what-time-january-hike"
 ],
 "policyNews": {
  "asOf": "2027-01-02",
  "us": {
   "stance": "매파",
   "note": "연준은 12월 8~9일 FOMC에서 만장일치로 0.25%p를 올려 기준금리를 4.00~4.25%로 높였다. 12월 30일 공개된 의사록에서 거의 모든 참석자가 물가 상방 위험을 크게 봤고, 두어 명은 0.5%p 인상의 근거도 있다고 했다.",
   "sources": [
    "https://en.sedaily.com/world/2026/12/31/fed-officials-back-more-rate-hikes-in-2027-some-eye-half",
    "https://www.stocktitan.net/articles/fed-minutes-december-2026-january-rate-decision"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "한국은행은 11월 금통위에서 기준금리를 0.25%p 올려 3.25%로 높였다. 2027년 통화신용정책 운영방향에서는 물가가 상당 기간 목표를 웃돌 것으로 보고 수도권 집값·가계부채·외환 쏠림을 주요 위험으로 들었다.",
   "sources": [
    "https://www.segye.com/newsView/20261126516773",
    "https://www.fnnews.com/news/202612241615126898"
   ]
  }
 }
};
