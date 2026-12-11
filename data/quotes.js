// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-11",
 "quotes": {
  "103590": {
   "price": 58200,
   "date": "2026-12-11",
   "changePct": -6.9,
   "close": 58200,
   "closeDate": "2026-12-11"
  },
  "105560": {
   "price": 143400,
   "date": "2026-12-11",
   "changePct": -6.4,
   "close": 143400,
   "closeDate": "2026-12-11"
  },
  "139130": {
   "price": 15500,
   "date": "2026-12-11",
   "changePct": -6.5,
   "close": 15500,
   "closeDate": "2026-12-11"
  },
  "175330": {
   "price": 23450,
   "date": "2026-12-11",
   "changePct": -2.7,
   "close": 23450,
   "closeDate": "2026-12-11"
  },
  "192820": {
   "price": 339500,
   "date": "2026-12-11",
   "changePct": -0.9,
   "close": 339500,
   "closeDate": "2026-12-11"
  },
  "207940": {
   "price": 1447000,
   "date": "2026-12-11",
   "changePct": -0.9,
   "close": 1447000,
   "closeDate": "2026-12-11"
  },
  "241560": {
   "price": 46400,
   "date": "2026-12-11",
   "changePct": -3.6,
   "close": 46400,
   "closeDate": "2026-12-11"
  },
  "267250": {
   "price": 154400,
   "date": "2026-12-11",
   "changePct": -2.3,
   "close": 154400,
   "closeDate": "2026-12-11"
  },
  "267260": {
   "price": 511000,
   "date": "2026-12-11",
   "changePct": -4.1,
   "close": 511000,
   "closeDate": "2026-12-11"
  },
  "267270": {
   "price": 79000,
   "date": "2026-12-11",
   "changePct": -4.6,
   "close": 79000,
   "closeDate": "2026-12-11"
  },
  "271560": {
   "price": 118400,
   "date": "2026-12-11",
   "changePct": -1.3,
   "close": 118400,
   "closeDate": "2026-12-11"
  },
  "298040": {
   "price": 2080000,
   "date": "2026-12-11",
   "changePct": -6.3,
   "close": 2080000,
   "closeDate": "2026-12-11"
  },
  "316140": {
   "price": 30750,
   "date": "2026-12-11",
   "changePct": -5.8,
   "close": 30750,
   "closeDate": "2026-12-11"
  },
  "323410": {
   "price": 21950,
   "date": "2026-12-11",
   "changePct": -2.4,
   "close": 21950,
   "closeDate": "2026-12-11"
  },
  "361610": {
   "price": 11100,
   "date": "2026-12-11",
   "changePct": -5.3,
   "close": 11100,
   "closeDate": "2026-12-11"
  },
  "402340": {
   "price": 680000,
   "date": "2026-12-11",
   "changePct": -8.6,
   "close": 680000,
   "closeDate": "2026-12-11"
  },
  "005930": {
   "price": 175900,
   "date": "2026-12-11",
   "changePct": -5.9,
   "close": 175900,
   "closeDate": "2026-12-11"
  },
  "055550": {
   "price": 85300,
   "date": "2026-12-11",
   "changePct": -6.8,
   "close": 85300,
   "closeDate": "2026-12-11"
  },
  "000810": {
   "price": 548000,
   "date": "2026-12-11",
   "changePct": -3.5,
   "close": 548000,
   "closeDate": "2026-12-11"
  },
  "012450": {
   "price": 700000,
   "date": "2026-12-11",
   "changePct": -3,
   "close": 700000,
   "closeDate": "2026-12-11"
  },
  "009540": {
   "price": 252500,
   "date": "2026-12-11",
   "changePct": -0.4,
   "close": 252500,
   "closeDate": "2026-12-11"
  },
  "068270": {
   "price": 217500,
   "date": "2026-12-11",
   "changePct": -1.4,
   "close": 217500,
   "closeDate": "2026-12-11"
  },
  "000270": {
   "price": 97400,
   "date": "2026-12-11",
   "changePct": -0.8,
   "close": 97400,
   "closeDate": "2026-12-11"
  },
  "032640": {
   "price": 15340,
   "date": "2026-12-11",
   "changePct": -3.2,
   "close": 15340,
   "closeDate": "2026-12-11"
  },
  "029780": {
   "price": 41850,
   "date": "2026-12-11",
   "changePct": -2.1,
   "close": 41850,
   "closeDate": "2026-12-11"
  },
  "035900": {
   "price": 46700,
   "date": "2026-12-11",
   "changePct": -1.4,
   "close": 46700,
   "closeDate": "2026-12-11"
  },
  "036570": {
   "price": 184500,
   "date": "2026-12-11",
   "changePct": -2.9,
   "close": 184500,
   "closeDate": "2026-12-11"
  },
  "035720": {
   "price": 30350,
   "date": "2026-12-11",
   "changePct": -5.2,
   "close": 30350,
   "closeDate": "2026-12-11"
  },
  "001040": {
   "price": 133500,
   "date": "2026-12-11",
   "changePct": -3.1,
   "close": 133500,
   "closeDate": "2026-12-11"
  },
  "012750": {
   "price": 103600,
   "date": "2026-12-11",
   "changePct": -2.7,
   "close": 103600,
   "closeDate": "2026-12-11"
  },
  "000660": {
   "price": 1165000,
   "date": "2026-12-11",
   "changePct": -8.1,
   "close": 1165000,
   "closeDate": "2026-12-11"
  },
  "086790": {
   "price": 114000,
   "date": "2026-12-11",
   "changePct": -9.2,
   "close": 114000,
   "closeDate": "2026-12-11"
  },
  "001120": {
   "price": 35050,
   "date": "2026-12-11",
   "changePct": -2,
   "close": 35050,
   "closeDate": "2026-12-11"
  },
  "005830": {
   "price": 162500,
   "date": "2026-12-11",
   "changePct": -4.1,
   "close": 162500,
   "closeDate": "2026-12-11"
  },
  "066570": {
   "price": 145700,
   "date": "2026-12-11",
   "changePct": -6,
   "close": 145700,
   "closeDate": "2026-12-11"
  },
  "086280": {
   "price": 213000,
   "date": "2026-12-11",
   "changePct": -3.6,
   "close": 213000,
   "closeDate": "2026-12-11"
  },
  "018260": {
   "price": 277000,
   "date": "2026-12-11",
   "changePct": -5.8,
   "close": 277000,
   "closeDate": "2026-12-11"
  },
  "005850": {
   "price": 48450,
   "date": "2026-12-11",
   "changePct": 3.7,
   "close": 48450,
   "closeDate": "2026-12-11"
  },
  "005490": {
   "price": 277000,
   "date": "2026-12-11",
   "changePct": -3.1,
   "close": 277000,
   "closeDate": "2026-12-11"
  },
  "035420": {
   "price": 159000,
   "date": "2026-12-11",
   "changePct": -3.3,
   "close": 159000,
   "closeDate": "2026-12-11"
  },
  "010120": {
   "price": 142900,
   "date": "2026-12-11",
   "changePct": -6.9,
   "close": 142900,
   "closeDate": "2026-12-11"
  },
  "030200": {
   "price": 45300,
   "date": "2026-12-11",
   "changePct": -1.1,
   "close": 45300,
   "closeDate": "2026-12-11"
  },
  "012330": {
   "price": 374000,
   "date": "2026-12-11",
   "changePct": -2.1,
   "close": 374000,
   "closeDate": "2026-12-11"
  },
  "047050": {
   "price": 54200,
   "date": "2026-12-11",
   "changePct": -2,
   "close": 54200,
   "closeDate": "2026-12-11"
  },
  "042700": {
   "price": 158900,
   "date": "2026-12-11",
   "changePct": -6.7,
   "close": 158900,
   "closeDate": "2026-12-11"
  },
  "064400": {
   "price": 91100,
   "date": "2026-12-11",
   "changePct": -4.5,
   "close": 91100,
   "closeDate": "2026-12-11"
  },
  "095340": {
   "price": 106400,
   "date": "2026-12-11",
   "changePct": -7.2,
   "close": 106400,
   "closeDate": "2026-12-11"
  },
  "009450": {
   "price": 62700,
   "date": "2026-12-11",
   "changePct": -3.7,
   "close": 62700,
   "closeDate": "2026-12-11"
  },
  "096770": {
   "price": 94500,
   "date": "2026-12-11",
   "changePct": -4.4,
   "close": 94500,
   "closeDate": "2026-12-11"
  },
  "090430": {
   "price": 142400,
   "date": "2026-12-11",
   "changePct": -1.8,
   "close": 142400,
   "closeDate": "2026-12-11"
  },
  "MSFT": {
   "price": 441.6,
   "date": "2026-12-10",
   "changePct": -3.6,
   "close": 441.6,
   "closeDate": "2026-12-10"
  },
  "V": {
   "price": 430.51,
   "date": "2026-12-10",
   "changePct": -2.1,
   "close": 430.51,
   "closeDate": "2026-12-10"
  },
  "MA": {
   "price": 663.34,
   "date": "2026-12-10",
   "changePct": -2,
   "close": 663.34,
   "closeDate": "2026-12-10"
  },
  "GOOGL": {
   "price": 271.98,
   "date": "2026-12-10",
   "changePct": -3.7,
   "close": 271.98,
   "closeDate": "2026-12-10"
  },
  "META": {
   "price": 649.34,
   "date": "2026-12-10",
   "changePct": -0.3,
   "close": 649.34,
   "closeDate": "2026-12-10"
  },
  "AVGO": {
   "price": 322.66,
   "date": "2026-12-10",
   "changePct": 2,
   "close": 322.66,
   "closeDate": "2026-12-10"
  },
  "TSM": {
   "price": 324.26,
   "date": "2026-12-10",
   "changePct": -5,
   "close": 324.26,
   "closeDate": "2026-12-10"
  },
  "GM": {
   "price": 81.73,
   "date": "2026-12-10",
   "changePct": -1.6,
   "close": 81.73,
   "closeDate": "2026-12-10"
  },
  "VZ": {
   "price": 48.01,
   "date": "2026-12-10",
   "changePct": -0.8,
   "close": 48.01,
   "closeDate": "2026-12-10"
  },
  "C": {
   "price": 108.99,
   "date": "2026-12-10",
   "changePct": -3.2,
   "close": 108.99,
   "closeDate": "2026-12-10"
  },
  "DUK": {
   "price": 129.09,
   "date": "2026-12-10",
   "changePct": -0.5,
   "close": 129.09,
   "closeDate": "2026-12-10"
  },
  "KO": {
   "price": 95.18,
   "date": "2026-12-10",
   "changePct": -0.9,
   "close": 95.18,
   "closeDate": "2026-12-10"
  },
  "JNJ": {
   "price": 257.19,
   "date": "2026-12-10",
   "changePct": -3.5,
   "close": 257.19,
   "closeDate": "2026-12-10"
  },
  "LLY": {
   "price": 1369.98,
   "date": "2026-12-10",
   "changePct": -2.7,
   "close": 1369.98,
   "closeDate": "2026-12-10"
  },
  "CI": {
   "price": 265.29,
   "date": "2026-12-10",
   "changePct": -1.1,
   "close": 265.29,
   "closeDate": "2026-12-10"
  },
  "TSLA": {
   "price": 347.87,
   "date": "2026-12-10",
   "changePct": -0.3,
   "close": 347.87,
   "closeDate": "2026-12-10"
  },
  "AAPL": {
   "price": 341.43,
   "date": "2026-12-10",
   "changePct": -3.1,
   "close": 341.43,
   "closeDate": "2026-12-10"
  },
  "MU": {
   "price": 709.77,
   "date": "2026-12-10",
   "changePct": -4,
   "close": 709.77,
   "closeDate": "2026-12-10"
  },
  "MDT": {
   "price": 89.86,
   "date": "2026-12-10",
   "changePct": -3.4,
   "close": 89.86,
   "closeDate": "2026-12-10"
  },
  "IREN": {
   "price": 13.74,
   "date": "2026-12-10",
   "changePct": -3.8,
   "close": 13.74,
   "closeDate": "2026-12-10"
  },
  "DVN": {
   "price": 43.08,
   "date": "2026-12-10",
   "changePct": -0.9,
   "close": 43.08,
   "closeDate": "2026-12-10"
  },
  "GS": {
   "price": 790.64,
   "date": "2026-12-10",
   "changePct": -3.1,
   "close": 790.64,
   "closeDate": "2026-12-10"
  },
  "AMP": {
   "price": 475.03,
   "date": "2026-12-10",
   "changePct": -3.1,
   "close": 475.03,
   "closeDate": "2026-12-10"
  },
  "PNC": {
   "price": 200.75,
   "date": "2026-12-10",
   "changePct": -3.5,
   "close": 200.75,
   "closeDate": "2026-12-10"
  },
  "MTB": {
   "price": 195.01,
   "date": "2026-12-10",
   "changePct": -2.8,
   "close": 195.01,
   "closeDate": "2026-12-10"
  },
  "SO": {
   "price": 93.93,
   "date": "2026-12-10",
   "changePct": -0.6,
   "close": 93.93,
   "closeDate": "2026-12-10"
  },
  "WEC": {
   "price": 117.49,
   "date": "2026-12-10",
   "changePct": -0.5,
   "close": 117.49,
   "closeDate": "2026-12-10"
  },
  "TJX": {
   "price": 133.01,
   "date": "2026-12-10",
   "changePct": -3.3,
   "close": 133.01,
   "closeDate": "2026-12-10"
  },
  "ANET": {
   "price": 188.07,
   "date": "2026-12-10",
   "changePct": -3.6,
   "close": 188.07,
   "closeDate": "2026-12-10"
  },
  "GD": {
   "price": 377.08,
   "date": "2026-12-10",
   "changePct": -0.6,
   "close": 377.08,
   "closeDate": "2026-12-10"
  },
  "LMT": {
   "price": 618.35,
   "date": "2026-12-10",
   "changePct": -0.6,
   "close": 618.35,
   "closeDate": "2026-12-10"
  },
  "CB": {
   "price": 366.34,
   "date": "2026-12-10",
   "changePct": -1.6,
   "close": 366.34,
   "closeDate": "2026-12-10"
  },
  "GILD": {
   "price": 169.39,
   "date": "2026-12-10",
   "changePct": -1.3,
   "close": 169.39,
   "closeDate": "2026-12-10"
  },
  "BRK.B": {
   "price": 563.55,
   "date": "2026-12-10",
   "changePct": -1.4,
   "close": 563.55,
   "closeDate": "2026-12-10"
  },
  "TMO": {
   "price": 673.88,
   "date": "2026-12-10",
   "changePct": -3.2,
   "close": 673.88,
   "closeDate": "2026-12-10"
  },
  "ECL": {
   "price": 300,
   "date": "2026-12-10",
   "changePct": -3.2,
   "close": 300,
   "closeDate": "2026-12-10"
  },
  "RSG": {
   "price": 246.58,
   "date": "2026-12-10",
   "changePct": -1.2,
   "close": 246.58,
   "closeDate": "2026-12-10"
  },
  "CTAS": {
   "price": 220.3,
   "date": "2026-12-10",
   "changePct": -1.7,
   "close": 220.3,
   "closeDate": "2026-12-10"
  },
  "ADP": {
   "price": 316.38,
   "date": "2026-12-10",
   "changePct": -1.7,
   "close": 316.38,
   "closeDate": "2026-12-10"
  },
  "FAST": {
   "price": 51.69,
   "date": "2026-12-10",
   "changePct": -3.3,
   "close": 51.69,
   "closeDate": "2026-12-10"
  },
  "VRT": {
   "price": 170.46,
   "date": "2026-12-10",
   "changePct": -7.9,
   "close": 170.46,
   "closeDate": "2026-12-10"
  },
  "CSCO": {
   "price": 116.08,
   "date": "2026-12-10",
   "changePct": -3.7,
   "close": 116.08,
   "closeDate": "2026-12-10"
  },
  "TEL": {
   "price": 198.97,
   "date": "2026-12-10",
   "changePct": -5.3,
   "close": 198.97,
   "closeDate": "2026-12-10"
  },
  "RMD": {
   "price": 231.33,
   "date": "2026-12-10",
   "changePct": -2.9,
   "close": 231.33,
   "closeDate": "2026-12-10"
  },
  "DG": {
   "price": 134.83,
   "date": "2026-12-10",
   "changePct": 0.1,
   "close": 134.83,
   "closeDate": "2026-12-10"
  },
  "ABNB": {
   "price": 184.07,
   "date": "2026-12-10",
   "changePct": -2.9,
   "close": 184.07,
   "closeDate": "2026-12-10"
  },
  "AMAT": {
   "price": 296.9,
   "date": "2026-12-10",
   "changePct": -8.9,
   "close": 296.9,
   "closeDate": "2026-12-10"
  },
  "PPL": {
   "price": 33.72,
   "date": "2026-12-10",
   "changePct": -2.9,
   "close": 33.72,
   "closeDate": "2026-12-10"
  },
  "MEDP": {
   "price": 608.55,
   "date": "2026-12-10",
   "changePct": -2.3,
   "close": 608.55,
   "closeDate": "2026-12-10"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5064.32,
   "date": "2026-12-11",
   "changePct": -5.4,
   "close": 5064.32,
   "closeDate": "2026-12-11",
   "at": "2026-12-11T10:26:36Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7046.57,
   "date": "2026-12-10",
   "changePct": -2.9,
   "close": 7046.57,
   "closeDate": "2026-12-10",
   "at": "2026-12-11T10:26:36Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 212.25,
   "date": "2026-12-10",
   "changePct": -2.8,
   "close": 212.25,
   "closeDate": "2026-12-10",
   "at": "2026-12-11T10:26:36Z"
  }
 }
};
