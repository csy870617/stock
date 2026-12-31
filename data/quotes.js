// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-31",
 "quotes": {
  "103590": {
   "price": 64700,
   "date": "2026-12-30",
   "changePct": -0.3,
   "close": 64700,
   "closeDate": "2026-12-30"
  },
  "105560": {
   "price": 142400,
   "date": "2026-12-30",
   "changePct": -1.7,
   "close": 142400,
   "closeDate": "2026-12-30"
  },
  "139130": {
   "price": 16150,
   "date": "2026-12-30",
   "changePct": 0.3,
   "close": 16150,
   "closeDate": "2026-12-30"
  },
  "175330": {
   "price": 23400,
   "date": "2026-12-30",
   "changePct": -0.6,
   "close": 23400,
   "closeDate": "2026-12-30"
  },
  "192820": {
   "price": 330000,
   "date": "2026-12-30",
   "changePct": -0.2,
   "close": 330000,
   "closeDate": "2026-12-30"
  },
  "207940": {
   "price": 1591000,
   "date": "2026-12-30",
   "changePct": 8.5,
   "close": 1591000,
   "closeDate": "2026-12-30"
  },
  "232140": {
   "price": 16370,
   "date": "2026-12-30",
   "changePct": 1.4,
   "close": 16370,
   "closeDate": "2026-12-30"
  },
  "241560": {
   "price": 48950,
   "date": "2026-12-30",
   "changePct": 0.1,
   "close": 48950,
   "closeDate": "2026-12-30"
  },
  "267250": {
   "price": 156700,
   "date": "2026-12-30",
   "changePct": -0.3,
   "close": 156700,
   "closeDate": "2026-12-30"
  },
  "267260": {
   "price": 575000,
   "date": "2026-12-30",
   "changePct": -0.5,
   "close": 575000,
   "closeDate": "2026-12-30"
  },
  "267270": {
   "price": 89400,
   "date": "2026-12-30",
   "changePct": 0.1,
   "close": 89400,
   "closeDate": "2026-12-30"
  },
  "271560": {
   "price": 118900,
   "date": "2026-12-30",
   "changePct": 0.3,
   "close": 118900,
   "closeDate": "2026-12-30"
  },
  "298040": {
   "price": 2231000,
   "date": "2026-12-30",
   "changePct": -3.1,
   "close": 2231000,
   "closeDate": "2026-12-30"
  },
  "316140": {
   "price": 30000,
   "date": "2026-12-30",
   "changePct": -1.8,
   "close": 30000,
   "closeDate": "2026-12-30"
  },
  "323410": {
   "price": 22050,
   "date": "2026-12-30",
   "changePct": 0.7,
   "close": 22050,
   "closeDate": "2026-12-30"
  },
  "356860": {
   "price": 45350,
   "date": "2026-12-30",
   "changePct": 0.1,
   "close": 45350,
   "closeDate": "2026-12-30"
  },
  "361610": {
   "price": 11670,
   "date": "2026-12-30",
   "changePct": 2.6,
   "close": 11670,
   "closeDate": "2026-12-30"
  },
  "402340": {
   "price": 684000,
   "date": "2026-12-30",
   "changePct": -3.3,
   "close": 684000,
   "closeDate": "2026-12-30"
  },
  "005930": {
   "price": 176100,
   "date": "2026-12-30",
   "changePct": -2.8,
   "close": 176100,
   "closeDate": "2026-12-30"
  },
  "055550": {
   "price": 86500,
   "date": "2026-12-30",
   "changePct": -1.4,
   "close": 86500,
   "closeDate": "2026-12-30"
  },
  "000810": {
   "price": 604000,
   "date": "2026-12-30",
   "changePct": 0.3,
   "close": 604000,
   "closeDate": "2026-12-30"
  },
  "012450": {
   "price": 752000,
   "date": "2026-12-30",
   "changePct": -3.2,
   "close": 752000,
   "closeDate": "2026-12-30"
  },
  "009540": {
   "price": 273500,
   "date": "2026-12-30",
   "changePct": 0.2,
   "close": 273500,
   "closeDate": "2026-12-30"
  },
  "068270": {
   "price": 232500,
   "date": "2026-12-30",
   "changePct": 3.6,
   "close": 232500,
   "closeDate": "2026-12-30"
  },
  "000270": {
   "price": 108700,
   "date": "2026-12-30",
   "changePct": -0.4,
   "close": 108700,
   "closeDate": "2026-12-30"
  },
  "032640": {
   "price": 14960,
   "date": "2026-12-30",
   "changePct": -1.3,
   "close": 14960,
   "closeDate": "2026-12-30"
  },
  "029780": {
   "price": 44400,
   "date": "2026-12-30",
   "changePct": -0.9,
   "close": 44400,
   "closeDate": "2026-12-30"
  },
  "035900": {
   "price": 53300,
   "date": "2026-12-30",
   "changePct": 9.7,
   "close": 53300,
   "closeDate": "2026-12-30"
  },
  "036570": {
   "price": 190400,
   "date": "2026-12-30",
   "changePct": 1.9,
   "close": 190400,
   "closeDate": "2026-12-30"
  },
  "035720": {
   "price": 31600,
   "date": "2026-12-30",
   "changePct": 0.8,
   "close": 31600,
   "closeDate": "2026-12-30"
  },
  "001040": {
   "price": 124500,
   "date": "2026-12-30",
   "changePct": 0,
   "close": 124500,
   "closeDate": "2026-12-30"
  },
  "012750": {
   "price": 100600,
   "date": "2026-12-30",
   "changePct": 1,
   "close": 100600,
   "closeDate": "2026-12-30"
  },
  "000660": {
   "price": 1124000,
   "date": "2026-12-30",
   "changePct": -2.9,
   "close": 1124000,
   "closeDate": "2026-12-30"
  },
  "086790": {
   "price": 113800,
   "date": "2026-12-30",
   "changePct": -1.1,
   "close": 113800,
   "closeDate": "2026-12-30"
  },
  "001120": {
   "price": 35150,
   "date": "2026-12-30",
   "changePct": 1.9,
   "close": 35150,
   "closeDate": "2026-12-30"
  },
  "005830": {
   "price": 177500,
   "date": "2026-12-30",
   "changePct": -0.4,
   "close": 177500,
   "closeDate": "2026-12-30"
  },
  "066570": {
   "price": 168200,
   "date": "2026-12-30",
   "changePct": -1.2,
   "close": 168200,
   "closeDate": "2026-12-30"
  },
  "086280": {
   "price": 228500,
   "date": "2026-12-30",
   "changePct": 0.9,
   "close": 228500,
   "closeDate": "2026-12-30"
  },
  "005850": {
   "price": 51800,
   "date": "2026-12-30",
   "changePct": -0.8,
   "close": 51800,
   "closeDate": "2026-12-30"
  },
  "005490": {
   "price": 292500,
   "date": "2026-12-30",
   "changePct": 3.5,
   "close": 292500,
   "closeDate": "2026-12-30"
  },
  "035420": {
   "price": 155100,
   "date": "2026-12-30",
   "changePct": -1.6,
   "close": 155100,
   "closeDate": "2026-12-30"
  },
  "010120": {
   "price": 156600,
   "date": "2026-12-30",
   "changePct": -3.1,
   "close": 156600,
   "closeDate": "2026-12-30"
  },
  "030200": {
   "price": 47000,
   "date": "2026-12-30",
   "changePct": -1.4,
   "close": 47000,
   "closeDate": "2026-12-30"
  },
  "012330": {
   "price": 462500,
   "date": "2026-12-30",
   "changePct": -0.1,
   "close": 462500,
   "closeDate": "2026-12-30"
  },
  "047050": {
   "price": 58000,
   "date": "2026-12-30",
   "changePct": 5.6,
   "close": 58000,
   "closeDate": "2026-12-30"
  },
  "042700": {
   "price": 162000,
   "date": "2026-12-30",
   "changePct": -1.2,
   "close": 162000,
   "closeDate": "2026-12-30"
  },
  "064400": {
   "price": 106600,
   "date": "2026-12-30",
   "changePct": 3.7,
   "close": 106600,
   "closeDate": "2026-12-30"
  },
  "095340": {
   "price": 108600,
   "date": "2026-12-30",
   "changePct": -0.5,
   "close": 108600,
   "closeDate": "2026-12-30"
  },
  "009450": {
   "price": 65600,
   "date": "2026-12-30",
   "changePct": 0,
   "close": 65600,
   "closeDate": "2026-12-30"
  },
  "096770": {
   "price": 99700,
   "date": "2026-12-30",
   "changePct": 2.8,
   "close": 99700,
   "closeDate": "2026-12-30"
  },
  "016360": {
   "price": 79200,
   "date": "2026-12-30",
   "changePct": -1.4,
   "close": 79200,
   "closeDate": "2026-12-30"
  },
  "000990": {
   "price": 75000,
   "date": "2026-12-30",
   "changePct": -0.7,
   "close": 75000,
   "closeDate": "2026-12-30"
  },
  "000640": {
   "price": 116000,
   "date": "2026-12-30",
   "changePct": 2.7,
   "close": 116000,
   "closeDate": "2026-12-30"
  },
  "MSFT": {
   "price": 459.17,
   "date": "2026-12-31",
   "changePct": -0.6,
   "close": 462.17,
   "closeDate": "2026-12-30"
  },
  "V": {
   "price": 439.535,
   "date": "2026-12-31",
   "changePct": -0.8,
   "close": 443.11,
   "closeDate": "2026-12-30"
  },
  "MA": {
   "price": 670.955,
   "date": "2026-12-31",
   "changePct": -0.8,
   "close": 676.52,
   "closeDate": "2026-12-30"
  },
  "GOOGL": {
   "price": 280.71,
   "date": "2026-12-31",
   "changePct": -0.5,
   "close": 282.05,
   "closeDate": "2026-12-30"
  },
  "META": {
   "price": 698.31,
   "date": "2026-12-31",
   "changePct": -1,
   "close": 705.19,
   "closeDate": "2026-12-30"
  },
  "AVGO": {
   "price": 389.515,
   "date": "2026-12-31",
   "changePct": -1.1,
   "close": 393.69,
   "closeDate": "2026-12-30"
  },
  "TSM": {
   "price": 339.954,
   "date": "2026-12-31",
   "changePct": -0.4,
   "close": 341.38,
   "closeDate": "2026-12-30"
  },
  "GM": {
   "price": 89.7,
   "date": "2026-12-31",
   "changePct": -1,
   "close": 90.63,
   "closeDate": "2026-12-30"
  },
  "VZ": {
   "price": 50.87,
   "date": "2026-12-31",
   "changePct": -0.7,
   "close": 51.23,
   "closeDate": "2026-12-30"
  },
  "C": {
   "price": 110.045,
   "date": "2026-12-31",
   "changePct": -0.5,
   "close": 110.65,
   "closeDate": "2026-12-30"
  },
  "DUK": {
   "price": 127.87,
   "date": "2026-12-31",
   "changePct": -0.1,
   "close": 127.99,
   "closeDate": "2026-12-30"
  },
  "KO": {
   "price": 93.73,
   "date": "2026-12-31",
   "changePct": -0.4,
   "close": 94.11,
   "closeDate": "2026-12-30"
  },
  "JNJ": {
   "price": 257.64,
   "date": "2026-12-31",
   "changePct": -0.1,
   "close": 257.93,
   "closeDate": "2026-12-30"
  },
  "LLY": {
   "price": 1338.35,
   "date": "2026-12-31",
   "changePct": -0.1,
   "close": 1339.25,
   "closeDate": "2026-12-30"
  },
  "CI": {
   "price": 264.01,
   "date": "2026-12-31",
   "changePct": -0.1,
   "close": 264.25,
   "closeDate": "2026-12-30"
  },
  "TSLA": {
   "price": 386.8,
   "date": "2026-12-31",
   "changePct": -0.2,
   "close": 387.54,
   "closeDate": "2026-12-30"
  },
  "AAPL": {
   "price": 337.975,
   "date": "2026-12-31",
   "changePct": -0.6,
   "close": 339.98,
   "closeDate": "2026-12-30"
  },
  "MU": {
   "price": 687.355,
   "date": "2026-12-31",
   "changePct": -1.6,
   "close": 698.22,
   "closeDate": "2026-12-30"
  },
  "MDT": {
   "price": 92.85,
   "date": "2026-12-31",
   "changePct": -0.2,
   "close": 92.99,
   "closeDate": "2026-12-30"
  },
  "IREN": {
   "price": 12.705,
   "date": "2026-12-31",
   "changePct": -2.6,
   "close": 13.04,
   "closeDate": "2026-12-30"
  },
  "DVN": {
   "price": 44.375,
   "date": "2026-12-31",
   "changePct": 0.8,
   "close": 44.03,
   "closeDate": "2026-12-30"
  },
  "GS": {
   "price": 799.56,
   "date": "2026-12-31",
   "changePct": -0.5,
   "close": 803.22,
   "closeDate": "2026-12-30"
  },
  "AMP": {
   "price": 471.63,
   "date": "2026-12-31",
   "changePct": -0.5,
   "close": 473.82,
   "closeDate": "2026-12-30"
  },
  "PNC": {
   "price": 199.32,
   "date": "2026-12-31",
   "changePct": -0.5,
   "close": 200.42,
   "closeDate": "2026-12-30"
  },
  "MTB": {
   "price": 188.09,
   "date": "2026-12-31",
   "changePct": -0.5,
   "close": 189.06,
   "closeDate": "2026-12-30"
  },
  "SO": {
   "price": 93.14,
   "date": "2026-12-31",
   "changePct": -0.1,
   "close": 93.27,
   "closeDate": "2026-12-30"
  },
  "WEC": {
   "price": 116.45,
   "date": "2026-12-31",
   "changePct": -0.1,
   "close": 116.59,
   "closeDate": "2026-12-30"
  },
  "TJX": {
   "price": 138.82,
   "date": "2026-12-31",
   "changePct": -0.8,
   "close": 139.91,
   "closeDate": "2026-12-30"
  },
  "ANET": {
   "price": 231.19,
   "date": "2026-12-31",
   "changePct": -0.9,
   "close": 233.24,
   "closeDate": "2026-12-30"
  },
  "GD": {
   "price": 380.455,
   "date": "2026-12-31",
   "changePct": -0.6,
   "close": 382.86,
   "closeDate": "2026-12-30"
  },
  "LMT": {
   "price": 631.5,
   "date": "2026-12-31",
   "changePct": -0.4,
   "close": 634.31,
   "closeDate": "2026-12-30"
  },
  "CB": {
   "price": 363.755,
   "date": "2026-12-31",
   "changePct": -0.1,
   "close": 364.23,
   "closeDate": "2026-12-30"
  },
  "BRK.B": {
   "price": 589.01,
   "date": "2026-12-31",
   "changePct": -0.4,
   "close": 591.36,
   "closeDate": "2026-12-30"
  },
  "RSG": {
   "price": 251.28,
   "date": "2026-12-31",
   "changePct": 0,
   "close": 251.16,
   "closeDate": "2026-12-30"
  },
  "CTAS": {
   "price": 227.81,
   "date": "2026-12-31",
   "changePct": -0.5,
   "close": 228.95,
   "closeDate": "2026-12-30"
  },
  "ADP": {
   "price": 320.93,
   "date": "2026-12-31",
   "changePct": -0.2,
   "close": 321.51,
   "closeDate": "2026-12-30"
  },
  "FAST": {
   "price": 51.21,
   "date": "2026-12-31",
   "changePct": -1.2,
   "close": 51.85,
   "closeDate": "2026-12-30"
  },
  "VRT": {
   "price": 177.4,
   "date": "2026-12-31",
   "changePct": -1.8,
   "close": 180.58,
   "closeDate": "2026-12-30"
  },
  "CSCO": {
   "price": 137.04,
   "date": "2026-12-31",
   "changePct": -0.2,
   "close": 137.38,
   "closeDate": "2026-12-30"
  },
  "TEL": {
   "price": 214.03,
   "date": "2026-12-31",
   "changePct": -1.2,
   "close": 216.72,
   "closeDate": "2026-12-30"
  },
  "RMD": {
   "price": 235.82,
   "date": "2026-12-31",
   "changePct": -0.8,
   "close": 237.79,
   "closeDate": "2026-12-30"
  },
  "DG": {
   "price": 141.02,
   "date": "2026-12-31",
   "changePct": -0.6,
   "close": 141.92,
   "closeDate": "2026-12-30"
  },
  "ABNB": {
   "price": 178.55,
   "date": "2026-12-31",
   "changePct": -1.7,
   "close": 181.71,
   "closeDate": "2026-12-30"
  },
  "AMAT": {
   "price": 287.74,
   "date": "2026-12-31",
   "changePct": -1.2,
   "close": 291.13,
   "closeDate": "2026-12-30"
  },
  "WM": {
   "price": 241.155,
   "date": "2026-12-31",
   "changePct": 0.1,
   "close": 240.8,
   "closeDate": "2026-12-30"
  },
  "LYV": {
   "price": 192.955,
   "date": "2026-12-31",
   "changePct": -0.1,
   "close": 193.19,
   "closeDate": "2026-12-30"
  },
  "MEDP": {
   "price": 642.29,
   "date": "2026-12-31",
   "changePct": -0.7,
   "close": 646.57,
   "closeDate": "2026-12-30"
  },
  "T": {
   "price": 24.135,
   "date": "2026-12-31",
   "changePct": -0.3,
   "close": 24.21,
   "closeDate": "2026-12-30"
  },
  "SSNC": {
   "price": 81.115,
   "date": "2026-12-31",
   "changePct": -0.4,
   "close": 81.43,
   "closeDate": "2026-12-30"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5177.8,
   "date": "2026-12-30",
   "changePct": -1.2,
   "close": 5177.8,
   "closeDate": "2026-12-30",
   "at": "2026-12-31T14:51:40Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7286.87,
   "date": "2026-12-31",
   "changePct": -0.6,
   "close": 7331.4399,
   "closeDate": "2026-12-30",
   "at": "2026-12-31T14:51:40Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 214.085,
   "date": "2026-12-31",
   "changePct": -0.6,
   "close": 215.38,
   "closeDate": "2026-12-30",
   "at": "2026-12-31T14:51:40Z"
  }
 }
};
