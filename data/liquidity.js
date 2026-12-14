// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-14",
 "headline": "미국은 흐름 점수가 5년 하위 13%로 많이 빠지는 중이고 1월 추가 인상 기대가 이어진다. 한국은 예탁금·신용융자 감소에 외국인 7거래일 연속 매도가 겹쳤다. 두 나라 모두 단기 부정·중기 신중이다.",
 "headlineUS": "흐름 점수 -0.69(5년 하위 13%)에 달러 강세·금융여건 악화가 겹쳐 단기 부정이다. 과거에는 흐름 점수가 하위 3분의 1일 때도 다음 12개월 초과수익 평균이 플러스(+9.9%)였어서 중기는 신중이다.",
 "headlineKR": "투자자예탁금 3개월 -14.3%, 신용융자 -23.2%로 개인 자금이 빠지고 외국인 매도도 이어져 단기 부정이다. 흐름 점수 -0.22는 '빠지는 중'이지만 5년 중 37% 위치라 중기는 신중이다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "흐름 점수 -0.69로 최근 5년 하위 13%, '많이 빠지는 중' 단계다. 금융여건지수가 3개월 새 +0.116 악화해 신용 경고 4개 중 1개가 켜졌다.",
   "달러인덱스 105.68은 3개월 +6.3%로 '빠짐'에 속한다. 연준 순유동성 5.88조 달러(3개월 +0.3%)와 신용 스프레드 1.56%p(+5bp)는 보통이다.",
   "시장 심리는 12/11 기준 11로 극도의 공포 구간이다. 과거 이 구간 뒤 3개월 안에 S&P 500이 10% 넘게 더 빠진 경우는 31%(그 밖 8%)였다.",
   "연방기금금리 선물에 반영된 1/27 FOMC 인상 확률은 80%다. 6월까지 기대 금리는 4.69%로 지금(4.14%)보다 약 55bp 높다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금 92.3조원(3개월 -14.3%)과 신용융자 24.5조원(3개월 -23.2%)이 함께 줄었다. 과거에는 이런 구간 뒤 3개월 코스피가 약했다.",
   "외국인은 12/14까지 코스피에서 7거래일 연속 순매도했고, 최근 3개월 순매수 합은 -55.3조원이다.",
   "흐름 점수는 -0.22로 5년 중 37% 위치('빠지는 중')다. 회사채 스프레드 0.68%p(3개월 -2bp)와 원/달러 1,326원(3개월 -1.4%)은 보통이다.",
   "시장 금리는 기준금리 3.25%가 3개월 동안 동결되고 1년 안에 약 1.4회 인상될 것을 반영한다. 시장 심리는 10.3으로 극도의 공포 구간이다."
  ]
 },
 "nextCheck": "코스피가 지지 5,103을 지키는지와 저항 5,227을 넘는지, 외국인 연속 매도가 멈추는지, 투자자예탁금·신용융자 감소 속도, 1/27 FOMC 결정을 확인한다.",
 "sources": [
  "https://www.businesskorea.co.kr/news/articleView.html?idxno=283684",
  "https://www.seoul.co.kr/news/economy/securities/2026/12/14/20261214500235",
  "https://www.news1.kr/finance/market-exr/6386304",
  "https://biz.heraldcorp.com/article/10968985",
  "https://www.business-standard.com/amp/markets/commodities/oil-prices-slump-6-to-lowest-since-august-on-easing-iran-war-concerns-126121300144_1.html"
 ],
 "policyNews": {
  "asOf": "2026-12-14",
  "us": {
   "stance": "매파",
   "note": "FOMC는 12/9 만장일치로 기준금리를 0.25%p 올려 4.00~4.25%로 정했고, 점도표는 2027년 추가 인상을 시사했다. 워시 의장은 1월 추가 인상 여부에 대해 물가가 제때 목표로 돌아온다는 확신이 기준이라고만 밝혔다.",
   "sources": [
    "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html",
    "https://www.chase.com/personal/investments/learning-and-insights/article/december-2026-federal-reserve-raises-rates-25-basis-points",
    "https://www.foxbusiness.com/economy/fed-chair-kevin-warsh-says-rate-hike-aims-protect-americans-buying-power"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "신현송 총재는 12/8 물가 상승률이 2%로 수렴한다고 확신할 때까지 긴축 기조를 유지하겠다고 했다. 권민수 부총재는 12/10 한·미 금리차가 1%p로 벌어진 가운데 미국 긴축이 국내 시장에 주는 영향을 경계하며 점검하겠다고 밝혔다.",
   "sources": [
    "https://www.wowtv.co.kr/NewsCenter/News/Read?articleId=A202612100066",
    "https://m.news.nate.com/view/20261210n03242",
    "https://m.news.nate.com/view/20261208n34017"
   ]
  }
 }
};
