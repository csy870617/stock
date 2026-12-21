// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-21",
 "quotes": {
  "103590": {
   "price": 63300,
   "date": "2026-12-21",
   "changePct": 1.1,
   "close": 63300,
   "closeDate": "2026-12-21"
  },
  "105560": {
   "price": 140200,
   "date": "2026-12-21",
   "changePct": 2,
   "close": 140200,
   "closeDate": "2026-12-21"
  },
  "139130": {
   "price": 15380,
   "date": "2026-12-21",
   "changePct": 2.9,
   "close": 15380,
   "closeDate": "2026-12-21"
  },
  "175330": {
   "price": 23750,
   "date": "2026-12-21",
   "changePct": 3.7,
   "close": 23750,
   "closeDate": "2026-12-21"
  },
  "192820": {
   "price": 344500,
   "date": "2026-12-21",
   "changePct": -1,
   "close": 344500,
   "closeDate": "2026-12-21"
  },
  "207940": {
   "price": 1365000,
   "date": "2026-12-21",
   "changePct": -0.9,
   "close": 1365000,
   "closeDate": "2026-12-21"
  },
  "232140": {
   "price": 16780,
   "date": "2026-12-21",
   "changePct": 2.2,
   "close": 16780,
   "closeDate": "2026-12-21"
  },
  "241560": {
   "price": 47300,
   "date": "2026-12-21",
   "changePct": 2.8,
   "close": 47300,
   "closeDate": "2026-12-21"
  },
  "267250": {
   "price": 147800,
   "date": "2026-12-21",
   "changePct": 1.9,
   "close": 147800,
   "closeDate": "2026-12-21"
  },
  "267260": {
   "price": 571000,
   "date": "2026-12-21",
   "changePct": 4,
   "close": 571000,
   "closeDate": "2026-12-21"
  },
  "267270": {
   "price": 87800,
   "date": "2026-12-21",
   "changePct": 2.1,
   "close": 87800,
   "closeDate": "2026-12-21"
  },
  "271560": {
   "price": 114700,
   "date": "2026-12-21",
   "changePct": -1,
   "close": 114700,
   "closeDate": "2026-12-21"
  },
  "298040": {
   "price": 2224000,
   "date": "2026-12-21",
   "changePct": 1.6,
   "close": 2224000,
   "closeDate": "2026-12-21"
  },
  "316140": {
   "price": 29350,
   "date": "2026-12-21",
   "changePct": 1.4,
   "close": 29350,
   "closeDate": "2026-12-21"
  },
  "323410": {
   "price": 21450,
   "date": "2026-12-21",
   "changePct": 0.2,
   "close": 21450,
   "closeDate": "2026-12-21"
  },
  "356860": {
   "price": 47850,
   "date": "2026-12-21",
   "changePct": 6.3,
   "close": 47850,
   "closeDate": "2026-12-21"
  },
  "361610": {
   "price": 10940,
   "date": "2026-12-21",
   "changePct": 0.6,
   "close": 10940,
   "closeDate": "2026-12-21"
  },
  "402340": {
   "price": 734000,
   "date": "2026-12-21",
   "changePct": 3.1,
   "close": 734000,
   "closeDate": "2026-12-21"
  },
  "005930": {
   "price": 185600,
   "date": "2026-12-21",
   "changePct": 4.2,
   "close": 185600,
   "closeDate": "2026-12-21"
  },
  "055550": {
   "price": 83600,
   "date": "2026-12-21",
   "changePct": 1.2,
   "close": 83600,
   "closeDate": "2026-12-21"
  },
  "000810": {
   "price": 587000,
   "date": "2026-12-21",
   "changePct": 3,
   "close": 587000,
   "closeDate": "2026-12-21"
  },
  "012450": {
   "price": 699000,
   "date": "2026-12-21",
   "changePct": 11.5,
   "close": 699000,
   "closeDate": "2026-12-21"
  },
  "009540": {
   "price": 261500,
   "date": "2026-12-21",
   "changePct": 3.6,
   "close": 261500,
   "closeDate": "2026-12-21"
  },
  "068270": {
   "price": 207500,
   "date": "2026-12-21",
   "changePct": -1.9,
   "close": 207500,
   "closeDate": "2026-12-21"
  },
  "000270": {
   "price": 103200,
   "date": "2026-12-21",
   "changePct": 7.2,
   "close": 103200,
   "closeDate": "2026-12-21"
  },
  "032640": {
   "price": 14600,
   "date": "2026-12-21",
   "changePct": -2.7,
   "close": 14600,
   "closeDate": "2026-12-21"
  },
  "029780": {
   "price": 43600,
   "date": "2026-12-21",
   "changePct": 2.2,
   "close": 43600,
   "closeDate": "2026-12-21"
  },
  "035900": {
   "price": 46150,
   "date": "2026-12-21",
   "changePct": 0.9,
   "close": 46150,
   "closeDate": "2026-12-21"
  },
  "036570": {
   "price": 178500,
   "date": "2026-12-21",
   "changePct": 0.3,
   "close": 178500,
   "closeDate": "2026-12-21"
  },
  "035720": {
   "price": 30350,
   "date": "2026-12-21",
   "changePct": 3.8,
   "close": 30350,
   "closeDate": "2026-12-21"
  },
  "001040": {
   "price": 119600,
   "date": "2026-12-21",
   "changePct": 0.3,
   "close": 119600,
   "closeDate": "2026-12-21"
  },
  "012750": {
   "price": 99400,
   "date": "2026-12-21",
   "changePct": -0.3,
   "close": 99400,
   "closeDate": "2026-12-21"
  },
  "000660": {
   "price": 1247000,
   "date": "2026-12-21",
   "changePct": 1.8,
   "close": 1247000,
   "closeDate": "2026-12-21"
  },
  "086790": {
   "price": 110800,
   "date": "2026-12-21",
   "changePct": 1.1,
   "close": 110800,
   "closeDate": "2026-12-21"
  },
  "001120": {
   "price": 33150,
   "date": "2026-12-21",
   "changePct": 2,
   "close": 33150,
   "closeDate": "2026-12-21"
  },
  "005830": {
   "price": 167800,
   "date": "2026-12-21",
   "changePct": 0.5,
   "close": 167800,
   "closeDate": "2026-12-21"
  },
  "066570": {
   "price": 168600,
   "date": "2026-12-21",
   "changePct": 4.3,
   "close": 168600,
   "closeDate": "2026-12-21"
  },
  "086280": {
   "price": 225000,
   "date": "2026-12-21",
   "changePct": 1.1,
   "close": 225000,
   "closeDate": "2026-12-21"
  },
  "018260": {
   "price": 290000,
   "date": "2026-12-21",
   "changePct": 1.9,
   "close": 290000,
   "closeDate": "2026-12-21"
  },
  "005850": {
   "price": 52900,
   "date": "2026-12-21",
   "changePct": 5.6,
   "close": 52900,
   "closeDate": "2026-12-21"
  },
  "005490": {
   "price": 273500,
   "date": "2026-12-21",
   "changePct": -0.2,
   "close": 273500,
   "closeDate": "2026-12-21"
  },
  "035420": {
   "price": 156600,
   "date": "2026-12-21",
   "changePct": 3.8,
   "close": 156600,
   "closeDate": "2026-12-21"
  },
  "010120": {
   "price": 156700,
   "date": "2026-12-21",
   "changePct": 1.2,
   "close": 156700,
   "closeDate": "2026-12-21"
  },
  "030200": {
   "price": 46300,
   "date": "2026-12-21",
   "changePct": 1,
   "close": 46300,
   "closeDate": "2026-12-21"
  },
  "012330": {
   "price": 447000,
   "date": "2026-12-21",
   "changePct": 8.5,
   "close": 447000,
   "closeDate": "2026-12-21"
  },
  "047050": {
   "price": 49350,
   "date": "2026-12-21",
   "changePct": -1.2,
   "close": 49350,
   "closeDate": "2026-12-21"
  },
  "042700": {
   "price": 179800,
   "date": "2026-12-21",
   "changePct": 1.1,
   "close": 179800,
   "closeDate": "2026-12-21"
  },
  "064400": {
   "price": 98500,
   "date": "2026-12-21",
   "changePct": 1.3,
   "close": 98500,
   "closeDate": "2026-12-21"
  },
  "095340": {
   "price": 122800,
   "date": "2026-12-21",
   "changePct": 3.5,
   "close": 122800,
   "closeDate": "2026-12-21"
  },
  "009450": {
   "price": 64100,
   "date": "2026-12-21",
   "changePct": 1.4,
   "close": 64100,
   "closeDate": "2026-12-21"
  },
  "096770": {
   "price": 93400,
   "date": "2026-12-21",
   "changePct": 1.5,
   "close": 93400,
   "closeDate": "2026-12-21"
  },
  "MSFT": {
   "price": 465.44,
   "date": "2026-12-21",
   "changePct": 2.9,
   "close": 452.15,
   "closeDate": "2026-12-18"
  },
  "V": {
   "price": 432.87,
   "date": "2026-12-21",
   "changePct": 1.1,
   "close": 428.21,
   "closeDate": "2026-12-18"
  },
  "MA": {
   "price": 660.64,
   "date": "2026-12-21",
   "changePct": 0.9,
   "close": 654.8,
   "closeDate": "2026-12-18"
  },
  "GOOGL": {
   "price": 295.63,
   "date": "2026-12-21",
   "changePct": 4.7,
   "close": 282.49,
   "closeDate": "2026-12-18"
  },
  "META": {
   "price": 729.765,
   "date": "2026-12-21",
   "changePct": 2.4,
   "close": 712.46,
   "closeDate": "2026-12-18"
  },
  "AVGO": {
   "price": 393.515,
   "date": "2026-12-21",
   "changePct": 0.6,
   "close": 391.05,
   "closeDate": "2026-12-18"
  },
  "TSM": {
   "price": 356.11,
   "date": "2026-12-21",
   "changePct": 0.3,
   "close": 355.06,
   "closeDate": "2026-12-18"
  },
  "GM": {
   "price": 88.53,
   "date": "2026-12-21",
   "changePct": 4,
   "close": 85.1,
   "closeDate": "2026-12-18"
  },
  "VZ": {
   "price": 50.225,
   "date": "2026-12-21",
   "changePct": 0.2,
   "close": 50.11,
   "closeDate": "2026-12-18"
  },
  "C": {
   "price": 110.24,
   "date": "2026-12-21",
   "changePct": -0.2,
   "close": 110.44,
   "closeDate": "2026-12-18"
  },
  "DUK": {
   "price": 125.28,
   "date": "2026-12-21",
   "changePct": -0.2,
   "close": 125.48,
   "closeDate": "2026-12-18"
  },
  "KO": {
   "price": 92.64,
   "date": "2026-12-21",
   "changePct": -0.8,
   "close": 93.38,
   "closeDate": "2026-12-18"
  },
  "JNJ": {
   "price": 254.48,
   "date": "2026-12-21",
   "changePct": 0.1,
   "close": 254.11,
   "closeDate": "2026-12-18"
  },
  "LLY": {
   "price": 1309.8,
   "date": "2026-12-21",
   "changePct": -0.4,
   "close": 1315,
   "closeDate": "2026-12-18"
  },
  "CI": {
   "price": 258.05,
   "date": "2026-12-21",
   "changePct": 1.3,
   "close": 254.72,
   "closeDate": "2026-12-18"
  },
  "TSLA": {
   "price": 396.715,
   "date": "2026-12-21",
   "changePct": 0.9,
   "close": 393.33,
   "closeDate": "2026-12-18"
  },
  "AAPL": {
   "price": 341.39,
   "date": "2026-12-21",
   "changePct": 1.1,
   "close": 337.76,
   "closeDate": "2026-12-18"
  },
  "MU": {
   "price": 797.889,
   "date": "2026-12-21",
   "changePct": -1.1,
   "close": 806.37,
   "closeDate": "2026-12-18"
  },
  "MDT": {
   "price": 93.09,
   "date": "2026-12-21",
   "changePct": -0.1,
   "close": 93.21,
   "closeDate": "2026-12-18"
  },
  "IREN": {
   "price": 13.885,
   "date": "2026-12-21",
   "changePct": -2.1,
   "close": 14.18,
   "closeDate": "2026-12-18"
  },
  "DVN": {
   "price": 41.685,
   "date": "2026-12-21",
   "changePct": 1.8,
   "close": 40.93,
   "closeDate": "2026-12-18"
  },
  "GS": {
   "price": 820.64,
   "date": "2026-12-21",
   "changePct": -0.3,
   "close": 822.92,
   "closeDate": "2026-12-18"
  },
  "AMP": {
   "price": 473.79,
   "date": "2026-12-21",
   "changePct": 0.8,
   "close": 470.05,
   "closeDate": "2026-12-18"
  },
  "PNC": {
   "price": 199.84,
   "date": "2026-12-21",
   "changePct": 0.4,
   "close": 199.09,
   "closeDate": "2026-12-18"
  },
  "MTB": {
   "price": 188.02,
   "date": "2026-12-21",
   "changePct": -0.4,
   "close": 188.84,
   "closeDate": "2026-12-18"
  },
  "SO": {
   "price": 91.81,
   "date": "2026-12-21",
   "changePct": 0,
   "close": 91.78,
   "closeDate": "2026-12-18"
  },
  "WEC": {
   "price": 114.46,
   "date": "2026-12-21",
   "changePct": -0.1,
   "close": 114.63,
   "closeDate": "2026-12-18"
  },
  "TJX": {
   "price": 137.87,
   "date": "2026-12-21",
   "changePct": -1.5,
   "close": 140.01,
   "closeDate": "2026-12-18"
  },
  "ANET": {
   "price": 228.94,
   "date": "2026-12-21",
   "changePct": 1.2,
   "close": 226.2,
   "closeDate": "2026-12-18"
  },
  "GD": {
   "price": 374.58,
   "date": "2026-12-21",
   "changePct": 1.9,
   "close": 367.42,
   "closeDate": "2026-12-18"
  },
  "LMT": {
   "price": 609.526,
   "date": "2026-12-21",
   "changePct": 1.4,
   "close": 601.16,
   "closeDate": "2026-12-18"
  },
  "CB": {
   "price": 353.16,
   "date": "2026-12-21",
   "changePct": -0.4,
   "close": 354.56,
   "closeDate": "2026-12-18"
  },
  "BRK.B": {
   "price": 576.36,
   "date": "2026-12-21",
   "changePct": 0,
   "close": 576.17,
   "closeDate": "2026-12-18"
  },
  "RSG": {
   "price": 242.165,
   "date": "2026-12-21",
   "changePct": -0.2,
   "close": 242.76,
   "closeDate": "2026-12-18"
  },
  "CTAS": {
   "price": 225.025,
   "date": "2026-12-21",
   "changePct": 0.2,
   "close": 224.49,
   "closeDate": "2026-12-18"
  },
  "ADP": {
   "price": 308.345,
   "date": "2026-12-21",
   "changePct": -0.9,
   "close": 311.02,
   "closeDate": "2026-12-18"
  },
  "FAST": {
   "price": 51.575,
   "date": "2026-12-21",
   "changePct": -1.1,
   "close": 52.16,
   "closeDate": "2026-12-18"
  },
  "VRT": {
   "price": 198.27,
   "date": "2026-12-21",
   "changePct": 3.4,
   "close": 191.81,
   "closeDate": "2026-12-18"
  },
  "CSCO": {
   "price": 130.45,
   "date": "2026-12-21",
   "changePct": -0.4,
   "close": 130.97,
   "closeDate": "2026-12-18"
  },
  "TEL": {
   "price": 221.01,
   "date": "2026-12-21",
   "changePct": 3.1,
   "close": 214.4,
   "closeDate": "2026-12-18"
  },
  "RMD": {
   "price": 243.785,
   "date": "2026-12-21",
   "changePct": 1.2,
   "close": 240.82,
   "closeDate": "2026-12-18"
  },
  "DG": {
   "price": 141.41,
   "date": "2026-12-21",
   "changePct": 0.1,
   "close": 141.21,
   "closeDate": "2026-12-18"
  },
  "ABNB": {
   "price": 186.22,
   "date": "2026-12-21",
   "changePct": 1,
   "close": 184.37,
   "closeDate": "2026-12-18"
  },
  "AMAT": {
   "price": 314.335,
   "date": "2026-12-21",
   "changePct": -4.2,
   "close": 328.26,
   "closeDate": "2026-12-18"
  },
  "WM": {
   "price": 235.635,
   "date": "2026-12-21",
   "changePct": -0.3,
   "close": 236.37,
   "closeDate": "2026-12-18"
  },
  "LYV": {
   "price": 190.7,
   "date": "2026-12-21",
   "changePct": 0.1,
   "close": 190.57,
   "closeDate": "2026-12-18"
  },
  "MEDP": {
   "price": 642.025,
   "date": "2026-12-21",
   "changePct": 2.5,
   "close": 626.19,
   "closeDate": "2026-12-18"
  },
  "T": {
   "price": 23.658,
   "date": "2026-12-21",
   "changePct": 0.2,
   "close": 23.62,
   "closeDate": "2026-12-18"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5290.34,
   "date": "2026-12-21",
   "changePct": 2.7,
   "close": 5290.34,
   "closeDate": "2026-12-21",
   "at": "2026-12-21T16:05:06Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7357.73,
   "date": "2026-12-21",
   "changePct": 0.8,
   "close": 7301.3301,
   "closeDate": "2026-12-18",
   "at": "2026-12-21T16:05:06Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 214.99,
   "date": "2026-12-21",
   "changePct": 0,
   "close": 215.04,
   "closeDate": "2026-12-18",
   "at": "2026-12-21T16:05:06Z"
  }
 }
};
