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
  "000100": {
   "price": 77400,
   "date": "2026-12-07",
   "changePct": 0.3,
   "close": 77400,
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
   "price": 450,
   "date": "2026-12-04",
   "changePct": -3.7,
   "close": 450,
   "closeDate": "2026-12-04"
  },
  "V": {
   "price": 430.97,
   "date": "2026-12-04",
   "changePct": 0.1,
   "close": 430.97,
   "closeDate": "2026-12-04"
  },
  "MA": {
   "price": 668.06,
   "date": "2026-12-04",
   "changePct": 0.2,
   "close": 668.06,
   "closeDate": "2026-12-04"
  },
  "GOOGL": {
   "price": 285.39,
   "date": "2026-12-04",
   "changePct": -2.2,
   "close": 285.39,
   "closeDate": "2026-12-04"
  },
  "META": {
   "price": 625.7,
   "date": "2026-12-04",
   "changePct": -0.3,
   "close": 625.7,
   "closeDate": "2026-12-04"
  },
  "AVGO": {
   "price": 317.18,
   "date": "2026-12-04",
   "changePct": -7.8,
   "close": 317.18,
   "closeDate": "2026-12-04"
  },
  "TSM": {
   "price": 358.41,
   "date": "2026-12-04",
   "changePct": -4.7,
   "close": 358.41,
   "closeDate": "2026-12-04"
  },
  "GM": {
   "price": 84.39,
   "date": "2026-12-04",
   "changePct": 3.4,
   "close": 84.39,
   "closeDate": "2026-12-04"
  },
  "VZ": {
   "price": 48.45,
   "date": "2026-12-04",
   "changePct": 2.2,
   "close": 48.45,
   "closeDate": "2026-12-04"
  },
  "C": {
   "price": 116.59,
   "date": "2026-12-04",
   "changePct": -0.9,
   "close": 116.59,
   "closeDate": "2026-12-04"
  },
  "DUK": {
   "price": 132.17,
   "date": "2026-12-04",
   "changePct": 0.6,
   "close": 132.17,
   "closeDate": "2026-12-04"
  },
  "KO": {
   "price": 95.72,
   "date": "2026-12-04",
   "changePct": 0.9,
   "close": 95.72,
   "closeDate": "2026-12-04"
  },
  "JNJ": {
   "price": 268.29,
   "date": "2026-12-04",
   "changePct": 1.5,
   "close": 268.29,
   "closeDate": "2026-12-04"
  },
  "LLY": {
   "price": 1424.07,
   "date": "2026-12-04",
   "changePct": 2.4,
   "close": 1424.07,
   "closeDate": "2026-12-04"
  },
  "CI": {
   "price": 273.82,
   "date": "2026-12-04",
   "changePct": 1.7,
   "close": 273.82,
   "closeDate": "2026-12-04"
  },
  "TSLA": {
   "price": 410.65,
   "date": "2026-12-04",
   "changePct": -3.3,
   "close": 410.65,
   "closeDate": "2026-12-04"
  },
  "AAPL": {
   "price": 345.87,
   "date": "2026-12-04",
   "changePct": -0.3,
   "close": 345.87,
   "closeDate": "2026-12-04"
  },
  "MU": {
   "price": 727.08,
   "date": "2026-12-04",
   "changePct": -4.5,
   "close": 727.08,
   "closeDate": "2026-12-04"
  },
  "MDT": {
   "price": 94.06,
   "date": "2026-12-04",
   "changePct": 1.2,
   "close": 94.06,
   "closeDate": "2026-12-04"
  },
  "IREN": {
   "price": 14.48,
   "date": "2026-12-04",
   "changePct": -11.2,
   "close": 14.48,
   "closeDate": "2026-12-04"
  },
  "DVN": {
   "price": 43.59,
   "date": "2026-12-04",
   "changePct": 0.4,
   "close": 43.59,
   "closeDate": "2026-12-04"
  },
  "GS": {
   "price": 819.5,
   "date": "2026-12-04",
   "changePct": -2.7,
   "close": 819.5,
   "closeDate": "2026-12-04"
  },
  "AMP": {
   "price": 497.53,
   "date": "2026-12-04",
   "changePct": -0.3,
   "close": 497.53,
   "closeDate": "2026-12-04"
  },
  "PNC": {
   "price": 212.82,
   "date": "2026-12-04",
   "changePct": -0.7,
   "close": 212.82,
   "closeDate": "2026-12-04"
  },
  "MTB": {
   "price": 206.98,
   "date": "2026-12-04",
   "changePct": -0.7,
   "close": 206.98,
   "closeDate": "2026-12-04"
  },
  "SO": {
   "price": 95.82,
   "date": "2026-12-04",
   "changePct": -0.3,
   "close": 95.82,
   "closeDate": "2026-12-04"
  },
  "WEC": {
   "price": 119.32,
   "date": "2026-12-04",
   "changePct": 0,
   "close": 119.32,
   "closeDate": "2026-12-04"
  },
  "TJX": {
   "price": 138.83,
   "date": "2026-12-04",
   "changePct": 0.9,
   "close": 138.83,
   "closeDate": "2026-12-04"
  },
  "ANET": {
   "price": 196.05,
   "date": "2026-12-04",
   "changePct": -2.5,
   "close": 196.05,
   "closeDate": "2026-12-04"
  },
  "GD": {
   "price": 377.11,
   "date": "2026-12-04",
   "changePct": 0.8,
   "close": 377.11,
   "closeDate": "2026-12-04"
  },
  "LMT": {
   "price": 627.11,
   "date": "2026-12-04",
   "changePct": 1.4,
   "close": 627.11,
   "closeDate": "2026-12-04"
  },
  "CB": {
   "price": 377.29,
   "date": "2026-12-04",
   "changePct": 0.9,
   "close": 377.29,
   "closeDate": "2026-12-04"
  },
  "GILD": {
   "price": 174.92,
   "date": "2026-12-04",
   "changePct": 1.8,
   "close": 174.92,
   "closeDate": "2026-12-04"
  },
  "BRK.B": {
   "price": 581.95,
   "date": "2026-12-04",
   "changePct": 1.3,
   "close": 581.95,
   "closeDate": "2026-12-04"
  },
  "TMO": {
   "price": 705.92,
   "date": "2026-12-04",
   "changePct": 1.6,
   "close": 705.92,
   "closeDate": "2026-12-04"
  },
  "ECL": {
   "price": 313.33,
   "date": "2026-12-04",
   "changePct": 0.3,
   "close": 313.33,
   "closeDate": "2026-12-04"
  },
  "RSG": {
   "price": 251.3,
   "date": "2026-12-04",
   "changePct": 1.7,
   "close": 251.3,
   "closeDate": "2026-12-04"
  },
  "CTAS": {
   "price": 222.38,
   "date": "2026-12-04",
   "changePct": 1.8,
   "close": 222.38,
   "closeDate": "2026-12-04"
  },
  "ORLY": {
   "price": 91.07,
   "date": "2026-12-04",
   "changePct": 0.2,
   "close": 91.07,
   "closeDate": "2026-12-04"
  },
  "ADP": {
   "price": 320.06,
   "date": "2026-12-04",
   "changePct": 1.5,
   "close": 320.06,
   "closeDate": "2026-12-04"
  },
  "FAST": {
   "price": 54.33,
   "date": "2026-12-04",
   "changePct": 1.3,
   "close": 54.33,
   "closeDate": "2026-12-04"
  },
  "VRT": {
   "price": 191.54,
   "date": "2026-12-04",
   "changePct": -6.8,
   "close": 191.54,
   "closeDate": "2026-12-04"
  },
  "CSCO": {
   "price": 109.46,
   "date": "2026-12-04",
   "changePct": 0.4,
   "close": 109.46,
   "closeDate": "2026-12-04"
  },
  "TEL": {
   "price": 216.61,
   "date": "2026-12-04",
   "changePct": 0.1,
   "close": 216.61,
   "closeDate": "2026-12-04"
  },
  "RMD": {
   "price": 239.68,
   "date": "2026-12-04",
   "changePct": 2,
   "close": 239.68,
   "closeDate": "2026-12-04"
  },
  "DG": {
   "price": 138.17,
   "date": "2026-12-04",
   "changePct": 3.1,
   "close": 138.17,
   "closeDate": "2026-12-04"
  },
  "ABNB": {
   "price": 180.46,
   "date": "2026-12-04",
   "changePct": -0.9,
   "close": 180.46,
   "closeDate": "2026-12-04"
  },
  "AMAT": {
   "price": 321.6,
   "date": "2026-12-04",
   "changePct": -6.5,
   "close": 321.6,
   "closeDate": "2026-12-04"
  },
  "PPL": {
   "price": 35.82,
   "date": "2026-12-04",
   "changePct": 0.2,
   "close": 35.82,
   "closeDate": "2026-12-04"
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
   "at": "2026-12-07T09:09:38Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7297.07,
   "date": "2026-12-04",
   "changePct": -1.5,
   "close": 7297.07,
   "closeDate": "2026-12-04",
   "at": "2026-12-07T09:09:38Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 219.78,
   "date": "2026-12-04",
   "changePct": -0.1,
   "close": 219.78,
   "closeDate": "2026-12-04",
   "at": "2026-12-07T09:09:38Z"
  }
 }
};
