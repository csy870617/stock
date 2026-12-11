// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-11",
 "headline": "미국은 돈의 흐름이 5년 하위 15%로 빠지는 가운데 AI 자금 조달 우려로 주가가 급락했고, 한국은 예탁금·신용융자 감소에 외국인 대량 매도가 겹쳐 두 나라 모두 단기 부정·중기 신중이다.",
 "headlineUS": "흐름 점수 -0.64(5년 하위 15%)로 돈이 많이 빠지는 중이고, 연준은 12/9 인상 뒤 추가 인상을 시사했다(1/27 인상 확률 69%). 금융여건 신용 경고 1개가 켜져 단기 부정, 12개월 시계는 신중이다.",
 "headlineKR": "투자자예탁금 3개월 -12.2%·신용융자 -23.6%로 개인 자금이 빠지고, 외국인은 12/11 하루 2조7,105억원을 순매도했다. 한은도 긴축 기조를 유지해 단기 부정·중기 신중이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수 -0.64로 5년 중 하위 15% 위치이며, 과거 하위 3분의 1 구간의 다음 12개월 평균 초과수익은 세 구간 중 가장 낮았다.",
   "금융여건지수 3개월 +0.116 악화로 신용 경고 1/4가 켜졌고, 시장 심리 10.4 극도의 공포는 과거 3개월 안 10% 추가 하락 비율이 31%였던 구간이다.",
   "연준 순유동성 5.88조 달러(3개월 +0.3%)와 신용 스프레드 1.57%p(3개월 +2bp)는 보통 수준이다.",
   "달러인덱스가 105.67로 52주 최고(3개월 +6.6%)이고, 연방기금 선물은 2027년 6월 기대 금리 4.64%로 추가 인상 두 차례를 반영한다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금 90.3조원으로 3개월 -12.2% 줄어, 과거 예탁금 감소 하위 3분의 1 구간의 다음 3개월 평균 코스피 초과수익은 -1.9%였다.",
   "신용융자 24.5조원으로 3개월 -23.6% 감소해 개인 레버리지 자금이 빠지는 중이다.",
   "코스피 외국인은 12/11 2조7,105억원 순매도로 6거래일 연속 매도했고, 최근 63거래일 순매도 합은 57조원이다.",
   "흐름 점수 -0.19(5년 중 42%)로 보통이고, 원/달러 1,326원·회사채 스프레드 0.68%p도 보통 범위다."
  ]
 },
 "nextCheck": "코스피 4,587·나스닥 22,513 지지 여부, 외국인 순매도 지속 여부, AI 데이터센터 자금 조달 소식, 2027-01-27 연준 회의(선물 +25bp 69%)를 확인한다.",
 "sources": [
  "https://www.hankyung.com/article/2026121146746",
  "https://www.washingtonpost.com/business/2026/12/10/stock-indexes-tumble-3-amid-concerns-about-inflation-ai/",
  "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html",
  "https://www.sisajournal-e.com/news/articleView.html?idxno=425744"
 ],
 "policyNews": {
  "asOf": "2026-12-11",
  "us": {
   "stance": "매파",
   "note": "FOMC는 12/9 12대 0으로 기준금리를 0.25%p 올려 4.00~4.25%로 정했고, 점도표의 2027년 말 중간값을 4.6%(9월 4.1%)로 높였다. 워시 의장은 추가 조치가 필요하다고 밝혔다.",
   "sources": [
    "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html",
    "https://www.chase.com/personal/investments/learning-and-insights/article/december-2026-federal-reserve-raises-rates-25-basis-points"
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
