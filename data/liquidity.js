// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-15",
 "headline": "미국은 돈의 흐름이 5년 하위 10%로 많이 빠지고 신용 경고가 2개 켜졌고, 한국도 예탁금·신용융자가 크게 줄어 두 나라 모두 단기 부정·중기 신중이다.",
 "headlineUS": "흐름 점수 -0.77(5년 하위 10%)에 신용 경고 2/4가 켜졌고, 1월 추가 인상 확률은 83%다. 단기 부정, 중기 신중이다.",
 "headlineKR": "예탁금 3개월 -14.9%, 신용융자 -22.4%로 개인 자금이 빠지고 외국인 매도가 이어진다. 단기 부정, 중기 신중이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수는 -0.77로 최근 5년 하위 10% 위치이고, 신용 스프레드 1.6%p(3개월 +10bp)와 금융여건지수(3개월 +0.116)가 빠지는 쪽이다.",
   "신용 경고 2/4가 켜진 국면에서는 과거 3개월 안 S&P500 -10% 하락이 28%(그 밖 7%)였고, 극도의 공포(8.8) 달 뒤에도 31%였다. 단기는 baseline(신중)보다 낮게 본다.",
   "연방기금금리 선물은 1월 +25bp 83%, 6월까지 +50bp 98%를 반영한다. 달러인덱스도 3개월 +6.5%로 여건을 조인다.",
   "흐름 점수 하위 3분의 1에서도 다음 12개월 평균 초과수익은 +9.9%였고, 연준 순유동성은 5.88조 달러(3개월 +0.3%)로 보통이다. 그래서 중기는 baseline(부정)보다 한 단계 높은 신중으로 둔다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금은 91.2조원으로 3개월 -14.9%다. 예탁금 감소 하위 3분의 1 구간에서 다음 3개월 코스피 초과수익은 평균 -1.9%였다.",
   "신용융자는 24.7조원으로 3개월 -22.4% 줄었고, 외국인은 -55.3조원 순매도로 빠지는 쪽이다.",
   "흐름 점수는 -0.24로 5년 하위 37% 위치이고, 회사채 스프레드 0.68%p(3개월 -2bp)·원/달러(3개월 -1.1%)·연준 순유동성(+0.3%)은 보통이다. 그래서 중기는 baseline(부정)보다 한 단계 높은 신중으로 둔다."
  ]
 },
 "nextCheck": "12/15 미국 PPI와 1월 FOMC 인상 확률(현재 83%), 나스닥 22,513·코스피 5,103 지지선 유지 여부, 투자자예탁금 추이를 확인한다.",
 "sources": [
  "https://qz.com/musalem-st-louis-fed-rate-hikes-spring-121426",
  "https://www.babypips.com/news/daily-financial-forex-market-recap-2026-12-14",
  "https://www.cnbc.com/2026/12/14/treasury-yields-bonds-fed.html",
  "https://www.etoday.co.kr/news/view/2660637"
 ],
 "policyNews": {
  "asOf": "2026-12-15",
  "us": {
   "stance": "매파",
   "note": "FOMC는 12/9 기준금리를 0.25%p 올려 4.00~4.25%로 정했다. 무살렘 세인트루이스 연은 총재는 12/14 근원 인플레이션이 3.5% 가까이로 너무 높다며 봄까지 몇 차례 추가 인상을 예상했다.",
   "sources": [
    "https://qz.com/musalem-st-louis-fed-rate-hikes-spring-121426",
    "https://www.brecorder.com/news/40453568/feds-musalem-tells-cnbc-that-interest-rates-need-to-rise",
    "https://www.bloomberg.com/news/articles/2026-12-14/fed-s-musalem-says-a-few-more-rate-hikes-needed-to-tame-prices",
    "https://www.cnbc.com/2026/12/14/treasury-yields-bonds-fed.html"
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
