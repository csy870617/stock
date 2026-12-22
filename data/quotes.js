// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-22",
 "quotes": {
  "103590": {
   "price": 62400,
   "date": "2026-12-22",
   "changePct": -1.4,
   "close": 62400,
   "closeDate": "2026-12-22"
  },
  "105560": {
   "price": 140100,
   "date": "2026-12-22",
   "changePct": -0.1,
   "close": 140100,
   "closeDate": "2026-12-22"
  },
  "139130": {
   "price": 15500,
   "date": "2026-12-22",
   "changePct": 0.8,
   "close": 15500,
   "closeDate": "2026-12-22"
  },
  "175330": {
   "price": 23600,
   "date": "2026-12-22",
   "changePct": -0.6,
   "close": 23600,
   "closeDate": "2026-12-22"
  },
  "192820": {
   "price": 350500,
   "date": "2026-12-22",
   "changePct": 1.7,
   "close": 350500,
   "closeDate": "2026-12-22"
  },
  "207940": {
   "price": 1405000,
   "date": "2026-12-22",
   "changePct": 2.9,
   "close": 1405000,
   "closeDate": "2026-12-22"
  },
  "232140": {
   "price": 16060,
   "date": "2026-12-22",
   "changePct": -4.3,
   "close": 16060,
   "closeDate": "2026-12-22"
  },
  "241560": {
   "price": 47500,
   "date": "2026-12-22",
   "changePct": 0.4,
   "close": 47500,
   "closeDate": "2026-12-22"
  },
  "267250": {
   "price": 147500,
   "date": "2026-12-22",
   "changePct": -0.2,
   "close": 147500,
   "closeDate": "2026-12-22"
  },
  "267260": {
   "price": 554000,
   "date": "2026-12-22",
   "changePct": -3,
   "close": 554000,
   "closeDate": "2026-12-22"
  },
  "267270": {
   "price": 87600,
   "date": "2026-12-22",
   "changePct": -0.2,
   "close": 87600,
   "closeDate": "2026-12-22"
  },
  "271560": {
   "price": 115800,
   "date": "2026-12-22",
   "changePct": 1,
   "close": 115800,
   "closeDate": "2026-12-22"
  },
  "298040": {
   "price": 2207000,
   "date": "2026-12-22",
   "changePct": -0.8,
   "close": 2207000,
   "closeDate": "2026-12-22"
  },
  "316140": {
   "price": 29450,
   "date": "2026-12-22",
   "changePct": 0.3,
   "close": 29450,
   "closeDate": "2026-12-22"
  },
  "323410": {
   "price": 21600,
   "date": "2026-12-22",
   "changePct": 0.7,
   "close": 21600,
   "closeDate": "2026-12-22"
  },
  "356860": {
   "price": 45350,
   "date": "2026-12-22",
   "changePct": -5.2,
   "close": 45350,
   "closeDate": "2026-12-22"
  },
  "361610": {
   "price": 10930,
   "date": "2026-12-22",
   "changePct": -0.1,
   "close": 10930,
   "closeDate": "2026-12-22"
  },
  "402340": {
   "price": 691000,
   "date": "2026-12-22",
   "changePct": -5.9,
   "close": 691000,
   "closeDate": "2026-12-22"
  },
  "005930": {
   "price": 178900,
   "date": "2026-12-22",
   "changePct": -3.6,
   "close": 178900,
   "closeDate": "2026-12-22"
  },
  "055550": {
   "price": 83900,
   "date": "2026-12-22",
   "changePct": 0.4,
   "close": 83900,
   "closeDate": "2026-12-22"
  },
  "000810": {
   "price": 583000,
   "date": "2026-12-22",
   "changePct": -0.7,
   "close": 583000,
   "closeDate": "2026-12-22"
  },
  "012450": {
   "price": 726000,
   "date": "2026-12-22",
   "changePct": 3.9,
   "close": 726000,
   "closeDate": "2026-12-22"
  },
  "009540": {
   "price": 266500,
   "date": "2026-12-22",
   "changePct": 1.9,
   "close": 266500,
   "closeDate": "2026-12-22"
  },
  "068270": {
   "price": 213500,
   "date": "2026-12-22",
   "changePct": 2.9,
   "close": 213500,
   "closeDate": "2026-12-22"
  },
  "000270": {
   "price": 107000,
   "date": "2026-12-22",
   "changePct": 3.7,
   "close": 107000,
   "closeDate": "2026-12-22"
  },
  "032640": {
   "price": 14700,
   "date": "2026-12-22",
   "changePct": 0.7,
   "close": 14700,
   "closeDate": "2026-12-22"
  },
  "029780": {
   "price": 44250,
   "date": "2026-12-22",
   "changePct": 1.5,
   "close": 44250,
   "closeDate": "2026-12-22"
  },
  "035900": {
   "price": 47100,
   "date": "2026-12-22",
   "changePct": 2.1,
   "close": 47100,
   "closeDate": "2026-12-22"
  },
  "036570": {
   "price": 179700,
   "date": "2026-12-22",
   "changePct": 0.7,
   "close": 179700,
   "closeDate": "2026-12-22"
  },
  "035720": {
   "price": 30400,
   "date": "2026-12-22",
   "changePct": 0.2,
   "close": 30400,
   "closeDate": "2026-12-22"
  },
  "001040": {
   "price": 120500,
   "date": "2026-12-22",
   "changePct": 0.8,
   "close": 120500,
   "closeDate": "2026-12-22"
  },
  "012750": {
   "price": 99200,
   "date": "2026-12-22",
   "changePct": -0.2,
   "close": 99200,
   "closeDate": "2026-12-22"
  },
  "000660": {
   "price": 1182000,
   "date": "2026-12-22",
   "changePct": -5.2,
   "close": 1182000,
   "closeDate": "2026-12-22"
  },
  "086790": {
   "price": 111000,
   "date": "2026-12-22",
   "changePct": 0.2,
   "close": 111000,
   "closeDate": "2026-12-22"
  },
  "001120": {
   "price": 32400,
   "date": "2026-12-22",
   "changePct": -2.3,
   "close": 32400,
   "closeDate": "2026-12-22"
  },
  "005830": {
   "price": 170200,
   "date": "2026-12-22",
   "changePct": 1.4,
   "close": 170200,
   "closeDate": "2026-12-22"
  },
  "066570": {
   "price": 167600,
   "date": "2026-12-22",
   "changePct": -0.6,
   "close": 167600,
   "closeDate": "2026-12-22"
  },
  "086280": {
   "price": 228000,
   "date": "2026-12-22",
   "changePct": 1.3,
   "close": 228000,
   "closeDate": "2026-12-22"
  },
  "018260": {
   "price": 293000,
   "date": "2026-12-22",
   "changePct": 1,
   "close": 293000,
   "closeDate": "2026-12-22"
  },
  "005850": {
   "price": 53100,
   "date": "2026-12-22",
   "changePct": 0.4,
   "close": 53100,
   "closeDate": "2026-12-22"
  },
  "005490": {
   "price": 273500,
   "date": "2026-12-22",
   "changePct": 0,
   "close": 273500,
   "closeDate": "2026-12-22"
  },
  "035420": {
   "price": 155800,
   "date": "2026-12-22",
   "changePct": -0.5,
   "close": 155800,
   "closeDate": "2026-12-22"
  },
  "010120": {
   "price": 154000,
   "date": "2026-12-22",
   "changePct": -1.7,
   "close": 154000,
   "closeDate": "2026-12-22"
  },
  "030200": {
   "price": 46800,
   "date": "2026-12-22",
   "changePct": 1.1,
   "close": 46800,
   "closeDate": "2026-12-22"
  },
  "012330": {
   "price": 450500,
   "date": "2026-12-22",
   "changePct": 0.8,
   "close": 450500,
   "closeDate": "2026-12-22"
  },
  "047050": {
   "price": 49250,
   "date": "2026-12-22",
   "changePct": -0.2,
   "close": 49250,
   "closeDate": "2026-12-22"
  },
  "042700": {
   "price": 168100,
   "date": "2026-12-22",
   "changePct": -6.5,
   "close": 168100,
   "closeDate": "2026-12-22"
  },
  "064400": {
   "price": 98400,
   "date": "2026-12-22",
   "changePct": -0.1,
   "close": 98400,
   "closeDate": "2026-12-22"
  },
  "095340": {
   "price": 119600,
   "date": "2026-12-22",
   "changePct": -2.6,
   "close": 119600,
   "closeDate": "2026-12-22"
  },
  "009450": {
   "price": 66000,
   "date": "2026-12-22",
   "changePct": 3,
   "close": 66000,
   "closeDate": "2026-12-22"
  },
  "096770": {
   "price": 92400,
   "date": "2026-12-22",
   "changePct": -1.1,
   "close": 92400,
   "closeDate": "2026-12-22"
  },
  "016360": {
   "price": 80300,
   "date": "2026-12-22",
   "changePct": -0.5,
   "close": 80300,
   "closeDate": "2026-12-22"
  },
  "MSFT": {
   "price": 459.42,
   "date": "2026-12-22",
   "changePct": 0.1,
   "close": 458.76,
   "closeDate": "2026-12-21"
  },
  "V": {
   "price": 437.59,
   "date": "2026-12-22",
   "changePct": 1.1,
   "close": 432.7,
   "closeDate": "2026-12-21"
  },
  "MA": {
   "price": 666.38,
   "date": "2026-12-22",
   "changePct": 1.1,
   "close": 658.99,
   "closeDate": "2026-12-21"
  },
  "GOOGL": {
   "price": 287.6,
   "date": "2026-12-22",
   "changePct": -0.9,
   "close": 290.16,
   "closeDate": "2026-12-21"
  },
  "META": {
   "price": 727.59,
   "date": "2026-12-22",
   "changePct": 0.7,
   "close": 722.49,
   "closeDate": "2026-12-21"
  },
  "AVGO": {
   "price": 383.291,
   "date": "2026-12-22",
   "changePct": -4.1,
   "close": 399.79,
   "closeDate": "2026-12-21"
  },
  "TSM": {
   "price": 342.605,
   "date": "2026-12-22",
   "changePct": -4.3,
   "close": 358.04,
   "closeDate": "2026-12-21"
  },
  "GM": {
   "price": 91.85,
   "date": "2026-12-22",
   "changePct": 0.5,
   "close": 91.43,
   "closeDate": "2026-12-21"
  },
  "VZ": {
   "price": 50.32,
   "date": "2026-12-22",
   "changePct": 0.3,
   "close": 50.18,
   "closeDate": "2026-12-21"
  },
  "C": {
   "price": 110.41,
   "date": "2026-12-22",
   "changePct": -0.2,
   "close": 110.65,
   "closeDate": "2026-12-21"
  },
  "DUK": {
   "price": 126.485,
   "date": "2026-12-22",
   "changePct": 0.7,
   "close": 125.64,
   "closeDate": "2026-12-21"
  },
  "KO": {
   "price": 93.74,
   "date": "2026-12-22",
   "changePct": 1,
   "close": 92.78,
   "closeDate": "2026-12-21"
  },
  "JNJ": {
   "price": 258.019,
   "date": "2026-12-22",
   "changePct": 1.4,
   "close": 254.43,
   "closeDate": "2026-12-21"
  },
  "LLY": {
   "price": 1344.23,
   "date": "2026-12-22",
   "changePct": 2.3,
   "close": 1314.47,
   "closeDate": "2026-12-21"
  },
  "CI": {
   "price": 264.15,
   "date": "2026-12-22",
   "changePct": 1.4,
   "close": 260.63,
   "closeDate": "2026-12-21"
  },
  "TSLA": {
   "price": 387.23,
   "date": "2026-12-22",
   "changePct": -1.1,
   "close": 391.54,
   "closeDate": "2026-12-21"
  },
  "AAPL": {
   "price": 344.695,
   "date": "2026-12-22",
   "changePct": 0.8,
   "close": 342.01,
   "closeDate": "2026-12-21"
  },
  "MU": {
   "price": 751.65,
   "date": "2026-12-22",
   "changePct": -6,
   "close": 800,
   "closeDate": "2026-12-21"
  },
  "MDT": {
   "price": 93.65,
   "date": "2026-12-22",
   "changePct": 1,
   "close": 92.7,
   "closeDate": "2026-12-21"
  },
  "IREN": {
   "price": 12.575,
   "date": "2026-12-22",
   "changePct": -6.9,
   "close": 13.5,
   "closeDate": "2026-12-21"
  },
  "DVN": {
   "price": 42.68,
   "date": "2026-12-22",
   "changePct": 1.5,
   "close": 42.06,
   "closeDate": "2026-12-21"
  },
  "GS": {
   "price": 811.08,
   "date": "2026-12-22",
   "changePct": -1.2,
   "close": 820.7,
   "closeDate": "2026-12-21"
  },
  "AMP": {
   "price": 476.64,
   "date": "2026-12-22",
   "changePct": 0.9,
   "close": 472.32,
   "closeDate": "2026-12-21"
  },
  "PNC": {
   "price": 200.24,
   "date": "2026-12-22",
   "changePct": 0,
   "close": 200.17,
   "closeDate": "2026-12-21"
  },
  "MTB": {
   "price": 188.05,
   "date": "2026-12-21",
   "changePct": -0.4,
   "close": 188.05,
   "closeDate": "2026-12-21"
  },
  "SO": {
   "price": 92.765,
   "date": "2026-12-22",
   "changePct": 0.7,
   "close": 92.14,
   "closeDate": "2026-12-21"
  },
  "WEC": {
   "price": 115.52,
   "date": "2026-12-22",
   "changePct": 0.5,
   "close": 114.95,
   "closeDate": "2026-12-21"
  },
  "TJX": {
   "price": 137.66,
   "date": "2026-12-22",
   "changePct": 1,
   "close": 136.33,
   "closeDate": "2026-12-21"
  },
  "ANET": {
   "price": 223.48,
   "date": "2026-12-22",
   "changePct": -3.1,
   "close": 230.67,
   "closeDate": "2026-12-21"
  },
  "GD": {
   "price": 377.945,
   "date": "2026-12-22",
   "changePct": 0.8,
   "close": 374.88,
   "closeDate": "2026-12-21"
  },
  "LMT": {
   "price": 614.67,
   "date": "2026-12-22",
   "changePct": 0.8,
   "close": 609.81,
   "closeDate": "2026-12-21"
  },
  "CB": {
   "price": 359.055,
   "date": "2026-12-22",
   "changePct": 1,
   "close": 355.37,
   "closeDate": "2026-12-21"
  },
  "BRK.B": {
   "price": 582.63,
   "date": "2026-12-22",
   "changePct": 0.8,
   "close": 577.74,
   "closeDate": "2026-12-21"
  },
  "RSG": {
   "price": 245.86,
   "date": "2026-12-22",
   "changePct": 1.3,
   "close": 242.61,
   "closeDate": "2026-12-21"
  },
  "CTAS": {
   "price": 226.805,
   "date": "2026-12-22",
   "changePct": 1.7,
   "close": 223.06,
   "closeDate": "2026-12-21"
  },
  "ADP": {
   "price": 315.15,
   "date": "2026-12-22",
   "changePct": 2.4,
   "close": 307.76,
   "closeDate": "2026-12-21"
  },
  "FAST": {
   "price": 51.725,
   "date": "2026-12-22",
   "changePct": 0.5,
   "close": 51.45,
   "closeDate": "2026-12-21"
  },
  "VRT": {
   "price": 183.755,
   "date": "2026-12-22",
   "changePct": -5.8,
   "close": 195.08,
   "closeDate": "2026-12-21"
  },
  "CSCO": {
   "price": 130.47,
   "date": "2026-12-22",
   "changePct": -0.8,
   "close": 131.5,
   "closeDate": "2026-12-21"
  },
  "TEL": {
   "price": 215.66,
   "date": "2026-12-22",
   "changePct": -1,
   "close": 217.94,
   "closeDate": "2026-12-21"
  },
  "RMD": {
   "price": 243,
   "date": "2026-12-22",
   "changePct": 0.7,
   "close": 241.25,
   "closeDate": "2026-12-21"
  },
  "DG": {
   "price": 141.625,
   "date": "2026-12-22",
   "changePct": 1.9,
   "close": 138.99,
   "closeDate": "2026-12-21"
  },
  "ABNB": {
   "price": 187.5,
   "date": "2026-12-22",
   "changePct": 1.3,
   "close": 185.18,
   "closeDate": "2026-12-21"
  },
  "AMAT": {
   "price": 293.444,
   "date": "2026-12-22",
   "changePct": -7.6,
   "close": 317.75,
   "closeDate": "2026-12-21"
  },
  "WM": {
   "price": 238.85,
   "date": "2026-12-22",
   "changePct": 1.5,
   "close": 235.42,
   "closeDate": "2026-12-21"
  },
  "LYV": {
   "price": 191.25,
   "date": "2026-12-22",
   "changePct": 0.2,
   "close": 190.85,
   "closeDate": "2026-12-21"
  },
  "MEDP": {
   "price": 644.99,
   "date": "2026-12-22",
   "changePct": 0.5,
   "close": 641.9,
   "closeDate": "2026-12-21"
  },
  "T": {
   "price": 23.76,
   "date": "2026-12-22",
   "changePct": 0.8,
   "close": 23.57,
   "closeDate": "2026-12-21"
  },
  "SSNC": {
   "price": 81.91,
   "date": "2026-12-22",
   "changePct": 0.8,
   "close": 81.28,
   "closeDate": "2026-12-21"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5173.41,
   "date": "2026-12-22",
   "changePct": -2.2,
   "close": 5173.41,
   "closeDate": "2026-12-22",
   "at": "2026-12-22T14:32:13Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7313.71,
   "date": "2026-12-22",
   "changePct": -0.5,
   "close": 7349.1602,
   "closeDate": "2026-12-21",
   "at": "2026-12-22T14:32:13Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 214.9,
   "date": "2026-12-22",
   "changePct": 0.1,
   "close": 214.79,
   "closeDate": "2026-12-21",
   "at": "2026-12-22T14:32:13Z"
  }
 }
};
