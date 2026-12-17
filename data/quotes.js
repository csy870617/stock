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
   "price": 422.29,
   "date": "2026-12-16",
   "changePct": 0,
   "close": 422.29,
   "closeDate": "2026-12-16"
  },
  "V": {
   "price": 418.96,
   "date": "2026-12-16",
   "changePct": 0.5,
   "close": 418.96,
   "closeDate": "2026-12-16"
  },
  "MA": {
   "price": 642.64,
   "date": "2026-12-16",
   "changePct": 0.4,
   "close": 642.64,
   "closeDate": "2026-12-16"
  },
  "GOOGL": {
   "price": 266,
   "date": "2026-12-16",
   "changePct": 1.3,
   "close": 266,
   "closeDate": "2026-12-16"
  },
  "META": {
   "price": 677.91,
   "date": "2026-12-16",
   "changePct": 3.1,
   "close": 677.91,
   "closeDate": "2026-12-16"
  },
  "AVGO": {
   "price": 360.68,
   "date": "2026-12-16",
   "changePct": 3.1,
   "close": 360.68,
   "closeDate": "2026-12-16"
  },
  "TSM": {
   "price": 333.4,
   "date": "2026-12-16",
   "changePct": 5,
   "close": 333.4,
   "closeDate": "2026-12-16"
  },
  "GM": {
   "price": 82.55,
   "date": "2026-12-16",
   "changePct": 2.1,
   "close": 82.55,
   "closeDate": "2026-12-16"
  },
  "VZ": {
   "price": 47.83,
   "date": "2026-12-16",
   "changePct": 0.1,
   "close": 47.83,
   "closeDate": "2026-12-16"
  },
  "C": {
   "price": 105.46,
   "date": "2026-12-16",
   "changePct": 1.1,
   "close": 105.46,
   "closeDate": "2026-12-16"
  },
  "DUK": {
   "price": 123.92,
   "date": "2026-12-16",
   "changePct": -1.2,
   "close": 123.92,
   "closeDate": "2026-12-16"
  },
  "KO": {
   "price": 93.14,
   "date": "2026-12-16",
   "changePct": -0.2,
   "close": 93.14,
   "closeDate": "2026-12-16"
  },
  "JNJ": {
   "price": 253.5,
   "date": "2026-12-16",
   "changePct": -0.8,
   "close": 253.5,
   "closeDate": "2026-12-16"
  },
  "LLY": {
   "price": 1331.11,
   "date": "2026-12-16",
   "changePct": -1.2,
   "close": 1331.11,
   "closeDate": "2026-12-16"
  },
  "CI": {
   "price": 247.4,
   "date": "2026-12-16",
   "changePct": -0.9,
   "close": 247.4,
   "closeDate": "2026-12-16"
  },
  "TSLA": {
   "price": 363.56,
   "date": "2026-12-16",
   "changePct": -0.7,
   "close": 363.56,
   "closeDate": "2026-12-16"
  },
  "AAPL": {
   "price": 326.57,
   "date": "2026-12-16",
   "changePct": -0.3,
   "close": 326.57,
   "closeDate": "2026-12-16"
  },
  "MU": {
   "price": 801.79,
   "date": "2026-12-16",
   "changePct": 7.9,
   "close": 801.79,
   "closeDate": "2026-12-16"
  },
  "MDT": {
   "price": 94.45,
   "date": "2026-12-16",
   "changePct": 0.2,
   "close": 94.45,
   "closeDate": "2026-12-16"
  },
  "IREN": {
   "price": 12.29,
   "date": "2026-12-16",
   "changePct": 3.8,
   "close": 12.29,
   "closeDate": "2026-12-16"
  },
  "DVN": {
   "price": 39.43,
   "date": "2026-12-16",
   "changePct": -0.2,
   "close": 39.43,
   "closeDate": "2026-12-16"
  },
  "GS": {
   "price": 792.94,
   "date": "2026-12-16",
   "changePct": 2.5,
   "close": 792.94,
   "closeDate": "2026-12-16"
  },
  "AMP": {
   "price": 455.33,
   "date": "2026-12-16",
   "changePct": 0,
   "close": 455.33,
   "closeDate": "2026-12-16"
  },
  "PNC": {
   "price": 191.48,
   "date": "2026-12-16",
   "changePct": 0.6,
   "close": 191.48,
   "closeDate": "2026-12-16"
  },
  "MTB": {
   "price": 185.01,
   "date": "2026-12-16",
   "changePct": 0.4,
   "close": 185.01,
   "closeDate": "2026-12-16"
  },
  "SO": {
   "price": 90.74,
   "date": "2026-12-16",
   "changePct": -0.8,
   "close": 90.74,
   "closeDate": "2026-12-16"
  },
  "WEC": {
   "price": 112.98,
   "date": "2026-12-16",
   "changePct": -0.6,
   "close": 112.98,
   "closeDate": "2026-12-16"
  },
  "TJX": {
   "price": 139.82,
   "date": "2026-12-16",
   "changePct": 2.6,
   "close": 139.82,
   "closeDate": "2026-12-16"
  },
  "ANET": {
   "price": 204.11,
   "date": "2026-12-16",
   "changePct": 7.2,
   "close": 204.11,
   "closeDate": "2026-12-16"
  },
  "GD": {
   "price": 358.98,
   "date": "2026-12-16",
   "changePct": -1.3,
   "close": 358.98,
   "closeDate": "2026-12-16"
  },
  "LMT": {
   "price": 578.3,
   "date": "2026-12-16",
   "changePct": -1.7,
   "close": 578.3,
   "closeDate": "2026-12-16"
  },
  "CB": {
   "price": 348.48,
   "date": "2026-12-16",
   "changePct": -0.2,
   "close": 348.48,
   "closeDate": "2026-12-16"
  },
  "BRK.B": {
   "price": 558.17,
   "date": "2026-12-16",
   "changePct": 0.7,
   "close": 558.17,
   "closeDate": "2026-12-16"
  },
  "ECL": {
   "price": 296.92,
   "date": "2026-12-16",
   "changePct": 0.9,
   "close": 296.92,
   "closeDate": "2026-12-16"
  },
  "RSG": {
   "price": 241.58,
   "date": "2026-12-16",
   "changePct": 0.4,
   "close": 241.58,
   "closeDate": "2026-12-16"
  },
  "CTAS": {
   "price": 217.59,
   "date": "2026-12-16",
   "changePct": 0.5,
   "close": 217.59,
   "closeDate": "2026-12-16"
  },
  "ADP": {
   "price": 304.89,
   "date": "2026-12-16",
   "changePct": 1.4,
   "close": 304.89,
   "closeDate": "2026-12-16"
  },
  "FAST": {
   "price": 51.24,
   "date": "2026-12-16",
   "changePct": -0.2,
   "close": 51.24,
   "closeDate": "2026-12-16"
  },
  "VRT": {
   "price": 181.13,
   "date": "2026-12-16",
   "changePct": 7.7,
   "close": 181.13,
   "closeDate": "2026-12-16"
  },
  "CSCO": {
   "price": 120.15,
   "date": "2026-12-16",
   "changePct": 1.4,
   "close": 120.15,
   "closeDate": "2026-12-16"
  },
  "TEL": {
   "price": 204.17,
   "date": "2026-12-16",
   "changePct": 1.5,
   "close": 204.17,
   "closeDate": "2026-12-16"
  },
  "RMD": {
   "price": 237.42,
   "date": "2026-12-16",
   "changePct": 0,
   "close": 237.42,
   "closeDate": "2026-12-16"
  },
  "DG": {
   "price": 137.27,
   "date": "2026-12-16",
   "changePct": 0.1,
   "close": 137.27,
   "closeDate": "2026-12-16"
  },
  "ABNB": {
   "price": 182.21,
   "date": "2026-12-16",
   "changePct": 1.2,
   "close": 182.21,
   "closeDate": "2026-12-16"
  },
  "AMAT": {
   "price": 304.9,
   "date": "2026-12-16",
   "changePct": 5.1,
   "close": 304.9,
   "closeDate": "2026-12-16"
  },
  "CBRE": {
   "price": 131.24,
   "date": "2026-12-16",
   "changePct": 0.9,
   "close": 131.24,
   "closeDate": "2026-12-16"
  },
  "WM": {
   "price": 234.32,
   "date": "2026-12-16",
   "changePct": -0.8,
   "close": 234.32,
   "closeDate": "2026-12-16"
  },
  "LYV": {
   "price": 192.51,
   "date": "2026-12-16",
   "changePct": -0.4,
   "close": 192.51,
   "closeDate": "2026-12-16"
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
   "at": "2026-12-17T09:12:30Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 6974.08,
   "date": "2026-12-16",
   "changePct": 1.2,
   "close": 6974.08,
   "closeDate": "2026-12-16",
   "at": "2026-12-17T09:12:30Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 208.96,
   "date": "2026-12-16",
   "changePct": 0.7,
   "close": 208.96,
   "closeDate": "2026-12-16",
   "at": "2026-12-17T09:12:30Z"
  }
 }
};
