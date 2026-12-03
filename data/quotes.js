// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-03",
 "quotes": {
  "103590": {
   "price": 69100,
   "date": "2026-12-03",
   "changePct": 9.2,
   "close": 69100,
   "closeDate": "2026-12-03"
  },
  "105560": {
   "price": 150500,
   "date": "2026-12-03",
   "changePct": 1.5,
   "close": 150500,
   "closeDate": "2026-12-03"
  },
  "138040": {
   "price": 134800,
   "date": "2026-12-03",
   "changePct": -0.8,
   "close": 134800,
   "closeDate": "2026-12-03"
  },
  "139130": {
   "price": 16430,
   "date": "2026-12-03",
   "changePct": 1,
   "close": 16430,
   "closeDate": "2026-12-03"
  },
  "175330": {
   "price": 24350,
   "date": "2026-12-03",
   "changePct": 1.5,
   "close": 24350,
   "closeDate": "2026-12-03"
  },
  "192820": {
   "price": 334500,
   "date": "2026-12-03",
   "changePct": -0.3,
   "close": 334500,
   "closeDate": "2026-12-03"
  },
  "207940": {
   "price": 1308000,
   "date": "2026-12-03",
   "changePct": 0.2,
   "close": 1308000,
   "closeDate": "2026-12-03"
  },
  "241560": {
   "price": 49350,
   "date": "2026-12-03",
   "changePct": 1.5,
   "close": 49350,
   "closeDate": "2026-12-03"
  },
  "267250": {
   "price": 134000,
   "date": "2026-12-03",
   "changePct": 3.5,
   "close": 134000,
   "closeDate": "2026-12-03"
  },
  "267260": {
   "price": 592000,
   "date": "2026-12-03",
   "changePct": 20.1,
   "close": 592000,
   "closeDate": "2026-12-03"
  },
  "267270": {
   "price": 88400,
   "date": "2026-12-03",
   "changePct": 2.8,
   "close": 88400,
   "closeDate": "2026-12-03"
  },
  "271560": {
   "price": 113800,
   "date": "2026-12-03",
   "changePct": 1.2,
   "close": 113800,
   "closeDate": "2026-12-03"
  },
  "298040": {
   "price": 2404000,
   "date": "2026-12-03",
   "changePct": 13.6,
   "close": 2404000,
   "closeDate": "2026-12-03"
  },
  "316140": {
   "price": 31850,
   "date": "2026-12-03",
   "changePct": 1.1,
   "close": 31850,
   "closeDate": "2026-12-03"
  },
  "323410": {
   "price": 22900,
   "date": "2026-12-03",
   "changePct": -1.1,
   "close": 22900,
   "closeDate": "2026-12-03"
  },
  "361610": {
   "price": 11660,
   "date": "2026-12-03",
   "changePct": 3.9,
   "close": 11660,
   "closeDate": "2026-12-03"
  },
  "402340": {
   "price": 851000,
   "date": "2026-12-03",
   "changePct": 1.8,
   "close": 851000,
   "closeDate": "2026-12-03"
  },
  "005930": {
   "price": 201000,
   "date": "2026-12-03",
   "changePct": 2.8,
   "close": 201000,
   "closeDate": "2026-12-03"
  },
  "055550": {
   "price": 87900,
   "date": "2026-12-03",
   "changePct": 0.5,
   "close": 87900,
   "closeDate": "2026-12-03"
  },
  "000810": {
   "price": 566000,
   "date": "2026-12-03",
   "changePct": -0.7,
   "close": 566000,
   "closeDate": "2026-12-03"
  },
  "012450": {
   "price": 751000,
   "date": "2026-12-03",
   "changePct": 8.1,
   "close": 751000,
   "closeDate": "2026-12-03"
  },
  "009540": {
   "price": 252500,
   "date": "2026-12-03",
   "changePct": 4.1,
   "close": 252500,
   "closeDate": "2026-12-03"
  },
  "068270": {
   "price": 219000,
   "date": "2026-12-03",
   "changePct": -1.6,
   "close": 219000,
   "closeDate": "2026-12-03"
  },
  "000270": {
   "price": 99000,
   "date": "2026-12-03",
   "changePct": 0.8,
   "close": 99000,
   "closeDate": "2026-12-03"
  },
  "032640": {
   "price": 14620,
   "date": "2026-12-03",
   "changePct": 0.6,
   "close": 14620,
   "closeDate": "2026-12-03"
  },
  "029780": {
   "price": 42900,
   "date": "2026-12-03",
   "changePct": 0,
   "close": 42900,
   "closeDate": "2026-12-03"
  },
  "035900": {
   "price": 49400,
   "date": "2026-12-03",
   "changePct": -1.6,
   "close": 49400,
   "closeDate": "2026-12-03"
  },
  "036570": {
   "price": 188600,
   "date": "2026-12-03",
   "changePct": -0.2,
   "close": 188600,
   "closeDate": "2026-12-03"
  },
  "035720": {
   "price": 31750,
   "date": "2026-12-03",
   "changePct": 1.3,
   "close": 31750,
   "closeDate": "2026-12-03"
  },
  "001040": {
   "price": 131400,
   "date": "2026-12-03",
   "changePct": 0.8,
   "close": 131400,
   "closeDate": "2026-12-03"
  },
  "012750": {
   "price": 105700,
   "date": "2026-12-03",
   "changePct": 2.6,
   "close": 105700,
   "closeDate": "2026-12-03"
  },
  "000660": {
   "price": 1337000,
   "date": "2026-12-03",
   "changePct": 3.6,
   "close": 1337000,
   "closeDate": "2026-12-03"
  },
  "086790": {
   "price": 121900,
   "date": "2026-12-03",
   "changePct": 0.9,
   "close": 121900,
   "closeDate": "2026-12-03"
  },
  "001120": {
   "price": 34550,
   "date": "2026-12-03",
   "changePct": 3,
   "close": 34550,
   "closeDate": "2026-12-03"
  },
  "005830": {
   "price": 162200,
   "date": "2026-12-03",
   "changePct": 0.2,
   "close": 162200,
   "closeDate": "2026-12-03"
  },
  "066570": {
   "price": 164000,
   "date": "2026-12-03",
   "changePct": 8.1,
   "close": 164000,
   "closeDate": "2026-12-03"
  },
  "086280": {
   "price": 211500,
   "date": "2026-12-03",
   "changePct": 1.9,
   "close": 211500,
   "closeDate": "2026-12-03"
  },
  "018260": {
   "price": 232500,
   "date": "2026-12-03",
   "changePct": 7.6,
   "close": 232500,
   "closeDate": "2026-12-03"
  },
  "005850": {
   "price": 40800,
   "date": "2026-12-03",
   "changePct": 1.9,
   "close": 40800,
   "closeDate": "2026-12-03"
  },
  "005490": {
   "price": 269000,
   "date": "2026-12-03",
   "changePct": 3.9,
   "close": 269000,
   "closeDate": "2026-12-03"
  },
  "035420": {
   "price": 169600,
   "date": "2026-12-03",
   "changePct": 2,
   "close": 169600,
   "closeDate": "2026-12-03"
  },
  "010120": {
   "price": 172000,
   "date": "2026-12-03",
   "changePct": 13.4,
   "close": 172000,
   "closeDate": "2026-12-03"
  },
  "030200": {
   "price": 44000,
   "date": "2026-12-03",
   "changePct": -0.2,
   "close": 44000,
   "closeDate": "2026-12-03"
  },
  "012330": {
   "price": 355500,
   "date": "2026-12-03",
   "changePct": 5.8,
   "close": 355500,
   "closeDate": "2026-12-03"
  },
  "047050": {
   "price": 50800,
   "date": "2026-12-03",
   "changePct": 2.8,
   "close": 50800,
   "closeDate": "2026-12-03"
  },
  "042700": {
   "price": 183200,
   "date": "2026-12-03",
   "changePct": 3.8,
   "close": 183200,
   "closeDate": "2026-12-03"
  },
  "064400": {
   "price": 90800,
   "date": "2026-12-03",
   "changePct": 20.6,
   "close": 90800,
   "closeDate": "2026-12-03"
  },
  "095340": {
   "price": 140200,
   "date": "2026-12-03",
   "changePct": 3.8,
   "close": 140200,
   "closeDate": "2026-12-03"
  },
  "000100": {
   "price": 79000,
   "date": "2026-12-03",
   "changePct": -0.9,
   "close": 79000,
   "closeDate": "2026-12-03"
  },
  "009450": {
   "price": 65400,
   "date": "2026-12-03",
   "changePct": 0.8,
   "close": 65400,
   "closeDate": "2026-12-03"
  },
  "MSFT": {
   "price": 476.54,
   "date": "2026-12-02",
   "changePct": 0.2,
   "close": 476.54,
   "closeDate": "2026-12-02"
  },
  "V": {
   "price": 433.11,
   "date": "2026-12-02",
   "changePct": 1.9,
   "close": 433.11,
   "closeDate": "2026-12-02"
  },
  "MA": {
   "price": 672.19,
   "date": "2026-12-02",
   "changePct": 1.6,
   "close": 672.19,
   "closeDate": "2026-12-02"
  },
  "GOOGL": {
   "price": 291.63,
   "date": "2026-12-02",
   "changePct": -2.8,
   "close": 291.63,
   "closeDate": "2026-12-02"
  },
  "NVDA": {
   "price": 151.72,
   "date": "2026-12-02",
   "changePct": -3.2,
   "close": 151.72,
   "closeDate": "2026-12-02"
  },
  "META": {
   "price": 646.3,
   "date": "2026-12-02",
   "changePct": -0.3,
   "close": 646.3,
   "closeDate": "2026-12-02"
  },
  "AVGO": {
   "price": 340.36,
   "date": "2026-12-02",
   "changePct": -0.4,
   "close": 340.36,
   "closeDate": "2026-12-02"
  },
  "TSM": {
   "price": 370.61,
   "date": "2026-12-02",
   "changePct": -2,
   "close": 370.61,
   "closeDate": "2026-12-02"
  },
  "GM": {
   "price": 81.86,
   "date": "2026-12-02",
   "changePct": -4.4,
   "close": 81.86,
   "closeDate": "2026-12-02"
  },
  "VZ": {
   "price": 47.82,
   "date": "2026-12-02",
   "changePct": 2.2,
   "close": 47.82,
   "closeDate": "2026-12-02"
  },
  "C": {
   "price": 119.17,
   "date": "2026-12-02",
   "changePct": 0.1,
   "close": 119.17,
   "closeDate": "2026-12-02"
  },
  "DUK": {
   "price": 131.31,
   "date": "2026-12-02",
   "changePct": 0.7,
   "close": 131.31,
   "closeDate": "2026-12-02"
  },
  "KO": {
   "price": 94.58,
   "date": "2026-12-02",
   "changePct": 0.6,
   "close": 94.58,
   "closeDate": "2026-12-02"
  },
  "JNJ": {
   "price": 267.53,
   "date": "2026-12-02",
   "changePct": 0.6,
   "close": 267.53,
   "closeDate": "2026-12-02"
  },
  "LLY": {
   "price": 1410.55,
   "date": "2026-12-02",
   "changePct": 2.4,
   "close": 1410.55,
   "closeDate": "2026-12-02"
  },
  "CI": {
   "price": 269.59,
   "date": "2026-12-02",
   "changePct": 0.8,
   "close": 269.59,
   "closeDate": "2026-12-02"
  },
  "TSLA": {
   "price": 424.59,
   "date": "2026-12-02",
   "changePct": 0,
   "close": 424.59,
   "closeDate": "2026-12-02"
  },
  "AAPL": {
   "price": 350.95,
   "date": "2026-12-02",
   "changePct": -0.1,
   "close": 350.95,
   "closeDate": "2026-12-02"
  },
  "MU": {
   "price": 719.51,
   "date": "2026-12-02",
   "changePct": -1.6,
   "close": 719.51,
   "closeDate": "2026-12-02"
  },
  "MDT": {
   "price": 94.56,
   "date": "2026-12-02",
   "changePct": 1.6,
   "close": 94.56,
   "closeDate": "2026-12-02"
  },
  "IREN": {
   "price": 16.26,
   "date": "2026-12-02",
   "changePct": 3,
   "close": 16.26,
   "closeDate": "2026-12-02"
  },
  "DVN": {
   "price": 44.76,
   "date": "2026-12-02",
   "changePct": 0.6,
   "close": 44.76,
   "closeDate": "2026-12-02"
  },
  "GS": {
   "price": 846.95,
   "date": "2026-12-02",
   "changePct": -0.2,
   "close": 846.95,
   "closeDate": "2026-12-02"
  },
  "AMP": {
   "price": 500.37,
   "date": "2026-12-02",
   "changePct": -0.9,
   "close": 500.37,
   "closeDate": "2026-12-02"
  },
  "PNC": {
   "price": 219.56,
   "date": "2026-12-02",
   "changePct": 0.6,
   "close": 219.56,
   "closeDate": "2026-12-02"
  },
  "MTB": {
   "price": 211.74,
   "date": "2026-12-02",
   "changePct": 0.9,
   "close": 211.74,
   "closeDate": "2026-12-02"
  },
  "SO": {
   "price": 95.89,
   "date": "2026-12-02",
   "changePct": 1.9,
   "close": 95.89,
   "closeDate": "2026-12-02"
  },
  "WEC": {
   "price": 118.75,
   "date": "2026-12-02",
   "changePct": 1.1,
   "close": 118.75,
   "closeDate": "2026-12-02"
  },
  "TJX": {
   "price": 136.62,
   "date": "2026-12-02",
   "changePct": 0.2,
   "close": 136.62,
   "closeDate": "2026-12-02"
  },
  "ANET": {
   "price": 198.88,
   "date": "2026-12-02",
   "changePct": 1.6,
   "close": 198.88,
   "closeDate": "2026-12-02"
  },
  "GD": {
   "price": 371.48,
   "date": "2026-12-02",
   "changePct": 0.9,
   "close": 371.48,
   "closeDate": "2026-12-02"
  },
  "LMT": {
   "price": 606.65,
   "date": "2026-12-02",
   "changePct": 1.2,
   "close": 606.65,
   "closeDate": "2026-12-02"
  },
  "CB": {
   "price": 376.83,
   "date": "2026-12-02",
   "changePct": 0.8,
   "close": 376.83,
   "closeDate": "2026-12-02"
  },
  "GILD": {
   "price": 174.21,
   "date": "2026-12-02",
   "changePct": -0.1,
   "close": 174.21,
   "closeDate": "2026-12-02"
  },
  "BRK.B": {
   "price": 575.96,
   "date": "2026-12-02",
   "changePct": 0.4,
   "close": 575.96,
   "closeDate": "2026-12-02"
  },
  "TMO": {
   "price": 702.5,
   "date": "2026-12-02",
   "changePct": 3.8,
   "close": 702.5,
   "closeDate": "2026-12-02"
  },
  "ECL": {
   "price": 310.43,
   "date": "2026-12-02",
   "changePct": 0.9,
   "close": 310.43,
   "closeDate": "2026-12-02"
  },
  "RSG": {
   "price": 248.78,
   "date": "2026-12-02",
   "changePct": 0.6,
   "close": 248.78,
   "closeDate": "2026-12-02"
  },
  "CTAS": {
   "price": 223.65,
   "date": "2026-12-02",
   "changePct": -0.2,
   "close": 223.65,
   "closeDate": "2026-12-02"
  },
  "ORLY": {
   "price": 93.08,
   "date": "2026-12-02",
   "changePct": 0.5,
   "close": 93.08,
   "closeDate": "2026-12-02"
  },
  "ADP": {
   "price": 317.16,
   "date": "2026-12-02",
   "changePct": 1.5,
   "close": 317.16,
   "closeDate": "2026-12-02"
  },
  "FAST": {
   "price": 53.26,
   "date": "2026-12-02",
   "changePct": -0.4,
   "close": 53.26,
   "closeDate": "2026-12-02"
  },
  "VRT": {
   "price": 202.97,
   "date": "2026-12-02",
   "changePct": 0.2,
   "close": 202.97,
   "closeDate": "2026-12-02"
  },
  "CSCO": {
   "price": 101.44,
   "date": "2026-12-02",
   "changePct": -0.2,
   "close": 101.44,
   "closeDate": "2026-12-02"
  },
  "TEL": {
   "price": 212.98,
   "date": "2026-12-02",
   "changePct": -3.7,
   "close": 212.98,
   "closeDate": "2026-12-02"
  },
  "RMD": {
   "price": 236.41,
   "date": "2026-12-02",
   "changePct": 0.5,
   "close": 236.41,
   "closeDate": "2026-12-02"
  },
  "DG": {
   "price": 133.32,
   "date": "2026-12-02",
   "changePct": -0.8,
   "close": 133.32,
   "closeDate": "2026-12-02"
  },
  "DXCM": {
   "price": 85.09,
   "date": "2026-12-02",
   "changePct": 0.3,
   "close": 85.09,
   "closeDate": "2026-12-02"
  },
  "ABNB": {
   "price": 184.32,
   "date": "2026-12-02",
   "changePct": -0.1,
   "close": 184.32,
   "closeDate": "2026-12-02"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5518.27,
   "date": "2026-12-03",
   "changePct": 3.2,
   "close": 5518.27,
   "closeDate": "2026-12-03",
   "at": "2026-12-03T08:08:11Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7401.26,
   "date": "2026-12-02",
   "changePct": 0,
   "close": 7401.26,
   "closeDate": "2026-12-02",
   "at": "2026-12-03T08:08:11Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 219.62,
   "date": "2026-12-02",
   "changePct": 0.5,
   "close": 219.62,
   "closeDate": "2026-12-02",
   "at": "2026-12-03T08:08:11Z"
  }
 }
};
