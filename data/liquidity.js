// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-17",
 "headline": "미국은 신용 경고와 연준 추가 인상 기대로 돈이 빠지는 국면이다. 한국은 예탁금·신용융자 감소와 외국인 매도로 단기 여건이 약하다.",
 "headlineUS": "미국 흐름 점수는 -0.76으로 최근 5년 하위 10%이고, 신용 경고가 2/4 켜져 있다. 단기는 부정, 중기는 신중이다.",
 "headlineKR": "한국 흐름 점수는 -0.19로 보통이지만, 예탁금 3개월 -14.8%·신용융자 3개월 -23.1%로 개인 자금이 줄고 있다. 단기는 부정, 중기는 신중이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수는 -0.76으로 최근 5년 하위 10% 위치이고, 연준 순유동성은 5.88조 달러(3개월 +0.3%)로 보통이다.",
   "신용 스프레드 1.65%p(3개월 +17bp)와 금융여건지수 3개월 +0.098로 신용 경고 2/4가 켜져 있다 — 과거 이 경우 3개월 안 S&P500 −10% 하락 비율은 28%(그 밖 7%)였다.",
   "시장 심리 9.6은 극도의 공포 구간이다 — 과거 20 미만인 달 뒤 3개월 안에 10% 넘게 더 빠진 경우가 31%였다.",
   "중기를 baseline(부정)보다 한 단계 높게 본 근거: 흐름 점수 하위 3분의 1 구간 뒤에도 다음 12개월 평균 초과수익이 +9.9%로 중간 구간(+13.6%)과 차이가 크지 않았다. 다만 연방기금 선물은 2027년 6월 4.68%까지 인상 경로를 반영한다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금 89.8조원(3개월 -14.8%), 신용융자 24.9조원(3개월 -23.1%)으로 함께 줄었다 — 과거 예탁금 증가 하위 3분의 1 구간 뒤 3개월 코스피 초과수익은 평균 −1.9%였다.",
   "외국인은 60일간 48조3,577억원을 순매도했고, 10일 연속 순매도 중이다.",
   "중기를 baseline(부정)보다 한 단계 높게 본 근거: 흐름 점수 -0.19(하위 42%)는 보통이고, 원/달러는 3개월 -2.3%, 회사채 스프레드는 0.68%p(3개월 -2bp)로 안정적이다. 흐름 점수 중간 구간 뒤 다음 12개월 평균은 +5.0%였다.",
   "한은 기준금리는 3.25%이고, 시장은 1년 안 인상 약 1.4회분을 반영하고 있다."
  ]
 },
 "nextCheck": "코스피 5,104·나스닥 23,357 지지 여부, 12/30 FOMC 의사록, 2027-01-27 FOMC 인상 확률(현재 +25bp 85%)을 확인한다.",
 "sources": [
  "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html",
  "https://admiralmarkets.com/analytics/traders-blog/fomc-minutes-preview-30-december-2026",
  "https://www.ddaily.co.kr/page/view/2026121716390548838"
 ],
 "policyNews": {
  "asOf": "2026-12-17",
  "us": {
   "stance": "매파",
   "note": "연준은 12/9 FOMC에서 기준금리를 0.25%p 올려 4.00~4.25%로 했고, 점도표는 2027년 두 차례 추가 인상을 시사했다. 윌리엄스 뉴욕연은 총재는 12/15 물가를 잡으려면 추가 인상이 필요하다고 말했다.",
   "sources": [
    "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html",
    "https://theintelligent.us/economy/2026/fed-officials-signal-resolve-tackle-stubborn-inflation",
    "https://admiralmarkets.com/analytics/traders-blog/fomc-minutes-preview-30-december-2026",
    "https://bloomberg.com/news/articles/2026-12-15/fed-s-williams-says-more-tightening-needed-to-curb-inflation"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "한국은행은 11/26 금통위에서 기준금리를 3.00%에서 3.25%로 0.25%p 올렸다. 신현송 총재는 12/15 물가안정목표 운영상황 점검 기자설명회를 열었다.",
   "sources": [
    "https://www.bok.or.kr/portal/main/main.do",
    "https://kbthink.com/news-list/view.html?newsId=20261212080003147"
   ]
  }
 }
};
