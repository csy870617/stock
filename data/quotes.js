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
   "price": 422.28,
   "date": "2026-12-15",
   "changePct": -1.4,
   "close": 422.28,
   "closeDate": "2026-12-15"
  },
  "V": {
   "price": 417.06,
   "date": "2026-12-15",
   "changePct": -2.7,
   "close": 417.06,
   "closeDate": "2026-12-15"
  },
  "MA": {
   "price": 639.88,
   "date": "2026-12-15",
   "changePct": -2.6,
   "close": 639.88,
   "closeDate": "2026-12-15"
  },
  "GOOGL": {
   "price": 262.57,
   "date": "2026-12-15",
   "changePct": -1.5,
   "close": 262.57,
   "closeDate": "2026-12-15"
  },
  "META": {
   "price": 657.72,
   "date": "2026-12-15",
   "changePct": -0.2,
   "close": 657.72,
   "closeDate": "2026-12-15"
  },
  "AVGO": {
   "price": 349.95,
   "date": "2026-12-15",
   "changePct": 0.5,
   "close": 349.95,
   "closeDate": "2026-12-15"
  },
  "TSM": {
   "price": 317.41,
   "date": "2026-12-15",
   "changePct": -1.8,
   "close": 317.41,
   "closeDate": "2026-12-15"
  },
  "GM": {
   "price": 80.89,
   "date": "2026-12-15",
   "changePct": -2.8,
   "close": 80.89,
   "closeDate": "2026-12-15"
  },
  "VZ": {
   "price": 47.8,
   "date": "2026-12-15",
   "changePct": -1.5,
   "close": 47.8,
   "closeDate": "2026-12-15"
  },
  "C": {
   "price": 104.29,
   "date": "2026-12-15",
   "changePct": -1.9,
   "close": 104.29,
   "closeDate": "2026-12-15"
  },
  "DUK": {
   "price": 125.39,
   "date": "2026-12-15",
   "changePct": -1,
   "close": 125.39,
   "closeDate": "2026-12-15"
  },
  "KO": {
   "price": 93.33,
   "date": "2026-12-15",
   "changePct": -0.1,
   "close": 93.33,
   "closeDate": "2026-12-15"
  },
  "JNJ": {
   "price": 255.67,
   "date": "2026-12-15",
   "changePct": -1.5,
   "close": 255.67,
   "closeDate": "2026-12-15"
  },
  "LLY": {
   "price": 1347.48,
   "date": "2026-12-15",
   "changePct": -1.2,
   "close": 1347.48,
   "closeDate": "2026-12-15"
  },
  "CI": {
   "price": 249.53,
   "date": "2026-12-15",
   "changePct": -2.3,
   "close": 249.53,
   "closeDate": "2026-12-15"
  },
  "TSLA": {
   "price": 366.18,
   "date": "2026-12-15",
   "changePct": 1,
   "close": 366.18,
   "closeDate": "2026-12-15"
  },
  "AAPL": {
   "price": 327.68,
   "date": "2026-12-15",
   "changePct": -1.5,
   "close": 327.68,
   "closeDate": "2026-12-15"
  },
  "MU": {
   "price": 743.26,
   "date": "2026-12-15",
   "changePct": 0.5,
   "close": 743.26,
   "closeDate": "2026-12-15"
  },
  "MDT": {
   "price": 94.28,
   "date": "2026-12-15",
   "changePct": 1,
   "close": 94.28,
   "closeDate": "2026-12-15"
  },
  "IREN": {
   "price": 11.84,
   "date": "2026-12-15",
   "changePct": 2.6,
   "close": 11.84,
   "closeDate": "2026-12-15"
  },
  "DVN": {
   "price": 39.5,
   "date": "2026-12-15",
   "changePct": -2.5,
   "close": 39.5,
   "closeDate": "2026-12-15"
  },
  "GS": {
   "price": 773.76,
   "date": "2026-12-15",
   "changePct": -0.6,
   "close": 773.76,
   "closeDate": "2026-12-15"
  },
  "AMP": {
   "price": 455.24,
   "date": "2026-12-15",
   "changePct": -1.9,
   "close": 455.24,
   "closeDate": "2026-12-15"
  },
  "PNC": {
   "price": 190.41,
   "date": "2026-12-15",
   "changePct": -1.6,
   "close": 190.41,
   "closeDate": "2026-12-15"
  },
  "MTB": {
   "price": 184.28,
   "date": "2026-12-15",
   "changePct": -2,
   "close": 184.28,
   "closeDate": "2026-12-15"
  },
  "SO": {
   "price": 91.5,
   "date": "2026-12-15",
   "changePct": -1,
   "close": 91.5,
   "closeDate": "2026-12-15"
  },
  "WEC": {
   "price": 113.71,
   "date": "2026-12-15",
   "changePct": -1.3,
   "close": 113.71,
   "closeDate": "2026-12-15"
  },
  "TJX": {
   "price": 136.29,
   "date": "2026-12-15",
   "changePct": -1.5,
   "close": 136.29,
   "closeDate": "2026-12-15"
  },
  "ANET": {
   "price": 190.48,
   "date": "2026-12-15",
   "changePct": 0.7,
   "close": 190.48,
   "closeDate": "2026-12-15"
  },
  "GD": {
   "price": 363.65,
   "date": "2026-12-15",
   "changePct": -2.5,
   "close": 363.65,
   "closeDate": "2026-12-15"
  },
  "LMT": {
   "price": 588.22,
   "date": "2026-12-15",
   "changePct": -3.6,
   "close": 588.22,
   "closeDate": "2026-12-15"
  },
  "CB": {
   "price": 349.11,
   "date": "2026-12-15",
   "changePct": -1.6,
   "close": 349.11,
   "closeDate": "2026-12-15"
  },
  "BRK.B": {
   "price": 554.25,
   "date": "2026-12-15",
   "changePct": -1.3,
   "close": 554.25,
   "closeDate": "2026-12-15"
  },
  "ECL": {
   "price": 294.13,
   "date": "2026-12-15",
   "changePct": -2.6,
   "close": 294.13,
   "closeDate": "2026-12-15"
  },
  "RSG": {
   "price": 240.72,
   "date": "2026-12-15",
   "changePct": -1.5,
   "close": 240.72,
   "closeDate": "2026-12-15"
  },
  "CTAS": {
   "price": 216.53,
   "date": "2026-12-15",
   "changePct": -1.8,
   "close": 216.53,
   "closeDate": "2026-12-15"
  },
  "ADP": {
   "price": 300.71,
   "date": "2026-12-15",
   "changePct": -2.5,
   "close": 300.71,
   "closeDate": "2026-12-15"
  },
  "FAST": {
   "price": 51.315,
   "date": "2026-12-15",
   "changePct": -1,
   "close": 51.315,
   "closeDate": "2026-12-15"
  },
  "VRT": {
   "price": 168.22,
   "date": "2026-12-15",
   "changePct": -1.4,
   "close": 168.22,
   "closeDate": "2026-12-15"
  },
  "CSCO": {
   "price": 118.44,
   "date": "2026-12-15",
   "changePct": -0.5,
   "close": 118.44,
   "closeDate": "2026-12-15"
  },
  "TEL": {
   "price": 201.22,
   "date": "2026-12-15",
   "changePct": -0.7,
   "close": 201.22,
   "closeDate": "2026-12-15"
  },
  "RMD": {
   "price": 237.38,
   "date": "2026-12-15",
   "changePct": -0.9,
   "close": 237.38,
   "closeDate": "2026-12-15"
  },
  "DG": {
   "price": 137.2,
   "date": "2026-12-15",
   "changePct": -1.4,
   "close": 137.2,
   "closeDate": "2026-12-15"
  },
  "ABNB": {
   "price": 180.12,
   "date": "2026-12-15",
   "changePct": -3,
   "close": 180.12,
   "closeDate": "2026-12-15"
  },
  "AMAT": {
   "price": 290.13,
   "date": "2026-12-15",
   "changePct": -2.4,
   "close": 290.13,
   "closeDate": "2026-12-15"
  },
  "CBRE": {
   "price": 130.05,
   "date": "2026-12-15",
   "changePct": -1.4,
   "close": 130.05,
   "closeDate": "2026-12-15"
  },
  "WM": {
   "price": 236.28,
   "date": "2026-12-15",
   "changePct": -1.2,
   "close": 236.28,
   "closeDate": "2026-12-15"
  },
  "LYV": {
   "price": 193.26,
   "date": "2026-12-15",
   "changePct": -0.2,
   "close": 193.26,
   "closeDate": "2026-12-15"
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
   "at": "2026-12-16T09:28:46Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 6893.46,
   "date": "2026-12-15",
   "changePct": -1.3,
   "close": 6893.46,
   "closeDate": "2026-12-15",
   "at": "2026-12-16T09:28:46Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 207.44,
   "date": "2026-12-15",
   "changePct": -1.3,
   "close": 207.44,
   "closeDate": "2026-12-15",
   "at": "2026-12-16T09:28:46Z"
  }
 }
};
