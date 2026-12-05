// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-05",
 "quotes": {
  "103590": {
   "price": 63500,
   "date": "2026-12-04",
   "changePct": -8.1,
   "close": 63500,
   "closeDate": "2026-12-04"
  },
  "105560": {
   "price": 149300,
   "date": "2026-12-04",
   "changePct": -0.8,
   "close": 149300,
   "closeDate": "2026-12-04"
  },
  "138040": {
   "price": 132700,
   "date": "2026-12-04",
   "changePct": -1.6,
   "close": 132700,
   "closeDate": "2026-12-04"
  },
  "139130": {
   "price": 16160,
   "date": "2026-12-04",
   "changePct": -1.6,
   "close": 16160,
   "closeDate": "2026-12-04"
  },
  "175330": {
   "price": 23800,
   "date": "2026-12-04",
   "changePct": -2.3,
   "close": 23800,
   "closeDate": "2026-12-04"
  },
  "192820": {
   "price": 330500,
   "date": "2026-12-04",
   "changePct": -1.2,
   "close": 330500,
   "closeDate": "2026-12-04"
  },
  "207940": {
   "price": 1314000,
   "date": "2026-12-04",
   "changePct": 0.5,
   "close": 1314000,
   "closeDate": "2026-12-04"
  },
  "241560": {
   "price": 47550,
   "date": "2026-12-04",
   "changePct": -3.6,
   "close": 47550,
   "closeDate": "2026-12-04"
  },
  "267250": {
   "price": 128300,
   "date": "2026-12-04",
   "changePct": -4.3,
   "close": 128300,
   "closeDate": "2026-12-04"
  },
  "267260": {
   "price": 528000,
   "date": "2026-12-04",
   "changePct": -10.8,
   "close": 528000,
   "closeDate": "2026-12-04"
  },
  "267270": {
   "price": 82000,
   "date": "2026-12-04",
   "changePct": -7.2,
   "close": 82000,
   "closeDate": "2026-12-04"
  },
  "298040": {
   "price": 2167000,
   "date": "2026-12-04",
   "changePct": -9.9,
   "close": 2167000,
   "closeDate": "2026-12-04"
  },
  "316140": {
   "price": 31500,
   "date": "2026-12-04",
   "changePct": -1.1,
   "close": 31500,
   "closeDate": "2026-12-04"
  },
  "323410": {
   "price": 22650,
   "date": "2026-12-04",
   "changePct": -1.1,
   "close": 22650,
   "closeDate": "2026-12-04"
  },
  "361610": {
   "price": 11130,
   "date": "2026-12-04",
   "changePct": -4.5,
   "close": 11130,
   "closeDate": "2026-12-04"
  },
  "402340": {
   "price": 793000,
   "date": "2026-12-04",
   "changePct": -6.8,
   "close": 793000,
   "closeDate": "2026-12-04"
  },
  "005930": {
   "price": 188800,
   "date": "2026-12-04",
   "changePct": -6.1,
   "close": 188800,
   "closeDate": "2026-12-04"
  },
  "055550": {
   "price": 87200,
   "date": "2026-12-04",
   "changePct": -0.8,
   "close": 87200,
   "closeDate": "2026-12-04"
  },
  "000810": {
   "price": 560000,
   "date": "2026-12-04",
   "changePct": -1.1,
   "close": 560000,
   "closeDate": "2026-12-04"
  },
  "012450": {
   "price": 721000,
   "date": "2026-12-04",
   "changePct": -4,
   "close": 721000,
   "closeDate": "2026-12-04"
  },
  "009540": {
   "price": 242500,
   "date": "2026-12-04",
   "changePct": -4,
   "close": 242500,
   "closeDate": "2026-12-04"
  },
  "068270": {
   "price": 218000,
   "date": "2026-12-04",
   "changePct": -0.5,
   "close": 218000,
   "closeDate": "2026-12-04"
  },
  "000270": {
   "price": 97900,
   "date": "2026-12-04",
   "changePct": -1.1,
   "close": 97900,
   "closeDate": "2026-12-04"
  },
  "032640": {
   "price": 14740,
   "date": "2026-12-04",
   "changePct": 0.8,
   "close": 14740,
   "closeDate": "2026-12-04"
  },
  "029780": {
   "price": 42200,
   "date": "2026-12-04",
   "changePct": -1.6,
   "close": 42200,
   "closeDate": "2026-12-04"
  },
  "035900": {
   "price": 47700,
   "date": "2026-12-04",
   "changePct": -3.4,
   "close": 47700,
   "closeDate": "2026-12-04"
  },
  "036570": {
   "price": 182200,
   "date": "2026-12-04",
   "changePct": -3.4,
   "close": 182200,
   "closeDate": "2026-12-04"
  },
  "035720": {
   "price": 30450,
   "date": "2026-12-04",
   "changePct": -4.1,
   "close": 30450,
   "closeDate": "2026-12-04"
  },
  "001040": {
   "price": 127900,
   "date": "2026-12-04",
   "changePct": -2.7,
   "close": 127900,
   "closeDate": "2026-12-04"
  },
  "012750": {
   "price": 106000,
   "date": "2026-12-04",
   "changePct": 0.3,
   "close": 106000,
   "closeDate": "2026-12-04"
  },
  "000660": {
   "price": 1253000,
   "date": "2026-12-04",
   "changePct": -6.3,
   "close": 1253000,
   "closeDate": "2026-12-04"
  },
  "086790": {
   "price": 124000,
   "date": "2026-12-04",
   "changePct": 1.7,
   "close": 124000,
   "closeDate": "2026-12-04"
  },
  "001120": {
   "price": 33700,
   "date": "2026-12-04",
   "changePct": -2.5,
   "close": 33700,
   "closeDate": "2026-12-04"
  },
  "005830": {
   "price": 164500,
   "date": "2026-12-04",
   "changePct": 1.4,
   "close": 164500,
   "closeDate": "2026-12-04"
  },
  "066570": {
   "price": 152500,
   "date": "2026-12-04",
   "changePct": -7,
   "close": 152500,
   "closeDate": "2026-12-04"
  },
  "086280": {
   "price": 204500,
   "date": "2026-12-04",
   "changePct": -3.3,
   "close": 204500,
   "closeDate": "2026-12-04"
  },
  "018260": {
   "price": 238000,
   "date": "2026-12-04",
   "changePct": 2.4,
   "close": 238000,
   "closeDate": "2026-12-04"
  },
  "005850": {
   "price": 40900,
   "date": "2026-12-04",
   "changePct": 0.2,
   "close": 40900,
   "closeDate": "2026-12-04"
  },
  "005490": {
   "price": 260500,
   "date": "2026-12-04",
   "changePct": -3.2,
   "close": 260500,
   "closeDate": "2026-12-04"
  },
  "035420": {
   "price": 162200,
   "date": "2026-12-04",
   "changePct": -4.4,
   "close": 162200,
   "closeDate": "2026-12-04"
  },
  "010120": {
   "price": 155700,
   "date": "2026-12-04",
   "changePct": -9.5,
   "close": 155700,
   "closeDate": "2026-12-04"
  },
  "030200": {
   "price": 44350,
   "date": "2026-12-04",
   "changePct": 0.8,
   "close": 44350,
   "closeDate": "2026-12-04"
  },
  "012330": {
   "price": 343500,
   "date": "2026-12-04",
   "changePct": -3.4,
   "close": 343500,
   "closeDate": "2026-12-04"
  },
  "047050": {
   "price": 51100,
   "date": "2026-12-04",
   "changePct": 0.6,
   "close": 51100,
   "closeDate": "2026-12-04"
  },
  "042700": {
   "price": 169100,
   "date": "2026-12-04",
   "changePct": -7.7,
   "close": 169100,
   "closeDate": "2026-12-04"
  },
  "064400": {
   "price": 85000,
   "date": "2026-12-04",
   "changePct": -6.4,
   "close": 85000,
   "closeDate": "2026-12-04"
  },
  "095340": {
   "price": 121900,
   "date": "2026-12-04",
   "changePct": -13.1,
   "close": 121900,
   "closeDate": "2026-12-04"
  },
  "000100": {
   "price": 77200,
   "date": "2026-12-04",
   "changePct": -2.3,
   "close": 77200,
   "closeDate": "2026-12-04"
  },
  "009450": {
   "price": 63900,
   "date": "2026-12-04",
   "changePct": -2.3,
   "close": 63900,
   "closeDate": "2026-12-04"
  },
  "MSFT": {
   "price": 450,
   "date": "2026-12-04",
   "changePct": -3.7,
   "close": 450,
   "closeDate": "2026-12-04"
  },
  "V": {
   "price": 430.97,
   "date": "2026-12-04",
   "changePct": 0.1,
   "close": 430.97,
   "closeDate": "2026-12-04"
  },
  "MA": {
   "price": 668.06,
   "date": "2026-12-04",
   "changePct": 0.2,
   "close": 668.06,
   "closeDate": "2026-12-04"
  },
  "GOOGL": {
   "price": 285.39,
   "date": "2026-12-04",
   "changePct": -2.2,
   "close": 285.39,
   "closeDate": "2026-12-04"
  },
  "META": {
   "price": 625.7,
   "date": "2026-12-04",
   "changePct": -0.3,
   "close": 625.7,
   "closeDate": "2026-12-04"
  },
  "AVGO": {
   "price": 317.18,
   "date": "2026-12-04",
   "changePct": -7.8,
   "close": 317.18,
   "closeDate": "2026-12-04"
  },
  "TSM": {
   "price": 358.41,
   "date": "2026-12-04",
   "changePct": -4.7,
   "close": 358.41,
   "closeDate": "2026-12-04"
  },
  "GM": {
   "price": 84.39,
   "date": "2026-12-04",
   "changePct": 3.4,
   "close": 84.39,
   "closeDate": "2026-12-04"
  },
  "VZ": {
   "price": 48.45,
   "date": "2026-12-04",
   "changePct": 2.2,
   "close": 48.45,
   "closeDate": "2026-12-04"
  },
  "C": {
   "price": 116.59,
   "date": "2026-12-04",
   "changePct": -0.9,
   "close": 116.59,
   "closeDate": "2026-12-04"
  },
  "DUK": {
   "price": 132.17,
   "date": "2026-12-04",
   "changePct": 0.6,
   "close": 132.17,
   "closeDate": "2026-12-04"
  },
  "KO": {
   "price": 95.72,
   "date": "2026-12-04",
   "changePct": 0.9,
   "close": 95.72,
   "closeDate": "2026-12-04"
  },
  "JNJ": {
   "price": 268.29,
   "date": "2026-12-04",
   "changePct": 1.5,
   "close": 268.29,
   "closeDate": "2026-12-04"
  },
  "LLY": {
   "price": 1424.07,
   "date": "2026-12-04",
   "changePct": 2.4,
   "close": 1424.07,
   "closeDate": "2026-12-04"
  },
  "CI": {
   "price": 273.82,
   "date": "2026-12-04",
   "changePct": 1.7,
   "close": 273.82,
   "closeDate": "2026-12-04"
  },
  "TSLA": {
   "price": 410.65,
   "date": "2026-12-04",
   "changePct": -3.3,
   "close": 410.65,
   "closeDate": "2026-12-04"
  },
  "AAPL": {
   "price": 345.87,
   "date": "2026-12-04",
   "changePct": -0.3,
   "close": 345.87,
   "closeDate": "2026-12-04"
  },
  "MU": {
   "price": 727.08,
   "date": "2026-12-04",
   "changePct": -4.5,
   "close": 727.08,
   "closeDate": "2026-12-04"
  },
  "MDT": {
   "price": 94.06,
   "date": "2026-12-04",
   "changePct": 1.2,
   "close": 94.06,
   "closeDate": "2026-12-04"
  },
  "IREN": {
   "price": 14.48,
   "date": "2026-12-04",
   "changePct": -11.2,
   "close": 14.48,
   "closeDate": "2026-12-04"
  },
  "DVN": {
   "price": 43.59,
   "date": "2026-12-04",
   "changePct": 0.4,
   "close": 43.59,
   "closeDate": "2026-12-04"
  },
  "GS": {
   "price": 819.5,
   "date": "2026-12-04",
   "changePct": -2.7,
   "close": 819.5,
   "closeDate": "2026-12-04"
  },
  "AMP": {
   "price": 497.53,
   "date": "2026-12-04",
   "changePct": -0.3,
   "close": 497.53,
   "closeDate": "2026-12-04"
  },
  "PNC": {
   "price": 212.82,
   "date": "2026-12-04",
   "changePct": -0.7,
   "close": 212.82,
   "closeDate": "2026-12-04"
  },
  "MTB": {
   "price": 206.98,
   "date": "2026-12-04",
   "changePct": -0.7,
   "close": 206.98,
   "closeDate": "2026-12-04"
  },
  "SO": {
   "price": 95.82,
   "date": "2026-12-04",
   "changePct": -0.3,
   "close": 95.82,
   "closeDate": "2026-12-04"
  },
  "WEC": {
   "price": 119.32,
   "date": "2026-12-04",
   "changePct": 0,
   "close": 119.32,
   "closeDate": "2026-12-04"
  },
  "TJX": {
   "price": 138.83,
   "date": "2026-12-04",
   "changePct": 0.9,
   "close": 138.83,
   "closeDate": "2026-12-04"
  },
  "ANET": {
   "price": 196.05,
   "date": "2026-12-04",
   "changePct": -2.5,
   "close": 196.05,
   "closeDate": "2026-12-04"
  },
  "GD": {
   "price": 377.11,
   "date": "2026-12-04",
   "changePct": 0.8,
   "close": 377.11,
   "closeDate": "2026-12-04"
  },
  "LMT": {
   "price": 627.11,
   "date": "2026-12-04",
   "changePct": 1.4,
   "close": 627.11,
   "closeDate": "2026-12-04"
  },
  "CB": {
   "price": 377.29,
   "date": "2026-12-04",
   "changePct": 0.9,
   "close": 377.29,
   "closeDate": "2026-12-04"
  },
  "GILD": {
   "price": 174.92,
   "date": "2026-12-04",
   "changePct": 1.8,
   "close": 174.92,
   "closeDate": "2026-12-04"
  },
  "BRK.B": {
   "price": 581.95,
   "date": "2026-12-04",
   "changePct": 1.3,
   "close": 581.95,
   "closeDate": "2026-12-04"
  },
  "TMO": {
   "price": 705.92,
   "date": "2026-12-04",
   "changePct": 1.6,
   "close": 705.92,
   "closeDate": "2026-12-04"
  },
  "ECL": {
   "price": 313.33,
   "date": "2026-12-04",
   "changePct": 0.3,
   "close": 313.33,
   "closeDate": "2026-12-04"
  },
  "RSG": {
   "price": 251.3,
   "date": "2026-12-04",
   "changePct": 1.7,
   "close": 251.3,
   "closeDate": "2026-12-04"
  },
  "CTAS": {
   "price": 222.38,
   "date": "2026-12-04",
   "changePct": 1.8,
   "close": 222.38,
   "closeDate": "2026-12-04"
  },
  "ORLY": {
   "price": 91.07,
   "date": "2026-12-04",
   "changePct": 0.2,
   "close": 91.07,
   "closeDate": "2026-12-04"
  },
  "ADP": {
   "price": 320.06,
   "date": "2026-12-04",
   "changePct": 1.5,
   "close": 320.06,
   "closeDate": "2026-12-04"
  },
  "FAST": {
   "price": 54.33,
   "date": "2026-12-04",
   "changePct": 1.3,
   "close": 54.33,
   "closeDate": "2026-12-04"
  },
  "VRT": {
   "price": 191.54,
   "date": "2026-12-04",
   "changePct": -6.8,
   "close": 191.54,
   "closeDate": "2026-12-04"
  },
  "CSCO": {
   "price": 109.46,
   "date": "2026-12-04",
   "changePct": 0.4,
   "close": 109.46,
   "closeDate": "2026-12-04"
  },
  "TEL": {
   "price": 216.61,
   "date": "2026-12-04",
   "changePct": 0.1,
   "close": 216.61,
   "closeDate": "2026-12-04"
  },
  "RMD": {
   "price": 239.68,
   "date": "2026-12-04",
   "changePct": 2,
   "close": 239.68,
   "closeDate": "2026-12-04"
  },
  "DG": {
   "price": 138.17,
   "date": "2026-12-04",
   "changePct": 3.1,
   "close": 138.17,
   "closeDate": "2026-12-04"
  },
  "DXCM": {
   "price": 72.52,
   "date": "2026-12-04",
   "changePct": 1.4,
   "close": 72.52,
   "closeDate": "2026-12-04"
  },
  "ABNB": {
   "price": 180.46,
   "date": "2026-12-04",
   "changePct": -0.9,
   "close": 180.46,
   "closeDate": "2026-12-04"
  },
  "AMAT": {
   "price": 321.6,
   "date": "2026-12-04",
   "changePct": -6.5,
   "close": 321.6,
   "closeDate": "2026-12-04"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5241.55,
   "date": "2026-12-04",
   "changePct": -5,
   "close": 5241.55,
   "closeDate": "2026-12-04",
   "at": "2026-12-05T02:32:13Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7297.07,
   "date": "2026-12-04",
   "changePct": -1.5,
   "close": 7297.07,
   "closeDate": "2026-12-04",
   "at": "2026-12-05T02:32:13Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 219.78,
   "date": "2026-12-04",
   "changePct": -0.1,
   "close": 219.78,
   "closeDate": "2026-12-04",
   "at": "2026-12-05T02:32:13Z"
  }
 }
};
