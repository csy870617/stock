// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-04",
 "headline": "미국은 돈의 흐름이 5년 하위 15%에 12/9 금리 인상 기대가 겹치고, 한국은 예탁금·신용융자가 3개월 새 크게 줄어든 가운데 12/4 코스피가 5% 급락해 두 나라 모두 단기 유동성은 부정이다.",
 "headlineUS": "흐름 점수 -0.66으로 5년 하위 15% 위치이고, 연준 12/9 인상 89%가 반영돼 단기 부정이다. 신용 스프레드는 보통이어서 중기는 신중으로 본다.",
 "headlineKR": "투자자예탁금 3개월 -10.3%, 신용융자 -27%로 단기 자금 유입 지표가 약하고 12/4 외국인이 다시 순매도했다. 흐름 점수는 5년 중 43% 위치의 보통이라 중기는 신중이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수 -0.66으로 최근 5년 하위 15% 위치이며, 이 구간의 다음 12개월 평균 초과수익은 상위 구간보다 낮았다.",
   "금융여건지수 -0.407로 3개월 +0.136 악화돼 신용 경고 4개 중 1개가 켜졌다.",
   "달러인덱스 105.25로 3개월 +6.1% 올라 약 20개월 고점이고 유동성을 빨아들이는 쪽이며, 연준 순유동성 5.77조 달러(3개월 +0.1%)와 신용 스프레드 1.55%p(3개월 -3bp)는 보통이다.",
   "금리 선물은 12/9 인상 89%(0.5%p 11%), 2027년 4월까지 기대 금리 4.60%를 반영하고, baseline 중기 부정보다 한 단계 높은 신중은 신용 스프레드 안정에 근거한다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금 91.7조원으로 3개월 -10.3%, 신용융자 24.1조원으로 3개월 -27% 줄어 다음 3개월 성과가 낮았던 하위 구간 쪽이며, baseline 단기 신중보다 한 단계 낮게 본 근거다.",
   "12/4 외국인 코스피 -9,895억원 순매도로 5거래일 순매수를 멈췄고, 외국인 순매수 3개월 누적은 -47.9조원으로 빠지는 쪽이다.",
   "원/달러 1,322원(3개월 -2.4%)으로 원화 강세가 자금 유입 쪽이고 회사채 스프레드 0.68%p(3개월 -2bp)는 보통이다.",
   "흐름 점수 -0.11(5년 중 43% 위치)로 중간 구간이어서 baseline 중기 부정과 달리 신중으로 둔다. 시장 심리는 17.1로 극도의 공포 구간이다."
  ]
 },
 "nextCheck": "12/4 밤 미국 11월 고용보고서(예상 비농업 +8.6만 명·실업률 4.1%)와 12/9 FOMC 인상 폭·점도표, 오픈AI 매출 보도 뒤 반도체 대형주와 코스피 5,103 지지 여부를 확인한다.",
 "sources": [
  "https://www.cnbc.com/2026/12/03/jobs-report-november-2026-expectation.html",
  "https://www.bloomberg.com/news/articles/2026-12-04/openai-is-falling-behind-internal-revenue-target-wsj-says",
  "https://www.seoul.co.kr/news/economy/securities/2026/12/04/20261204500201",
  "https://www.fxstreet.com/news/gold-soars-as-bitcoin-plunges-11-usd-hits-new-20-month-high-202612031945"
 ],
 "policyNews": {
  "asOf": "2026-12-04",
  "us": {
   "stance": "매파",
   "note": "월러 이사는 11/10 연설에서 12월 FOMC 0.25%p 인상에 기울었다고 했고 근원 물가가 높으면 0.5%p도 검토해야 한다고 했다. 베이지북은 에너지·운송·보험·관세 비용 압력 속 완만한 물가 상승을 적었고, 10월 PCE 는 전년 대비 3.8%였다.",
   "sources": [
    "https://www.federalreserve.gov/newsevents/speech/waller20261110a.htm",
    "https://uk.investing.com/news/economy-news/fed-beige-book-shows-slight-growth-sticky-inflation-ahead-of-dec-meeting-5004702",
    "https://particle.news/story/october-pce-shows-sticky-core-inflation-as-markets-price-december-fed-hike"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "한국은행 금통위는 11/26 기준금리를 3.00%에서 3.25%로 올렸다(하반기 세 번째 인상). 신현송 총재는 성장세 강화·물가의 상당 기간 목표 상회·금융안정 위험을 근거로 들었고 황건일·이수형 위원은 동결 의견을 냈다.",
   "sources": [
    "https://www.bok.or.kr/portal/bbs/B0000169/view.do?menuNo=200059&nttId=11067131",
    "https://www.etoday.co.kr/news/view/2653370",
    "https://m.news.nate.com/view/20261126n28334"
   ]
  }
 }
};
