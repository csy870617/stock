// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-11-30",
 "quotes": {
  "103590": {
   "price": 58000,
   "date": "2026-11-30",
   "changePct": 8,
   "close": 58000,
   "closeDate": "2026-11-30"
  },
  "105560": {
   "price": 145400,
   "date": "2026-11-30",
   "changePct": 0.3,
   "close": 145400,
   "closeDate": "2026-11-30"
  },
  "138040": {
   "price": 130100,
   "date": "2026-11-30",
   "changePct": 4.2,
   "close": 130100,
   "closeDate": "2026-11-30"
  },
  "139130": {
   "price": 15710,
   "date": "2026-11-30",
   "changePct": 2.2,
   "close": 15710,
   "closeDate": "2026-11-30"
  },
  "175330": {
   "price": 24200,
   "date": "2026-11-30",
   "changePct": 0,
   "close": 24200,
   "closeDate": "2026-11-30"
  },
  "192820": {
   "price": 321000,
   "date": "2026-11-30",
   "changePct": 1.9,
   "close": 321000,
   "closeDate": "2026-11-30"
  },
  "207940": {
   "price": 1340000,
   "date": "2026-11-30",
   "changePct": -0.8,
   "close": 1340000,
   "closeDate": "2026-11-30"
  },
  "241560": {
   "price": 49450,
   "date": "2026-11-30",
   "changePct": 1.1,
   "close": 49450,
   "closeDate": "2026-11-30"
  },
  "267250": {
   "price": 126400,
   "date": "2026-11-30",
   "changePct": 6.5,
   "close": 126400,
   "closeDate": "2026-11-30"
  },
  "267260": {
   "price": 453000,
   "date": "2026-11-30",
   "changePct": 8.2,
   "close": 453000,
   "closeDate": "2026-11-30"
  },
  "267270": {
   "price": 85500,
   "date": "2026-11-30",
   "changePct": 6.5,
   "close": 85500,
   "closeDate": "2026-11-30"
  },
  "271560": {
   "price": 112900,
   "date": "2026-11-30",
   "changePct": -1.7,
   "close": 112900,
   "closeDate": "2026-11-30"
  },
  "298040": {
   "price": 1895000,
   "date": "2026-11-30",
   "changePct": 9.9,
   "close": 1895000,
   "closeDate": "2026-11-30"
  },
  "316140": {
   "price": 31200,
   "date": "2026-11-30",
   "changePct": 0.3,
   "close": 31200,
   "closeDate": "2026-11-30"
  },
  "323410": {
   "price": 22600,
   "date": "2026-11-30",
   "changePct": 0.4,
   "close": 22600,
   "closeDate": "2026-11-30"
  },
  "361610": {
   "price": 11320,
   "date": "2026-11-30",
   "changePct": 0.4,
   "close": 11320,
   "closeDate": "2026-11-30"
  },
  "402340": {
   "price": 770000,
   "date": "2026-11-30",
   "changePct": 12.1,
   "close": 770000,
   "closeDate": "2026-11-30"
  },
  "005930": {
   "price": 191700,
   "date": "2026-11-30",
   "changePct": 7,
   "close": 191700,
   "closeDate": "2026-11-30"
  },
  "055550": {
   "price": 85400,
   "date": "2026-11-30",
   "changePct": 1.8,
   "close": 85400,
   "closeDate": "2026-11-30"
  },
  "000810": {
   "price": 555000,
   "date": "2026-11-30",
   "changePct": 5.9,
   "close": 555000,
   "closeDate": "2026-11-30"
  },
  "012450": {
   "price": 679000,
   "date": "2026-11-30",
   "changePct": 2.4,
   "close": 679000,
   "closeDate": "2026-11-30"
  },
  "009540": {
   "price": 238500,
   "date": "2026-11-30",
   "changePct": 3.5,
   "close": 238500,
   "closeDate": "2026-11-30"
  },
  "068270": {
   "price": 221500,
   "date": "2026-11-30",
   "changePct": 0.2,
   "close": 221500,
   "closeDate": "2026-11-30"
  },
  "000270": {
   "price": 99000,
   "date": "2026-11-30",
   "changePct": 4.5,
   "close": 99000,
   "closeDate": "2026-11-30"
  },
  "032640": {
   "price": 14380,
   "date": "2026-11-30",
   "changePct": -1.8,
   "close": 14380,
   "closeDate": "2026-11-30"
  },
  "029780": {
   "price": 43450,
   "date": "2026-11-30",
   "changePct": 4.1,
   "close": 43450,
   "closeDate": "2026-11-30"
  },
  "035900": {
   "price": 52200,
   "date": "2026-11-30",
   "changePct": 4.2,
   "close": 52200,
   "closeDate": "2026-11-30"
  },
  "036570": {
   "price": 188200,
   "date": "2026-11-30",
   "changePct": -0.4,
   "close": 188200,
   "closeDate": "2026-11-30"
  },
  "035720": {
   "price": 31500,
   "date": "2026-11-30",
   "changePct": 1.4,
   "close": 31500,
   "closeDate": "2026-11-30"
  },
  "001040": {
   "price": 132900,
   "date": "2026-11-30",
   "changePct": 2.5,
   "close": 132900,
   "closeDate": "2026-11-30"
  },
  "012750": {
   "price": 102600,
   "date": "2026-11-30",
   "changePct": 0.4,
   "close": 102600,
   "closeDate": "2026-11-30"
  },
  "000660": {
   "price": 1237000,
   "date": "2026-11-30",
   "changePct": 11.4,
   "close": 1237000,
   "closeDate": "2026-11-30"
  },
  "086790": {
   "price": 118600,
   "date": "2026-11-30",
   "changePct": 0.3,
   "close": 118600,
   "closeDate": "2026-11-30"
  },
  "001120": {
   "price": 33550,
   "date": "2026-11-30",
   "changePct": 2.8,
   "close": 33550,
   "closeDate": "2026-11-30"
  },
  "005830": {
   "price": 163600,
   "date": "2026-11-30",
   "changePct": 1.8,
   "close": 163600,
   "closeDate": "2026-11-30"
  },
  "066570": {
   "price": 154500,
   "date": "2026-11-30",
   "changePct": 6.7,
   "close": 154500,
   "closeDate": "2026-11-30"
  },
  "086280": {
   "price": 211500,
   "date": "2026-11-30",
   "changePct": 4.4,
   "close": 211500,
   "closeDate": "2026-11-30"
  },
  "018260": {
   "price": 207000,
   "date": "2026-11-30",
   "changePct": 2.7,
   "close": 207000,
   "closeDate": "2026-11-30"
  },
  "005850": {
   "price": 40400,
   "date": "2026-11-30",
   "changePct": 3.1,
   "close": 40400,
   "closeDate": "2026-11-30"
  },
  "005490": {
   "price": 259500,
   "date": "2026-11-30",
   "changePct": 0.4,
   "close": 259500,
   "closeDate": "2026-11-30"
  },
  "035420": {
   "price": 164200,
   "date": "2026-11-30",
   "changePct": 0.5,
   "close": 164200,
   "closeDate": "2026-11-30"
  },
  "010120": {
   "price": 131600,
   "date": "2026-11-30",
   "changePct": 8.1,
   "close": 131600,
   "closeDate": "2026-11-30"
  },
  "030200": {
   "price": 44000,
   "date": "2026-11-30",
   "changePct": -1.5,
   "close": 44000,
   "closeDate": "2026-11-30"
  },
  "012330": {
   "price": 357000,
   "date": "2026-11-30",
   "changePct": 5.3,
   "close": 357000,
   "closeDate": "2026-11-30"
  },
  "047050": {
   "price": 48000,
   "date": "2026-11-30",
   "changePct": 0.5,
   "close": 48000,
   "closeDate": "2026-11-30"
  },
  "042700": {
   "price": 167900,
   "date": "2026-11-30",
   "changePct": 4.2,
   "close": 167900,
   "closeDate": "2026-11-30"
  },
  "064400": {
   "price": 74700,
   "date": "2026-11-30",
   "changePct": 3.8,
   "close": 74700,
   "closeDate": "2026-11-30"
  },
  "095340": {
   "price": 138000,
   "date": "2026-11-30",
   "changePct": 9.1,
   "close": 138000,
   "closeDate": "2026-11-30"
  },
  "000100": {
   "price": 82000,
   "date": "2026-11-30",
   "changePct": -1.4,
   "close": 82000,
   "closeDate": "2026-11-30"
  },
  "033780": {
   "price": 173900,
   "date": "2026-11-30",
   "changePct": -1.3,
   "close": 173900,
   "closeDate": "2026-11-30"
  },
  "009450": {
   "price": 66200,
   "date": "2026-11-30",
   "changePct": 6.1,
   "close": 66200,
   "closeDate": "2026-11-30"
  },
  "MSFT": {
   "price": 486.72,
   "date": "2026-11-30",
   "changePct": -1.2,
   "close": 492.85,
   "closeDate": "2026-11-27"
  },
  "V": {
   "price": 429.73,
   "date": "2026-11-30",
   "changePct": 0,
   "close": 429.56,
   "closeDate": "2026-11-27"
  },
  "MA": {
   "price": 665.05,
   "date": "2026-11-30",
   "changePct": -0.3,
   "close": 666.96,
   "closeDate": "2026-11-27"
  },
  "GOOGL": {
   "price": 292.45,
   "date": "2026-11-30",
   "changePct": 6.4,
   "close": 274.96,
   "closeDate": "2026-11-27"
  },
  "NVDA": {
   "price": 151.18,
   "date": "2026-11-30",
   "changePct": 0.5,
   "close": 150.49,
   "closeDate": "2026-11-27"
  },
  "META": {
   "price": 632.67,
   "date": "2026-11-30",
   "changePct": 0.6,
   "close": 628.96,
   "closeDate": "2026-11-27"
  },
  "AVGO": {
   "price": 327.87,
   "date": "2026-11-30",
   "changePct": 5,
   "close": 312.34,
   "closeDate": "2026-11-27"
  },
  "TSM": {
   "price": 366.89,
   "date": "2026-11-30",
   "changePct": 3.8,
   "close": 353.34,
   "closeDate": "2026-11-27"
  },
  "UBER": {
   "price": 65.84,
   "date": "2026-11-30",
   "changePct": -1.2,
   "close": 66.63,
   "closeDate": "2026-11-27"
  },
  "GM": {
   "price": 84.365,
   "date": "2026-11-30",
   "changePct": -1,
   "close": 85.2,
   "closeDate": "2026-11-27"
  },
  "VZ": {
   "price": 47.044,
   "date": "2026-11-30",
   "changePct": -1,
   "close": 47.54,
   "closeDate": "2026-11-27"
  },
  "C": {
   "price": 117.09,
   "date": "2026-11-30",
   "changePct": 1.3,
   "close": 115.59,
   "closeDate": "2026-11-27"
  },
  "DUK": {
   "price": 130.86,
   "date": "2026-11-30",
   "changePct": -0.8,
   "close": 131.91,
   "closeDate": "2026-11-27"
  },
  "KO": {
   "price": 96.385,
   "date": "2026-11-30",
   "changePct": -1,
   "close": 97.4,
   "closeDate": "2026-11-27"
  },
  "JNJ": {
   "price": 273.365,
   "date": "2026-11-30",
   "changePct": -0.8,
   "close": 275.51,
   "closeDate": "2026-11-27"
  },
  "LLY": {
   "price": 1399.79,
   "date": "2026-11-30",
   "changePct": 0.5,
   "close": 1392.38,
   "closeDate": "2026-11-27"
  },
  "CI": {
   "price": 271.995,
   "date": "2026-11-30",
   "changePct": 0,
   "close": 272.12,
   "closeDate": "2026-11-27"
  },
  "TSLA": {
   "price": 412.64,
   "date": "2026-11-30",
   "changePct": 3.2,
   "close": 400,
   "closeDate": "2026-11-27"
  },
  "AAPL": {
   "price": 354.905,
   "date": "2026-11-30",
   "changePct": -1,
   "close": 358.54,
   "closeDate": "2026-11-27"
  },
  "MU": {
   "price": 702.25,
   "date": "2026-11-30",
   "changePct": 8.5,
   "close": 646.95,
   "closeDate": "2026-11-27"
  },
  "MDT": {
   "price": 94.52,
   "date": "2026-11-30",
   "changePct": -0.9,
   "close": 95.41,
   "closeDate": "2026-11-27"
  },
  "IREN": {
   "price": 15.125,
   "date": "2026-11-30",
   "changePct": 11.1,
   "close": 13.61,
   "closeDate": "2026-11-27"
  },
  "DVN": {
   "price": 43.865,
   "date": "2026-11-30",
   "changePct": 2.4,
   "close": 42.84,
   "closeDate": "2026-11-27"
  },
  "GS": {
   "price": 830.06,
   "date": "2026-11-30",
   "changePct": 2.1,
   "close": 812.87,
   "closeDate": "2026-11-27"
  },
  "AMP": {
   "price": 504.01,
   "date": "2026-11-30",
   "changePct": -0.6,
   "close": 507.12,
   "closeDate": "2026-11-27"
  },
  "PNC": {
   "price": 221.5,
   "date": "2026-11-30",
   "changePct": -0.5,
   "close": 222.7,
   "closeDate": "2026-11-27"
  },
  "MTB": {
   "price": 214.92,
   "date": "2026-11-30",
   "changePct": -0.9,
   "close": 216.87,
   "closeDate": "2026-11-27"
  },
  "SO": {
   "price": 94.265,
   "date": "2026-11-30",
   "changePct": -0.8,
   "close": 95.04,
   "closeDate": "2026-11-27"
  },
  "WEC": {
   "price": 117.851,
   "date": "2026-11-30",
   "changePct": -1,
   "close": 119.08,
   "closeDate": "2026-11-27"
  },
  "TJX": {
   "price": 139.725,
   "date": "2026-11-30",
   "changePct": -2.8,
   "close": 143.77,
   "closeDate": "2026-11-27"
  },
  "ANET": {
   "price": 182.79,
   "date": "2026-11-30",
   "changePct": 4.6,
   "close": 174.73,
   "closeDate": "2026-11-27"
  },
  "GD": {
   "price": 361.69,
   "date": "2026-11-30",
   "changePct": -0.5,
   "close": 363.36,
   "closeDate": "2026-11-27"
  },
  "LMT": {
   "price": 608.245,
   "date": "2026-11-30",
   "changePct": 0.4,
   "close": 605.88,
   "closeDate": "2026-11-27"
  },
  "CB": {
   "price": 377.87,
   "date": "2026-11-30",
   "changePct": -0.8,
   "close": 381.02,
   "closeDate": "2026-11-27"
  },
  "GILD": {
   "price": 175.845,
   "date": "2026-11-30",
   "changePct": -0.7,
   "close": 177,
   "closeDate": "2026-11-27"
  },
  "BRK.B": {
   "price": 577.13,
   "date": "2026-11-30",
   "changePct": -0.6,
   "close": 580.79,
   "closeDate": "2026-11-27"
  },
  "TMO": {
   "price": 687.21,
   "date": "2026-11-30",
   "changePct": 0.6,
   "close": 683.04,
   "closeDate": "2026-11-27"
  },
  "ECL": {
   "price": 310.527,
   "date": "2026-11-30",
   "changePct": -0.4,
   "close": 311.67,
   "closeDate": "2026-11-27"
  },
  "RSG": {
   "price": 251.045,
   "date": "2026-11-30",
   "changePct": -0.9,
   "close": 253.26,
   "closeDate": "2026-11-27"
  },
  "CTAS": {
   "price": 226.16,
   "date": "2026-11-30",
   "changePct": -1.1,
   "close": 228.58,
   "closeDate": "2026-11-27"
  },
  "ORLY": {
   "price": 94.525,
   "date": "2026-11-30",
   "changePct": -1.8,
   "close": 96.28,
   "closeDate": "2026-11-27"
  },
  "ADP": {
   "price": 313.87,
   "date": "2026-11-30",
   "changePct": -1.7,
   "close": 319.43,
   "closeDate": "2026-11-27"
  },
  "FAST": {
   "price": 52.83,
   "date": "2026-11-30",
   "changePct": -1.1,
   "close": 53.41,
   "closeDate": "2026-11-27"
  },
  "VRT": {
   "price": 186.055,
   "date": "2026-11-30",
   "changePct": 4.1,
   "close": 178.71,
   "closeDate": "2026-11-27"
  },
  "CSCO": {
   "price": 98.1,
   "date": "2026-11-30",
   "changePct": 1.1,
   "close": 97.04,
   "closeDate": "2026-11-27"
  },
  "TEL": {
   "price": 217.865,
   "date": "2026-11-30",
   "changePct": 0,
   "close": 217.82,
   "closeDate": "2026-11-27"
  },
  "RMD": {
   "price": 238.95,
   "date": "2026-11-30",
   "changePct": -1.6,
   "close": 242.92,
   "closeDate": "2026-11-27"
  },
  "DG": {
   "price": 138.565,
   "date": "2026-11-30",
   "changePct": -0.2,
   "close": 138.84,
   "closeDate": "2026-11-27"
  },
  "DXCM": {
   "price": 82.27,
   "date": "2026-11-30",
   "changePct": -3.4,
   "close": 85.15,
   "closeDate": "2026-11-27"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5221.17,
   "date": "2026-11-30",
   "changePct": 6.2,
   "close": 5221.17,
   "closeDate": "2026-11-30",
   "at": "2026-11-30T19:40:54Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7349.58,
   "date": "2026-11-30",
   "changePct": 0.7,
   "close": 7297.4902,
   "closeDate": "2026-11-27",
   "at": "2026-11-30T19:40:54Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 217.97,
   "date": "2026-11-30",
   "changePct": -0.2,
   "close": 218.38,
   "closeDate": "2026-11-27",
   "at": "2026-11-30T19:40:55Z"
  }
 }
};
