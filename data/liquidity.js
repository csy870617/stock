// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2027-01-01",
 "headline": "두 나라 모두 단기 유동성은 위축 쪽이고, 중기 흐름 점수는 최근 5년의 중간 부근이다.",
 "headlineUS": "신용 경고 4개 중 2개가 켜졌고 1월 추가 인상도 금리 선물에 대부분 반영돼 단기 여건은 빡빡하다. 중기는 순유동성 증가와 달러 강세가 맞서 중간 수준이다.",
 "headlineKR": "투자자예탁금과 신용융자가 3개월 새 크게 줄어 단기 자금 여건이 약하다. 중기는 흐름 점수가 중간 부근이고 연준 순유동성 증가가 부담을 일부 덜어 준다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용 스프레드가 1.59%p로 3개월 새 12bp 벌어지고 금융여건지수도 0.048 올라 신용 경고 2/4가 켜졌다. 과거 2개 이상 켜졌을 때 3개월 안 S&P500 10% 하락 빈도는 28%로 그 밖의 7%보다 높았다.",
   "금리 선물은 1월 27일 0.25%p 인상을 90% 반영하고 미 10년물 금리는 5.20%여서, 단기 등급을 baseline(신중)보다 낮게 본다.",
   "흐름 점수는 -0.15로 최근 5년 중 하위 52% 위치의 중간 수준이어서, 중기 등급은 baseline(부정)보다 높은 신중으로 본다.",
   "연준 순유동성은 5.85조 달러로 3개월 새 1.2% 늘었지만 달러인덱스가 107.44로 5.2% 올라 효과가 엇갈린다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금이 87.2조원으로 3개월 새 16.6% 줄었다. 과거 예탁금 변화가 하위 3분의 1이던 때 다음 3개월 코스피 초과수익은 평균 -1.9%였다.",
   "신용융자도 25.8조원으로 3개월 새 20.4% 줄어 개인 자금의 위축이 함께 나타난다.",
   "외국인은 최근 20일 코스피에서 12조5,801억원, 60일 41조9,756억원을 순매도했다.",
   "흐름 점수 -0.12는 최근 5년 중 하위 45% 위치로 중간권이고 연준 순유동성도 1.2% 늘어, 중기 등급은 baseline(부정)보다 높은 신중으로 본다."
  ]
 },
 "nextCheck": "1월 8일 미국 12월 고용보고서와 1월 26~27일 FOMC, 한국은 투자자예탁금 감소세와 외국인 순매도가 이어지는지가 다음 확인 지점이다.",
 "sources": [
  "https://ndaq.com/market-close-thursday-december-31-2026/",
  "https://www.sentv.co.kr/article/view/sentv202612300141",
  "https://qz.com/fed-minutes-december-quarter-point-hike-half-point-123026",
  "https://www.simianx.ai/stories/december-fed-minutes-is-a-january-2027-rate-hike-coming"
 ],
 "policyNews": {
  "asOf": "2027-01-01",
  "us": {
   "stance": "매파",
   "note": "연준은 12월 8~9일 FOMC에서 12대 0으로 0.25%p를 올려 기준금리를 4.00~4.25%로 높였다. 12월 30일 공개된 의사록에서 거의 모든 참석자가 추가 인상을 적절하다고 봤고, 두어 명은 0.5%p 인상에도 일리가 있다고 했다.",
   "sources": [
    "https://qz.com/fed-minutes-december-quarter-point-hike-half-point-123026",
    "https://trendandticker.com/news/markets/capital-markets/2026-12-30/fed-minutes-december-every-participant-backed-hike-inflation-stalled",
    "https://political.org/2026/12/30/fed-minutes-almost-all-officials-see-more-rate-hikes-ahead-a-couple-open-to-bigger-moves/"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "한국은행은 11월 기준금리를 0.25%p 올려 3.25%로 높였고, 2027년 통화신용정책 운영방향에서 물가가 상당 기간 목표 2%를 웃돌 것으로 봤다. 추가 긴축에 무게가 실렸다는 해석과 '인상' 문구가 빠져 긴축 기조가 완화됐다는 해석이 엇갈린다.",
   "sources": [
    "https://www.fnnews.com/news/202612241615126898",
    "https://m.news.nate.com/view/20261227n05404",
    "https://m.news.nate.com/view/20261127n27656"
   ]
  }
 }
};
