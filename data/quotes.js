// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-09",
 "quotes": {
  "103590": {
   "price": 61600,
   "date": "2026-12-09",
   "changePct": -3,
   "close": 61600,
   "closeDate": "2026-12-09"
  },
  "105560": {
   "price": 154100,
   "date": "2026-12-09",
   "changePct": -0.4,
   "close": 154100,
   "closeDate": "2026-12-09"
  },
  "139130": {
   "price": 16610,
   "date": "2026-12-09",
   "changePct": 0.4,
   "close": 16610,
   "closeDate": "2026-12-09"
  },
  "175330": {
   "price": 24800,
   "date": "2026-12-09",
   "changePct": 2.9,
   "close": 24800,
   "closeDate": "2026-12-09"
  },
  "192820": {
   "price": 332000,
   "date": "2026-12-09",
   "changePct": 3.9,
   "close": 332000,
   "closeDate": "2026-12-09"
  },
  "207940": {
   "price": 1430000,
   "date": "2026-12-09",
   "changePct": 4.8,
   "close": 1430000,
   "closeDate": "2026-12-09"
  },
  "241560": {
   "price": 48250,
   "date": "2026-12-09",
   "changePct": -0.8,
   "close": 48250,
   "closeDate": "2026-12-09"
  },
  "267250": {
   "price": 160000,
   "date": "2026-12-09",
   "changePct": 3,
   "close": 160000,
   "closeDate": "2026-12-09"
  },
  "267260": {
   "price": 508000,
   "date": "2026-12-09",
   "changePct": -6.6,
   "close": 508000,
   "closeDate": "2026-12-09"
  },
  "267270": {
   "price": 82300,
   "date": "2026-12-09",
   "changePct": -1.8,
   "close": 82300,
   "closeDate": "2026-12-09"
  },
  "298040": {
   "price": 2137000,
   "date": "2026-12-09",
   "changePct": -2.6,
   "close": 2137000,
   "closeDate": "2026-12-09"
  },
  "316140": {
   "price": 33450,
   "date": "2026-12-09",
   "changePct": 0.6,
   "close": 33450,
   "closeDate": "2026-12-09"
  },
  "323410": {
   "price": 22750,
   "date": "2026-12-09",
   "changePct": 0.7,
   "close": 22750,
   "closeDate": "2026-12-09"
  },
  "361610": {
   "price": 11640,
   "date": "2026-12-09",
   "changePct": 0,
   "close": 11640,
   "closeDate": "2026-12-09"
  },
  "402340": {
   "price": 737000,
   "date": "2026-12-09",
   "changePct": -4.3,
   "close": 737000,
   "closeDate": "2026-12-09"
  },
  "005930": {
   "price": 182400,
   "date": "2026-12-09",
   "changePct": -2.5,
   "close": 182400,
   "closeDate": "2026-12-09"
  },
  "055550": {
   "price": 92700,
   "date": "2026-12-09",
   "changePct": 1.6,
   "close": 92700,
   "closeDate": "2026-12-09"
  },
  "000810": {
   "price": 569000,
   "date": "2026-12-09",
   "changePct": -0.9,
   "close": 569000,
   "closeDate": "2026-12-09"
  },
  "012450": {
   "price": 716000,
   "date": "2026-12-09",
   "changePct": 0,
   "close": 716000,
   "closeDate": "2026-12-09"
  },
  "009540": {
   "price": 255000,
   "date": "2026-12-09",
   "changePct": -1.9,
   "close": 255000,
   "closeDate": "2026-12-09"
  },
  "068270": {
   "price": 222000,
   "date": "2026-12-09",
   "changePct": 1.1,
   "close": 222000,
   "closeDate": "2026-12-09"
  },
  "000270": {
   "price": 98000,
   "date": "2026-12-09",
   "changePct": -2.5,
   "close": 98000,
   "closeDate": "2026-12-09"
  },
  "032640": {
   "price": 15970,
   "date": "2026-12-09",
   "changePct": 0.3,
   "close": 15970,
   "closeDate": "2026-12-09"
  },
  "029780": {
   "price": 43650,
   "date": "2026-12-09",
   "changePct": 0.1,
   "close": 43650,
   "closeDate": "2026-12-09"
  },
  "035900": {
   "price": 47300,
   "date": "2026-12-09",
   "changePct": -0.4,
   "close": 47300,
   "closeDate": "2026-12-09"
  },
  "036570": {
   "price": 186800,
   "date": "2026-12-09",
   "changePct": 0,
   "close": 186800,
   "closeDate": "2026-12-09"
  },
  "035720": {
   "price": 31200,
   "date": "2026-12-09",
   "changePct": -0.2,
   "close": 31200,
   "closeDate": "2026-12-09"
  },
  "001040": {
   "price": 138700,
   "date": "2026-12-09",
   "changePct": -3.9,
   "close": 138700,
   "closeDate": "2026-12-09"
  },
  "012750": {
   "price": 108300,
   "date": "2026-12-09",
   "changePct": -1,
   "close": 108300,
   "closeDate": "2026-12-09"
  },
  "000660": {
   "price": 1229000,
   "date": "2026-12-09",
   "changePct": -3.2,
   "close": 1229000,
   "closeDate": "2026-12-09"
  },
  "086790": {
   "price": 126700,
   "date": "2026-12-09",
   "changePct": 0.1,
   "close": 126700,
   "closeDate": "2026-12-09"
  },
  "001120": {
   "price": 36000,
   "date": "2026-12-09",
   "changePct": -0.1,
   "close": 36000,
   "closeDate": "2026-12-09"
  },
  "005830": {
   "price": 175600,
   "date": "2026-12-09",
   "changePct": -0.5,
   "close": 175600,
   "closeDate": "2026-12-09"
  },
  "066570": {
   "price": 149000,
   "date": "2026-12-09",
   "changePct": -2,
   "close": 149000,
   "closeDate": "2026-12-09"
  },
  "086280": {
   "price": 222000,
   "date": "2026-12-09",
   "changePct": 3.7,
   "close": 222000,
   "closeDate": "2026-12-09"
  },
  "018260": {
   "price": 278000,
   "date": "2026-12-09",
   "changePct": 0.9,
   "close": 278000,
   "closeDate": "2026-12-09"
  },
  "005850": {
   "price": 45300,
   "date": "2026-12-09",
   "changePct": 1.7,
   "close": 45300,
   "closeDate": "2026-12-09"
  },
  "005490": {
   "price": 287000,
   "date": "2026-12-09",
   "changePct": -0.9,
   "close": 287000,
   "closeDate": "2026-12-09"
  },
  "035420": {
   "price": 163700,
   "date": "2026-12-09",
   "changePct": 0.5,
   "close": 163700,
   "closeDate": "2026-12-09"
  },
  "010120": {
   "price": 153000,
   "date": "2026-12-09",
   "changePct": -0.3,
   "close": 153000,
   "closeDate": "2026-12-09"
  },
  "030200": {
   "price": 46150,
   "date": "2026-12-09",
   "changePct": 1.8,
   "close": 46150,
   "closeDate": "2026-12-09"
  },
  "012330": {
   "price": 376500,
   "date": "2026-12-09",
   "changePct": 9.1,
   "close": 376500,
   "closeDate": "2026-12-09"
  },
  "047050": {
   "price": 55900,
   "date": "2026-12-09",
   "changePct": 0.2,
   "close": 55900,
   "closeDate": "2026-12-09"
  },
  "042700": {
   "price": 171500,
   "date": "2026-12-09",
   "changePct": 0.3,
   "close": 171500,
   "closeDate": "2026-12-09"
  },
  "064400": {
   "price": 92100,
   "date": "2026-12-09",
   "changePct": 2.4,
   "close": 92100,
   "closeDate": "2026-12-09"
  },
  "095340": {
   "price": 115400,
   "date": "2026-12-09",
   "changePct": -3,
   "close": 115400,
   "closeDate": "2026-12-09"
  },
  "009450": {
   "price": 66300,
   "date": "2026-12-09",
   "changePct": 1.2,
   "close": 66300,
   "closeDate": "2026-12-09"
  },
  "096770": {
   "price": 99600,
   "date": "2026-12-09",
   "changePct": 0.5,
   "close": 99600,
   "closeDate": "2026-12-09"
  },
  "090430": {
   "price": 144000,
   "date": "2026-12-09",
   "changePct": 2,
   "close": 144000,
   "closeDate": "2026-12-09"
  },
  "MSFT": {
   "price": 457.89,
   "date": "2026-12-09",
   "changePct": -4,
   "close": 476.88,
   "closeDate": "2026-12-08"
  },
  "V": {
   "price": 439.72,
   "date": "2026-12-09",
   "changePct": 0.5,
   "close": 437.47,
   "closeDate": "2026-12-08"
  },
  "MA": {
   "price": 676.7,
   "date": "2026-12-09",
   "changePct": -0.1,
   "close": 677.43,
   "closeDate": "2026-12-08"
  },
  "GOOGL": {
   "price": 282.54,
   "date": "2026-12-09",
   "changePct": -0.7,
   "close": 284.55,
   "closeDate": "2026-12-08"
  },
  "META": {
   "price": 651.17,
   "date": "2026-12-09",
   "changePct": -1.4,
   "close": 660.62,
   "closeDate": "2026-12-08"
  },
  "AVGO": {
   "price": 316.37,
   "date": "2026-12-09",
   "changePct": 1.4,
   "close": 312.04,
   "closeDate": "2026-12-08"
  },
  "TSM": {
   "price": 341.43,
   "date": "2026-12-09",
   "changePct": 1.1,
   "close": 337.64,
   "closeDate": "2026-12-08"
  },
  "GM": {
   "price": 83.08,
   "date": "2026-12-09",
   "changePct": -0.8,
   "close": 83.71,
   "closeDate": "2026-12-08"
  },
  "VZ": {
   "price": 48.4,
   "date": "2026-12-09",
   "changePct": -1.3,
   "close": 49.03,
   "closeDate": "2026-12-08"
  },
  "C": {
   "price": 112.55,
   "date": "2026-12-09",
   "changePct": -0.7,
   "close": 113.36,
   "closeDate": "2026-12-08"
  },
  "DUK": {
   "price": 129.78,
   "date": "2026-12-09",
   "changePct": -0.7,
   "close": 130.67,
   "closeDate": "2026-12-08"
  },
  "KO": {
   "price": 96.08,
   "date": "2026-12-09",
   "changePct": -1,
   "close": 97.05,
   "closeDate": "2026-12-08"
  },
  "JNJ": {
   "price": 266.58,
   "date": "2026-12-09",
   "changePct": -0.5,
   "close": 267.84,
   "closeDate": "2026-12-08"
  },
  "LLY": {
   "price": 1407.69,
   "date": "2026-12-09",
   "changePct": -1.2,
   "close": 1424.1,
   "closeDate": "2026-12-08"
  },
  "CI": {
   "price": 268.19,
   "date": "2026-12-09",
   "changePct": 0.2,
   "close": 267.6,
   "closeDate": "2026-12-08"
  },
  "TSLA": {
   "price": 349.02,
   "date": "2026-12-09",
   "changePct": -4.3,
   "close": 364.7,
   "closeDate": "2026-12-08"
  },
  "AAPL": {
   "price": 352.27,
   "date": "2026-12-09",
   "changePct": -0.5,
   "close": 354.05,
   "closeDate": "2026-12-08"
  },
  "MU": {
   "price": 739.08,
   "date": "2026-12-09",
   "changePct": 11.1,
   "close": 665.15,
   "closeDate": "2026-12-08"
  },
  "MDT": {
   "price": 93,
   "date": "2026-12-09",
   "changePct": -0.7,
   "close": 93.7,
   "closeDate": "2026-12-08"
  },
  "IREN": {
   "price": 14.29,
   "date": "2026-12-09",
   "changePct": 7,
   "close": 13.35,
   "closeDate": "2026-12-08"
  },
  "DVN": {
   "price": 43.45,
   "date": "2026-12-09",
   "changePct": 0.2,
   "close": 43.38,
   "closeDate": "2026-12-08"
  },
  "GS": {
   "price": 816.21,
   "date": "2026-12-09",
   "changePct": 1.2,
   "close": 806.23,
   "closeDate": "2026-12-08"
  },
  "AMP": {
   "price": 490.1,
   "date": "2026-12-09",
   "changePct": -1,
   "close": 494.81,
   "closeDate": "2026-12-08"
  },
  "PNC": {
   "price": 207.95,
   "date": "2026-12-09",
   "changePct": -0.8,
   "close": 209.59,
   "closeDate": "2026-12-08"
  },
  "MTB": {
   "price": 200.53,
   "date": "2026-12-09",
   "changePct": -1.5,
   "close": 203.49,
   "closeDate": "2026-12-08"
  },
  "SO": {
   "price": 94.54,
   "date": "2026-12-09",
   "changePct": -0.8,
   "close": 95.31,
   "closeDate": "2026-12-08"
  },
  "WEC": {
   "price": 118.09,
   "date": "2026-12-09",
   "changePct": -0.5,
   "close": 118.64,
   "closeDate": "2026-12-08"
  },
  "TJX": {
   "price": 137.61,
   "date": "2026-12-09",
   "changePct": 0.5,
   "close": 136.87,
   "closeDate": "2026-12-08"
  },
  "ANET": {
   "price": 195,
   "date": "2026-12-09",
   "changePct": 0.7,
   "close": 193.62,
   "closeDate": "2026-12-08"
  },
  "GD": {
   "price": 379.42,
   "date": "2026-12-09",
   "changePct": 0.7,
   "close": 376.93,
   "closeDate": "2026-12-08"
  },
  "LMT": {
   "price": 621.81,
   "date": "2026-12-09",
   "changePct": -0.2,
   "close": 623.01,
   "closeDate": "2026-12-08"
  },
  "CB": {
   "price": 372.12,
   "date": "2026-12-09",
   "changePct": -1.8,
   "close": 378.93,
   "closeDate": "2026-12-08"
  },
  "GILD": {
   "price": 171.57,
   "date": "2026-12-09",
   "changePct": -0.1,
   "close": 171.72,
   "closeDate": "2026-12-08"
  },
  "BRK.B": {
   "price": 571.49,
   "date": "2026-12-09",
   "changePct": -1,
   "close": 577.37,
   "closeDate": "2026-12-08"
  },
  "TMO": {
   "price": 696.4,
   "date": "2026-12-09",
   "changePct": -2.5,
   "close": 714.15,
   "closeDate": "2026-12-08"
  },
  "ECL": {
   "price": 309.81,
   "date": "2026-12-09",
   "changePct": 0.1,
   "close": 309.57,
   "closeDate": "2026-12-08"
  },
  "RSG": {
   "price": 249.45,
   "date": "2026-12-09",
   "changePct": -0.2,
   "close": 249.96,
   "closeDate": "2026-12-08"
  },
  "CTAS": {
   "price": 224.02,
   "date": "2026-12-09",
   "changePct": 1,
   "close": 221.75,
   "closeDate": "2026-12-08"
  },
  "ORLY": {
   "price": 91.14,
   "date": "2026-12-09",
   "changePct": 1.2,
   "close": 90.07,
   "closeDate": "2026-12-08"
  },
  "ADP": {
   "price": 321.89,
   "date": "2026-12-09",
   "changePct": 0.1,
   "close": 321.71,
   "closeDate": "2026-12-08"
  },
  "FAST": {
   "price": 53.44,
   "date": "2026-12-09",
   "changePct": 1,
   "close": 52.89,
   "closeDate": "2026-12-08"
  },
  "VRT": {
   "price": 185.03,
   "date": "2026-12-09",
   "changePct": 3.5,
   "close": 178.85,
   "closeDate": "2026-12-08"
  },
  "CSCO": {
   "price": 120.57,
   "date": "2026-12-09",
   "changePct": 3,
   "close": 117.01,
   "closeDate": "2026-12-08"
  },
  "TEL": {
   "price": 210.02,
   "date": "2026-12-09",
   "changePct": -0.4,
   "close": 210.82,
   "closeDate": "2026-12-08"
  },
  "RMD": {
   "price": 238.17,
   "date": "2026-12-09",
   "changePct": -0.5,
   "close": 239.31,
   "closeDate": "2026-12-08"
  },
  "DG": {
   "price": 134.67,
   "date": "2026-12-09",
   "changePct": -1.5,
   "close": 136.71,
   "closeDate": "2026-12-08"
  },
  "ABNB": {
   "price": 189.58,
   "date": "2026-12-09",
   "changePct": 2.1,
   "close": 185.76,
   "closeDate": "2026-12-08"
  },
  "AMAT": {
   "price": 325.98,
   "date": "2026-12-09",
   "changePct": 3,
   "close": 316.38,
   "closeDate": "2026-12-08"
  },
  "PPL": {
   "price": 34.74,
   "date": "2026-12-09",
   "changePct": -1.4,
   "close": 35.24,
   "closeDate": "2026-12-08"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5260.88,
   "date": "2026-12-09",
   "changePct": -1.3,
   "close": 5260.88,
   "closeDate": "2026-12-09",
   "at": "2026-12-09T21:37:02Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7258.07,
   "date": "2026-12-09",
   "changePct": 0,
   "close": 7257.0801,
   "closeDate": "2026-12-08",
   "at": "2026-12-09T21:37:02Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 218.26,
   "date": "2026-12-09",
   "changePct": 0.2,
   "close": 217.78,
   "closeDate": "2026-12-08",
   "at": "2026-12-09T21:37:02Z"
  }
 }
};
