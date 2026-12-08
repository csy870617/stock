// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-08",
 "headline": "미국은 돈의 흐름 점수가 5년 하위 13%이고 연준 인상이 이어질 것으로 반영돼 있다. 한국은 흐름 점수는 보통이지만 신용융자 급감과 외국인 매도가 이어져, 두 나라 모두 단기 부정·중기 신중이다.",
 "headlineUS": "흐름 점수 -0.68(5년 하위 13%)과 금융여건 악화, 달러 강세가 겹쳤다. 선물시장은 4월까지 연방기금금리 4.59%를 반영하고 있어 단기 부정이다.",
 "headlineKR": "예탁금은 보합권이지만 신용융자가 3개월 새 27% 줄고 외국인이 대규모로 순매도해 단기 부정이다. 흐름 점수는 5년 중 53% 위치로 보통이라 중기는 신중으로 본다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "돈의 흐름 점수 -0.68로 최근 5년 하위 13%다. 과거 하위 3분의 1 구간의 다음 12개월 평균 초과수익(+9.9%)은 상위 구간보다 낮았다.",
   "금융여건지수는 3개월 새 +0.136 악화해 신용 경고 4개 중 1개가 켜졌다. 신용 스프레드는 1.56%p로 3개월 변화가 없다.",
   "달러인덱스가 3개월 +6% 올라 유동성을 빨아들이는 쪽이고, 연준 순유동성은 5.77조 달러(3개월 +0.1%)로 보통이다.",
   "선물시장은 12월 25bp 인상에 이어 2027년 4월까지 4.59%를 반영한다. baseline은 중기 부정이지만, 흐름 점수 하위 구간에서도 과거 12개월 평균 수익은 플러스여서 중기는 신중으로 둔다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용융자는 24.2조원으로 3개월 새 27% 줄었다. 과거 신용융자 감소 구간의 다음 3개월 코스피 초과수익은 마이너스(-0.7%)였다. baseline 단기 신중보다 한 단계 낮게 보는 근거다.",
   "외국인 순매수는 누적 -50.1조원으로 빠지는 흐름이다. 코스피 60일 외국인 순매도는 52조원을 넘는다.",
   "투자자예탁금은 91.6조원(3개월 -2.1%)으로 보통 수준이다.",
   "흐름 점수는 -0.02로 5년 중 53% 위치이고 회사채 스프레드는 0.68%p(3개월 -2bp)로 안정적이다. baseline 중기 부정보다 한 단계 높은 신중으로 두지만, 1년 안 한은 추가 인상 약 1.5회가 반영돼 있다."
  ]
 },
 "nextCheck": "한국시간 12/10 새벽 FOMC 결정과 점도표, 같은 날 선물·옵션 동시만기, 12/11 코스피200 정기변경 뒤 코스피가 5,118 지지 위에 머무는지를 본다.",
 "sources": [
  "https://cappnotes.substack.com/p/closing-look-monday-december-7-2026",
  "https://www.seoul.co.kr/news/economy/securities/2026/12/08/20261208500239",
  "https://sonmul.co.kr/news/2026-12-08",
  "https://stockanalysis.com/news/fed-survey-hike-december-2026/"
 ],
 "policyNews": {
  "asOf": "2026-12-08",
  "us": {
   "stance": "매파",
   "note": "연준은 12/8~9 FOMC에서 결정을 내린다. CNBC 설문 29명 전원과 로이터 설문 경제학자 93명 전원이 25bp 인상(4.00~4.25%)을 예상했고, CNBC 설문 응답자 3분의 2는 1월이나 3월 추가 인상을 봤다. 11월 고용이 예상보다 약해 50bp보다 25bp 쪽으로 기대가 굳었다.",
   "sources": [
    "https://kiplinger.com/investing/live/december-fed-meeting-2026-updates-and-commentary",
    "https://stockanalysis.com/news/fed-survey-hike-december-2026/",
    "https://www.cnbc.com/2026/12/07/fed-december-interest-rate-hike-borrowers.html",
    "https://www.raisin.com/en-us/news/fed-december-2026-rate-hike-outlook-savings-cd-rates/"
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
