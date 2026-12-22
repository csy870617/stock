// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-22",
 "headline": "미국은 돈의 흐름이 최근 5년 하위 12%로 빠지는 중이고 신용 경고가 켜져 있으며, 한국은 예탁금·신용융자가 3개월 새 크게 줄고 외국인 순매도가 13거래일째 이어져 두 나라 모두 단기 유동성이 약하다.",
 "headlineUS": "흐름 점수 -0.72로 최근 5년 하위 12%에 있고, 신용 스프레드·금융여건 악화로 신용 경고가 2/4 켜져 있다. 연준의 1월 인상 기대가 85%로 금리 부담도 크다.",
 "headlineKR": "흐름 점수는 -0.14로 중간이지만, 투자자예탁금과 신용융자가 3개월 새 각각 -13.3%·-21.9% 줄었다. 원화 강세는 우호적이나 외국인이 13거래일 연속 순매도했다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "부정",
  "drivers": [
   "신용 스프레드가 1.57%p로 3개월 새 +17bp, 금융여건지수가 -0.433으로 3개월 새 +0.098 악화해 신용 경고가 2/4 켜졌다. 과거 이 조건에서 3개월 안 S&P500 -10% 하락 비율은 28%로, 그 밖의 7%보다 높았다. baseline 단기 신중보다 한 단계 낮게 본 근거다.",
   "흐름 점수 -0.72(최근 5년 하위 12%)는 과거 하위 3분의 1 구간이다. 이 구간의 다음 12개월 초과수익 평균은 +9.9%로 상위 구간(+14.6%)보다 낮았다.",
   "달러인덱스가 3개월 +5.8%로 오르며 유동성을 빼는 쪽에 있다. 연준 순유동성은 5.89조 달러(3개월 +0.4%)로 보통 수준이다.",
   "연방기금금리 선물은 1월 +25bp를 85%, 6월까지 누적 약 +58bp를 반영한다. 미 10년물은 5%대다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금이 85.3조원으로 3개월 새 -13.3%, 신용융자가 25.4조원으로 -21.9% 줄었다. 과거 두 지표가 하위 3분의 1일 때 다음 3개월 코스피 초과수익이 낮았다. baseline 단기 우호와 다르게 본 근거다.",
   "외국인은 60일 동안 코스피에서 약 49.8조원을 순매도했고, 12/22 하루 1조1,356억원을 팔아 13거래일 연속 매도했다. 미국 하원의 대중국 반도체 수출통제법 가결이 반도체 대형주 매도를 키웠다.",
   "원/달러는 3개월 새 -2.6%로 원화가 강해졌고, 회사채 스프레드는 0.68%p(3개월 -2bp)로 안정적이다. 흐름 점수 -0.13(하위 43%)이 중간 수준이라 baseline 중기 부정보다 한 단계 높게 봤다."
  ]
 },
 "nextCheck": "코스피 지지 5,162와 저항 5,557, 외국인 연속 순매도가 멈추는지, 반도체 수출통제법 서명과 장비 유지보수 적용 범위, 예탁금·신용융자 반등 여부, 2027-01-27 FOMC 인상 여부를 확인한다.",
 "sources": [
  "https://www.hankyung.com/article/2026122257466",
  "https://kr.investing.com/news/stock-market-news/article-2216713",
  "https://www.cp24.com/news/money/2026/12/21/us-stocks-roll-to-another-gain-and-wall-streets-longest-winning-streak-since-october/",
  "https://finance.yahoo.com/economy/policy/articles/fed-williams-says-more-rate-200000012.html",
  "https://finance.yahoo.com/economy/policy/article/ppi-hotter-than-expected-wholesale-inflation-keeps-fed-rate-hike-in-play-for-january-152942880.html"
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
