// 유동성 판단(온디맨드) — 시장지표 baseline(data/liquidity-auto.js, 매일 자동)을 거시 이벤트·내러티브로 보정/덮어쓰기.
// 앱은 이 파일이 있으면 우선 표시하고 baseline 을 병기, 없으면 baseline 을 게이지로 쓴다.
window.LIQUIDITY_DATA = {
 "asOf": "2026-12-18",
 "headline": "미국은 연준 추가 인상 기대와 달러 강세로, 한국은 예탁금·신용융자 급감과 외국인 매도로 단기 유동성 여건이 약하다.",
 "headlineUS": "금리선물이 1월 인상 확률 83%를 반영하고 달러인덱스가 3개월 새 6.2% 올라 단기 여건이 약하다. 장단기 금리차가 플러스이고 VIX가 17.4로 안정돼 중기는 신중으로 본다.",
 "headlineKR": "투자자예탁금과 신용융자가 3개월 새 각각 11.6%·23.6% 줄었다. 검증상 다음 3개월 코스피에 불리했던 조합이다. 원화 강세와 안정된 회사채 스프레드가 중기 부담을 일부 덜어 준다.",
 "us": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "연방기금금리 선물은 1/27 FOMC 25bp 인상 확률 83%, 6월까지 기대 금리 4.7%를 반영해 baseline(신중)보다 단기 긴축 압력이 크다.",
   "달러인덱스가 106.44로 3개월 새 6.2% 올라 돈의 흐름에서 빠지는 쪽으로 분류된다.",
   "미 10년물은 4.98%이고 금리 예측 모델의 12개월 값은 4.95%로 고금리 국면이 이어진다.",
   "장단기 금리차 0.69%p와 VIX 17.4는 중기 여건을 baseline(부정)보다 덜 나쁜 신중으로 보는 근거다."
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "신중",
  "drivers": [
   "투자자예탁금은 88조원으로 3개월 -11.6%, 신용융자는 25조원으로 3개월 -23.6%다. 검증상 하위 3분의 1 구간의 다음 3개월 코스피 평균이 낮아 baseline(신중)보다 한 단계 낮게 본다.",
   "외국인 순매수는 -50.8조원으로 빠지는 흐름이고, 코스피 60일 외국인 순매도는 48.6조원이다.",
   "흐름 점수는 -0.23으로 최근 5년 중 하위 37% 위치라 최하단은 아니다.",
   "원/달러가 3개월 새 2.6% 내렸고 회사채 스프레드가 0.68%p로 보통 수준이어서 중기는 baseline(부정)보다 덜 나쁜 신중으로 본다."
  ]
 },
 "nextCheck": "코스피 5,118 지지 유지와 외국인 연속 순매도 지속 여부, 1/27 FOMC 인상 확률(현재 83%)을 확인한다.",
 "sources": [
  "https://pro.thestreet.com/stock-market-today/2026-12-18",
  "https://www.bloomberg.com/news/articles/2026-12-15/fed-s-williams-says-more-tightening-needed-to-curb-inflation",
  "https://www.cnbc.com/2026/12/18/fed-williams-ai-inflation-interest-rates.html",
  "https://www.sisajournal-e.com/news/articleView.html?idxno=425890"
 ],
 "policyNews": {
  "asOf": "2026-12-18",
  "us": {
   "stance": "매파",
   "note": "연준은 12/8~9 FOMC에서 0.25%p 인상을 만장일치로 결정해 올해 두 번째 인상을 했고, 2027년 0.5%p 추가 인상을 시사했다. 윌리엄스 뉴욕연은 총재는 12/18 AI 투자가 공급보다 수요를 먼저 만든다며 금리가 다소 더 높아져야 할 것이라고 말했다.",
   "sources": [
    "https://www.bloomberg.com/news/articles/2026-12-15/fed-s-williams-says-more-tightening-needed-to-curb-inflation",
    "https://www.fxstreet.com/news/feds-williams-current-outlook-does-imply-higher-rates-202612181512",
    "https://www.cnbc.com/2026/12/18/fed-williams-ai-inflation-interest-rates.html"
   ]
  },
  "korea": {
   "stance": "매파",
   "note": "한국은행은 11/26 기준금리를 3.25%로 올렸다. 신현송 총재는 12/15 중동발 공급 충격과 반도체 호황 수요 압력이 겹친 '복합충격'을 경계했고, 12/16 물가 안정이 책무라며 긴축 기조 유지를 재확인했다.",
   "sources": [
    "https://www.fnnews.com/news/202611261218165676",
    "https://m.news.nate.com/view/20261215n32791",
    "https://m.news.nate.com/view/20261216n01593"
   ]
  }
 }
};
