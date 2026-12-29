// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-29",
 "quotes": {
  "103590": {
   "price": 64900,
   "date": "2026-12-29",
   "changePct": 4.5,
   "close": 64900,
   "closeDate": "2026-12-29"
  },
  "105560": {
   "price": 144800,
   "date": "2026-12-29",
   "changePct": 0.9,
   "close": 144800,
   "closeDate": "2026-12-29"
  },
  "139130": {
   "price": 16100,
   "date": "2026-12-29",
   "changePct": 0.2,
   "close": 16100,
   "closeDate": "2026-12-29"
  },
  "175330": {
   "price": 23550,
   "date": "2026-12-29",
   "changePct": -0.8,
   "close": 23550,
   "closeDate": "2026-12-29"
  },
  "192820": {
   "price": 330500,
   "date": "2026-12-29",
   "changePct": -1.5,
   "close": 330500,
   "closeDate": "2026-12-29"
  },
  "207940": {
   "price": 1467000,
   "date": "2026-12-29",
   "changePct": 0.2,
   "close": 1467000,
   "closeDate": "2026-12-29"
  },
  "232140": {
   "price": 16150,
   "date": "2026-12-29",
   "changePct": -1.6,
   "close": 16150,
   "closeDate": "2026-12-29"
  },
  "241560": {
   "price": 48900,
   "date": "2026-12-29",
   "changePct": 1.2,
   "close": 48900,
   "closeDate": "2026-12-29"
  },
  "267250": {
   "price": 157200,
   "date": "2026-12-29",
   "changePct": 3.2,
   "close": 157200,
   "closeDate": "2026-12-29"
  },
  "267260": {
   "price": 578000,
   "date": "2026-12-29",
   "changePct": 6.8,
   "close": 578000,
   "closeDate": "2026-12-29"
  },
  "267270": {
   "price": 89300,
   "date": "2026-12-29",
   "changePct": 5.2,
   "close": 89300,
   "closeDate": "2026-12-29"
  },
  "271560": {
   "price": 118500,
   "date": "2026-12-29",
   "changePct": 0.8,
   "close": 118500,
   "closeDate": "2026-12-29"
  },
  "298040": {
   "price": 2303000,
   "date": "2026-12-29",
   "changePct": 6.3,
   "close": 2303000,
   "closeDate": "2026-12-29"
  },
  "316140": {
   "price": 30550,
   "date": "2026-12-29",
   "changePct": 1.2,
   "close": 30550,
   "closeDate": "2026-12-29"
  },
  "323410": {
   "price": 21900,
   "date": "2026-12-29",
   "changePct": 0.9,
   "close": 21900,
   "closeDate": "2026-12-29"
  },
  "356860": {
   "price": 45300,
   "date": "2026-12-29",
   "changePct": 6.3,
   "close": 45300,
   "closeDate": "2026-12-29"
  },
  "361610": {
   "price": 11370,
   "date": "2026-12-29",
   "changePct": 6.1,
   "close": 11370,
   "closeDate": "2026-12-29"
  },
  "402340": {
   "price": 707000,
   "date": "2026-12-29",
   "changePct": 2.5,
   "close": 707000,
   "closeDate": "2026-12-29"
  },
  "005930": {
   "price": 181100,
   "date": "2026-12-29",
   "changePct": 1.3,
   "close": 181100,
   "closeDate": "2026-12-29"
  },
  "055550": {
   "price": 87700,
   "date": "2026-12-29",
   "changePct": 1.9,
   "close": 87700,
   "closeDate": "2026-12-29"
  },
  "000810": {
   "price": 602000,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 602000,
   "closeDate": "2026-12-29"
  },
  "012450": {
   "price": 777000,
   "date": "2026-12-29",
   "changePct": 5.7,
   "close": 777000,
   "closeDate": "2026-12-29"
  },
  "009540": {
   "price": 273000,
   "date": "2026-12-29",
   "changePct": 2.2,
   "close": 273000,
   "closeDate": "2026-12-29"
  },
  "068270": {
   "price": 224500,
   "date": "2026-12-29",
   "changePct": 1.1,
   "close": 224500,
   "closeDate": "2026-12-29"
  },
  "000270": {
   "price": 109100,
   "date": "2026-12-29",
   "changePct": 0.2,
   "close": 109100,
   "closeDate": "2026-12-29"
  },
  "032640": {
   "price": 15150,
   "date": "2026-12-29",
   "changePct": 0.7,
   "close": 15150,
   "closeDate": "2026-12-29"
  },
  "029780": {
   "price": 44800,
   "date": "2026-12-29",
   "changePct": 0.9,
   "close": 44800,
   "closeDate": "2026-12-29"
  },
  "035900": {
   "price": 48600,
   "date": "2026-12-29",
   "changePct": 0.5,
   "close": 48600,
   "closeDate": "2026-12-29"
  },
  "036570": {
   "price": 186900,
   "date": "2026-12-29",
   "changePct": 1.4,
   "close": 186900,
   "closeDate": "2026-12-29"
  },
  "035720": {
   "price": 31350,
   "date": "2026-12-29",
   "changePct": 2,
   "close": 31350,
   "closeDate": "2026-12-29"
  },
  "001040": {
   "price": 124500,
   "date": "2026-12-29",
   "changePct": 1.1,
   "close": 124500,
   "closeDate": "2026-12-29"
  },
  "012750": {
   "price": 99600,
   "date": "2026-12-29",
   "changePct": 1.6,
   "close": 99600,
   "closeDate": "2026-12-29"
  },
  "000660": {
   "price": 1157000,
   "date": "2026-12-29",
   "changePct": 2,
   "close": 1157000,
   "closeDate": "2026-12-29"
  },
  "086790": {
   "price": 115100,
   "date": "2026-12-29",
   "changePct": 1.9,
   "close": 115100,
   "closeDate": "2026-12-29"
  },
  "001120": {
   "price": 34500,
   "date": "2026-12-29",
   "changePct": 1.9,
   "close": 34500,
   "closeDate": "2026-12-29"
  },
  "005830": {
   "price": 178200,
   "date": "2026-12-29",
   "changePct": -0.1,
   "close": 178200,
   "closeDate": "2026-12-29"
  },
  "066570": {
   "price": 170200,
   "date": "2026-12-29",
   "changePct": 0.1,
   "close": 170200,
   "closeDate": "2026-12-29"
  },
  "086280": {
   "price": 226500,
   "date": "2026-12-29",
   "changePct": 1.3,
   "close": 226500,
   "closeDate": "2026-12-29"
  },
  "005850": {
   "price": 52200,
   "date": "2026-12-29",
   "changePct": 1.4,
   "close": 52200,
   "closeDate": "2026-12-29"
  },
  "005490": {
   "price": 282500,
   "date": "2026-12-29",
   "changePct": 2,
   "close": 282500,
   "closeDate": "2026-12-29"
  },
  "035420": {
   "price": 157700,
   "date": "2026-12-29",
   "changePct": 2,
   "close": 157700,
   "closeDate": "2026-12-29"
  },
  "010120": {
   "price": 161600,
   "date": "2026-12-29",
   "changePct": 5.5,
   "close": 161600,
   "closeDate": "2026-12-29"
  },
  "030200": {
   "price": 47650,
   "date": "2026-12-29",
   "changePct": 0.4,
   "close": 47650,
   "closeDate": "2026-12-29"
  },
  "012330": {
   "price": 463000,
   "date": "2026-12-29",
   "changePct": 2.8,
   "close": 463000,
   "closeDate": "2026-12-29"
  },
  "047050": {
   "price": 54900,
   "date": "2026-12-29",
   "changePct": 3,
   "close": 54900,
   "closeDate": "2026-12-29"
  },
  "042700": {
   "price": 163900,
   "date": "2026-12-29",
   "changePct": 3.5,
   "close": 163900,
   "closeDate": "2026-12-29"
  },
  "064400": {
   "price": 102800,
   "date": "2026-12-29",
   "changePct": -3.1,
   "close": 102800,
   "closeDate": "2026-12-29"
  },
  "095340": {
   "price": 109100,
   "date": "2026-12-29",
   "changePct": 2.1,
   "close": 109100,
   "closeDate": "2026-12-29"
  },
  "009450": {
   "price": 65600,
   "date": "2026-12-29",
   "changePct": -0.5,
   "close": 65600,
   "closeDate": "2026-12-29"
  },
  "096770": {
   "price": 97000,
   "date": "2026-12-29",
   "changePct": 5.5,
   "close": 97000,
   "closeDate": "2026-12-29"
  },
  "016360": {
   "price": 80300,
   "date": "2026-12-29",
   "changePct": 0.4,
   "close": 80300,
   "closeDate": "2026-12-29"
  },
  "000990": {
   "price": 75500,
   "date": "2026-12-29",
   "changePct": 2.9,
   "close": 75500,
   "closeDate": "2026-12-29"
  },
  "000640": {
   "price": 113000,
   "date": "2026-12-29",
   "changePct": -1.3,
   "close": 113000,
   "closeDate": "2026-12-29"
  },
  "MSFT": {
   "price": 461.899,
   "date": "2026-12-29",
   "changePct": -0.4,
   "close": 463.73,
   "closeDate": "2026-12-28"
  },
  "V": {
   "price": 446.27,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 447.08,
   "closeDate": "2026-12-28"
  },
  "MA": {
   "price": 681.74,
   "date": "2026-12-29",
   "changePct": 0,
   "close": 682.01,
   "closeDate": "2026-12-28"
  },
  "GOOGL": {
   "price": 287.5,
   "date": "2026-12-29",
   "changePct": -0.9,
   "close": 290.16,
   "closeDate": "2026-12-28"
  },
  "META": {
   "price": 727.055,
   "date": "2026-12-29",
   "changePct": -0.3,
   "close": 729.11,
   "closeDate": "2026-12-28"
  },
  "AVGO": {
   "price": 404.83,
   "date": "2026-12-29",
   "changePct": 0.2,
   "close": 404.12,
   "closeDate": "2026-12-28"
  },
  "TSM": {
   "price": 345.769,
   "date": "2026-12-29",
   "changePct": -0.6,
   "close": 348.03,
   "closeDate": "2026-12-28"
  },
  "GM": {
   "price": 90.72,
   "date": "2026-12-29",
   "changePct": -0.1,
   "close": 90.83,
   "closeDate": "2026-12-28"
  },
  "VZ": {
   "price": 51.425,
   "date": "2026-12-29",
   "changePct": 0.2,
   "close": 51.33,
   "closeDate": "2026-12-28"
  },
  "C": {
   "price": 111.79,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 112.05,
   "closeDate": "2026-12-28"
  },
  "DUK": {
   "price": 128.19,
   "date": "2026-12-29",
   "changePct": -0.7,
   "close": 129.1,
   "closeDate": "2026-12-28"
  },
  "KO": {
   "price": 94.105,
   "date": "2026-12-29",
   "changePct": -0.8,
   "close": 94.86,
   "closeDate": "2026-12-28"
  },
  "JNJ": {
   "price": 258.47,
   "date": "2026-12-29",
   "changePct": -0.3,
   "close": 259.13,
   "closeDate": "2026-12-28"
  },
  "LLY": {
   "price": 1342.21,
   "date": "2026-12-29",
   "changePct": -0.3,
   "close": 1346.24,
   "closeDate": "2026-12-28"
  },
  "CI": {
   "price": 264.715,
   "date": "2026-12-29",
   "changePct": -0.3,
   "close": 265.45,
   "closeDate": "2026-12-28"
  },
  "TSLA": {
   "price": 386.538,
   "date": "2026-12-29",
   "changePct": 0.2,
   "close": 385.83,
   "closeDate": "2026-12-28"
  },
  "AAPL": {
   "price": 343.405,
   "date": "2026-12-29",
   "changePct": -0.1,
   "close": 343.76,
   "closeDate": "2026-12-28"
  },
  "MU": {
   "price": 726.81,
   "date": "2026-12-29",
   "changePct": -2.6,
   "close": 746.26,
   "closeDate": "2026-12-28"
  },
  "MDT": {
   "price": 93,
   "date": "2026-12-29",
   "changePct": -0.6,
   "close": 93.56,
   "closeDate": "2026-12-28"
  },
  "IREN": {
   "price": 14.315,
   "date": "2026-12-29",
   "changePct": 2.5,
   "close": 13.97,
   "closeDate": "2026-12-28"
  },
  "DVN": {
   "price": 44.109,
   "date": "2026-12-29",
   "changePct": 1.6,
   "close": 43.41,
   "closeDate": "2026-12-28"
  },
  "GS": {
   "price": 816.58,
   "date": "2026-12-29",
   "changePct": -0.1,
   "close": 817.37,
   "closeDate": "2026-12-28"
  },
  "AMP": {
   "price": 479.47,
   "date": "2026-12-29",
   "changePct": -0.6,
   "close": 482.46,
   "closeDate": "2026-12-28"
  },
  "PNC": {
   "price": 202.795,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 203.13,
   "closeDate": "2026-12-28"
  },
  "MTB": {
   "price": 191.415,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 191.84,
   "closeDate": "2026-12-28"
  },
  "SO": {
   "price": 93.78,
   "date": "2026-12-29",
   "changePct": -0.7,
   "close": 94.43,
   "closeDate": "2026-12-28"
  },
  "WEC": {
   "price": 116.83,
   "date": "2026-12-29",
   "changePct": -0.9,
   "close": 117.9,
   "closeDate": "2026-12-28"
  },
  "TJX": {
   "price": 140.64,
   "date": "2026-12-29",
   "changePct": -0.1,
   "close": 140.74,
   "closeDate": "2026-12-28"
  },
  "ANET": {
   "price": 235.22,
   "date": "2026-12-29",
   "changePct": 0.2,
   "close": 234.69,
   "closeDate": "2026-12-28"
  },
  "GD": {
   "price": 380.92,
   "date": "2026-12-29",
   "changePct": 0.1,
   "close": 380.61,
   "closeDate": "2026-12-28"
  },
  "LMT": {
   "price": 626.42,
   "date": "2026-12-29",
   "changePct": 0.5,
   "close": 623.61,
   "closeDate": "2026-12-28"
  },
  "CB": {
   "price": 363.77,
   "date": "2026-12-29",
   "changePct": 0,
   "close": 363.79,
   "closeDate": "2026-12-28"
  },
  "BRK.B": {
   "price": 588.135,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 589.19,
   "closeDate": "2026-12-28"
  },
  "RSG": {
   "price": 250.56,
   "date": "2026-12-29",
   "changePct": -0.1,
   "close": 250.81,
   "closeDate": "2026-12-28"
  },
  "CTAS": {
   "price": 228.47,
   "date": "2026-12-29",
   "changePct": -0.4,
   "close": 229.5,
   "closeDate": "2026-12-28"
  },
  "ADP": {
   "price": 319.34,
   "date": "2026-12-29",
   "changePct": 0,
   "close": 319.25,
   "closeDate": "2026-12-28"
  },
  "FAST": {
   "price": 52.1,
   "date": "2026-12-29",
   "changePct": -0.8,
   "close": 52.52,
   "closeDate": "2026-12-28"
  },
  "VRT": {
   "price": 184.4,
   "date": "2026-12-29",
   "changePct": -1.7,
   "close": 187.58,
   "closeDate": "2026-12-28"
  },
  "CSCO": {
   "price": 134.36,
   "date": "2026-12-29",
   "changePct": 1.6,
   "close": 132.2,
   "closeDate": "2026-12-28"
  },
  "TEL": {
   "price": 219.21,
   "date": "2026-12-29",
   "changePct": -0.9,
   "close": 221.27,
   "closeDate": "2026-12-28"
  },
  "RMD": {
   "price": 239.24,
   "date": "2026-12-29",
   "changePct": -0.8,
   "close": 241.24,
   "closeDate": "2026-12-28"
  },
  "DG": {
   "price": 141.525,
   "date": "2026-12-29",
   "changePct": -2,
   "close": 144.42,
   "closeDate": "2026-12-28"
  },
  "ABNB": {
   "price": 181.48,
   "date": "2026-12-29",
   "changePct": -0.5,
   "close": 182.44,
   "closeDate": "2026-12-28"
  },
  "AMAT": {
   "price": 300.21,
   "date": "2026-12-29",
   "changePct": -1.2,
   "close": 303.99,
   "closeDate": "2026-12-28"
  },
  "WM": {
   "price": 242.42,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 242.98,
   "closeDate": "2026-12-28"
  },
  "LYV": {
   "price": 194.02,
   "date": "2026-12-29",
   "changePct": -0.7,
   "close": 195.33,
   "closeDate": "2026-12-28"
  },
  "MEDP": {
   "price": 642.57,
   "date": "2026-12-29",
   "changePct": -0.6,
   "close": 646.18,
   "closeDate": "2026-12-28"
  },
  "T": {
   "price": 24.435,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 24.48,
   "closeDate": "2026-12-28"
  },
  "SSNC": {
   "price": 81.465,
   "date": "2026-12-29",
   "changePct": -0.3,
   "close": 81.74,
   "closeDate": "2026-12-28"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5238.44,
   "date": "2026-12-29",
   "changePct": 1.9,
   "close": 5238.44,
   "closeDate": "2026-12-29",
   "at": "2026-12-29T15:23:15Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7399.7,
   "date": "2026-12-29",
   "changePct": -0.3,
   "close": 7418.9702,
   "closeDate": "2026-12-28",
   "at": "2026-12-29T15:23:15Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 216.885,
   "date": "2026-12-29",
   "changePct": -0.4,
   "close": 217.72,
   "closeDate": "2026-12-28",
   "at": "2026-12-29T15:23:15Z"
  }
 }
};
