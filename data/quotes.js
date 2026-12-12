// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-12",
 "quotes": {
  "103590": {
   "price": 58200,
   "date": "2026-12-11",
   "changePct": -6.9,
   "close": 58200,
   "closeDate": "2026-12-11"
  },
  "105560": {
   "price": 143400,
   "date": "2026-12-11",
   "changePct": -6.4,
   "close": 143400,
   "closeDate": "2026-12-11"
  },
  "139130": {
   "price": 15500,
   "date": "2026-12-11",
   "changePct": -6.5,
   "close": 15500,
   "closeDate": "2026-12-11"
  },
  "175330": {
   "price": 23450,
   "date": "2026-12-11",
   "changePct": -2.7,
   "close": 23450,
   "closeDate": "2026-12-11"
  },
  "192820": {
   "price": 339500,
   "date": "2026-12-11",
   "changePct": -0.9,
   "close": 339500,
   "closeDate": "2026-12-11"
  },
  "207940": {
   "price": 1447000,
   "date": "2026-12-11",
   "changePct": -0.9,
   "close": 1447000,
   "closeDate": "2026-12-11"
  },
  "241560": {
   "price": 46400,
   "date": "2026-12-11",
   "changePct": -3.6,
   "close": 46400,
   "closeDate": "2026-12-11"
  },
  "267250": {
   "price": 154400,
   "date": "2026-12-11",
   "changePct": -2.3,
   "close": 154400,
   "closeDate": "2026-12-11"
  },
  "267260": {
   "price": 511000,
   "date": "2026-12-11",
   "changePct": -4.1,
   "close": 511000,
   "closeDate": "2026-12-11"
  },
  "267270": {
   "price": 79000,
   "date": "2026-12-11",
   "changePct": -4.6,
   "close": 79000,
   "closeDate": "2026-12-11"
  },
  "271560": {
   "price": 118400,
   "date": "2026-12-11",
   "changePct": -1.3,
   "close": 118400,
   "closeDate": "2026-12-11"
  },
  "298040": {
   "price": 2080000,
   "date": "2026-12-11",
   "changePct": -6.3,
   "close": 2080000,
   "closeDate": "2026-12-11"
  },
  "316140": {
   "price": 30750,
   "date": "2026-12-11",
   "changePct": -5.8,
   "close": 30750,
   "closeDate": "2026-12-11"
  },
  "323410": {
   "price": 21950,
   "date": "2026-12-11",
   "changePct": -2.4,
   "close": 21950,
   "closeDate": "2026-12-11"
  },
  "361610": {
   "price": 11100,
   "date": "2026-12-11",
   "changePct": -5.3,
   "close": 11100,
   "closeDate": "2026-12-11"
  },
  "402340": {
   "price": 680000,
   "date": "2026-12-11",
   "changePct": -8.6,
   "close": 680000,
   "closeDate": "2026-12-11"
  },
  "005930": {
   "price": 175900,
   "date": "2026-12-11",
   "changePct": -5.9,
   "close": 175900,
   "closeDate": "2026-12-11"
  },
  "055550": {
   "price": 85300,
   "date": "2026-12-11",
   "changePct": -6.8,
   "close": 85300,
   "closeDate": "2026-12-11"
  },
  "000810": {
   "price": 548000,
   "date": "2026-12-11",
   "changePct": -3.5,
   "close": 548000,
   "closeDate": "2026-12-11"
  },
  "012450": {
   "price": 700000,
   "date": "2026-12-11",
   "changePct": -3,
   "close": 700000,
   "closeDate": "2026-12-11"
  },
  "009540": {
   "price": 252500,
   "date": "2026-12-11",
   "changePct": -0.4,
   "close": 252500,
   "closeDate": "2026-12-11"
  },
  "068270": {
   "price": 217500,
   "date": "2026-12-11",
   "changePct": -1.4,
   "close": 217500,
   "closeDate": "2026-12-11"
  },
  "000270": {
   "price": 97400,
   "date": "2026-12-11",
   "changePct": -0.8,
   "close": 97400,
   "closeDate": "2026-12-11"
  },
  "032640": {
   "price": 15340,
   "date": "2026-12-11",
   "changePct": -3.2,
   "close": 15340,
   "closeDate": "2026-12-11"
  },
  "029780": {
   "price": 41850,
   "date": "2026-12-11",
   "changePct": -2.1,
   "close": 41850,
   "closeDate": "2026-12-11"
  },
  "035900": {
   "price": 46700,
   "date": "2026-12-11",
   "changePct": -1.4,
   "close": 46700,
   "closeDate": "2026-12-11"
  },
  "036570": {
   "price": 184500,
   "date": "2026-12-11",
   "changePct": -2.9,
   "close": 184500,
   "closeDate": "2026-12-11"
  },
  "035720": {
   "price": 30350,
   "date": "2026-12-11",
   "changePct": -5.2,
   "close": 30350,
   "closeDate": "2026-12-11"
  },
  "001040": {
   "price": 133500,
   "date": "2026-12-11",
   "changePct": -3.1,
   "close": 133500,
   "closeDate": "2026-12-11"
  },
  "012750": {
   "price": 103600,
   "date": "2026-12-11",
   "changePct": -2.7,
   "close": 103600,
   "closeDate": "2026-12-11"
  },
  "000660": {
   "price": 1165000,
   "date": "2026-12-11",
   "changePct": -8.1,
   "close": 1165000,
   "closeDate": "2026-12-11"
  },
  "086790": {
   "price": 114000,
   "date": "2026-12-11",
   "changePct": -9.2,
   "close": 114000,
   "closeDate": "2026-12-11"
  },
  "001120": {
   "price": 35050,
   "date": "2026-12-11",
   "changePct": -2,
   "close": 35050,
   "closeDate": "2026-12-11"
  },
  "005830": {
   "price": 162500,
   "date": "2026-12-11",
   "changePct": -4.1,
   "close": 162500,
   "closeDate": "2026-12-11"
  },
  "066570": {
   "price": 145700,
   "date": "2026-12-11",
   "changePct": -6,
   "close": 145700,
   "closeDate": "2026-12-11"
  },
  "086280": {
   "price": 213000,
   "date": "2026-12-11",
   "changePct": -3.6,
   "close": 213000,
   "closeDate": "2026-12-11"
  },
  "018260": {
   "price": 277000,
   "date": "2026-12-11",
   "changePct": -5.8,
   "close": 277000,
   "closeDate": "2026-12-11"
  },
  "005850": {
   "price": 48450,
   "date": "2026-12-11",
   "changePct": 3.7,
   "close": 48450,
   "closeDate": "2026-12-11"
  },
  "005490": {
   "price": 277000,
   "date": "2026-12-11",
   "changePct": -3.1,
   "close": 277000,
   "closeDate": "2026-12-11"
  },
  "035420": {
   "price": 159000,
   "date": "2026-12-11",
   "changePct": -3.3,
   "close": 159000,
   "closeDate": "2026-12-11"
  },
  "010120": {
   "price": 142900,
   "date": "2026-12-11",
   "changePct": -6.9,
   "close": 142900,
   "closeDate": "2026-12-11"
  },
  "030200": {
   "price": 45300,
   "date": "2026-12-11",
   "changePct": -1.1,
   "close": 45300,
   "closeDate": "2026-12-11"
  },
  "012330": {
   "price": 374000,
   "date": "2026-12-11",
   "changePct": -2.1,
   "close": 374000,
   "closeDate": "2026-12-11"
  },
  "047050": {
   "price": 54200,
   "date": "2026-12-11",
   "changePct": -2,
   "close": 54200,
   "closeDate": "2026-12-11"
  },
  "042700": {
   "price": 158900,
   "date": "2026-12-11",
   "changePct": -6.7,
   "close": 158900,
   "closeDate": "2026-12-11"
  },
  "064400": {
   "price": 91100,
   "date": "2026-12-11",
   "changePct": -4.5,
   "close": 91100,
   "closeDate": "2026-12-11"
  },
  "095340": {
   "price": 106400,
   "date": "2026-12-11",
   "changePct": -7.2,
   "close": 106400,
   "closeDate": "2026-12-11"
  },
  "009450": {
   "price": 62700,
   "date": "2026-12-11",
   "changePct": -3.7,
   "close": 62700,
   "closeDate": "2026-12-11"
  },
  "096770": {
   "price": 94500,
   "date": "2026-12-11",
   "changePct": -4.4,
   "close": 94500,
   "closeDate": "2026-12-11"
  },
  "090430": {
   "price": 142400,
   "date": "2026-12-11",
   "changePct": -1.8,
   "close": 142400,
   "closeDate": "2026-12-11"
  },
  "MSFT": {
   "price": 439.91,
   "date": "2026-12-11",
   "changePct": -0.4,
   "close": 439.91,
   "closeDate": "2026-12-11"
  },
  "V": {
   "price": 429.4,
   "date": "2026-12-11",
   "changePct": -0.3,
   "close": 429.4,
   "closeDate": "2026-12-11"
  },
  "MA": {
   "price": 661.33,
   "date": "2026-12-11",
   "changePct": -0.3,
   "close": 661.33,
   "closeDate": "2026-12-11"
  },
  "GOOGL": {
   "price": 268.85,
   "date": "2026-12-11",
   "changePct": -1.2,
   "close": 268.85,
   "closeDate": "2026-12-11"
  },
  "META": {
   "price": 687.34,
   "date": "2026-12-11",
   "changePct": 5.9,
   "close": 687.34,
   "closeDate": "2026-12-11"
  },
  "AVGO": {
   "price": 350.8,
   "date": "2026-12-11",
   "changePct": 8.7,
   "close": 350.8,
   "closeDate": "2026-12-11"
  },
  "TSM": {
   "price": 330.97,
   "date": "2026-12-11",
   "changePct": 2.1,
   "close": 330.97,
   "closeDate": "2026-12-11"
  },
  "GM": {
   "price": 84.13,
   "date": "2026-12-11",
   "changePct": 2.9,
   "close": 84.13,
   "closeDate": "2026-12-11"
  },
  "VZ": {
   "price": 47.93,
   "date": "2026-12-11",
   "changePct": -0.2,
   "close": 47.93,
   "closeDate": "2026-12-11"
  },
  "C": {
   "price": 107.68,
   "date": "2026-12-11",
   "changePct": -1.2,
   "close": 107.68,
   "closeDate": "2026-12-11"
  },
  "DUK": {
   "price": 126.85,
   "date": "2026-12-11",
   "changePct": -1.7,
   "close": 126.85,
   "closeDate": "2026-12-11"
  },
  "KO": {
   "price": 94.18,
   "date": "2026-12-11",
   "changePct": -1.1,
   "close": 94.18,
   "closeDate": "2026-12-11"
  },
  "JNJ": {
   "price": 258.48,
   "date": "2026-12-11",
   "changePct": 0.5,
   "close": 258.48,
   "closeDate": "2026-12-11"
  },
  "LLY": {
   "price": 1374.86,
   "date": "2026-12-11",
   "changePct": 0.4,
   "close": 1374.86,
   "closeDate": "2026-12-11"
  },
  "CI": {
   "price": 258.95,
   "date": "2026-12-11",
   "changePct": -2.4,
   "close": 258.95,
   "closeDate": "2026-12-11"
  },
  "TSLA": {
   "price": 349.17,
   "date": "2026-12-11",
   "changePct": 0.4,
   "close": 349.17,
   "closeDate": "2026-12-11"
  },
  "AAPL": {
   "price": 338.65,
   "date": "2026-12-11",
   "changePct": -0.8,
   "close": 338.65,
   "closeDate": "2026-12-11"
  },
  "MU": {
   "price": 756.75,
   "date": "2026-12-11",
   "changePct": 6.6,
   "close": 756.75,
   "closeDate": "2026-12-11"
  },
  "MDT": {
   "price": 91.3,
   "date": "2026-12-11",
   "changePct": 1.6,
   "close": 91.3,
   "closeDate": "2026-12-11"
  },
  "IREN": {
   "price": 12.06,
   "date": "2026-12-11",
   "changePct": -12.2,
   "close": 12.06,
   "closeDate": "2026-12-11"
  },
  "DVN": {
   "price": 40.91,
   "date": "2026-12-11",
   "changePct": -5,
   "close": 40.91,
   "closeDate": "2026-12-11"
  },
  "GS": {
   "price": 792.53,
   "date": "2026-12-11",
   "changePct": 0.2,
   "close": 792.53,
   "closeDate": "2026-12-11"
  },
  "AMP": {
   "price": 466.84,
   "date": "2026-12-11",
   "changePct": -1.7,
   "close": 466.84,
   "closeDate": "2026-12-11"
  },
  "PNC": {
   "price": 197.44,
   "date": "2026-12-11",
   "changePct": -1.6,
   "close": 197.44,
   "closeDate": "2026-12-11"
  },
  "MTB": {
   "price": 190.81,
   "date": "2026-12-11",
   "changePct": -2.2,
   "close": 190.81,
   "closeDate": "2026-12-11"
  },
  "SO": {
   "price": 92.47,
   "date": "2026-12-11",
   "changePct": -1.6,
   "close": 92.47,
   "closeDate": "2026-12-11"
  },
  "WEC": {
   "price": 115.05,
   "date": "2026-12-11",
   "changePct": -2.1,
   "close": 115.05,
   "closeDate": "2026-12-11"
  },
  "TJX": {
   "price": 135.14,
   "date": "2026-12-11",
   "changePct": 1.6,
   "close": 135.14,
   "closeDate": "2026-12-11"
  },
  "ANET": {
   "price": 189.56,
   "date": "2026-12-11",
   "changePct": 0.8,
   "close": 189.56,
   "closeDate": "2026-12-11"
  },
  "GD": {
   "price": 372.24,
   "date": "2026-12-11",
   "changePct": -1.3,
   "close": 372.24,
   "closeDate": "2026-12-11"
  },
  "LMT": {
   "price": 610.34,
   "date": "2026-12-11",
   "changePct": -1.3,
   "close": 610.34,
   "closeDate": "2026-12-11"
  },
  "CB": {
   "price": 356.23,
   "date": "2026-12-11",
   "changePct": -2.8,
   "close": 356.23,
   "closeDate": "2026-12-11"
  },
  "GILD": {
   "price": 166.23,
   "date": "2026-12-11",
   "changePct": -1.9,
   "close": 166.23,
   "closeDate": "2026-12-11"
  },
  "BRK.B": {
   "price": 560.72,
   "date": "2026-12-11",
   "changePct": -0.5,
   "close": 560.72,
   "closeDate": "2026-12-11"
  },
  "TMO": {
   "price": 671.34,
   "date": "2026-12-11",
   "changePct": -0.4,
   "close": 671.34,
   "closeDate": "2026-12-11"
  },
  "ECL": {
   "price": 303.04,
   "date": "2026-12-11",
   "changePct": 1,
   "close": 303.04,
   "closeDate": "2026-12-11"
  },
  "RSG": {
   "price": 245.81,
   "date": "2026-12-11",
   "changePct": -0.3,
   "close": 245.81,
   "closeDate": "2026-12-11"
  },
  "CTAS": {
   "price": 223.09,
   "date": "2026-12-11",
   "changePct": 1.3,
   "close": 223.09,
   "closeDate": "2026-12-11"
  },
  "ADP": {
   "price": 311.3,
   "date": "2026-12-11",
   "changePct": -1.6,
   "close": 311.3,
   "closeDate": "2026-12-11"
  },
  "FAST": {
   "price": 52.41,
   "date": "2026-12-11",
   "changePct": 1.4,
   "close": 52.41,
   "closeDate": "2026-12-11"
  },
  "VRT": {
   "price": 172.29,
   "date": "2026-12-11",
   "changePct": 1.1,
   "close": 172.29,
   "closeDate": "2026-12-11"
  },
  "CSCO": {
   "price": 117.58,
   "date": "2026-12-11",
   "changePct": 1.3,
   "close": 117.58,
   "closeDate": "2026-12-11"
  },
  "TEL": {
   "price": 206.2,
   "date": "2026-12-11",
   "changePct": 3.6,
   "close": 206.2,
   "closeDate": "2026-12-11"
  },
  "RMD": {
   "price": 237.14,
   "date": "2026-12-11",
   "changePct": 2.5,
   "close": 237.14,
   "closeDate": "2026-12-11"
  },
  "DG": {
   "price": 138.26,
   "date": "2026-12-11",
   "changePct": 2.5,
   "close": 138.26,
   "closeDate": "2026-12-11"
  },
  "ABNB": {
   "price": 189.61,
   "date": "2026-12-11",
   "changePct": 3,
   "close": 189.61,
   "closeDate": "2026-12-11"
  },
  "AMAT": {
   "price": 309.87,
   "date": "2026-12-11",
   "changePct": 4.4,
   "close": 309.87,
   "closeDate": "2026-12-11"
  },
  "MEDP": {
   "price": 600.01,
   "date": "2026-12-11",
   "changePct": -1.4,
   "close": 600.01,
   "closeDate": "2026-12-11"
  },
  "CBRE": {
   "price": 135.02,
   "date": "2026-12-11",
   "changePct": 1.8,
   "close": 135.02,
   "closeDate": "2026-12-11"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5064.32,
   "date": "2026-12-11",
   "changePct": -5.4,
   "close": 5064.32,
   "closeDate": "2026-12-11",
   "at": "2026-12-12T09:17:31Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7066.17,
   "date": "2026-12-11",
   "changePct": 0.3,
   "close": 7066.17,
   "closeDate": "2026-12-11",
   "at": "2026-12-12T09:17:31Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 211.91,
   "date": "2026-12-11",
   "changePct": -0.2,
   "close": 211.91,
   "closeDate": "2026-12-11",
   "at": "2026-12-12T09:17:31Z"
  }
 }
};
