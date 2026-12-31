// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-31",
 "headline": "두 나라 모두 단기 유동성은 빠지는 쪽이고, 중기 흐름 점수는 최근 5년의 중간 부근이다.",
 "headlineUS": "신용 경고 2/4와 1월 인상 기대가 단기 부담이다. 연준 순유동성은 3개월 1.5% 늘어 중기 흐름은 보통 수준이다.",
 "headlineKR": "예탁금과 신용융자가 3개월 새 두 자릿수로 줄어 단기 여건이 나쁘다. 중기 흐름 점수는 5년 중 하위 43% 위치로 보통이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용 스프레드가 1.57%p로 3개월 새 11bp 벌어지고 금융여건지수도 0.048 올라 신용 경고 4개 중 2개가 켜졌으며, 과거 이런 때 3개월 안 S&P500 10% 하락 빈도는 28%로 그 밖의 7%보다 높았다.",
   "연방기금금리 선물이 1월 27일 0.25%p 인상을 85% 반영하고 미 10년물이 5.06%여서 단기는 baseline(신중)보다 낮은 부정으로 본다.",
   "흐름 점수는 -0.15로 최근 5년 중 하위 52% 위치의 보통 수준이어서 중기는 baseline(부정)보다 한 단계 높은 신중으로 본다.",
   "연준 순유동성은 5.86조 달러로 3개월 1.5% 늘었지만 달러인덱스가 5.4% 올라 효과를 일부 상쇄한다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금이 87.2조원으로 3개월 새 16.6% 줄었고, 과거 예탁금이 크게 줄어든 하위 3분의 1 구간의 다음 3개월 코스피 초과수익은 평균 -1.9%였다.",
   "신용융자도 25.8조원으로 3개월 새 20.4% 줄어 개인 자금이 함께 빠졌다.",
   "코스피 외국인 순매도는 최근 20일 12조5,801억원, 60일 41조9,756억원이다.",
   "흐름 점수가 -0.14로 5년 중 하위 43% 위치이고 미국 연준 순유동성이 1.5% 늘어, 중기는 baseline(부정)보다 한 단계 높은 신중으로 본다."
  ]
 },
 "nextCheck": "1월 8일 한은 금융안정회의 의사록, 13일 미국 12월 CPI, 14일 금통위, 26~27일 FOMC와 함께 예탁금 감소세가 멈추는지를 확인한다.",
 "sources": [
  "https://www.wowtv.co.kr/NewsCenter/News/Read?articleId=A202612310002",
  "https://www.seoul.co.kr/news/economy/2026/12/31/20261231500002",
  "https://www.sentv.co.kr/article/view/sentv202612300141",
  "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
 ],
 "policyNews": {
  "asOf": "2026-12-31",
  "us": {
   "stance": "매파",
   "note": "연준은 12월 8~9일 FOMC에서 만장일치로 0.25%p를 올려 목표 범위를 4.00~4.25%로 높였다. 30일 공개된 의사록은 추가 인상 쪽을 가리킨 것으로 전해졌고, 선물은 1월 27일 0.25%p 인상을 85% 반영한다.",
   "sources": [
    "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm",
    "https://unusualwhales.com/news/stock-market-close-fed-minutes-cybersecurity-rally-2026-12-30"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "한국은행은 11월 올해 세 번째 인상으로 기준금리를 연 3.25%로 올렸고, 새해에도 긴축 기조를 이어갈 뜻을 밝혔다. 새해 첫 금리 결정은 1월 14일이다.",
   "sources": [
    "https://marketin.edaily.co.kr/News/ReadE?newsId=04628086645617840",
    "https://m.megaeconomy.co.kr/news/amp.html?ncode=1065599401751309",
    "https://supple.kr/news/cmy59szdj90xxz2y98a8e3iqd"
   ]
  }
 }
};
