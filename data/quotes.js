// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-07",
 "quotes": {
  "103590": {
   "price": 62900,
   "date": "2026-12-07",
   "changePct": -0.9,
   "close": 62900,
   "closeDate": "2026-12-07"
  },
  "105560": {
   "price": 149300,
   "date": "2026-12-07",
   "changePct": 0,
   "close": 149300,
   "closeDate": "2026-12-07"
  },
  "139130": {
   "price": 16210,
   "date": "2026-12-07",
   "changePct": 0.3,
   "close": 16210,
   "closeDate": "2026-12-07"
  },
  "175330": {
   "price": 23800,
   "date": "2026-12-07",
   "changePct": 0,
   "close": 23800,
   "closeDate": "2026-12-07"
  },
  "192820": {
   "price": 330500,
   "date": "2026-12-07",
   "changePct": 0,
   "close": 330500,
   "closeDate": "2026-12-07"
  },
  "207940": {
   "price": 1338000,
   "date": "2026-12-07",
   "changePct": 1.8,
   "close": 1338000,
   "closeDate": "2026-12-07"
  },
  "241560": {
   "price": 48250,
   "date": "2026-12-07",
   "changePct": 1.5,
   "close": 48250,
   "closeDate": "2026-12-07"
  },
  "267250": {
   "price": 143400,
   "date": "2026-12-07",
   "changePct": 11.8,
   "close": 143400,
   "closeDate": "2026-12-07"
  },
  "267260": {
   "price": 556000,
   "date": "2026-12-07",
   "changePct": 5.3,
   "close": 556000,
   "closeDate": "2026-12-07"
  },
  "267270": {
   "price": 82000,
   "date": "2026-12-07",
   "changePct": 0,
   "close": 82000,
   "closeDate": "2026-12-07"
  },
  "298040": {
   "price": 2198000,
   "date": "2026-12-07",
   "changePct": 1.4,
   "close": 2198000,
   "closeDate": "2026-12-07"
  },
  "316140": {
   "price": 31900,
   "date": "2026-12-07",
   "changePct": 1.3,
   "close": 31900,
   "closeDate": "2026-12-07"
  },
  "323410": {
   "price": 22800,
   "date": "2026-12-07",
   "changePct": 0.7,
   "close": 22800,
   "closeDate": "2026-12-07"
  },
  "361610": {
   "price": 11370,
   "date": "2026-12-07",
   "changePct": 2.2,
   "close": 11370,
   "closeDate": "2026-12-07"
  },
  "402340": {
   "price": 767000,
   "date": "2026-12-07",
   "changePct": -3.3,
   "close": 767000,
   "closeDate": "2026-12-07"
  },
  "005930": {
   "price": 185500,
   "date": "2026-12-07",
   "changePct": -1.7,
   "close": 185500,
   "closeDate": "2026-12-07"
  },
  "055550": {
   "price": 88800,
   "date": "2026-12-07",
   "changePct": 1.8,
   "close": 88800,
   "closeDate": "2026-12-07"
  },
  "000810": {
   "price": 565000,
   "date": "2026-12-07",
   "changePct": 0.9,
   "close": 565000,
   "closeDate": "2026-12-07"
  },
  "012450": {
   "price": 709000,
   "date": "2026-12-07",
   "changePct": -1.7,
   "close": 709000,
   "closeDate": "2026-12-07"
  },
  "009540": {
   "price": 252000,
   "date": "2026-12-07",
   "changePct": 3.9,
   "close": 252000,
   "closeDate": "2026-12-07"
  },
  "068270": {
   "price": 217500,
   "date": "2026-12-07",
   "changePct": -0.2,
   "close": 217500,
   "closeDate": "2026-12-07"
  },
  "000270": {
   "price": 100000,
   "date": "2026-12-07",
   "changePct": 2.1,
   "close": 100000,
   "closeDate": "2026-12-07"
  },
  "032640": {
   "price": 15750,
   "date": "2026-12-07",
   "changePct": 6.9,
   "close": 15750,
   "closeDate": "2026-12-07"
  },
  "029780": {
   "price": 42950,
   "date": "2026-12-07",
   "changePct": 1.8,
   "close": 42950,
   "closeDate": "2026-12-07"
  },
  "035900": {
   "price": 48200,
   "date": "2026-12-07",
   "changePct": 1,
   "close": 48200,
   "closeDate": "2026-12-07"
  },
  "036570": {
   "price": 186300,
   "date": "2026-12-07",
   "changePct": 2.3,
   "close": 186300,
   "closeDate": "2026-12-07"
  },
  "035720": {
   "price": 30850,
   "date": "2026-12-07",
   "changePct": 1.3,
   "close": 30850,
   "closeDate": "2026-12-07"
  },
  "001040": {
   "price": 139900,
   "date": "2026-12-07",
   "changePct": 9.4,
   "close": 139900,
   "closeDate": "2026-12-07"
  },
  "012750": {
   "price": 109800,
   "date": "2026-12-07",
   "changePct": 3.6,
   "close": 109800,
   "closeDate": "2026-12-07"
  },
  "000660": {
   "price": 1234000,
   "date": "2026-12-07",
   "changePct": -1.5,
   "close": 1234000,
   "closeDate": "2026-12-07"
  },
  "086790": {
   "price": 123600,
   "date": "2026-12-07",
   "changePct": -0.3,
   "close": 123600,
   "closeDate": "2026-12-07"
  },
  "001120": {
   "price": 35150,
   "date": "2026-12-07",
   "changePct": 4.3,
   "close": 35150,
   "closeDate": "2026-12-07"
  },
  "005830": {
   "price": 171300,
   "date": "2026-12-07",
   "changePct": 4.1,
   "close": 171300,
   "closeDate": "2026-12-07"
  },
  "066570": {
   "price": 150100,
   "date": "2026-12-07",
   "changePct": -1.6,
   "close": 150100,
   "closeDate": "2026-12-07"
  },
  "086280": {
   "price": 206500,
   "date": "2026-12-07",
   "changePct": 1,
   "close": 206500,
   "closeDate": "2026-12-07"
  },
  "018260": {
   "price": 262000,
   "date": "2026-12-07",
   "changePct": 10.1,
   "close": 262000,
   "closeDate": "2026-12-07"
  },
  "005850": {
   "price": 44000,
   "date": "2026-12-07",
   "changePct": 7.6,
   "close": 44000,
   "closeDate": "2026-12-07"
  },
  "005490": {
   "price": 267000,
   "date": "2026-12-07",
   "changePct": 2.5,
   "close": 267000,
   "closeDate": "2026-12-07"
  },
  "035420": {
   "price": 161300,
   "date": "2026-12-07",
   "changePct": -0.6,
   "close": 161300,
   "closeDate": "2026-12-07"
  },
  "010120": {
   "price": 153000,
   "date": "2026-12-07",
   "changePct": -1.7,
   "close": 153000,
   "closeDate": "2026-12-07"
  },
  "030200": {
   "price": 44900,
   "date": "2026-12-07",
   "changePct": 1.2,
   "close": 44900,
   "closeDate": "2026-12-07"
  },
  "012330": {
   "price": 343000,
   "date": "2026-12-07",
   "changePct": -0.1,
   "close": 343000,
   "closeDate": "2026-12-07"
  },
  "047050": {
   "price": 53200,
   "date": "2026-12-07",
   "changePct": 4.1,
   "close": 53200,
   "closeDate": "2026-12-07"
  },
  "042700": {
   "price": 167500,
   "date": "2026-12-07",
   "changePct": -0.9,
   "close": 167500,
   "closeDate": "2026-12-07"
  },
  "064400": {
   "price": 86000,
   "date": "2026-12-07",
   "changePct": 1.2,
   "close": 86000,
   "closeDate": "2026-12-07"
  },
  "095340": {
   "price": 118000,
   "date": "2026-12-07",
   "changePct": -3.2,
   "close": 118000,
   "closeDate": "2026-12-07"
  },
  "009450": {
   "price": 65700,
   "date": "2026-12-07",
   "changePct": 2.8,
   "close": 65700,
   "closeDate": "2026-12-07"
  },
  "MSFT": {
   "price": 458.57,
   "date": "2026-12-07",
   "changePct": 1.9,
   "close": 458.57,
   "closeDate": "2026-12-07"
  },
  "V": {
   "price": 433.56,
   "date": "2026-12-07",
   "changePct": 0.6,
   "close": 433.56,
   "closeDate": "2026-12-07"
  },
  "MA": {
   "price": 674.55,
   "date": "2026-12-07",
   "changePct": 1,
   "close": 674.55,
   "closeDate": "2026-12-07"
  },
  "GOOGL": {
   "price": 287.75,
   "date": "2026-12-07",
   "changePct": 0.8,
   "close": 287.75,
   "closeDate": "2026-12-07"
  },
  "META": {
   "price": 650.6,
   "date": "2026-12-07",
   "changePct": 4,
   "close": 650.6,
   "closeDate": "2026-12-07"
  },
  "AVGO": {
   "price": 310.22,
   "date": "2026-12-07",
   "changePct": -2.2,
   "close": 310.22,
   "closeDate": "2026-12-07"
  },
  "TSM": {
   "price": 340.8,
   "date": "2026-12-07",
   "changePct": -4.9,
   "close": 340.8,
   "closeDate": "2026-12-07"
  },
  "GM": {
   "price": 84.35,
   "date": "2026-12-07",
   "changePct": 0,
   "close": 84.35,
   "closeDate": "2026-12-07"
  },
  "VZ": {
   "price": 48.72,
   "date": "2026-12-07",
   "changePct": 0.6,
   "close": 48.72,
   "closeDate": "2026-12-07"
  },
  "C": {
   "price": 115.24,
   "date": "2026-12-07",
   "changePct": -1.2,
   "close": 115.24,
   "closeDate": "2026-12-07"
  },
  "DUK": {
   "price": 132.09,
   "date": "2026-12-07",
   "changePct": -0.1,
   "close": 132.09,
   "closeDate": "2026-12-07"
  },
  "KO": {
   "price": 96.34,
   "date": "2026-12-07",
   "changePct": 0.6,
   "close": 96.34,
   "closeDate": "2026-12-07"
  },
  "JNJ": {
   "price": 267.91,
   "date": "2026-12-07",
   "changePct": -0.1,
   "close": 267.91,
   "closeDate": "2026-12-07"
  },
  "LLY": {
   "price": 1428.54,
   "date": "2026-12-07",
   "changePct": 0.3,
   "close": 1428.54,
   "closeDate": "2026-12-07"
  },
  "CI": {
   "price": 269.63,
   "date": "2026-12-07",
   "changePct": -1.5,
   "close": 269.63,
   "closeDate": "2026-12-07"
  },
  "TSLA": {
   "price": 368.12,
   "date": "2026-12-07",
   "changePct": -10.4,
   "close": 368.12,
   "closeDate": "2026-12-07"
  },
  "AAPL": {
   "price": 349.46,
   "date": "2026-12-07",
   "changePct": 1,
   "close": 349.46,
   "closeDate": "2026-12-07"
  },
  "MU": {
   "price": 678.12,
   "date": "2026-12-07",
   "changePct": -6.7,
   "close": 678.12,
   "closeDate": "2026-12-07"
  },
  "MDT": {
   "price": 94.12,
   "date": "2026-12-07",
   "changePct": 0.1,
   "close": 94.12,
   "closeDate": "2026-12-07"
  },
  "IREN": {
   "price": 13.27,
   "date": "2026-12-07",
   "changePct": -8.4,
   "close": 13.27,
   "closeDate": "2026-12-07"
  },
  "DVN": {
   "price": 43.31,
   "date": "2026-12-07",
   "changePct": -0.6,
   "close": 43.31,
   "closeDate": "2026-12-07"
  },
  "GS": {
   "price": 801.5,
   "date": "2026-12-07",
   "changePct": -2.2,
   "close": 801.5,
   "closeDate": "2026-12-07"
  },
  "AMP": {
   "price": 492.94,
   "date": "2026-12-07",
   "changePct": -0.9,
   "close": 492.94,
   "closeDate": "2026-12-07"
  },
  "PNC": {
   "price": 210.85,
   "date": "2026-12-07",
   "changePct": -0.9,
   "close": 210.85,
   "closeDate": "2026-12-07"
  },
  "MTB": {
   "price": 204.05,
   "date": "2026-12-07",
   "changePct": -1.4,
   "close": 204.05,
   "closeDate": "2026-12-07"
  },
  "SO": {
   "price": 95.52,
   "date": "2026-12-07",
   "changePct": -0.3,
   "close": 95.52,
   "closeDate": "2026-12-07"
  },
  "WEC": {
   "price": 119.22,
   "date": "2026-12-07",
   "changePct": -0.1,
   "close": 119.22,
   "closeDate": "2026-12-07"
  },
  "TJX": {
   "price": 137.27,
   "date": "2026-12-07",
   "changePct": -1.1,
   "close": 137.27,
   "closeDate": "2026-12-07"
  },
  "ANET": {
   "price": 191.2,
   "date": "2026-12-07",
   "changePct": -2.5,
   "close": 191.2,
   "closeDate": "2026-12-07"
  },
  "GD": {
   "price": 372.52,
   "date": "2026-12-07",
   "changePct": -1.2,
   "close": 372.52,
   "closeDate": "2026-12-07"
  },
  "LMT": {
   "price": 618.24,
   "date": "2026-12-07",
   "changePct": -1.4,
   "close": 618.24,
   "closeDate": "2026-12-07"
  },
  "CB": {
   "price": 378.46,
   "date": "2026-12-07",
   "changePct": 0.3,
   "close": 378.46,
   "closeDate": "2026-12-07"
  },
  "GILD": {
   "price": 173.35,
   "date": "2026-12-07",
   "changePct": -0.9,
   "close": 173.35,
   "closeDate": "2026-12-07"
  },
  "BRK.B": {
   "price": 576.28,
   "date": "2026-12-07",
   "changePct": -1,
   "close": 576.28,
   "closeDate": "2026-12-07"
  },
  "TMO": {
   "price": 709.34,
   "date": "2026-12-07",
   "changePct": 0.5,
   "close": 709.34,
   "closeDate": "2026-12-07"
  },
  "ECL": {
   "price": 309.36,
   "date": "2026-12-07",
   "changePct": -1.3,
   "close": 309.36,
   "closeDate": "2026-12-07"
  },
  "RSG": {
   "price": 251.01,
   "date": "2026-12-07",
   "changePct": -0.1,
   "close": 251.01,
   "closeDate": "2026-12-07"
  },
  "CTAS": {
   "price": 220.14,
   "date": "2026-12-07",
   "changePct": -1,
   "close": 220.14,
   "closeDate": "2026-12-07"
  },
  "ORLY": {
   "price": 92.32,
   "date": "2026-12-07",
   "changePct": 1.4,
   "close": 92.32,
   "closeDate": "2026-12-07"
  },
  "ADP": {
   "price": 320.56,
   "date": "2026-12-07",
   "changePct": 0.2,
   "close": 320.56,
   "closeDate": "2026-12-07"
  },
  "FAST": {
   "price": 53.04,
   "date": "2026-12-07",
   "changePct": -2.4,
   "close": 53.04,
   "closeDate": "2026-12-07"
  },
  "VRT": {
   "price": 174.77,
   "date": "2026-12-07",
   "changePct": -8.8,
   "close": 174.77,
   "closeDate": "2026-12-07"
  },
  "CSCO": {
   "price": 110.64,
   "date": "2026-12-07",
   "changePct": 1.1,
   "close": 110.64,
   "closeDate": "2026-12-07"
  },
  "TEL": {
   "price": 211.74,
   "date": "2026-12-07",
   "changePct": -2.2,
   "close": 211.74,
   "closeDate": "2026-12-07"
  },
  "RMD": {
   "price": 238.91,
   "date": "2026-12-07",
   "changePct": -0.3,
   "close": 238.91,
   "closeDate": "2026-12-07"
  },
  "DG": {
   "price": 139.56,
   "date": "2026-12-07",
   "changePct": 1,
   "close": 139.56,
   "closeDate": "2026-12-07"
  },
  "ABNB": {
   "price": 184.18,
   "date": "2026-12-07",
   "changePct": 2.1,
   "close": 184.18,
   "closeDate": "2026-12-07"
  },
  "AMAT": {
   "price": 312.06,
   "date": "2026-12-07",
   "changePct": -3,
   "close": 312.06,
   "closeDate": "2026-12-07"
  },
  "PPL": {
   "price": 35.62,
   "date": "2026-12-07",
   "changePct": -0.6,
   "close": 35.62,
   "closeDate": "2026-12-07"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5223.94,
   "date": "2026-12-07",
   "changePct": -0.3,
   "close": 5223.94,
   "closeDate": "2026-12-07",
   "at": "2026-12-07T23:01:40Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7222.54,
   "date": "2026-12-07",
   "changePct": -1,
   "close": 7222.54,
   "closeDate": "2026-12-07",
   "at": "2026-12-07T23:01:40Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 217.78,
   "date": "2026-12-07",
   "changePct": -0.9,
   "close": 217.78,
   "closeDate": "2026-12-07",
   "at": "2026-12-07T23:01:40Z"
  }
 }
};
