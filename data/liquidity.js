// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-25",
 "headline": "미국은 돈이 빠지는 국면에 신용 경고 2/4와 1월 금리 인상 기대가 겹쳐 있다. 한국은 예탁금·신용융자가 3개월 새 크게 줄어 두 나라 모두 단기 유동성이 약하다.",
 "headlineUS": "흐름 점수 -0.32(최근 5년 하위 33%)로 돈이 빠지는 중이다. 신용 스프레드·금융여건 3개월 변화가 신용 경고 2/4를 켰다.",
 "headlineKR": "흐름 점수는 -0.13으로 보통 구간이다. 다만 검증된 단기 지표인 예탁금(-12.3%)·신용융자(-21.4%)가 3개월 새 크게 줄었다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용 스프레드 1.58%p(3개월 +19bp)와 금융여건지수 -0.438(3개월 +0.082)이 함께 나빠져 신용 경고 2/4가 켜졌다. 과거 이 조건에서 3개월 안 S&P500 -10% 하락 비율은 28%(그 밖 7%)였다. 그래서 baseline(신중)보다 낮게 본다.",
   "흐름 점수 -0.32는 최근 5년 하위 33% 위치로, 과거 하위 3분의 1의 다음 12개월 평균 초과수익은 +9.9%로 가장 낮았다.",
   "연준 순유동성은 5.89조 달러(3개월 +0.4%)로 보통이고 실질 M2는 2.4% 늘었다. 반면 달러인덱스가 3개월 +4.7% 올라 흐름을 깎았다.",
   "11월 근원 PCE가 3.4%까지 올라 선물시장은 1월 +25bp를 85%, 6월까지 누적 +50bp 이상을 반영하고 있다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금은 88.6조원으로 3개월 새 -12.3% 줄었다. 과거 예탁금 감소 하위 3분의 1의 다음 3개월 코스피 평균 초과수익은 -1.9%였다. 그래서 baseline(우호)과 달리 낮게 본다.",
   "신용융자도 25.5조원으로 3개월 -21.4% 줄어, 예탁금과 같은 방향으로 단기 자금 유입이 약하다.",
   "외국인 순매수는 -50.7조원으로 빠지는 흐름이고, 60일 외국인 순매도는 43조8,977억원이다.",
   "원/달러는 1,333원(3개월 -2.5%)으로 들어오는 쪽이고 회사채 스프레드 0.68%p(3개월 -2bp)도 안정적이다. 다만 시장은 1년 안 한은 인상 약 1.3회분을 반영하고 있다."
  ]
 },
 "nextCheck": "28일 거래 재개 뒤 코스피 5,217 지지 여부와 외국인 순매수 전환 여부, 미국 신용 스프레드 추이, 2027-01-27 FOMC 인상 확률(현재 85%)을 확인한다.",
 "sources": [
  "https://gvwire.com/2026/12/23/sticky-us-inflation-keeps-fed-on-track-for-2027-rate-hikes/",
  "https://journalarta.com/en/2026/12/10/fomc-december-2026-fed-rate-hike-dot-plot/",
  "https://finance.yahoo.com/economy/policy/articles/traders-bet-further-fed-rate-134340104.html",
  "https://www.seoulfn.com/news/articleView.html?idxno=646819"
 ],
 "policyNews": {
  "asOf": "2026-12-25",
  "us": {
   "stance": "매파",
   "note": "연준은 12/9 FOMC에서 만장일치로 기준금리를 4.00~4.25%로 올렸다. 올해 두 번째 인상이며, 점도표는 2027년 2회 이상 추가 인상을 시사했다. 12/23 발표된 11월 근원 PCE는 3.4%로 3년 만에 최고였고, 시장은 1월 0.25%p 인상 확률을 약 85%로 본다.",
   "sources": [
    "https://www.chase.com/personal/investments/learning-and-insights/article/december-2026-federal-reserve-raises-rates-25-basis-points",
    "https://www.usbank.com/investing/financial-perspectives/market-news/federal-reserve-interest-rate.html",
    "https://gvwire.com/2026/12/23/sticky-us-inflation-keeps-fed-on-track-for-2027-rate-hikes/",
    "https://journalarta.com/en/2026/12/10/fomc-december-2026-fed-rate-hike-dot-plot/"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "신현송 총재는 12/15 물가안정목표 점검 설명회에서 물가 상승률이 2%에 안정적으로 수렴한다는 확신이 들 때까지 통화정책으로 대응하겠다고 했다. 12/11에는 주요국과 같은 속도로 금리를 올릴 필요는 없다고 했다. 기준금리 3.25%에서 시장은 1년 안 인상 약 1.4회분을 반영한다.",
   "sources": [
    "https://inews24.com/view/2037640",
    "https://biz.sbs.co.kr/amp/article/20000353019",
    "https://www.newspim.com/news/view/20261211000994"
   ]
  }
 }
};
