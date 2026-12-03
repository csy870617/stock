// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-03",
 "headline": "미국은 돈의 흐름이 5년 하위 17%에 금리 인상 기대가 겹치고, 한국은 예탁금·신용융자가 3개월 새 크게 줄어 두 나라 모두 단기 유동성은 부정이다.",
 "headlineUS": "흐름 점수 -0.61(5년 하위 17%)에 금융여건이 3개월 새 빠졌고 12월·1월 연속 인상이 가격에 반영돼 단기는 부정이다. 중기는 순유동성·신용 스프레드가 보통이라 신중이다.",
 "headlineKR": "예탁금 3개월 -8.9%, 신용융자 -26.8%로 개인 자금이 빠져 단기는 부정이다. 흐름 점수는 -0.04로 5년 중간이라 중기는 신중이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "돈의 흐름 점수 -0.61로 최근 5년 하위 17% 위치이며, 하위 3분의 1은 과거 다음 12개월 평균 초과수익이 +9.9%로 세 구간 중 가장 낮았다.",
   "금융여건지수가 3개월 새 +0.136 빠져 신용 경고 1/4가 켜졌고, 달러인덱스 3개월 +6.1%도 유동성을 조이는 쪽이다.",
   "금리선물은 12/9 +25bp 90%, 1/27까지 누적 +50bp 84%를 반영해 인상 경로가 짙다.",
   "연준 순유동성 5.83조 달러(3개월 +0.9%)와 신용 스프레드 1.56%p(3개월 -2bp)가 보통이라 중기는 baseline 부정보다 한 단계 높은 신중으로 둔다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금 89.4조원으로 3개월 -8.9%, 하위 3분의 1 구간은 과거 다음 3개월 코스피 초과수익 평균 -1.9%였다.",
   "신용융자 24.1조원으로 3개월 -26.8% 줄어 개인 레버리지 자금이 크게 빠졌다.",
   "외국인 60일 누적 -47.3조원대 순매도 뒤 최근 5일 +6.8조원 순매수로 돌았고, 원/달러 3개월 -2.6%는 자금 유입 쪽이다.",
   "흐름 점수 -0.04(5년 중 53%)와 회사채 스프레드 0.68%p(3개월 -2bp) 보통을 근거로 중기는 baseline 매우 부정보다 높은 신중으로 둔다."
  ]
 },
 "nextCheck": "12/4 미국 11월 고용보고서와 12/9 FOMC 인상 폭, 코스피 5,548 저항 안착 여부를 확인한다.",
 "sources": [
  "https://menafn.com/1112056843/Daily-Gold-Trading-Report-Wednesday-December-2-2026",
  "https://finscans.com/news/2026/12/03/us-dollar-index-hits-21-month-high-above-10500-on-fed-rate",
  "https://www.investing.com/analysis/fed-rate-hike-december-2026-what-it-means-for-stocks-ai-and-bitcoin-into-2027-200692511",
  "https://view.asiae.co.kr/article/2026120316074641276"
 ],
 "policyNews": {
  "asOf": "2026-12-03",
  "us": {
   "stance": "매파",
   "note": "월러 이사는 12월 0.5%p 인상 가능성을, 무살렘 총재는 최대 4차례 추가 인상을, 윌리엄스 총재는 추가 긴축 필요를 언급했다. 위원들은 11/28부터 블랙아웃에 들어갔고 시장은 12/9 0.25%p 인상을 88~94%로 반영한다.",
   "sources": [
    "https://menafn.com/1112056843/Daily-Gold-Trading-Report-Wednesday-December-2-2026",
    "https://www.investing.com/analysis/fed-rate-hike-december-2026-what-it-means-for-stocks-ai-and-bitcoin-into-2027-200692511",
    "https://finscans.com/news/2026/12/03/us-dollar-index-hits-21-month-high-above-10500-on-fed-rate"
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
