// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-28",
 "headline": "미국은 돈이 빠지는 국면에 신용 경고 2/4와 1월 금리 인상 기대가 겹쳐 있다. 한국은 예탁금·신용융자가 3개월 새 크게 줄었고 28일 반도체 수출통제 우려로 코스피가 2% 넘게 내려, 두 나라 모두 단기 유동성이 약하다.",
 "headlineUS": "흐름 점수 -0.34(최근 5년 하위 32%)로 돈이 빠지는 중이다. 신용 스프레드·금융여건 3개월 변화가 신용 경고 2/4를 켰다.",
 "headlineKR": "흐름 점수는 -0.20으로 보통 구간이다. 다만 검증된 단기 지표인 예탁금(-13.4%)·신용융자(-21.0%)가 3개월 새 크게 줄었다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용 스프레드 1.58%p(3개월 +19bp)와 금융여건지수 -0.438(3개월 +0.082)이 함께 나빠져 신용 경고 2/4가 켜졌다. 과거 이 조건에서 3개월 안 S&P500 -10% 하락 비율은 28%(그 밖 7%)였다. 그래서 baseline(신중)보다 낮게 본다.",
   "흐름 점수 -0.34는 최근 5년 하위 32% 위치로, 과거 하위 3분의 1의 다음 12개월 평균 초과수익은 +9.9%로 가장 낮았다.",
   "연준 순유동성은 5.89조 달러(3개월 +0.4%)로 보통이고 실질 M2는 2.4% 늘었다. 반면 달러인덱스가 3개월 +5.2% 올라 흐름을 깎았다.",
   "11월 근원 PCE 3.4% 뒤 선물시장은 2027-01-27 FOMC 인상 확률을 83%로 반영하고 있다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금은 88.1조원으로 3개월 새 -13.4% 줄었다. 과거 예탁금 감소 하위 3분의 1의 다음 3개월 코스피 평균 초과수익은 -1.9%였다. 그래서 baseline(우호)과 달리 낮게 본다.",
   "신용융자도 25.6조원으로 3개월 -21.0% 줄어, 예탁금과 같은 방향으로 단기 자금 유입이 약하다.",
   "외국인 순매수는 최근 3개월 -49.6조원으로 빠지는 흐름이다. 28일엔 외국인(+5,321억원)·기관(+1조7,062억원)이 사고 개인이 2조1,825억원을 팔았다.",
   "원/달러는 1,341원(3개월 -1.0%)으로 보통이고 회사채 스프레드 0.68%p(3개월 -2bp)도 안정적이다. 시장은 1년 평균 기준금리 3.58%(현재 3.25%)로 인상 약 1.3회분을 반영하고 있다."
  ]
 },
 "nextCheck": "코스피 4,862 지지 여부와 외국인 순매수 지속 여부, 12/31 만료되는 미국의 중국 공장 장비 반입 허가 연장 여부, 미국 신용 스프레드 추이, 2027-01-27 FOMC 인상 확률(현재 83%)을 확인한다.",
 "sources": [
  "https://gvwire.com/2026/12/23/sticky-us-inflation-keeps-fed-on-track-for-2027-rate-hikes/",
  "https://journalarta.com/en/2026/12/10/fomc-december-2026-fed-rate-hike-dot-plot/",
  "https://finance.yahoo.com/economy/policy/articles/traders-bet-further-fed-rate-134340104.html",
  "https://www.fnnews.com/news/202612281553229969"
 ],
 "policyNews": {
  "asOf": "2026-12-28",
  "us": {
   "stance": "매파",
   "note": "연준은 12/9 FOMC에서 만장일치로 기준금리를 4.00~4.25%로 올렸다. 올해 두 번째 인상이며, 점도표는 2027년 2회 이상 추가 인상을 시사했다. 12/23 발표된 11월 근원 PCE는 3.4%로 3년 만에 최고였고, 선물시장은 1월 0.25%p 인상 확률을 약 83%로 본다.",
   "sources": [
    "https://www.chase.com/personal/investments/learning-and-insights/article/december-2026-federal-reserve-raises-rates-25-basis-points",
    "https://www.usbank.com/investing/financial-perspectives/market-news/federal-reserve-interest-rate.html",
    "https://gvwire.com/2026/12/23/sticky-us-inflation-keeps-fed-on-track-for-2027-rate-hikes/",
    "https://journalarta.com/en/2026/12/10/fomc-december-2026-fed-rate-hike-dot-plot/"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "신현송 총재는 12/15 물가안정목표 점검 설명회에서 소비자물가가 상당 기간 목표 2%를 웃돌 것으로 보고, 2%에 안정적으로 수렴한다는 확신이 들 때까지 대응하겠다고 했다. 한은은 7·8·11월 세 차례 올려 기준금리가 3.25%이고, 시장은 1년 안 인상 약 1.3회분을 반영한다.",
   "sources": [
    "https://inews24.com/view/2037640",
    "https://biz.sbs.co.kr/amp/article/20000353019",
    "https://www.mt.co.kr/en/economy/2026/12/15/2026121515575794704"
   ]
  }
 }
};
