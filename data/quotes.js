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
   "price": 62800,
   "date": "2026-12-22",
   "changePct": -0.8,
   "close": 63300,
   "closeDate": "2026-12-21"
  },
  "105560": {
   "price": 141400,
   "date": "2026-12-22",
   "changePct": 0.9,
   "close": 140200,
   "closeDate": "2026-12-21"
  },
  "139130": {
   "price": 15560,
   "date": "2026-12-22",
   "changePct": 1.2,
   "close": 15380,
   "closeDate": "2026-12-21"
  },
  "175330": {
   "price": 23500,
   "date": "2026-12-22",
   "changePct": -1.1,
   "close": 23750,
   "closeDate": "2026-12-21"
  },
  "192820": {
   "price": 349500,
   "date": "2026-12-22",
   "changePct": 1.5,
   "close": 344500,
   "closeDate": "2026-12-21"
  },
  "207940": {
   "price": 1403000,
   "date": "2026-12-22",
   "changePct": 2.8,
   "close": 1365000,
   "closeDate": "2026-12-21"
  },
  "232140": {
   "price": 16510,
   "date": "2026-12-22",
   "changePct": -1.6,
   "close": 16780,
   "closeDate": "2026-12-21"
  },
  "241560": {
   "price": 47750,
   "date": "2026-12-22",
   "changePct": 1,
   "close": 47300,
   "closeDate": "2026-12-21"
  },
  "267250": {
   "price": 147600,
   "date": "2026-12-22",
   "changePct": -0.1,
   "close": 147800,
   "closeDate": "2026-12-21"
  },
  "267260": {
   "price": 556000,
   "date": "2026-12-22",
   "changePct": -2.6,
   "close": 571000,
   "closeDate": "2026-12-21"
  },
  "267270": {
   "price": 88600,
   "date": "2026-12-22",
   "changePct": 0.9,
   "close": 87800,
   "closeDate": "2026-12-21"
  },
  "271560": {
   "price": 115900,
   "date": "2026-12-22",
   "changePct": 1,
   "close": 114700,
   "closeDate": "2026-12-21"
  },
  "298040": {
   "price": 2193000,
   "date": "2026-12-22",
   "changePct": -1.4,
   "close": 2224000,
   "closeDate": "2026-12-21"
  },
  "316140": {
   "price": 29350,
   "date": "2026-12-22",
   "changePct": 0,
   "close": 29350,
   "closeDate": "2026-12-21"
  },
  "323410": {
   "price": 21500,
   "date": "2026-12-22",
   "changePct": 0.2,
   "close": 21450,
   "closeDate": "2026-12-21"
  },
  "356860": {
   "price": 46750,
   "date": "2026-12-22",
   "changePct": -2.3,
   "close": 47850,
   "closeDate": "2026-12-21"
  },
  "361610": {
   "price": 10870,
   "date": "2026-12-22",
   "changePct": -0.6,
   "close": 10940,
   "closeDate": "2026-12-21"
  },
  "402340": {
   "price": 712000,
   "date": "2026-12-22",
   "changePct": -3,
   "close": 734000,
   "closeDate": "2026-12-21"
  },
  "005930": {
   "price": 180800,
   "date": "2026-12-22",
   "changePct": -2.6,
   "close": 185600,
   "closeDate": "2026-12-21"
  },
  "055550": {
   "price": 83900,
   "date": "2026-12-22",
   "changePct": 0.4,
   "close": 83600,
   "closeDate": "2026-12-21"
  },
  "000810": {
   "price": 585000,
   "date": "2026-12-22",
   "changePct": -0.3,
   "close": 587000,
   "closeDate": "2026-12-21"
  },
  "012450": {
   "price": 736000,
   "date": "2026-12-22",
   "changePct": 5.3,
   "close": 699000,
   "closeDate": "2026-12-21"
  },
  "009540": {
   "price": 272000,
   "date": "2026-12-22",
   "changePct": 4,
   "close": 261500,
   "closeDate": "2026-12-21"
  },
  "068270": {
   "price": 212000,
   "date": "2026-12-22",
   "changePct": 2.2,
   "close": 207500,
   "closeDate": "2026-12-21"
  },
  "000270": {
   "price": 107700,
   "date": "2026-12-22",
   "changePct": 4.4,
   "close": 103200,
   "closeDate": "2026-12-21"
  },
  "032640": {
   "price": 14660,
   "date": "2026-12-22",
   "changePct": 0.4,
   "close": 14600,
   "closeDate": "2026-12-21"
  },
  "029780": {
   "price": 43600,
   "date": "2026-12-22",
   "changePct": 0,
   "close": 43600,
   "closeDate": "2026-12-21"
  },
  "035900": {
   "price": 47800,
   "date": "2026-12-22",
   "changePct": 3.6,
   "close": 46150,
   "closeDate": "2026-12-21"
  },
  "036570": {
   "price": 182800,
   "date": "2026-12-22",
   "changePct": 2.4,
   "close": 178500,
   "closeDate": "2026-12-21"
  },
  "035720": {
   "price": 31050,
   "date": "2026-12-22",
   "changePct": 2.3,
   "close": 30350,
   "closeDate": "2026-12-21"
  },
  "001040": {
   "price": 119800,
   "date": "2026-12-22",
   "changePct": 0.2,
   "close": 119600,
   "closeDate": "2026-12-21"
  },
  "012750": {
   "price": 99000,
   "date": "2026-12-22",
   "changePct": -0.4,
   "close": 99400,
   "closeDate": "2026-12-21"
  },
  "000660": {
   "price": 1200000,
   "date": "2026-12-22",
   "changePct": -3.8,
   "close": 1247000,
   "closeDate": "2026-12-21"
  },
  "086790": {
   "price": 110900,
   "date": "2026-12-22",
   "changePct": 0.1,
   "close": 110800,
   "closeDate": "2026-12-21"
  },
  "001120": {
   "price": 32300,
   "date": "2026-12-22",
   "changePct": -2.6,
   "close": 33150,
   "closeDate": "2026-12-21"
  },
  "005830": {
   "price": 168400,
   "date": "2026-12-22",
   "changePct": 0.4,
   "close": 167800,
   "closeDate": "2026-12-21"
  },
  "066570": {
   "price": 170000,
   "date": "2026-12-22",
   "changePct": 0.8,
   "close": 168600,
   "closeDate": "2026-12-21"
  },
  "086280": {
   "price": 228500,
   "date": "2026-12-22",
   "changePct": 1.6,
   "close": 225000,
   "closeDate": "2026-12-21"
  },
  "018260": {
   "price": 296500,
   "date": "2026-12-22",
   "changePct": 2.2,
   "close": 290000,
   "closeDate": "2026-12-21"
  },
  "005850": {
   "price": 53200,
   "date": "2026-12-22",
   "changePct": 0.6,
   "close": 52900,
   "closeDate": "2026-12-21"
  },
  "005490": {
   "price": 275000,
   "date": "2026-12-22",
   "changePct": 0.5,
   "close": 273500,
   "closeDate": "2026-12-21"
  },
  "035420": {
   "price": 157600,
   "date": "2026-12-22",
   "changePct": 0.6,
   "close": 156600,
   "closeDate": "2026-12-21"
  },
  "010120": {
   "price": 153800,
   "date": "2026-12-22",
   "changePct": -1.9,
   "close": 156700,
   "closeDate": "2026-12-21"
  },
  "030200": {
   "price": 46700,
   "date": "2026-12-22",
   "changePct": 0.9,
   "close": 46300,
   "closeDate": "2026-12-21"
  },
  "012330": {
   "price": 453500,
   "date": "2026-12-22",
   "changePct": 1.5,
   "close": 447000,
   "closeDate": "2026-12-21"
  },
  "047050": {
   "price": 49500,
   "date": "2026-12-22",
   "changePct": 0.3,
   "close": 49350,
   "closeDate": "2026-12-21"
  },
  "042700": {
   "price": 172200,
   "date": "2026-12-22",
   "changePct": -4.2,
   "close": 179800,
   "closeDate": "2026-12-21"
  },
  "064400": {
   "price": 99600,
   "date": "2026-12-22",
   "changePct": 1.1,
   "close": 98500,
   "closeDate": "2026-12-21"
  },
  "095340": {
   "price": 122100,
   "date": "2026-12-22",
   "changePct": -0.6,
   "close": 122800,
   "closeDate": "2026-12-21"
  },
  "009450": {
   "price": 65400,
   "date": "2026-12-22",
   "changePct": 2,
   "close": 64100,
   "closeDate": "2026-12-21"
  },
  "096770": {
   "price": 92700,
   "date": "2026-12-22",
   "changePct": -0.7,
   "close": 93400,
   "closeDate": "2026-12-21"
  },
  "MSFT": {
   "price": 458.76,
   "date": "2026-12-21",
   "changePct": 1.5,
   "close": 458.76,
   "closeDate": "2026-12-21"
  },
  "V": {
   "price": 432.7,
   "date": "2026-12-21",
   "changePct": 1,
   "close": 432.7,
   "closeDate": "2026-12-21"
  },
  "MA": {
   "price": 658.99,
   "date": "2026-12-21",
   "changePct": 0.6,
   "close": 658.99,
   "closeDate": "2026-12-21"
  },
  "GOOGL": {
   "price": 290.16,
   "date": "2026-12-21",
   "changePct": 2.7,
   "close": 290.16,
   "closeDate": "2026-12-21"
  },
  "META": {
   "price": 722.49,
   "date": "2026-12-21",
   "changePct": 1.4,
   "close": 722.49,
   "closeDate": "2026-12-21"
  },
  "AVGO": {
   "price": 399.79,
   "date": "2026-12-21",
   "changePct": 2.2,
   "close": 399.79,
   "closeDate": "2026-12-21"
  },
  "TSM": {
   "price": 358.04,
   "date": "2026-12-21",
   "changePct": 0.8,
   "close": 358.04,
   "closeDate": "2026-12-21"
  },
  "GM": {
   "price": 91.43,
   "date": "2026-12-21",
   "changePct": 7.4,
   "close": 91.43,
   "closeDate": "2026-12-21"
  },
  "VZ": {
   "price": 50.18,
   "date": "2026-12-21",
   "changePct": 0.1,
   "close": 50.18,
   "closeDate": "2026-12-21"
  },
  "C": {
   "price": 110.65,
   "date": "2026-12-21",
   "changePct": 0.2,
   "close": 110.65,
   "closeDate": "2026-12-21"
  },
  "DUK": {
   "price": 125.64,
   "date": "2026-12-21",
   "changePct": 0.1,
   "close": 125.64,
   "closeDate": "2026-12-21"
  },
  "KO": {
   "price": 92.78,
   "date": "2026-12-21",
   "changePct": -0.6,
   "close": 92.78,
   "closeDate": "2026-12-21"
  },
  "JNJ": {
   "price": 254.43,
   "date": "2026-12-21",
   "changePct": 0.1,
   "close": 254.43,
   "closeDate": "2026-12-21"
  },
  "LLY": {
   "price": 1314.47,
   "date": "2026-12-21",
   "changePct": 0,
   "close": 1314.47,
   "closeDate": "2026-12-21"
  },
  "CI": {
   "price": 260.63,
   "date": "2026-12-21",
   "changePct": 2.3,
   "close": 260.63,
   "closeDate": "2026-12-21"
  },
  "TSLA": {
   "price": 391.54,
   "date": "2026-12-21",
   "changePct": -0.5,
   "close": 391.54,
   "closeDate": "2026-12-21"
  },
  "AAPL": {
   "price": 342.01,
   "date": "2026-12-21",
   "changePct": 1.3,
   "close": 342.01,
   "closeDate": "2026-12-21"
  },
  "MU": {
   "price": 800,
   "date": "2026-12-21",
   "changePct": -0.8,
   "close": 800,
   "closeDate": "2026-12-21"
  },
  "MDT": {
   "price": 92.7,
   "date": "2026-12-21",
   "changePct": -0.5,
   "close": 92.7,
   "closeDate": "2026-12-21"
  },
  "IREN": {
   "price": 13.5,
   "date": "2026-12-21",
   "changePct": -4.8,
   "close": 13.5,
   "closeDate": "2026-12-21"
  },
  "DVN": {
   "price": 42.06,
   "date": "2026-12-21",
   "changePct": 2.8,
   "close": 42.06,
   "closeDate": "2026-12-21"
  },
  "GS": {
   "price": 820.7,
   "date": "2026-12-21",
   "changePct": -0.3,
   "close": 820.7,
   "closeDate": "2026-12-21"
  },
  "AMP": {
   "price": 472.32,
   "date": "2026-12-21",
   "changePct": 0.5,
   "close": 472.32,
   "closeDate": "2026-12-21"
  },
  "PNC": {
   "price": 200.17,
   "date": "2026-12-21",
   "changePct": 0.5,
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
   "price": 92.14,
   "date": "2026-12-21",
   "changePct": 0.4,
   "close": 92.14,
   "closeDate": "2026-12-21"
  },
  "WEC": {
   "price": 114.95,
   "date": "2026-12-21",
   "changePct": 0.3,
   "close": 114.95,
   "closeDate": "2026-12-21"
  },
  "TJX": {
   "price": 136.33,
   "date": "2026-12-21",
   "changePct": -2.6,
   "close": 136.33,
   "closeDate": "2026-12-21"
  },
  "ANET": {
   "price": 230.67,
   "date": "2026-12-21",
   "changePct": 2,
   "close": 230.67,
   "closeDate": "2026-12-21"
  },
  "GD": {
   "price": 374.88,
   "date": "2026-12-21",
   "changePct": 2,
   "close": 374.88,
   "closeDate": "2026-12-21"
  },
  "LMT": {
   "price": 609.81,
   "date": "2026-12-21",
   "changePct": 1.4,
   "close": 609.81,
   "closeDate": "2026-12-21"
  },
  "CB": {
   "price": 355.37,
   "date": "2026-12-21",
   "changePct": 0.2,
   "close": 355.37,
   "closeDate": "2026-12-21"
  },
  "BRK.B": {
   "price": 577.74,
   "date": "2026-12-21",
   "changePct": 0.3,
   "close": 577.74,
   "closeDate": "2026-12-21"
  },
  "RSG": {
   "price": 242.61,
   "date": "2026-12-21",
   "changePct": -0.1,
   "close": 242.61,
   "closeDate": "2026-12-21"
  },
  "CTAS": {
   "price": 223.06,
   "date": "2026-12-21",
   "changePct": -0.6,
   "close": 223.06,
   "closeDate": "2026-12-21"
  },
  "ADP": {
   "price": 307.76,
   "date": "2026-12-21",
   "changePct": -1,
   "close": 307.76,
   "closeDate": "2026-12-21"
  },
  "FAST": {
   "price": 51.45,
   "date": "2026-12-21",
   "changePct": -1.4,
   "close": 51.45,
   "closeDate": "2026-12-21"
  },
  "VRT": {
   "price": 195.08,
   "date": "2026-12-21",
   "changePct": 1.7,
   "close": 195.08,
   "closeDate": "2026-12-21"
  },
  "CSCO": {
   "price": 131.5,
   "date": "2026-12-21",
   "changePct": 0.4,
   "close": 131.5,
   "closeDate": "2026-12-21"
  },
  "TEL": {
   "price": 217.94,
   "date": "2026-12-21",
   "changePct": 1.7,
   "close": 217.94,
   "closeDate": "2026-12-21"
  },
  "RMD": {
   "price": 241.25,
   "date": "2026-12-21",
   "changePct": 0.2,
   "close": 241.25,
   "closeDate": "2026-12-21"
  },
  "DG": {
   "price": 138.99,
   "date": "2026-12-21",
   "changePct": -1.6,
   "close": 138.99,
   "closeDate": "2026-12-21"
  },
  "ABNB": {
   "price": 185.18,
   "date": "2026-12-21",
   "changePct": 0.4,
   "close": 185.18,
   "closeDate": "2026-12-21"
  },
  "AMAT": {
   "price": 317.75,
   "date": "2026-12-21",
   "changePct": -3.2,
   "close": 317.75,
   "closeDate": "2026-12-21"
  },
  "WM": {
   "price": 235.42,
   "date": "2026-12-21",
   "changePct": -0.4,
   "close": 235.42,
   "closeDate": "2026-12-21"
  },
  "LYV": {
   "price": 190.85,
   "date": "2026-12-21",
   "changePct": 0.1,
   "close": 190.85,
   "closeDate": "2026-12-21"
  },
  "MEDP": {
   "price": 641.9,
   "date": "2026-12-21",
   "changePct": 2.5,
   "close": 641.9,
   "closeDate": "2026-12-21"
  },
  "T": {
   "price": 23.57,
   "date": "2026-12-21",
   "changePct": -0.2,
   "close": 23.57,
   "closeDate": "2026-12-21"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5218.24,
   "date": "2026-12-22",
   "changePct": -1.4,
   "close": 5290.34,
   "closeDate": "2026-12-21",
   "at": "2026-12-22T02:14:12Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7349.16,
   "date": "2026-12-21",
   "changePct": 0.7,
   "close": 7349.16,
   "closeDate": "2026-12-21",
   "at": "2026-12-22T02:14:12Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 214.79,
   "date": "2026-12-21",
   "changePct": -0.1,
   "close": 214.79,
   "closeDate": "2026-12-21",
   "at": "2026-12-22T02:14:12Z"
  }
 }
};
