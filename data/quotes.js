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
   "price": 5139.09,
   "date": "2026-12-28",
   "changePct": -2,
   "close": 5139.09,
   "closeDate": "2026-12-28",
   "at": "2026-12-28T22:14:06Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7418.97,
   "date": "2026-12-28",
   "changePct": -0.2,
   "close": 7418.97,
   "closeDate": "2026-12-28",
   "at": "2026-12-28T22:14:06Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 217.72,
   "date": "2026-12-28",
   "changePct": -0.1,
   "close": 217.72,
   "closeDate": "2026-12-28",
   "at": "2026-12-28T22:14:07Z"
  }
 }
};
