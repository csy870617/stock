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
   "price": 441.6,
   "date": "2026-12-10",
   "changePct": -3.6,
   "close": 441.6,
   "closeDate": "2026-12-10"
  },
  "V": {
   "price": 430.51,
   "date": "2026-12-10",
   "changePct": -2.1,
   "close": 430.51,
   "closeDate": "2026-12-10"
  },
  "MA": {
   "price": 663.34,
   "date": "2026-12-10",
   "changePct": -2,
   "close": 663.34,
   "closeDate": "2026-12-10"
  },
  "GOOGL": {
   "price": 271.98,
   "date": "2026-12-10",
   "changePct": -3.7,
   "close": 271.98,
   "closeDate": "2026-12-10"
  },
  "META": {
   "price": 649.34,
   "date": "2026-12-10",
   "changePct": -0.3,
   "close": 649.34,
   "closeDate": "2026-12-10"
  },
  "AVGO": {
   "price": 322.66,
   "date": "2026-12-10",
   "changePct": 2,
   "close": 322.66,
   "closeDate": "2026-12-10"
  },
  "TSM": {
   "price": 324.26,
   "date": "2026-12-10",
   "changePct": -5,
   "close": 324.26,
   "closeDate": "2026-12-10"
  },
  "GM": {
   "price": 81.73,
   "date": "2026-12-10",
   "changePct": -1.6,
   "close": 81.73,
   "closeDate": "2026-12-10"
  },
  "VZ": {
   "price": 48.01,
   "date": "2026-12-10",
   "changePct": -0.8,
   "close": 48.01,
   "closeDate": "2026-12-10"
  },
  "C": {
   "price": 108.99,
   "date": "2026-12-10",
   "changePct": -3.2,
   "close": 108.99,
   "closeDate": "2026-12-10"
  },
  "DUK": {
   "price": 129.09,
   "date": "2026-12-10",
   "changePct": -0.5,
   "close": 129.09,
   "closeDate": "2026-12-10"
  },
  "KO": {
   "price": 95.18,
   "date": "2026-12-10",
   "changePct": -0.9,
   "close": 95.18,
   "closeDate": "2026-12-10"
  },
  "JNJ": {
   "price": 257.19,
   "date": "2026-12-10",
   "changePct": -3.5,
   "close": 257.19,
   "closeDate": "2026-12-10"
  },
  "LLY": {
   "price": 1369.98,
   "date": "2026-12-10",
   "changePct": -2.7,
   "close": 1369.98,
   "closeDate": "2026-12-10"
  },
  "CI": {
   "price": 265.29,
   "date": "2026-12-10",
   "changePct": -1.1,
   "close": 265.29,
   "closeDate": "2026-12-10"
  },
  "TSLA": {
   "price": 347.87,
   "date": "2026-12-10",
   "changePct": -0.3,
   "close": 347.87,
   "closeDate": "2026-12-10"
  },
  "AAPL": {
   "price": 341.43,
   "date": "2026-12-10",
   "changePct": -3.1,
   "close": 341.43,
   "closeDate": "2026-12-10"
  },
  "MU": {
   "price": 709.77,
   "date": "2026-12-10",
   "changePct": -4,
   "close": 709.77,
   "closeDate": "2026-12-10"
  },
  "MDT": {
   "price": 89.86,
   "date": "2026-12-10",
   "changePct": -3.4,
   "close": 89.86,
   "closeDate": "2026-12-10"
  },
  "IREN": {
   "price": 13.74,
   "date": "2026-12-10",
   "changePct": -3.8,
   "close": 13.74,
   "closeDate": "2026-12-10"
  },
  "DVN": {
   "price": 43.08,
   "date": "2026-12-10",
   "changePct": -0.9,
   "close": 43.08,
   "closeDate": "2026-12-10"
  },
  "GS": {
   "price": 790.64,
   "date": "2026-12-10",
   "changePct": -3.1,
   "close": 790.64,
   "closeDate": "2026-12-10"
  },
  "AMP": {
   "price": 475.03,
   "date": "2026-12-10",
   "changePct": -3.1,
   "close": 475.03,
   "closeDate": "2026-12-10"
  },
  "PNC": {
   "price": 200.75,
   "date": "2026-12-10",
   "changePct": -3.5,
   "close": 200.75,
   "closeDate": "2026-12-10"
  },
  "MTB": {
   "price": 195.01,
   "date": "2026-12-10",
   "changePct": -2.8,
   "close": 195.01,
   "closeDate": "2026-12-10"
  },
  "SO": {
   "price": 93.93,
   "date": "2026-12-10",
   "changePct": -0.6,
   "close": 93.93,
   "closeDate": "2026-12-10"
  },
  "WEC": {
   "price": 117.49,
   "date": "2026-12-10",
   "changePct": -0.5,
   "close": 117.49,
   "closeDate": "2026-12-10"
  },
  "TJX": {
   "price": 133.01,
   "date": "2026-12-10",
   "changePct": -3.3,
   "close": 133.01,
   "closeDate": "2026-12-10"
  },
  "ANET": {
   "price": 188.07,
   "date": "2026-12-10",
   "changePct": -3.6,
   "close": 188.07,
   "closeDate": "2026-12-10"
  },
  "GD": {
   "price": 377.08,
   "date": "2026-12-10",
   "changePct": -0.6,
   "close": 377.08,
   "closeDate": "2026-12-10"
  },
  "LMT": {
   "price": 618.35,
   "date": "2026-12-10",
   "changePct": -0.6,
   "close": 618.35,
   "closeDate": "2026-12-10"
  },
  "CB": {
   "price": 366.34,
   "date": "2026-12-10",
   "changePct": -1.6,
   "close": 366.34,
   "closeDate": "2026-12-10"
  },
  "GILD": {
   "price": 169.39,
   "date": "2026-12-10",
   "changePct": -1.3,
   "close": 169.39,
   "closeDate": "2026-12-10"
  },
  "BRK.B": {
   "price": 563.55,
   "date": "2026-12-10",
   "changePct": -1.4,
   "close": 563.55,
   "closeDate": "2026-12-10"
  },
  "TMO": {
   "price": 673.88,
   "date": "2026-12-10",
   "changePct": -3.2,
   "close": 673.88,
   "closeDate": "2026-12-10"
  },
  "ECL": {
   "price": 300,
   "date": "2026-12-10",
   "changePct": -3.2,
   "close": 300,
   "closeDate": "2026-12-10"
  },
  "RSG": {
   "price": 246.58,
   "date": "2026-12-10",
   "changePct": -1.2,
   "close": 246.58,
   "closeDate": "2026-12-10"
  },
  "CTAS": {
   "price": 220.3,
   "date": "2026-12-10",
   "changePct": -1.7,
   "close": 220.3,
   "closeDate": "2026-12-10"
  },
  "ADP": {
   "price": 316.38,
   "date": "2026-12-10",
   "changePct": -1.7,
   "close": 316.38,
   "closeDate": "2026-12-10"
  },
  "FAST": {
   "price": 51.69,
   "date": "2026-12-10",
   "changePct": -3.3,
   "close": 51.69,
   "closeDate": "2026-12-10"
  },
  "VRT": {
   "price": 170.46,
   "date": "2026-12-10",
   "changePct": -7.9,
   "close": 170.46,
   "closeDate": "2026-12-10"
  },
  "CSCO": {
   "price": 116.08,
   "date": "2026-12-10",
   "changePct": -3.7,
   "close": 116.08,
   "closeDate": "2026-12-10"
  },
  "TEL": {
   "price": 198.97,
   "date": "2026-12-10",
   "changePct": -5.3,
   "close": 198.97,
   "closeDate": "2026-12-10"
  },
  "RMD": {
   "price": 231.33,
   "date": "2026-12-10",
   "changePct": -2.9,
   "close": 231.33,
   "closeDate": "2026-12-10"
  },
  "DG": {
   "price": 134.83,
   "date": "2026-12-10",
   "changePct": 0.1,
   "close": 134.83,
   "closeDate": "2026-12-10"
  },
  "ABNB": {
   "price": 184.07,
   "date": "2026-12-10",
   "changePct": -2.9,
   "close": 184.07,
   "closeDate": "2026-12-10"
  },
  "AMAT": {
   "price": 296.9,
   "date": "2026-12-10",
   "changePct": -8.9,
   "close": 296.9,
   "closeDate": "2026-12-10"
  },
  "PPL": {
   "price": 33.72,
   "date": "2026-12-10",
   "changePct": -2.9,
   "close": 33.72,
   "closeDate": "2026-12-10"
  },
  "MEDP": {
   "price": 608.55,
   "date": "2026-12-10",
   "changePct": -2.3,
   "close": 608.55,
   "closeDate": "2026-12-10"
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
   "at": "2026-12-10T23:26:55Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7046.57,
   "date": "2026-12-10",
   "changePct": -2.9,
   "close": 7046.57,
   "closeDate": "2026-12-10",
   "at": "2026-12-10T23:26:56Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 212.25,
   "date": "2026-12-10",
   "changePct": -2.8,
   "close": 212.25,
   "closeDate": "2026-12-10",
   "at": "2026-12-10T23:26:56Z"
  }
 }
};
