// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-29",
 "quotes": {
  "103590": {
   "price": 63600,
   "date": "2026-12-29",
   "changePct": 2.4,
   "close": 62100,
   "closeDate": "2026-12-28"
  },
  "105560": {
   "price": 143600,
   "date": "2026-12-29",
   "changePct": 0.1,
   "close": 143500,
   "closeDate": "2026-12-28"
  },
  "139130": {
   "price": 15970,
   "date": "2026-12-29",
   "changePct": -0.6,
   "close": 16070,
   "closeDate": "2026-12-28"
  },
  "175330": {
   "price": 23100,
   "date": "2026-12-29",
   "changePct": -2.7,
   "close": 23750,
   "closeDate": "2026-12-28"
  },
  "192820": {
   "price": 333000,
   "date": "2026-12-29",
   "changePct": -0.7,
   "close": 335500,
   "closeDate": "2026-12-28"
  },
  "207940": {
   "price": 1457000,
   "date": "2026-12-29",
   "changePct": -0.5,
   "close": 1464000,
   "closeDate": "2026-12-28"
  },
  "232140": {
   "price": 16300,
   "date": "2026-12-29",
   "changePct": -0.7,
   "close": 16420,
   "closeDate": "2026-12-28"
  },
  "241560": {
   "price": 48550,
   "date": "2026-12-29",
   "changePct": 0.5,
   "close": 48300,
   "closeDate": "2026-12-28"
  },
  "267250": {
   "price": 154900,
   "date": "2026-12-29",
   "changePct": 1.7,
   "close": 152300,
   "closeDate": "2026-12-28"
  },
  "267260": {
   "price": 562000,
   "date": "2026-12-29",
   "changePct": 3.9,
   "close": 541000,
   "closeDate": "2026-12-28"
  },
  "267270": {
   "price": 88500,
   "date": "2026-12-29",
   "changePct": 4.2,
   "close": 84900,
   "closeDate": "2026-12-28"
  },
  "271560": {
   "price": 117800,
   "date": "2026-12-29",
   "changePct": 0.2,
   "close": 117600,
   "closeDate": "2026-12-28"
  },
  "298040": {
   "price": 2249000,
   "date": "2026-12-29",
   "changePct": 3.8,
   "close": 2167000,
   "closeDate": "2026-12-28"
  },
  "316140": {
   "price": 30150,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 30200,
   "closeDate": "2026-12-28"
  },
  "323410": {
   "price": 21600,
   "date": "2026-12-29",
   "changePct": -0.5,
   "close": 21700,
   "closeDate": "2026-12-28"
  },
  "356860": {
   "price": 45350,
   "date": "2026-12-29",
   "changePct": 6.5,
   "close": 42600,
   "closeDate": "2026-12-28"
  },
  "361610": {
   "price": 11190,
   "date": "2026-12-29",
   "changePct": 4.4,
   "close": 10720,
   "closeDate": "2026-12-28"
  },
  "402340": {
   "price": 713000,
   "date": "2026-12-29",
   "changePct": 3.3,
   "close": 690000,
   "closeDate": "2026-12-28"
  },
  "005930": {
   "price": 180800,
   "date": "2026-12-29",
   "changePct": 1.2,
   "close": 178700,
   "closeDate": "2026-12-28"
  },
  "055550": {
   "price": 86500,
   "date": "2026-12-29",
   "changePct": 0.5,
   "close": 86100,
   "closeDate": "2026-12-28"
  },
  "000810": {
   "price": 601000,
   "date": "2026-12-29",
   "changePct": -0.3,
   "close": 603000,
   "closeDate": "2026-12-28"
  },
  "012450": {
   "price": 766000,
   "date": "2026-12-29",
   "changePct": 4.2,
   "close": 735000,
   "closeDate": "2026-12-28"
  },
  "009540": {
   "price": 271500,
   "date": "2026-12-29",
   "changePct": 1.7,
   "close": 267000,
   "closeDate": "2026-12-28"
  },
  "068270": {
   "price": 222500,
   "date": "2026-12-29",
   "changePct": 0.2,
   "close": 222000,
   "closeDate": "2026-12-28"
  },
  "000270": {
   "price": 109100,
   "date": "2026-12-29",
   "changePct": 0.2,
   "close": 108900,
   "closeDate": "2026-12-28"
  },
  "032640": {
   "price": 14940,
   "date": "2026-12-29",
   "changePct": -0.7,
   "close": 15050,
   "closeDate": "2026-12-28"
  },
  "029780": {
   "price": 44350,
   "date": "2026-12-29",
   "changePct": -0.1,
   "close": 44400,
   "closeDate": "2026-12-28"
  },
  "035900": {
   "price": 49050,
   "date": "2026-12-29",
   "changePct": 1.4,
   "close": 48350,
   "closeDate": "2026-12-28"
  },
  "036570": {
   "price": 187400,
   "date": "2026-12-29",
   "changePct": 1.7,
   "close": 184300,
   "closeDate": "2026-12-28"
  },
  "035720": {
   "price": 31100,
   "date": "2026-12-29",
   "changePct": 1.1,
   "close": 30750,
   "closeDate": "2026-12-28"
  },
  "001040": {
   "price": 123900,
   "date": "2026-12-29",
   "changePct": 0.6,
   "close": 123100,
   "closeDate": "2026-12-28"
  },
  "012750": {
   "price": 98800,
   "date": "2026-12-29",
   "changePct": 0.8,
   "close": 98000,
   "closeDate": "2026-12-28"
  },
  "000660": {
   "price": 1173000,
   "date": "2026-12-29",
   "changePct": 3.4,
   "close": 1134000,
   "closeDate": "2026-12-28"
  },
  "086790": {
   "price": 114100,
   "date": "2026-12-29",
   "changePct": 1,
   "close": 113000,
   "closeDate": "2026-12-28"
  },
  "001120": {
   "price": 34550,
   "date": "2026-12-29",
   "changePct": 2.1,
   "close": 33850,
   "closeDate": "2026-12-28"
  },
  "005830": {
   "price": 176500,
   "date": "2026-12-29",
   "changePct": -1,
   "close": 178300,
   "closeDate": "2026-12-28"
  },
  "066570": {
   "price": 170300,
   "date": "2026-12-29",
   "changePct": 0.2,
   "close": 170000,
   "closeDate": "2026-12-28"
  },
  "086280": {
   "price": 224500,
   "date": "2026-12-29",
   "changePct": 0.4,
   "close": 223500,
   "closeDate": "2026-12-28"
  },
  "005850": {
   "price": 51900,
   "date": "2026-12-29",
   "changePct": 0.8,
   "close": 51500,
   "closeDate": "2026-12-28"
  },
  "005490": {
   "price": 280000,
   "date": "2026-12-29",
   "changePct": 1.1,
   "close": 277000,
   "closeDate": "2026-12-28"
  },
  "035420": {
   "price": 157400,
   "date": "2026-12-29",
   "changePct": 1.8,
   "close": 154600,
   "closeDate": "2026-12-28"
  },
  "010120": {
   "price": 159100,
   "date": "2026-12-29",
   "changePct": 3.9,
   "close": 153200,
   "closeDate": "2026-12-28"
  },
  "030200": {
   "price": 46800,
   "date": "2026-12-29",
   "changePct": -1.4,
   "close": 47450,
   "closeDate": "2026-12-28"
  },
  "012330": {
   "price": 456000,
   "date": "2026-12-29",
   "changePct": 1.2,
   "close": 450500,
   "closeDate": "2026-12-28"
  },
  "047050": {
   "price": 54600,
   "date": "2026-12-29",
   "changePct": 2.4,
   "close": 53300,
   "closeDate": "2026-12-28"
  },
  "042700": {
   "price": 161800,
   "date": "2026-12-29",
   "changePct": 2.2,
   "close": 158300,
   "closeDate": "2026-12-28"
  },
  "064400": {
   "price": 102300,
   "date": "2026-12-29",
   "changePct": -3.6,
   "close": 106100,
   "closeDate": "2026-12-28"
  },
  "095340": {
   "price": 108100,
   "date": "2026-12-29",
   "changePct": 1.1,
   "close": 106900,
   "closeDate": "2026-12-28"
  },
  "009450": {
   "price": 65800,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 65900,
   "closeDate": "2026-12-28"
  },
  "096770": {
   "price": 95700,
   "date": "2026-12-29",
   "changePct": 4.1,
   "close": 91900,
   "closeDate": "2026-12-28"
  },
  "016360": {
   "price": 79700,
   "date": "2026-12-29",
   "changePct": -0.4,
   "close": 80000,
   "closeDate": "2026-12-28"
  },
  "000990": {
   "price": 74400,
   "date": "2026-12-29",
   "changePct": 1.4,
   "close": 73400,
   "closeDate": "2026-12-28"
  },
  "000640": {
   "price": 113400,
   "date": "2026-12-29",
   "changePct": -1,
   "close": 114500,
   "closeDate": "2026-12-28"
  },
  "MSFT": {
   "price": 463.73,
   "date": "2026-12-28",
   "changePct": -0.6,
   "close": 463.73,
   "closeDate": "2026-12-28"
  },
  "V": {
   "price": 447.08,
   "date": "2026-12-28",
   "changePct": -0.1,
   "close": 447.08,
   "closeDate": "2026-12-28"
  },
  "MA": {
   "price": 682.01,
   "date": "2026-12-28",
   "changePct": -0.5,
   "close": 682.01,
   "closeDate": "2026-12-28"
  },
  "GOOGL": {
   "price": 290.16,
   "date": "2026-12-28",
   "changePct": -0.9,
   "close": 290.16,
   "closeDate": "2026-12-28"
  },
  "META": {
   "price": 729.11,
   "date": "2026-12-28",
   "changePct": -1.1,
   "close": 729.11,
   "closeDate": "2026-12-28"
  },
  "AVGO": {
   "price": 404.12,
   "date": "2026-12-28",
   "changePct": 1.4,
   "close": 404.12,
   "closeDate": "2026-12-28"
  },
  "TSM": {
   "price": 348.03,
   "date": "2026-12-28",
   "changePct": 0,
   "close": 348.03,
   "closeDate": "2026-12-28"
  },
  "GM": {
   "price": 90.83,
   "date": "2026-12-28",
   "changePct": -0.9,
   "close": 90.83,
   "closeDate": "2026-12-28"
  },
  "VZ": {
   "price": 51.33,
   "date": "2026-12-28",
   "changePct": 0.1,
   "close": 51.33,
   "closeDate": "2026-12-28"
  },
  "C": {
   "price": 112.05,
   "date": "2026-12-28",
   "changePct": -0.2,
   "close": 112.05,
   "closeDate": "2026-12-28"
  },
  "DUK": {
   "price": 129.1,
   "date": "2026-12-28",
   "changePct": 0,
   "close": 129.1,
   "closeDate": "2026-12-28"
  },
  "KO": {
   "price": 94.86,
   "date": "2026-12-28",
   "changePct": 0.8,
   "close": 94.86,
   "closeDate": "2026-12-28"
  },
  "JNJ": {
   "price": 259.13,
   "date": "2026-12-28",
   "changePct": 0.5,
   "close": 259.13,
   "closeDate": "2026-12-28"
  },
  "LLY": {
   "price": 1346.24,
   "date": "2026-12-28",
   "changePct": -0.3,
   "close": 1346.24,
   "closeDate": "2026-12-28"
  },
  "CI": {
   "price": 265.45,
   "date": "2026-12-28",
   "changePct": 0.3,
   "close": 265.45,
   "closeDate": "2026-12-28"
  },
  "TSLA": {
   "price": 385.83,
   "date": "2026-12-28",
   "changePct": -2,
   "close": 385.83,
   "closeDate": "2026-12-28"
  },
  "AAPL": {
   "price": 343.76,
   "date": "2026-12-28",
   "changePct": -0.6,
   "close": 343.76,
   "closeDate": "2026-12-28"
  },
  "MU": {
   "price": 746.26,
   "date": "2026-12-28",
   "changePct": -1.8,
   "close": 746.26,
   "closeDate": "2026-12-28"
  },
  "MDT": {
   "price": 93.56,
   "date": "2026-12-28",
   "changePct": -0.7,
   "close": 93.56,
   "closeDate": "2026-12-28"
  },
  "IREN": {
   "price": 13.97,
   "date": "2026-12-28",
   "changePct": 1.7,
   "close": 13.97,
   "closeDate": "2026-12-28"
  },
  "DVN": {
   "price": 43.41,
   "date": "2026-12-28",
   "changePct": -0.4,
   "close": 43.41,
   "closeDate": "2026-12-28"
  },
  "GS": {
   "price": 817.37,
   "date": "2026-12-28",
   "changePct": -0.2,
   "close": 817.37,
   "closeDate": "2026-12-28"
  },
  "AMP": {
   "price": 482.46,
   "date": "2026-12-28",
   "changePct": -0.5,
   "close": 482.46,
   "closeDate": "2026-12-28"
  },
  "PNC": {
   "price": 203.13,
   "date": "2026-12-28",
   "changePct": 0.1,
   "close": 203.13,
   "closeDate": "2026-12-28"
  },
  "MTB": {
   "price": 191.84,
   "date": "2026-12-28",
   "changePct": -0.1,
   "close": 191.84,
   "closeDate": "2026-12-28"
  },
  "SO": {
   "price": 94.43,
   "date": "2026-12-28",
   "changePct": 0.1,
   "close": 94.43,
   "closeDate": "2026-12-28"
  },
  "WEC": {
   "price": 117.9,
   "date": "2026-12-28",
   "changePct": 0,
   "close": 117.9,
   "closeDate": "2026-12-28"
  },
  "TJX": {
   "price": 140.74,
   "date": "2026-12-28",
   "changePct": 0.8,
   "close": 140.74,
   "closeDate": "2026-12-28"
  },
  "ANET": {
   "price": 234.69,
   "date": "2026-12-28",
   "changePct": 0.1,
   "close": 234.69,
   "closeDate": "2026-12-28"
  },
  "GD": {
   "price": 380.61,
   "date": "2026-12-28",
   "changePct": -0.2,
   "close": 380.61,
   "closeDate": "2026-12-28"
  },
  "LMT": {
   "price": 623.61,
   "date": "2026-12-28",
   "changePct": -0.2,
   "close": 623.61,
   "closeDate": "2026-12-28"
  },
  "CB": {
   "price": 363.79,
   "date": "2026-12-28",
   "changePct": 0.2,
   "close": 363.79,
   "closeDate": "2026-12-28"
  },
  "BRK.B": {
   "price": 589.19,
   "date": "2026-12-28",
   "changePct": 0.2,
   "close": 589.19,
   "closeDate": "2026-12-28"
  },
  "RSG": {
   "price": 250.81,
   "date": "2026-12-28",
   "changePct": 1,
   "close": 250.81,
   "closeDate": "2026-12-28"
  },
  "CTAS": {
   "price": 229.5,
   "date": "2026-12-28",
   "changePct": 0.5,
   "close": 229.5,
   "closeDate": "2026-12-28"
  },
  "ADP": {
   "price": 319.25,
   "date": "2026-12-28",
   "changePct": 0.5,
   "close": 319.25,
   "closeDate": "2026-12-28"
  },
  "FAST": {
   "price": 52.52,
   "date": "2026-12-28",
   "changePct": 0.2,
   "close": 52.52,
   "closeDate": "2026-12-28"
  },
  "VRT": {
   "price": 187.58,
   "date": "2026-12-28",
   "changePct": 1.1,
   "close": 187.58,
   "closeDate": "2026-12-28"
  },
  "CSCO": {
   "price": 132.2,
   "date": "2026-12-28",
   "changePct": -0.8,
   "close": 132.2,
   "closeDate": "2026-12-28"
  },
  "TEL": {
   "price": 221.27,
   "date": "2026-12-28",
   "changePct": 0.4,
   "close": 221.27,
   "closeDate": "2026-12-28"
  },
  "RMD": {
   "price": 241.24,
   "date": "2026-12-28",
   "changePct": -0.8,
   "close": 241.24,
   "closeDate": "2026-12-28"
  },
  "DG": {
   "price": 144.42,
   "date": "2026-12-28",
   "changePct": 3.5,
   "close": 144.42,
   "closeDate": "2026-12-28"
  },
  "ABNB": {
   "price": 182.44,
   "date": "2026-12-28",
   "changePct": -1.2,
   "close": 182.44,
   "closeDate": "2026-12-28"
  },
  "AMAT": {
   "price": 303.99,
   "date": "2026-12-28",
   "changePct": 2.2,
   "close": 303.99,
   "closeDate": "2026-12-28"
  },
  "WM": {
   "price": 242.98,
   "date": "2026-12-28",
   "changePct": 0.6,
   "close": 242.98,
   "closeDate": "2026-12-28"
  },
  "LYV": {
   "price": 195.33,
   "date": "2026-12-28",
   "changePct": -1.1,
   "close": 195.33,
   "closeDate": "2026-12-28"
  },
  "MEDP": {
   "price": 646.18,
   "date": "2026-12-28",
   "changePct": -0.7,
   "close": 646.18,
   "closeDate": "2026-12-28"
  },
  "T": {
   "price": 24.48,
   "date": "2026-12-28",
   "changePct": 0.2,
   "close": 24.48,
   "closeDate": "2026-12-28"
  },
  "SSNC": {
   "price": 81.74,
   "date": "2026-12-28",
   "changePct": -0.6,
   "close": 81.74,
   "closeDate": "2026-12-28"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5220.37,
   "date": "2026-12-29",
   "changePct": 1.6,
   "close": 5139.0898,
   "closeDate": "2026-12-28",
   "at": "2026-12-29T03:04:18Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7418.97,
   "date": "2026-12-28",
   "changePct": -0.2,
   "close": 7418.97,
   "closeDate": "2026-12-28",
   "at": "2026-12-29T03:04:18Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 217.72,
   "date": "2026-12-28",
   "changePct": -0.1,
   "close": 217.72,
   "closeDate": "2026-12-28",
   "at": "2026-12-29T03:04:19Z"
  }
 }
};
