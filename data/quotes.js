// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-18",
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
   "price": 439.2,
   "date": "2026-12-17",
   "changePct": 4,
   "close": 439.2,
   "closeDate": "2026-12-17"
  },
  "V": {
   "price": 423.64,
   "date": "2026-12-17",
   "changePct": 1.1,
   "close": 423.64,
   "closeDate": "2026-12-17"
  },
  "MA": {
   "price": 645.77,
   "date": "2026-12-17",
   "changePct": 0.5,
   "close": 645.77,
   "closeDate": "2026-12-17"
  },
  "GOOGL": {
   "price": 279.92,
   "date": "2026-12-17",
   "changePct": 5.2,
   "close": 279.92,
   "closeDate": "2026-12-17"
  },
  "META": {
   "price": 703.8,
   "date": "2026-12-17",
   "changePct": 3.8,
   "close": 703.8,
   "closeDate": "2026-12-17"
  },
  "AVGO": {
   "price": 389.05,
   "date": "2026-12-17",
   "changePct": 7.9,
   "close": 389.05,
   "closeDate": "2026-12-17"
  },
  "TSM": {
   "price": 357.07,
   "date": "2026-12-17",
   "changePct": 7.1,
   "close": 357.07,
   "closeDate": "2026-12-17"
  },
  "GM": {
   "price": 83.37,
   "date": "2026-12-17",
   "changePct": 1,
   "close": 83.37,
   "closeDate": "2026-12-17"
  },
  "VZ": {
   "price": 48.47,
   "date": "2026-12-17",
   "changePct": 1.3,
   "close": 48.47,
   "closeDate": "2026-12-17"
  },
  "C": {
   "price": 108.27,
   "date": "2026-12-17",
   "changePct": 2.7,
   "close": 108.27,
   "closeDate": "2026-12-17"
  },
  "DUK": {
   "price": 125.28,
   "date": "2026-12-17",
   "changePct": 1.1,
   "close": 125.28,
   "closeDate": "2026-12-17"
  },
  "KO": {
   "price": 92.79,
   "date": "2026-12-17",
   "changePct": -0.4,
   "close": 92.79,
   "closeDate": "2026-12-17"
  },
  "JNJ": {
   "price": 252.92,
   "date": "2026-12-17",
   "changePct": -0.2,
   "close": 252.92,
   "closeDate": "2026-12-17"
  },
  "LLY": {
   "price": 1325,
   "date": "2026-12-17",
   "changePct": -0.5,
   "close": 1325,
   "closeDate": "2026-12-17"
  },
  "CI": {
   "price": 253.76,
   "date": "2026-12-17",
   "changePct": 2.6,
   "close": 253.76,
   "closeDate": "2026-12-17"
  },
  "TSLA": {
   "price": 376.03,
   "date": "2026-12-17",
   "changePct": 3.4,
   "close": 376.03,
   "closeDate": "2026-12-17"
  },
  "AAPL": {
   "price": 328.73,
   "date": "2026-12-17",
   "changePct": 0.7,
   "close": 328.73,
   "closeDate": "2026-12-17"
  },
  "MU": {
   "price": 859.81,
   "date": "2026-12-17",
   "changePct": 7.2,
   "close": 859.81,
   "closeDate": "2026-12-17"
  },
  "MDT": {
   "price": 93.39,
   "date": "2026-12-17",
   "changePct": -1.1,
   "close": 93.39,
   "closeDate": "2026-12-17"
  },
  "IREN": {
   "price": 13.19,
   "date": "2026-12-17",
   "changePct": 7.3,
   "close": 13.19,
   "closeDate": "2026-12-17"
  },
  "DVN": {
   "price": 39.88,
   "date": "2026-12-17",
   "changePct": 1.1,
   "close": 39.88,
   "closeDate": "2026-12-17"
  },
  "GS": {
   "price": 814.51,
   "date": "2026-12-17",
   "changePct": 2.7,
   "close": 814.51,
   "closeDate": "2026-12-17"
  },
  "AMP": {
   "price": 464.43,
   "date": "2026-12-17",
   "changePct": 2,
   "close": 464.43,
   "closeDate": "2026-12-17"
  },
  "PNC": {
   "price": 196.01,
   "date": "2026-12-17",
   "changePct": 2.4,
   "close": 196.01,
   "closeDate": "2026-12-17"
  },
  "MTB": {
   "price": 187.96,
   "date": "2026-12-17",
   "changePct": 1.6,
   "close": 187.96,
   "closeDate": "2026-12-17"
  },
  "SO": {
   "price": 91.7,
   "date": "2026-12-17",
   "changePct": 1.1,
   "close": 91.7,
   "closeDate": "2026-12-17"
  },
  "WEC": {
   "price": 114.16,
   "date": "2026-12-17",
   "changePct": 1,
   "close": 114.16,
   "closeDate": "2026-12-17"
  },
  "TJX": {
   "price": 138.8,
   "date": "2026-12-17",
   "changePct": -0.7,
   "close": 138.8,
   "closeDate": "2026-12-17"
  },
  "ANET": {
   "price": 219.67,
   "date": "2026-12-17",
   "changePct": 7.6,
   "close": 219.67,
   "closeDate": "2026-12-17"
  },
  "GD": {
   "price": 359.28,
   "date": "2026-12-17",
   "changePct": 0.1,
   "close": 359.28,
   "closeDate": "2026-12-17"
  },
  "LMT": {
   "price": 582.65,
   "date": "2026-12-17",
   "changePct": 0.8,
   "close": 582.65,
   "closeDate": "2026-12-17"
  },
  "CB": {
   "price": 352.82,
   "date": "2026-12-17",
   "changePct": 1.2,
   "close": 352.82,
   "closeDate": "2026-12-17"
  },
  "BRK.B": {
   "price": 566.62,
   "date": "2026-12-17",
   "changePct": 1.5,
   "close": 566.62,
   "closeDate": "2026-12-17"
  },
  "RSG": {
   "price": 240.87,
   "date": "2026-12-17",
   "changePct": -0.3,
   "close": 240.87,
   "closeDate": "2026-12-17"
  },
  "CTAS": {
   "price": 225.39,
   "date": "2026-12-17",
   "changePct": 3.6,
   "close": 225.39,
   "closeDate": "2026-12-17"
  },
  "ADP": {
   "price": 306.51,
   "date": "2026-12-17",
   "changePct": 0.5,
   "close": 306.51,
   "closeDate": "2026-12-17"
  },
  "FAST": {
   "price": 51.84,
   "date": "2026-12-17",
   "changePct": 1.2,
   "close": 51.84,
   "closeDate": "2026-12-17"
  },
  "VRT": {
   "price": 190.33,
   "date": "2026-12-17",
   "changePct": 5.1,
   "close": 190.33,
   "closeDate": "2026-12-17"
  },
  "CSCO": {
   "price": 125.22,
   "date": "2026-12-17",
   "changePct": 4.2,
   "close": 125.22,
   "closeDate": "2026-12-17"
  },
  "TEL": {
   "price": 209.45,
   "date": "2026-12-17",
   "changePct": 2.6,
   "close": 209.45,
   "closeDate": "2026-12-17"
  },
  "RMD": {
   "price": 237.1,
   "date": "2026-12-17",
   "changePct": -0.1,
   "close": 237.1,
   "closeDate": "2026-12-17"
  },
  "DG": {
   "price": 140.44,
   "date": "2026-12-17",
   "changePct": 2.3,
   "close": 140.44,
   "closeDate": "2026-12-17"
  },
  "ABNB": {
   "price": 182.45,
   "date": "2026-12-17",
   "changePct": 0.1,
   "close": 182.45,
   "closeDate": "2026-12-17"
  },
  "AMAT": {
   "price": 326.57,
   "date": "2026-12-17",
   "changePct": 7.1,
   "close": 326.57,
   "closeDate": "2026-12-17"
  },
  "WM": {
   "price": 235.2,
   "date": "2026-12-17",
   "changePct": 0.4,
   "close": 235.2,
   "closeDate": "2026-12-17"
  },
  "LYV": {
   "price": 188.12,
   "date": "2026-12-17",
   "changePct": -2.3,
   "close": 188.12,
   "closeDate": "2026-12-17"
  },
  "MNST": {
   "price": 43.81,
   "date": "2026-12-17",
   "changePct": -0.3,
   "close": 43.81,
   "closeDate": "2026-12-17"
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
   "at": "2026-12-18T13:16:37Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7196.6,
   "date": "2026-12-17",
   "changePct": 3.2,
   "close": 7196.6,
   "closeDate": "2026-12-17",
   "at": "2026-12-18T13:16:37Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 212.57,
   "date": "2026-12-17",
   "changePct": 1.7,
   "close": 212.57,
   "closeDate": "2026-12-17",
   "at": "2026-12-18T13:16:38Z"
  }
 }
};
