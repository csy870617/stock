// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-03",
 "quotes": {
  "103590": {
   "price": 69100,
   "date": "2026-12-03",
   "changePct": 9.2,
   "close": 69100,
   "closeDate": "2026-12-03"
  },
  "105560": {
   "price": 150500,
   "date": "2026-12-03",
   "changePct": 1.5,
   "close": 150500,
   "closeDate": "2026-12-03"
  },
  "138040": {
   "price": 134800,
   "date": "2026-12-03",
   "changePct": -0.8,
   "close": 134800,
   "closeDate": "2026-12-03"
  },
  "139130": {
   "price": 16430,
   "date": "2026-12-03",
   "changePct": 1,
   "close": 16430,
   "closeDate": "2026-12-03"
  },
  "175330": {
   "price": 24350,
   "date": "2026-12-03",
   "changePct": 1.5,
   "close": 24350,
   "closeDate": "2026-12-03"
  },
  "192820": {
   "price": 334500,
   "date": "2026-12-03",
   "changePct": -0.3,
   "close": 334500,
   "closeDate": "2026-12-03"
  },
  "207940": {
   "price": 1308000,
   "date": "2026-12-03",
   "changePct": 0.2,
   "close": 1308000,
   "closeDate": "2026-12-03"
  },
  "241560": {
   "price": 49350,
   "date": "2026-12-03",
   "changePct": 1.5,
   "close": 49350,
   "closeDate": "2026-12-03"
  },
  "267250": {
   "price": 134000,
   "date": "2026-12-03",
   "changePct": 3.5,
   "close": 134000,
   "closeDate": "2026-12-03"
  },
  "267260": {
   "price": 592000,
   "date": "2026-12-03",
   "changePct": 20.1,
   "close": 592000,
   "closeDate": "2026-12-03"
  },
  "267270": {
   "price": 88400,
   "date": "2026-12-03",
   "changePct": 2.8,
   "close": 88400,
   "closeDate": "2026-12-03"
  },
  "298040": {
   "price": 2404000,
   "date": "2026-12-03",
   "changePct": 13.6,
   "close": 2404000,
   "closeDate": "2026-12-03"
  },
  "316140": {
   "price": 31850,
   "date": "2026-12-03",
   "changePct": 1.1,
   "close": 31850,
   "closeDate": "2026-12-03"
  },
  "323410": {
   "price": 22900,
   "date": "2026-12-03",
   "changePct": -1.1,
   "close": 22900,
   "closeDate": "2026-12-03"
  },
  "361610": {
   "price": 11660,
   "date": "2026-12-03",
   "changePct": 3.9,
   "close": 11660,
   "closeDate": "2026-12-03"
  },
  "402340": {
   "price": 851000,
   "date": "2026-12-03",
   "changePct": 1.8,
   "close": 851000,
   "closeDate": "2026-12-03"
  },
  "005930": {
   "price": 201000,
   "date": "2026-12-03",
   "changePct": 2.8,
   "close": 201000,
   "closeDate": "2026-12-03"
  },
  "055550": {
   "price": 87900,
   "date": "2026-12-03",
   "changePct": 0.5,
   "close": 87900,
   "closeDate": "2026-12-03"
  },
  "000810": {
   "price": 566000,
   "date": "2026-12-03",
   "changePct": -0.7,
   "close": 566000,
   "closeDate": "2026-12-03"
  },
  "012450": {
   "price": 751000,
   "date": "2026-12-03",
   "changePct": 8.1,
   "close": 751000,
   "closeDate": "2026-12-03"
  },
  "009540": {
   "price": 252500,
   "date": "2026-12-03",
   "changePct": 4.1,
   "close": 252500,
   "closeDate": "2026-12-03"
  },
  "068270": {
   "price": 219000,
   "date": "2026-12-03",
   "changePct": -1.6,
   "close": 219000,
   "closeDate": "2026-12-03"
  },
  "000270": {
   "price": 99000,
   "date": "2026-12-03",
   "changePct": 0.8,
   "close": 99000,
   "closeDate": "2026-12-03"
  },
  "032640": {
   "price": 14620,
   "date": "2026-12-03",
   "changePct": 0.6,
   "close": 14620,
   "closeDate": "2026-12-03"
  },
  "029780": {
   "price": 42900,
   "date": "2026-12-03",
   "changePct": 0,
   "close": 42900,
   "closeDate": "2026-12-03"
  },
  "035900": {
   "price": 49400,
   "date": "2026-12-03",
   "changePct": -1.6,
   "close": 49400,
   "closeDate": "2026-12-03"
  },
  "036570": {
   "price": 188600,
   "date": "2026-12-03",
   "changePct": -0.2,
   "close": 188600,
   "closeDate": "2026-12-03"
  },
  "035720": {
   "price": 31750,
   "date": "2026-12-03",
   "changePct": 1.3,
   "close": 31750,
   "closeDate": "2026-12-03"
  },
  "001040": {
   "price": 131400,
   "date": "2026-12-03",
   "changePct": 0.8,
   "close": 131400,
   "closeDate": "2026-12-03"
  },
  "012750": {
   "price": 105700,
   "date": "2026-12-03",
   "changePct": 2.6,
   "close": 105700,
   "closeDate": "2026-12-03"
  },
  "000660": {
   "price": 1337000,
   "date": "2026-12-03",
   "changePct": 3.6,
   "close": 1337000,
   "closeDate": "2026-12-03"
  },
  "086790": {
   "price": 121900,
   "date": "2026-12-03",
   "changePct": 0.9,
   "close": 121900,
   "closeDate": "2026-12-03"
  },
  "001120": {
   "price": 34550,
   "date": "2026-12-03",
   "changePct": 3,
   "close": 34550,
   "closeDate": "2026-12-03"
  },
  "005830": {
   "price": 162200,
   "date": "2026-12-03",
   "changePct": 0.2,
   "close": 162200,
   "closeDate": "2026-12-03"
  },
  "066570": {
   "price": 164000,
   "date": "2026-12-03",
   "changePct": 8.1,
   "close": 164000,
   "closeDate": "2026-12-03"
  },
  "086280": {
   "price": 211500,
   "date": "2026-12-03",
   "changePct": 1.9,
   "close": 211500,
   "closeDate": "2026-12-03"
  },
  "018260": {
   "price": 232500,
   "date": "2026-12-03",
   "changePct": 7.6,
   "close": 232500,
   "closeDate": "2026-12-03"
  },
  "005850": {
   "price": 40800,
   "date": "2026-12-03",
   "changePct": 1.9,
   "close": 40800,
   "closeDate": "2026-12-03"
  },
  "005490": {
   "price": 269000,
   "date": "2026-12-03",
   "changePct": 3.9,
   "close": 269000,
   "closeDate": "2026-12-03"
  },
  "035420": {
   "price": 169600,
   "date": "2026-12-03",
   "changePct": 2,
   "close": 169600,
   "closeDate": "2026-12-03"
  },
  "010120": {
   "price": 172000,
   "date": "2026-12-03",
   "changePct": 13.4,
   "close": 172000,
   "closeDate": "2026-12-03"
  },
  "030200": {
   "price": 44000,
   "date": "2026-12-03",
   "changePct": -0.2,
   "close": 44000,
   "closeDate": "2026-12-03"
  },
  "012330": {
   "price": 355500,
   "date": "2026-12-03",
   "changePct": 5.8,
   "close": 355500,
   "closeDate": "2026-12-03"
  },
  "047050": {
   "price": 50800,
   "date": "2026-12-03",
   "changePct": 2.8,
   "close": 50800,
   "closeDate": "2026-12-03"
  },
  "042700": {
   "price": 183200,
   "date": "2026-12-03",
   "changePct": 3.8,
   "close": 183200,
   "closeDate": "2026-12-03"
  },
  "064400": {
   "price": 90800,
   "date": "2026-12-03",
   "changePct": 20.6,
   "close": 90800,
   "closeDate": "2026-12-03"
  },
  "095340": {
   "price": 140200,
   "date": "2026-12-03",
   "changePct": 3.8,
   "close": 140200,
   "closeDate": "2026-12-03"
  },
  "000100": {
   "price": 79000,
   "date": "2026-12-03",
   "changePct": -0.9,
   "close": 79000,
   "closeDate": "2026-12-03"
  },
  "009450": {
   "price": 65400,
   "date": "2026-12-03",
   "changePct": 0.8,
   "close": 65400,
   "closeDate": "2026-12-03"
  },
  "MSFT": {
   "price": 467.11,
   "date": "2026-12-03",
   "changePct": -2,
   "close": 467.11,
   "closeDate": "2026-12-03"
  },
  "V": {
   "price": 430.33,
   "date": "2026-12-03",
   "changePct": -0.6,
   "close": 430.33,
   "closeDate": "2026-12-03"
  },
  "MA": {
   "price": 666.83,
   "date": "2026-12-03",
   "changePct": -0.8,
   "close": 666.83,
   "closeDate": "2026-12-03"
  },
  "GOOGL": {
   "price": 291.71,
   "date": "2026-12-03",
   "changePct": 0,
   "close": 291.71,
   "closeDate": "2026-12-03"
  },
  "NVDA": {
   "price": 150.57,
   "date": "2026-12-03",
   "changePct": -0.8,
   "close": 150.57,
   "closeDate": "2026-12-03"
  },
  "META": {
   "price": 627.51,
   "date": "2026-12-03",
   "changePct": -2.9,
   "close": 627.51,
   "closeDate": "2026-12-03"
  },
  "AVGO": {
   "price": 344.08,
   "date": "2026-12-03",
   "changePct": 1.1,
   "close": 344.08,
   "closeDate": "2026-12-03"
  },
  "TSM": {
   "price": 376.05,
   "date": "2026-12-03",
   "changePct": 1.5,
   "close": 376.05,
   "closeDate": "2026-12-03"
  },
  "GM": {
   "price": 81.58,
   "date": "2026-12-03",
   "changePct": -0.3,
   "close": 81.58,
   "closeDate": "2026-12-03"
  },
  "VZ": {
   "price": 47.43,
   "date": "2026-12-03",
   "changePct": -0.8,
   "close": 47.43,
   "closeDate": "2026-12-03"
  },
  "C": {
   "price": 117.62,
   "date": "2026-12-03",
   "changePct": -1.3,
   "close": 117.62,
   "closeDate": "2026-12-03"
  },
  "DUK": {
   "price": 131.35,
   "date": "2026-12-03",
   "changePct": 0,
   "close": 131.35,
   "closeDate": "2026-12-03"
  },
  "KO": {
   "price": 94.85,
   "date": "2026-12-03",
   "changePct": 0.3,
   "close": 94.85,
   "closeDate": "2026-12-03"
  },
  "JNJ": {
   "price": 264.38,
   "date": "2026-12-03",
   "changePct": -1.2,
   "close": 264.38,
   "closeDate": "2026-12-03"
  },
  "LLY": {
   "price": 1390.95,
   "date": "2026-12-03",
   "changePct": -1.4,
   "close": 1390.95,
   "closeDate": "2026-12-03"
  },
  "CI": {
   "price": 269.22,
   "date": "2026-12-03",
   "changePct": -0.1,
   "close": 269.22,
   "closeDate": "2026-12-03"
  },
  "TSLA": {
   "price": 424.76,
   "date": "2026-12-03",
   "changePct": 0,
   "close": 424.76,
   "closeDate": "2026-12-03"
  },
  "AAPL": {
   "price": 346.85,
   "date": "2026-12-03",
   "changePct": -1.2,
   "close": 346.85,
   "closeDate": "2026-12-03"
  },
  "MU": {
   "price": 761.1,
   "date": "2026-12-03",
   "changePct": 5.8,
   "close": 761.1,
   "closeDate": "2026-12-03"
  },
  "MDT": {
   "price": 92.97,
   "date": "2026-12-03",
   "changePct": -1.7,
   "close": 92.97,
   "closeDate": "2026-12-03"
  },
  "IREN": {
   "price": 16.3,
   "date": "2026-12-03",
   "changePct": 0.2,
   "close": 16.3,
   "closeDate": "2026-12-03"
  },
  "DVN": {
   "price": 43.42,
   "date": "2026-12-03",
   "changePct": -3,
   "close": 43.42,
   "closeDate": "2026-12-03"
  },
  "GS": {
   "price": 842.57,
   "date": "2026-12-03",
   "changePct": -0.5,
   "close": 842.57,
   "closeDate": "2026-12-03"
  },
  "AMP": {
   "price": 499.05,
   "date": "2026-12-03",
   "changePct": -0.3,
   "close": 499.05,
   "closeDate": "2026-12-03"
  },
  "PNC": {
   "price": 214.38,
   "date": "2026-12-03",
   "changePct": -2.4,
   "close": 214.38,
   "closeDate": "2026-12-03"
  },
  "MTB": {
   "price": 208.37,
   "date": "2026-12-03",
   "changePct": -1.6,
   "close": 208.37,
   "closeDate": "2026-12-03"
  },
  "SO": {
   "price": 96.15,
   "date": "2026-12-03",
   "changePct": 0.3,
   "close": 96.15,
   "closeDate": "2026-12-03"
  },
  "WEC": {
   "price": 119.33,
   "date": "2026-12-03",
   "changePct": 0.5,
   "close": 119.33,
   "closeDate": "2026-12-03"
  },
  "TJX": {
   "price": 137.53,
   "date": "2026-12-03",
   "changePct": 0.7,
   "close": 137.53,
   "closeDate": "2026-12-03"
  },
  "ANET": {
   "price": 201.15,
   "date": "2026-12-03",
   "changePct": 1.1,
   "close": 201.15,
   "closeDate": "2026-12-03"
  },
  "GD": {
   "price": 374.17,
   "date": "2026-12-03",
   "changePct": 0.7,
   "close": 374.17,
   "closeDate": "2026-12-03"
  },
  "LMT": {
   "price": 618.28,
   "date": "2026-12-03",
   "changePct": 1.9,
   "close": 618.28,
   "closeDate": "2026-12-03"
  },
  "CB": {
   "price": 373.87,
   "date": "2026-12-03",
   "changePct": -0.8,
   "close": 373.87,
   "closeDate": "2026-12-03"
  },
  "GILD": {
   "price": 171.8,
   "date": "2026-12-03",
   "changePct": -1.4,
   "close": 171.8,
   "closeDate": "2026-12-03"
  },
  "BRK.B": {
   "price": 574.46,
   "date": "2026-12-03",
   "changePct": -0.3,
   "close": 574.46,
   "closeDate": "2026-12-03"
  },
  "TMO": {
   "price": 694.51,
   "date": "2026-12-03",
   "changePct": -1.1,
   "close": 694.51,
   "closeDate": "2026-12-03"
  },
  "ECL": {
   "price": 312.3,
   "date": "2026-12-03",
   "changePct": 0.6,
   "close": 312.3,
   "closeDate": "2026-12-03"
  },
  "RSG": {
   "price": 247.2,
   "date": "2026-12-03",
   "changePct": -0.6,
   "close": 247.2,
   "closeDate": "2026-12-03"
  },
  "CTAS": {
   "price": 218.39,
   "date": "2026-12-03",
   "changePct": -2.4,
   "close": 218.39,
   "closeDate": "2026-12-03"
  },
  "ORLY": {
   "price": 90.85,
   "date": "2026-12-03",
   "changePct": -2.4,
   "close": 90.85,
   "closeDate": "2026-12-03"
  },
  "ADP": {
   "price": 315.21,
   "date": "2026-12-03",
   "changePct": -0.6,
   "close": 315.21,
   "closeDate": "2026-12-03"
  },
  "FAST": {
   "price": 53.61,
   "date": "2026-12-03",
   "changePct": 0.7,
   "close": 53.61,
   "closeDate": "2026-12-03"
  },
  "VRT": {
   "price": 205.54,
   "date": "2026-12-03",
   "changePct": 1.3,
   "close": 205.54,
   "closeDate": "2026-12-03"
  },
  "CSCO": {
   "price": 109.06,
   "date": "2026-12-03",
   "changePct": 7.5,
   "close": 109.06,
   "closeDate": "2026-12-03"
  },
  "TEL": {
   "price": 216.41,
   "date": "2026-12-03",
   "changePct": 1.6,
   "close": 216.41,
   "closeDate": "2026-12-03"
  },
  "RMD": {
   "price": 235,
   "date": "2026-12-03",
   "changePct": -0.6,
   "close": 235,
   "closeDate": "2026-12-03"
  },
  "DG": {
   "price": 134.02,
   "date": "2026-12-03",
   "changePct": 0.5,
   "close": 134.02,
   "closeDate": "2026-12-03"
  },
  "DXCM": {
   "price": 71.54,
   "date": "2026-12-03",
   "changePct": -15.9,
   "close": 71.54,
   "closeDate": "2026-12-03"
  },
  "ABNB": {
   "price": 182.18,
   "date": "2026-12-03",
   "changePct": -1.2,
   "close": 182.18,
   "closeDate": "2026-12-03"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5518.27,
   "date": "2026-12-03",
   "changePct": 3.2,
   "close": 5518.27,
   "closeDate": "2026-12-03",
   "at": "2026-12-03T22:14:10Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7405.98,
   "date": "2026-12-03",
   "changePct": 0.1,
   "close": 7405.98,
   "closeDate": "2026-12-03",
   "at": "2026-12-03T22:14:10Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 219.94,
   "date": "2026-12-03",
   "changePct": 0.1,
   "close": 219.94,
   "closeDate": "2026-12-03",
   "at": "2026-12-03T22:14:11Z"
  }
 }
};
