// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-04",
 "quotes": {
  "103590": {
   "price": 63500,
   "date": "2026-12-04",
   "changePct": -8.1,
   "close": 63500,
   "closeDate": "2026-12-04"
  },
  "105560": {
   "price": 149300,
   "date": "2026-12-04",
   "changePct": -0.8,
   "close": 149300,
   "closeDate": "2026-12-04"
  },
  "138040": {
   "price": 132700,
   "date": "2026-12-04",
   "changePct": -1.6,
   "close": 132700,
   "closeDate": "2026-12-04"
  },
  "139130": {
   "price": 16160,
   "date": "2026-12-04",
   "changePct": -1.6,
   "close": 16160,
   "closeDate": "2026-12-04"
  },
  "175330": {
   "price": 23800,
   "date": "2026-12-04",
   "changePct": -2.3,
   "close": 23800,
   "closeDate": "2026-12-04"
  },
  "192820": {
   "price": 330500,
   "date": "2026-12-04",
   "changePct": -1.2,
   "close": 330500,
   "closeDate": "2026-12-04"
  },
  "207940": {
   "price": 1314000,
   "date": "2026-12-04",
   "changePct": 0.5,
   "close": 1314000,
   "closeDate": "2026-12-04"
  },
  "241560": {
   "price": 47550,
   "date": "2026-12-04",
   "changePct": -3.6,
   "close": 47550,
   "closeDate": "2026-12-04"
  },
  "267250": {
   "price": 128300,
   "date": "2026-12-04",
   "changePct": -4.3,
   "close": 128300,
   "closeDate": "2026-12-04"
  },
  "267260": {
   "price": 528000,
   "date": "2026-12-04",
   "changePct": -10.8,
   "close": 528000,
   "closeDate": "2026-12-04"
  },
  "267270": {
   "price": 82000,
   "date": "2026-12-04",
   "changePct": -7.2,
   "close": 82000,
   "closeDate": "2026-12-04"
  },
  "298040": {
   "price": 2167000,
   "date": "2026-12-04",
   "changePct": -9.9,
   "close": 2167000,
   "closeDate": "2026-12-04"
  },
  "316140": {
   "price": 31500,
   "date": "2026-12-04",
   "changePct": -1.1,
   "close": 31500,
   "closeDate": "2026-12-04"
  },
  "323410": {
   "price": 22650,
   "date": "2026-12-04",
   "changePct": -1.1,
   "close": 22650,
   "closeDate": "2026-12-04"
  },
  "361610": {
   "price": 11130,
   "date": "2026-12-04",
   "changePct": -4.5,
   "close": 11130,
   "closeDate": "2026-12-04"
  },
  "402340": {
   "price": 793000,
   "date": "2026-12-04",
   "changePct": -6.8,
   "close": 793000,
   "closeDate": "2026-12-04"
  },
  "005930": {
   "price": 188800,
   "date": "2026-12-04",
   "changePct": -6.1,
   "close": 188800,
   "closeDate": "2026-12-04"
  },
  "055550": {
   "price": 87200,
   "date": "2026-12-04",
   "changePct": -0.8,
   "close": 87200,
   "closeDate": "2026-12-04"
  },
  "000810": {
   "price": 560000,
   "date": "2026-12-04",
   "changePct": -1.1,
   "close": 560000,
   "closeDate": "2026-12-04"
  },
  "012450": {
   "price": 721000,
   "date": "2026-12-04",
   "changePct": -4,
   "close": 721000,
   "closeDate": "2026-12-04"
  },
  "009540": {
   "price": 242500,
   "date": "2026-12-04",
   "changePct": -4,
   "close": 242500,
   "closeDate": "2026-12-04"
  },
  "068270": {
   "price": 218000,
   "date": "2026-12-04",
   "changePct": -0.5,
   "close": 218000,
   "closeDate": "2026-12-04"
  },
  "000270": {
   "price": 97900,
   "date": "2026-12-04",
   "changePct": -1.1,
   "close": 97900,
   "closeDate": "2026-12-04"
  },
  "032640": {
   "price": 14740,
   "date": "2026-12-04",
   "changePct": 0.8,
   "close": 14740,
   "closeDate": "2026-12-04"
  },
  "029780": {
   "price": 42200,
   "date": "2026-12-04",
   "changePct": -1.6,
   "close": 42200,
   "closeDate": "2026-12-04"
  },
  "035900": {
   "price": 47700,
   "date": "2026-12-04",
   "changePct": -3.4,
   "close": 47700,
   "closeDate": "2026-12-04"
  },
  "036570": {
   "price": 182200,
   "date": "2026-12-04",
   "changePct": -3.4,
   "close": 182200,
   "closeDate": "2026-12-04"
  },
  "035720": {
   "price": 30450,
   "date": "2026-12-04",
   "changePct": -4.1,
   "close": 30450,
   "closeDate": "2026-12-04"
  },
  "001040": {
   "price": 127900,
   "date": "2026-12-04",
   "changePct": -2.7,
   "close": 127900,
   "closeDate": "2026-12-04"
  },
  "012750": {
   "price": 106000,
   "date": "2026-12-04",
   "changePct": 0.3,
   "close": 106000,
   "closeDate": "2026-12-04"
  },
  "000660": {
   "price": 1253000,
   "date": "2026-12-04",
   "changePct": -6.3,
   "close": 1253000,
   "closeDate": "2026-12-04"
  },
  "086790": {
   "price": 124000,
   "date": "2026-12-04",
   "changePct": 1.7,
   "close": 124000,
   "closeDate": "2026-12-04"
  },
  "001120": {
   "price": 33700,
   "date": "2026-12-04",
   "changePct": -2.5,
   "close": 33700,
   "closeDate": "2026-12-04"
  },
  "005830": {
   "price": 164500,
   "date": "2026-12-04",
   "changePct": 1.4,
   "close": 164500,
   "closeDate": "2026-12-04"
  },
  "066570": {
   "price": 152500,
   "date": "2026-12-04",
   "changePct": -7,
   "close": 152500,
   "closeDate": "2026-12-04"
  },
  "086280": {
   "price": 204500,
   "date": "2026-12-04",
   "changePct": -3.3,
   "close": 204500,
   "closeDate": "2026-12-04"
  },
  "018260": {
   "price": 238000,
   "date": "2026-12-04",
   "changePct": 2.4,
   "close": 238000,
   "closeDate": "2026-12-04"
  },
  "005850": {
   "price": 40900,
   "date": "2026-12-04",
   "changePct": 0.2,
   "close": 40900,
   "closeDate": "2026-12-04"
  },
  "005490": {
   "price": 260500,
   "date": "2026-12-04",
   "changePct": -3.2,
   "close": 260500,
   "closeDate": "2026-12-04"
  },
  "035420": {
   "price": 162200,
   "date": "2026-12-04",
   "changePct": -4.4,
   "close": 162200,
   "closeDate": "2026-12-04"
  },
  "010120": {
   "price": 155700,
   "date": "2026-12-04",
   "changePct": -9.5,
   "close": 155700,
   "closeDate": "2026-12-04"
  },
  "030200": {
   "price": 44350,
   "date": "2026-12-04",
   "changePct": 0.8,
   "close": 44350,
   "closeDate": "2026-12-04"
  },
  "012330": {
   "price": 343500,
   "date": "2026-12-04",
   "changePct": -3.4,
   "close": 343500,
   "closeDate": "2026-12-04"
  },
  "047050": {
   "price": 51100,
   "date": "2026-12-04",
   "changePct": 0.6,
   "close": 51100,
   "closeDate": "2026-12-04"
  },
  "042700": {
   "price": 169100,
   "date": "2026-12-04",
   "changePct": -7.7,
   "close": 169100,
   "closeDate": "2026-12-04"
  },
  "064400": {
   "price": 85000,
   "date": "2026-12-04",
   "changePct": -6.4,
   "close": 85000,
   "closeDate": "2026-12-04"
  },
  "095340": {
   "price": 121900,
   "date": "2026-12-04",
   "changePct": -13.1,
   "close": 121900,
   "closeDate": "2026-12-04"
  },
  "000100": {
   "price": 77200,
   "date": "2026-12-04",
   "changePct": -2.3,
   "close": 77200,
   "closeDate": "2026-12-04"
  },
  "009450": {
   "price": 63900,
   "date": "2026-12-04",
   "changePct": -2.3,
   "close": 63900,
   "closeDate": "2026-12-04"
  },
  "MSFT": {
   "price": 467.11,
   "date": "2026-12-03",
   "changePct": -2,
   "close": 467.11,
   "closeDate": "2026-12-03"
  },
  "V": {
   "price": 430.33,
   "date": "2026-12-03",
   "changePct": -0.6,
   "close": 430.33,
   "closeDate": "2026-12-03"
  },
  "MA": {
   "price": 666.83,
   "date": "2026-12-03",
   "changePct": -0.8,
   "close": 666.83,
   "closeDate": "2026-12-03"
  },
  "GOOGL": {
   "price": 291.71,
   "date": "2026-12-03",
   "changePct": 0,
   "close": 291.71,
   "closeDate": "2026-12-03"
  },
  "NVDA": {
   "price": 150.57,
   "date": "2026-12-03",
   "changePct": -0.8,
   "close": 150.57,
   "closeDate": "2026-12-03"
  },
  "META": {
   "price": 627.51,
   "date": "2026-12-03",
   "changePct": -2.9,
   "close": 627.51,
   "closeDate": "2026-12-03"
  },
  "AVGO": {
   "price": 344.08,
   "date": "2026-12-03",
   "changePct": 1.1,
   "close": 344.08,
   "closeDate": "2026-12-03"
  },
  "TSM": {
   "price": 376.05,
   "date": "2026-12-03",
   "changePct": 1.5,
   "close": 376.05,
   "closeDate": "2026-12-03"
  },
  "GM": {
   "price": 81.58,
   "date": "2026-12-03",
   "changePct": -0.3,
   "close": 81.58,
   "closeDate": "2026-12-03"
  },
  "VZ": {
   "price": 47.43,
   "date": "2026-12-03",
   "changePct": -0.8,
   "close": 47.43,
   "closeDate": "2026-12-03"
  },
  "C": {
   "price": 117.62,
   "date": "2026-12-03",
   "changePct": -1.3,
   "close": 117.62,
   "closeDate": "2026-12-03"
  },
  "DUK": {
   "price": 131.35,
   "date": "2026-12-03",
   "changePct": 0,
   "close": 131.35,
   "closeDate": "2026-12-03"
  },
  "KO": {
   "price": 94.85,
   "date": "2026-12-03",
   "changePct": 0.3,
   "close": 94.85,
   "closeDate": "2026-12-03"
  },
  "JNJ": {
   "price": 264.38,
   "date": "2026-12-03",
   "changePct": -1.2,
   "close": 264.38,
   "closeDate": "2026-12-03"
  },
  "LLY": {
   "price": 1390.95,
   "date": "2026-12-03",
   "changePct": -1.4,
   "close": 1390.95,
   "closeDate": "2026-12-03"
  },
  "CI": {
   "price": 269.22,
   "date": "2026-12-03",
   "changePct": -0.1,
   "close": 269.22,
   "closeDate": "2026-12-03"
  },
  "TSLA": {
   "price": 424.76,
   "date": "2026-12-03",
   "changePct": 0,
   "close": 424.76,
   "closeDate": "2026-12-03"
  },
  "AAPL": {
   "price": 346.85,
   "date": "2026-12-03",
   "changePct": -1.2,
   "close": 346.85,
   "closeDate": "2026-12-03"
  },
  "MU": {
   "price": 761.1,
   "date": "2026-12-03",
   "changePct": 5.8,
   "close": 761.1,
   "closeDate": "2026-12-03"
  },
  "MDT": {
   "price": 92.97,
   "date": "2026-12-03",
   "changePct": -1.7,
   "close": 92.97,
   "closeDate": "2026-12-03"
  },
  "IREN": {
   "price": 16.3,
   "date": "2026-12-03",
   "changePct": 0.2,
   "close": 16.3,
   "closeDate": "2026-12-03"
  },
  "DVN": {
   "price": 43.42,
   "date": "2026-12-03",
   "changePct": -3,
   "close": 43.42,
   "closeDate": "2026-12-03"
  },
  "GS": {
   "price": 842.57,
   "date": "2026-12-03",
   "changePct": -0.5,
   "close": 842.57,
   "closeDate": "2026-12-03"
  },
  "AMP": {
   "price": 499.05,
   "date": "2026-12-03",
   "changePct": -0.3,
   "close": 499.05,
   "closeDate": "2026-12-03"
  },
  "PNC": {
   "price": 214.38,
   "date": "2026-12-03",
   "changePct": -2.4,
   "close": 214.38,
   "closeDate": "2026-12-03"
  },
  "MTB": {
   "price": 208.37,
   "date": "2026-12-03",
   "changePct": -1.6,
   "close": 208.37,
   "closeDate": "2026-12-03"
  },
  "SO": {
   "price": 96.15,
   "date": "2026-12-03",
   "changePct": 0.3,
   "close": 96.15,
   "closeDate": "2026-12-03"
  },
  "WEC": {
   "price": 119.33,
   "date": "2026-12-03",
   "changePct": 0.5,
   "close": 119.33,
   "closeDate": "2026-12-03"
  },
  "TJX": {
   "price": 137.53,
   "date": "2026-12-03",
   "changePct": 0.7,
   "close": 137.53,
   "closeDate": "2026-12-03"
  },
  "ANET": {
   "price": 201.15,
   "date": "2026-12-03",
   "changePct": 1.1,
   "close": 201.15,
   "closeDate": "2026-12-03"
  },
  "GD": {
   "price": 374.17,
   "date": "2026-12-03",
   "changePct": 0.7,
   "close": 374.17,
   "closeDate": "2026-12-03"
  },
  "LMT": {
   "price": 618.28,
   "date": "2026-12-03",
   "changePct": 1.9,
   "close": 618.28,
   "closeDate": "2026-12-03"
  },
  "CB": {
   "price": 373.87,
   "date": "2026-12-03",
   "changePct": -0.8,
   "close": 373.87,
   "closeDate": "2026-12-03"
  },
  "GILD": {
   "price": 171.8,
   "date": "2026-12-03",
   "changePct": -1.4,
   "close": 171.8,
   "closeDate": "2026-12-03"
  },
  "BRK.B": {
   "price": 574.46,
   "date": "2026-12-03",
   "changePct": -0.3,
   "close": 574.46,
   "closeDate": "2026-12-03"
  },
  "TMO": {
   "price": 694.51,
   "date": "2026-12-03",
   "changePct": -1.1,
   "close": 694.51,
   "closeDate": "2026-12-03"
  },
  "ECL": {
   "price": 312.3,
   "date": "2026-12-03",
   "changePct": 0.6,
   "close": 312.3,
   "closeDate": "2026-12-03"
  },
  "RSG": {
   "price": 247.2,
   "date": "2026-12-03",
   "changePct": -0.6,
   "close": 247.2,
   "closeDate": "2026-12-03"
  },
  "CTAS": {
   "price": 218.39,
   "date": "2026-12-03",
   "changePct": -2.4,
   "close": 218.39,
   "closeDate": "2026-12-03"
  },
  "ORLY": {
   "price": 90.85,
   "date": "2026-12-03",
   "changePct": -2.4,
   "close": 90.85,
   "closeDate": "2026-12-03"
  },
  "ADP": {
   "price": 315.21,
   "date": "2026-12-03",
   "changePct": -0.6,
   "close": 315.21,
   "closeDate": "2026-12-03"
  },
  "FAST": {
   "price": 53.61,
   "date": "2026-12-03",
   "changePct": 0.7,
   "close": 53.61,
   "closeDate": "2026-12-03"
  },
  "VRT": {
   "price": 205.54,
   "date": "2026-12-03",
   "changePct": 1.3,
   "close": 205.54,
   "closeDate": "2026-12-03"
  },
  "CSCO": {
   "price": 109.06,
   "date": "2026-12-03",
   "changePct": 7.5,
   "close": 109.06,
   "closeDate": "2026-12-03"
  },
  "TEL": {
   "price": 216.41,
   "date": "2026-12-03",
   "changePct": 1.6,
   "close": 216.41,
   "closeDate": "2026-12-03"
  },
  "RMD": {
   "price": 235,
   "date": "2026-12-03",
   "changePct": -0.6,
   "close": 235,
   "closeDate": "2026-12-03"
  },
  "DG": {
   "price": 134.02,
   "date": "2026-12-03",
   "changePct": 0.5,
   "close": 134.02,
   "closeDate": "2026-12-03"
  },
  "DXCM": {
   "price": 71.54,
   "date": "2026-12-03",
   "changePct": -15.9,
   "close": 71.54,
   "closeDate": "2026-12-03"
  },
  "ABNB": {
   "price": 182.18,
   "date": "2026-12-03",
   "changePct": -1.2,
   "close": 182.18,
   "closeDate": "2026-12-03"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5241.55,
   "date": "2026-12-04",
   "changePct": -5,
   "close": 5241.55,
   "closeDate": "2026-12-04",
   "at": "2026-12-04T09:08:47Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7405.98,
   "date": "2026-12-03",
   "changePct": 0.1,
   "close": 7405.98,
   "closeDate": "2026-12-03",
   "at": "2026-12-04T09:08:47Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 219.94,
   "date": "2026-12-03",
   "changePct": 0.1,
   "close": 219.94,
   "closeDate": "2026-12-03",
   "at": "2026-12-04T09:08:47Z"
  }
 }
};
