// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-15",
 "headline": "미국은 돈의 흐름이 5년 하위 10%로 빠지고 신용 경고가 2개 켜졌고, 한국은 예탁금·신용융자가 크게 줄어 두 나라 모두 단기 부정·중기 신중이다.",
 "headlineUS": "흐름 점수 -0.76(5년 하위 10%)에 신용 스프레드·금융여건 경고가 함께 켜져 단기 부정이다. 연준이 2027년 추가 인상을 시사해 중기도 신중이다.",
 "headlineKR": "투자자예탁금 3개월 -14.9%, 신용융자 -22.4%로 개인 자금이 빠지고 외국인 매도가 이어져 단기 부정이다. 1년 안 기준금리 인상 기대가 있어 중기는 신중이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수 -0.76으로 최근 5년 중 하위 10% 위치이고, 달러인덱스가 3개월 +6.4% 올라 유동성을 조이는 쪽이다.",
   "신용 스프레드 1.6%p(3개월 +10bp)·금융여건지수 -0.422(3개월 +0.116) 두 경고가 켜졌고, 과거 2개 이상 켜졌을 때 3개월 안 S&P500 -10% 하락 비율은 28%(그 밖 7%)였다.",
   "시장 심리 8.8 극도의 공포로, 과거 20 미만인 달 뒤 3개월 안 10% 넘는 추가 하락이 31%(그 밖 8%)였다.",
   "중기는 baseline(부정)보다 한 단계 높게 두는데, 연준 순유동성 5.88조 달러(3개월 +0.3%)가 유지되고 흐름 점수 하위 3분의 1 구간도 과거 다음 12개월 평균 +9.9%였기 때문이다 — 다만 금리 선물은 2027-06까지 4.65%로의 인상을 반영한다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금 91.2조원으로 3개월 -14.9% 줄어, 과거 예탁금 감소 하위 3분의 1 구간의 다음 3개월 코스피 초과수익 평균은 -1.9%였다.",
   "신용융자 24.7조원(3개월 -22.4%)으로 개인 레버리지 자금이 빠르게 줄고 있다.",
   "외국인 순매수 -55.8조원, 60일 -49조2,154억원으로 외국인 자금 이탈이 이어진다.",
   "중기는 baseline(부정)보다 한 단계 높게 두는데, 흐름 점수 -0.27(5년 하위 33%)로 미국보다 덜 나쁘고 회사채 스프레드 0.68%p(3개월 -2bp)가 안정적이기 때문이다 — 다만 1년 안 기준금리 인상 약 1.4회분이 반영돼 있다."
  ]
 },
 "nextCheck": "나스닥 22,513·코스피 4,587 지지 유지 여부, 이번 주 마이크론 실적·미국 PPI, 2027-01-27 FOMC 인상 확률(현재 83%)을 확인한다.",
 "sources": [
  "https://www.blockmedia.co.kr/archives/1179239",
  "https://www.topstarnews.net/news/articleView.html?idxno=16301209",
  "https://thecompanychronicle.com/story/stocks-close-sp500-back-in-correction-banks-slide-oracle-december-14-2026",
  "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-dow-p-133813134.html"
 ],
 "policyNews": {
  "asOf": "2026-12-15",
  "us": {
   "stance": "매파",
   "note": "FOMC는 12/9 만장일치로 기준금리를 0.25%p 올려 4.00~4.25%로 정했고 점도표는 2027년 말 중간값을 4.6%로 높여 두 차례 추가 인상을 시사했다. 무살렘 세인트루이스 연은 총재는 12/14 봄까지 몇 차례 추가 인상을 본다며 금융여건이 긴축적이지 않다고 말했다.",
   "sources": [
    "https://www.raisin.com/en-us/news/fed-december-2026-rate-decision-2027-dot-plot-savings/",
    "https://www.chase.com/personal/investments/learning-and-insights/article/december-2026-federal-reserve-raises-rates-25-basis-points",
    "https://journalarta.com/en/2026/12/10/fomc-december-2026-fed-rate-hike-dot-plot/",
    "https://www.bloomberg.com/news/articles/2026-12-14/fed-s-musalem-says-a-few-more-rate-hikes-needed-to-tame-prices"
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
