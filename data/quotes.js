// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-16",
 "quotes": {
  "103590": {
   "price": 63100,
   "date": "2026-12-16",
   "changePct": 4.8,
   "close": 63100,
   "closeDate": "2026-12-16"
  },
  "105560": {
   "price": 135700,
   "date": "2026-12-16",
   "changePct": 1.3,
   "close": 135700,
   "closeDate": "2026-12-16"
  },
  "139130": {
   "price": 14670,
   "date": "2026-12-16",
   "changePct": 0.2,
   "close": 14670,
   "closeDate": "2026-12-16"
  },
  "175330": {
   "price": 22350,
   "date": "2026-12-16",
   "changePct": 2.3,
   "close": 22350,
   "closeDate": "2026-12-16"
  },
  "192820": {
   "price": 348500,
   "date": "2026-12-16",
   "changePct": -1.8,
   "close": 348500,
   "closeDate": "2026-12-16"
  },
  "207940": {
   "price": 1400000,
   "date": "2026-12-16",
   "changePct": -1.8,
   "close": 1400000,
   "closeDate": "2026-12-16"
  },
  "232140": {
   "price": 15840,
   "date": "2026-12-16",
   "changePct": 8.2,
   "close": 15840,
   "closeDate": "2026-12-16"
  },
  "241560": {
   "price": 47200,
   "date": "2026-12-16",
   "changePct": -0.8,
   "close": 47200,
   "closeDate": "2026-12-16"
  },
  "267250": {
   "price": 149400,
   "date": "2026-12-16",
   "changePct": -2.5,
   "close": 149400,
   "closeDate": "2026-12-16"
  },
  "267260": {
   "price": 529000,
   "date": "2026-12-16",
   "changePct": 4.3,
   "close": 529000,
   "closeDate": "2026-12-16"
  },
  "267270": {
   "price": 86000,
   "date": "2026-12-16",
   "changePct": 1.7,
   "close": 86000,
   "closeDate": "2026-12-16"
  },
  "271560": {
   "price": 115400,
   "date": "2026-12-16",
   "changePct": -0.9,
   "close": 115400,
   "closeDate": "2026-12-16"
  },
  "298040": {
   "price": 2127000,
   "date": "2026-12-16",
   "changePct": 2.4,
   "close": 2127000,
   "closeDate": "2026-12-16"
  },
  "316140": {
   "price": 28900,
   "date": "2026-12-16",
   "changePct": 1.6,
   "close": 28900,
   "closeDate": "2026-12-16"
  },
  "323410": {
   "price": 21200,
   "date": "2026-12-16",
   "changePct": 0.2,
   "close": 21200,
   "closeDate": "2026-12-16"
  },
  "361610": {
   "price": 10680,
   "date": "2026-12-16",
   "changePct": -1.6,
   "close": 10680,
   "closeDate": "2026-12-16"
  },
  "402340": {
   "price": 703000,
   "date": "2026-12-16",
   "changePct": 3.7,
   "close": 703000,
   "closeDate": "2026-12-16"
  },
  "005930": {
   "price": 174000,
   "date": "2026-12-16",
   "changePct": 1.3,
   "close": 174000,
   "closeDate": "2026-12-16"
  },
  "055550": {
   "price": 81000,
   "date": "2026-12-16",
   "changePct": 1.1,
   "close": 81000,
   "closeDate": "2026-12-16"
  },
  "000810": {
   "price": 518000,
   "date": "2026-12-16",
   "changePct": 1.4,
   "close": 518000,
   "closeDate": "2026-12-16"
  },
  "012450": {
   "price": 655000,
   "date": "2026-12-16",
   "changePct": -3,
   "close": 655000,
   "closeDate": "2026-12-16"
  },
  "009540": {
   "price": 249000,
   "date": "2026-12-16",
   "changePct": -3.5,
   "close": 249000,
   "closeDate": "2026-12-16"
  },
  "068270": {
   "price": 212500,
   "date": "2026-12-16",
   "changePct": -1.2,
   "close": 212500,
   "closeDate": "2026-12-16"
  },
  "000270": {
   "price": 96100,
   "date": "2026-12-16",
   "changePct": -2.8,
   "close": 96100,
   "closeDate": "2026-12-16"
  },
  "032640": {
   "price": 14690,
   "date": "2026-12-16",
   "changePct": -1.5,
   "close": 14690,
   "closeDate": "2026-12-16"
  },
  "029780": {
   "price": 40950,
   "date": "2026-12-16",
   "changePct": -0.6,
   "close": 40950,
   "closeDate": "2026-12-16"
  },
  "035900": {
   "price": 46400,
   "date": "2026-12-16",
   "changePct": -2.5,
   "close": 46400,
   "closeDate": "2026-12-16"
  },
  "036570": {
   "price": 177600,
   "date": "2026-12-16",
   "changePct": -6.6,
   "close": 177600,
   "closeDate": "2026-12-16"
  },
  "035720": {
   "price": 29500,
   "date": "2026-12-16",
   "changePct": -5.8,
   "close": 29500,
   "closeDate": "2026-12-16"
  },
  "001040": {
   "price": 122700,
   "date": "2026-12-16",
   "changePct": -2.4,
   "close": 122700,
   "closeDate": "2026-12-16"
  },
  "012750": {
   "price": 101800,
   "date": "2026-12-16",
   "changePct": -2.1,
   "close": 101800,
   "closeDate": "2026-12-16"
  },
  "000660": {
   "price": 1176000,
   "date": "2026-12-16",
   "changePct": 1.8,
   "close": 1176000,
   "closeDate": "2026-12-16"
  },
  "086790": {
   "price": 106300,
   "date": "2026-12-16",
   "changePct": 0.7,
   "close": 106300,
   "closeDate": "2026-12-16"
  },
  "001120": {
   "price": 32650,
   "date": "2026-12-16",
   "changePct": -2.8,
   "close": 32650,
   "closeDate": "2026-12-16"
  },
  "005830": {
   "price": 157500,
   "date": "2026-12-16",
   "changePct": 3.8,
   "close": 157500,
   "closeDate": "2026-12-16"
  },
  "066570": {
   "price": 149800,
   "date": "2026-12-16",
   "changePct": -1.1,
   "close": 149800,
   "closeDate": "2026-12-16"
  },
  "086280": {
   "price": 213500,
   "date": "2026-12-16",
   "changePct": -1.2,
   "close": 213500,
   "closeDate": "2026-12-16"
  },
  "018260": {
   "price": 272500,
   "date": "2026-12-16",
   "changePct": -4.9,
   "close": 272500,
   "closeDate": "2026-12-16"
  },
  "005850": {
   "price": 52400,
   "date": "2026-12-16",
   "changePct": 8.4,
   "close": 52400,
   "closeDate": "2026-12-16"
  },
  "005490": {
   "price": 273000,
   "date": "2026-12-16",
   "changePct": -0.5,
   "close": 273000,
   "closeDate": "2026-12-16"
  },
  "035420": {
   "price": 147700,
   "date": "2026-12-16",
   "changePct": -5.3,
   "close": 147700,
   "closeDate": "2026-12-16"
  },
  "010120": {
   "price": 147200,
   "date": "2026-12-16",
   "changePct": 1.1,
   "close": 147200,
   "closeDate": "2026-12-16"
  },
  "030200": {
   "price": 46300,
   "date": "2026-12-16",
   "changePct": -1.7,
   "close": 46300,
   "closeDate": "2026-12-16"
  },
  "012330": {
   "price": 382000,
   "date": "2026-12-16",
   "changePct": -1.8,
   "close": 382000,
   "closeDate": "2026-12-16"
  },
  "047050": {
   "price": 48150,
   "date": "2026-12-16",
   "changePct": -9.7,
   "close": 48150,
   "closeDate": "2026-12-16"
  },
  "042700": {
   "price": 171300,
   "date": "2026-12-16",
   "changePct": 5.2,
   "close": 171300,
   "closeDate": "2026-12-16"
  },
  "064400": {
   "price": 92300,
   "date": "2026-12-16",
   "changePct": -1.7,
   "close": 92300,
   "closeDate": "2026-12-16"
  },
  "095340": {
   "price": 114300,
   "date": "2026-12-16",
   "changePct": 2.1,
   "close": 114300,
   "closeDate": "2026-12-16"
  },
  "009450": {
   "price": 62900,
   "date": "2026-12-16",
   "changePct": 0.6,
   "close": 62900,
   "closeDate": "2026-12-16"
  },
  "096770": {
   "price": 90900,
   "date": "2026-12-16",
   "changePct": -1.7,
   "close": 90900,
   "closeDate": "2026-12-16"
  },
  "090430": {
   "price": 138900,
   "date": "2026-12-16",
   "changePct": -1.9,
   "close": 138900,
   "closeDate": "2026-12-16"
  },
  "MSFT": {
   "price": 422.29,
   "date": "2026-12-16",
   "changePct": 0,
   "close": 422.29,
   "closeDate": "2026-12-16"
  },
  "V": {
   "price": 418.96,
   "date": "2026-12-16",
   "changePct": 0.5,
   "close": 418.96,
   "closeDate": "2026-12-16"
  },
  "MA": {
   "price": 642.64,
   "date": "2026-12-16",
   "changePct": 0.4,
   "close": 642.64,
   "closeDate": "2026-12-16"
  },
  "GOOGL": {
   "price": 266,
   "date": "2026-12-16",
   "changePct": 1.3,
   "close": 266,
   "closeDate": "2026-12-16"
  },
  "META": {
   "price": 677.91,
   "date": "2026-12-16",
   "changePct": 3.1,
   "close": 677.91,
   "closeDate": "2026-12-16"
  },
  "AVGO": {
   "price": 360.68,
   "date": "2026-12-16",
   "changePct": 3.1,
   "close": 360.68,
   "closeDate": "2026-12-16"
  },
  "TSM": {
   "price": 333.4,
   "date": "2026-12-16",
   "changePct": 5,
   "close": 333.4,
   "closeDate": "2026-12-16"
  },
  "GM": {
   "price": 82.55,
   "date": "2026-12-16",
   "changePct": 2.1,
   "close": 82.55,
   "closeDate": "2026-12-16"
  },
  "VZ": {
   "price": 47.83,
   "date": "2026-12-16",
   "changePct": 0.1,
   "close": 47.83,
   "closeDate": "2026-12-16"
  },
  "C": {
   "price": 105.46,
   "date": "2026-12-16",
   "changePct": 1.1,
   "close": 105.46,
   "closeDate": "2026-12-16"
  },
  "DUK": {
   "price": 123.92,
   "date": "2026-12-16",
   "changePct": -1.2,
   "close": 123.92,
   "closeDate": "2026-12-16"
  },
  "KO": {
   "price": 93.14,
   "date": "2026-12-16",
   "changePct": -0.2,
   "close": 93.14,
   "closeDate": "2026-12-16"
  },
  "JNJ": {
   "price": 253.5,
   "date": "2026-12-16",
   "changePct": -0.8,
   "close": 253.5,
   "closeDate": "2026-12-16"
  },
  "LLY": {
   "price": 1331.11,
   "date": "2026-12-16",
   "changePct": -1.2,
   "close": 1331.11,
   "closeDate": "2026-12-16"
  },
  "CI": {
   "price": 247.4,
   "date": "2026-12-16",
   "changePct": -0.9,
   "close": 247.4,
   "closeDate": "2026-12-16"
  },
  "TSLA": {
   "price": 363.56,
   "date": "2026-12-16",
   "changePct": -0.7,
   "close": 363.56,
   "closeDate": "2026-12-16"
  },
  "AAPL": {
   "price": 326.57,
   "date": "2026-12-16",
   "changePct": -0.3,
   "close": 326.57,
   "closeDate": "2026-12-16"
  },
  "MU": {
   "price": 801.79,
   "date": "2026-12-16",
   "changePct": 7.9,
   "close": 801.79,
   "closeDate": "2026-12-16"
  },
  "MDT": {
   "price": 94.45,
   "date": "2026-12-16",
   "changePct": 0.2,
   "close": 94.45,
   "closeDate": "2026-12-16"
  },
  "IREN": {
   "price": 12.29,
   "date": "2026-12-16",
   "changePct": 3.8,
   "close": 12.29,
   "closeDate": "2026-12-16"
  },
  "DVN": {
   "price": 39.43,
   "date": "2026-12-16",
   "changePct": -0.2,
   "close": 39.43,
   "closeDate": "2026-12-16"
  },
  "GS": {
   "price": 792.94,
   "date": "2026-12-16",
   "changePct": 2.5,
   "close": 792.94,
   "closeDate": "2026-12-16"
  },
  "AMP": {
   "price": 455.33,
   "date": "2026-12-16",
   "changePct": 0,
   "close": 455.33,
   "closeDate": "2026-12-16"
  },
  "PNC": {
   "price": 191.48,
   "date": "2026-12-16",
   "changePct": 0.6,
   "close": 191.48,
   "closeDate": "2026-12-16"
  },
  "MTB": {
   "price": 185.01,
   "date": "2026-12-16",
   "changePct": 0.4,
   "close": 185.01,
   "closeDate": "2026-12-16"
  },
  "SO": {
   "price": 90.74,
   "date": "2026-12-16",
   "changePct": -0.8,
   "close": 90.74,
   "closeDate": "2026-12-16"
  },
  "WEC": {
   "price": 112.98,
   "date": "2026-12-16",
   "changePct": -0.6,
   "close": 112.98,
   "closeDate": "2026-12-16"
  },
  "TJX": {
   "price": 139.82,
   "date": "2026-12-16",
   "changePct": 2.6,
   "close": 139.82,
   "closeDate": "2026-12-16"
  },
  "ANET": {
   "price": 204.11,
   "date": "2026-12-16",
   "changePct": 7.2,
   "close": 204.11,
   "closeDate": "2026-12-16"
  },
  "GD": {
   "price": 358.98,
   "date": "2026-12-16",
   "changePct": -1.3,
   "close": 358.98,
   "closeDate": "2026-12-16"
  },
  "LMT": {
   "price": 578.3,
   "date": "2026-12-16",
   "changePct": -1.7,
   "close": 578.3,
   "closeDate": "2026-12-16"
  },
  "CB": {
   "price": 348.48,
   "date": "2026-12-16",
   "changePct": -0.2,
   "close": 348.48,
   "closeDate": "2026-12-16"
  },
  "BRK.B": {
   "price": 558.17,
   "date": "2026-12-16",
   "changePct": 0.7,
   "close": 558.17,
   "closeDate": "2026-12-16"
  },
  "ECL": {
   "price": 296.92,
   "date": "2026-12-16",
   "changePct": 0.9,
   "close": 296.92,
   "closeDate": "2026-12-16"
  },
  "RSG": {
   "price": 241.58,
   "date": "2026-12-16",
   "changePct": 0.4,
   "close": 241.58,
   "closeDate": "2026-12-16"
  },
  "CTAS": {
   "price": 217.59,
   "date": "2026-12-16",
   "changePct": 0.5,
   "close": 217.59,
   "closeDate": "2026-12-16"
  },
  "ADP": {
   "price": 304.89,
   "date": "2026-12-16",
   "changePct": 1.4,
   "close": 304.89,
   "closeDate": "2026-12-16"
  },
  "FAST": {
   "price": 51.24,
   "date": "2026-12-16",
   "changePct": -0.2,
   "close": 51.24,
   "closeDate": "2026-12-16"
  },
  "VRT": {
   "price": 181.13,
   "date": "2026-12-16",
   "changePct": 7.7,
   "close": 181.13,
   "closeDate": "2026-12-16"
  },
  "CSCO": {
   "price": 120.15,
   "date": "2026-12-16",
   "changePct": 1.4,
   "close": 120.15,
   "closeDate": "2026-12-16"
  },
  "TEL": {
   "price": 204.17,
   "date": "2026-12-16",
   "changePct": 1.5,
   "close": 204.17,
   "closeDate": "2026-12-16"
  },
  "RMD": {
   "price": 237.42,
   "date": "2026-12-16",
   "changePct": 0,
   "close": 237.42,
   "closeDate": "2026-12-16"
  },
  "DG": {
   "price": 137.27,
   "date": "2026-12-16",
   "changePct": 0.1,
   "close": 137.27,
   "closeDate": "2026-12-16"
  },
  "ABNB": {
   "price": 182.21,
   "date": "2026-12-16",
   "changePct": 1.2,
   "close": 182.21,
   "closeDate": "2026-12-16"
  },
  "AMAT": {
   "price": 304.9,
   "date": "2026-12-16",
   "changePct": 5.1,
   "close": 304.9,
   "closeDate": "2026-12-16"
  },
  "CBRE": {
   "price": 131.24,
   "date": "2026-12-16",
   "changePct": 0.9,
   "close": 131.24,
   "closeDate": "2026-12-16"
  },
  "WM": {
   "price": 234.32,
   "date": "2026-12-16",
   "changePct": -0.8,
   "close": 234.32,
   "closeDate": "2026-12-16"
  },
  "LYV": {
   "price": 192.51,
   "date": "2026-12-16",
   "changePct": -0.4,
   "close": 192.51,
   "closeDate": "2026-12-16"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5039.69,
   "date": "2026-12-16",
   "changePct": 0.6,
   "close": 5039.69,
   "closeDate": "2026-12-16",
   "at": "2026-12-16T22:13:36Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 6974.08,
   "date": "2026-12-16",
   "changePct": 1.2,
   "close": 6974.08,
   "closeDate": "2026-12-16",
   "at": "2026-12-16T22:13:36Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 208.96,
   "date": "2026-12-16",
   "changePct": 0.7,
   "close": 208.96,
   "closeDate": "2026-12-16",
   "at": "2026-12-16T22:13:36Z"
  }
 }
};
