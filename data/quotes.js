// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-24",
 "quotes": {
  "103590": {
   "price": 62400,
   "date": "2026-12-24",
   "changePct": 0,
   "close": 62400,
   "closeDate": "2026-12-24"
  },
  "105560": {
   "price": 143500,
   "date": "2026-12-24",
   "changePct": 0.6,
   "close": 143500,
   "closeDate": "2026-12-24"
  },
  "139130": {
   "price": 16320,
   "date": "2026-12-24",
   "changePct": 1.4,
   "close": 16320,
   "closeDate": "2026-12-24"
  },
  "175330": {
   "price": 24200,
   "date": "2026-12-24",
   "changePct": 1,
   "close": 24200,
   "closeDate": "2026-12-24"
  },
  "192820": {
   "price": 344000,
   "date": "2026-12-24",
   "changePct": -2.1,
   "close": 344000,
   "closeDate": "2026-12-24"
  },
  "207940": {
   "price": 1426000,
   "date": "2026-12-24",
   "changePct": -1,
   "close": 1426000,
   "closeDate": "2026-12-24"
  },
  "232140": {
   "price": 16540,
   "date": "2026-12-24",
   "changePct": 2,
   "close": 16540,
   "closeDate": "2026-12-24"
  },
  "241560": {
   "price": 48600,
   "date": "2026-12-24",
   "changePct": 0.4,
   "close": 48600,
   "closeDate": "2026-12-24"
  },
  "267250": {
   "price": 155500,
   "date": "2026-12-24",
   "changePct": 1.7,
   "close": 155500,
   "closeDate": "2026-12-24"
  },
  "267260": {
   "price": 552000,
   "date": "2026-12-24",
   "changePct": 0.4,
   "close": 552000,
   "closeDate": "2026-12-24"
  },
  "267270": {
   "price": 88700,
   "date": "2026-12-24",
   "changePct": -0.6,
   "close": 88700,
   "closeDate": "2026-12-24"
  },
  "271560": {
   "price": 116300,
   "date": "2026-12-24",
   "changePct": -1,
   "close": 116300,
   "closeDate": "2026-12-24"
  },
  "298040": {
   "price": 2196000,
   "date": "2026-12-24",
   "changePct": -0.6,
   "close": 2196000,
   "closeDate": "2026-12-24"
  },
  "316140": {
   "price": 30200,
   "date": "2026-12-24",
   "changePct": 0.5,
   "close": 30200,
   "closeDate": "2026-12-24"
  },
  "323410": {
   "price": 21800,
   "date": "2026-12-24",
   "changePct": -0.2,
   "close": 21800,
   "closeDate": "2026-12-24"
  },
  "356860": {
   "price": 44800,
   "date": "2026-12-24",
   "changePct": 1.8,
   "close": 44800,
   "closeDate": "2026-12-24"
  },
  "361610": {
   "price": 10790,
   "date": "2026-12-24",
   "changePct": -1.4,
   "close": 10790,
   "closeDate": "2026-12-24"
  },
  "402340": {
   "price": 714000,
   "date": "2026-12-24",
   "changePct": 2.9,
   "close": 714000,
   "closeDate": "2026-12-24"
  },
  "005930": {
   "price": 183700,
   "date": "2026-12-24",
   "changePct": 1.6,
   "close": 183700,
   "closeDate": "2026-12-24"
  },
  "055550": {
   "price": 86000,
   "date": "2026-12-24",
   "changePct": 0.4,
   "close": 86000,
   "closeDate": "2026-12-24"
  },
  "000810": {
   "price": 598000,
   "date": "2026-12-24",
   "changePct": -0.2,
   "close": 598000,
   "closeDate": "2026-12-24"
  },
  "012450": {
   "price": 737000,
   "date": "2026-12-24",
   "changePct": -0.7,
   "close": 737000,
   "closeDate": "2026-12-24"
  },
  "009540": {
   "price": 271500,
   "date": "2026-12-24",
   "changePct": -0.7,
   "close": 271500,
   "closeDate": "2026-12-24"
  },
  "068270": {
   "price": 212000,
   "date": "2026-12-24",
   "changePct": -1.9,
   "close": 212000,
   "closeDate": "2026-12-24"
  },
  "000270": {
   "price": 111500,
   "date": "2026-12-24",
   "changePct": 1.5,
   "close": 111500,
   "closeDate": "2026-12-24"
  },
  "032640": {
   "price": 15060,
   "date": "2026-12-24",
   "changePct": 0.5,
   "close": 15060,
   "closeDate": "2026-12-24"
  },
  "029780": {
   "price": 44450,
   "date": "2026-12-24",
   "changePct": -0.9,
   "close": 44450,
   "closeDate": "2026-12-24"
  },
  "035900": {
   "price": 46950,
   "date": "2026-12-24",
   "changePct": -0.3,
   "close": 46950,
   "closeDate": "2026-12-24"
  },
  "036570": {
   "price": 183300,
   "date": "2026-12-24",
   "changePct": -0.8,
   "close": 183300,
   "closeDate": "2026-12-24"
  },
  "035720": {
   "price": 30900,
   "date": "2026-12-24",
   "changePct": 0.7,
   "close": 30900,
   "closeDate": "2026-12-24"
  },
  "001040": {
   "price": 124400,
   "date": "2026-12-24",
   "changePct": -0.1,
   "close": 124400,
   "closeDate": "2026-12-24"
  },
  "012750": {
   "price": 99500,
   "date": "2026-12-24",
   "changePct": 0.2,
   "close": 99500,
   "closeDate": "2026-12-24"
  },
  "000660": {
   "price": 1178000,
   "date": "2026-12-24",
   "changePct": 0.1,
   "close": 1178000,
   "closeDate": "2026-12-24"
  },
  "086790": {
   "price": 113600,
   "date": "2026-12-24",
   "changePct": 0.7,
   "close": 113600,
   "closeDate": "2026-12-24"
  },
  "001120": {
   "price": 34000,
   "date": "2026-12-24",
   "changePct": 0,
   "close": 34000,
   "closeDate": "2026-12-24"
  },
  "005830": {
   "price": 175000,
   "date": "2026-12-24",
   "changePct": -0.8,
   "close": 175000,
   "closeDate": "2026-12-24"
  },
  "066570": {
   "price": 177800,
   "date": "2026-12-24",
   "changePct": 5.5,
   "close": 177800,
   "closeDate": "2026-12-24"
  },
  "086280": {
   "price": 235000,
   "date": "2026-12-24",
   "changePct": 1.5,
   "close": 235000,
   "closeDate": "2026-12-24"
  },
  "018260": {
   "price": 306000,
   "date": "2026-12-24",
   "changePct": 5.5,
   "close": 306000,
   "closeDate": "2026-12-24"
  },
  "005850": {
   "price": 52700,
   "date": "2026-12-24",
   "changePct": 0.8,
   "close": 52700,
   "closeDate": "2026-12-24"
  },
  "005490": {
   "price": 278000,
   "date": "2026-12-24",
   "changePct": -0.4,
   "close": 278000,
   "closeDate": "2026-12-24"
  },
  "035420": {
   "price": 158500,
   "date": "2026-12-24",
   "changePct": 1.1,
   "close": 158500,
   "closeDate": "2026-12-24"
  },
  "010120": {
   "price": 156100,
   "date": "2026-12-24",
   "changePct": 0.3,
   "close": 156100,
   "closeDate": "2026-12-24"
  },
  "030200": {
   "price": 47650,
   "date": "2026-12-24",
   "changePct": 0.7,
   "close": 47650,
   "closeDate": "2026-12-24"
  },
  "012330": {
   "price": 460500,
   "date": "2026-12-24",
   "changePct": 3.6,
   "close": 460500,
   "closeDate": "2026-12-24"
  },
  "047050": {
   "price": 53300,
   "date": "2026-12-24",
   "changePct": -2.6,
   "close": 53300,
   "closeDate": "2026-12-24"
  },
  "042700": {
   "price": 165100,
   "date": "2026-12-24",
   "changePct": -1.8,
   "close": 165100,
   "closeDate": "2026-12-24"
  },
  "064400": {
   "price": 104800,
   "date": "2026-12-24",
   "changePct": 7,
   "close": 104800,
   "closeDate": "2026-12-24"
  },
  "095340": {
   "price": 109800,
   "date": "2026-12-24",
   "changePct": -0.7,
   "close": 109800,
   "closeDate": "2026-12-24"
  },
  "009450": {
   "price": 66100,
   "date": "2026-12-24",
   "changePct": -0.2,
   "close": 66100,
   "closeDate": "2026-12-24"
  },
  "096770": {
   "price": 92300,
   "date": "2026-12-24",
   "changePct": -1.5,
   "close": 92300,
   "closeDate": "2026-12-24"
  },
  "016360": {
   "price": 81700,
   "date": "2026-12-24",
   "changePct": 1.4,
   "close": 81700,
   "closeDate": "2026-12-24"
  },
  "MSFT": {
   "price": 460.21,
   "date": "2026-12-23",
   "changePct": 0.3,
   "close": 460.21,
   "closeDate": "2026-12-23"
  },
  "V": {
   "price": 440.76,
   "date": "2026-12-23",
   "changePct": 0.5,
   "close": 440.76,
   "closeDate": "2026-12-23"
  },
  "MA": {
   "price": 673.37,
   "date": "2026-12-23",
   "changePct": 0.5,
   "close": 673.37,
   "closeDate": "2026-12-23"
  },
  "GOOGL": {
   "price": 289.42,
   "date": "2026-12-23",
   "changePct": -0.2,
   "close": 289.42,
   "closeDate": "2026-12-23"
  },
  "META": {
   "price": 730.22,
   "date": "2026-12-23",
   "changePct": -0.2,
   "close": 730.22,
   "closeDate": "2026-12-23"
  },
  "AVGO": {
   "price": 399.65,
   "date": "2026-12-23",
   "changePct": 2.8,
   "close": 399.65,
   "closeDate": "2026-12-23"
  },
  "TSM": {
   "price": 349.85,
   "date": "2026-12-23",
   "changePct": 0.8,
   "close": 349.85,
   "closeDate": "2026-12-23"
  },
  "GM": {
   "price": 90.61,
   "date": "2026-12-23",
   "changePct": 1.5,
   "close": 90.61,
   "closeDate": "2026-12-23"
  },
  "VZ": {
   "price": 50.86,
   "date": "2026-12-23",
   "changePct": 0.9,
   "close": 50.86,
   "closeDate": "2026-12-23"
  },
  "C": {
   "price": 111.48,
   "date": "2026-12-23",
   "changePct": 1,
   "close": 111.48,
   "closeDate": "2026-12-23"
  },
  "DUK": {
   "price": 127.59,
   "date": "2026-12-23",
   "changePct": 0.6,
   "close": 127.59,
   "closeDate": "2026-12-23"
  },
  "KO": {
   "price": 93.59,
   "date": "2026-12-23",
   "changePct": 0.3,
   "close": 93.59,
   "closeDate": "2026-12-23"
  },
  "JNJ": {
   "price": 256.17,
   "date": "2026-12-23",
   "changePct": 0.7,
   "close": 256.17,
   "closeDate": "2026-12-23"
  },
  "LLY": {
   "price": 1329.23,
   "date": "2026-12-23",
   "changePct": 0.6,
   "close": 1329.23,
   "closeDate": "2026-12-23"
  },
  "CI": {
   "price": 262.76,
   "date": "2026-12-23",
   "changePct": 0.4,
   "close": 262.76,
   "closeDate": "2026-12-23"
  },
  "TSLA": {
   "price": 394.02,
   "date": "2026-12-23",
   "changePct": 0.5,
   "close": 394.02,
   "closeDate": "2026-12-23"
  },
  "AAPL": {
   "price": 342.43,
   "date": "2026-12-23",
   "changePct": 0.3,
   "close": 342.43,
   "closeDate": "2026-12-23"
  },
  "MU": {
   "price": 771.03,
   "date": "2026-12-23",
   "changePct": -0.4,
   "close": 771.03,
   "closeDate": "2026-12-23"
  },
  "MDT": {
   "price": 93.34,
   "date": "2026-12-23",
   "changePct": 0.3,
   "close": 93.34,
   "closeDate": "2026-12-23"
  },
  "IREN": {
   "price": 12.65,
   "date": "2026-12-23",
   "changePct": 2.5,
   "close": 12.65,
   "closeDate": "2026-12-23"
  },
  "DVN": {
   "price": 42.86,
   "date": "2026-12-23",
   "changePct": 0.3,
   "close": 42.86,
   "closeDate": "2026-12-23"
  },
  "GS": {
   "price": 815.61,
   "date": "2026-12-23",
   "changePct": 0.5,
   "close": 815.61,
   "closeDate": "2026-12-23"
  },
  "AMP": {
   "price": 478.6,
   "date": "2026-12-23",
   "changePct": 0.5,
   "close": 478.6,
   "closeDate": "2026-12-23"
  },
  "PNC": {
   "price": 201.47,
   "date": "2026-12-23",
   "changePct": 0.7,
   "close": 201.47,
   "closeDate": "2026-12-23"
  },
  "MTB": {
   "price": 190.53,
   "date": "2026-12-23",
   "changePct": 0.7,
   "close": 190.53,
   "closeDate": "2026-12-23"
  },
  "SO": {
   "price": 93.43,
   "date": "2026-12-23",
   "changePct": 0.7,
   "close": 93.43,
   "closeDate": "2026-12-23"
  },
  "WEC": {
   "price": 116.63,
   "date": "2026-12-23",
   "changePct": 0.7,
   "close": 116.63,
   "closeDate": "2026-12-23"
  },
  "TJX": {
   "price": 138.94,
   "date": "2026-12-23",
   "changePct": 1,
   "close": 138.94,
   "closeDate": "2026-12-23"
  },
  "ANET": {
   "price": 231.83,
   "date": "2026-12-23",
   "changePct": 2.4,
   "close": 231.83,
   "closeDate": "2026-12-23"
  },
  "GD": {
   "price": 379.17,
   "date": "2026-12-23",
   "changePct": 0.2,
   "close": 379.17,
   "closeDate": "2026-12-23"
  },
  "LMT": {
   "price": 620.56,
   "date": "2026-12-23",
   "changePct": 0.9,
   "close": 620.56,
   "closeDate": "2026-12-23"
  },
  "CB": {
   "price": 360.47,
   "date": "2026-12-23",
   "changePct": 0.4,
   "close": 360.47,
   "closeDate": "2026-12-23"
  },
  "BRK.B": {
   "price": 585.42,
   "date": "2026-12-23",
   "changePct": 0.2,
   "close": 585.42,
   "closeDate": "2026-12-23"
  },
  "RSG": {
   "price": 246.42,
   "date": "2026-12-23",
   "changePct": 0.6,
   "close": 246.42,
   "closeDate": "2026-12-23"
  },
  "CTAS": {
   "price": 225.12,
   "date": "2026-12-23",
   "changePct": 0.4,
   "close": 225.12,
   "closeDate": "2026-12-23"
  },
  "ADP": {
   "price": 312.5,
   "date": "2026-12-23",
   "changePct": 0,
   "close": 312.5,
   "closeDate": "2026-12-23"
  },
  "FAST": {
   "price": 52.06,
   "date": "2026-12-23",
   "changePct": 1.6,
   "close": 52.06,
   "closeDate": "2026-12-23"
  },
  "VRT": {
   "price": 186.97,
   "date": "2026-12-23",
   "changePct": 2.9,
   "close": 186.97,
   "closeDate": "2026-12-23"
  },
  "CSCO": {
   "price": 131.09,
   "date": "2026-12-23",
   "changePct": 0.4,
   "close": 131.09,
   "closeDate": "2026-12-23"
  },
  "TEL": {
   "price": 218.13,
   "date": "2026-12-23",
   "changePct": 0.8,
   "close": 218.13,
   "closeDate": "2026-12-23"
  },
  "RMD": {
   "price": 241.81,
   "date": "2026-12-23",
   "changePct": 1.3,
   "close": 241.81,
   "closeDate": "2026-12-23"
  },
  "DG": {
   "price": 140.65,
   "date": "2026-12-23",
   "changePct": 0.1,
   "close": 140.65,
   "closeDate": "2026-12-23"
  },
  "ABNB": {
   "price": 183.6,
   "date": "2026-12-23",
   "changePct": -0.5,
   "close": 183.6,
   "closeDate": "2026-12-23"
  },
  "AMAT": {
   "price": 302.12,
   "date": "2026-12-23",
   "changePct": 0.7,
   "close": 302.12,
   "closeDate": "2026-12-23"
  },
  "WM": {
   "price": 238.9,
   "date": "2026-12-23",
   "changePct": 0.5,
   "close": 238.9,
   "closeDate": "2026-12-23"
  },
  "LYV": {
   "price": 195.89,
   "date": "2026-12-23",
   "changePct": 0.8,
   "close": 195.89,
   "closeDate": "2026-12-23"
  },
  "MEDP": {
   "price": 640.95,
   "date": "2026-12-23",
   "changePct": -0.4,
   "close": 640.95,
   "closeDate": "2026-12-23"
  },
  "T": {
   "price": 24.18,
   "date": "2026-12-23",
   "changePct": 1,
   "close": 24.18,
   "closeDate": "2026-12-23"
  },
  "SSNC": {
   "price": 80.92,
   "date": "2026-12-23",
   "changePct": 0,
   "close": 80.92,
   "closeDate": "2026-12-23"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5246.43,
   "date": "2026-12-24",
   "changePct": 0.4,
   "close": 5246.43,
   "closeDate": "2026-12-24",
   "at": "2026-12-24T09:12:54Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7378.44,
   "date": "2026-12-23",
   "changePct": 0.8,
   "close": 7378.44,
   "closeDate": "2026-12-23",
   "at": "2026-12-24T09:12:54Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 216.06,
   "date": "2026-12-23",
   "changePct": 0.7,
   "close": 216.06,
   "closeDate": "2026-12-23",
   "at": "2026-12-24T09:12:54Z"
  }
 }
};
