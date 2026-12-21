// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-21",
 "headline": "미국은 연준 추가 인상 기대·달러 강세에 신용 경고까지 켜져 여건이 약하고, 한국은 예탁금·신용융자 감소와 외국인 12거래일 연속 매도로 단기 유동성이 약하다.",
 "headlineUS": "금리선물이 1/27 FOMC 인상 확률 83%를 반영하고 달러인덱스가 3개월 새 5.8% 올라 단기 여건이 약하다. 12/18 기준 흐름 점수가 최근 5년 하위 5%이고 신용 경고 4개 중 2개가 켜져 중기도 부정으로 본다.",
 "headlineKR": "투자자예탁금과 신용융자가 3개월 새 각각 10.4%·22.6% 줄었다. 검증상 다음 3개월 코스피에 불리했던 조합이다. 원화 강세와 안정된 회사채 스프레드가 중기 부담을 일부 덜어 준다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "부정",
  "drivers": [
   "연방기금금리 선물은 1/27 FOMC 25bp 인상 확률 83%, 6월 회의까지 기대 금리 4.69%를 반영해 baseline(신중)보다 단기 긴축 압력이 크다.",
   "달러인덱스가 106.31로 3개월 새 5.8% 올라 돈의 흐름에서 빠지는 쪽으로 분류된다.",
   "12/18 기준 흐름 점수는 -0.82로 최근 5년 중 하위 5%(많이 빠지는 중)다. 신용 스프레드 1.65%p(3개월 +22bp)·금융여건지수 -0.433(3개월 +0.098)이 함께 나빠졌다.",
   "신용 경고 4개 중 2개(신용 스프레드·금융여건 3개월 변화)가 켜졌다. 과거 이 조건에서 다음 3개월 안 S&P500 -10% 하락은 28%(그 밖 7%)였다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금은 87.3조원으로 3개월 -10.4%, 신용융자는 25.3조원으로 3개월 -22.6%다(12/17). 검증상 이런 감소 뒤 다음 3개월 코스피가 약했다.",
   "코스피 외국인은 최근 63거래일 48.7조원을 순매도했고 12/21까지 12거래일 연속 순매도했다. 12/4 이후 순매도의 72%가 SK하이닉스·삼성전자다.",
   "흐름 점수는 -0.14로 최근 5년 중 43% 위치(보통)라 최하단은 아니다.",
   "원/달러가 3개월 새 3.7% 내렸고 회사채 스프레드가 0.68%p로 보통 수준이어서 중기는 baseline(부정)보다 덜 나쁜 신중으로 본다."
  ]
 },
 "nextCheck": "12/23 미국 11월 PCE 물가, 1/27 FOMC 인상 확률(현재 83%), 코스피 외국인 연속 순매도가 멈추는지 확인한다.",
 "sources": [
  "https://www.etoday.co.kr/news/view/2663583",
  "https://m.sedaily.com/article/20128923",
  "https://www.kitco.com/news/off-the-wire/2026-12-18/wall-st-week-ahead-inflation-data-headlines-holiday-shortened-week",
  "https://pro.thestreet.com/market-commentary/the-sp-500-notches-its-first-three-straight-1-gains-since-april-2025-as-all-11-sectors-rise-again"
 ],
 "policyNews": {
  "asOf": "2026-12-21",
  "us": {
   "stance": "매파",
   "note": "연준은 12/9 FOMC에서 0.25%p 인상(4.00~4.25%)을 만장일치로 결정했고 점도표는 2027년 두 차례 인상을 가리켰다. 12/16 이후 보먼·윌리엄스·굴스비·카시카리가 잇따라 인플레이션 대응을 강조했고, ECB(12/17)와 일본은행(12/18)도 금리를 올렸다.",
   "sources": [
    "https://greenleaftrust.com/news/fomc-update-unanimous-raise-two-hikes-signaled-for-2027/",
    "https://www.kitco.com/news/off-the-wire/2026-12-16/feds-bowman-says-she-closely-watching-inflation-clues-next-rate-move",
    "https://news.bgov.com/international-trade/feds-goolsbee-sees-risk-officials-are-behind-on-inflation-1"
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
