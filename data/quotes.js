// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-17",
 "quotes": {
  "103590": {
   "price": 64600,
   "date": "2026-12-17",
   "changePct": 2.4,
   "close": 64600,
   "closeDate": "2026-12-17"
  },
  "105560": {
   "price": 137300,
   "date": "2026-12-17",
   "changePct": 1.2,
   "close": 137300,
   "closeDate": "2026-12-17"
  },
  "139130": {
   "price": 14890,
   "date": "2026-12-17",
   "changePct": 1.5,
   "close": 14890,
   "closeDate": "2026-12-17"
  },
  "175330": {
   "price": 22700,
   "date": "2026-12-17",
   "changePct": 1.6,
   "close": 22700,
   "closeDate": "2026-12-17"
  },
  "192820": {
   "price": 352500,
   "date": "2026-12-17",
   "changePct": 1.1,
   "close": 352500,
   "closeDate": "2026-12-17"
  },
  "207940": {
   "price": 1405000,
   "date": "2026-12-17",
   "changePct": 0.4,
   "close": 1405000,
   "closeDate": "2026-12-17"
  },
  "232140": {
   "price": 16960,
   "date": "2026-12-17",
   "changePct": 7.1,
   "close": 16960,
   "closeDate": "2026-12-17"
  },
  "241560": {
   "price": 46600,
   "date": "2026-12-17",
   "changePct": -1.3,
   "close": 46600,
   "closeDate": "2026-12-17"
  },
  "267250": {
   "price": 147700,
   "date": "2026-12-17",
   "changePct": -1.1,
   "close": 147700,
   "closeDate": "2026-12-17"
  },
  "267260": {
   "price": 551000,
   "date": "2026-12-17",
   "changePct": 4.2,
   "close": 551000,
   "closeDate": "2026-12-17"
  },
  "267270": {
   "price": 87600,
   "date": "2026-12-17",
   "changePct": 1.9,
   "close": 87600,
   "closeDate": "2026-12-17"
  },
  "271560": {
   "price": 116600,
   "date": "2026-12-17",
   "changePct": 1,
   "close": 116600,
   "closeDate": "2026-12-17"
  },
  "298040": {
   "price": 2189000,
   "date": "2026-12-17",
   "changePct": 2.9,
   "close": 2189000,
   "closeDate": "2026-12-17"
  },
  "316140": {
   "price": 28850,
   "date": "2026-12-17",
   "changePct": -0.2,
   "close": 28850,
   "closeDate": "2026-12-17"
  },
  "323410": {
   "price": 21200,
   "date": "2026-12-17",
   "changePct": 0,
   "close": 21200,
   "closeDate": "2026-12-17"
  },
  "361610": {
   "price": 10740,
   "date": "2026-12-17",
   "changePct": 0.6,
   "close": 10740,
   "closeDate": "2026-12-17"
  },
  "402340": {
   "price": 722000,
   "date": "2026-12-17",
   "changePct": 2.7,
   "close": 722000,
   "closeDate": "2026-12-17"
  },
  "005930": {
   "price": 179000,
   "date": "2026-12-17",
   "changePct": 2.9,
   "close": 179000,
   "closeDate": "2026-12-17"
  },
  "055550": {
   "price": 82000,
   "date": "2026-12-17",
   "changePct": 1.2,
   "close": 82000,
   "closeDate": "2026-12-17"
  },
  "000810": {
   "price": 562000,
   "date": "2026-12-17",
   "changePct": 8.5,
   "close": 562000,
   "closeDate": "2026-12-17"
  },
  "012450": {
   "price": 634000,
   "date": "2026-12-17",
   "changePct": -3.2,
   "close": 634000,
   "closeDate": "2026-12-17"
  },
  "009540": {
   "price": 241500,
   "date": "2026-12-17",
   "changePct": -3,
   "close": 241500,
   "closeDate": "2026-12-17"
  },
  "068270": {
   "price": 213500,
   "date": "2026-12-17",
   "changePct": 0.5,
   "close": 213500,
   "closeDate": "2026-12-17"
  },
  "000270": {
   "price": 95200,
   "date": "2026-12-17",
   "changePct": -0.9,
   "close": 95200,
   "closeDate": "2026-12-17"
  },
  "032640": {
   "price": 14800,
   "date": "2026-12-17",
   "changePct": 0.7,
   "close": 14800,
   "closeDate": "2026-12-17"
  },
  "029780": {
   "price": 41650,
   "date": "2026-12-17",
   "changePct": 1.7,
   "close": 41650,
   "closeDate": "2026-12-17"
  },
  "035900": {
   "price": 46200,
   "date": "2026-12-17",
   "changePct": -0.4,
   "close": 46200,
   "closeDate": "2026-12-17"
  },
  "036570": {
   "price": 176800,
   "date": "2026-12-17",
   "changePct": -0.5,
   "close": 176800,
   "closeDate": "2026-12-17"
  },
  "035720": {
   "price": 28950,
   "date": "2026-12-17",
   "changePct": -1.9,
   "close": 28950,
   "closeDate": "2026-12-17"
  },
  "001040": {
   "price": 121600,
   "date": "2026-12-17",
   "changePct": -0.9,
   "close": 121600,
   "closeDate": "2026-12-17"
  },
  "012750": {
   "price": 101500,
   "date": "2026-12-17",
   "changePct": -0.3,
   "close": 101500,
   "closeDate": "2026-12-17"
  },
  "000660": {
   "price": 1224000,
   "date": "2026-12-17",
   "changePct": 4.1,
   "close": 1224000,
   "closeDate": "2026-12-17"
  },
  "086790": {
   "price": 106900,
   "date": "2026-12-17",
   "changePct": 0.6,
   "close": 106900,
   "closeDate": "2026-12-17"
  },
  "001120": {
   "price": 32650,
   "date": "2026-12-17",
   "changePct": 0,
   "close": 32650,
   "closeDate": "2026-12-17"
  },
  "005830": {
   "price": 166200,
   "date": "2026-12-17",
   "changePct": 5.5,
   "close": 166200,
   "closeDate": "2026-12-17"
  },
  "066570": {
   "price": 161500,
   "date": "2026-12-17",
   "changePct": 7.8,
   "close": 161500,
   "closeDate": "2026-12-17"
  },
  "086280": {
   "price": 216500,
   "date": "2026-12-17",
   "changePct": 1.4,
   "close": 216500,
   "closeDate": "2026-12-17"
  },
  "018260": {
   "price": 291500,
   "date": "2026-12-17",
   "changePct": 7,
   "close": 291500,
   "closeDate": "2026-12-17"
  },
  "005850": {
   "price": 51200,
   "date": "2026-12-17",
   "changePct": -2.3,
   "close": 51200,
   "closeDate": "2026-12-17"
  },
  "005490": {
   "price": 270000,
   "date": "2026-12-17",
   "changePct": -1.1,
   "close": 270000,
   "closeDate": "2026-12-17"
  },
  "035420": {
   "price": 149200,
   "date": "2026-12-17",
   "changePct": 1,
   "close": 149200,
   "closeDate": "2026-12-17"
  },
  "010120": {
   "price": 151300,
   "date": "2026-12-17",
   "changePct": 2.8,
   "close": 151300,
   "closeDate": "2026-12-17"
  },
  "030200": {
   "price": 45700,
   "date": "2026-12-17",
   "changePct": -1.3,
   "close": 45700,
   "closeDate": "2026-12-17"
  },
  "012330": {
   "price": 390000,
   "date": "2026-12-17",
   "changePct": 2.1,
   "close": 390000,
   "closeDate": "2026-12-17"
  },
  "047050": {
   "price": 49700,
   "date": "2026-12-17",
   "changePct": 3.2,
   "close": 49700,
   "closeDate": "2026-12-17"
  },
  "042700": {
   "price": 179600,
   "date": "2026-12-17",
   "changePct": 4.8,
   "close": 179600,
   "closeDate": "2026-12-17"
  },
  "064400": {
   "price": 98500,
   "date": "2026-12-17",
   "changePct": 6.7,
   "close": 98500,
   "closeDate": "2026-12-17"
  },
  "095340": {
   "price": 120000,
   "date": "2026-12-17",
   "changePct": 5,
   "close": 120000,
   "closeDate": "2026-12-17"
  },
  "009450": {
   "price": 64200,
   "date": "2026-12-17",
   "changePct": 2.1,
   "close": 64200,
   "closeDate": "2026-12-17"
  },
  "096770": {
   "price": 91600,
   "date": "2026-12-17",
   "changePct": 0.8,
   "close": 91600,
   "closeDate": "2026-12-17"
  },
  "090430": {
   "price": 138100,
   "date": "2026-12-17",
   "changePct": -0.6,
   "close": 138100,
   "closeDate": "2026-12-17"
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
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5153.66,
   "date": "2026-12-17",
   "changePct": 2.3,
   "close": 5153.66,
   "closeDate": "2026-12-17",
   "at": "2026-12-17T22:13:56Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7196.6,
   "date": "2026-12-17",
   "changePct": 3.2,
   "close": 7196.6,
   "closeDate": "2026-12-17",
   "at": "2026-12-17T22:13:56Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 212.57,
   "date": "2026-12-17",
   "changePct": 1.7,
   "close": 212.57,
   "closeDate": "2026-12-17",
   "at": "2026-12-17T22:13:56Z"
  }
 }
};
