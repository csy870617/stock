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
   "price": 460.21,
   "date": "2026-12-23",
   "changePct": 0.3,
   "close": 460.21,
   "closeDate": "2026-12-23"
  },
  "V": {
   "price": 440.76,
   "date": "2026-12-23",
   "changePct": 1.9,
   "close": 440.76,
   "closeDate": "2026-12-23"
  },
  "MA": {
   "price": 673.37,
   "date": "2026-12-23",
   "changePct": 2.2,
   "close": 673.37,
   "closeDate": "2026-12-23"
  },
  "GOOGL": {
   "price": 289.42,
   "date": "2026-12-23",
   "changePct": -0.3,
   "close": 289.42,
   "closeDate": "2026-12-23"
  },
  "META": {
   "price": 730.22,
   "date": "2026-12-23",
   "changePct": 1.1,
   "close": 730.22,
   "closeDate": "2026-12-23"
  },
  "AVGO": {
   "price": 399.65,
   "date": "2026-12-23",
   "changePct": 0,
   "close": 399.65,
   "closeDate": "2026-12-23"
  },
  "TSM": {
   "price": 349.85,
   "date": "2026-12-23",
   "changePct": -2.3,
   "close": 349.85,
   "closeDate": "2026-12-23"
  },
  "GM": {
   "price": 90.61,
   "date": "2026-12-23",
   "changePct": -0.9,
   "close": 90.61,
   "closeDate": "2026-12-23"
  },
  "VZ": {
   "price": 50.86,
   "date": "2026-12-23",
   "changePct": 1.4,
   "close": 50.86,
   "closeDate": "2026-12-23"
  },
  "C": {
   "price": 111.48,
   "date": "2026-12-23",
   "changePct": 0.8,
   "close": 111.48,
   "closeDate": "2026-12-23"
  },
  "DUK": {
   "price": 127.59,
   "date": "2026-12-23",
   "changePct": 1.6,
   "close": 127.59,
   "closeDate": "2026-12-23"
  },
  "KO": {
   "price": 93.59,
   "date": "2026-12-23",
   "changePct": 0.9,
   "close": 93.59,
   "closeDate": "2026-12-23"
  },
  "JNJ": {
   "price": 256.17,
   "date": "2026-12-23",
   "changePct": 0.7,
   "close": 256.17,
   "closeDate": "2026-12-23"
  },
  "LLY": {
   "price": 1329.23,
   "date": "2026-12-23",
   "changePct": 1.1,
   "close": 1329.23,
   "closeDate": "2026-12-23"
  },
  "CI": {
   "price": 262.76,
   "date": "2026-12-23",
   "changePct": 0.8,
   "close": 262.76,
   "closeDate": "2026-12-23"
  },
  "TSLA": {
   "price": 394.02,
   "date": "2026-12-23",
   "changePct": 0.6,
   "close": 394.02,
   "closeDate": "2026-12-23"
  },
  "AAPL": {
   "price": 342.43,
   "date": "2026-12-23",
   "changePct": 0.1,
   "close": 342.43,
   "closeDate": "2026-12-23"
  },
  "MU": {
   "price": 771.03,
   "date": "2026-12-23",
   "changePct": -3.6,
   "close": 771.03,
   "closeDate": "2026-12-23"
  },
  "MDT": {
   "price": 93.34,
   "date": "2026-12-23",
   "changePct": 0.7,
   "close": 93.34,
   "closeDate": "2026-12-23"
  },
  "IREN": {
   "price": 12.65,
   "date": "2026-12-23",
   "changePct": -6.3,
   "close": 12.65,
   "closeDate": "2026-12-23"
  },
  "DVN": {
   "price": 42.86,
   "date": "2026-12-23",
   "changePct": 1.9,
   "close": 42.86,
   "closeDate": "2026-12-23"
  },
  "GS": {
   "price": 815.61,
   "date": "2026-12-23",
   "changePct": -0.6,
   "close": 815.61,
   "closeDate": "2026-12-23"
  },
  "AMP": {
   "price": 478.6,
   "date": "2026-12-23",
   "changePct": 1.3,
   "close": 478.6,
   "closeDate": "2026-12-23"
  },
  "PNC": {
   "price": 201.47,
   "date": "2026-12-23",
   "changePct": 0.6,
   "close": 201.47,
   "closeDate": "2026-12-23"
  },
  "MTB": {
   "price": 190.53,
   "date": "2026-12-23",
   "changePct": 1.3,
   "close": 190.53,
   "closeDate": "2026-12-23"
  },
  "SO": {
   "price": 93.43,
   "date": "2026-12-23",
   "changePct": 1.4,
   "close": 93.43,
   "closeDate": "2026-12-23"
  },
  "WEC": {
   "price": 116.63,
   "date": "2026-12-23",
   "changePct": 1.5,
   "close": 116.63,
   "closeDate": "2026-12-23"
  },
  "TJX": {
   "price": 138.94,
   "date": "2026-12-23",
   "changePct": 1.9,
   "close": 138.94,
   "closeDate": "2026-12-23"
  },
  "ANET": {
   "price": 231.83,
   "date": "2026-12-23",
   "changePct": 0.5,
   "close": 231.83,
   "closeDate": "2026-12-23"
  },
  "GD": {
   "price": 379.17,
   "date": "2026-12-23",
   "changePct": 1.1,
   "close": 379.17,
   "closeDate": "2026-12-23"
  },
  "LMT": {
   "price": 620.56,
   "date": "2026-12-23",
   "changePct": 1.8,
   "close": 620.56,
   "closeDate": "2026-12-23"
  },
  "CB": {
   "price": 360.47,
   "date": "2026-12-23",
   "changePct": 1.4,
   "close": 360.47,
   "closeDate": "2026-12-23"
  },
  "BRK.B": {
   "price": 585.42,
   "date": "2026-12-23",
   "changePct": 1.3,
   "close": 585.42,
   "closeDate": "2026-12-23"
  },
  "RSG": {
   "price": 246.42,
   "date": "2026-12-23",
   "changePct": 1.6,
   "close": 246.42,
   "closeDate": "2026-12-23"
  },
  "CTAS": {
   "price": 225.12,
   "date": "2026-12-23",
   "changePct": 0.9,
   "close": 225.12,
   "closeDate": "2026-12-23"
  },
  "ADP": {
   "price": 312.5,
   "date": "2026-12-23",
   "changePct": 1.5,
   "close": 312.5,
   "closeDate": "2026-12-23"
  },
  "FAST": {
   "price": 52.06,
   "date": "2026-12-23",
   "changePct": 1.2,
   "close": 52.06,
   "closeDate": "2026-12-23"
  },
  "VRT": {
   "price": 186.97,
   "date": "2026-12-23",
   "changePct": -4.2,
   "close": 186.97,
   "closeDate": "2026-12-23"
  },
  "CSCO": {
   "price": 131.09,
   "date": "2026-12-23",
   "changePct": -0.3,
   "close": 131.09,
   "closeDate": "2026-12-23"
  },
  "TEL": {
   "price": 218.13,
   "date": "2026-12-23",
   "changePct": 0.1,
   "close": 218.13,
   "closeDate": "2026-12-23"
  },
  "RMD": {
   "price": 241.81,
   "date": "2026-12-23",
   "changePct": 0.2,
   "close": 241.81,
   "closeDate": "2026-12-23"
  },
  "DG": {
   "price": 140.65,
   "date": "2026-12-23",
   "changePct": 1.2,
   "close": 140.65,
   "closeDate": "2026-12-23"
  },
  "ABNB": {
   "price": 183.6,
   "date": "2026-12-23",
   "changePct": -0.9,
   "close": 183.6,
   "closeDate": "2026-12-23"
  },
  "AMAT": {
   "price": 302.12,
   "date": "2026-12-23",
   "changePct": -4.9,
   "close": 302.12,
   "closeDate": "2026-12-23"
  },
  "WM": {
   "price": 238.9,
   "date": "2026-12-23",
   "changePct": 1.5,
   "close": 238.9,
   "closeDate": "2026-12-23"
  },
  "LYV": {
   "price": 195.89,
   "date": "2026-12-23",
   "changePct": 2.6,
   "close": 195.89,
   "closeDate": "2026-12-23"
  },
  "MEDP": {
   "price": 640.95,
   "date": "2026-12-23",
   "changePct": -0.1,
   "close": 640.95,
   "closeDate": "2026-12-23"
  },
  "T": {
   "price": 24.18,
   "date": "2026-12-23",
   "changePct": 2.6,
   "close": 24.18,
   "closeDate": "2026-12-23"
  },
  "SSNC": {
   "price": 80.92,
   "date": "2026-12-23",
   "changePct": -0.4,
   "close": 80.92,
   "closeDate": "2026-12-23"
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
   "at": "2026-12-23T22:14:00Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7378.44,
   "date": "2026-12-23",
   "changePct": 0.4,
   "close": 7378.44,
   "closeDate": "2026-12-23",
   "at": "2026-12-23T22:14:00Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 216.06,
   "date": "2026-12-23",
   "changePct": 0.6,
   "close": 216.06,
   "closeDate": "2026-12-23",
   "at": "2026-12-23T22:14:00Z"
  }
 }
};
