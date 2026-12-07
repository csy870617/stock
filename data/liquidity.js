// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-07",
 "headline": "미국은 돈의 흐름이 5년 하위 17%이고 12/9 FOMC 인상이 거의 확실하게 가격에 반영돼 있으며, 한국은 예탁금·신용융자가 3개월 새 크게 줄어 두 나라 모두 단기 유동성은 부정, 중기는 신중이다.",
 "headlineUS": "흐름 점수 -0.6으로 많이 빠지는 국면이고 금융여건 악화로 신용 경고 1개가 켜졌다. 신용 스프레드·순유동성은 보통이라 중기는 신중으로 본다.",
 "headlineKR": "예탁금 -7.5%, 신용융자 -27%로 개인 자금이 빠지는 중이라 단기는 부정이다. 흐름 점수는 5년 중간이고 원화가 2년 3개월 만의 강세라 중기는 신중이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수 -0.6으로 최근 5년 하위 17% 위치이고, 과거 하위 3분의 1 구간의 다음 12개월 평균 초과수익은 +9.9%로 세 구간 중 가장 낮았다.",
   "금융여건지수가 -0.407로 3개월 새 +0.136 악화해 신용 경고 1/4가 켜졌고 달러인덱스는 3개월 +5.6% 올랐다.",
   "신용 스프레드 1.52%p(3개월 -5bp)·연준 순유동성 5.77조 달러(3개월 +0.1%)는 보통이라 중기는 baseline 부정보다 한 단계 높은 신중으로 둔다.",
   "연방기금 선물은 12/9 FOMC 0.25%p 인상을 약 98% 반영하고(현재 3.75~4.00%), 2027년 3월까지 누적 약 0.42%p 인상을 가격에 담고 있다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금 90.5조원(3개월 -7.5%)·신용융자 24.2조원(3개월 -27%)이 크게 줄었고, 과거 하위 3분의 1 구간의 다음 3개월 코스피 평균 초과수익은 -1.9%·-0.7%로 baseline 신중보다 낮은 부정의 근거다.",
   "외국인 코스피 3개월 순매수는 -48.5조원으로 빠짐 상태이고 12/07에도 5,842억원을 순매도했다.",
   "흐름 점수 -0.07은 5년 중 50% 위치, 원/달러 3개월 -2.5%는 들어옴, 회사채 스프레드 0.68%p는 보통이라 중기는 baseline 부정보다 높은 신중으로 둔다.",
   "한국은행이 11/26 기준금리를 3.25%로 올렸고, 시장 금리에는 1년 안 추가 인상 약 1.6회분이 반영돼 있다."
  ]
 },
 "nextCheck": "12/9 FOMC 결정·점도표와 12/10 미국 CPI, 코스피 5,113·나스닥 22,513 지지 유지 여부, 투자자예탁금·신용융자 감소가 멈추는지 확인한다.",
 "sources": [
  "https://www.hankyung.com/article/2026120744376",
  "https://www.mt.co.kr/economy/2026/12/07/2026120716130397605",
  "https://www.cnbc.com/2026/12/07/gold-falls-as-firm-dollar-shifts-focus-to-fed-meeting.html",
  "https://www.investing.com/analysis/economic-week-ahead-fed-decision-cpi-and-7-central-bank-meetings-in-focus-200693010"
 ],
 "policyNews": {
  "asOf": "2026-12-07",
  "us": {
   "stance": "매파",
   "note": "10월 FOMC 의사록은 거의 모든 위원이 12월 0.25%p 인상을 예상했다고 적었고, 월러 이사는 0.5%p 인상이 필요할 수 있다고 말했다. CME FedWatch 는 12/7 기준 12/9 회의 0.25%p 인상 95%·0.5%p 인상 5%다(현재 3.75~4.00%).",
   "sources": [
    "https://www.cnbc.com/2026/12/07/gold-falls-as-firm-dollar-shifts-focus-to-fed-meeting.html",
    "https://www.cnbc.com/2026/11/18/federal-reserve-governor-christopher-waller.html",
    "https://finance.yahoo.com/economy/policy/articles/fed-rate-hike-bets-build-010928511.html"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "한국은행은 11/26 기준금리를 3.00%에서 3.25%로 올렸고, 신현송 총재는 가시화된 물가 압력에 대한 선제 대응이며 물가가 2028년에야 목표에 가까워진다고 말했다.",
   "sources": [
    "https://www.newspim.com/news/view/20261126000776",
    "https://www.news1.kr/economy/trend/6316796"
   ]
  }
 }
};
