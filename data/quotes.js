// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-30",
 "quotes": {
  "103590": {
   "price": 64700,
   "date": "2026-12-30",
   "changePct": -0.3,
   "close": 64700,
   "closeDate": "2026-12-30"
  },
  "105560": {
   "price": 142400,
   "date": "2026-12-30",
   "changePct": -1.7,
   "close": 142400,
   "closeDate": "2026-12-30"
  },
  "139130": {
   "price": 16150,
   "date": "2026-12-30",
   "changePct": 0.3,
   "close": 16150,
   "closeDate": "2026-12-30"
  },
  "175330": {
   "price": 23400,
   "date": "2026-12-30",
   "changePct": -0.6,
   "close": 23400,
   "closeDate": "2026-12-30"
  },
  "192820": {
   "price": 330000,
   "date": "2026-12-30",
   "changePct": -0.2,
   "close": 330000,
   "closeDate": "2026-12-30"
  },
  "207940": {
   "price": 1591000,
   "date": "2026-12-30",
   "changePct": 8.5,
   "close": 1591000,
   "closeDate": "2026-12-30"
  },
  "232140": {
   "price": 16370,
   "date": "2026-12-30",
   "changePct": 1.4,
   "close": 16370,
   "closeDate": "2026-12-30"
  },
  "241560": {
   "price": 48950,
   "date": "2026-12-30",
   "changePct": 0.1,
   "close": 48950,
   "closeDate": "2026-12-30"
  },
  "267250": {
   "price": 156700,
   "date": "2026-12-30",
   "changePct": -0.3,
   "close": 156700,
   "closeDate": "2026-12-30"
  },
  "267260": {
   "price": 575000,
   "date": "2026-12-30",
   "changePct": -0.5,
   "close": 575000,
   "closeDate": "2026-12-30"
  },
  "267270": {
   "price": 89400,
   "date": "2026-12-30",
   "changePct": 0.1,
   "close": 89400,
   "closeDate": "2026-12-30"
  },
  "271560": {
   "price": 118900,
   "date": "2026-12-30",
   "changePct": 0.3,
   "close": 118900,
   "closeDate": "2026-12-30"
  },
  "298040": {
   "price": 2231000,
   "date": "2026-12-30",
   "changePct": -3.1,
   "close": 2231000,
   "closeDate": "2026-12-30"
  },
  "316140": {
   "price": 30000,
   "date": "2026-12-30",
   "changePct": -1.8,
   "close": 30000,
   "closeDate": "2026-12-30"
  },
  "323410": {
   "price": 22050,
   "date": "2026-12-30",
   "changePct": 0.7,
   "close": 22050,
   "closeDate": "2026-12-30"
  },
  "356860": {
   "price": 45350,
   "date": "2026-12-30",
   "changePct": 0.1,
   "close": 45350,
   "closeDate": "2026-12-30"
  },
  "361610": {
   "price": 11670,
   "date": "2026-12-30",
   "changePct": 2.6,
   "close": 11670,
   "closeDate": "2026-12-30"
  },
  "402340": {
   "price": 684000,
   "date": "2026-12-30",
   "changePct": -3.3,
   "close": 684000,
   "closeDate": "2026-12-30"
  },
  "005930": {
   "price": 176100,
   "date": "2026-12-30",
   "changePct": -2.8,
   "close": 176100,
   "closeDate": "2026-12-30"
  },
  "055550": {
   "price": 86500,
   "date": "2026-12-30",
   "changePct": -1.4,
   "close": 86500,
   "closeDate": "2026-12-30"
  },
  "000810": {
   "price": 604000,
   "date": "2026-12-30",
   "changePct": 0.3,
   "close": 604000,
   "closeDate": "2026-12-30"
  },
  "012450": {
   "price": 752000,
   "date": "2026-12-30",
   "changePct": -3.2,
   "close": 752000,
   "closeDate": "2026-12-30"
  },
  "009540": {
   "price": 273500,
   "date": "2026-12-30",
   "changePct": 0.2,
   "close": 273500,
   "closeDate": "2026-12-30"
  },
  "068270": {
   "price": 232500,
   "date": "2026-12-30",
   "changePct": 3.6,
   "close": 232500,
   "closeDate": "2026-12-30"
  },
  "000270": {
   "price": 108700,
   "date": "2026-12-30",
   "changePct": -0.4,
   "close": 108700,
   "closeDate": "2026-12-30"
  },
  "032640": {
   "price": 14960,
   "date": "2026-12-30",
   "changePct": -1.3,
   "close": 14960,
   "closeDate": "2026-12-30"
  },
  "029780": {
   "price": 44400,
   "date": "2026-12-30",
   "changePct": -0.9,
   "close": 44400,
   "closeDate": "2026-12-30"
  },
  "035900": {
   "price": 53300,
   "date": "2026-12-30",
   "changePct": 9.7,
   "close": 53300,
   "closeDate": "2026-12-30"
  },
  "036570": {
   "price": 190400,
   "date": "2026-12-30",
   "changePct": 1.9,
   "close": 190400,
   "closeDate": "2026-12-30"
  },
  "035720": {
   "price": 31600,
   "date": "2026-12-30",
   "changePct": 0.8,
   "close": 31600,
   "closeDate": "2026-12-30"
  },
  "001040": {
   "price": 124500,
   "date": "2026-12-30",
   "changePct": 0,
   "close": 124500,
   "closeDate": "2026-12-30"
  },
  "012750": {
   "price": 100600,
   "date": "2026-12-30",
   "changePct": 1,
   "close": 100600,
   "closeDate": "2026-12-30"
  },
  "000660": {
   "price": 1124000,
   "date": "2026-12-30",
   "changePct": -2.9,
   "close": 1124000,
   "closeDate": "2026-12-30"
  },
  "086790": {
   "price": 113800,
   "date": "2026-12-30",
   "changePct": -1.1,
   "close": 113800,
   "closeDate": "2026-12-30"
  },
  "001120": {
   "price": 35150,
   "date": "2026-12-30",
   "changePct": 1.9,
   "close": 35150,
   "closeDate": "2026-12-30"
  },
  "005830": {
   "price": 177500,
   "date": "2026-12-30",
   "changePct": -0.4,
   "close": 177500,
   "closeDate": "2026-12-30"
  },
  "066570": {
   "price": 168200,
   "date": "2026-12-30",
   "changePct": -1.2,
   "close": 168200,
   "closeDate": "2026-12-30"
  },
  "086280": {
   "price": 228500,
   "date": "2026-12-30",
   "changePct": 0.9,
   "close": 228500,
   "closeDate": "2026-12-30"
  },
  "005850": {
   "price": 51800,
   "date": "2026-12-30",
   "changePct": -0.8,
   "close": 51800,
   "closeDate": "2026-12-30"
  },
  "005490": {
   "price": 292500,
   "date": "2026-12-30",
   "changePct": 3.5,
   "close": 292500,
   "closeDate": "2026-12-30"
  },
  "035420": {
   "price": 155100,
   "date": "2026-12-30",
   "changePct": -1.6,
   "close": 155100,
   "closeDate": "2026-12-30"
  },
  "010120": {
   "price": 156600,
   "date": "2026-12-30",
   "changePct": -3.1,
   "close": 156600,
   "closeDate": "2026-12-30"
  },
  "030200": {
   "price": 47000,
   "date": "2026-12-30",
   "changePct": -1.4,
   "close": 47000,
   "closeDate": "2026-12-30"
  },
  "012330": {
   "price": 462500,
   "date": "2026-12-30",
   "changePct": -0.1,
   "close": 462500,
   "closeDate": "2026-12-30"
  },
  "047050": {
   "price": 58000,
   "date": "2026-12-30",
   "changePct": 5.6,
   "close": 58000,
   "closeDate": "2026-12-30"
  },
  "042700": {
   "price": 162000,
   "date": "2026-12-30",
   "changePct": -1.2,
   "close": 162000,
   "closeDate": "2026-12-30"
  },
  "064400": {
   "price": 106600,
   "date": "2026-12-30",
   "changePct": 3.7,
   "close": 106600,
   "closeDate": "2026-12-30"
  },
  "095340": {
   "price": 108600,
   "date": "2026-12-30",
   "changePct": -0.5,
   "close": 108600,
   "closeDate": "2026-12-30"
  },
  "009450": {
   "price": 65600,
   "date": "2026-12-30",
   "changePct": 0,
   "close": 65600,
   "closeDate": "2026-12-30"
  },
  "096770": {
   "price": 99700,
   "date": "2026-12-30",
   "changePct": 2.8,
   "close": 99700,
   "closeDate": "2026-12-30"
  },
  "016360": {
   "price": 79200,
   "date": "2026-12-30",
   "changePct": -1.4,
   "close": 79200,
   "closeDate": "2026-12-30"
  },
  "000990": {
   "price": 75000,
   "date": "2026-12-30",
   "changePct": -0.7,
   "close": 75000,
   "closeDate": "2026-12-30"
  },
  "000640": {
   "price": 116000,
   "date": "2026-12-30",
   "changePct": 2.7,
   "close": 116000,
   "closeDate": "2026-12-30"
  },
  "MSFT": {
   "price": 461.84,
   "date": "2026-12-29",
   "changePct": -0.4,
   "close": 461.84,
   "closeDate": "2026-12-29"
  },
  "V": {
   "price": 446.89,
   "date": "2026-12-29",
   "changePct": 0,
   "close": 446.89,
   "closeDate": "2026-12-29"
  },
  "MA": {
   "price": 683.18,
   "date": "2026-12-29",
   "changePct": 0.2,
   "close": 683.18,
   "closeDate": "2026-12-29"
  },
  "GOOGL": {
   "price": 285.55,
   "date": "2026-12-29",
   "changePct": -1.6,
   "close": 285.55,
   "closeDate": "2026-12-29"
  },
  "META": {
   "price": 722.07,
   "date": "2026-12-29",
   "changePct": -1,
   "close": 722.07,
   "closeDate": "2026-12-29"
  },
  "AVGO": {
   "price": 397.98,
   "date": "2026-12-29",
   "changePct": -1.5,
   "close": 397.98,
   "closeDate": "2026-12-29"
  },
  "TSM": {
   "price": 342.59,
   "date": "2026-12-29",
   "changePct": -1.6,
   "close": 342.59,
   "closeDate": "2026-12-29"
  },
  "GM": {
   "price": 90.62,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 90.62,
   "closeDate": "2026-12-29"
  },
  "VZ": {
   "price": 51.45,
   "date": "2026-12-29",
   "changePct": 0.2,
   "close": 51.45,
   "closeDate": "2026-12-29"
  },
  "C": {
   "price": 111.68,
   "date": "2026-12-29",
   "changePct": -0.3,
   "close": 111.68,
   "closeDate": "2026-12-29"
  },
  "DUK": {
   "price": 128.91,
   "date": "2026-12-29",
   "changePct": -0.1,
   "close": 128.91,
   "closeDate": "2026-12-29"
  },
  "KO": {
   "price": 94.7,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 94.7,
   "closeDate": "2026-12-29"
  },
  "JNJ": {
   "price": 259.8,
   "date": "2026-12-29",
   "changePct": 0.3,
   "close": 259.8,
   "closeDate": "2026-12-29"
  },
  "LLY": {
   "price": 1350.39,
   "date": "2026-12-29",
   "changePct": 0.3,
   "close": 1350.39,
   "closeDate": "2026-12-29"
  },
  "CI": {
   "price": 266.4,
   "date": "2026-12-29",
   "changePct": 0.4,
   "close": 266.4,
   "closeDate": "2026-12-29"
  },
  "TSLA": {
   "price": 384.24,
   "date": "2026-12-29",
   "changePct": -0.4,
   "close": 384.24,
   "closeDate": "2026-12-29"
  },
  "AAPL": {
   "price": 343.4,
   "date": "2026-12-29",
   "changePct": -0.1,
   "close": 343.4,
   "closeDate": "2026-12-29"
  },
  "MU": {
   "price": 712.35,
   "date": "2026-12-29",
   "changePct": -4.5,
   "close": 712.35,
   "closeDate": "2026-12-29"
  },
  "MDT": {
   "price": 93.36,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 93.36,
   "closeDate": "2026-12-29"
  },
  "IREN": {
   "price": 14.12,
   "date": "2026-12-29",
   "changePct": 1.1,
   "close": 14.12,
   "closeDate": "2026-12-29"
  },
  "DVN": {
   "price": 44.12,
   "date": "2026-12-29",
   "changePct": 1.6,
   "close": 44.12,
   "closeDate": "2026-12-29"
  },
  "GS": {
   "price": 813.62,
   "date": "2026-12-29",
   "changePct": -0.5,
   "close": 813.62,
   "closeDate": "2026-12-29"
  },
  "AMP": {
   "price": 479.48,
   "date": "2026-12-29",
   "changePct": -0.6,
   "close": 479.48,
   "closeDate": "2026-12-29"
  },
  "PNC": {
   "price": 203.3,
   "date": "2026-12-29",
   "changePct": 0.1,
   "close": 203.3,
   "closeDate": "2026-12-29"
  },
  "MTB": {
   "price": 191.4,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 191.4,
   "closeDate": "2026-12-29"
  },
  "SO": {
   "price": 94.09,
   "date": "2026-12-29",
   "changePct": -0.4,
   "close": 94.09,
   "closeDate": "2026-12-29"
  },
  "WEC": {
   "price": 117.61,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 117.61,
   "closeDate": "2026-12-29"
  },
  "TJX": {
   "price": 141.18,
   "date": "2026-12-29",
   "changePct": 0.3,
   "close": 141.18,
   "closeDate": "2026-12-29"
  },
  "ANET": {
   "price": 232.72,
   "date": "2026-12-29",
   "changePct": -0.8,
   "close": 232.72,
   "closeDate": "2026-12-29"
  },
  "GD": {
   "price": 380.47,
   "date": "2026-12-29",
   "changePct": 0,
   "close": 380.47,
   "closeDate": "2026-12-29"
  },
  "LMT": {
   "price": 627.32,
   "date": "2026-12-29",
   "changePct": 0.6,
   "close": 627.32,
   "closeDate": "2026-12-29"
  },
  "CB": {
   "price": 365.1,
   "date": "2026-12-29",
   "changePct": 0.4,
   "close": 365.1,
   "closeDate": "2026-12-29"
  },
  "BRK.B": {
   "price": 590.88,
   "date": "2026-12-29",
   "changePct": 0.3,
   "close": 590.88,
   "closeDate": "2026-12-29"
  },
  "RSG": {
   "price": 251.84,
   "date": "2026-12-29",
   "changePct": 0.4,
   "close": 251.84,
   "closeDate": "2026-12-29"
  },
  "CTAS": {
   "price": 231.82,
   "date": "2026-12-29",
   "changePct": 1,
   "close": 231.82,
   "closeDate": "2026-12-29"
  },
  "ADP": {
   "price": 321.36,
   "date": "2026-12-29",
   "changePct": 0.7,
   "close": 321.36,
   "closeDate": "2026-12-29"
  },
  "FAST": {
   "price": 52.4,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 52.4,
   "closeDate": "2026-12-29"
  },
  "VRT": {
   "price": 183.45,
   "date": "2026-12-29",
   "changePct": -2.2,
   "close": 183.45,
   "closeDate": "2026-12-29"
  },
  "CSCO": {
   "price": 134.95,
   "date": "2026-12-29",
   "changePct": 2.1,
   "close": 134.95,
   "closeDate": "2026-12-29"
  },
  "TEL": {
   "price": 219.37,
   "date": "2026-12-29",
   "changePct": -0.9,
   "close": 219.37,
   "closeDate": "2026-12-29"
  },
  "RMD": {
   "price": 239.62,
   "date": "2026-12-29",
   "changePct": -0.7,
   "close": 239.62,
   "closeDate": "2026-12-29"
  },
  "DG": {
   "price": 143.97,
   "date": "2026-12-29",
   "changePct": -0.3,
   "close": 143.97,
   "closeDate": "2026-12-29"
  },
  "ABNB": {
   "price": 182.12,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 182.12,
   "closeDate": "2026-12-29"
  },
  "AMAT": {
   "price": 298.04,
   "date": "2026-12-29",
   "changePct": -2,
   "close": 298.04,
   "closeDate": "2026-12-29"
  },
  "WM": {
   "price": 243.42,
   "date": "2026-12-29",
   "changePct": 0.2,
   "close": 243.42,
   "closeDate": "2026-12-29"
  },
  "LYV": {
   "price": 194.38,
   "date": "2026-12-29",
   "changePct": -0.5,
   "close": 194.38,
   "closeDate": "2026-12-29"
  },
  "MEDP": {
   "price": 646.88,
   "date": "2026-12-29",
   "changePct": 0.1,
   "close": 646.88,
   "closeDate": "2026-12-29"
  },
  "T": {
   "price": 24.41,
   "date": "2026-12-29",
   "changePct": -0.3,
   "close": 24.41,
   "closeDate": "2026-12-29"
  },
  "SSNC": {
   "price": 81.83,
   "date": "2026-12-29",
   "changePct": 0.1,
   "close": 81.83,
   "closeDate": "2026-12-29"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5177.8,
   "date": "2026-12-30",
   "changePct": -1.2,
   "close": 5177.8,
   "closeDate": "2026-12-30",
   "at": "2026-12-30T09:12:34Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7393.4,
   "date": "2026-12-29",
   "changePct": -0.3,
   "close": 7393.4,
   "closeDate": "2026-12-29",
   "at": "2026-12-30T09:12:34Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 217.38,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 217.38,
   "closeDate": "2026-12-29",
   "at": "2026-12-30T09:12:34Z"
  }
 }
};
