// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-05",
 "headline": "미국은 돈의 흐름이 5년 하위 17%에 FOMC 인상 기대가 겹치고, 한국은 예탁금·신용융자가 3개월 새 크게 줄어 두 나라 모두 단기 유동성은 부정, 중기는 신중이다.",
 "headlineUS": "흐름 점수 -0.61로 많이 빠지는 국면이고 금융여건 악화로 신용 경고 1개가 켜졌다. 신용 스프레드·순유동성은 보통이라 중기는 신중으로 본다.",
 "headlineKR": "예탁금 -10.3%, 신용융자 -27%로 개인 자금이 빠지는 중이라 단기는 부정이다. 흐름 점수는 5년 중간 수준이고 원화 강세가 이어져 중기는 신중이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수 -0.61로 최근 5년 하위 17% 위치이고, 과거 하위 3분의 1 구간의 다음 12개월 평균 초과수익은 +9.9%로 세 구간 중 가장 낮았다.",
   "금융여건지수가 -0.407로 3개월 새 +0.136 악화해 신용 경고 1/4가 켜졌고 달러인덱스는 3개월 +5.8% 올랐다.",
   "신용 스프레드 1.52%p(3개월 -5bp)·연준 순유동성 5.77조 달러(3개월 +0.1%)는 보통이라 중기는 baseline 부정보다 한 단계 높은 신중으로 둔다.",
   "12/9 FOMC 0.25%p 인상 확률이 약 97%이고 10년물 금리는 5.00% 수준이다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금 91.7조원(3개월 -10.3%)·신용융자 24.1조원(3개월 -27%)이 크게 줄었고, 과거 하위 3분의 1 구간의 다음 3개월 코스피 평균 초과수익은 -1.9%·-0.7%로 baseline 신중보다 낮은 부정의 근거다.",
   "외국인 순매수 누적이 -47.9조원으로 빠짐 상태이고 코스피 60일 외국인 순매도는 50조9,769억원이다.",
   "흐름 점수 -0.09는 5년 중 47% 위치, 원/달러 3개월 -2.9%는 들어옴, 회사채 스프레드 0.68%p는 보통이라 중기는 baseline 부정보다 높은 신중으로 둔다.",
   "기준금리 3.25%에 1년 안 인상 약 1.7회분이 금리 기대에 반영돼 있다."
  ]
 },
 "nextCheck": "12/9 FOMC 결정과 함께 코스피 5,103·나스닥 22,513 지지 유지 여부, 투자자예탁금·신용융자 감소가 멈추는지 확인한다.",
 "sources": [
  "https://www.segye.com/newsView/20261204512141",
  "https://www.seoul.co.kr/news/economy/securities/2026/12/04/20261204500201",
  "https://finance.yahoo.com/markets/live/stock-market-today-friday-december-4-dow-sp-500-nasdaq-openai-november-jobs-report-140951828.html",
  "https://en.sedaily.com/world/2026/12/05/nasdaq-falls-24-percent-on-nvidia-openai-woes-bitcoin"
 ],
 "policyNews": {
  "asOf": "2026-12-05",
  "us": {
   "stance": "매파",
   "note": "12/04 고용 부진 뒤에도 CME FedWatch 기준 12/9 FOMC 0.25%p 인상 확률은 약 97%, 0.5%p 인상은 약 3%로 집계됐다. 모닝스타 칼드웰은 고용 부진으로 0.5%p 인상 가능성은 사실상 배제됐다고 봤다.",
   "sources": [
    "https://cointelegraph.com/news/us-economy-loses-6000-jobs-november-fed-rate-decision",
    "https://abcnews.com/Business/weak-jobs-report-interest-rates-experts-weigh/story?id=138665075"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "신현송 총재는 12/04 기후금융 컨퍼런스에서 기후리스크가 물가·금융안정 책무에 직결된다고 말했다. 기준금리는 3.25%이고 시장은 1년 안 인상 약 1.7회분을 반영하고 있다.",
   "sources": [
    "https://www.newspim.com/news/view/20261204000753"
   ]
  }
 }
};
