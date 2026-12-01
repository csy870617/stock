// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-01",
 "headline": "두 나라 모두 단기 유동성은 부정이다. 미국은 돈의 흐름이 5년 하위 20%로 빠지는 중이고 12/9 금리 인상이 거의 확실시되며, 한국은 외국인이 돌아왔지만 예탁금·신용융자가 3개월 새 크게 줄었다.",
 "headlineUS": "미국은 흐름 점수 -0.45(5년 하위 20%)로 돈이 빠지는 중이고, 연방기금선물은 12/9 0.25%p 인상을 94% 반영한다. 신용 스프레드는 보통 수준이라 중기는 신중으로 본다.",
 "headlineKR": "한국은 외국인이 3일 연속 순매수했고 흐름 점수는 5년 중 43%로 보통이다. 다만 예탁금 86.2조원·신용융자 24.6조원이 3개월 새 크게 줄어 단기는 부정이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수 -0.45로 5년 하위 20%이며, 금융여건지수 3개월 변화가 나쁜 쪽에 들었고 달러인덱스는 3개월 +4.5%로 돈이 빠지는 쪽이다.",
   "신용 경고는 4개 중 1개(금융여건 3개월 변화)만 켜졌고, 신용 스프레드는 1.56%p로 보통이다.",
   "연준 순유동성은 5.83조 달러로 보통이다. 흐름 점수 하위 3분의 1 구간의 과거 다음 12개월 평균은 +9.9%여서, 중기는 baseline(부정)보다 한 단계 높은 신중으로 둔다.",
   "연방기금선물은 12/9 0.25%p 인상 94%, 1월 회의까지 누적 약 0.43%p 인상을 반영하고, 미 10년물은 12/1 아시아 시간 4.96%대다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금 86.2조원(3개월 -13.7%)과 신용융자 24.6조원(3개월 -25.3%)이 모두 빠지는 중이다. 과거 이 구간의 다음 3개월 코스피 초과수익은 낮은 편이었다.",
   "외국인은 12/1 +9,573억원으로 3일 연속 순매수했고 5일 합은 +3조1,715억원이지만, 20일 -8조8,534억원·60일 -48조5,609억원으로 누적 순매도가 크다.",
   "흐름 점수는 -0.11(5년 하위 43%)로 보통이다. 이 구간의 과거 다음 12개월 평균이 +5.0%여서, 중기는 baseline(부정)보다 높은 신중으로 둔다.",
   "원/달러는 3개월 -3.0%로 돈이 들어오는 쪽이고, 회사채 스프레드는 0.68%p로 보통이다."
  ]
 },
 "nextCheck": "12/4 미국 11월 고용, 12/9 FOMC 인상 폭(월러 이사는 0.5%p 언급), 12/3 젠슨 황 상원 청문회, 코스피 5,104 지지와 예탁금·신용융자 반등 여부를 확인한다.",
 "sources": [
  "https://www.cnbc.com/2026/11/29/stock-market-today-live-updates.html",
  "https://investing.com/news/economy-news/asia-stocks-pause-dollar-supported-as-ai-fed-risks-in-focus-5057278",
  "https://www.news1.kr/finance/market-exr/6371415",
  "https://www.newspim.com/news/view/20261201000999"
 ],
 "policyNews": {
  "asOf": "2026-12-01",
  "us": {
   "stance": "매파",
   "note": "연방기금선물은 12/9 FOMC 0.25%p 인상 확률 94%(CME FedWatch 약 96%)를 반영한다. 월러 이사는 11/18 12월 0.5%p 인상이 필요할 수 있다고 했고, 로건 댈러스 연은 총재는 최소 두 번 더 인상을 언급했다.",
   "sources": [
    "https://www.cnbc.com/2026/11/18/federal-reserve-governor-christopher-waller.html",
    "https://investing.com/news/economy-news/asia-stocks-pause-dollar-supported-as-ai-fed-risks-in-focus-5057278"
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
