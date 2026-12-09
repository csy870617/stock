// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-09",
 "headline": "미국은 돈의 흐름 점수가 5년 하위 13%에 연준 인상이 이어질 것으로 반영돼 있고, 한국은 흐름 점수는 보통이나 신용융자 급감과 외국인 매도가 겹쳐 두 나라 모두 단기 부정·중기 신중이다.",
 "headlineUS": "흐름 점수 -0.69(5년 하위 13%)로 돈이 빠지는 국면이고 신용 경고 1개가 켜졌다. 다만 순유동성·신용 스프레드는 보통이라 중기는 신중으로 본다.",
 "headlineKR": "흐름 점수 -0.04(5년 중 53% 위치)로 보통이지만 신용융자가 3개월 새 26.3% 줄고 외국인 순매도가 이어진다. 한은 인상 기대도 부담이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수 -0.69로 최근 5년 하위 13% 위치이고, 달러인덱스 3개월 +6.2%·금융여건지수 3개월 +0.136이 돈이 빠지는 쪽이다.",
   "신용 경고 4개 중 1개(금융여건 3개월 변화)가 켜졌고, 과거 이런 지표가 나쁜 3분의 1일 때 다음 3개월 안 S&P500 -10% 하락 빈도는 23~30%였다.",
   "연준 순유동성 5.77조 달러(3개월 +0.1%)와 신용 스프레드 1.56%p(3개월 0bp)는 보통이고, 흐름 점수 하위 3분의 1에서도 다음 12개월 평균 +9.9%였다는 점이 중기를 baseline(부정)보다 한 단계 위로 두는 근거다.",
   "연방기금금리 선물은 12/9 +25bp 확률 98%, 2027-04-28 기대 4.58%를 반영하고 미 10년물은 5.00%다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용융자 24.1조원으로 3개월 새 -26.3% 줄었고, 과거 신용융자 감소 구간의 다음 3개월 코스피 초과수익 평균은 -0.7%였다.",
   "투자자예탁금은 92.4조원(3개월 -1.6%)으로 보통 수준이다.",
   "외국인 순매수가 -53.6조원으로 빠지는 쪽이고, 코스피 60일 외국인 순매도는 51조1,271억원이다.",
   "흐름 점수 -0.04(5년 중 53%)와 회사채 스프레드 0.68%p(3개월 -2bp)가 보통이라 중기는 baseline(부정)보다 한 단계 위인 신중으로 본다."
  ]
 },
 "nextCheck": "12/9 FOMC 결정·점도표·워시 의장 회견과 12/10 미국 소비자물가, 코스피 5,112·나스닥 22,513 지지 여부를 확인한다.",
 "sources": [
  "https://www.freemalaysiatoday.com/category/business/2026/12/09/wall-street-indexes-advance-as-tech-rebounds-ahead-of-fed-decision",
  "https://www.thestandard.com.hk/finance/article/350832/Wall-Street-indexes-advance-as-tech-rebounds-investors-await-Fed-decision",
  "https://www.newspim.com/news/view/20261209000862",
  "https://www.news21tongsin.co.kr/news/312418"
 ],
 "policyNews": {
  "asOf": "2026-12-09",
  "us": {
   "stance": "매파",
   "note": "연준은 12/9 이틀간의 FOMC를 마치며 0.25%p 인상이 널리 예상되고, 기자회견은 케빈 워시 의장이 맡는다. 시장은 점도표와 워시 의장의 내년 금리 경로 신호를 경계하고 있다.",
   "sources": [
    "https://www.freemalaysiatoday.com/category/business/2026/12/09/wall-street-indexes-advance-as-tech-rebounds-ahead-of-fed-decision",
    "https://www.thestandard.com.hk/finance/article/350832/Wall-Street-indexes-advance-as-tech-rebounds-investors-await-Fed-decision",
    "https://longbridge.com/en/news/308122514"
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
