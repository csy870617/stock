// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-19",
 "quotes": {
  "103590": {
   "price": 62600,
   "date": "2026-12-18",
   "changePct": -3.1,
   "close": 62600,
   "closeDate": "2026-12-18"
  },
  "105560": {
   "price": 137500,
   "date": "2026-12-18",
   "changePct": 0.1,
   "close": 137500,
   "closeDate": "2026-12-18"
  },
  "139130": {
   "price": 14950,
   "date": "2026-12-18",
   "changePct": 0.4,
   "close": 14950,
   "closeDate": "2026-12-18"
  },
  "175330": {
   "price": 22900,
   "date": "2026-12-18",
   "changePct": 0.9,
   "close": 22900,
   "closeDate": "2026-12-18"
  },
  "192820": {
   "price": 348000,
   "date": "2026-12-18",
   "changePct": -1.3,
   "close": 348000,
   "closeDate": "2026-12-18"
  },
  "207940": {
   "price": 1377000,
   "date": "2026-12-18",
   "changePct": -2,
   "close": 1377000,
   "closeDate": "2026-12-18"
  },
  "232140": {
   "price": 16420,
   "date": "2026-12-18",
   "changePct": -3.2,
   "close": 16420,
   "closeDate": "2026-12-18"
  },
  "241560": {
   "price": 46000,
   "date": "2026-12-18",
   "changePct": -1.3,
   "close": 46000,
   "closeDate": "2026-12-18"
  },
  "267250": {
   "price": 145100,
   "date": "2026-12-18",
   "changePct": -1.8,
   "close": 145100,
   "closeDate": "2026-12-18"
  },
  "267260": {
   "price": 549000,
   "date": "2026-12-18",
   "changePct": -0.4,
   "close": 549000,
   "closeDate": "2026-12-18"
  },
  "267270": {
   "price": 86000,
   "date": "2026-12-18",
   "changePct": -1.8,
   "close": 86000,
   "closeDate": "2026-12-18"
  },
  "271560": {
   "price": 115900,
   "date": "2026-12-18",
   "changePct": -0.6,
   "close": 115900,
   "closeDate": "2026-12-18"
  },
  "298040": {
   "price": 2189000,
   "date": "2026-12-18",
   "changePct": 0,
   "close": 2189000,
   "closeDate": "2026-12-18"
  },
  "316140": {
   "price": 28950,
   "date": "2026-12-18",
   "changePct": 0.3,
   "close": 28950,
   "closeDate": "2026-12-18"
  },
  "323410": {
   "price": 21400,
   "date": "2026-12-18",
   "changePct": 0.9,
   "close": 21400,
   "closeDate": "2026-12-18"
  },
  "356860": {
   "price": 45000,
   "date": "2026-12-18",
   "changePct": -0.6,
   "close": 45000,
   "closeDate": "2026-12-18"
  },
  "361610": {
   "price": 10870,
   "date": "2026-12-18",
   "changePct": 1.2,
   "close": 10870,
   "closeDate": "2026-12-18"
  },
  "402340": {
   "price": 712000,
   "date": "2026-12-18",
   "changePct": -1.4,
   "close": 712000,
   "closeDate": "2026-12-18"
  },
  "005930": {
   "price": 178100,
   "date": "2026-12-18",
   "changePct": -0.5,
   "close": 178100,
   "closeDate": "2026-12-18"
  },
  "055550": {
   "price": 82600,
   "date": "2026-12-18",
   "changePct": 0.7,
   "close": 82600,
   "closeDate": "2026-12-18"
  },
  "000810": {
   "price": 570000,
   "date": "2026-12-18",
   "changePct": 1.4,
   "close": 570000,
   "closeDate": "2026-12-18"
  },
  "012450": {
   "price": 627000,
   "date": "2026-12-18",
   "changePct": -1.1,
   "close": 627000,
   "closeDate": "2026-12-18"
  },
  "009540": {
   "price": 252500,
   "date": "2026-12-18",
   "changePct": 4.6,
   "close": 252500,
   "closeDate": "2026-12-18"
  },
  "068270": {
   "price": 211500,
   "date": "2026-12-18",
   "changePct": -0.9,
   "close": 211500,
   "closeDate": "2026-12-18"
  },
  "000270": {
   "price": 96300,
   "date": "2026-12-18",
   "changePct": 1.2,
   "close": 96300,
   "closeDate": "2026-12-18"
  },
  "032640": {
   "price": 15010,
   "date": "2026-12-18",
   "changePct": 1.4,
   "close": 15010,
   "closeDate": "2026-12-18"
  },
  "029780": {
   "price": 42650,
   "date": "2026-12-18",
   "changePct": 2.4,
   "close": 42650,
   "closeDate": "2026-12-18"
  },
  "035900": {
   "price": 45750,
   "date": "2026-12-18",
   "changePct": -1,
   "close": 45750,
   "closeDate": "2026-12-18"
  },
  "036570": {
   "price": 178000,
   "date": "2026-12-18",
   "changePct": 0.7,
   "close": 178000,
   "closeDate": "2026-12-18"
  },
  "035720": {
   "price": 29250,
   "date": "2026-12-18",
   "changePct": 1,
   "close": 29250,
   "closeDate": "2026-12-18"
  },
  "001040": {
   "price": 119200,
   "date": "2026-12-18",
   "changePct": -2,
   "close": 119200,
   "closeDate": "2026-12-18"
  },
  "012750": {
   "price": 99700,
   "date": "2026-12-18",
   "changePct": -1.8,
   "close": 99700,
   "closeDate": "2026-12-18"
  },
  "000660": {
   "price": 1225000,
   "date": "2026-12-18",
   "changePct": 0.1,
   "close": 1225000,
   "closeDate": "2026-12-18"
  },
  "086790": {
   "price": 109600,
   "date": "2026-12-18",
   "changePct": 2.5,
   "close": 109600,
   "closeDate": "2026-12-18"
  },
  "001120": {
   "price": 32500,
   "date": "2026-12-18",
   "changePct": -0.5,
   "close": 32500,
   "closeDate": "2026-12-18"
  },
  "005830": {
   "price": 166900,
   "date": "2026-12-18",
   "changePct": 0.4,
   "close": 166900,
   "closeDate": "2026-12-18"
  },
  "066570": {
   "price": 161700,
   "date": "2026-12-18",
   "changePct": 0.1,
   "close": 161700,
   "closeDate": "2026-12-18"
  },
  "086280": {
   "price": 222500,
   "date": "2026-12-18",
   "changePct": 2.8,
   "close": 222500,
   "closeDate": "2026-12-18"
  },
  "018260": {
   "price": 284500,
   "date": "2026-12-18",
   "changePct": -2.4,
   "close": 284500,
   "closeDate": "2026-12-18"
  },
  "005850": {
   "price": 50100,
   "date": "2026-12-18",
   "changePct": -2.1,
   "close": 50100,
   "closeDate": "2026-12-18"
  },
  "005490": {
   "price": 274000,
   "date": "2026-12-18",
   "changePct": 1.5,
   "close": 274000,
   "closeDate": "2026-12-18"
  },
  "035420": {
   "price": 150900,
   "date": "2026-12-18",
   "changePct": 1.1,
   "close": 150900,
   "closeDate": "2026-12-18"
  },
  "010120": {
   "price": 154900,
   "date": "2026-12-18",
   "changePct": 2.4,
   "close": 154900,
   "closeDate": "2026-12-18"
  },
  "030200": {
   "price": 45850,
   "date": "2026-12-18",
   "changePct": 0.3,
   "close": 45850,
   "closeDate": "2026-12-18"
  },
  "012330": {
   "price": 412000,
   "date": "2026-12-18",
   "changePct": 5.6,
   "close": 412000,
   "closeDate": "2026-12-18"
  },
  "047050": {
   "price": 49950,
   "date": "2026-12-18",
   "changePct": 0.5,
   "close": 49950,
   "closeDate": "2026-12-18"
  },
  "042700": {
   "price": 177800,
   "date": "2026-12-18",
   "changePct": -1,
   "close": 177800,
   "closeDate": "2026-12-18"
  },
  "064400": {
   "price": 97200,
   "date": "2026-12-18",
   "changePct": -1.3,
   "close": 97200,
   "closeDate": "2026-12-18"
  },
  "095340": {
   "price": 118600,
   "date": "2026-12-18",
   "changePct": -1.2,
   "close": 118600,
   "closeDate": "2026-12-18"
  },
  "009450": {
   "price": 63200,
   "date": "2026-12-18",
   "changePct": -1.6,
   "close": 63200,
   "closeDate": "2026-12-18"
  },
  "096770": {
   "price": 92000,
   "date": "2026-12-18",
   "changePct": 0.4,
   "close": 92000,
   "closeDate": "2026-12-18"
  },
  "090430": {
   "price": 137000,
   "date": "2026-12-18",
   "changePct": -0.8,
   "close": 137000,
   "closeDate": "2026-12-18"
  },
  "MSFT": {
   "price": 452.15,
   "date": "2026-12-18",
   "changePct": 2.9,
   "close": 452.15,
   "closeDate": "2026-12-18"
  },
  "V": {
   "price": 428.21,
   "date": "2026-12-18",
   "changePct": 1.1,
   "close": 428.21,
   "closeDate": "2026-12-18"
  },
  "MA": {
   "price": 654.8,
   "date": "2026-12-18",
   "changePct": 1.4,
   "close": 654.8,
   "closeDate": "2026-12-18"
  },
  "GOOGL": {
   "price": 282.49,
   "date": "2026-12-18",
   "changePct": 0.9,
   "close": 282.49,
   "closeDate": "2026-12-18"
  },
  "META": {
   "price": 712.46,
   "date": "2026-12-18",
   "changePct": 1.2,
   "close": 712.46,
   "closeDate": "2026-12-18"
  },
  "AVGO": {
   "price": 391.05,
   "date": "2026-12-18",
   "changePct": 0.5,
   "close": 391.05,
   "closeDate": "2026-12-18"
  },
  "TSM": {
   "price": 355.06,
   "date": "2026-12-18",
   "changePct": -0.6,
   "close": 355.06,
   "closeDate": "2026-12-18"
  },
  "GM": {
   "price": 85.1,
   "date": "2026-12-18",
   "changePct": 2.1,
   "close": 85.1,
   "closeDate": "2026-12-18"
  },
  "VZ": {
   "price": 50.11,
   "date": "2026-12-18",
   "changePct": 3.4,
   "close": 50.11,
   "closeDate": "2026-12-18"
  },
  "C": {
   "price": 110.44,
   "date": "2026-12-18",
   "changePct": 2,
   "close": 110.44,
   "closeDate": "2026-12-18"
  },
  "DUK": {
   "price": 125.48,
   "date": "2026-12-18",
   "changePct": 0.2,
   "close": 125.48,
   "closeDate": "2026-12-18"
  },
  "KO": {
   "price": 93.38,
   "date": "2026-12-18",
   "changePct": 0.6,
   "close": 93.38,
   "closeDate": "2026-12-18"
  },
  "JNJ": {
   "price": 254.11,
   "date": "2026-12-18",
   "changePct": 0.5,
   "close": 254.11,
   "closeDate": "2026-12-18"
  },
  "LLY": {
   "price": 1315,
   "date": "2026-12-18",
   "changePct": -0.8,
   "close": 1315,
   "closeDate": "2026-12-18"
  },
  "CI": {
   "price": 254.72,
   "date": "2026-12-18",
   "changePct": 0.4,
   "close": 254.72,
   "closeDate": "2026-12-18"
  },
  "TSLA": {
   "price": 393.33,
   "date": "2026-12-18",
   "changePct": 4.6,
   "close": 393.33,
   "closeDate": "2026-12-18"
  },
  "AAPL": {
   "price": 337.76,
   "date": "2026-12-18",
   "changePct": 2.7,
   "close": 337.76,
   "closeDate": "2026-12-18"
  },
  "MU": {
   "price": 806.37,
   "date": "2026-12-18",
   "changePct": -6.2,
   "close": 806.37,
   "closeDate": "2026-12-18"
  },
  "MDT": {
   "price": 93.21,
   "date": "2026-12-18",
   "changePct": -0.2,
   "close": 93.21,
   "closeDate": "2026-12-18"
  },
  "IREN": {
   "price": 14.18,
   "date": "2026-12-18",
   "changePct": 7.5,
   "close": 14.18,
   "closeDate": "2026-12-18"
  },
  "DVN": {
   "price": 40.93,
   "date": "2026-12-18",
   "changePct": 2.6,
   "close": 40.93,
   "closeDate": "2026-12-18"
  },
  "GS": {
   "price": 822.92,
   "date": "2026-12-18",
   "changePct": 1,
   "close": 822.92,
   "closeDate": "2026-12-18"
  },
  "AMP": {
   "price": 470.05,
   "date": "2026-12-18",
   "changePct": 1.2,
   "close": 470.05,
   "closeDate": "2026-12-18"
  },
  "PNC": {
   "price": 199.09,
   "date": "2026-12-18",
   "changePct": 1.6,
   "close": 199.09,
   "closeDate": "2026-12-18"
  },
  "MTB": {
   "price": 188.84,
   "date": "2026-12-18",
   "changePct": 0.5,
   "close": 188.84,
   "closeDate": "2026-12-18"
  },
  "SO": {
   "price": 91.78,
   "date": "2026-12-18",
   "changePct": 0.1,
   "close": 91.78,
   "closeDate": "2026-12-18"
  },
  "WEC": {
   "price": 114.63,
   "date": "2026-12-18",
   "changePct": 0.4,
   "close": 114.63,
   "closeDate": "2026-12-18"
  },
  "TJX": {
   "price": 140.01,
   "date": "2026-12-18",
   "changePct": 0.9,
   "close": 140.01,
   "closeDate": "2026-12-18"
  },
  "ANET": {
   "price": 226.2,
   "date": "2026-12-18",
   "changePct": 3,
   "close": 226.2,
   "closeDate": "2026-12-18"
  },
  "GD": {
   "price": 367.42,
   "date": "2026-12-18",
   "changePct": 2.3,
   "close": 367.42,
   "closeDate": "2026-12-18"
  },
  "LMT": {
   "price": 601.16,
   "date": "2026-12-18",
   "changePct": 3.2,
   "close": 601.16,
   "closeDate": "2026-12-18"
  },
  "CB": {
   "price": 354.56,
   "date": "2026-12-18",
   "changePct": 0.5,
   "close": 354.56,
   "closeDate": "2026-12-18"
  },
  "BRK.B": {
   "price": 576.17,
   "date": "2026-12-18",
   "changePct": 1.7,
   "close": 576.17,
   "closeDate": "2026-12-18"
  },
  "RSG": {
   "price": 242.76,
   "date": "2026-12-18",
   "changePct": 0.8,
   "close": 242.76,
   "closeDate": "2026-12-18"
  },
  "CTAS": {
   "price": 224.49,
   "date": "2026-12-18",
   "changePct": -0.4,
   "close": 224.49,
   "closeDate": "2026-12-18"
  },
  "ADP": {
   "price": 311.02,
   "date": "2026-12-18",
   "changePct": 1.5,
   "close": 311.02,
   "closeDate": "2026-12-18"
  },
  "FAST": {
   "price": 52.16,
   "date": "2026-12-18",
   "changePct": 0.6,
   "close": 52.16,
   "closeDate": "2026-12-18"
  },
  "VRT": {
   "price": 191.81,
   "date": "2026-12-18",
   "changePct": 0.8,
   "close": 191.81,
   "closeDate": "2026-12-18"
  },
  "CSCO": {
   "price": 130.97,
   "date": "2026-12-18",
   "changePct": 4.6,
   "close": 130.97,
   "closeDate": "2026-12-18"
  },
  "TEL": {
   "price": 214.4,
   "date": "2026-12-18",
   "changePct": 2.4,
   "close": 214.4,
   "closeDate": "2026-12-18"
  },
  "RMD": {
   "price": 240.82,
   "date": "2026-12-18",
   "changePct": 1.6,
   "close": 240.82,
   "closeDate": "2026-12-18"
  },
  "DG": {
   "price": 141.21,
   "date": "2026-12-18",
   "changePct": 0.5,
   "close": 141.21,
   "closeDate": "2026-12-18"
  },
  "ABNB": {
   "price": 184.37,
   "date": "2026-12-18",
   "changePct": 1.1,
   "close": 184.37,
   "closeDate": "2026-12-18"
  },
  "AMAT": {
   "price": 328.26,
   "date": "2026-12-18",
   "changePct": 0.5,
   "close": 328.26,
   "closeDate": "2026-12-18"
  },
  "WM": {
   "price": 236.37,
   "date": "2026-12-18",
   "changePct": 0.5,
   "close": 236.37,
   "closeDate": "2026-12-18"
  },
  "LYV": {
   "price": 190.57,
   "date": "2026-12-18",
   "changePct": 1.3,
   "close": 190.57,
   "closeDate": "2026-12-18"
  },
  "MEDP": {
   "price": 626.19,
   "date": "2026-12-18",
   "changePct": -0.8,
   "close": 626.19,
   "closeDate": "2026-12-18"
  },
  "T": {
   "price": 23.62,
   "date": "2026-12-18",
   "changePct": 3.8,
   "close": 23.62,
   "closeDate": "2026-12-18"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5150.48,
   "date": "2026-12-18",
   "changePct": -0.1,
   "close": 5150.48,
   "closeDate": "2026-12-18",
   "at": "2026-12-19T09:18:29Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7301.33,
   "date": "2026-12-18",
   "changePct": 1.5,
   "close": 7301.33,
   "closeDate": "2026-12-18",
   "at": "2026-12-19T09:18:29Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 215.04,
   "date": "2026-12-18",
   "changePct": 1.2,
   "close": 215.04,
   "closeDate": "2026-12-18",
   "at": "2026-12-19T09:18:29Z"
  }
 }
};
