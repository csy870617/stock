// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-17",
 "headline": "미국과 한국 모두 돈이 빠지는 국면이다. 미국은 신용 경고와 연준 추가 인상 기대가, 한국은 예탁금·신용융자 감소와 외국인 매도가 단기 여건을 누른다.",
 "headlineUS": "미국은 흐름 점수가 5년 하위 10%에 있고 신용 경고 2개가 켜져 단기 부정이다. 순유동성은 보통 수준이라 중기는 신중이다.",
 "headlineKR": "한국은 예탁금과 신용융자가 3개월 새 크게 줄고 외국인 매도가 이어져 단기 부정이다. 흐름 점수가 중간권이어서 중기는 신중이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용 스프레드 1.65%p(3개월 +17bp)와 금융여건지수(3개월 +0.098) 악화로 신용 경고 2/4가 켜졌다. 이런 국면에서 과거 3개월 안 S&P500 −10% 하락 비율은 28%였다.",
   "시장 심리가 9.6으로 극도의 공포다. 과거 이 구간 뒤 3개월 안 10% 넘는 추가 하락이 31%였고, 연방기금금리 선물은 1월 +25bp 인상 확률 83%를 반영한다. 이 두 가지가 baseline 단기 신중보다 낮게 본 근거다.",
   "흐름 점수는 -0.78로 5년 하위 10%이고 달러인덱스 106.5(3개월 +6.2%)가 돈을 빼는 쪽이다. 과거 하위 3분의 1 구간에서도 다음 12개월 평균 초과수익은 +9.9%였다.",
   "연준 순유동성은 5.88조 달러(3개월 +0.3%)로 보통 수준이다. 그래서 중기는 baseline 부정보다 한 단계 높은 신중으로 본다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금이 89.8조원으로 3개월 새 14.8% 줄었다. 예탁금 감소 하위 구간의 다음 3개월 코스피 초과수익 평균은 −1.9%였다.",
   "신용융자는 24.9조원으로 3개월 -23.1% 줄어 개인 레버리지 자금이 빠지고 있다.",
   "외국인은 코스피에서 9거래일 연속 순매도했고 60일 누적 순매도가 47조4,832억원이다. 이 기간 순매수를 받친 SK하이닉스 자사주 매입은 12/16 끝났다.",
   "흐름 점수는 -0.21로 5년 하위 37%의 중간권이고 회사채 스프레드는 0.68%p(3개월 -2bp)로 보통이다. 그래서 중기는 baseline 부정보다 높은 신중으로 본다."
  ]
 },
 "nextCheck": "코스피 5,104 저항과 4,587 지지, 외국인 순매도 지속 여부, 12/17 러트닉 증언과 12/18 마이크론 실적, 1월 FOMC 인상 확률을 확인한다.",
 "sources": [
  "https://www.investing.com/news/economy-news/factboxwall-st-brokerages-expect-fed-to-raise-rates-in-2027-as-inflation-persists-5089590",
  "https://www.investing.com/news/economy-news/goldman-sachs-shifts-fed-rate-hike-forecast-to-january-after-williams-remarks-5088892",
  "https://www.mediapen.com/news/view/1145209",
  "http://www.weeklytoday.com/news/articleView.html?idxno=805831"
 ],
 "policyNews": {
  "asOf": "2026-12-17",
  "us": {
   "stance": "매파",
   "note": "연준은 12월 회의에서 25bp를 올렸고, 워시 의장은 인플레이션이 여전히 너무 높다고 말했다. 윌리엄스 뉴욕연은 총재가 물가 위험이 상방으로 기울었다고 경고한 뒤, 골드만삭스는 마지막 인상 시점 전망을 3월에서 1월로 앞당겼다.",
   "sources": [
    "https://www.investing.com/news/economy-news/factboxwall-st-brokerages-expect-fed-to-raise-rates-in-2027-as-inflation-persists-5089590",
    "https://www.kucoin.com/news/flash/goldman-sachs-advances-fed-s-final-hike-expectation-to-january-2027",
    "https://www.investing.com/news/economy-news/goldman-sachs-shifts-fed-rate-hike-forecast-to-january-after-williams-remarks-5088892",
    "https://www.aol.com/articles/goldman-sachs-shifts-fed-rate-044909000.html"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "신현송 총재는 12/8 물가 상승률이 2%로 수렴한다고 확신할 때까지 긴축 기조를 유지하겠다고 했다. 권민수 부총재는 12/10 한·미 금리차가 1%p로 벌어진 가운데 미국 긴축이 국내 시장에 주는 영향을 경계하며 점검하겠다고 밝혔다.",
   "sources": [
    "https://www.wowtv.co.kr/NewsCenter/News/Read?articleId=A202612100066",
    "https://m.news.nate.com/view/20261210n03242",
    "https://m.news.nate.com/view/20261208n34017"
   ]
  }
 }
};
