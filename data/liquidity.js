// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-12",
 "headline": "미국은 돈의 흐름이 5년 하위 12%로 빠지는 가운데 1월 추가 인상이 유력하고, 한국은 예탁금·신용융자 감소에 외국인 대량 매도가 겹쳐 두 나라 모두 단기 부정·중기 신중이다.",
 "headlineUS": "흐름 점수 -0.7(5년 하위 12%)에 달러 강세·금융여건 악화가 겹쳐 단기 부정이다. 흐름 점수 하위 구간에서도 과거 다음 12개월 초과수익은 플러스였던 만큼 중기는 신중으로 본다.",
 "headlineKR": "투자자예탁금 3개월 -12.2%, 신용융자 -23.6%로 개인 자금이 빠지고 외국인 매도가 이어져 단기 부정이다. 흐름 점수는 -0.19로 5년 중 중간(42%) 위치라 중기는 신중이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수 -0.7로 최근 5년 하위 12% 위치이며 금융여건지수는 3개월 +0.116 악화해 신용 경고 1/4가 켜졌다.",
   "달러인덱스가 3개월 +6.4% 올라 유동성 항목에서 '빠짐'으로 분류되고, 연준 순유동성은 5.88조 달러(3개월 +0.3%)로 보통이다.",
   "시장 심리 11로 극도의 공포 구간이며 과거 이 구간 뒤 3개월 안 S&P500 10% 이상 추가 하락 비율이 31%로 baseline(단기 신중)보다 한 단계 낮게 본다.",
   "선물시장은 1/27 FOMC 25bp 인상 83%, 6월까지 기대 금리 4.66%를 반영해 긴축 경로가 이어지는 구도다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금 90.3조원(3개월 -12.2%)과 신용융자 24.5조원(3개월 -23.6%)이 모두 줄어, 과거 다음 3개월 코스피가 약했던 구간에 해당한다.",
   "외국인 순매수 누적 -56.9조원으로 빠지는 흐름이며 코스피에서 외국인은 6일 연속 순매도다.",
   "흐름 점수 -0.19로 5년 중 42% 위치이고 회사채 스프레드 0.68%p(3개월 -2bp)·원/달러 1,325원이 보통이라 중기는 baseline(부정)보다 한 단계 높은 신중으로 본다.",
   "시장 금리는 한국은행 기준금리 3.25%에서 1년 안 약 1.4회 인상을 반영해 금리 부담이 남아 있다."
  ]
 },
 "nextCheck": "코스피가 저항 5,101을 회복하는지·지지 4,587 아래로 내려가는지, 투자자예탁금·신용융자의 감소 속도, 1/27 FOMC 결정을 확인한다.",
 "sources": [
  "https://www.washingtontimes.com/news/2026/dec/11/wall-street-halting-global-sell-oil-prices-drop-ai-stocks-stabilize/",
  "https://www.local10.com/business/2026/12/11/us-stocks-hold-steadier-as-oil-prices-ease-and-ai-stocks-stop-selling-off-at-least-for-now/",
  "https://www.sisajournal-e.com/news/articleView.html?idxno=425744",
  "https://www.ebn.co.kr/news/articleView.html?idxno=1734433"
 ],
 "policyNews": {
  "asOf": "2026-12-12",
  "us": {
   "stance": "매파",
   "note": "FOMC는 12/9 12대 0 만장일치로 기준금리를 0.25%p 올려 4.00~4.25%로 정했고, 점도표는 2027년 최소 두 차례 추가 인상을 시사했다. 워시 의장은 '옳은 방향에 있다'고 밝혔고, 11월 CPI(전년 대비 3.7%) 발표 뒤 1월 추가 인상 확률은 70~80%대로 올랐다.",
   "sources": [
    "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html",
    "https://www.chase.com/personal/investments/learning-and-insights/article/december-2026-federal-reserve-raises-rates-25-basis-points",
    "https://finance.yahoo.com/economy/live/fed-meeting-live-updates-federal-reserve-meets-for-final-interest-rate-decision-of-2026-with-dot-plot-in-focus-153511028.html",
    "https://news.kalshi.com/p/fed-interest-rate-odds-january-hike-chances-surge-to-70-after-december-increase"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "신현송 총재는 12/8 물가 상승률이 2%로 수렴한다고 확신할 때까지 긴축 기조를 유지하겠다고 했다. 권민수 부총재는 12/10 한·미 금리차가 1%p로 벌어진 가운데 미국 긴축의 국내 시장 영향을 경계감을 갖고 점검하겠다고 밝혔다.",
   "sources": [
    "https://www.wowtv.co.kr/NewsCenter/News/Read?articleId=A202612100066",
    "https://m.news.nate.com/view/20261210n03242",
    "https://m.news.nate.com/view/20261208n34017"
   ]
  }
 }
};
