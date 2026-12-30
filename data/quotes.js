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
   "price": 64100,
   "date": "2026-12-30",
   "changePct": -1.2,
   "close": 64900,
   "closeDate": "2026-12-29"
  },
  "105560": {
   "price": 144050,
   "date": "2026-12-30",
   "changePct": -0.5,
   "close": 144800,
   "closeDate": "2026-12-29"
  },
  "139130": {
   "price": 16220,
   "date": "2026-12-30",
   "changePct": 0.7,
   "close": 16100,
   "closeDate": "2026-12-29"
  },
  "175330": {
   "price": 23375,
   "date": "2026-12-30",
   "changePct": -0.7,
   "close": 23550,
   "closeDate": "2026-12-29"
  },
  "192820": {
   "price": 329000,
   "date": "2026-12-30",
   "changePct": -0.5,
   "close": 330500,
   "closeDate": "2026-12-29"
  },
  "207940": {
   "price": 1528500,
   "date": "2026-12-30",
   "changePct": 4.2,
   "close": 1467000,
   "closeDate": "2026-12-29"
  },
  "232140": {
   "price": 15700,
   "date": "2026-12-30",
   "changePct": -2.8,
   "close": 16150,
   "closeDate": "2026-12-29"
  },
  "241560": {
   "price": 49175,
   "date": "2026-12-30",
   "changePct": 0.6,
   "close": 48900,
   "closeDate": "2026-12-29"
  },
  "267250": {
   "price": 157250,
   "date": "2026-12-30",
   "changePct": 0,
   "close": 157200,
   "closeDate": "2026-12-29"
  },
  "267260": {
   "price": 570000,
   "date": "2026-12-30",
   "changePct": -1.4,
   "close": 578000,
   "closeDate": "2026-12-29"
  },
  "267270": {
   "price": 89300,
   "date": "2026-12-30",
   "changePct": 0,
   "close": 89300,
   "closeDate": "2026-12-29"
  },
  "271560": {
   "price": 119100,
   "date": "2026-12-30",
   "changePct": 0.5,
   "close": 118500,
   "closeDate": "2026-12-29"
  },
  "298040": {
   "price": 2216500,
   "date": "2026-12-30",
   "changePct": -3.8,
   "close": 2303000,
   "closeDate": "2026-12-29"
  },
  "316140": {
   "price": 30475,
   "date": "2026-12-30",
   "changePct": -0.2,
   "close": 30550,
   "closeDate": "2026-12-29"
  },
  "323410": {
   "price": 22325,
   "date": "2026-12-30",
   "changePct": 1.9,
   "close": 21900,
   "closeDate": "2026-12-29"
  },
  "356860": {
   "price": 42950,
   "date": "2026-12-30",
   "changePct": -5.2,
   "close": 45300,
   "closeDate": "2026-12-29"
  },
  "361610": {
   "price": 11500,
   "date": "2026-12-30",
   "changePct": 1.1,
   "close": 11370,
   "closeDate": "2026-12-29"
  },
  "402340": {
   "price": 672500,
   "date": "2026-12-30",
   "changePct": -4.9,
   "close": 707000,
   "closeDate": "2026-12-29"
  },
  "005930": {
   "price": 176300,
   "date": "2026-12-30",
   "changePct": -2.7,
   "close": 181100,
   "closeDate": "2026-12-29"
  },
  "055550": {
   "price": 87000,
   "date": "2026-12-30",
   "changePct": -0.8,
   "close": 87700,
   "closeDate": "2026-12-29"
  },
  "000810": {
   "price": 600000,
   "date": "2026-12-30",
   "changePct": -0.3,
   "close": 602000,
   "closeDate": "2026-12-29"
  },
  "012450": {
   "price": 746000,
   "date": "2026-12-30",
   "changePct": -4,
   "close": 777000,
   "closeDate": "2026-12-29"
  },
  "009540": {
   "price": 272750,
   "date": "2026-12-30",
   "changePct": -0.1,
   "close": 273000,
   "closeDate": "2026-12-29"
  },
  "068270": {
   "price": 228250,
   "date": "2026-12-30",
   "changePct": 1.7,
   "close": 224500,
   "closeDate": "2026-12-29"
  },
  "000270": {
   "price": 108650,
   "date": "2026-12-30",
   "changePct": -0.4,
   "close": 109100,
   "closeDate": "2026-12-29"
  },
  "032640": {
   "price": 15130,
   "date": "2026-12-30",
   "changePct": -0.1,
   "close": 15150,
   "closeDate": "2026-12-29"
  },
  "029780": {
   "price": 44650,
   "date": "2026-12-30",
   "changePct": -0.3,
   "close": 44800,
   "closeDate": "2026-12-29"
  },
  "035900": {
   "price": 53000,
   "date": "2026-12-30",
   "changePct": 9.1,
   "close": 48600,
   "closeDate": "2026-12-29"
  },
  "036570": {
   "price": 189950,
   "date": "2026-12-30",
   "changePct": 1.6,
   "close": 186900,
   "closeDate": "2026-12-29"
  },
  "035720": {
   "price": 31900,
   "date": "2026-12-30",
   "changePct": 1.8,
   "close": 31350,
   "closeDate": "2026-12-29"
  },
  "001040": {
   "price": 124700,
   "date": "2026-12-30",
   "changePct": 0.2,
   "close": 124500,
   "closeDate": "2026-12-29"
  },
  "012750": {
   "price": 102700,
   "date": "2026-12-30",
   "changePct": 3.1,
   "close": 99600,
   "closeDate": "2026-12-29"
  },
  "000660": {
   "price": 1116000,
   "date": "2026-12-30",
   "changePct": -3.5,
   "close": 1157000,
   "closeDate": "2026-12-29"
  },
  "086790": {
   "price": 114500,
   "date": "2026-12-30",
   "changePct": -0.5,
   "close": 115100,
   "closeDate": "2026-12-29"
  },
  "001120": {
   "price": 35100,
   "date": "2026-12-30",
   "changePct": 1.7,
   "close": 34500,
   "closeDate": "2026-12-29"
  },
  "005830": {
   "price": 177850,
   "date": "2026-12-30",
   "changePct": -0.2,
   "close": 178200,
   "closeDate": "2026-12-29"
  },
  "066570": {
   "price": 169400,
   "date": "2026-12-30",
   "changePct": -0.5,
   "close": 170200,
   "closeDate": "2026-12-29"
  },
  "086280": {
   "price": 228500,
   "date": "2026-12-30",
   "changePct": 0.9,
   "close": 226500,
   "closeDate": "2026-12-29"
  },
  "005850": {
   "price": 52400,
   "date": "2026-12-30",
   "changePct": 0.4,
   "close": 52200,
   "closeDate": "2026-12-29"
  },
  "005490": {
   "price": 290000,
   "date": "2026-12-30",
   "changePct": 2.7,
   "close": 282500,
   "closeDate": "2026-12-29"
  },
  "035420": {
   "price": 159300,
   "date": "2026-12-30",
   "changePct": 1,
   "close": 157700,
   "closeDate": "2026-12-29"
  },
  "010120": {
   "price": 156900,
   "date": "2026-12-30",
   "changePct": -2.9,
   "close": 161600,
   "closeDate": "2026-12-29"
  },
  "030200": {
   "price": 47525,
   "date": "2026-12-30",
   "changePct": -0.3,
   "close": 47650,
   "closeDate": "2026-12-29"
  },
  "012330": {
   "price": 460000,
   "date": "2026-12-30",
   "changePct": -0.6,
   "close": 463000,
   "closeDate": "2026-12-29"
  },
  "047050": {
   "price": 58100,
   "date": "2026-12-30",
   "changePct": 5.8,
   "close": 54900,
   "closeDate": "2026-12-29"
  },
  "042700": {
   "price": 160100,
   "date": "2026-12-30",
   "changePct": -2.3,
   "close": 163900,
   "closeDate": "2026-12-29"
  },
  "064400": {
   "price": 105400,
   "date": "2026-12-30",
   "changePct": 2.5,
   "close": 102800,
   "closeDate": "2026-12-29"
  },
  "095340": {
   "price": 106500,
   "date": "2026-12-30",
   "changePct": -2.4,
   "close": 109100,
   "closeDate": "2026-12-29"
  },
  "009450": {
   "price": 65400,
   "date": "2026-12-30",
   "changePct": -0.3,
   "close": 65600,
   "closeDate": "2026-12-29"
  },
  "096770": {
   "price": 98300,
   "date": "2026-12-30",
   "changePct": 1.3,
   "close": 97000,
   "closeDate": "2026-12-29"
  },
  "016360": {
   "price": 79900,
   "date": "2026-12-30",
   "changePct": -0.5,
   "close": 80300,
   "closeDate": "2026-12-29"
  },
  "000990": {
   "price": 74300,
   "date": "2026-12-30",
   "changePct": -1.6,
   "close": 75500,
   "closeDate": "2026-12-29"
  },
  "000640": {
   "price": 115000,
   "date": "2026-12-30",
   "changePct": 1.8,
   "close": 113000,
   "closeDate": "2026-12-29"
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
   "price": 5159.8,
   "date": "2026-12-30",
   "changePct": -1.5,
   "close": 5238.44,
   "closeDate": "2026-12-29",
   "at": "2026-12-30T01:24:33Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7393.4,
   "date": "2026-12-29",
   "changePct": -0.3,
   "close": 7393.4,
   "closeDate": "2026-12-29",
   "at": "2026-12-30T01:24:33Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 217.38,
   "date": "2026-12-29",
   "changePct": -0.2,
   "close": 217.38,
   "closeDate": "2026-12-29",
   "at": "2026-12-30T01:24:33Z"
  }
 }
};
