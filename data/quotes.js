// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-10",
 "quotes": {
  "103590": {
   "price": 62500,
   "date": "2026-12-10",
   "changePct": 1.5,
   "close": 62500,
   "closeDate": "2026-12-10"
  },
  "105560": {
   "price": 153200,
   "date": "2026-12-10",
   "changePct": -0.6,
   "close": 153200,
   "closeDate": "2026-12-10"
  },
  "139130": {
   "price": 16570,
   "date": "2026-12-10",
   "changePct": -0.2,
   "close": 16570,
   "closeDate": "2026-12-10"
  },
  "175330": {
   "price": 24100,
   "date": "2026-12-10",
   "changePct": -2.8,
   "close": 24100,
   "closeDate": "2026-12-10"
  },
  "192820": {
   "price": 342500,
   "date": "2026-12-10",
   "changePct": 3.2,
   "close": 342500,
   "closeDate": "2026-12-10"
  },
  "207940": {
   "price": 1460000,
   "date": "2026-12-10",
   "changePct": 2.1,
   "close": 1460000,
   "closeDate": "2026-12-10"
  },
  "241560": {
   "price": 48150,
   "date": "2026-12-10",
   "changePct": -0.2,
   "close": 48150,
   "closeDate": "2026-12-10"
  },
  "267250": {
   "price": 158000,
   "date": "2026-12-10",
   "changePct": -1.2,
   "close": 158000,
   "closeDate": "2026-12-10"
  },
  "267260": {
   "price": 533000,
   "date": "2026-12-10",
   "changePct": 4.9,
   "close": 533000,
   "closeDate": "2026-12-10"
  },
  "267270": {
   "price": 82800,
   "date": "2026-12-10",
   "changePct": 0.6,
   "close": 82800,
   "closeDate": "2026-12-10"
  },
  "271560": {
   "price": 119900,
   "date": "2026-12-10",
   "changePct": -1.2,
   "close": 119900,
   "closeDate": "2026-12-10"
  },
  "298040": {
   "price": 2219000,
   "date": "2026-12-10",
   "changePct": 3.8,
   "close": 2219000,
   "closeDate": "2026-12-10"
  },
  "316140": {
   "price": 32650,
   "date": "2026-12-10",
   "changePct": -2.4,
   "close": 32650,
   "closeDate": "2026-12-10"
  },
  "323410": {
   "price": 22500,
   "date": "2026-12-10",
   "changePct": -1.1,
   "close": 22500,
   "closeDate": "2026-12-10"
  },
  "361610": {
   "price": 11720,
   "date": "2026-12-10",
   "changePct": 0.7,
   "close": 11720,
   "closeDate": "2026-12-10"
  },
  "402340": {
   "price": 744000,
   "date": "2026-12-10",
   "changePct": 0.9,
   "close": 744000,
   "closeDate": "2026-12-10"
  },
  "005930": {
   "price": 186900,
   "date": "2026-12-10",
   "changePct": 2.5,
   "close": 186900,
   "closeDate": "2026-12-10"
  },
  "055550": {
   "price": 91500,
   "date": "2026-12-10",
   "changePct": -1.3,
   "close": 91500,
   "closeDate": "2026-12-10"
  },
  "000810": {
   "price": 568000,
   "date": "2026-12-10",
   "changePct": -0.2,
   "close": 568000,
   "closeDate": "2026-12-10"
  },
  "012450": {
   "price": 722000,
   "date": "2026-12-10",
   "changePct": 0.8,
   "close": 722000,
   "closeDate": "2026-12-10"
  },
  "009540": {
   "price": 253500,
   "date": "2026-12-10",
   "changePct": -0.6,
   "close": 253500,
   "closeDate": "2026-12-10"
  },
  "068270": {
   "price": 220500,
   "date": "2026-12-10",
   "changePct": -0.7,
   "close": 220500,
   "closeDate": "2026-12-10"
  },
  "000270": {
   "price": 98200,
   "date": "2026-12-10",
   "changePct": 0.2,
   "close": 98200,
   "closeDate": "2026-12-10"
  },
  "032640": {
   "price": 15840,
   "date": "2026-12-10",
   "changePct": -0.8,
   "close": 15840,
   "closeDate": "2026-12-10"
  },
  "029780": {
   "price": 42750,
   "date": "2026-12-10",
   "changePct": -2.1,
   "close": 42750,
   "closeDate": "2026-12-10"
  },
  "035900": {
   "price": 47350,
   "date": "2026-12-10",
   "changePct": 0.1,
   "close": 47350,
   "closeDate": "2026-12-10"
  },
  "036570": {
   "price": 190100,
   "date": "2026-12-10",
   "changePct": 1.8,
   "close": 190100,
   "closeDate": "2026-12-10"
  },
  "035720": {
   "price": 32000,
   "date": "2026-12-10",
   "changePct": 2.6,
   "close": 32000,
   "closeDate": "2026-12-10"
  },
  "001040": {
   "price": 137700,
   "date": "2026-12-10",
   "changePct": -0.7,
   "close": 137700,
   "closeDate": "2026-12-10"
  },
  "012750": {
   "price": 106500,
   "date": "2026-12-10",
   "changePct": -1.7,
   "close": 106500,
   "closeDate": "2026-12-10"
  },
  "000660": {
   "price": 1268000,
   "date": "2026-12-10",
   "changePct": 3.2,
   "close": 1268000,
   "closeDate": "2026-12-10"
  },
  "086790": {
   "price": 125500,
   "date": "2026-12-10",
   "changePct": -0.9,
   "close": 125500,
   "closeDate": "2026-12-10"
  },
  "001120": {
   "price": 35750,
   "date": "2026-12-10",
   "changePct": -0.7,
   "close": 35750,
   "closeDate": "2026-12-10"
  },
  "005830": {
   "price": 169400,
   "date": "2026-12-10",
   "changePct": -3.5,
   "close": 169400,
   "closeDate": "2026-12-10"
  },
  "066570": {
   "price": 155000,
   "date": "2026-12-10",
   "changePct": 4,
   "close": 155000,
   "closeDate": "2026-12-10"
  },
  "086280": {
   "price": 221000,
   "date": "2026-12-10",
   "changePct": -0.5,
   "close": 221000,
   "closeDate": "2026-12-10"
  },
  "018260": {
   "price": 294000,
   "date": "2026-12-10",
   "changePct": 5.8,
   "close": 294000,
   "closeDate": "2026-12-10"
  },
  "005850": {
   "price": 46700,
   "date": "2026-12-10",
   "changePct": 3.1,
   "close": 46700,
   "closeDate": "2026-12-10"
  },
  "005490": {
   "price": 286000,
   "date": "2026-12-10",
   "changePct": -0.3,
   "close": 286000,
   "closeDate": "2026-12-10"
  },
  "035420": {
   "price": 164500,
   "date": "2026-12-10",
   "changePct": 0.5,
   "close": 164500,
   "closeDate": "2026-12-10"
  },
  "010120": {
   "price": 153500,
   "date": "2026-12-10",
   "changePct": 0.3,
   "close": 153500,
   "closeDate": "2026-12-10"
  },
  "030200": {
   "price": 45800,
   "date": "2026-12-10",
   "changePct": -0.8,
   "close": 45800,
   "closeDate": "2026-12-10"
  },
  "012330": {
   "price": 382000,
   "date": "2026-12-10",
   "changePct": 1.5,
   "close": 382000,
   "closeDate": "2026-12-10"
  },
  "047050": {
   "price": 55300,
   "date": "2026-12-10",
   "changePct": -1.1,
   "close": 55300,
   "closeDate": "2026-12-10"
  },
  "042700": {
   "price": 170400,
   "date": "2026-12-10",
   "changePct": -0.6,
   "close": 170400,
   "closeDate": "2026-12-10"
  },
  "064400": {
   "price": 95400,
   "date": "2026-12-10",
   "changePct": 3.6,
   "close": 95400,
   "closeDate": "2026-12-10"
  },
  "095340": {
   "price": 114700,
   "date": "2026-12-10",
   "changePct": -0.6,
   "close": 114700,
   "closeDate": "2026-12-10"
  },
  "009450": {
   "price": 65100,
   "date": "2026-12-10",
   "changePct": -1.8,
   "close": 65100,
   "closeDate": "2026-12-10"
  },
  "096770": {
   "price": 98800,
   "date": "2026-12-10",
   "changePct": -0.8,
   "close": 98800,
   "closeDate": "2026-12-10"
  },
  "090430": {
   "price": 145000,
   "date": "2026-12-10",
   "changePct": 0.7,
   "close": 145000,
   "closeDate": "2026-12-10"
  },
  "MSFT": {
   "price": 457.89,
   "date": "2026-12-09",
   "changePct": -4,
   "close": 457.89,
   "closeDate": "2026-12-09"
  },
  "V": {
   "price": 439.72,
   "date": "2026-12-09",
   "changePct": 0.5,
   "close": 439.72,
   "closeDate": "2026-12-09"
  },
  "MA": {
   "price": 676.7,
   "date": "2026-12-09",
   "changePct": -0.1,
   "close": 676.7,
   "closeDate": "2026-12-09"
  },
  "GOOGL": {
   "price": 282.54,
   "date": "2026-12-09",
   "changePct": -0.7,
   "close": 282.54,
   "closeDate": "2026-12-09"
  },
  "META": {
   "price": 651.17,
   "date": "2026-12-09",
   "changePct": -1.4,
   "close": 651.17,
   "closeDate": "2026-12-09"
  },
  "AVGO": {
   "price": 316.37,
   "date": "2026-12-09",
   "changePct": 1.4,
   "close": 316.37,
   "closeDate": "2026-12-09"
  },
  "TSM": {
   "price": 341.43,
   "date": "2026-12-09",
   "changePct": 1.1,
   "close": 341.43,
   "closeDate": "2026-12-09"
  },
  "GM": {
   "price": 83.08,
   "date": "2026-12-09",
   "changePct": -0.8,
   "close": 83.08,
   "closeDate": "2026-12-09"
  },
  "VZ": {
   "price": 48.4,
   "date": "2026-12-09",
   "changePct": -1.3,
   "close": 48.4,
   "closeDate": "2026-12-09"
  },
  "C": {
   "price": 112.55,
   "date": "2026-12-09",
   "changePct": -0.7,
   "close": 112.55,
   "closeDate": "2026-12-09"
  },
  "DUK": {
   "price": 129.78,
   "date": "2026-12-09",
   "changePct": -0.7,
   "close": 129.78,
   "closeDate": "2026-12-09"
  },
  "KO": {
   "price": 96.08,
   "date": "2026-12-09",
   "changePct": -1,
   "close": 96.08,
   "closeDate": "2026-12-09"
  },
  "JNJ": {
   "price": 266.58,
   "date": "2026-12-09",
   "changePct": -0.5,
   "close": 266.58,
   "closeDate": "2026-12-09"
  },
  "LLY": {
   "price": 1407.69,
   "date": "2026-12-09",
   "changePct": -1.2,
   "close": 1407.69,
   "closeDate": "2026-12-09"
  },
  "CI": {
   "price": 268.19,
   "date": "2026-12-09",
   "changePct": 0.2,
   "close": 268.19,
   "closeDate": "2026-12-09"
  },
  "TSLA": {
   "price": 349.02,
   "date": "2026-12-09",
   "changePct": -4.3,
   "close": 349.02,
   "closeDate": "2026-12-09"
  },
  "AAPL": {
   "price": 352.27,
   "date": "2026-12-09",
   "changePct": -0.5,
   "close": 352.27,
   "closeDate": "2026-12-09"
  },
  "MU": {
   "price": 739.08,
   "date": "2026-12-09",
   "changePct": 11.1,
   "close": 739.08,
   "closeDate": "2026-12-09"
  },
  "MDT": {
   "price": 93,
   "date": "2026-12-09",
   "changePct": -0.7,
   "close": 93,
   "closeDate": "2026-12-09"
  },
  "IREN": {
   "price": 14.29,
   "date": "2026-12-09",
   "changePct": 7,
   "close": 14.29,
   "closeDate": "2026-12-09"
  },
  "DVN": {
   "price": 43.45,
   "date": "2026-12-09",
   "changePct": 0.2,
   "close": 43.45,
   "closeDate": "2026-12-09"
  },
  "GS": {
   "price": 816.21,
   "date": "2026-12-09",
   "changePct": 1.2,
   "close": 816.21,
   "closeDate": "2026-12-09"
  },
  "AMP": {
   "price": 490.1,
   "date": "2026-12-09",
   "changePct": -1,
   "close": 490.1,
   "closeDate": "2026-12-09"
  },
  "PNC": {
   "price": 207.95,
   "date": "2026-12-09",
   "changePct": -0.8,
   "close": 207.95,
   "closeDate": "2026-12-09"
  },
  "MTB": {
   "price": 200.53,
   "date": "2026-12-09",
   "changePct": -1.5,
   "close": 200.53,
   "closeDate": "2026-12-09"
  },
  "SO": {
   "price": 94.54,
   "date": "2026-12-09",
   "changePct": -0.8,
   "close": 94.54,
   "closeDate": "2026-12-09"
  },
  "WEC": {
   "price": 118.09,
   "date": "2026-12-09",
   "changePct": -0.5,
   "close": 118.09,
   "closeDate": "2026-12-09"
  },
  "TJX": {
   "price": 137.61,
   "date": "2026-12-09",
   "changePct": 0.5,
   "close": 137.61,
   "closeDate": "2026-12-09"
  },
  "ANET": {
   "price": 195,
   "date": "2026-12-09",
   "changePct": 0.7,
   "close": 195,
   "closeDate": "2026-12-09"
  },
  "GD": {
   "price": 379.42,
   "date": "2026-12-09",
   "changePct": 0.7,
   "close": 379.42,
   "closeDate": "2026-12-09"
  },
  "LMT": {
   "price": 621.81,
   "date": "2026-12-09",
   "changePct": -0.2,
   "close": 621.81,
   "closeDate": "2026-12-09"
  },
  "CB": {
   "price": 372.12,
   "date": "2026-12-09",
   "changePct": -1.8,
   "close": 372.12,
   "closeDate": "2026-12-09"
  },
  "GILD": {
   "price": 171.57,
   "date": "2026-12-09",
   "changePct": -0.1,
   "close": 171.57,
   "closeDate": "2026-12-09"
  },
  "BRK.B": {
   "price": 571.49,
   "date": "2026-12-09",
   "changePct": -1,
   "close": 571.49,
   "closeDate": "2026-12-09"
  },
  "TMO": {
   "price": 696.4,
   "date": "2026-12-09",
   "changePct": -2.5,
   "close": 696.4,
   "closeDate": "2026-12-09"
  },
  "ECL": {
   "price": 309.81,
   "date": "2026-12-09",
   "changePct": 0.1,
   "close": 309.81,
   "closeDate": "2026-12-09"
  },
  "RSG": {
   "price": 249.45,
   "date": "2026-12-09",
   "changePct": -0.2,
   "close": 249.45,
   "closeDate": "2026-12-09"
  },
  "CTAS": {
   "price": 224.02,
   "date": "2026-12-09",
   "changePct": 1,
   "close": 224.02,
   "closeDate": "2026-12-09"
  },
  "ADP": {
   "price": 321.89,
   "date": "2026-12-09",
   "changePct": 0.1,
   "close": 321.89,
   "closeDate": "2026-12-09"
  },
  "FAST": {
   "price": 53.44,
   "date": "2026-12-09",
   "changePct": 1,
   "close": 53.44,
   "closeDate": "2026-12-09"
  },
  "VRT": {
   "price": 185.03,
   "date": "2026-12-09",
   "changePct": 3.5,
   "close": 185.03,
   "closeDate": "2026-12-09"
  },
  "CSCO": {
   "price": 120.57,
   "date": "2026-12-09",
   "changePct": 3,
   "close": 120.57,
   "closeDate": "2026-12-09"
  },
  "TEL": {
   "price": 210.02,
   "date": "2026-12-09",
   "changePct": -0.4,
   "close": 210.02,
   "closeDate": "2026-12-09"
  },
  "RMD": {
   "price": 238.17,
   "date": "2026-12-09",
   "changePct": -0.5,
   "close": 238.17,
   "closeDate": "2026-12-09"
  },
  "DG": {
   "price": 134.67,
   "date": "2026-12-09",
   "changePct": -1.5,
   "close": 134.67,
   "closeDate": "2026-12-09"
  },
  "ABNB": {
   "price": 189.58,
   "date": "2026-12-09",
   "changePct": 2.1,
   "close": 189.58,
   "closeDate": "2026-12-09"
  },
  "AMAT": {
   "price": 325.98,
   "date": "2026-12-09",
   "changePct": 3,
   "close": 325.98,
   "closeDate": "2026-12-09"
  },
  "PPL": {
   "price": 34.74,
   "date": "2026-12-09",
   "changePct": -1.4,
   "close": 34.74,
   "closeDate": "2026-12-09"
  },
  "MEDP": {
   "price": 622.81,
   "date": "2026-12-09",
   "changePct": -1.3,
   "close": 622.81,
   "closeDate": "2026-12-09"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5351.09,
   "date": "2026-12-10",
   "changePct": 1.7,
   "close": 5351.09,
   "closeDate": "2026-12-10",
   "at": "2026-12-10T09:16:08Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7258.07,
   "date": "2026-12-09",
   "changePct": 0,
   "close": 7258.07,
   "closeDate": "2026-12-09",
   "at": "2026-12-10T09:16:08Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 218.26,
   "date": "2026-12-09",
   "changePct": 0.2,
   "close": 218.26,
   "closeDate": "2026-12-09",
   "at": "2026-12-10T09:16:08Z"
  }
 }
};
