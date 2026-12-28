// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-28",
 "quotes": {
  "103590": {
   "price": 62100,
   "date": "2026-12-28",
   "changePct": -0.5,
   "close": 62100,
   "closeDate": "2026-12-28"
  },
  "105560": {
   "price": 143500,
   "date": "2026-12-28",
   "changePct": 0,
   "close": 143500,
   "closeDate": "2026-12-28"
  },
  "139130": {
   "price": 16070,
   "date": "2026-12-28",
   "changePct": -1.5,
   "close": 16070,
   "closeDate": "2026-12-28"
  },
  "175330": {
   "price": 23750,
   "date": "2026-12-28",
   "changePct": -1.9,
   "close": 23750,
   "closeDate": "2026-12-28"
  },
  "192820": {
   "price": 335500,
   "date": "2026-12-28",
   "changePct": -2.5,
   "close": 335500,
   "closeDate": "2026-12-28"
  },
  "207940": {
   "price": 1464000,
   "date": "2026-12-28",
   "changePct": 2.7,
   "close": 1464000,
   "closeDate": "2026-12-28"
  },
  "232140": {
   "price": 16420,
   "date": "2026-12-28",
   "changePct": -0.7,
   "close": 16420,
   "closeDate": "2026-12-28"
  },
  "241560": {
   "price": 48300,
   "date": "2026-12-28",
   "changePct": -0.6,
   "close": 48300,
   "closeDate": "2026-12-28"
  },
  "267250": {
   "price": 152300,
   "date": "2026-12-28",
   "changePct": -2.1,
   "close": 152300,
   "closeDate": "2026-12-28"
  },
  "267260": {
   "price": 541000,
   "date": "2026-12-28",
   "changePct": -2,
   "close": 541000,
   "closeDate": "2026-12-28"
  },
  "267270": {
   "price": 84900,
   "date": "2026-12-28",
   "changePct": -4.3,
   "close": 84900,
   "closeDate": "2026-12-28"
  },
  "271560": {
   "price": 117600,
   "date": "2026-12-28",
   "changePct": 1.1,
   "close": 117600,
   "closeDate": "2026-12-28"
  },
  "298040": {
   "price": 2167000,
   "date": "2026-12-28",
   "changePct": -1.3,
   "close": 2167000,
   "closeDate": "2026-12-28"
  },
  "316140": {
   "price": 30200,
   "date": "2026-12-28",
   "changePct": 0,
   "close": 30200,
   "closeDate": "2026-12-28"
  },
  "323410": {
   "price": 21700,
   "date": "2026-12-28",
   "changePct": -0.5,
   "close": 21700,
   "closeDate": "2026-12-28"
  },
  "356860": {
   "price": 42600,
   "date": "2026-12-28",
   "changePct": -4.9,
   "close": 42600,
   "closeDate": "2026-12-28"
  },
  "361610": {
   "price": 10720,
   "date": "2026-12-28",
   "changePct": -0.6,
   "close": 10720,
   "closeDate": "2026-12-28"
  },
  "402340": {
   "price": 690000,
   "date": "2026-12-28",
   "changePct": -3.4,
   "close": 690000,
   "closeDate": "2026-12-28"
  },
  "005930": {
   "price": 178700,
   "date": "2026-12-28",
   "changePct": -2.7,
   "close": 178700,
   "closeDate": "2026-12-28"
  },
  "055550": {
   "price": 86100,
   "date": "2026-12-28",
   "changePct": 0.1,
   "close": 86100,
   "closeDate": "2026-12-28"
  },
  "000810": {
   "price": 603000,
   "date": "2026-12-28",
   "changePct": 0.8,
   "close": 603000,
   "closeDate": "2026-12-28"
  },
  "012450": {
   "price": 735000,
   "date": "2026-12-28",
   "changePct": -0.3,
   "close": 735000,
   "closeDate": "2026-12-28"
  },
  "009540": {
   "price": 267000,
   "date": "2026-12-28",
   "changePct": -1.7,
   "close": 267000,
   "closeDate": "2026-12-28"
  },
  "068270": {
   "price": 222000,
   "date": "2026-12-28",
   "changePct": 4.7,
   "close": 222000,
   "closeDate": "2026-12-28"
  },
  "000270": {
   "price": 108900,
   "date": "2026-12-28",
   "changePct": -2.3,
   "close": 108900,
   "closeDate": "2026-12-28"
  },
  "032640": {
   "price": 15050,
   "date": "2026-12-28",
   "changePct": -0.1,
   "close": 15050,
   "closeDate": "2026-12-28"
  },
  "029780": {
   "price": 44400,
   "date": "2026-12-28",
   "changePct": -0.1,
   "close": 44400,
   "closeDate": "2026-12-28"
  },
  "035900": {
   "price": 48350,
   "date": "2026-12-28",
   "changePct": 3,
   "close": 48350,
   "closeDate": "2026-12-28"
  },
  "036570": {
   "price": 184300,
   "date": "2026-12-28",
   "changePct": 0.5,
   "close": 184300,
   "closeDate": "2026-12-28"
  },
  "035720": {
   "price": 30750,
   "date": "2026-12-28",
   "changePct": -0.5,
   "close": 30750,
   "closeDate": "2026-12-28"
  },
  "001040": {
   "price": 123100,
   "date": "2026-12-28",
   "changePct": -1,
   "close": 123100,
   "closeDate": "2026-12-28"
  },
  "012750": {
   "price": 98000,
   "date": "2026-12-28",
   "changePct": -1.5,
   "close": 98000,
   "closeDate": "2026-12-28"
  },
  "000660": {
   "price": 1134000,
   "date": "2026-12-28",
   "changePct": -3.7,
   "close": 1134000,
   "closeDate": "2026-12-28"
  },
  "086790": {
   "price": 113000,
   "date": "2026-12-28",
   "changePct": -0.5,
   "close": 113000,
   "closeDate": "2026-12-28"
  },
  "001120": {
   "price": 33850,
   "date": "2026-12-28",
   "changePct": -0.4,
   "close": 33850,
   "closeDate": "2026-12-28"
  },
  "005830": {
   "price": 178300,
   "date": "2026-12-28",
   "changePct": 1.9,
   "close": 178300,
   "closeDate": "2026-12-28"
  },
  "066570": {
   "price": 170000,
   "date": "2026-12-28",
   "changePct": -4.4,
   "close": 170000,
   "closeDate": "2026-12-28"
  },
  "086280": {
   "price": 223500,
   "date": "2026-12-28",
   "changePct": -4.9,
   "close": 223500,
   "closeDate": "2026-12-28"
  },
  "005850": {
   "price": 51500,
   "date": "2026-12-28",
   "changePct": -2.3,
   "close": 51500,
   "closeDate": "2026-12-28"
  },
  "005490": {
   "price": 277000,
   "date": "2026-12-28",
   "changePct": -0.4,
   "close": 277000,
   "closeDate": "2026-12-28"
  },
  "035420": {
   "price": 154600,
   "date": "2026-12-28",
   "changePct": -2.5,
   "close": 154600,
   "closeDate": "2026-12-28"
  },
  "010120": {
   "price": 153200,
   "date": "2026-12-28",
   "changePct": -1.9,
   "close": 153200,
   "closeDate": "2026-12-28"
  },
  "030200": {
   "price": 47450,
   "date": "2026-12-28",
   "changePct": -0.4,
   "close": 47450,
   "closeDate": "2026-12-28"
  },
  "012330": {
   "price": 450500,
   "date": "2026-12-28",
   "changePct": -2.2,
   "close": 450500,
   "closeDate": "2026-12-28"
  },
  "047050": {
   "price": 53300,
   "date": "2026-12-28",
   "changePct": 0,
   "close": 53300,
   "closeDate": "2026-12-28"
  },
  "042700": {
   "price": 158300,
   "date": "2026-12-28",
   "changePct": -4.1,
   "close": 158300,
   "closeDate": "2026-12-28"
  },
  "064400": {
   "price": 106100,
   "date": "2026-12-28",
   "changePct": 1.2,
   "close": 106100,
   "closeDate": "2026-12-28"
  },
  "095340": {
   "price": 106900,
   "date": "2026-12-28",
   "changePct": -2.6,
   "close": 106900,
   "closeDate": "2026-12-28"
  },
  "009450": {
   "price": 65900,
   "date": "2026-12-28",
   "changePct": -0.3,
   "close": 65900,
   "closeDate": "2026-12-28"
  },
  "096770": {
   "price": 91900,
   "date": "2026-12-28",
   "changePct": -0.4,
   "close": 91900,
   "closeDate": "2026-12-28"
  },
  "016360": {
   "price": 80000,
   "date": "2026-12-28",
   "changePct": -2.1,
   "close": 80000,
   "closeDate": "2026-12-28"
  },
  "000990": {
   "price": 73400,
   "date": "2026-12-28",
   "changePct": -3.5,
   "close": 73400,
   "closeDate": "2026-12-28"
  },
  "000640": {
   "price": 114500,
   "date": "2026-12-28",
   "changePct": 1.1,
   "close": 114500,
   "closeDate": "2026-12-28"
  },
  "MSFT": {
   "price": 465.74,
   "date": "2026-12-28",
   "changePct": -0.2,
   "close": 466.63,
   "closeDate": "2026-12-24"
  },
  "V": {
   "price": 447.95,
   "date": "2026-12-28",
   "changePct": 0.1,
   "close": 447.41,
   "closeDate": "2026-12-24"
  },
  "MA": {
   "price": 684.294,
   "date": "2026-12-28",
   "changePct": -0.2,
   "close": 685.49,
   "closeDate": "2026-12-24"
  },
  "GOOGL": {
   "price": 289.082,
   "date": "2026-12-28",
   "changePct": -1.3,
   "close": 292.91,
   "closeDate": "2026-12-24"
  },
  "META": {
   "price": 728.68,
   "date": "2026-12-28",
   "changePct": -1.1,
   "close": 736.89,
   "closeDate": "2026-12-24"
  },
  "AVGO": {
   "price": 398.28,
   "date": "2026-12-28",
   "changePct": 0,
   "close": 398.38,
   "closeDate": "2026-12-24"
  },
  "TSM": {
   "price": 344.075,
   "date": "2026-12-28",
   "changePct": -1.2,
   "close": 348.11,
   "closeDate": "2026-12-24"
  },
  "GM": {
   "price": 90.67,
   "date": "2026-12-28",
   "changePct": -1.1,
   "close": 91.67,
   "closeDate": "2026-12-24"
  },
  "VZ": {
   "price": 51.505,
   "date": "2026-12-28",
   "changePct": 0.4,
   "close": 51.29,
   "closeDate": "2026-12-24"
  },
  "C": {
   "price": 111.335,
   "date": "2026-12-28",
   "changePct": -0.8,
   "close": 112.22,
   "closeDate": "2026-12-24"
  },
  "DUK": {
   "price": 129.75,
   "date": "2026-12-28",
   "changePct": 0.5,
   "close": 129.14,
   "closeDate": "2026-12-24"
  },
  "KO": {
   "price": 95.01,
   "date": "2026-12-28",
   "changePct": 1,
   "close": 94.07,
   "closeDate": "2026-12-24"
  },
  "JNJ": {
   "price": 259.525,
   "date": "2026-12-28",
   "changePct": 0.7,
   "close": 257.76,
   "closeDate": "2026-12-24"
  },
  "LLY": {
   "price": 1349,
   "date": "2026-12-28",
   "changePct": -0.1,
   "close": 1349.8101,
   "closeDate": "2026-12-24"
  },
  "CI": {
   "price": 265.355,
   "date": "2026-12-28",
   "changePct": 0.2,
   "close": 264.71,
   "closeDate": "2026-12-24"
  },
  "TSLA": {
   "price": 382.405,
   "date": "2026-12-28",
   "changePct": -2.8,
   "close": 393.52,
   "closeDate": "2026-12-24"
  },
  "AAPL": {
   "price": 344.16,
   "date": "2026-12-28",
   "changePct": -0.4,
   "close": 345.67,
   "closeDate": "2026-12-24"
  },
  "MU": {
   "price": 739.45,
   "date": "2026-12-28",
   "changePct": -2.7,
   "close": 760.19,
   "closeDate": "2026-12-24"
  },
  "MDT": {
   "price": 94.18,
   "date": "2026-12-28",
   "changePct": -0.1,
   "close": 94.26,
   "closeDate": "2026-12-24"
  },
  "IREN": {
   "price": 13.54,
   "date": "2026-12-28",
   "changePct": -1.5,
   "close": 13.74,
   "closeDate": "2026-12-24"
  },
  "DVN": {
   "price": 43.505,
   "date": "2026-12-28",
   "changePct": -0.2,
   "close": 43.59,
   "closeDate": "2026-12-24"
  },
  "GS": {
   "price": 816.14,
   "date": "2026-12-28",
   "changePct": -0.4,
   "close": 819.19,
   "closeDate": "2026-12-24"
  },
  "AMP": {
   "price": 483.165,
   "date": "2026-12-28",
   "changePct": -0.4,
   "close": 484.98,
   "closeDate": "2026-12-24"
  },
  "PNC": {
   "price": 203.085,
   "date": "2026-12-28",
   "changePct": 0,
   "close": 203,
   "closeDate": "2026-12-24"
  },
  "MTB": {
   "price": 192.03,
   "date": "2026-12-28",
   "changePct": 0,
   "close": 192.07,
   "closeDate": "2026-12-24"
  },
  "SO": {
   "price": 94.76,
   "date": "2026-12-28",
   "changePct": 0.4,
   "close": 94.38,
   "closeDate": "2026-12-24"
  },
  "WEC": {
   "price": 118.315,
   "date": "2026-12-28",
   "changePct": 0.4,
   "close": 117.86,
   "closeDate": "2026-12-24"
  },
  "TJX": {
   "price": 140.77,
   "date": "2026-12-28",
   "changePct": 0.9,
   "close": 139.58,
   "closeDate": "2026-12-24"
  },
  "ANET": {
   "price": 234.215,
   "date": "2026-12-28",
   "changePct": -0.1,
   "close": 234.54,
   "closeDate": "2026-12-24"
  },
  "GD": {
   "price": 381.625,
   "date": "2026-12-28",
   "changePct": 0.1,
   "close": 381.32,
   "closeDate": "2026-12-24"
  },
  "LMT": {
   "price": 625.125,
   "date": "2026-12-28",
   "changePct": 0.1,
   "close": 624.79,
   "closeDate": "2026-12-24"
  },
  "CB": {
   "price": 364.56,
   "date": "2026-12-28",
   "changePct": 0.4,
   "close": 362.98,
   "closeDate": "2026-12-24"
  },
  "BRK.B": {
   "price": 590.345,
   "date": "2026-12-28",
   "changePct": 0.4,
   "close": 587.84,
   "closeDate": "2026-12-24"
  },
  "RSG": {
   "price": 251.24,
   "date": "2026-12-28",
   "changePct": 1.1,
   "close": 248.44,
   "closeDate": "2026-12-24"
  },
  "CTAS": {
   "price": 230.225,
   "date": "2026-12-28",
   "changePct": 0.8,
   "close": 228.32,
   "closeDate": "2026-12-24"
  },
  "ADP": {
   "price": 319.775,
   "date": "2026-12-28",
   "changePct": 0.7,
   "close": 317.59,
   "closeDate": "2026-12-24"
  },
  "FAST": {
   "price": 52.55,
   "date": "2026-12-28",
   "changePct": 0.2,
   "close": 52.43,
   "closeDate": "2026-12-24"
  },
  "VRT": {
   "price": 185.647,
   "date": "2026-12-28",
   "changePct": 0.1,
   "close": 185.55,
   "closeDate": "2026-12-24"
  },
  "CSCO": {
   "price": 132.32,
   "date": "2026-12-28",
   "changePct": -0.7,
   "close": 133.23,
   "closeDate": "2026-12-24"
  },
  "TEL": {
   "price": 221.41,
   "date": "2026-12-28",
   "changePct": 0.5,
   "close": 220.36,
   "closeDate": "2026-12-24"
  },
  "RMD": {
   "price": 242.965,
   "date": "2026-12-28",
   "changePct": -0.1,
   "close": 243.21,
   "closeDate": "2026-12-24"
  },
  "DG": {
   "price": 142.48,
   "date": "2026-12-28",
   "changePct": 2.1,
   "close": 139.51,
   "closeDate": "2026-12-24"
  },
  "ABNB": {
   "price": 182.41,
   "date": "2026-12-28",
   "changePct": -1.2,
   "close": 184.62,
   "closeDate": "2026-12-24"
  },
  "AMAT": {
   "price": 299.8,
   "date": "2026-12-28",
   "changePct": 0.8,
   "close": 297.52,
   "closeDate": "2026-12-24"
  },
  "WM": {
   "price": 243.105,
   "date": "2026-12-28",
   "changePct": 0.7,
   "close": 241.52,
   "closeDate": "2026-12-24"
  },
  "LYV": {
   "price": 196.08,
   "date": "2026-12-28",
   "changePct": -0.7,
   "close": 197.5,
   "closeDate": "2026-12-24"
  },
  "MEDP": {
   "price": 648.115,
   "date": "2026-12-28",
   "changePct": -0.4,
   "close": 650.9,
   "closeDate": "2026-12-24"
  },
  "T": {
   "price": 24.64,
   "date": "2026-12-28",
   "changePct": 0.8,
   "close": 24.44,
   "closeDate": "2026-12-24"
  },
  "SSNC": {
   "price": 81.8,
   "date": "2026-12-28",
   "changePct": -0.5,
   "close": 82.2,
   "closeDate": "2026-12-24"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5139.09,
   "date": "2026-12-28",
   "changePct": -2,
   "close": 5139.09,
   "closeDate": "2026-12-28",
   "at": "2026-12-28T17:11:24Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7404.05,
   "date": "2026-12-28",
   "changePct": -0.4,
   "close": 7430.9302,
   "closeDate": "2026-12-24",
   "at": "2026-12-28T17:11:24Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 217.575,
   "date": "2026-12-28",
   "changePct": -0.1,
   "close": 217.85,
   "closeDate": "2026-12-24",
   "at": "2026-12-28T17:11:24Z"
  }
 }
};
