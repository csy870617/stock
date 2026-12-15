// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-15",
 "quotes": {
  "103590": {
   "price": 60200,
   "date": "2026-12-15",
   "changePct": -0.5,
   "close": 60200,
   "closeDate": "2026-12-15"
  },
  "105560": {
   "price": 134000,
   "date": "2026-12-15",
   "changePct": -7.1,
   "close": 134000,
   "closeDate": "2026-12-15"
  },
  "139130": {
   "price": 14640,
   "date": "2026-12-15",
   "changePct": -5.3,
   "close": 14640,
   "closeDate": "2026-12-15"
  },
  "175330": {
   "price": 21850,
   "date": "2026-12-15",
   "changePct": -6.6,
   "close": 21850,
   "closeDate": "2026-12-15"
  },
  "192820": {
   "price": 355000,
   "date": "2026-12-15",
   "changePct": 1.7,
   "close": 355000,
   "closeDate": "2026-12-15"
  },
  "207940": {
   "price": 1425000,
   "date": "2026-12-15",
   "changePct": -6.2,
   "close": 1425000,
   "closeDate": "2026-12-15"
  },
  "241560": {
   "price": 47600,
   "date": "2026-12-15",
   "changePct": -0.9,
   "close": 47600,
   "closeDate": "2026-12-15"
  },
  "267250": {
   "price": 153300,
   "date": "2026-12-15",
   "changePct": -2.5,
   "close": 153300,
   "closeDate": "2026-12-15"
  },
  "267260": {
   "price": 507000,
   "date": "2026-12-15",
   "changePct": -0.8,
   "close": 507000,
   "closeDate": "2026-12-15"
  },
  "267270": {
   "price": 84600,
   "date": "2026-12-15",
   "changePct": 0,
   "close": 84600,
   "closeDate": "2026-12-15"
  },
  "271560": {
   "price": 116400,
   "date": "2026-12-15",
   "changePct": -1.5,
   "close": 116400,
   "closeDate": "2026-12-15"
  },
  "298040": {
   "price": 2078000,
   "date": "2026-12-15",
   "changePct": 1.2,
   "close": 2078000,
   "closeDate": "2026-12-15"
  },
  "316140": {
   "price": 28450,
   "date": "2026-12-15",
   "changePct": -6.6,
   "close": 28450,
   "closeDate": "2026-12-15"
  },
  "323410": {
   "price": 21150,
   "date": "2026-12-15",
   "changePct": -4.9,
   "close": 21150,
   "closeDate": "2026-12-15"
  },
  "361610": {
   "price": 10850,
   "date": "2026-12-15",
   "changePct": -2.3,
   "close": 10850,
   "closeDate": "2026-12-15"
  },
  "402340": {
   "price": 678000,
   "date": "2026-12-15",
   "changePct": -1.3,
   "close": 678000,
   "closeDate": "2026-12-15"
  },
  "005930": {
   "price": 171700,
   "date": "2026-12-15",
   "changePct": -2.2,
   "close": 171700,
   "closeDate": "2026-12-15"
  },
  "055550": {
   "price": 80100,
   "date": "2026-12-15",
   "changePct": -7.4,
   "close": 80100,
   "closeDate": "2026-12-15"
  },
  "000810": {
   "price": 511000,
   "date": "2026-12-15",
   "changePct": -3.6,
   "close": 511000,
   "closeDate": "2026-12-15"
  },
  "012450": {
   "price": 675000,
   "date": "2026-12-15",
   "changePct": -3.3,
   "close": 675000,
   "closeDate": "2026-12-15"
  },
  "009540": {
   "price": 258000,
   "date": "2026-12-15",
   "changePct": -1.3,
   "close": 258000,
   "closeDate": "2026-12-15"
  },
  "068270": {
   "price": 215000,
   "date": "2026-12-15",
   "changePct": -5.1,
   "close": 215000,
   "closeDate": "2026-12-15"
  },
  "000270": {
   "price": 98900,
   "date": "2026-12-15",
   "changePct": -0.5,
   "close": 98900,
   "closeDate": "2026-12-15"
  },
  "032640": {
   "price": 14910,
   "date": "2026-12-15",
   "changePct": -2.7,
   "close": 14910,
   "closeDate": "2026-12-15"
  },
  "029780": {
   "price": 41200,
   "date": "2026-12-15",
   "changePct": -2.6,
   "close": 41200,
   "closeDate": "2026-12-15"
  },
  "035900": {
   "price": 47600,
   "date": "2026-12-15",
   "changePct": -2.6,
   "close": 47600,
   "closeDate": "2026-12-15"
  },
  "036570": {
   "price": 190200,
   "date": "2026-12-15",
   "changePct": -1.1,
   "close": 190200,
   "closeDate": "2026-12-15"
  },
  "035720": {
   "price": 31300,
   "date": "2026-12-15",
   "changePct": -1.7,
   "close": 31300,
   "closeDate": "2026-12-15"
  },
  "001040": {
   "price": 125700,
   "date": "2026-12-15",
   "changePct": -7.2,
   "close": 125700,
   "closeDate": "2026-12-15"
  },
  "012750": {
   "price": 104000,
   "date": "2026-12-15",
   "changePct": 1.3,
   "close": 104000,
   "closeDate": "2026-12-15"
  },
  "000660": {
   "price": 1155000,
   "date": "2026-12-15",
   "changePct": -3,
   "close": 1155000,
   "closeDate": "2026-12-15"
  },
  "086790": {
   "price": 105600,
   "date": "2026-12-15",
   "changePct": -7.8,
   "close": 105600,
   "closeDate": "2026-12-15"
  },
  "001120": {
   "price": 33600,
   "date": "2026-12-15",
   "changePct": -4.7,
   "close": 33600,
   "closeDate": "2026-12-15"
  },
  "005830": {
   "price": 151700,
   "date": "2026-12-15",
   "changePct": -4.5,
   "close": 151700,
   "closeDate": "2026-12-15"
  },
  "066570": {
   "price": 151400,
   "date": "2026-12-15",
   "changePct": -0.1,
   "close": 151400,
   "closeDate": "2026-12-15"
  },
  "086280": {
   "price": 216000,
   "date": "2026-12-15",
   "changePct": 0.7,
   "close": 216000,
   "closeDate": "2026-12-15"
  },
  "018260": {
   "price": 286500,
   "date": "2026-12-15",
   "changePct": 3.1,
   "close": 286500,
   "closeDate": "2026-12-15"
  },
  "005850": {
   "price": 48350,
   "date": "2026-12-15",
   "changePct": -7.9,
   "close": 48350,
   "closeDate": "2026-12-15"
  },
  "005490": {
   "price": 274500,
   "date": "2026-12-15",
   "changePct": -1.1,
   "close": 274500,
   "closeDate": "2026-12-15"
  },
  "035420": {
   "price": 155900,
   "date": "2026-12-15",
   "changePct": -2.3,
   "close": 155900,
   "closeDate": "2026-12-15"
  },
  "010120": {
   "price": 145600,
   "date": "2026-12-15",
   "changePct": 1.2,
   "close": 145600,
   "closeDate": "2026-12-15"
  },
  "030200": {
   "price": 47100,
   "date": "2026-12-15",
   "changePct": 2.6,
   "close": 47100,
   "closeDate": "2026-12-15"
  },
  "012330": {
   "price": 389000,
   "date": "2026-12-15",
   "changePct": -0.1,
   "close": 389000,
   "closeDate": "2026-12-15"
  },
  "047050": {
   "price": 53300,
   "date": "2026-12-15",
   "changePct": -3.1,
   "close": 53300,
   "closeDate": "2026-12-15"
  },
  "042700": {
   "price": 162900,
   "date": "2026-12-15",
   "changePct": -1.2,
   "close": 162900,
   "closeDate": "2026-12-15"
  },
  "064400": {
   "price": 93900,
   "date": "2026-12-15",
   "changePct": 1.4,
   "close": 93900,
   "closeDate": "2026-12-15"
  },
  "095340": {
   "price": 112000,
   "date": "2026-12-15",
   "changePct": 0.4,
   "close": 112000,
   "closeDate": "2026-12-15"
  },
  "009450": {
   "price": 62500,
   "date": "2026-12-15",
   "changePct": -2.2,
   "close": 62500,
   "closeDate": "2026-12-15"
  },
  "096770": {
   "price": 92500,
   "date": "2026-12-15",
   "changePct": -1.8,
   "close": 92500,
   "closeDate": "2026-12-15"
  },
  "090430": {
   "price": 141600,
   "date": "2026-12-15",
   "changePct": -2.3,
   "close": 141600,
   "closeDate": "2026-12-15"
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
  "TMO": {
   "price": 662.67,
   "date": "2026-12-15",
   "changePct": -1.4,
   "close": 662.67,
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
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5010.04,
   "date": "2026-12-15",
   "changePct": -2.4,
   "close": 5010.04,
   "closeDate": "2026-12-15",
   "at": "2026-12-15T22:13:55Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 6893.46,
   "date": "2026-12-15",
   "changePct": -1.3,
   "close": 6893.46,
   "closeDate": "2026-12-15",
   "at": "2026-12-15T22:13:55Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 207.44,
   "date": "2026-12-15",
   "changePct": -1.3,
   "close": 207.44,
   "closeDate": "2026-12-15",
   "at": "2026-12-15T22:13:56Z"
  }
 }
};
