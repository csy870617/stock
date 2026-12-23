// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-23",
 "headline": "미국은 돈이 빠지는 국면에 신용 경고 2/4가 켜져 있고, 한국은 예탁금·신용융자가 3개월 새 크게 줄어 두 나라 모두 단기 유동성이 약하다.",
 "headlineUS": "흐름 점수 -0.3(최근 5년 하위 37%)으로 빠지는 중이고, 신용 스프레드·금융여건 3개월 악화로 신용 경고 2/4가 켜졌다. 연준 1월 추가 인상 기대가 87%로 단기 부담이 크다.",
 "headlineKR": "투자자예탁금 3개월 -11.2%, 신용융자 -22.2%로 개인 자금이 뚜렷이 줄었다. 외국인 60일 순매도가 46조원을 넘고 한은도 1년 안 인상 기대가 반영돼 있다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용 스프레드 1.56%p(3개월 +14bp)·금융여건지수 -0.438(3개월 +0.082)이 함께 악화해 신용 경고 2/4가 켜졌고, 과거 이 경우 3개월 안 S&P500 -10% 하락이 28%였다(baseline 단기 신중보다 낮춘 근거).",
   "흐름 점수 -0.3으로 최근 5년 하위 37%에 있어 다음 12개월 기대는 중간 3분의 1 수준이다.",
   "달러인덱스 106.43(3개월 +5.3%)이 빠짐 쪽이고, 연준 순유동성 5.89조 달러(3개월 +0.4%)는 보통이다.",
   "실질 M2 2.4% 증가는 들어오는 쪽이라 중기는 baseline 부정보다 한 단계 높은 신중으로 본다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금 87.2조원(3개월 -11.2%)이 줄어, 과거 예탁금 감소 구간은 다음 3개월 코스피 초과수익이 낮았다(baseline 단기 우호와 다른 근거).",
   "신용융자 25.4조원(3개월 -22.2%)도 크게 줄어 개인 레버리지 자금이 빠지고 있다.",
   "외국인 순매수 -50.2조원으로 빠짐 쪽이며, 60일 코스피 외국인 순매도가 46조4,927억원이다.",
   "흐름 점수 -0.17(하위 42%)·회사채 스프레드 0.68%p(3개월 -2bp)는 보통이라 중기는 신중으로 둔다."
  ]
 },
 "nextCheck": "미국 PCE 결과와 1월 FOMC 인상 확률, 코스피 5,198·나스닥 24,504 지지 유지 여부, 예탁금·신용융자 추이를 확인한다.",
 "sources": [
  "https://wtop.com/national/2026/12/how-major-us-stock-indexes-fared-tuesday-12-22-2026/",
  "https://eurasiabusinessnews.com/2026/12/23/stock-market-today-december-22-2026-chip-export-curbs-and-nvidia-downgrade-end-wall-streets-winning-streak/",
  "https://www.cnbc.com/2026/12/22/nvidia-nvda-downgrade.html",
  "https://www.etoday.co.kr/news/view/2664701"
 ],
 "policyNews": {
  "asOf": "2026-12-23",
  "us": {
   "stance": "매파",
   "note": "연준은 12/9 FOMC에서 12-0 만장일치로 25bp 올려 4.00~4.25%로 정했고 2027년 두 차례 추가 인상을 시사했다. 윌리엄스 뉴욕연은 총재가 추가 인상을 촉구했고 월러·무살렘은 여러 번의 추가 인상을 선호한다.",
   "sources": [
    "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html",
    "https://www.kiplinger.com/investing/live/december-fed-meeting-2026-updates-and-commentary",
    "https://www.foxbusiness.com/economy/federal-reserve-interest-rate-decision-december-9-2026"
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
