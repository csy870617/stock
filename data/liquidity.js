// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2027-01-01",
 "headline": "두 나라 모두 단기 유동성은 위축 쪽이고, 중기 흐름 점수는 최근 5년의 중간 부근이다.",
 "headlineUS": "연준 순유동성은 늘고 있지만 신용 경고 4개 중 2개가 켜졌고 달러 강세와 추가 인상 전망이 겹쳐 단기 여건이 나쁘다. 중기 흐름 점수는 최근 5년 중 하위부터 52% 위치로 중간이다.",
 "headlineKR": "투자자예탁금과 신용융자가 3개월 새 크게 줄어 단기 여건이 나쁘다. 중기 흐름 점수는 하위부터 43% 위치로 중간이지만 한국은행의 긴축 기조가 부담이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용 스프레드가 1.59%p로 3개월 새 12bp 벌어지고 금융여건지수도 0.048 올라 신용 경고 2/4가 켜졌으며, 과거 이 구간에서는 3개월 안 S&P500 10% 하락이 28%로 그 밖의 7%보다 잦았다.",
   "연준 순유동성은 5.85조 달러로 3개월 새 1.2% 늘었고 실질 통화량(M2)도 2.4% 증가해 중기 여건을 받친다.",
   "달러인덱스가 3개월 새 5.2% 오르고 10년물 금리가 5.20%까지 높아진 데다, 선물은 1월 27일 0.25%p 인상을 87% 반영한다.",
   "흐름 점수 -0.15는 최근 5년 중 하위부터 52% 위치로, 12개월 시계에서는 한쪽으로 치우치지 않은 중간 수준이다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금이 87.2조원으로 3개월 새 16.6% 줄었고, 과거 예탁금 증감 하위 3분의 1 구간의 다음 3개월 코스피 초과수익은 평균 -1.9%였다.",
   "신용융자도 25.8조원으로 3개월 새 20.4% 줄어 개인 자금이 빠지는 흐름이다.",
   "외국인은 코스피에서 최근 20일 12조 5,801억원, 60일 41조 9,756억원을 순매도했다.",
   "흐름 점수 -0.15는 최근 5년 중 하위부터 43% 위치로 중간이고, 미국 연준 순유동성의 3개월 1.2% 증가가 중기 여건을 일부 받친다."
  ]
 },
 "nextCheck": "1월 8일 미국 고용보고서와 13일 소비자물가, 14일 한국은행 금리 결정, 26~27일 FOMC를 앞두고 미국 신용 스프레드(1.59%p)와 한국 투자자예탁금(87.2조원)의 방향을 확인할 시점이다.",
 "sources": [
  "https://www.cnbc.com/2026/12/30/stock-market-today-live-updates.html",
  "https://invezz.com/news/2026/12/31/dow-jones-closes-447-points-lower-as-wall-street-ends-volatile-2026-on-a-low-note/",
  "https://www.bloomberg.com/news/articles/2026-12-30/fed-minutes-show-all-officials-supported-december-rate-hike",
  "https://pro.thestreet.com/market-commentary/fed-minutes-almost-all-see-more-hikes-but-they-dont-say-when"
 ],
 "policyNews": {
  "asOf": "2027-01-01",
  "us": {
   "stance": "매파",
   "note": "연준은 12월 FOMC에서 만장일치로 0.25%p를 올려 기준금리를 4.00~4.25%로 높였다. 12월 30일 공개된 의사록에서 거의 모든 참석자가 추가 인상이 적절할 것으로 판단했고, 두어 명은 0.5%p 인상에도 일부 장점이 있다고 봤다.",
   "sources": [
    "https://www.bloomberg.com/news/articles/2026-12-30/fed-minutes-show-all-officials-supported-december-rate-hike",
    "https://pro.thestreet.com/market-commentary/fed-minutes-almost-all-see-more-hikes-but-they-dont-say-when",
    "https://www.zerohedge.com/markets/hawkish-fomc-minutes-show-almost-all-fed-officials-see-more-hikes-couple-saw-merit-50bps"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "한국은행 금통위는 12월 23일 의결한 2027년 통화신용정책 운영방향에서 물가가 상당 기간 목표(2%)를 웃돌 것으로 봤고, 2026년판에 있던 '추가 인하 여부 및 시기' 표현을 뺐다. 추가 긴축에 무게가 실렸다는 해석과 인상 전환을 뜻하지는 않는다는 해석이 엇갈린다.",
   "sources": [
    "https://www.fnnews.com/news/202612241615126898",
    "https://news.nate.com/view/20261227n05332",
    "https://m.news.nate.com/view/20261227n05404"
   ]
  }
 }
};
