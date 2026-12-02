// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-02",
 "headline": "두 나라 모두 단기 유동성은 부정이다 — 미국은 돈의 흐름이 5년 하위 18%에 금리 인상 기대가 커지고, 한국은 예탁금·신용융자가 3개월 새 크게 줄었다.",
 "headlineUS": "흐름 점수 -0.49로 5년 하위 18%에 있고, 달러·금융여건이 돈을 빼는 쪽이다. 12/9 인상 확률 88%로 긴축 기대가 커지는 국면이다.",
 "headlineKR": "투자자예탁금이 3개월 -12.1%, 신용융자가 -25.8%로 개인 자금이 빠지는 중이다. 한국은행도 11월 금리를 올렸고 추가 인상 기대가 남아 있다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수 -0.49는 최근 5년 하위 18% 위치이고, 과거 하위 3분의 1에서는 다음 12개월 평균 초과수익이 +9.9%로 중간·상위(+13.6%·+14.6%)보다 낮았다.",
   "금융여건지수가 3개월 +0.098 나빠져 신용 경고 1/4이 켜졌고, 달러인덱스는 3개월 +5.1%로 돈을 빼는 쪽이다.",
   "연방기금선물은 12/9 인상 확률 88%, 2027년 4월 기대 금리 4.6%(현재 실효 3.88%)를 반영하고 10년물은 5.05%다.",
   "중기를 baseline(부정)보다 한 단계 높은 신중으로 본 근거는 연준 순유동성 5.83조 달러(3개월 +0.9%)와 신용 스프레드 1.56%p(3개월 +2bp)가 아직 보통 수준이라는 점이다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금 87.7조원(3개월 -12.1%)으로, 과거 예탁금 증가 하위 3분의 1에서는 다음 3개월 코스피 초과수익이 평균 -1.9%였다.",
   "신용융자 24.4조원(3개월 -25.8%)도 빠지는 쪽이고, 외국인은 60일 47조6,480억원 순매도 뒤 최근 5일 5조9,451억원 순매수로 돌아섰다.",
   "중기를 baseline(부정)보다 높은 신중으로 본 근거는 흐름 점수 -0.07(5년 중 50% 위치), 원/달러 3개월 -3.3%(들어옴), 회사채 스프레드 0.68%p(3개월 -2bp)다.",
   "한국은행 기준금리는 3.25%이고 시장은 1년 안 약 1.7회분 인상(기대 3.68%)을 반영한다."
  ]
 },
 "nextCheck": "12/4 미국 11월 고용과 12/9 FOMC 인상 폭, 코스피가 5,096 아래로 내려가는지와 투자자예탁금 추이를 확인한다.",
 "sources": [
  "https://247wallst.com/investing/2026/12/01/traders-now-see-the-fed-hiking-rates-in-december-and-again-in-january/",
  "https://stocknow.ai/en/breaking-news/rf4a589w923x1pcjyfhbeq6z/us-market-wrap-tech-rebound-continues-as-strong-us-data-leads-dollar-and-yields",
  "https://thenationalnews.com/business/economy/2026/11/29/us-fed-enters-quiet-period-as-policymakers-see-inflation-broadening",
  "https://www.gukjenews.com/news/articleView.html?idxno=3770107"
 ],
 "policyNews": {
  "asOf": "2026-12-02",
  "us": {
   "stance": "매파",
   "note": "연준은 12/10까지 블랙아웃 기간이며, 10월 동결 때 위원 2명이 0.25%p 인상을 주장하며 반대했다. 금리선물은 12/9 0.25%p 인상 88.4%, 0.5%p 인상 11.6%를 반영하고 1월 추가 인상까지 가격에 넣고 있다.",
   "sources": [
    "https://thenationalnews.com/business/economy/2026/11/29/us-fed-enters-quiet-period-as-policymakers-see-inflation-broadening",
    "https://kalkine.com/news/general-news/how-the-feds-october-split-vote-set-the-stage-for-an-expected-december-hike",
    "https://www.tradingview.com/news/cnbctv:94ed17062094b:0/",
    "https://247wallst.com/investing/2026/12/01/traders-now-see-the-fed-hiking-rates-in-december-and-again-in-january/"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "한국은행 금통위는 11/26 기준금리를 3.00%에서 3.25%로 올렸다(올해 세 번째, 동결 소수의견 2명). 반도체 수출 호조로 성장률 전망을 내년 4.1%로 올렸고, 6개월 뒤 금리 전망 점 21개 중 15개가 3.50% 이상이다.",
   "sources": [
    "https://www.news1.kr/economy/trend/6366779",
    "https://www.fntimes.com/html/view.php?ud=202611261110132637179ad43907_18",
    "https://www.seoul.co.kr/news/economy/finance/2026/11/26/20261126500036"
   ]
  }
 }
};
