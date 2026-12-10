// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-10",
 "headline": "미국은 돈의 흐름이 5년 하위 17%로 빠지는 중이고 연준이 추가 인상을 시사했다. 한국은 예탁금·신용융자 감소와 외국인 매도가 겹쳐 두 나라 모두 단기 부정·중기 신중이다.",
 "headlineUS": "흐름 점수 -0.6(5년 하위 17%)에 금융여건 신용 경고 1/4가 켜졌다. 연준은 2027년 두 차례 추가 인상을 점도표로 제시해 단기 부정·중기 신중이다.",
 "headlineKR": "흐름 점수는 -0.11로 보통이다. 다만 예탁금(3개월 -5.8%)·신용융자(3개월 -24.5%)가 함께 줄고 외국인 매도가 이어져 단기 부정·중기 신중이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수 -0.6으로 최근 5년 하위 17% 위치이며, 금융여건지수가 3개월 +0.116 악화돼 신용 경고 4개 중 1개가 켜졌다 — baseline(단기 신중)보다 한 단계 낮게 본 근거다.",
   "달러인덱스가 3개월 +5.9% 올라 돈의 흐름에서 빠지는 쪽으로 잡혔고, 연준 순유동성은 5.77조 달러(3개월 +0.1%)로 보통이다.",
   "연방기금금리 선물은 1월 +25bp 확률 74%, 6월까지 4.68%를 반영해 추가 긴축 경로가 이어진다.",
   "신용 스프레드는 1.55%p(3개월 -2bp)로 안정적이고, 흐름 점수 하위 3분의 1에서도 다음 12개월 평균 초과수익은 +9.9%여서 중기는 baseline(부정)보다 한 단계 높은 신중으로 본다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금 91.3조원(3개월 -5.8%)·신용융자 24.4조원(3개월 -24.5%)이 함께 줄었다. 검증상 이는 다음 3개월 코스피가 약했던 쪽이어서 baseline(단기 신중)보다 낮게 본다.",
   "외국인 순매수는 -54.6조원으로 빠지는 쪽이고, 코스피 60일 외국인 순매도는 49조원을 넘었다.",
   "흐름 점수 -0.11(5년 하위 43%)로 보통이고 회사채 스프레드 0.68%p(3개월 -2bp)가 안정적이어서, 중기는 baseline(부정)보다 높은 신중이다.",
   "한은 기준금리 3.25%에 1년 인상 약 1.5회분이 반영됐고, 한미 금리차는 1%p로 다시 벌어졌다."
  ]
 },
 "nextCheck": "미국 11월 CPI(12/10 미국 시간)와 셧다운 여부, 코스피 5,281 지지와 나스닥 24,175 저항, 예탁금·신용융자의 다음 달 변화를 확인한다.",
 "sources": [
  "https://stocknow.ai/en/breaking-news/n774ghs3a5wkene9zjaqtrv9/newsquawk-daily-european-opening-news-10th-december-2026",
  "https://finance.yahoo.com/economy/live/fed-meeting-live-updates-federal-reserve-meets-for-final-interest-rate-decision-of-2026-with-dot-plot-in-focus-153511028.html",
  "https://www.thenationalnews.com/business/economy/2026/12/09/federal-reserve-rate-decision/",
  "https://www.fxbrokertrust.com/insights/fed-hikes-25bp-to-400425-dot-plot-signals-two-more-rises-in-2027"
 ],
 "policyNews": {
  "asOf": "2026-12-10",
  "us": {
   "stance": "매파",
   "note": "연준은 12/9 만장일치로 기준금리를 25bp 올려 4.00~4.25%로 만들었고, 2027년 말 점도표 중간값을 4.1%에서 4.6%로 높였다(9명 4.5%, 8명 4.75%). 워시 의장은 이번 인상을 '완화적 정책 철회의 두 번째 단계'라고 표현하면서도 인플레이션이 악화되고 있지는 않다고 평가했다.",
   "sources": [
    "https://seekingalpha.com/article/4976555-feds-interest-rate-decision-december-9-2026",
    "https://www.thenationalnews.com/business/economy/2026/12/09/federal-reserve-rate-decision/",
    "https://www.vlsi.kr/en/fomc-december-2026-en/",
    "https://news.futunn.com/en/post/1006986516/december-fomc-hawkish-dot-plot-waller-dovish"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "한은은 11/26 기준금리를 3.00%에서 3.25%로 올렸다(올해 세 번째 인상). 권민수 부총재는 12/10 시장상황 점검회의에서 미 통화정책이 당분간 긴축 기조를 이어갈 것이라고 평가했다.",
   "sources": [
    "https://www.g-enews.com/article/Economy/2026/12/20261210163349354bb91c46fcd_1"
   ]
  }
 }
};
