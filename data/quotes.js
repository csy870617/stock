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
   "price": 59200,
   "date": "2026-12-15",
   "changePct": -2.1,
   "close": 60500,
   "closeDate": "2026-12-14"
  },
  "105560": {
   "price": 131500,
   "date": "2026-12-15",
   "changePct": -8.9,
   "close": 144300,
   "closeDate": "2026-12-14"
  },
  "139130": {
   "price": 14170,
   "date": "2026-12-15",
   "changePct": -8.3,
   "close": 15460,
   "closeDate": "2026-12-14"
  },
  "175330": {
   "price": 21200,
   "date": "2026-12-15",
   "changePct": -9.4,
   "close": 23400,
   "closeDate": "2026-12-14"
  },
  "192820": {
   "price": 355000,
   "date": "2026-12-15",
   "changePct": 1.7,
   "close": 349000,
   "closeDate": "2026-12-14"
  },
  "207940": {
   "price": 1426000,
   "date": "2026-12-15",
   "changePct": -6.2,
   "close": 1520000,
   "closeDate": "2026-12-14"
  },
  "241560": {
   "price": 46750,
   "date": "2026-12-15",
   "changePct": -2.7,
   "close": 48050,
   "closeDate": "2026-12-14"
  },
  "267250": {
   "price": 150200,
   "date": "2026-12-15",
   "changePct": -4.5,
   "close": 157200,
   "closeDate": "2026-12-14"
  },
  "267260": {
   "price": 499000,
   "date": "2026-12-15",
   "changePct": -2.3,
   "close": 511000,
   "closeDate": "2026-12-14"
  },
  "267270": {
   "price": 83000,
   "date": "2026-12-15",
   "changePct": -1.9,
   "close": 84600,
   "closeDate": "2026-12-14"
  },
  "271560": {
   "price": 114700,
   "date": "2026-12-15",
   "changePct": -3,
   "close": 118200,
   "closeDate": "2026-12-14"
  },
  "298040": {
   "price": 2022000,
   "date": "2026-12-15",
   "changePct": -1.6,
   "close": 2054000,
   "closeDate": "2026-12-14"
  },
  "316140": {
   "price": 27850,
   "date": "2026-12-15",
   "changePct": -8.5,
   "close": 30450,
   "closeDate": "2026-12-14"
  },
  "323410": {
   "price": 21200,
   "date": "2026-12-15",
   "changePct": -4.7,
   "close": 22250,
   "closeDate": "2026-12-14"
  },
  "361610": {
   "price": 10640,
   "date": "2026-12-15",
   "changePct": -4.1,
   "close": 11100,
   "closeDate": "2026-12-14"
  },
  "402340": {
   "price": 660500,
   "date": "2026-12-15",
   "changePct": -3.9,
   "close": 687000,
   "closeDate": "2026-12-14"
  },
  "005930": {
   "price": 171600,
   "date": "2026-12-15",
   "changePct": -2.2,
   "close": 175500,
   "closeDate": "2026-12-14"
  },
  "055550": {
   "price": 78000,
   "date": "2026-12-15",
   "changePct": -9.8,
   "close": 86500,
   "closeDate": "2026-12-14"
  },
  "000810": {
   "price": 502000,
   "date": "2026-12-15",
   "changePct": -5.3,
   "close": 530000,
   "closeDate": "2026-12-14"
  },
  "012450": {
   "price": 662000,
   "date": "2026-12-15",
   "changePct": -5.2,
   "close": 698000,
   "closeDate": "2026-12-14"
  },
  "009540": {
   "price": 257000,
   "date": "2026-12-15",
   "changePct": -1.7,
   "close": 261500,
   "closeDate": "2026-12-14"
  },
  "068270": {
   "price": 216000,
   "date": "2026-12-15",
   "changePct": -4.6,
   "close": 226500,
   "closeDate": "2026-12-14"
  },
  "000270": {
   "price": 97900,
   "date": "2026-12-15",
   "changePct": -1.5,
   "close": 99400,
   "closeDate": "2026-12-14"
  },
  "032640": {
   "price": 14480,
   "date": "2026-12-15",
   "changePct": -5.5,
   "close": 15330,
   "closeDate": "2026-12-14"
  },
  "029780": {
   "price": 40400,
   "date": "2026-12-15",
   "changePct": -4.5,
   "close": 42300,
   "closeDate": "2026-12-14"
  },
  "035900": {
   "price": 47350,
   "date": "2026-12-15",
   "changePct": -3.1,
   "close": 48850,
   "closeDate": "2026-12-14"
  },
  "036570": {
   "price": 191600,
   "date": "2026-12-15",
   "changePct": -0.4,
   "close": 192300,
   "closeDate": "2026-12-14"
  },
  "035720": {
   "price": 31100,
   "date": "2026-12-15",
   "changePct": -2.4,
   "close": 31850,
   "closeDate": "2026-12-14"
  },
  "001040": {
   "price": 124800,
   "date": "2026-12-15",
   "changePct": -7.9,
   "close": 135500,
   "closeDate": "2026-12-14"
  },
  "012750": {
   "price": 104200,
   "date": "2026-12-15",
   "changePct": 1.5,
   "close": 102700,
   "closeDate": "2026-12-14"
  },
  "000660": {
   "price": 1136000,
   "date": "2026-12-15",
   "changePct": -4.6,
   "close": 1191000,
   "closeDate": "2026-12-14"
  },
  "086790": {
   "price": 101800,
   "date": "2026-12-15",
   "changePct": -11.1,
   "close": 114500,
   "closeDate": "2026-12-14"
  },
  "001120": {
   "price": 34750,
   "date": "2026-12-15",
   "changePct": -1.4,
   "close": 35250,
   "closeDate": "2026-12-14"
  },
  "005830": {
   "price": 148500,
   "date": "2026-12-15",
   "changePct": -6.5,
   "close": 158900,
   "closeDate": "2026-12-14"
  },
  "066570": {
   "price": 148900,
   "date": "2026-12-15",
   "changePct": -1.8,
   "close": 151600,
   "closeDate": "2026-12-14"
  },
  "086280": {
   "price": 212000,
   "date": "2026-12-15",
   "changePct": -1.2,
   "close": 214500,
   "closeDate": "2026-12-14"
  },
  "018260": {
   "price": 283500,
   "date": "2026-12-15",
   "changePct": 2,
   "close": 278000,
   "closeDate": "2026-12-14"
  },
  "005850": {
   "price": 50000,
   "date": "2026-12-15",
   "changePct": -4.8,
   "close": 52500,
   "closeDate": "2026-12-14"
  },
  "005490": {
   "price": 269500,
   "date": "2026-12-15",
   "changePct": -2.9,
   "close": 277500,
   "closeDate": "2026-12-14"
  },
  "035420": {
   "price": 154200,
   "date": "2026-12-15",
   "changePct": -3.4,
   "close": 159600,
   "closeDate": "2026-12-14"
  },
  "010120": {
   "price": 141600,
   "date": "2026-12-15",
   "changePct": -1.6,
   "close": 143900,
   "closeDate": "2026-12-14"
  },
  "030200": {
   "price": 46050,
   "date": "2026-12-15",
   "changePct": 0.3,
   "close": 45900,
   "closeDate": "2026-12-14"
  },
  "012330": {
   "price": 390500,
   "date": "2026-12-15",
   "changePct": 0.3,
   "close": 389500,
   "closeDate": "2026-12-14"
  },
  "047050": {
   "price": 53500,
   "date": "2026-12-15",
   "changePct": -2.7,
   "close": 55000,
   "closeDate": "2026-12-14"
  },
  "042700": {
   "price": 158900,
   "date": "2026-12-15",
   "changePct": -3.6,
   "close": 164900,
   "closeDate": "2026-12-14"
  },
  "064400": {
   "price": 92900,
   "date": "2026-12-15",
   "changePct": 0.3,
   "close": 92600,
   "closeDate": "2026-12-14"
  },
  "095340": {
   "price": 108200,
   "date": "2026-12-15",
   "changePct": -3,
   "close": 111600,
   "closeDate": "2026-12-14"
  },
  "009450": {
   "price": 63300,
   "date": "2026-12-15",
   "changePct": -0.9,
   "close": 63900,
   "closeDate": "2026-12-14"
  },
  "096770": {
   "price": 90700,
   "date": "2026-12-15",
   "changePct": -3.7,
   "close": 94200,
   "closeDate": "2026-12-14"
  },
  "090430": {
   "price": 141000,
   "date": "2026-12-15",
   "changePct": -2.7,
   "close": 144900,
   "closeDate": "2026-12-14"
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
   "price": 4950.5,
   "date": "2026-12-15",
   "changePct": -3.5,
   "close": 5131.2402,
   "closeDate": "2026-12-14",
   "at": "2026-12-15T02:33:46Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 6984.58,
   "date": "2026-12-14",
   "changePct": -1.2,
   "close": 6984.58,
   "closeDate": "2026-12-14",
   "at": "2026-12-15T02:33:46Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 210.23,
   "date": "2026-12-14",
   "changePct": -0.8,
   "close": 210.23,
   "closeDate": "2026-12-14",
   "at": "2026-12-15T02:33:46Z"
  }
 }
};
