// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-01",
 "quotes": {
  "103590": {
   "price": 59700,
   "date": "2026-12-01",
   "changePct": 2.9,
   "close": 59700,
   "closeDate": "2026-12-01"
  },
  "105560": {
   "price": 150100,
   "date": "2026-12-01",
   "changePct": 3.2,
   "close": 150100,
   "closeDate": "2026-12-01"
  },
  "138040": {
   "price": 133300,
   "date": "2026-12-01",
   "changePct": 2.5,
   "close": 133300,
   "closeDate": "2026-12-01"
  },
  "139130": {
   "price": 15980,
   "date": "2026-12-01",
   "changePct": 1.7,
   "close": 15980,
   "closeDate": "2026-12-01"
  },
  "175330": {
   "price": 24350,
   "date": "2026-12-01",
   "changePct": 0.6,
   "close": 24350,
   "closeDate": "2026-12-01"
  },
  "192820": {
   "price": 327000,
   "date": "2026-12-01",
   "changePct": 1.9,
   "close": 327000,
   "closeDate": "2026-12-01"
  },
  "207940": {
   "price": 1300000,
   "date": "2026-12-01",
   "changePct": -3,
   "close": 1300000,
   "closeDate": "2026-12-01"
  },
  "241560": {
   "price": 48900,
   "date": "2026-12-01",
   "changePct": -1.1,
   "close": 48900,
   "closeDate": "2026-12-01"
  },
  "267250": {
   "price": 129700,
   "date": "2026-12-01",
   "changePct": 2.6,
   "close": 129700,
   "closeDate": "2026-12-01"
  },
  "267260": {
   "price": 480000,
   "date": "2026-12-01",
   "changePct": 6,
   "close": 480000,
   "closeDate": "2026-12-01"
  },
  "267270": {
   "price": 87000,
   "date": "2026-12-01",
   "changePct": 1.8,
   "close": 87000,
   "closeDate": "2026-12-01"
  },
  "271560": {
   "price": 112300,
   "date": "2026-12-01",
   "changePct": -0.5,
   "close": 112300,
   "closeDate": "2026-12-01"
  },
  "298040": {
   "price": 1985000,
   "date": "2026-12-01",
   "changePct": 4.7,
   "close": 1985000,
   "closeDate": "2026-12-01"
  },
  "316140": {
   "price": 31300,
   "date": "2026-12-01",
   "changePct": 0.3,
   "close": 31300,
   "closeDate": "2026-12-01"
  },
  "323410": {
   "price": 23200,
   "date": "2026-12-01",
   "changePct": 2.7,
   "close": 23200,
   "closeDate": "2026-12-01"
  },
  "361610": {
   "price": 11390,
   "date": "2026-12-01",
   "changePct": 0.6,
   "close": 11390,
   "closeDate": "2026-12-01"
  },
  "402340": {
   "price": 805000,
   "date": "2026-12-01",
   "changePct": 4.5,
   "close": 805000,
   "closeDate": "2026-12-01"
  },
  "005930": {
   "price": 193200,
   "date": "2026-12-01",
   "changePct": 0.8,
   "close": 193200,
   "closeDate": "2026-12-01"
  },
  "055550": {
   "price": 87500,
   "date": "2026-12-01",
   "changePct": 2.5,
   "close": 87500,
   "closeDate": "2026-12-01"
  },
  "000810": {
   "price": 566000,
   "date": "2026-12-01",
   "changePct": 2,
   "close": 566000,
   "closeDate": "2026-12-01"
  },
  "012450": {
   "price": 689000,
   "date": "2026-12-01",
   "changePct": 1.5,
   "close": 689000,
   "closeDate": "2026-12-01"
  },
  "009540": {
   "price": 240000,
   "date": "2026-12-01",
   "changePct": 0.6,
   "close": 240000,
   "closeDate": "2026-12-01"
  },
  "068270": {
   "price": 222500,
   "date": "2026-12-01",
   "changePct": 0.5,
   "close": 222500,
   "closeDate": "2026-12-01"
  },
  "000270": {
   "price": 98700,
   "date": "2026-12-01",
   "changePct": -0.3,
   "close": 98700,
   "closeDate": "2026-12-01"
  },
  "032640": {
   "price": 14200,
   "date": "2026-12-01",
   "changePct": -1.3,
   "close": 14200,
   "closeDate": "2026-12-01"
  },
  "029780": {
   "price": 43550,
   "date": "2026-12-01",
   "changePct": 0.2,
   "close": 43550,
   "closeDate": "2026-12-01"
  },
  "035900": {
   "price": 49050,
   "date": "2026-12-01",
   "changePct": -6,
   "close": 49050,
   "closeDate": "2026-12-01"
  },
  "036570": {
   "price": 185300,
   "date": "2026-12-01",
   "changePct": -1.5,
   "close": 185300,
   "closeDate": "2026-12-01"
  },
  "035720": {
   "price": 31000,
   "date": "2026-12-01",
   "changePct": -1.6,
   "close": 31000,
   "closeDate": "2026-12-01"
  },
  "001040": {
   "price": 132200,
   "date": "2026-12-01",
   "changePct": -0.5,
   "close": 132200,
   "closeDate": "2026-12-01"
  },
  "012750": {
   "price": 103600,
   "date": "2026-12-01",
   "changePct": 1,
   "close": 103600,
   "closeDate": "2026-12-01"
  },
  "000660": {
   "price": 1260000,
   "date": "2026-12-01",
   "changePct": 1.9,
   "close": 1260000,
   "closeDate": "2026-12-01"
  },
  "086790": {
   "price": 121100,
   "date": "2026-12-01",
   "changePct": 2.1,
   "close": 121100,
   "closeDate": "2026-12-01"
  },
  "001120": {
   "price": 33450,
   "date": "2026-12-01",
   "changePct": -0.3,
   "close": 33450,
   "closeDate": "2026-12-01"
  },
  "005830": {
   "price": 164000,
   "date": "2026-12-01",
   "changePct": 0.2,
   "close": 164000,
   "closeDate": "2026-12-01"
  },
  "066570": {
   "price": 152700,
   "date": "2026-12-01",
   "changePct": -1.2,
   "close": 152700,
   "closeDate": "2026-12-01"
  },
  "086280": {
   "price": 204500,
   "date": "2026-12-01",
   "changePct": -3.3,
   "close": 204500,
   "closeDate": "2026-12-01"
  },
  "018260": {
   "price": 214500,
   "date": "2026-12-01",
   "changePct": 3.6,
   "close": 214500,
   "closeDate": "2026-12-01"
  },
  "005850": {
   "price": 40400,
   "date": "2026-12-01",
   "changePct": 0,
   "close": 40400,
   "closeDate": "2026-12-01"
  },
  "005490": {
   "price": 261000,
   "date": "2026-12-01",
   "changePct": 0.6,
   "close": 261000,
   "closeDate": "2026-12-01"
  },
  "035420": {
   "price": 164600,
   "date": "2026-12-01",
   "changePct": 0.2,
   "close": 164600,
   "closeDate": "2026-12-01"
  },
  "010120": {
   "price": 141300,
   "date": "2026-12-01",
   "changePct": 7.4,
   "close": 141300,
   "closeDate": "2026-12-01"
  },
  "030200": {
   "price": 43600,
   "date": "2026-12-01",
   "changePct": -0.9,
   "close": 43600,
   "closeDate": "2026-12-01"
  },
  "012330": {
   "price": 343000,
   "date": "2026-12-01",
   "changePct": -3.9,
   "close": 343000,
   "closeDate": "2026-12-01"
  },
  "047050": {
   "price": 48300,
   "date": "2026-12-01",
   "changePct": 0.6,
   "close": 48300,
   "closeDate": "2026-12-01"
  },
  "042700": {
   "price": 173400,
   "date": "2026-12-01",
   "changePct": 3.3,
   "close": 173400,
   "closeDate": "2026-12-01"
  },
  "064400": {
   "price": 76100,
   "date": "2026-12-01",
   "changePct": 1.9,
   "close": 76100,
   "closeDate": "2026-12-01"
  },
  "095340": {
   "price": 134300,
   "date": "2026-12-01",
   "changePct": -2.7,
   "close": 134300,
   "closeDate": "2026-12-01"
  },
  "000100": {
   "price": 80900,
   "date": "2026-12-01",
   "changePct": -1.3,
   "close": 80900,
   "closeDate": "2026-12-01"
  },
  "033780": {
   "price": 171500,
   "date": "2026-12-01",
   "changePct": -1.4,
   "close": 171500,
   "closeDate": "2026-12-01"
  },
  "009450": {
   "price": 63800,
   "date": "2026-12-01",
   "changePct": -3.6,
   "close": 63800,
   "closeDate": "2026-12-01"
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
   "price": 5284.58,
   "date": "2026-12-01",
   "changePct": 1.2,
   "close": 5284.58,
   "closeDate": "2026-12-01",
   "at": "2026-12-01T09:08:16Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7344.73,
   "date": "2026-11-30",
   "changePct": 0.6,
   "close": 7344.73,
   "closeDate": "2026-11-30",
   "at": "2026-12-01T09:08:16Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 217.7,
   "date": "2026-11-30",
   "changePct": -0.3,
   "close": 217.7,
   "closeDate": "2026-11-30",
   "at": "2026-12-01T09:08:16Z"
  }
 }
};
