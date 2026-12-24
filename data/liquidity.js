// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-24",
 "headline": "미국은 돈이 빠지는 국면에 신용 경고 2/4가 켜져 있고, 한국은 예탁금·신용융자가 3개월 새 크게 줄어 두 나라 모두 단기 유동성이 약하다.",
 "headlineUS": "흐름 점수 -0.30(최근 5년 하위 35%)으로 돈이 빠지는 중이다. 신용 스프레드·금융여건 3개월 악화로 신용 경고 2/4가 켜졌고, 1월 인상 기대가 87%다.",
 "headlineKR": "예탁금(-12.3%)·신용융자(-21.4%)가 3개월 새 크게 줄었다. 기관이 9거래일 연속 코스피를 순매수했지만 외국인 3개월 순매도는 50.7조원이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "신용 스프레드 1.58%p(3개월 +16bp)와 금융여건지수 -0.438(3개월 +0.082)이 함께 나빠져 신용 경고 2/4가 켜졌다. 과거 2개 이상 켜졌을 때 다음 3개월 안 S&P500 -10% 하락은 28%(그 밖 7%)였고, 이 근거로 baseline 신중보다 낮게 본다.",
   "흐름 점수 -0.30은 최근 5년 월말 점수 중 하위 35% 위치로 '빠지는 중' 단계다. 흐름 점수가 높을수록 다음 12개월 S&P500 초과수익이 높았다(표본 밖 R² 7.6%).",
   "달러인덱스 106.33(3개월 +5.0%)은 세계 돈을 미국으로 끌어들이는 쪽이다. 연준 순유동성은 5.89조 달러(3개월 +0.4%)로 보통이다.",
   "실질 M2 증가율 2.4%는 '들어옴'이다. 연방기금금리 선물은 1월 +25bp 87%, 4월까지 2회 인상 93%를 반영해 긴축 경로가 이어진다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금은 88.6조원으로 3개월 새 -12.3% 줄었다. 과거 예탁금 3개월 변화 하위 3분의 1 다음 3개월 코스피 초과수익은 평균 -1.9%였고, 이 근거로 baseline 우호보다 낮게 본다.",
   "신용융자도 25.5조원으로 3개월 새 -21.4% 줄어 빚을 낸 개인 자금이 빠졌다. 신용융자 증가도 다음 3개월 코스피와 같은 방향으로 검증됐다.",
   "외국인은 코스피에서 최근 63거래일 50.7조원을 순매도했고, 12/24에도 4,089억원을 팔았다. 같은 날 기관은 1조5,420억원을 사 9거래일 연속 순매수했다.",
   "원/달러 1,336원(3개월 -2.0%)은 '들어옴', 회사채 스프레드 0.68%p(3개월 -2bp)는 보통이다. 흐름 점수 -0.15는 최근 5년 중 하위 42% 위치로 '보통' 단계다."
  ]
 },
 "nextCheck": "코스피 5,217 지지 여부와 예탁금 흐름, 1/8 고용보고서, 1/13 CPI, 1/26~27 FOMC를 본다.",
 "sources": [
  "https://www.hankyung.com/article/2026122410406",
  "https://www.newspim.com/news/view/20261224000883",
  "https://www.cnbc.com/2026/12/24/oil-price-today-wti-brent-hormuz.html",
  "https://www.kitco.com/news/off-the-wire/2026-12-22/dollar-slips-ahead-pce-inflation-data",
  "https://kpmg.com/us/en/articles/2026/december-2026-fomc-meeting.html"
 ],
 "policyNews": {
  "asOf": "2026-12-24",
  "us": {
   "stance": "매파",
   "note": "연준은 12/9 FOMC에서 만장일치로 25bp 올려 4.00~4.25%로 정했고, 점도표는 2027년 2회 이상 추가 인상을 시사했다. 윌리엄스 뉴욕연은 총재는 인플레이션을 잡으려면 추가 긴축이 필요하다고 했다.",
   "sources": [
    "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html",
    "https://kpmg.com/us/en/articles/2026/december-2026-fomc-meeting.html",
    "https://www.ey.com/en_us/insights/strategy/macroeconomics/fomc-meeting",
    "https://www.bloomberg.com/news/articles/2026-12-15/fed-s-williams-says-more-tightening-needed-to-curb-inflation"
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
