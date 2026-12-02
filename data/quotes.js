// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-02",
 "quotes": {
  "103590": {
   "price": 63300,
   "date": "2026-12-02",
   "changePct": 6,
   "close": 63300,
   "closeDate": "2026-12-02"
  },
  "105560": {
   "price": 148300,
   "date": "2026-12-02",
   "changePct": -1.2,
   "close": 148300,
   "closeDate": "2026-12-02"
  },
  "138040": {
   "price": 135900,
   "date": "2026-12-02",
   "changePct": 2,
   "close": 135900,
   "closeDate": "2026-12-02"
  },
  "139130": {
   "price": 16270,
   "date": "2026-12-02",
   "changePct": 1.8,
   "close": 16270,
   "closeDate": "2026-12-02"
  },
  "175330": {
   "price": 24000,
   "date": "2026-12-02",
   "changePct": -1.4,
   "close": 24000,
   "closeDate": "2026-12-02"
  },
  "192820": {
   "price": 335500,
   "date": "2026-12-02",
   "changePct": 2.6,
   "close": 335500,
   "closeDate": "2026-12-02"
  },
  "207940": {
   "price": 1305000,
   "date": "2026-12-02",
   "changePct": 0.4,
   "close": 1305000,
   "closeDate": "2026-12-02"
  },
  "241560": {
   "price": 48600,
   "date": "2026-12-02",
   "changePct": -0.6,
   "close": 48600,
   "closeDate": "2026-12-02"
  },
  "267250": {
   "price": 129500,
   "date": "2026-12-02",
   "changePct": -0.2,
   "close": 129500,
   "closeDate": "2026-12-02"
  },
  "267260": {
   "price": 493000,
   "date": "2026-12-02",
   "changePct": 2.7,
   "close": 493000,
   "closeDate": "2026-12-02"
  },
  "267270": {
   "price": 86000,
   "date": "2026-12-02",
   "changePct": -1.1,
   "close": 86000,
   "closeDate": "2026-12-02"
  },
  "271560": {
   "price": 112500,
   "date": "2026-12-02",
   "changePct": 0.2,
   "close": 112500,
   "closeDate": "2026-12-02"
  },
  "298040": {
   "price": 2116000,
   "date": "2026-12-02",
   "changePct": 6.6,
   "close": 2116000,
   "closeDate": "2026-12-02"
  },
  "316140": {
   "price": 31500,
   "date": "2026-12-02",
   "changePct": 0.6,
   "close": 31500,
   "closeDate": "2026-12-02"
  },
  "323410": {
   "price": 23150,
   "date": "2026-12-02",
   "changePct": -0.2,
   "close": 23150,
   "closeDate": "2026-12-02"
  },
  "361610": {
   "price": 11220,
   "date": "2026-12-02",
   "changePct": -1.5,
   "close": 11220,
   "closeDate": "2026-12-02"
  },
  "402340": {
   "price": 836000,
   "date": "2026-12-02",
   "changePct": 3.9,
   "close": 836000,
   "closeDate": "2026-12-02"
  },
  "005930": {
   "price": 195500,
   "date": "2026-12-02",
   "changePct": 1.2,
   "close": 195500,
   "closeDate": "2026-12-02"
  },
  "055550": {
   "price": 87500,
   "date": "2026-12-02",
   "changePct": 0,
   "close": 87500,
   "closeDate": "2026-12-02"
  },
  "000810": {
   "price": 570000,
   "date": "2026-12-02",
   "changePct": 0.7,
   "close": 570000,
   "closeDate": "2026-12-02"
  },
  "012450": {
   "price": 695000,
   "date": "2026-12-02",
   "changePct": 0.9,
   "close": 695000,
   "closeDate": "2026-12-02"
  },
  "009540": {
   "price": 242500,
   "date": "2026-12-02",
   "changePct": 1,
   "close": 242500,
   "closeDate": "2026-12-02"
  },
  "068270": {
   "price": 222500,
   "date": "2026-12-02",
   "changePct": 0,
   "close": 222500,
   "closeDate": "2026-12-02"
  },
  "000270": {
   "price": 98200,
   "date": "2026-12-02",
   "changePct": -0.5,
   "close": 98200,
   "closeDate": "2026-12-02"
  },
  "032640": {
   "price": 14530,
   "date": "2026-12-02",
   "changePct": 2.3,
   "close": 14530,
   "closeDate": "2026-12-02"
  },
  "029780": {
   "price": 42900,
   "date": "2026-12-02",
   "changePct": -1.5,
   "close": 42900,
   "closeDate": "2026-12-02"
  },
  "035900": {
   "price": 50200,
   "date": "2026-12-02",
   "changePct": 2.3,
   "close": 50200,
   "closeDate": "2026-12-02"
  },
  "036570": {
   "price": 188900,
   "date": "2026-12-02",
   "changePct": 1.9,
   "close": 188900,
   "closeDate": "2026-12-02"
  },
  "035720": {
   "price": 31350,
   "date": "2026-12-02",
   "changePct": 1.1,
   "close": 31350,
   "closeDate": "2026-12-02"
  },
  "001040": {
   "price": 130400,
   "date": "2026-12-02",
   "changePct": -1.4,
   "close": 130400,
   "closeDate": "2026-12-02"
  },
  "012750": {
   "price": 103000,
   "date": "2026-12-02",
   "changePct": -0.6,
   "close": 103000,
   "closeDate": "2026-12-02"
  },
  "000660": {
   "price": 1291000,
   "date": "2026-12-02",
   "changePct": 2.5,
   "close": 1291000,
   "closeDate": "2026-12-02"
  },
  "086790": {
   "price": 120800,
   "date": "2026-12-02",
   "changePct": -0.2,
   "close": 120800,
   "closeDate": "2026-12-02"
  },
  "001120": {
   "price": 33550,
   "date": "2026-12-02",
   "changePct": 0.3,
   "close": 33550,
   "closeDate": "2026-12-02"
  },
  "005830": {
   "price": 161900,
   "date": "2026-12-02",
   "changePct": -1.3,
   "close": 161900,
   "closeDate": "2026-12-02"
  },
  "066570": {
   "price": 151700,
   "date": "2026-12-02",
   "changePct": -0.7,
   "close": 151700,
   "closeDate": "2026-12-02"
  },
  "086280": {
   "price": 207500,
   "date": "2026-12-02",
   "changePct": 1.5,
   "close": 207500,
   "closeDate": "2026-12-02"
  },
  "018260": {
   "price": 216000,
   "date": "2026-12-02",
   "changePct": 0.7,
   "close": 216000,
   "closeDate": "2026-12-02"
  },
  "005850": {
   "price": 40050,
   "date": "2026-12-02",
   "changePct": -0.9,
   "close": 40050,
   "closeDate": "2026-12-02"
  },
  "005490": {
   "price": 259000,
   "date": "2026-12-02",
   "changePct": -0.8,
   "close": 259000,
   "closeDate": "2026-12-02"
  },
  "035420": {
   "price": 166200,
   "date": "2026-12-02",
   "changePct": 1,
   "close": 166200,
   "closeDate": "2026-12-02"
  },
  "010120": {
   "price": 151700,
   "date": "2026-12-02",
   "changePct": 7.4,
   "close": 151700,
   "closeDate": "2026-12-02"
  },
  "030200": {
   "price": 44100,
   "date": "2026-12-02",
   "changePct": 1.1,
   "close": 44100,
   "closeDate": "2026-12-02"
  },
  "012330": {
   "price": 336000,
   "date": "2026-12-02",
   "changePct": -2,
   "close": 336000,
   "closeDate": "2026-12-02"
  },
  "047050": {
   "price": 49400,
   "date": "2026-12-02",
   "changePct": 2.3,
   "close": 49400,
   "closeDate": "2026-12-02"
  },
  "042700": {
   "price": 176500,
   "date": "2026-12-02",
   "changePct": 1.8,
   "close": 176500,
   "closeDate": "2026-12-02"
  },
  "064400": {
   "price": 75300,
   "date": "2026-12-02",
   "changePct": -1.1,
   "close": 75300,
   "closeDate": "2026-12-02"
  },
  "095340": {
   "price": 135100,
   "date": "2026-12-02",
   "changePct": 0.6,
   "close": 135100,
   "closeDate": "2026-12-02"
  },
  "000100": {
   "price": 79700,
   "date": "2026-12-02",
   "changePct": -1.5,
   "close": 79700,
   "closeDate": "2026-12-02"
  },
  "009450": {
   "price": 64900,
   "date": "2026-12-02",
   "changePct": 1.7,
   "close": 64900,
   "closeDate": "2026-12-02"
  },
  "MSFT": {
   "price": 472.518,
   "date": "2026-12-02",
   "changePct": -0.6,
   "close": 475.46,
   "closeDate": "2026-12-01"
  },
  "V": {
   "price": 432.055,
   "date": "2026-12-02",
   "changePct": 1.7,
   "close": 424.97,
   "closeDate": "2026-12-01"
  },
  "MA": {
   "price": 673.782,
   "date": "2026-12-02",
   "changePct": 1.9,
   "close": 661.42,
   "closeDate": "2026-12-01"
  },
  "GOOGL": {
   "price": 293.629,
   "date": "2026-12-02",
   "changePct": -2.1,
   "close": 299.98,
   "closeDate": "2026-12-01"
  },
  "NVDA": {
   "price": 152.17,
   "date": "2026-12-02",
   "changePct": -2.9,
   "close": 156.67,
   "closeDate": "2026-12-01"
  },
  "META": {
   "price": 642.7,
   "date": "2026-12-02",
   "changePct": -0.8,
   "close": 647.97,
   "closeDate": "2026-12-01"
  },
  "AVGO": {
   "price": 338.36,
   "date": "2026-12-02",
   "changePct": -1,
   "close": 341.86,
   "closeDate": "2026-12-01"
  },
  "TSM": {
   "price": 370.775,
   "date": "2026-12-02",
   "changePct": -2,
   "close": 378.32,
   "closeDate": "2026-12-01"
  },
  "GM": {
   "price": 84.67,
   "date": "2026-12-02",
   "changePct": -1.1,
   "close": 85.62,
   "closeDate": "2026-12-01"
  },
  "VZ": {
   "price": 47.456,
   "date": "2026-12-02",
   "changePct": 1.4,
   "close": 46.8,
   "closeDate": "2026-12-01"
  },
  "C": {
   "price": 119.835,
   "date": "2026-12-02",
   "changePct": 0.6,
   "close": 119.09,
   "closeDate": "2026-12-01"
  },
  "DUK": {
   "price": 131.375,
   "date": "2026-12-02",
   "changePct": 0.7,
   "close": 130.44,
   "closeDate": "2026-12-01"
  },
  "KO": {
   "price": 95.26,
   "date": "2026-12-02",
   "changePct": 1.4,
   "close": 93.98,
   "closeDate": "2026-12-01"
  },
  "JNJ": {
   "price": 270.19,
   "date": "2026-12-02",
   "changePct": 1.6,
   "close": 265.81,
   "closeDate": "2026-12-01"
  },
  "LLY": {
   "price": 1416.89,
   "date": "2026-12-02",
   "changePct": 2.9,
   "close": 1376.9399,
   "closeDate": "2026-12-01"
  },
  "CI": {
   "price": 269.95,
   "date": "2026-12-02",
   "changePct": 0.9,
   "close": 267.48,
   "closeDate": "2026-12-01"
  },
  "TSLA": {
   "price": 423.34,
   "date": "2026-12-02",
   "changePct": -0.3,
   "close": 424.46,
   "closeDate": "2026-12-01"
  },
  "AAPL": {
   "price": 351.66,
   "date": "2026-12-02",
   "changePct": 0.1,
   "close": 351.19,
   "closeDate": "2026-12-01"
  },
  "MU": {
   "price": 734.05,
   "date": "2026-12-02",
   "changePct": 0.3,
   "close": 731.58,
   "closeDate": "2026-12-01"
  },
  "MDT": {
   "price": 93.97,
   "date": "2026-12-02",
   "changePct": 0.9,
   "close": 93.11,
   "closeDate": "2026-12-01"
  },
  "IREN": {
   "price": 16.125,
   "date": "2026-12-02",
   "changePct": 2.2,
   "close": 15.78,
   "closeDate": "2026-12-01"
  },
  "DVN": {
   "price": 45.485,
   "date": "2026-12-02",
   "changePct": 2.2,
   "close": 44.49,
   "closeDate": "2026-12-01"
  },
  "GS": {
   "price": 852.303,
   "date": "2026-12-02",
   "changePct": 0.4,
   "close": 849.02,
   "closeDate": "2026-12-01"
  },
  "AMP": {
   "price": 510.605,
   "date": "2026-12-02",
   "changePct": 1.2,
   "close": 504.79,
   "closeDate": "2026-12-01"
  },
  "PNC": {
   "price": 220.725,
   "date": "2026-12-02",
   "changePct": 1.2,
   "close": 218.17,
   "closeDate": "2026-12-01"
  },
  "MTB": {
   "price": 213.115,
   "date": "2026-12-02",
   "changePct": 1.6,
   "close": 209.81,
   "closeDate": "2026-12-01"
  },
  "SO": {
   "price": 95.285,
   "date": "2026-12-02",
   "changePct": 1.3,
   "close": 94.08,
   "closeDate": "2026-12-01"
  },
  "WEC": {
   "price": 118.53,
   "date": "2026-12-02",
   "changePct": 0.9,
   "close": 117.46,
   "closeDate": "2026-12-01"
  },
  "TJX": {
   "price": 135.56,
   "date": "2026-12-02",
   "changePct": -0.6,
   "close": 136.33,
   "closeDate": "2026-12-01"
  },
  "ANET": {
   "price": 195.76,
   "date": "2026-12-02",
   "changePct": 0,
   "close": 195.71,
   "closeDate": "2026-12-01"
  },
  "GD": {
   "price": 371.58,
   "date": "2026-12-02",
   "changePct": 0.9,
   "close": 368.25,
   "closeDate": "2026-12-01"
  },
  "LMT": {
   "price": 604.22,
   "date": "2026-12-02",
   "changePct": 0.8,
   "close": 599.25,
   "closeDate": "2026-12-01"
  },
  "CB": {
   "price": 376.703,
   "date": "2026-12-02",
   "changePct": 0.8,
   "close": 373.67,
   "closeDate": "2026-12-01"
  },
  "GILD": {
   "price": 175.62,
   "date": "2026-12-02",
   "changePct": 0.7,
   "close": 174.36,
   "closeDate": "2026-12-01"
  },
  "BRK.B": {
   "price": 573.515,
   "date": "2026-12-02",
   "changePct": 0,
   "close": 573.72,
   "closeDate": "2026-12-01"
  },
  "TMO": {
   "price": 700.2,
   "date": "2026-12-02",
   "changePct": 3.4,
   "close": 676.96,
   "closeDate": "2026-12-01"
  },
  "ECL": {
   "price": 310.32,
   "date": "2026-12-02",
   "changePct": 0.8,
   "close": 307.72,
   "closeDate": "2026-12-01"
  },
  "RSG": {
   "price": 249.47,
   "date": "2026-12-02",
   "changePct": 0.9,
   "close": 247.19,
   "closeDate": "2026-12-01"
  },
  "CTAS": {
   "price": 226.295,
   "date": "2026-12-02",
   "changePct": 1,
   "close": 224.15,
   "closeDate": "2026-12-01"
  },
  "ORLY": {
   "price": 93.44,
   "date": "2026-12-02",
   "changePct": 0.9,
   "close": 92.65,
   "closeDate": "2026-12-01"
  },
  "ADP": {
   "price": 315.6,
   "date": "2026-12-02",
   "changePct": 1,
   "close": 312.42,
   "closeDate": "2026-12-01"
  },
  "FAST": {
   "price": 53.365,
   "date": "2026-12-02",
   "changePct": -0.2,
   "close": 53.49,
   "closeDate": "2026-12-01"
  },
  "VRT": {
   "price": 199.44,
   "date": "2026-12-02",
   "changePct": -1.6,
   "close": 202.65,
   "closeDate": "2026-12-01"
  },
  "CSCO": {
   "price": 101.67,
   "date": "2026-12-02",
   "changePct": 0,
   "close": 101.68,
   "closeDate": "2026-12-01"
  },
  "TEL": {
   "price": 220.007,
   "date": "2026-12-02",
   "changePct": -0.5,
   "close": 221.15,
   "closeDate": "2026-12-01"
  },
  "RMD": {
   "price": 236.21,
   "date": "2026-12-02",
   "changePct": 0.5,
   "close": 235.12,
   "closeDate": "2026-12-01"
  },
  "DG": {
   "price": 131.25,
   "date": "2026-12-02",
   "changePct": -2.4,
   "close": 134.43,
   "closeDate": "2026-12-01"
  },
  "DXCM": {
   "price": 85.81,
   "date": "2026-12-02",
   "changePct": 1.2,
   "close": 84.82,
   "closeDate": "2026-12-01"
  },
  "ABNB": {
   "price": 184.74,
   "date": "2026-12-02",
   "changePct": 0.1,
   "close": 184.54,
   "closeDate": "2026-12-01"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5348.86,
   "date": "2026-12-02",
   "changePct": 1.2,
   "close": 5348.86,
   "closeDate": "2026-12-02",
   "at": "2026-12-02T16:16:35Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7410.63,
   "date": "2026-12-02",
   "changePct": 0.1,
   "close": 7404.2002,
   "closeDate": "2026-12-01",
   "at": "2026-12-02T16:16:35Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 219.85,
   "date": "2026-12-02",
   "changePct": 0.6,
   "close": 218.59,
   "closeDate": "2026-12-01",
   "at": "2026-12-02T16:16:35Z"
  }
 }
};
