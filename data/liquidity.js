// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-18",
 "headline": "미국은 신용 경고가 켜진 채 돈이 빠지는 국면이고, 한국은 예탁금·신용융자 감소와 외국인 매도로 단기 여건이 약하다.",
 "headlineUS": "미국 흐름 점수 -0.81로 최근 5년 하위 7%이고 신용 경고 2/4가 켜졌다. 연준은 1월 추가 인상이 유력하게 반영돼 있다.",
 "headlineKR": "한국 흐름 점수는 -0.12로 중간이지만 예탁금(3개월 -11.6%)과 신용융자(3개월 -23.6%)가 줄고 있다. 외국인은 11거래일 연속 순매도했다.",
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
   "외국인은 누적 -52.2조원 순매도로 빠지는 흐름이고, 코스피에서 11거래일 연속 순매도했다(12/18 -2,838억원, 기관 +4,246억원).",
   "흐름 점수 -0.12(최근 5년 하위 43%)로 중간 구간이며, 과거 중간 구간의 다음 12개월 평균은 +5.0%였다.",
   "원/달러 3개월 -2.7%로 원화 쪽은 들어오는 흐름이지만, 한국은행 기준금리 3.25%에 1년 안 인상 기대가 반영돼 있다."
  ]
 },
 "nextCheck": "마이크론 실적 실망 뒤 반도체 반응, 일본은행 인상(1.5%) 뒤 엔화·달러 흐름, 코스피 5,118·나스닥 23,904 유지 여부, 외국인 연속 순매도 지속 여부, 2027-01-27 FOMC 인상 확률을 확인한다.",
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
   "note": "연준은 12/9 기준금리를 4.00~4.25%로 올려 올해 두 번째 인상을 했고 2027년 두 차례 추가 인상을 시사했다. 해맥 클리블랜드연은 총재는 12/17 인상이 몇 차례 더 필요하다고 말했다.",
   "sources": [
    "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html",
    "https://www.federalreserve.gov/mediacenter/files/FOMCpresconf20261209.pdf",
    "https://investing.com/news/economy-news/feds-hammack-says-a-few-more-rate-hikes-needed-5092442"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "한국은행은 11/26 기준금리를 3.25%로 올렸다. 신현송 총재는 12/15 중동발 공급 충격과 반도체 호황 수요 압력이 겹친 '복합충격'을 경계했고, 12/16 물가 안정이 책무라며 긴축 기조 유지를 재확인했다.",
   "sources": [
    "https://www.fnnews.com/news/202611261218165676",
    "https://m.news.nate.com/view/20261215n32791",
    "https://m.news.nate.com/view/20261216n01593"
   ]
  }
 }
};
