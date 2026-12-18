// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-18",
 "headline": "미국은 신용 경고가 켜진 채 돈이 빠지는 국면이고, 한국은 예탁금·신용융자 감소와 외국인 매도로 단기 여건이 약하다.",
 "headlineUS": "미국 흐름 점수 -0.81로 최근 5년 하위 7%이고 신용 경고 2/4가 켜졌다. 연준은 1월 추가 인상이 유력하게 반영돼 있다.",
 "headlineKR": "한국 흐름 점수는 -0.12로 중간이지만 예탁금(3개월 -11.6%)과 신용융자(3개월 -23.6%)가 줄고 있다. 외국인 순매도가 이어지고 있다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용 스프레드 1.65%p(3개월 +22bp)와 금융여건지수(3개월 +0.098)가 함께 악화돼 신용 경고 2/4가 켜졌고, 과거 이 구간에서 3개월 안 S&P500 -10% 하락이 28%(그 밖 7%)였다.",
   "시장 심리 14.6 극도의 공포 구간으로, 과거 이 구간 뒤 3개월 안 10% 넘는 추가 하락이 31%(그 밖 8%)였다.",
   "흐름 점수 -0.81(최근 5년 하위 7%)로 과거 하위 3분의 1 구간의 다음 12개월 평균 초과수익은 +9.9%로 세 구간 중 가장 낮았지만 플러스였다.",
   "달러인덱스 3개월 +5.8%와 연방기금금리 선물의 1월 인상 확률 85%가 유동성을 조이는 쪽이고, 연준 순유동성은 5.89조 달러(3개월 +0.4%)로 보통이다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금 88조원(3개월 -11.6%), 신용융자 25조원(3개월 -23.6%)이 줄어, 과거 줄어든 쪽 3분의 1 구간 다음 3개월 코스피 평균 초과수익은 -1.9%·-0.7%였다.",
   "외국인은 누적 -52.2조원 순매도로 빠지는 흐름이고, 코스피에서 10거래일 연속 순매도했다.",
   "흐름 점수 -0.12(최근 5년 하위 43%)로 중간 구간이며, 과거 중간 구간의 다음 12개월 평균은 +5.0%였다.",
   "원/달러 3개월 -2.7%로 원화 쪽은 들어오는 흐름이지만, 한국은행 기준금리 3.25%에 1년 안 인상 기대가 반영돼 있다."
  ]
 },
 "nextCheck": "마이크론 실적 뒤 반도체 반응, 코스피 5,104·나스닥 23,904 유지 여부, 외국인 연속 순매도 지속 여부, 2027-01-27 FOMC 인상 확률을 확인한다.",
 "sources": [
  "https://finance.yahoo.com/markets/live/stock-market-today-thursday-december-17-dow-sp-500-nasdaq-lutnick-hearing-micron-earnings-on-deck-091548221.html",
  "https://wtaq.com/2026/12/17/trading-day-nvidia-supercharges-wall-street-surge/",
  "https://finance.yahoo.com/economy/policy/articles/fed-williams-says-more-rate-200000012.html",
  "https://investing.com/news/economy-news/feds-hammack-says-a-few-more-rate-hikes-needed-5092442"
 ],
 "policyNews": {
  "asOf": "2026-12-18",
  "us": {
   "stance": "매파",
   "note": "윌리엄스 뉴욕연은 총재는 12/15 인플레이션을 잡으려면 금리를 더 올려야 한다고 했고, 해맥 클리블랜드연은 총재는 12/17 2027년에 몇 차례 더 인상해야 한다고 밝혔다. 보먼 부의장은 금융 여건 반응을 본 뒤 다음 행동을 정해야 한다고 했다.",
   "sources": [
    "https://finance.yahoo.com/economy/policy/articles/fed-williams-says-more-rate-200000012.html",
    "https://www.bloomberg.com/news/articles/2026-12-15/fed-s-williams-says-more-tightening-needed-to-curb-inflation",
    "https://investing.com/news/economy-news/feds-hammack-says-a-few-more-rate-hikes-needed-5092442",
    "https://kfgo.com/2026/12/17/feds-hammack-says-a-few-more-rate-hikes-needed/"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "한국은행은 11/26 금통위에서 기준금리를 3.00%에서 3.25%로 0.25%p 올렸다. 신현송 총재는 12/15 물가안정목표 운영상황 점검 기자설명회를 열었다.",
   "sources": [
    "https://www.bok.or.kr/portal/main/main.do",
    "https://kbthink.com/news-list/view.html?newsId=20261212080003147"
   ]
  }
 }
};
