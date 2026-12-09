// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-09",
 "headline": "미국은 돈의 흐름 점수가 5년 하위 13%이고 연준 인상이 이어질 것으로 반영돼 있다. 한국은 흐름 점수는 보통이지만 신용융자 급감과 외국인 매도가 이어진다. 두 나라 모두 단기 부정·중기 신중이다.",
 "headlineUS": "흐름 점수 -0.68(5년 하위 13%)과 달러 강세·금융여건 악화가 단기 부담이다. 신용 스프레드는 3개월 변화가 없어 중기는 신중으로 본다.",
 "headlineKR": "신용융자가 3개월 새 26.3% 줄고 예탁금도 1.6% 줄어 단기 자금 흐름이 약하다. 흐름 점수는 -0.03으로 보통이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "돈의 흐름 점수 -0.68로 최근 5년 하위 13% 위치이며, 과거 하위 3분의 1 구간의 다음 12개월 평균 초과수익은 +9.9%로 상위 구간(+14.6%)보다 낮았다.",
   "금융여건지수가 3개월 새 +0.136 나빠져 신용 경고 1/4이 켜졌고, 달러인덱스도 3개월 +6% 올라 빠짐 요인으로 잡힌다.",
   "연방기금금리 선물은 12월 +25bp(98%) 뒤 2027년 4월 기대 4.58%까지 추가 인상을 반영한다.",
   "baseline 중기 부정과 달리 신중으로 두는 근거는 신용 스프레드 1.56%p(3개월 0bp)와 연준 순유동성 5.77조 달러(3개월 +0.1%)가 보통 수준이라는 점이다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용융자 24.1조원으로 3개월 -26.3% 줄었고, 과거 신용융자 감소 하위 3분의 1 구간의 다음 3개월 평균은 -0.7%였다.",
   "투자자예탁금은 92.4조원으로 3개월 -1.6% 줄었다. baseline 단기 신중보다 낮게 보는 근거는 이 감소와 신용융자 급감이다.",
   "외국인 순매수 -50.1조원(빠짐)에 60일 코스피 외국인 순매도도 52조 8,262억원에 이른다.",
   "흐름 점수 -0.03(5년 중 53% 위치)과 회사채 스프레드 0.68%p(3개월 -2bp)가 보통이어서, baseline 중기 부정보다 한 단계 높은 신중으로 본다."
  ]
 },
 "nextCheck": "한국 시간 12/10 새벽 4시 FOMC 결정·점도표와 미 10년물 5% 선, 그리고 코스피 저항 5,332·지지 5,118을 확인한다.",
 "sources": [
  "https://ceoeconomy.com/article/nyse-market-close-2026-12-08",
  "https://www.seoul.co.kr/news/economy/securities/2026/12/08/20261208500239",
  "https://kpmg.com/us/en/articles/2026/december-2026-fed-primer.html",
  "https://fedratecalc.com/fomc-meeting-schedule/december-2026/"
 ],
 "policyNews": {
  "asOf": "2026-12-09",
  "us": {
   "stance": "매파",
   "note": "연준은 12/8~9 FOMC를 열고 있으며, 트레이더들은 0.25%p 인상 확률을 약 95%로 본다. KPMG는 4.00~4.25%로의 인상과 만장일치 표결을 예상했고, 월러 이사는 0.5%p 인상을 주장했다.",
   "sources": [
    "https://kpmg.com/us/en/articles/2026/december-2026-fed-primer.html",
    "https://fedratecalc.com/fomc-meeting-schedule/december-2026/",
    "https://www.fool.com/coverage/stock-market-today/2026/12/08/stock-market-midday-dec-8-tesla-extends-10-rout-as-nasdaq-struggles-ahead-of-fed-decision/"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "신현송 한은 총재는 12/08 보도된 FT 대담에서 물가 상승률이 2%로 수렴한다고 확신할 때까지 긴축 기조를 유지하겠다고 말했다. 성장·물가·원화 약세·가계부채가 모두 금리 인상을 뒷받침한다고 설명했고, 서울경제는 이를 내년 추가 인상 시사로 봤다.",
   "sources": [
    "https://www.ajunews.com/view/20261208211136968",
    "https://view.asiae.co.kr/article/2026120821023978036",
    "https://m.sedaily.com/article/20124381",
    "https://m.news.nate.com/view/20261208n34420"
   ]
  }
 }
};
