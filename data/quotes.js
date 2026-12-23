// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-23",
 "quotes": {
  "103590": {
   "price": 63300,
   "date": "2026-12-23",
   "changePct": 1.4,
   "close": 62400,
   "closeDate": "2026-12-22"
  },
  "105560": {
   "price": 143500,
   "date": "2026-12-23",
   "changePct": 2.4,
   "close": 140100,
   "closeDate": "2026-12-22"
  },
  "139130": {
   "price": 15670,
   "date": "2026-12-23",
   "changePct": 1.1,
   "close": 15500,
   "closeDate": "2026-12-22"
  },
  "175330": {
   "price": 23700,
   "date": "2026-12-23",
   "changePct": 0.4,
   "close": 23600,
   "closeDate": "2026-12-22"
  },
  "192820": {
   "price": 349000,
   "date": "2026-12-23",
   "changePct": -0.4,
   "close": 350500,
   "closeDate": "2026-12-22"
  },
  "207940": {
   "price": 1431000,
   "date": "2026-12-23",
   "changePct": 1.9,
   "close": 1405000,
   "closeDate": "2026-12-22"
  },
  "232140": {
   "price": 16350,
   "date": "2026-12-23",
   "changePct": 1.8,
   "close": 16060,
   "closeDate": "2026-12-22"
  },
  "241560": {
   "price": 48150,
   "date": "2026-12-23",
   "changePct": 1.4,
   "close": 47500,
   "closeDate": "2026-12-22"
  },
  "267250": {
   "price": 152800,
   "date": "2026-12-23",
   "changePct": 3.6,
   "close": 147500,
   "closeDate": "2026-12-22"
  },
  "267260": {
   "price": 561000,
   "date": "2026-12-23",
   "changePct": 1.3,
   "close": 554000,
   "closeDate": "2026-12-22"
  },
  "267270": {
   "price": 89300,
   "date": "2026-12-23",
   "changePct": 1.9,
   "close": 87600,
   "closeDate": "2026-12-22"
  },
  "271560": {
   "price": 115500,
   "date": "2026-12-23",
   "changePct": -0.3,
   "close": 115800,
   "closeDate": "2026-12-22"
  },
  "298040": {
   "price": 2257000,
   "date": "2026-12-23",
   "changePct": 2.3,
   "close": 2207000,
   "closeDate": "2026-12-22"
  },
  "316140": {
   "price": 29750,
   "date": "2026-12-23",
   "changePct": 1,
   "close": 29450,
   "closeDate": "2026-12-22"
  },
  "323410": {
   "price": 21800,
   "date": "2026-12-23",
   "changePct": 0.9,
   "close": 21600,
   "closeDate": "2026-12-22"
  },
  "356860": {
   "price": 46500,
   "date": "2026-12-23",
   "changePct": 2.5,
   "close": 45350,
   "closeDate": "2026-12-22"
  },
  "361610": {
   "price": 11040,
   "date": "2026-12-23",
   "changePct": 1,
   "close": 10930,
   "closeDate": "2026-12-22"
  },
  "402340": {
   "price": 706000,
   "date": "2026-12-23",
   "changePct": 2.2,
   "close": 691000,
   "closeDate": "2026-12-22"
  },
  "005930": {
   "price": 185500,
   "date": "2026-12-23",
   "changePct": 3.7,
   "close": 178900,
   "closeDate": "2026-12-22"
  },
  "055550": {
   "price": 85800,
   "date": "2026-12-23",
   "changePct": 2.3,
   "close": 83900,
   "closeDate": "2026-12-22"
  },
  "000810": {
   "price": 588000,
   "date": "2026-12-23",
   "changePct": 0.9,
   "close": 583000,
   "closeDate": "2026-12-22"
  },
  "012450": {
   "price": 750000,
   "date": "2026-12-23",
   "changePct": 3.3,
   "close": 726000,
   "closeDate": "2026-12-22"
  },
  "009540": {
   "price": 271000,
   "date": "2026-12-23",
   "changePct": 1.7,
   "close": 266500,
   "closeDate": "2026-12-22"
  },
  "068270": {
   "price": 213000,
   "date": "2026-12-23",
   "changePct": -0.2,
   "close": 213500,
   "closeDate": "2026-12-22"
  },
  "000270": {
   "price": 109800,
   "date": "2026-12-23",
   "changePct": 2.6,
   "close": 107000,
   "closeDate": "2026-12-22"
  },
  "032640": {
   "price": 14720,
   "date": "2026-12-23",
   "changePct": 0.1,
   "close": 14700,
   "closeDate": "2026-12-22"
  },
  "029780": {
   "price": 44300,
   "date": "2026-12-23",
   "changePct": 0.1,
   "close": 44250,
   "closeDate": "2026-12-22"
  },
  "035900": {
   "price": 47800,
   "date": "2026-12-23",
   "changePct": 1.5,
   "close": 47100,
   "closeDate": "2026-12-22"
  },
  "036570": {
   "price": 183900,
   "date": "2026-12-23",
   "changePct": 2.3,
   "close": 179700,
   "closeDate": "2026-12-22"
  },
  "035720": {
   "price": 30600,
   "date": "2026-12-23",
   "changePct": 0.7,
   "close": 30400,
   "closeDate": "2026-12-22"
  },
  "001040": {
   "price": 121800,
   "date": "2026-12-23",
   "changePct": 1.1,
   "close": 120500,
   "closeDate": "2026-12-22"
  },
  "012750": {
   "price": 99100,
   "date": "2026-12-23",
   "changePct": -0.1,
   "close": 99200,
   "closeDate": "2026-12-22"
  },
  "000660": {
   "price": 1214000,
   "date": "2026-12-23",
   "changePct": 2.7,
   "close": 1182000,
   "closeDate": "2026-12-22"
  },
  "086790": {
   "price": 113000,
   "date": "2026-12-23",
   "changePct": 1.8,
   "close": 111000,
   "closeDate": "2026-12-22"
  },
  "001120": {
   "price": 32950,
   "date": "2026-12-23",
   "changePct": 1.7,
   "close": 32400,
   "closeDate": "2026-12-22"
  },
  "005830": {
   "price": 170300,
   "date": "2026-12-23",
   "changePct": 0.1,
   "close": 170200,
   "closeDate": "2026-12-22"
  },
  "066570": {
   "price": 168400,
   "date": "2026-12-23",
   "changePct": 0.5,
   "close": 167600,
   "closeDate": "2026-12-22"
  },
  "086280": {
   "price": 229000,
   "date": "2026-12-23",
   "changePct": 0.4,
   "close": 228000,
   "closeDate": "2026-12-22"
  },
  "018260": {
   "price": 288500,
   "date": "2026-12-23",
   "changePct": -1.5,
   "close": 293000,
   "closeDate": "2026-12-22"
  },
  "005850": {
   "price": 52900,
   "date": "2026-12-23",
   "changePct": -0.4,
   "close": 53100,
   "closeDate": "2026-12-22"
  },
  "005490": {
   "price": 281000,
   "date": "2026-12-23",
   "changePct": 2.7,
   "close": 273500,
   "closeDate": "2026-12-22"
  },
  "035420": {
   "price": 158000,
   "date": "2026-12-23",
   "changePct": 1.4,
   "close": 155800,
   "closeDate": "2026-12-22"
  },
  "010120": {
   "price": 157400,
   "date": "2026-12-23",
   "changePct": 2.2,
   "close": 154000,
   "closeDate": "2026-12-22"
  },
  "030200": {
   "price": 46850,
   "date": "2026-12-23",
   "changePct": 0.1,
   "close": 46800,
   "closeDate": "2026-12-22"
  },
  "012330": {
   "price": 454000,
   "date": "2026-12-23",
   "changePct": 0.8,
   "close": 450500,
   "closeDate": "2026-12-22"
  },
  "047050": {
   "price": 53100,
   "date": "2026-12-23",
   "changePct": 7.8,
   "close": 49250,
   "closeDate": "2026-12-22"
  },
  "042700": {
   "price": 171600,
   "date": "2026-12-23",
   "changePct": 2.1,
   "close": 168100,
   "closeDate": "2026-12-22"
  },
  "064400": {
   "price": 97500,
   "date": "2026-12-23",
   "changePct": -0.9,
   "close": 98400,
   "closeDate": "2026-12-22"
  },
  "095340": {
   "price": 118100,
   "date": "2026-12-23",
   "changePct": -1.3,
   "close": 119600,
   "closeDate": "2026-12-22"
  },
  "009450": {
   "price": 65800,
   "date": "2026-12-23",
   "changePct": -0.3,
   "close": 66000,
   "closeDate": "2026-12-22"
  },
  "096770": {
   "price": 94300,
   "date": "2026-12-23",
   "changePct": 2.1,
   "close": 92400,
   "closeDate": "2026-12-22"
  },
  "016360": {
   "price": 80700,
   "date": "2026-12-23",
   "changePct": 0.5,
   "close": 80300,
   "closeDate": "2026-12-22"
  },
  "MSFT": {
   "price": 458.91,
   "date": "2026-12-22",
   "changePct": 0,
   "close": 458.91,
   "closeDate": "2026-12-22"
  },
  "V": {
   "price": 438.72,
   "date": "2026-12-22",
   "changePct": 1.4,
   "close": 438.72,
   "closeDate": "2026-12-22"
  },
  "MA": {
   "price": 669.88,
   "date": "2026-12-22",
   "changePct": 1.7,
   "close": 669.88,
   "closeDate": "2026-12-22"
  },
  "GOOGL": {
   "price": 289.92,
   "date": "2026-12-22",
   "changePct": -0.1,
   "close": 289.92,
   "closeDate": "2026-12-22"
  },
  "META": {
   "price": 732.04,
   "date": "2026-12-22",
   "changePct": 1.3,
   "close": 732.04,
   "closeDate": "2026-12-22"
  },
  "AVGO": {
   "price": 388.94,
   "date": "2026-12-22",
   "changePct": -2.7,
   "close": 388.94,
   "closeDate": "2026-12-22"
  },
  "TSM": {
   "price": 347.09,
   "date": "2026-12-22",
   "changePct": -3.1,
   "close": 347.09,
   "closeDate": "2026-12-22"
  },
  "GM": {
   "price": 89.3,
   "date": "2026-12-22",
   "changePct": -2.3,
   "close": 89.3,
   "closeDate": "2026-12-22"
  },
  "VZ": {
   "price": 50.41,
   "date": "2026-12-22",
   "changePct": 0.5,
   "close": 50.41,
   "closeDate": "2026-12-22"
  },
  "C": {
   "price": 110.43,
   "date": "2026-12-22",
   "changePct": -0.2,
   "close": 110.43,
   "closeDate": "2026-12-22"
  },
  "DUK": {
   "price": 126.88,
   "date": "2026-12-22",
   "changePct": 1,
   "close": 126.88,
   "closeDate": "2026-12-22"
  },
  "KO": {
   "price": 93.28,
   "date": "2026-12-22",
   "changePct": 0.5,
   "close": 93.28,
   "closeDate": "2026-12-22"
  },
  "JNJ": {
   "price": 254.42,
   "date": "2026-12-22",
   "changePct": 0,
   "close": 254.42,
   "closeDate": "2026-12-22"
  },
  "LLY": {
   "price": 1321.72,
   "date": "2026-12-22",
   "changePct": 0.6,
   "close": 1321.72,
   "closeDate": "2026-12-22"
  },
  "CI": {
   "price": 261.59,
   "date": "2026-12-22",
   "changePct": 0.4,
   "close": 261.59,
   "closeDate": "2026-12-22"
  },
  "TSLA": {
   "price": 392.16,
   "date": "2026-12-22",
   "changePct": 0.2,
   "close": 392.16,
   "closeDate": "2026-12-22"
  },
  "AAPL": {
   "price": 341.54,
   "date": "2026-12-22",
   "changePct": -0.1,
   "close": 341.54,
   "closeDate": "2026-12-22"
  },
  "MU": {
   "price": 773.915,
   "date": "2026-12-22",
   "changePct": -3.3,
   "close": 773.915,
   "closeDate": "2026-12-22"
  },
  "MDT": {
   "price": 93.1,
   "date": "2026-12-22",
   "changePct": 0.4,
   "close": 93.1,
   "closeDate": "2026-12-22"
  },
  "IREN": {
   "price": 12.34,
   "date": "2026-12-22",
   "changePct": -8.6,
   "close": 12.34,
   "closeDate": "2026-12-22"
  },
  "DVN": {
   "price": 42.74,
   "date": "2026-12-22",
   "changePct": 1.6,
   "close": 42.74,
   "closeDate": "2026-12-22"
  },
  "GS": {
   "price": 811.48,
   "date": "2026-12-22",
   "changePct": -1.1,
   "close": 811.48,
   "closeDate": "2026-12-22"
  },
  "AMP": {
   "price": 476.05,
   "date": "2026-12-22",
   "changePct": 0.8,
   "close": 476.05,
   "closeDate": "2026-12-22"
  },
  "PNC": {
   "price": 200.08,
   "date": "2026-12-22",
   "changePct": 0,
   "close": 200.08,
   "closeDate": "2026-12-22"
  },
  "MTB": {
   "price": 189.2,
   "date": "2026-12-22",
   "changePct": 0.6,
   "close": 189.2,
   "closeDate": "2026-12-22"
  },
  "SO": {
   "price": 92.81,
   "date": "2026-12-22",
   "changePct": 0.7,
   "close": 92.81,
   "closeDate": "2026-12-22"
  },
  "WEC": {
   "price": 115.85,
   "date": "2026-12-22",
   "changePct": 0.8,
   "close": 115.85,
   "closeDate": "2026-12-22"
  },
  "TJX": {
   "price": 137.51,
   "date": "2026-12-22",
   "changePct": 0.9,
   "close": 137.51,
   "closeDate": "2026-12-22"
  },
  "ANET": {
   "price": 226.3,
   "date": "2026-12-22",
   "changePct": -1.9,
   "close": 226.3,
   "closeDate": "2026-12-22"
  },
  "GD": {
   "price": 378.31,
   "date": "2026-12-22",
   "changePct": 0.9,
   "close": 378.31,
   "closeDate": "2026-12-22"
  },
  "LMT": {
   "price": 614.74,
   "date": "2026-12-22",
   "changePct": 0.8,
   "close": 614.74,
   "closeDate": "2026-12-22"
  },
  "CB": {
   "price": 359.12,
   "date": "2026-12-22",
   "changePct": 1.1,
   "close": 359.12,
   "closeDate": "2026-12-22"
  },
  "BRK.B": {
   "price": 584.17,
   "date": "2026-12-22",
   "changePct": 1.1,
   "close": 584.17,
   "closeDate": "2026-12-22"
  },
  "RSG": {
   "price": 244.94,
   "date": "2026-12-22",
   "changePct": 1,
   "close": 244.94,
   "closeDate": "2026-12-22"
  },
  "CTAS": {
   "price": 224.3,
   "date": "2026-12-22",
   "changePct": 0.6,
   "close": 224.3,
   "closeDate": "2026-12-22"
  },
  "ADP": {
   "price": 312.36,
   "date": "2026-12-22",
   "changePct": 1.5,
   "close": 312.36,
   "closeDate": "2026-12-22"
  },
  "FAST": {
   "price": 51.22,
   "date": "2026-12-22",
   "changePct": -0.4,
   "close": 51.22,
   "closeDate": "2026-12-22"
  },
  "VRT": {
   "price": 181.71,
   "date": "2026-12-22",
   "changePct": -6.9,
   "close": 181.71,
   "closeDate": "2026-12-22"
  },
  "CSCO": {
   "price": 130.62,
   "date": "2026-12-22",
   "changePct": -0.7,
   "close": 130.62,
   "closeDate": "2026-12-22"
  },
  "TEL": {
   "price": 216.45,
   "date": "2026-12-22",
   "changePct": -0.7,
   "close": 216.45,
   "closeDate": "2026-12-22"
  },
  "RMD": {
   "price": 238.79,
   "date": "2026-12-22",
   "changePct": -1,
   "close": 238.79,
   "closeDate": "2026-12-22"
  },
  "DG": {
   "price": 140.48,
   "date": "2026-12-22",
   "changePct": 1.1,
   "close": 140.48,
   "closeDate": "2026-12-22"
  },
  "ABNB": {
   "price": 184.61,
   "date": "2026-12-22",
   "changePct": -0.3,
   "close": 184.61,
   "closeDate": "2026-12-22"
  },
  "AMAT": {
   "price": 299.945,
   "date": "2026-12-22",
   "changePct": -5.6,
   "close": 299.945,
   "closeDate": "2026-12-22"
  },
  "WM": {
   "price": 237.75,
   "date": "2026-12-22",
   "changePct": 1,
   "close": 237.75,
   "closeDate": "2026-12-22"
  },
  "LYV": {
   "price": 194.39,
   "date": "2026-12-22",
   "changePct": 1.9,
   "close": 194.39,
   "closeDate": "2026-12-22"
  },
  "MEDP": {
   "price": 643.33,
   "date": "2026-12-22",
   "changePct": 0.2,
   "close": 643.33,
   "closeDate": "2026-12-22"
  },
  "T": {
   "price": 23.95,
   "date": "2026-12-22",
   "changePct": 1.6,
   "close": 23.95,
   "closeDate": "2026-12-22"
  },
  "SSNC": {
   "price": 80.88,
   "date": "2026-12-22",
   "changePct": -0.5,
   "close": 80.88,
   "closeDate": "2026-12-22"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5291.65,
   "date": "2026-12-23",
   "changePct": 2.3,
   "close": 5173.41,
   "closeDate": "2026-12-22",
   "at": "2026-12-23T00:48:41Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7349.16,
   "date": "2026-12-21",
   "changePct": 0.7,
   "close": 7349.16,
   "closeDate": "2026-12-21",
   "at": "2026-12-23T00:48:41Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 214.52,
   "date": "2026-12-22",
   "changePct": -0.1,
   "close": 214.52,
   "closeDate": "2026-12-22",
   "at": "2026-12-23T00:48:41Z"
  }
 }
};
