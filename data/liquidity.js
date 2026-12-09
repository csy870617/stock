// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-09",
 "headline": "미국은 돈의 흐름 점수가 5년 하위 17%로 빠지는 중에 연준이 추가 인상을 시사했고, 한국은 흐름 점수는 보통이나 신용융자 급감과 외국인 매도가 겹쳐 두 나라 모두 단기 부정·중기 신중이다.",
 "headlineUS": "흐름 점수 -0.6(5년 하위 17%)으로 달러 강세·금융여건 악화가 돈을 빼고 있고, 연준은 4.00~4.25%로 올린 뒤 내년 말 4.6%를 제시했다. 신용 스프레드는 보통이라 중기는 신중이다.",
 "headlineKR": "흐름 점수 -0.04(5년 중 53%)로 보통이지만 신용융자가 3개월 새 26.3% 줄고 외국인 순매도가 이어져 단기는 부정이다. 한미 금리차가 1%p로 다시 벌어졌다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수 -0.6으로 최근 5년 하위 17%, 달러인덱스 3개월 +5.9%·금융여건지수 3개월 +0.116이 '빠짐' 쪽이다.",
   "신용 경고는 4개 중 1개(금융여건 3개월 변화)만 켜져 있고 신용 스프레드 1.55%p(3개월 -2bp)는 보통이다.",
   "연준이 4.00~4.25%로 인상하고 내년 말 정책금리 중간값 4.6%를 제시했으며, 선물은 1월 추가 인상을 반영하고 있다.",
   "흐름 점수 하위 3분의 1 구간도 과거 다음 12개월 평균 +9.9%(국채 이자 대비)여서 중기는 baseline 부정보다 한 단계 높은 신중으로 본다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용융자 24.1조원으로 3개월 -26.3% 급감했고, 과거 신용융자 감소 구간 다음 3개월 코스피 초과수익은 마이너스 쪽이었다.",
   "투자자예탁금 92.4조원(3개월 -1.6%)으로 보통이다.",
   "외국인 60일 누적 순매도 51조원대로 수급이 빠지는 쪽이고, 최근 4거래일 연속 순매도다.",
   "흐름 점수 -0.04로 5년 중 53% 위치(중간 3분의 1 구간 과거 다음 12개월 평균 +5.0%)여서 중기는 baseline 부정보다 한 단계 높은 신중으로 본다."
  ]
 },
 "nextCheck": "12/10 선물·옵션 동시만기와 브로드컴 실적 반응, 코스피 5,112 지지 여부와 신용융자·예탁금 추이를 확인한다.",
 "sources": [
  "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html",
  "https://tradersagency.com/blog/fed-raises-benchmark-rate-25-basis-points-to-4percent-425percent-signals-possible-further-hikes-in-2027",
  "https://finance.biggo.com/news/8f64772a-51ab-4a65-ad65-b4e1fb094529",
  "https://www.businesskorea.co.kr/news/articleView.html?idxno=283333"
 ],
 "policyNews": {
  "asOf": "2026-12-09",
  "us": {
   "stance": "매파",
   "note": "연준은 12/9 만장일치로 기준금리를 25bp 올려 4.00~4.25%로 만들었고(올해 두 번째 인상), 경제전망에서 내년 말 정책금리 중간값 4.6%를 제시했다. 점도표는 2027년 두 차례 인상이 중간값이나 18명 중 8명이 세 차례를 선호했고, 워시 의장은 내년 점도표 변경 가능성을 시사했다.",
   "sources": [
    "https://eurasiabusinessnews.com/2026/12/09/stock-market-today-december-9-2026-fed-raises-rates-to-4-00-4-25-and-stocks-slip-as-warsh-speaks/",
    "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html",
    "https://finance.yahoo.com/economy/live/fed-meeting-live-updates-federal-reserve-meets-for-final-interest-rate-decision-of-2026-with-dot-plot-in-focus-153511028.html",
    "https://tradersagency.com/blog/fed-raises-benchmark-rate-25-basis-points-to-4percent-425percent-signals-possible-further-hikes-in-2027"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "한은은 11/26 기준금리를 3.25%로 올렸고, 신현송 총재는 물가가 2%로 수렴한다는 확신이 들 때까지 긴축 기조를 유지하겠다며 추가 인상 가능성을 열어 뒀다. 연준 인상으로 한미 금리 격차는 다시 1%p로 벌어졌다.",
   "sources": [
    "https://www.fnnews.com/news/202611261218165676",
    "https://www.sedaily.com/article/20124381",
    "https://supple.kr/news/cmxgolkiqjtqtffe8heesfcfg"
   ]
  }
 }
};
