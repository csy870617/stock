// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-24",
 "headline": "미국은 돈이 빠지는 국면에 신용 경고 2/4가 켜져 있고, 한국은 예탁금·신용융자가 3개월 새 크게 줄어 두 나라 모두 단기 유동성이 약하다.",
 "headlineUS": "흐름 점수 -0.32(최근 5년 하위 33%)로 돈이 빠지는 중이다. 신용 스프레드·금융여건 3개월 악화로 신용 경고 2/4가 켜졌고, 1월 인상 기대가 85%다.",
 "headlineKR": "예탁금(-12.3%)·신용융자(-21.4%)가 3개월 새 크게 줄었다. 과거 이 구간 다음 3개월 코스피 초과수익은 가장 약했다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용 스프레드 1.58%p(3개월 +16bp)와 금융여건지수 -0.438(3개월 +0.082)가 함께 나빠져 신용 경고 2/4가 켜졌다. 과거 이 조합에서 3개월 안 S&P500 -10% 하락 비율은 28%(그 밖 7%)였고, 이 근거로 baseline 신중보다 낮게 본다.",
   "흐름 점수 -0.32는 최근 5년 하위 33%다. 과거 하위 3분의 1 다음 12개월 평균 초과수익은 +9.9%로 세 구간 중 가장 낮았다.",
   "달러인덱스는 106.35(3개월 +5.2%)로 유동성을 빨아들이는 쪽이다. 연준 순유동성은 5.89조 달러(3개월 +0.4%)로 보합이다.",
   "연방기금금리 선물은 1월 +25bp 85%, 4월까지 +50bp 95%를 반영해 긴축 경로가 이어진다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금은 88.6조원으로 3개월 새 -12.3% 줄었다. 과거 하위 3분의 1 구간 다음 3개월 코스피 평균 초과수익은 -1.9%였다. 이 근거로 baseline 우호보다 낮게 본다.",
   "신용융자도 25.5조원으로 3개월 새 -21.4% 줄어 개인 레버리지 자금이 빠졌다.",
   "외국인 순매수는 -50.2조원이고, 코스피 60일 외국인 순매도는 46조원대다.",
   "원/달러 1335원(3개월 -2%)과 회사채 스프레드 0.68%p(3개월 -2bp)는 보통 이상이다. 흐름 점수 -0.14는 5년 중 하위 42%로 중간권이다."
  ]
 },
 "nextCheck": "코스피 5,198 지지 여부와 예탁금 흐름, 1/8 고용보고서, 1/13 CPI, 1/26~27 FOMC를 본다.",
 "sources": [
  "https://www.tokenpost.com/news/investing/81425",
  "https://babypips.com/news/daily-financial-forex-market-recap-2026-12-23",
  "https://swingfolio.com/daily/us/2026-12-23/afternoon",
  "https://hcjournal.com/kospi-close-20261223/"
 ],
 "policyNews": {
  "asOf": "2026-12-24",
  "us": {
   "stance": "매파",
   "note": "연준은 12/9 FOMC에서 만장일치로 25bp 올려 4.00~4.25%로 정했고, 점도표는 2027년 2회 이상 추가 인상을 시사했다. 윌리엄스 뉴욕연은 총재는 내년 추가 긴축이 적절하다고 했고, 해먹 클리블랜드 연은 총재는 인플레이션을 2%로 되돌려야 한다면서도 추가 인상을 미리 약속하는 데는 신중했다.",
   "sources": [
    "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html",
    "https://www.chase.com/personal/investments/learning-and-insights/article/december-2026-federal-reserve-raises-rates-25-basis-points",
    "https://www.ey.com/en_us/insights/strategy/macroeconomics/fomc-meeting",
    "https://www.bloomberg.com/news/articles/2026-12-15/fed-s-williams-says-more-tightening-needed-to-curb-inflation"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "신현송 총재는 12/11 '주요국과 반드시 같은 속도로 금리를 올릴 필요는 없다'며 연속 인상으로 정책 재량을 확보했다고 밝혔다. 이는 긴축 속도 조절 시사로 해석됐다. 기준금리 3.25%에서 시장은 1년 안 인상 약 1.4회분을 반영하고 있다.",
   "sources": [
    "https://www.newspim.com/news/view/20261211000994",
    "https://biz.newdaily.co.kr/site/data/html/2026/12/11/2026121150280.html"
   ]
  }
 }
};
