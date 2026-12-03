// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-03",
 "headline": "미국은 돈의 흐름이 5년 하위 15%에 금리 인상 기대가 겹치고, 한국은 예탁금·신용융자가 3개월 새 크게 줄어 두 나라 모두 단기 유동성은 부정이다.",
 "headlineUS": "흐름 점수 -0.67로 5년 하위 15% 위치이고, 연준 12/9 인상이 사실상 반영돼 단기 부정이다. 신용 스프레드는 보통이어서 중기는 신중으로 본다.",
 "headlineKR": "투자자예탁금 3개월 -8.9%, 신용융자 -26.8%로 단기 자금 유입 지표가 약하다. 흐름 점수는 5년 중 48% 위치의 보통이라 중기는 신중이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수 -0.67로 최근 5년 하위 15% 위치이며, 이 구간의 다음 12개월 평균 초과수익은 상위 구간보다 낮았다(+9.9% 대 +14.6%).",
   "금융여건지수 -0.407로 3개월 +0.136 악화돼 신용 경고 4개 중 1개가 켜졌다.",
   "달러인덱스 105.05로 3개월 +6.1% 올라 유동성을 빨아들이는 쪽이고, 연준 순유동성 5.77조 달러(3개월 +0.1%)와 신용 스프레드 1.56%p(3개월 -2bp)는 보통이다.",
   "금리 선물은 12/9 인상 90%, 2027년 4월까지 기대 금리 4.62%를 반영해 baseline 중기 부정보다 한 단계 높은 신중은 신용 스프레드 안정에 근거한다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금 89.4조원으로 3개월 -8.9%, 신용융자 24.1조원으로 3개월 -26.8% 줄어 다음 3개월 성과가 낮았던 하위 구간 쪽이며, baseline 단기 신중보다 한 단계 낮게 본 근거다.",
   "외국인 순매수 누적 -48.8조원으로 빠지는 쪽이지만 최근 5일은 외국인 +67,479억원 순매수로 돌아섰다.",
   "원/달러 1,318원(3개월 -3%)으로 원화 강세가 자금 유입 쪽이고 회사채 스프레드 0.68%p(3개월 -2bp)는 보통이다.",
   "흐름 점수 -0.07(5년 중 48% 위치)로 중간 구간이어서 baseline 중기 매우 부정과 달리 신중으로 둔다."
  ]
 },
 "nextCheck": "12/4 미국 11월 고용보고서(예상 비농업 +9만 명)와 12/9 FOMC 인상 폭·점도표, 코스피 5,504 지지 여부를 확인한다.",
 "sources": [
  "https://foxbusiness.com/economy/jobless-claims-plunge-lowest-level-since-1969",
  "https://www.abnamro.com/research/en/our-research/fomc-preview-decembers-hike-should-be-the-last",
  "https://thestreet.com/fed/fed-december-interest-rate-decision-november-jobs-report",
  "https://www.businesskorea.co.kr/news/articleView.html?idxno=282853"
 ],
 "policyNews": {
  "asOf": "2026-12-03",
  "us": {
   "stance": "매파",
   "note": "CME FedWatch 기준 시장은 12/9 FOMC 25bp 인상을 93.5%, 50bp 인상을 6.5%로 반영한다. 월러 이사는 12월 50bp 인상이 'probably necessary'라고 했고 윌리엄스 뉴욕연은 총재는 점진적 인상을 선호했다.",
   "sources": [
    "https://foxbusiness.com/economy/jobless-claims-plunge-lowest-level-since-1969",
    "https://www.chase.com/personal/investments/learning-and-insights/article/will-the-federal-reserve-hike-rates-at-december-2026-fomc-meeting",
    "https://thestreet.com/fed/fed-december-interest-rate-decision-november-jobs-report"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "한국은행 금통위는 11/26 기준금리를 3.00%에서 3.25%로 올렸다(올해 세 번째, 동결 소수의견 2명). 반도체 수출 호조로 성장률 전망을 내년 4.1%로 올렸고, 6개월 뒤 금리 전망 점 21개 중 15개가 3.50% 이상이다.",
   "sources": [
    "https://www.news1.kr/economy/trend/6366779",
    "https://www.fntimes.com/html/view.php?ud=202611261110132637179ad43907_18",
    "https://www.seoul.co.kr/news/economy/finance/2026/11/26/20261126500036"
   ]
  }
 }
};
