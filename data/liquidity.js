// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-07",
 "headline": "미국은 돈의 흐름이 5년 하위 17%이고 12/9 금리 인상이 거의 확실하게 반영돼 있으며, 한국은 신용융자가 3개월 새 27% 줄어 두 나라 모두 단기 유동성은 부정, 중기는 신중이다.",
 "headlineUS": "흐름 점수 -0.59(5년 하위 17%)로 돈이 빠지는 국면이고, 연방기금금리 선물은 12/9 25bp 인상을 100% 반영한다. 신용 스프레드와 순유동성은 보통 수준이라 중기는 신중으로 본다.",
 "headlineKR": "흐름 점수 0.01(5년 중 57%)로 전체 흐름은 보통이지만, 신용융자 급감과 예탁금 감소가 단기 근거를 약하게 만든다. 원화 강세로 환율 쪽 흐름은 들어오는 방향이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수 -0.59로 최근 5년 하위 17%이고, 이 구간의 다음 12개월 평균 초과수익은 상·중위 구간보다 낮았다.",
   "금융여건지수가 -0.407로 3개월 새 +0.136 빠지며 신용 경고 4개 중 1개가 켜졌다.",
   "신용 스프레드는 1.52%p로 3개월 -5bp, 연준 순유동성은 5.77조 달러로 3개월 +0.1%로 모두 보통이어서 중기는 baseline(부정)보다 한 단계 높은 신중으로 둔다.",
   "달러인덱스가 3개월 +5.6% 올라 흐름 점수를 끌어내리고 있고, 금리 선물은 2027년 3월까지 누적 50~75bp 추가 인상을 반영한다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용융자가 24.2조원으로 3개월 새 -27% 줄어 검증상 다음 3개월 코스피 초과수익이 낮았던 하위 구간에 해당해, 단기는 baseline(신중)보다 낮은 부정으로 둔다.",
   "투자자예탁금은 91.6조원으로 3개월 -2.1%여서 개인 자금 유입이 뒷받침되지 않는다.",
   "외국인 순매수 누적은 -48.5조원으로 빠지는 쪽이고, 코스피 60일 외국인 순매도는 52.2조원이다.",
   "원/달러가 3개월 -2.4% 내려 환율 쪽은 들어오는 방향이고 흐름 점수가 0.01(5년 중 57%)로 보통이라, 중기는 baseline(부정)보다 높은 신중으로 둔다."
  ]
 },
 "nextCheck": "12/9 FOMC의 인상 폭과 점도표상 2027년 금리 경로, 코스피 5,113 지지 여부와 예탁금·신용융자의 반등 여부를 확인한다.",
 "sources": [
  "https://www.cnbc.com/2026/12/06/stock-market-today-live-updates.html",
  "https://www.cnbc.com/2026/12/07/fed-december-interest-rate-hike-borrowers.html",
  "https://finchiefs.com/central-banks/federal-reserve/meetings/2026-12-09",
  "https://www.newspim.com/news/view/20261207000893"
 ],
 "policyNews": {
  "asOf": "2026-12-07",
  "us": {
   "stance": "매파",
   "note": "CME FedWatch 기준 12/9 FOMC의 25bp 인상 확률은 94.9%이고, 리서치 기관 66곳 중 65곳이 4.00~4.25%로의 인상을 예상한다. 직전 의사록에는 몇몇 참석자가 인플레이션 지표가 나쁘면 25bp를 넘는 인상도 검토할 수 있다고 언급한 내용이 담겼다.",
   "sources": [
    "https://www.cnbc.com/2026/12/06/stock-market-today-live-updates.html",
    "https://www.cnbc.com/2026/12/07/fed-december-interest-rate-hike-borrowers.html",
    "https://finchiefs.com/central-banks/federal-reserve/meetings/2026-12-09",
    "https://interestratedecision.com/fed/december-2026/"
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
