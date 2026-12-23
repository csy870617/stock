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
   "price": 62400,
   "date": "2026-12-23",
   "changePct": 0,
   "close": 62400,
   "closeDate": "2026-12-23"
  },
  "105560": {
   "price": 142700,
   "date": "2026-12-23",
   "changePct": 1.9,
   "close": 142700,
   "closeDate": "2026-12-23"
  },
  "139130": {
   "price": 16100,
   "date": "2026-12-23",
   "changePct": 3.9,
   "close": 16100,
   "closeDate": "2026-12-23"
  },
  "175330": {
   "price": 23950,
   "date": "2026-12-23",
   "changePct": 1.5,
   "close": 23950,
   "closeDate": "2026-12-23"
  },
  "192820": {
   "price": 351500,
   "date": "2026-12-23",
   "changePct": 0.3,
   "close": 351500,
   "closeDate": "2026-12-23"
  },
  "207940": {
   "price": 1440000,
   "date": "2026-12-23",
   "changePct": 2.5,
   "close": 1440000,
   "closeDate": "2026-12-23"
  },
  "232140": {
   "price": 16220,
   "date": "2026-12-23",
   "changePct": 1,
   "close": 16220,
   "closeDate": "2026-12-23"
  },
  "241560": {
   "price": 48400,
   "date": "2026-12-23",
   "changePct": 1.9,
   "close": 48400,
   "closeDate": "2026-12-23"
  },
  "267250": {
   "price": 152900,
   "date": "2026-12-23",
   "changePct": 3.7,
   "close": 152900,
   "closeDate": "2026-12-23"
  },
  "267260": {
   "price": 550000,
   "date": "2026-12-23",
   "changePct": -0.7,
   "close": 550000,
   "closeDate": "2026-12-23"
  },
  "267270": {
   "price": 89200,
   "date": "2026-12-23",
   "changePct": 1.8,
   "close": 89200,
   "closeDate": "2026-12-23"
  },
  "271560": {
   "price": 117500,
   "date": "2026-12-23",
   "changePct": 1.5,
   "close": 117500,
   "closeDate": "2026-12-23"
  },
  "298040": {
   "price": 2210000,
   "date": "2026-12-23",
   "changePct": 0.1,
   "close": 2210000,
   "closeDate": "2026-12-23"
  },
  "316140": {
   "price": 30050,
   "date": "2026-12-23",
   "changePct": 2,
   "close": 30050,
   "closeDate": "2026-12-23"
  },
  "323410": {
   "price": 21850,
   "date": "2026-12-23",
   "changePct": 1.2,
   "close": 21850,
   "closeDate": "2026-12-23"
  },
  "356860": {
   "price": 44000,
   "date": "2026-12-23",
   "changePct": -3,
   "close": 44000,
   "closeDate": "2026-12-23"
  },
  "361610": {
   "price": 10940,
   "date": "2026-12-23",
   "changePct": 0.1,
   "close": 10940,
   "closeDate": "2026-12-23"
  },
  "402340": {
   "price": 694000,
   "date": "2026-12-23",
   "changePct": 0.4,
   "close": 694000,
   "closeDate": "2026-12-23"
  },
  "005930": {
   "price": 180800,
   "date": "2026-12-23",
   "changePct": 1.1,
   "close": 180800,
   "closeDate": "2026-12-23"
  },
  "055550": {
   "price": 85700,
   "date": "2026-12-23",
   "changePct": 2.1,
   "close": 85700,
   "closeDate": "2026-12-23"
  },
  "000810": {
   "price": 599000,
   "date": "2026-12-23",
   "changePct": 2.7,
   "close": 599000,
   "closeDate": "2026-12-23"
  },
  "012450": {
   "price": 742000,
   "date": "2026-12-23",
   "changePct": 2.2,
   "close": 742000,
   "closeDate": "2026-12-23"
  },
  "009540": {
   "price": 273500,
   "date": "2026-12-23",
   "changePct": 2.6,
   "close": 273500,
   "closeDate": "2026-12-23"
  },
  "068270": {
   "price": 216000,
   "date": "2026-12-23",
   "changePct": 1.2,
   "close": 216000,
   "closeDate": "2026-12-23"
  },
  "000270": {
   "price": 109900,
   "date": "2026-12-23",
   "changePct": 2.7,
   "close": 109900,
   "closeDate": "2026-12-23"
  },
  "032640": {
   "price": 14990,
   "date": "2026-12-23",
   "changePct": 2,
   "close": 14990,
   "closeDate": "2026-12-23"
  },
  "029780": {
   "price": 44850,
   "date": "2026-12-23",
   "changePct": 1.4,
   "close": 44850,
   "closeDate": "2026-12-23"
  },
  "035900": {
   "price": 47100,
   "date": "2026-12-23",
   "changePct": 0,
   "close": 47100,
   "closeDate": "2026-12-23"
  },
  "036570": {
   "price": 184800,
   "date": "2026-12-23",
   "changePct": 2.8,
   "close": 184800,
   "closeDate": "2026-12-23"
  },
  "035720": {
   "price": 30700,
   "date": "2026-12-23",
   "changePct": 1,
   "close": 30700,
   "closeDate": "2026-12-23"
  },
  "001040": {
   "price": 124500,
   "date": "2026-12-23",
   "changePct": 3.3,
   "close": 124500,
   "closeDate": "2026-12-23"
  },
  "012750": {
   "price": 99300,
   "date": "2026-12-23",
   "changePct": 0.1,
   "close": 99300,
   "closeDate": "2026-12-23"
  },
  "000660": {
   "price": 1177000,
   "date": "2026-12-23",
   "changePct": -0.4,
   "close": 1177000,
   "closeDate": "2026-12-23"
  },
  "086790": {
   "price": 112800,
   "date": "2026-12-23",
   "changePct": 1.6,
   "close": 112800,
   "closeDate": "2026-12-23"
  },
  "001120": {
   "price": 34000,
   "date": "2026-12-23",
   "changePct": 4.9,
   "close": 34000,
   "closeDate": "2026-12-23"
  },
  "005830": {
   "price": 176400,
   "date": "2026-12-23",
   "changePct": 3.6,
   "close": 176400,
   "closeDate": "2026-12-23"
  },
  "066570": {
   "price": 168500,
   "date": "2026-12-23",
   "changePct": 0.5,
   "close": 168500,
   "closeDate": "2026-12-23"
  },
  "086280": {
   "price": 231500,
   "date": "2026-12-23",
   "changePct": 1.5,
   "close": 231500,
   "closeDate": "2026-12-23"
  },
  "018260": {
   "price": 290000,
   "date": "2026-12-23",
   "changePct": -1,
   "close": 290000,
   "closeDate": "2026-12-23"
  },
  "005850": {
   "price": 52300,
   "date": "2026-12-23",
   "changePct": -1.5,
   "close": 52300,
   "closeDate": "2026-12-23"
  },
  "005490": {
   "price": 279000,
   "date": "2026-12-23",
   "changePct": 2,
   "close": 279000,
   "closeDate": "2026-12-23"
  },
  "035420": {
   "price": 156800,
   "date": "2026-12-23",
   "changePct": 0.6,
   "close": 156800,
   "closeDate": "2026-12-23"
  },
  "010120": {
   "price": 155700,
   "date": "2026-12-23",
   "changePct": 1.1,
   "close": 155700,
   "closeDate": "2026-12-23"
  },
  "030200": {
   "price": 47300,
   "date": "2026-12-23",
   "changePct": 1.1,
   "close": 47300,
   "closeDate": "2026-12-23"
  },
  "012330": {
   "price": 444500,
   "date": "2026-12-23",
   "changePct": -1.3,
   "close": 444500,
   "closeDate": "2026-12-23"
  },
  "047050": {
   "price": 54700,
   "date": "2026-12-23",
   "changePct": 11.1,
   "close": 54700,
   "closeDate": "2026-12-23"
  },
  "042700": {
   "price": 168200,
   "date": "2026-12-23",
   "changePct": 0.1,
   "close": 168200,
   "closeDate": "2026-12-23"
  },
  "064400": {
   "price": 97900,
   "date": "2026-12-23",
   "changePct": -0.5,
   "close": 97900,
   "closeDate": "2026-12-23"
  },
  "095340": {
   "price": 110600,
   "date": "2026-12-23",
   "changePct": -7.5,
   "close": 110600,
   "closeDate": "2026-12-23"
  },
  "009450": {
   "price": 66200,
   "date": "2026-12-23",
   "changePct": 0.3,
   "close": 66200,
   "closeDate": "2026-12-23"
  },
  "096770": {
   "price": 93700,
   "date": "2026-12-23",
   "changePct": 1.4,
   "close": 93700,
   "closeDate": "2026-12-23"
  },
  "016360": {
   "price": 80600,
   "date": "2026-12-23",
   "changePct": 0.4,
   "close": 80600,
   "closeDate": "2026-12-23"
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
   "price": 5223.44,
   "date": "2026-12-23",
   "changePct": 1,
   "close": 5223.44,
   "closeDate": "2026-12-23",
   "at": "2026-12-23T14:15:23Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7318.07,
   "date": "2026-12-22",
   "changePct": -0.4,
   "close": 7318.07,
   "closeDate": "2026-12-22",
   "at": "2026-12-23T14:15:23Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 214.52,
   "date": "2026-12-22",
   "changePct": -0.1,
   "close": 214.52,
   "closeDate": "2026-12-22",
   "at": "2026-12-23T14:15:23Z"
  }
 }
};
