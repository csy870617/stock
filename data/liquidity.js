// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-23",
 "headline": "미국은 돈의 흐름이 빠지는 중(최근 5년 중 35%)이고 신용 경고 2/4가 켜져 있으며, 한국은 예탁금·신용융자가 3개월 새 크게 줄어 두 나라 모두 단기 유동성이 약하다. 한국은 외국인이 14거래일 만에 순매수로 돌아섰다.",
 "headlineUS": "흐름 점수 -0.32로 최근 5년 중 35% 위치(빠지는 중)이고, 신용 스프레드·금융여건 3개월 악화로 신용 경고가 2/4 켜져 있다. 연준의 1월 인상 기대는 83%다.",
 "headlineKR": "흐름 점수는 -0.17로 보통이지만 투자자예탁금과 신용융자가 3개월 새 각각 -11.2%·-22.2% 줄었다. 외국인은 12/23 14거래일 만에 순매수했으나 3개월 합은 -50.2조원이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용 스프레드가 1.56%p로 3개월 새 +14bp, 금융여건지수가 -0.433으로 3개월 새 +0.098 악화해 신용 경고가 2/4 켜졌다. 과거 이 조건에서 3개월 안 S&P500 -10% 하락 비율은 28%로 그 밖의 7%보다 높았다. baseline 단기 신중보다 한 단계 낮게 본 근거다.",
   "흐름 점수 -0.32는 최근 5년 중 35% 위치(빠지는 중)다. 하위 구간이지만 극단은 아니라 baseline 중기 부정보다 한 단계 높은 신중으로 봤다.",
   "달러인덱스가 3개월 +5.1%로 오르며 유동성을 빼는 쪽에 있고, 연준 순유동성은 5.89조 달러(3개월 +0.4%)로 보통이다. 실질 M2 증가율 +2.4%는 들어오는 쪽이다.",
   "연방기금금리 선물은 1/27 FOMC 인상을 83% 반영한다. 12/22 의회의 대중국 반도체 수출통제법 통과와 엔비디아 신용등급 하향으로 반도체주가 약해졌다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금이 87.2조원으로 3개월 새 -11.2%, 신용융자가 25.4조원으로 -22.2% 줄었다. 두 지표의 3개월 변화는 다음 3개월 코스피를 설명한 검증 통과 지표이고 지금은 줄어드는 쪽이다. baseline 단기 우호와 다르게 본 근거다.",
   "외국인은 3개월(63거래일) 동안 코스피에서 약 50.2조원을 순매도했고, 12/23 +100억원으로 14거래일 만에 매수로 돌아섰다. 기관은 미래대응기금 여유자금 운용 개시와 함께 9,547억원을 사 8거래일 연속 순매수했다.",
   "원/달러는 3개월 새 -0.8%로 보통이고 회사채 스프레드는 0.68%p(3개월 -2bp)로 안정적이다. 흐름 점수 -0.17(5년 중 42%)이 보통이라 baseline 중기 부정보다 한 단계 높게 봤다."
  ]
 },
 "nextCheck": "코스피 지지 5,198·저항 5,529, 외국인 순매수가 이어지는지, 반도체 수출통제법 대통령 서명 여부, 예탁금·신용융자 반등 여부, 2027-01-27 FOMC 인상 여부를 확인한다.",
 "sources": [
  "https://ajunews.com/view/20261223154832999",
  "https://news.sbs.co.kr/news/endPage.do?news_id=N1008907192",
  "https://finance.yahoo.com/technology/ai/articles/p-500-nasdaq-futures-slip-101249536.html",
  "https://www.cnbc.com/2026/12/22/asml-us-export-chip-rules-match-act-china.html",
  "https://finance.yahoo.com/economy/policy/articles/fed-williams-says-more-rate-200000012.html"
 ],
 "policyNews": {
  "asOf": "2026-12-22",
  "us": {
   "stance": "매파",
   "note": "연준은 12/9 FOMC에서 만장일치로 기준금리를 0.25%p 올려 4.00~4.25%로 정했고, 점도표는 2027년 추가 인상을 시사했다. 윌리엄스 뉴욕연은 총재는 추가 인상이 필요하다고 말했고, 11월 PPI가 예상을 웃돌면서 1월 인상 확률은 80%대로 반영됐다.",
   "sources": [
    "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html",
    "https://journalarta.com/en/2026/12/10/fomc-december-2026-fed-rate-hike-dot-plot/",
    "https://finance.yahoo.com/economy/policy/articles/fed-williams-says-more-rate-200000012.html",
    "https://finance.yahoo.com/economy/policy/article/ppi-hotter-than-expected-wholesale-inflation-keeps-fed-rate-hike-in-play-for-january-152942880.html"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "신현송 총재는 12/15 물가안정목표 점검 설명회에서 물가가 상당 기간 목표를 웃돌 것으로 보고 내년 물가 전망을 2.3%에서 2.4%로 올렸으며, 물가 안정 확신이 들 때까지 대응한다고 밝혔다. 기준금리는 11/26 올린 3.25%다.",
   "sources": [
    "https://www.segye.com/newsView/20261215511213",
    "https://m.news.nate.com/view/20261216n01593",
    "https://www.fnnews.com/news/202611261218165676"
   ]
  }
 }
};
