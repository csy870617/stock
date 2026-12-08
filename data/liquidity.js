// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-08",
 "headline": "미국은 돈의 흐름 점수가 5년 하위 13%이고 연준 인상이 이어질 것으로 반영돼 단기 부정·중기 신중, 한국은 흐름 점수는 보통이지만 신용융자 급감과 외국인 매도로 단기 부정·중기 신중이다.",
 "headlineUS": "흐름 점수 -0.68(5년 하위 13%)로 빠지는 중이고 금융여건 3개월 변화가 신용 경고를 켰다. 12/9 25bp 인상에 이어 1월 50bp 인상 확률 70%가 반영돼 있다.",
 "headlineKR": "흐름 점수 -0.03(5년 중 53%)으로 보통이나 신용융자가 3개월 새 27% 줄고 외국인 순매수가 -50조원이다. 한은은 1년 안 약 1.5회 인상이 반영돼 있다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "돈의 흐름 점수 -0.68로 최근 5년 하위 13%이며, 과거 하위 3분의 1 구간 뒤 12개월 평균 초과수익(+9.9%)은 중간·상위 구간보다 낮았다.",
   "금융여건지수 3개월 +0.136 악화로 신용 경고 1/4이 켜졌고, 신용 스프레드는 1.56%p로 3개월 변화가 없다.",
   "연준 순유동성 5.77조 달러(3개월 +0.1%)는 보통이지만 달러인덱스 3개월 +5.9%가 흐름을 끌어내렸다.",
   "연방기금금리 선물은 12/9 25bp 인상(98%)과 1월 50bp 인상(70%)을 반영해 중기 baseline(부정)보다 한 단계 위인 신중으로 보되, 흐름 점수가 중기 반등 근거를 주지는 않는다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용융자 24.2조원으로 3개월 새 27% 줄었고, 과거 신용융자 감소 구간 뒤 3개월 코스피 초과수익은 마이너스였다(baseline 단기 신중보다 낮게 본 근거).",
   "투자자예탁금 91.6조원(3개월 -2.1%)으로 늘지 않고 있으며, 외국인 순매수는 -50조원으로 빠지는 흐름이다.",
   "흐름 점수 -0.03(5년 중 53%)과 회사채 스프레드 0.68%p(3개월 -2bp)는 보통이어서 중기는 baseline(부정)보다 한 단계 위인 신중으로 본다.",
   "한은 기준금리 3.25%에 1년 평균 약 1.5회 인상분(기대 3.626%)이 반영돼 금리 부담이 이어진다."
  ]
 },
 "nextCheck": "12/9 FOMC 결정과 2027년 금리 전망, 같은 날 엔비디아 10-Q 제출 여부, 코스피 5,332 저항과 5,118 지지를 확인한다.",
 "sources": [
  "https://www.fxbrokertrust.com/insights/fed-preview-hike-priced-in-focus-on-january-and-dots",
  "https://www.babypips.com/news/daily-financial-forex-market-recap-2026-12-07",
  "https://247wallst.com/cards/the-front-end-slipped-7-basis-points-days-before-a-fed-meeti-macro-release-01m99f9wejemx7a5s1rkhsah0r",
  "https://www.ebn.co.kr/news/articleView.html?idxno=1734215"
 ],
 "policyNews": {
  "asOf": "2026-12-08",
  "us": {
   "stance": "매파",
   "note": "12/8~9 FOMC에서 25bp 인상(기준금리 4.00~4.25%)이 압도적으로 반영돼 있고 LSEG 기준 50bp 인상 확률은 5%로 고용지표 뒤 낮아졌다. 시장 관심은 2027년 금리 전망과 워시 의장 발언으로 옮겨갔다.",
   "sources": [
    "https://www.fxbrokertrust.com/insights/fed-preview-hike-priced-in-focus-on-january-and-dots",
    "https://www.babypips.com/news/daily-financial-forex-market-recap-2026-12-07",
    "https://247wallst.com/cards/the-front-end-slipped-7-basis-points-days-before-a-fed-meeti-macro-release-01m99f9wejemx7a5s1rkhsah0r"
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
