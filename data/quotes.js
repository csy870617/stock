// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-11-30",
 "quotes": {
  "103590": {
   "price": 58000,
   "date": "2026-11-30",
   "changePct": 8,
   "close": 58000,
   "closeDate": "2026-11-30"
  },
  "105560": {
   "price": 145400,
   "date": "2026-11-30",
   "changePct": 0.3,
   "close": 145400,
   "closeDate": "2026-11-30"
  },
  "138040": {
   "price": 130100,
   "date": "2026-11-30",
   "changePct": 4.2,
   "close": 130100,
   "closeDate": "2026-11-30"
  },
  "139130": {
   "price": 15710,
   "date": "2026-11-30",
   "changePct": 2.2,
   "close": 15710,
   "closeDate": "2026-11-30"
  },
  "175330": {
   "price": 24200,
   "date": "2026-11-30",
   "changePct": 0,
   "close": 24200,
   "closeDate": "2026-11-30"
  },
  "192820": {
   "price": 321000,
   "date": "2026-11-30",
   "changePct": 1.9,
   "close": 321000,
   "closeDate": "2026-11-30"
  },
  "207940": {
   "price": 1340000,
   "date": "2026-11-30",
   "changePct": -0.8,
   "close": 1340000,
   "closeDate": "2026-11-30"
  },
  "241560": {
   "price": 49450,
   "date": "2026-11-30",
   "changePct": 1.1,
   "close": 49450,
   "closeDate": "2026-11-30"
  },
  "267250": {
   "price": 126400,
   "date": "2026-11-30",
   "changePct": 6.5,
   "close": 126400,
   "closeDate": "2026-11-30"
  },
  "267260": {
   "price": 453000,
   "date": "2026-11-30",
   "changePct": 8.2,
   "close": 453000,
   "closeDate": "2026-11-30"
  },
  "267270": {
   "price": 85500,
   "date": "2026-11-30",
   "changePct": 6.5,
   "close": 85500,
   "closeDate": "2026-11-30"
  },
  "271560": {
   "price": 112900,
   "date": "2026-11-30",
   "changePct": -1.7,
   "close": 112900,
   "closeDate": "2026-11-30"
  },
  "298040": {
   "price": 1895000,
   "date": "2026-11-30",
   "changePct": 9.9,
   "close": 1895000,
   "closeDate": "2026-11-30"
  },
  "316140": {
   "price": 31200,
   "date": "2026-11-30",
   "changePct": 0.3,
   "close": 31200,
   "closeDate": "2026-11-30"
  },
  "323410": {
   "price": 22600,
   "date": "2026-11-30",
   "changePct": 0.4,
   "close": 22600,
   "closeDate": "2026-11-30"
  },
  "361610": {
   "price": 11320,
   "date": "2026-11-30",
   "changePct": 0.4,
   "close": 11320,
   "closeDate": "2026-11-30"
  },
  "402340": {
   "price": 770000,
   "date": "2026-11-30",
   "changePct": 12.1,
   "close": 770000,
   "closeDate": "2026-11-30"
  },
  "005930": {
   "price": 191700,
   "date": "2026-11-30",
   "changePct": 7,
   "close": 191700,
   "closeDate": "2026-11-30"
  },
  "055550": {
   "price": 85400,
   "date": "2026-11-30",
   "changePct": 1.8,
   "close": 85400,
   "closeDate": "2026-11-30"
  },
  "000810": {
   "price": 555000,
   "date": "2026-11-30",
   "changePct": 5.9,
   "close": 555000,
   "closeDate": "2026-11-30"
  },
  "012450": {
   "price": 679000,
   "date": "2026-11-30",
   "changePct": 2.4,
   "close": 679000,
   "closeDate": "2026-11-30"
  },
  "009540": {
   "price": 238500,
   "date": "2026-11-30",
   "changePct": 3.5,
   "close": 238500,
   "closeDate": "2026-11-30"
  },
  "068270": {
   "price": 221500,
   "date": "2026-11-30",
   "changePct": 0.2,
   "close": 221500,
   "closeDate": "2026-11-30"
  },
  "000270": {
   "price": 99000,
   "date": "2026-11-30",
   "changePct": 4.5,
   "close": 99000,
   "closeDate": "2026-11-30"
  },
  "032640": {
   "price": 14380,
   "date": "2026-11-30",
   "changePct": -1.8,
   "close": 14380,
   "closeDate": "2026-11-30"
  },
  "029780": {
   "price": 43450,
   "date": "2026-11-30",
   "changePct": 4.1,
   "close": 43450,
   "closeDate": "2026-11-30"
  },
  "035900": {
   "price": 52200,
   "date": "2026-11-30",
   "changePct": 4.2,
   "close": 52200,
   "closeDate": "2026-11-30"
  },
  "036570": {
   "price": 188200,
   "date": "2026-11-30",
   "changePct": -0.4,
   "close": 188200,
   "closeDate": "2026-11-30"
  },
  "035720": {
   "price": 31500,
   "date": "2026-11-30",
   "changePct": 1.4,
   "close": 31500,
   "closeDate": "2026-11-30"
  },
  "001040": {
   "price": 132900,
   "date": "2026-11-30",
   "changePct": 2.5,
   "close": 132900,
   "closeDate": "2026-11-30"
  },
  "012750": {
   "price": 102600,
   "date": "2026-11-30",
   "changePct": 0.4,
   "close": 102600,
   "closeDate": "2026-11-30"
  },
  "000660": {
   "price": 1237000,
   "date": "2026-11-30",
   "changePct": 11.4,
   "close": 1237000,
   "closeDate": "2026-11-30"
  },
  "086790": {
   "price": 118600,
   "date": "2026-11-30",
   "changePct": 0.3,
   "close": 118600,
   "closeDate": "2026-11-30"
  },
  "001120": {
   "price": 33550,
   "date": "2026-11-30",
   "changePct": 2.8,
   "close": 33550,
   "closeDate": "2026-11-30"
  },
  "005830": {
   "price": 163600,
   "date": "2026-11-30",
   "changePct": 1.8,
   "close": 163600,
   "closeDate": "2026-11-30"
  },
  "066570": {
   "price": 154500,
   "date": "2026-11-30",
   "changePct": 6.7,
   "close": 154500,
   "closeDate": "2026-11-30"
  },
  "086280": {
   "price": 211500,
   "date": "2026-11-30",
   "changePct": 4.4,
   "close": 211500,
   "closeDate": "2026-11-30"
  },
  "018260": {
   "price": 207000,
   "date": "2026-11-30",
   "changePct": 2.7,
   "close": 207000,
   "closeDate": "2026-11-30"
  },
  "005850": {
   "price": 40400,
   "date": "2026-11-30",
   "changePct": 3.1,
   "close": 40400,
   "closeDate": "2026-11-30"
  },
  "005490": {
   "price": 259500,
   "date": "2026-11-30",
   "changePct": 0.4,
   "close": 259500,
   "closeDate": "2026-11-30"
  },
  "035420": {
   "price": 164200,
   "date": "2026-11-30",
   "changePct": 0.5,
   "close": 164200,
   "closeDate": "2026-11-30"
  },
  "010120": {
   "price": 131600,
   "date": "2026-11-30",
   "changePct": 8.1,
   "close": 131600,
   "closeDate": "2026-11-30"
  },
  "030200": {
   "price": 44000,
   "date": "2026-11-30",
   "changePct": -1.5,
   "close": 44000,
   "closeDate": "2026-11-30"
  },
  "012330": {
   "price": 357000,
   "date": "2026-11-30",
   "changePct": 5.3,
   "close": 357000,
   "closeDate": "2026-11-30"
  },
  "047050": {
   "price": 48000,
   "date": "2026-11-30",
   "changePct": 0.5,
   "close": 48000,
   "closeDate": "2026-11-30"
  },
  "042700": {
   "price": 167900,
   "date": "2026-11-30",
   "changePct": 4.2,
   "close": 167900,
   "closeDate": "2026-11-30"
  },
  "064400": {
   "price": 74700,
   "date": "2026-11-30",
   "changePct": 3.8,
   "close": 74700,
   "closeDate": "2026-11-30"
  },
  "095340": {
   "price": 138000,
   "date": "2026-11-30",
   "changePct": 9.1,
   "close": 138000,
   "closeDate": "2026-11-30"
  },
  "000100": {
   "price": 82000,
   "date": "2026-11-30",
   "changePct": -1.4,
   "close": 82000,
   "closeDate": "2026-11-30"
  },
  "033780": {
   "price": 173900,
   "date": "2026-11-30",
   "changePct": -1.3,
   "close": 173900,
   "closeDate": "2026-11-30"
  },
  "009450": {
   "price": 66200,
   "date": "2026-11-30",
   "changePct": 6.1,
   "close": 66200,
   "closeDate": "2026-11-30"
  },
  "MSFT": {
   "price": 487.2,
   "date": "2026-11-30",
   "changePct": -1.1,
   "close": 487.2,
   "closeDate": "2026-11-30"
  },
  "V": {
   "price": 428.75,
   "date": "2026-11-30",
   "changePct": -0.2,
   "close": 428.75,
   "closeDate": "2026-11-30"
  },
  "MA": {
   "price": 663.77,
   "date": "2026-11-30",
   "changePct": -0.5,
   "close": 663.77,
   "closeDate": "2026-11-30"
  },
  "GOOGL": {
   "price": 295.16,
   "date": "2026-11-30",
   "changePct": 7.3,
   "close": 295.16,
   "closeDate": "2026-11-30"
  },
  "NVDA": {
   "price": 152.55,
   "date": "2026-11-30",
   "changePct": 1.4,
   "close": 152.55,
   "closeDate": "2026-11-30"
  },
  "META": {
   "price": 633.47,
   "date": "2026-11-30",
   "changePct": 0.7,
   "close": 633.47,
   "closeDate": "2026-11-30"
  },
  "AVGO": {
   "price": 324.3,
   "date": "2026-11-30",
   "changePct": 3.8,
   "close": 324.3,
   "closeDate": "2026-11-30"
  },
  "TSM": {
   "price": 365.37,
   "date": "2026-11-30",
   "changePct": 3.4,
   "close": 365.37,
   "closeDate": "2026-11-30"
  },
  "UBER": {
   "price": 65.84,
   "date": "2026-11-30",
   "changePct": -1.2,
   "close": 65.84,
   "closeDate": "2026-11-30"
  },
  "GM": {
   "price": 84.43,
   "date": "2026-11-30",
   "changePct": -0.9,
   "close": 84.43,
   "closeDate": "2026-11-30"
  },
  "VZ": {
   "price": 47.25,
   "date": "2026-11-30",
   "changePct": -0.6,
   "close": 47.25,
   "closeDate": "2026-11-30"
  },
  "C": {
   "price": 117.12,
   "date": "2026-11-30",
   "changePct": 1.3,
   "close": 117.12,
   "closeDate": "2026-11-30"
  },
  "DUK": {
   "price": 130.88,
   "date": "2026-11-30",
   "changePct": -0.8,
   "close": 130.88,
   "closeDate": "2026-11-30"
  },
  "KO": {
   "price": 95.94,
   "date": "2026-11-30",
   "changePct": -1.5,
   "close": 95.94,
   "closeDate": "2026-11-30"
  },
  "JNJ": {
   "price": 270.96,
   "date": "2026-11-30",
   "changePct": -1.7,
   "close": 270.96,
   "closeDate": "2026-11-30"
  },
  "LLY": {
   "price": 1394.32,
   "date": "2026-11-30",
   "changePct": 0.1,
   "close": 1394.32,
   "closeDate": "2026-11-30"
  },
  "CI": {
   "price": 271.29,
   "date": "2026-11-30",
   "changePct": -0.3,
   "close": 271.29,
   "closeDate": "2026-11-30"
  },
  "TSLA": {
   "price": 413.73,
   "date": "2026-11-30",
   "changePct": 3.4,
   "close": 413.73,
   "closeDate": "2026-11-30"
  },
  "AAPL": {
   "price": 354,
   "date": "2026-11-30",
   "changePct": -1.3,
   "close": 354,
   "closeDate": "2026-11-30"
  },
  "MU": {
   "price": 690.46,
   "date": "2026-11-30",
   "changePct": 6.7,
   "close": 690.46,
   "closeDate": "2026-11-30"
  },
  "MDT": {
   "price": 94.74,
   "date": "2026-11-30",
   "changePct": -0.7,
   "close": 94.74,
   "closeDate": "2026-11-30"
  },
  "IREN": {
   "price": 14.89,
   "date": "2026-11-30",
   "changePct": 9.4,
   "close": 14.89,
   "closeDate": "2026-11-30"
  },
  "DVN": {
   "price": 43.93,
   "date": "2026-11-30",
   "changePct": 2.5,
   "close": 43.93,
   "closeDate": "2026-11-30"
  },
  "GS": {
   "price": 830.53,
   "date": "2026-11-30",
   "changePct": 2.2,
   "close": 830.53,
   "closeDate": "2026-11-30"
  },
  "AMP": {
   "price": 504.38,
   "date": "2026-11-30",
   "changePct": -0.5,
   "close": 504.38,
   "closeDate": "2026-11-30"
  },
  "PNC": {
   "price": 220.03,
   "date": "2026-11-30",
   "changePct": -1.2,
   "close": 220.03,
   "closeDate": "2026-11-30"
  },
  "MTB": {
   "price": 214.12,
   "date": "2026-11-30",
   "changePct": -1.3,
   "close": 214.12,
   "closeDate": "2026-11-30"
  },
  "SO": {
   "price": 94.4,
   "date": "2026-11-30",
   "changePct": -0.7,
   "close": 94.4,
   "closeDate": "2026-11-30"
  },
  "WEC": {
   "price": 117.89,
   "date": "2026-11-30",
   "changePct": -1,
   "close": 117.89,
   "closeDate": "2026-11-30"
  },
  "TJX": {
   "price": 138.75,
   "date": "2026-11-30",
   "changePct": -3.5,
   "close": 138.75,
   "closeDate": "2026-11-30"
  },
  "ANET": {
   "price": 182.13,
   "date": "2026-11-30",
   "changePct": 4.2,
   "close": 182.13,
   "closeDate": "2026-11-30"
  },
  "GD": {
   "price": 363.08,
   "date": "2026-11-30",
   "changePct": -0.1,
   "close": 363.08,
   "closeDate": "2026-11-30"
  },
  "LMT": {
   "price": 610.65,
   "date": "2026-11-30",
   "changePct": 0.8,
   "close": 610.65,
   "closeDate": "2026-11-30"
  },
  "CB": {
   "price": 377.24,
   "date": "2026-11-30",
   "changePct": -1,
   "close": 377.24,
   "closeDate": "2026-11-30"
  },
  "GILD": {
   "price": 175.06,
   "date": "2026-11-30",
   "changePct": -1.1,
   "close": 175.06,
   "closeDate": "2026-11-30"
  },
  "BRK.B": {
   "price": 574.12,
   "date": "2026-11-30",
   "changePct": -1.1,
   "close": 574.12,
   "closeDate": "2026-11-30"
  },
  "TMO": {
   "price": 687.9,
   "date": "2026-11-30",
   "changePct": 0.7,
   "close": 687.9,
   "closeDate": "2026-11-30"
  },
  "ECL": {
   "price": 309.72,
   "date": "2026-11-30",
   "changePct": -0.6,
   "close": 309.72,
   "closeDate": "2026-11-30"
  },
  "RSG": {
   "price": 251.73,
   "date": "2026-11-30",
   "changePct": -0.6,
   "close": 251.73,
   "closeDate": "2026-11-30"
  },
  "CTAS": {
   "price": 225.8,
   "date": "2026-11-30",
   "changePct": -1.2,
   "close": 225.8,
   "closeDate": "2026-11-30"
  },
  "ORLY": {
   "price": 94.6,
   "date": "2026-11-30",
   "changePct": -1.7,
   "close": 94.6,
   "closeDate": "2026-11-30"
  },
  "ADP": {
   "price": 315.16,
   "date": "2026-11-30",
   "changePct": -1.3,
   "close": 315.16,
   "closeDate": "2026-11-30"
  },
  "FAST": {
   "price": 52.86,
   "date": "2026-11-30",
   "changePct": -1,
   "close": 52.86,
   "closeDate": "2026-11-30"
  },
  "VRT": {
   "price": 187.74,
   "date": "2026-11-30",
   "changePct": 5.1,
   "close": 187.74,
   "closeDate": "2026-11-30"
  },
  "CSCO": {
   "price": 98.13,
   "date": "2026-11-30",
   "changePct": 1.1,
   "close": 98.13,
   "closeDate": "2026-11-30"
  },
  "TEL": {
   "price": 214.74,
   "date": "2026-11-30",
   "changePct": -1.4,
   "close": 214.74,
   "closeDate": "2026-11-30"
  },
  "RMD": {
   "price": 239.2,
   "date": "2026-11-30",
   "changePct": -1.5,
   "close": 239.2,
   "closeDate": "2026-11-30"
  },
  "DG": {
   "price": 137.97,
   "date": "2026-11-30",
   "changePct": -0.6,
   "close": 137.97,
   "closeDate": "2026-11-30"
  },
  "DXCM": {
   "price": 82.51,
   "date": "2026-11-30",
   "changePct": -3.1,
   "close": 82.51,
   "closeDate": "2026-11-30"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5221.17,
   "date": "2026-11-30",
   "changePct": 6.2,
   "close": 5221.17,
   "closeDate": "2026-11-30",
   "at": "2026-11-30T22:43:01Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7344.73,
   "date": "2026-11-30",
   "changePct": 0.6,
   "close": 7344.73,
   "closeDate": "2026-11-30",
   "at": "2026-11-30T22:43:01Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 217.7,
   "date": "2026-11-30",
   "changePct": -0.3,
   "close": 217.7,
   "closeDate": "2026-11-30",
   "at": "2026-11-30T22:43:01Z"
  }
 }
};
