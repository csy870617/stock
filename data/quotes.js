// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-15",
 "quotes": {
  "103590": {
   "price": 60200,
   "date": "2026-12-15",
   "changePct": -0.5,
   "close": 60200,
   "closeDate": "2026-12-15"
  },
  "105560": {
   "price": 134000,
   "date": "2026-12-15",
   "changePct": -7.1,
   "close": 134000,
   "closeDate": "2026-12-15"
  },
  "139130": {
   "price": 14640,
   "date": "2026-12-15",
   "changePct": -5.3,
   "close": 14640,
   "closeDate": "2026-12-15"
  },
  "175330": {
   "price": 21850,
   "date": "2026-12-15",
   "changePct": -6.6,
   "close": 21850,
   "closeDate": "2026-12-15"
  },
  "192820": {
   "price": 355000,
   "date": "2026-12-15",
   "changePct": 1.7,
   "close": 355000,
   "closeDate": "2026-12-15"
  },
  "207940": {
   "price": 1425000,
   "date": "2026-12-15",
   "changePct": -6.2,
   "close": 1425000,
   "closeDate": "2026-12-15"
  },
  "241560": {
   "price": 47600,
   "date": "2026-12-15",
   "changePct": -0.9,
   "close": 47600,
   "closeDate": "2026-12-15"
  },
  "267250": {
   "price": 153300,
   "date": "2026-12-15",
   "changePct": -2.5,
   "close": 153300,
   "closeDate": "2026-12-15"
  },
  "267260": {
   "price": 507000,
   "date": "2026-12-15",
   "changePct": -0.8,
   "close": 507000,
   "closeDate": "2026-12-15"
  },
  "267270": {
   "price": 84600,
   "date": "2026-12-15",
   "changePct": 0,
   "close": 84600,
   "closeDate": "2026-12-15"
  },
  "271560": {
   "price": 116400,
   "date": "2026-12-15",
   "changePct": -1.5,
   "close": 116400,
   "closeDate": "2026-12-15"
  },
  "298040": {
   "price": 2078000,
   "date": "2026-12-15",
   "changePct": 1.2,
   "close": 2078000,
   "closeDate": "2026-12-15"
  },
  "316140": {
   "price": 28450,
   "date": "2026-12-15",
   "changePct": -6.6,
   "close": 28450,
   "closeDate": "2026-12-15"
  },
  "323410": {
   "price": 21150,
   "date": "2026-12-15",
   "changePct": -4.9,
   "close": 21150,
   "closeDate": "2026-12-15"
  },
  "361610": {
   "price": 10850,
   "date": "2026-12-15",
   "changePct": -2.3,
   "close": 10850,
   "closeDate": "2026-12-15"
  },
  "402340": {
   "price": 678000,
   "date": "2026-12-15",
   "changePct": -1.3,
   "close": 678000,
   "closeDate": "2026-12-15"
  },
  "005930": {
   "price": 171700,
   "date": "2026-12-15",
   "changePct": -2.2,
   "close": 171700,
   "closeDate": "2026-12-15"
  },
  "055550": {
   "price": 80100,
   "date": "2026-12-15",
   "changePct": -7.4,
   "close": 80100,
   "closeDate": "2026-12-15"
  },
  "000810": {
   "price": 511000,
   "date": "2026-12-15",
   "changePct": -3.6,
   "close": 511000,
   "closeDate": "2026-12-15"
  },
  "012450": {
   "price": 675000,
   "date": "2026-12-15",
   "changePct": -3.3,
   "close": 675000,
   "closeDate": "2026-12-15"
  },
  "009540": {
   "price": 258000,
   "date": "2026-12-15",
   "changePct": -1.3,
   "close": 258000,
   "closeDate": "2026-12-15"
  },
  "068270": {
   "price": 215000,
   "date": "2026-12-15",
   "changePct": -5.1,
   "close": 215000,
   "closeDate": "2026-12-15"
  },
  "000270": {
   "price": 98900,
   "date": "2026-12-15",
   "changePct": -0.5,
   "close": 98900,
   "closeDate": "2026-12-15"
  },
  "032640": {
   "price": 14910,
   "date": "2026-12-15",
   "changePct": -2.7,
   "close": 14910,
   "closeDate": "2026-12-15"
  },
  "029780": {
   "price": 41200,
   "date": "2026-12-15",
   "changePct": -2.6,
   "close": 41200,
   "closeDate": "2026-12-15"
  },
  "035900": {
   "price": 47600,
   "date": "2026-12-15",
   "changePct": -2.6,
   "close": 47600,
   "closeDate": "2026-12-15"
  },
  "036570": {
   "price": 190200,
   "date": "2026-12-15",
   "changePct": -1.1,
   "close": 190200,
   "closeDate": "2026-12-15"
  },
  "035720": {
   "price": 31300,
   "date": "2026-12-15",
   "changePct": -1.7,
   "close": 31300,
   "closeDate": "2026-12-15"
  },
  "001040": {
   "price": 125700,
   "date": "2026-12-15",
   "changePct": -7.2,
   "close": 125700,
   "closeDate": "2026-12-15"
  },
  "012750": {
   "price": 104000,
   "date": "2026-12-15",
   "changePct": 1.3,
   "close": 104000,
   "closeDate": "2026-12-15"
  },
  "000660": {
   "price": 1155000,
   "date": "2026-12-15",
   "changePct": -3,
   "close": 1155000,
   "closeDate": "2026-12-15"
  },
  "086790": {
   "price": 105600,
   "date": "2026-12-15",
   "changePct": -7.8,
   "close": 105600,
   "closeDate": "2026-12-15"
  },
  "001120": {
   "price": 33600,
   "date": "2026-12-15",
   "changePct": -4.7,
   "close": 33600,
   "closeDate": "2026-12-15"
  },
  "005830": {
   "price": 151700,
   "date": "2026-12-15",
   "changePct": -4.5,
   "close": 151700,
   "closeDate": "2026-12-15"
  },
  "066570": {
   "price": 151400,
   "date": "2026-12-15",
   "changePct": -0.1,
   "close": 151400,
   "closeDate": "2026-12-15"
  },
  "086280": {
   "price": 216000,
   "date": "2026-12-15",
   "changePct": 0.7,
   "close": 216000,
   "closeDate": "2026-12-15"
  },
  "018260": {
   "price": 286500,
   "date": "2026-12-15",
   "changePct": 3.1,
   "close": 286500,
   "closeDate": "2026-12-15"
  },
  "005850": {
   "price": 48350,
   "date": "2026-12-15",
   "changePct": -7.9,
   "close": 48350,
   "closeDate": "2026-12-15"
  },
  "005490": {
   "price": 274500,
   "date": "2026-12-15",
   "changePct": -1.1,
   "close": 274500,
   "closeDate": "2026-12-15"
  },
  "035420": {
   "price": 155900,
   "date": "2026-12-15",
   "changePct": -2.3,
   "close": 155900,
   "closeDate": "2026-12-15"
  },
  "010120": {
   "price": 145600,
   "date": "2026-12-15",
   "changePct": 1.2,
   "close": 145600,
   "closeDate": "2026-12-15"
  },
  "030200": {
   "price": 47100,
   "date": "2026-12-15",
   "changePct": 2.6,
   "close": 47100,
   "closeDate": "2026-12-15"
  },
  "012330": {
   "price": 389000,
   "date": "2026-12-15",
   "changePct": -0.1,
   "close": 389000,
   "closeDate": "2026-12-15"
  },
  "047050": {
   "price": 53300,
   "date": "2026-12-15",
   "changePct": -3.1,
   "close": 53300,
   "closeDate": "2026-12-15"
  },
  "042700": {
   "price": 162900,
   "date": "2026-12-15",
   "changePct": -1.2,
   "close": 162900,
   "closeDate": "2026-12-15"
  },
  "064400": {
   "price": 93900,
   "date": "2026-12-15",
   "changePct": 1.4,
   "close": 93900,
   "closeDate": "2026-12-15"
  },
  "095340": {
   "price": 112000,
   "date": "2026-12-15",
   "changePct": 0.4,
   "close": 112000,
   "closeDate": "2026-12-15"
  },
  "009450": {
   "price": 62500,
   "date": "2026-12-15",
   "changePct": -2.2,
   "close": 62500,
   "closeDate": "2026-12-15"
  },
  "096770": {
   "price": 92500,
   "date": "2026-12-15",
   "changePct": -1.8,
   "close": 92500,
   "closeDate": "2026-12-15"
  },
  "090430": {
   "price": 141600,
   "date": "2026-12-15",
   "changePct": -2.3,
   "close": 141600,
   "closeDate": "2026-12-15"
  },
  "MSFT": {
   "price": 428.19,
   "date": "2026-12-14",
   "changePct": -2.7,
   "close": 428.19,
   "closeDate": "2026-12-14"
  },
  "V": {
   "price": 428.69,
   "date": "2026-12-14",
   "changePct": -0.2,
   "close": 428.69,
   "closeDate": "2026-12-14"
  },
  "MA": {
   "price": 656.65,
   "date": "2026-12-14",
   "changePct": -0.7,
   "close": 656.65,
   "closeDate": "2026-12-14"
  },
  "GOOGL": {
   "price": 266.59,
   "date": "2026-12-14",
   "changePct": -0.8,
   "close": 266.59,
   "closeDate": "2026-12-14"
  },
  "META": {
   "price": 659.14,
   "date": "2026-12-14",
   "changePct": -4.1,
   "close": 659.14,
   "closeDate": "2026-12-14"
  },
  "AVGO": {
   "price": 348.12,
   "date": "2026-12-14",
   "changePct": -0.8,
   "close": 348.12,
   "closeDate": "2026-12-14"
  },
  "TSM": {
   "price": 323.2,
   "date": "2026-12-14",
   "changePct": -2.3,
   "close": 323.2,
   "closeDate": "2026-12-14"
  },
  "GM": {
   "price": 83.2,
   "date": "2026-12-14",
   "changePct": -1.1,
   "close": 83.2,
   "closeDate": "2026-12-14"
  },
  "VZ": {
   "price": 48.54,
   "date": "2026-12-14",
   "changePct": 1.3,
   "close": 48.54,
   "closeDate": "2026-12-14"
  },
  "C": {
   "price": 106.32,
   "date": "2026-12-14",
   "changePct": -1.3,
   "close": 106.32,
   "closeDate": "2026-12-14"
  },
  "DUK": {
   "price": 126.66,
   "date": "2026-12-14",
   "changePct": -0.1,
   "close": 126.66,
   "closeDate": "2026-12-14"
  },
  "KO": {
   "price": 93.43,
   "date": "2026-12-14",
   "changePct": -0.8,
   "close": 93.43,
   "closeDate": "2026-12-14"
  },
  "JNJ": {
   "price": 259.54,
   "date": "2026-12-14",
   "changePct": 0.4,
   "close": 259.54,
   "closeDate": "2026-12-14"
  },
  "LLY": {
   "price": 1363.35,
   "date": "2026-12-14",
   "changePct": -0.8,
   "close": 1363.35,
   "closeDate": "2026-12-14"
  },
  "CI": {
   "price": 255.42,
   "date": "2026-12-14",
   "changePct": -1.4,
   "close": 255.42,
   "closeDate": "2026-12-14"
  },
  "TSLA": {
   "price": 362.57,
   "date": "2026-12-14",
   "changePct": 3.8,
   "close": 362.57,
   "closeDate": "2026-12-14"
  },
  "AAPL": {
   "price": 332.67,
   "date": "2026-12-14",
   "changePct": -1.8,
   "close": 332.67,
   "closeDate": "2026-12-14"
  },
  "MU": {
   "price": 739.65,
   "date": "2026-12-14",
   "changePct": -2.3,
   "close": 739.65,
   "closeDate": "2026-12-14"
  },
  "MDT": {
   "price": 93.36,
   "date": "2026-12-14",
   "changePct": 2.3,
   "close": 93.36,
   "closeDate": "2026-12-14"
  },
  "IREN": {
   "price": 11.54,
   "date": "2026-12-14",
   "changePct": -4.3,
   "close": 11.54,
   "closeDate": "2026-12-14"
  },
  "DVN": {
   "price": 40.5,
   "date": "2026-12-14",
   "changePct": -1,
   "close": 40.5,
   "closeDate": "2026-12-14"
  },
  "GS": {
   "price": 778.32,
   "date": "2026-12-14",
   "changePct": -1.8,
   "close": 778.32,
   "closeDate": "2026-12-14"
  },
  "AMP": {
   "price": 463.87,
   "date": "2026-12-14",
   "changePct": -0.6,
   "close": 463.87,
   "closeDate": "2026-12-14"
  },
  "PNC": {
   "price": 193.5,
   "date": "2026-12-14",
   "changePct": -2,
   "close": 193.5,
   "closeDate": "2026-12-14"
  },
  "MTB": {
   "price": 188.04,
   "date": "2026-12-14",
   "changePct": -1.5,
   "close": 188.04,
   "closeDate": "2026-12-14"
  },
  "SO": {
   "price": 92.4,
   "date": "2026-12-14",
   "changePct": -0.1,
   "close": 92.4,
   "closeDate": "2026-12-14"
  },
  "WEC": {
   "price": 115.17,
   "date": "2026-12-14",
   "changePct": 0.1,
   "close": 115.17,
   "closeDate": "2026-12-14"
  },
  "TJX": {
   "price": 138.39,
   "date": "2026-12-14",
   "changePct": 2.4,
   "close": 138.39,
   "closeDate": "2026-12-14"
  },
  "ANET": {
   "price": 189.23,
   "date": "2026-12-14",
   "changePct": -0.2,
   "close": 189.23,
   "closeDate": "2026-12-14"
  },
  "GD": {
   "price": 372.88,
   "date": "2026-12-14",
   "changePct": 0.2,
   "close": 372.88,
   "closeDate": "2026-12-14"
  },
  "LMT": {
   "price": 610.31,
   "date": "2026-12-14",
   "changePct": 0,
   "close": 610.31,
   "closeDate": "2026-12-14"
  },
  "CB": {
   "price": 354.91,
   "date": "2026-12-14",
   "changePct": -0.4,
   "close": 354.91,
   "closeDate": "2026-12-14"
  },
  "GILD": {
   "price": 159.62,
   "date": "2026-12-14",
   "changePct": -4,
   "close": 159.62,
   "closeDate": "2026-12-14"
  },
  "BRK.B": {
   "price": 561.38,
   "date": "2026-12-14",
   "changePct": 0.1,
   "close": 561.38,
   "closeDate": "2026-12-14"
  },
  "TMO": {
   "price": 672.39,
   "date": "2026-12-14",
   "changePct": 0.2,
   "close": 672.39,
   "closeDate": "2026-12-14"
  },
  "ECL": {
   "price": 301.91,
   "date": "2026-12-14",
   "changePct": -0.4,
   "close": 301.91,
   "closeDate": "2026-12-14"
  },
  "RSG": {
   "price": 244.44,
   "date": "2026-12-14",
   "changePct": -0.6,
   "close": 244.44,
   "closeDate": "2026-12-14"
  },
  "CTAS": {
   "price": 220.56,
   "date": "2026-12-14",
   "changePct": -1.1,
   "close": 220.56,
   "closeDate": "2026-12-14"
  },
  "ADP": {
   "price": 308.4,
   "date": "2026-12-14",
   "changePct": -0.9,
   "close": 308.4,
   "closeDate": "2026-12-14"
  },
  "FAST": {
   "price": 51.83,
   "date": "2026-12-14",
   "changePct": -1.1,
   "close": 51.83,
   "closeDate": "2026-12-14"
  },
  "VRT": {
   "price": 170.58,
   "date": "2026-12-14",
   "changePct": -1,
   "close": 170.58,
   "closeDate": "2026-12-14"
  },
  "CSCO": {
   "price": 119.01,
   "date": "2026-12-14",
   "changePct": 1.2,
   "close": 119.01,
   "closeDate": "2026-12-14"
  },
  "TEL": {
   "price": 202.7,
   "date": "2026-12-14",
   "changePct": -1.7,
   "close": 202.7,
   "closeDate": "2026-12-14"
  },
  "RMD": {
   "price": 239.58,
   "date": "2026-12-14",
   "changePct": 1,
   "close": 239.58,
   "closeDate": "2026-12-14"
  },
  "DG": {
   "price": 139.17,
   "date": "2026-12-14",
   "changePct": 0.7,
   "close": 139.17,
   "closeDate": "2026-12-14"
  },
  "ABNB": {
   "price": 185.78,
   "date": "2026-12-14",
   "changePct": -2,
   "close": 185.78,
   "closeDate": "2026-12-14"
  },
  "AMAT": {
   "price": 297.27,
   "date": "2026-12-14",
   "changePct": -4.1,
   "close": 297.27,
   "closeDate": "2026-12-14"
  },
  "MEDP": {
   "price": 608.6,
   "date": "2026-12-14",
   "changePct": 1.4,
   "close": 608.6,
   "closeDate": "2026-12-14"
  },
  "CBRE": {
   "price": 131.84,
   "date": "2026-12-14",
   "changePct": -2.4,
   "close": 131.84,
   "closeDate": "2026-12-14"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5010.04,
   "date": "2026-12-15",
   "changePct": -2.4,
   "close": 5010.04,
   "closeDate": "2026-12-15",
   "at": "2026-12-15T09:12:37Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 6984.58,
   "date": "2026-12-14",
   "changePct": -1.2,
   "close": 6984.58,
   "closeDate": "2026-12-14",
   "at": "2026-12-15T09:12:37Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 210.23,
   "date": "2026-12-14",
   "changePct": -0.8,
   "close": 210.23,
   "closeDate": "2026-12-14",
   "at": "2026-12-15T09:12:37Z"
  }
 }
};
