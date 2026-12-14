// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-14",
 "quotes": {
  "103590": {
   "price": 60500,
   "date": "2026-12-14",
   "changePct": 4,
   "close": 60500,
   "closeDate": "2026-12-14"
  },
  "105560": {
   "price": 144300,
   "date": "2026-12-14",
   "changePct": 0.6,
   "close": 144300,
   "closeDate": "2026-12-14"
  },
  "139130": {
   "price": 15460,
   "date": "2026-12-14",
   "changePct": -0.3,
   "close": 15460,
   "closeDate": "2026-12-14"
  },
  "175330": {
   "price": 23400,
   "date": "2026-12-14",
   "changePct": -0.2,
   "close": 23400,
   "closeDate": "2026-12-14"
  },
  "192820": {
   "price": 349000,
   "date": "2026-12-14",
   "changePct": 2.8,
   "close": 349000,
   "closeDate": "2026-12-14"
  },
  "207940": {
   "price": 1520000,
   "date": "2026-12-14",
   "changePct": 5,
   "close": 1520000,
   "closeDate": "2026-12-14"
  },
  "241560": {
   "price": 48050,
   "date": "2026-12-14",
   "changePct": 3.6,
   "close": 48050,
   "closeDate": "2026-12-14"
  },
  "267250": {
   "price": 157200,
   "date": "2026-12-14",
   "changePct": 1.8,
   "close": 157200,
   "closeDate": "2026-12-14"
  },
  "267260": {
   "price": 511000,
   "date": "2026-12-14",
   "changePct": 0,
   "close": 511000,
   "closeDate": "2026-12-14"
  },
  "267270": {
   "price": 84600,
   "date": "2026-12-14",
   "changePct": 7.1,
   "close": 84600,
   "closeDate": "2026-12-14"
  },
  "271560": {
   "price": 118200,
   "date": "2026-12-14",
   "changePct": -0.2,
   "close": 118200,
   "closeDate": "2026-12-14"
  },
  "298040": {
   "price": 2054000,
   "date": "2026-12-14",
   "changePct": -1.2,
   "close": 2054000,
   "closeDate": "2026-12-14"
  },
  "316140": {
   "price": 30450,
   "date": "2026-12-14",
   "changePct": -1,
   "close": 30450,
   "closeDate": "2026-12-14"
  },
  "323410": {
   "price": 22250,
   "date": "2026-12-14",
   "changePct": 1.4,
   "close": 22250,
   "closeDate": "2026-12-14"
  },
  "361610": {
   "price": 11100,
   "date": "2026-12-14",
   "changePct": 0,
   "close": 11100,
   "closeDate": "2026-12-14"
  },
  "402340": {
   "price": 687000,
   "date": "2026-12-14",
   "changePct": 1,
   "close": 687000,
   "closeDate": "2026-12-14"
  },
  "005930": {
   "price": 175500,
   "date": "2026-12-14",
   "changePct": -0.2,
   "close": 175500,
   "closeDate": "2026-12-14"
  },
  "055550": {
   "price": 86500,
   "date": "2026-12-14",
   "changePct": 1.4,
   "close": 86500,
   "closeDate": "2026-12-14"
  },
  "000810": {
   "price": 530000,
   "date": "2026-12-14",
   "changePct": -3.3,
   "close": 530000,
   "closeDate": "2026-12-14"
  },
  "012450": {
   "price": 698000,
   "date": "2026-12-14",
   "changePct": -0.3,
   "close": 698000,
   "closeDate": "2026-12-14"
  },
  "009540": {
   "price": 261500,
   "date": "2026-12-14",
   "changePct": 3.6,
   "close": 261500,
   "closeDate": "2026-12-14"
  },
  "068270": {
   "price": 226500,
   "date": "2026-12-14",
   "changePct": 4.1,
   "close": 226500,
   "closeDate": "2026-12-14"
  },
  "000270": {
   "price": 99400,
   "date": "2026-12-14",
   "changePct": 2.1,
   "close": 99400,
   "closeDate": "2026-12-14"
  },
  "032640": {
   "price": 15330,
   "date": "2026-12-14",
   "changePct": -0.1,
   "close": 15330,
   "closeDate": "2026-12-14"
  },
  "029780": {
   "price": 42300,
   "date": "2026-12-14",
   "changePct": 1.1,
   "close": 42300,
   "closeDate": "2026-12-14"
  },
  "035900": {
   "price": 48850,
   "date": "2026-12-14",
   "changePct": 4.6,
   "close": 48850,
   "closeDate": "2026-12-14"
  },
  "036570": {
   "price": 192300,
   "date": "2026-12-14",
   "changePct": 4.2,
   "close": 192300,
   "closeDate": "2026-12-14"
  },
  "035720": {
   "price": 31850,
   "date": "2026-12-14",
   "changePct": 4.9,
   "close": 31850,
   "closeDate": "2026-12-14"
  },
  "001040": {
   "price": 135500,
   "date": "2026-12-14",
   "changePct": 1.5,
   "close": 135500,
   "closeDate": "2026-12-14"
  },
  "012750": {
   "price": 102700,
   "date": "2026-12-14",
   "changePct": -0.9,
   "close": 102700,
   "closeDate": "2026-12-14"
  },
  "000660": {
   "price": 1191000,
   "date": "2026-12-14",
   "changePct": 2.2,
   "close": 1191000,
   "closeDate": "2026-12-14"
  },
  "086790": {
   "price": 114500,
   "date": "2026-12-14",
   "changePct": 0.4,
   "close": 114500,
   "closeDate": "2026-12-14"
  },
  "001120": {
   "price": 35250,
   "date": "2026-12-14",
   "changePct": 0.6,
   "close": 35250,
   "closeDate": "2026-12-14"
  },
  "005830": {
   "price": 158900,
   "date": "2026-12-14",
   "changePct": -2.2,
   "close": 158900,
   "closeDate": "2026-12-14"
  },
  "066570": {
   "price": 151600,
   "date": "2026-12-14",
   "changePct": 4,
   "close": 151600,
   "closeDate": "2026-12-14"
  },
  "086280": {
   "price": 214500,
   "date": "2026-12-14",
   "changePct": 0.7,
   "close": 214500,
   "closeDate": "2026-12-14"
  },
  "018260": {
   "price": 278000,
   "date": "2026-12-14",
   "changePct": 0.4,
   "close": 278000,
   "closeDate": "2026-12-14"
  },
  "005850": {
   "price": 52500,
   "date": "2026-12-14",
   "changePct": 8.4,
   "close": 52500,
   "closeDate": "2026-12-14"
  },
  "005490": {
   "price": 277500,
   "date": "2026-12-14",
   "changePct": 0.2,
   "close": 277500,
   "closeDate": "2026-12-14"
  },
  "035420": {
   "price": 159600,
   "date": "2026-12-14",
   "changePct": 0.4,
   "close": 159600,
   "closeDate": "2026-12-14"
  },
  "010120": {
   "price": 143900,
   "date": "2026-12-14",
   "changePct": 0.7,
   "close": 143900,
   "closeDate": "2026-12-14"
  },
  "030200": {
   "price": 45900,
   "date": "2026-12-14",
   "changePct": 1.3,
   "close": 45900,
   "closeDate": "2026-12-14"
  },
  "012330": {
   "price": 389500,
   "date": "2026-12-14",
   "changePct": 4.1,
   "close": 389500,
   "closeDate": "2026-12-14"
  },
  "047050": {
   "price": 55000,
   "date": "2026-12-14",
   "changePct": 1.5,
   "close": 55000,
   "closeDate": "2026-12-14"
  },
  "042700": {
   "price": 164900,
   "date": "2026-12-14",
   "changePct": 3.8,
   "close": 164900,
   "closeDate": "2026-12-14"
  },
  "064400": {
   "price": 92600,
   "date": "2026-12-14",
   "changePct": 1.6,
   "close": 92600,
   "closeDate": "2026-12-14"
  },
  "095340": {
   "price": 111600,
   "date": "2026-12-14",
   "changePct": 4.9,
   "close": 111600,
   "closeDate": "2026-12-14"
  },
  "009450": {
   "price": 63900,
   "date": "2026-12-14",
   "changePct": 1.9,
   "close": 63900,
   "closeDate": "2026-12-14"
  },
  "096770": {
   "price": 94200,
   "date": "2026-12-14",
   "changePct": -0.3,
   "close": 94200,
   "closeDate": "2026-12-14"
  },
  "090430": {
   "price": 144900,
   "date": "2026-12-14",
   "changePct": 1.8,
   "close": 144900,
   "closeDate": "2026-12-14"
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
   "price": 5131.24,
   "date": "2026-12-14",
   "changePct": 1.3,
   "close": 5131.24,
   "closeDate": "2026-12-14",
   "at": "2026-12-14T09:12:40Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7066.17,
   "date": "2026-12-11",
   "changePct": 0.3,
   "close": 7066.17,
   "closeDate": "2026-12-11",
   "at": "2026-12-14T09:12:40Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 211.91,
   "date": "2026-12-11",
   "changePct": -0.2,
   "close": 211.91,
   "closeDate": "2026-12-11",
   "at": "2026-12-14T09:12:40Z"
  }
 }
};
