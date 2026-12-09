// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-09",
 "quotes": {
  "103590": {
   "price": 61200,
   "date": "2026-12-09",
   "changePct": -3.6,
   "close": 63500,
   "closeDate": "2026-12-08"
  },
  "105560": {
   "price": 154400,
   "date": "2026-12-09",
   "changePct": -0.2,
   "close": 154700,
   "closeDate": "2026-12-08"
  },
  "139130": {
   "price": 16630,
   "date": "2026-12-09",
   "changePct": 0.5,
   "close": 16550,
   "closeDate": "2026-12-08"
  },
  "175330": {
   "price": 24500,
   "date": "2026-12-09",
   "changePct": 1.7,
   "close": 24100,
   "closeDate": "2026-12-08"
  },
  "192820": {
   "price": 330000,
   "date": "2026-12-09",
   "changePct": 3.3,
   "close": 319500,
   "closeDate": "2026-12-08"
  },
  "207940": {
   "price": 1430000,
   "date": "2026-12-09",
   "changePct": 4.8,
   "close": 1364000,
   "closeDate": "2026-12-08"
  },
  "241560": {
   "price": 48050,
   "date": "2026-12-09",
   "changePct": -1.2,
   "close": 48650,
   "closeDate": "2026-12-08"
  },
  "267250": {
   "price": 157800,
   "date": "2026-12-09",
   "changePct": 1.6,
   "close": 155300,
   "closeDate": "2026-12-08"
  },
  "267260": {
   "price": 507500,
   "date": "2026-12-09",
   "changePct": -6.7,
   "close": 544000,
   "closeDate": "2026-12-08"
  },
  "267270": {
   "price": 82100,
   "date": "2026-12-09",
   "changePct": -2,
   "close": 83800,
   "closeDate": "2026-12-08"
  },
  "298040": {
   "price": 2120000,
   "date": "2026-12-09",
   "changePct": -3.4,
   "close": 2194000,
   "closeDate": "2026-12-08"
  },
  "316140": {
   "price": 33600,
   "date": "2026-12-09",
   "changePct": 1.1,
   "close": 33250,
   "closeDate": "2026-12-08"
  },
  "323410": {
   "price": 22750,
   "date": "2026-12-09",
   "changePct": 0.7,
   "close": 22600,
   "closeDate": "2026-12-08"
  },
  "361610": {
   "price": 11460,
   "date": "2026-12-09",
   "changePct": -1.5,
   "close": 11640,
   "closeDate": "2026-12-08"
  },
  "402340": {
   "price": 741000,
   "date": "2026-12-09",
   "changePct": -3.8,
   "close": 770000,
   "closeDate": "2026-12-08"
  },
  "005930": {
   "price": 181800,
   "date": "2026-12-09",
   "changePct": -2.8,
   "close": 187000,
   "closeDate": "2026-12-08"
  },
  "055550": {
   "price": 92700,
   "date": "2026-12-09",
   "changePct": 1.6,
   "close": 91200,
   "closeDate": "2026-12-08"
  },
  "000810": {
   "price": 572000,
   "date": "2026-12-09",
   "changePct": -0.3,
   "close": 574000,
   "closeDate": "2026-12-08"
  },
  "012450": {
   "price": 714000,
   "date": "2026-12-09",
   "changePct": -0.3,
   "close": 716000,
   "closeDate": "2026-12-08"
  },
  "009540": {
   "price": 252500,
   "date": "2026-12-09",
   "changePct": -2.9,
   "close": 260000,
   "closeDate": "2026-12-08"
  },
  "068270": {
   "price": 221500,
   "date": "2026-12-09",
   "changePct": 0.9,
   "close": 219500,
   "closeDate": "2026-12-08"
  },
  "000270": {
   "price": 98000,
   "date": "2026-12-09",
   "changePct": -2.5,
   "close": 100500,
   "closeDate": "2026-12-08"
  },
  "032640": {
   "price": 16110,
   "date": "2026-12-09",
   "changePct": 1.2,
   "close": 15920,
   "closeDate": "2026-12-08"
  },
  "029780": {
   "price": 43550,
   "date": "2026-12-09",
   "changePct": -0.1,
   "close": 43600,
   "closeDate": "2026-12-08"
  },
  "035900": {
   "price": 46950,
   "date": "2026-12-09",
   "changePct": -1.2,
   "close": 47500,
   "closeDate": "2026-12-08"
  },
  "036570": {
   "price": 186000,
   "date": "2026-12-09",
   "changePct": -0.4,
   "close": 186800,
   "closeDate": "2026-12-08"
  },
  "035720": {
   "price": 31100,
   "date": "2026-12-09",
   "changePct": -0.5,
   "close": 31250,
   "closeDate": "2026-12-08"
  },
  "001040": {
   "price": 138500,
   "date": "2026-12-09",
   "changePct": -4.1,
   "close": 144400,
   "closeDate": "2026-12-08"
  },
  "012750": {
   "price": 108500,
   "date": "2026-12-09",
   "changePct": -0.8,
   "close": 109400,
   "closeDate": "2026-12-08"
  },
  "000660": {
   "price": 1240000,
   "date": "2026-12-09",
   "changePct": -2.4,
   "close": 1270000,
   "closeDate": "2026-12-08"
  },
  "086790": {
   "price": 126800,
   "date": "2026-12-09",
   "changePct": 0.2,
   "close": 126600,
   "closeDate": "2026-12-08"
  },
  "001120": {
   "price": 35700,
   "date": "2026-12-09",
   "changePct": -1,
   "close": 36050,
   "closeDate": "2026-12-08"
  },
  "005830": {
   "price": 174600,
   "date": "2026-12-09",
   "changePct": -1.1,
   "close": 176500,
   "closeDate": "2026-12-08"
  },
  "066570": {
   "price": 150000,
   "date": "2026-12-09",
   "changePct": -1.4,
   "close": 152100,
   "closeDate": "2026-12-08"
  },
  "086280": {
   "price": 220000,
   "date": "2026-12-09",
   "changePct": 2.8,
   "close": 214000,
   "closeDate": "2026-12-08"
  },
  "018260": {
   "price": 278500,
   "date": "2026-12-09",
   "changePct": 1.1,
   "close": 275500,
   "closeDate": "2026-12-08"
  },
  "005850": {
   "price": 44950,
   "date": "2026-12-09",
   "changePct": 0.9,
   "close": 44550,
   "closeDate": "2026-12-08"
  },
  "005490": {
   "price": 286500,
   "date": "2026-12-09",
   "changePct": -1,
   "close": 289500,
   "closeDate": "2026-12-08"
  },
  "035420": {
   "price": 163300,
   "date": "2026-12-09",
   "changePct": 0.2,
   "close": 162900,
   "closeDate": "2026-12-08"
  },
  "010120": {
   "price": 153700,
   "date": "2026-12-09",
   "changePct": 0.2,
   "close": 153400,
   "closeDate": "2026-12-08"
  },
  "030200": {
   "price": 46150,
   "date": "2026-12-09",
   "changePct": 1.8,
   "close": 45350,
   "closeDate": "2026-12-08"
  },
  "012330": {
   "price": 375000,
   "date": "2026-12-09",
   "changePct": 8.7,
   "close": 345000,
   "closeDate": "2026-12-08"
  },
  "047050": {
   "price": 55500,
   "date": "2026-12-09",
   "changePct": -0.5,
   "close": 55800,
   "closeDate": "2026-12-08"
  },
  "042700": {
   "price": 171600,
   "date": "2026-12-09",
   "changePct": 0.4,
   "close": 171000,
   "closeDate": "2026-12-08"
  },
  "064400": {
   "price": 91700,
   "date": "2026-12-09",
   "changePct": 2,
   "close": 89900,
   "closeDate": "2026-12-08"
  },
  "095340": {
   "price": 115000,
   "date": "2026-12-09",
   "changePct": -3.4,
   "close": 119000,
   "closeDate": "2026-12-08"
  },
  "009450": {
   "price": 65900,
   "date": "2026-12-09",
   "changePct": 0.6,
   "close": 65500,
   "closeDate": "2026-12-08"
  },
  "096770": {
   "price": 98500,
   "date": "2026-12-09",
   "changePct": -0.6,
   "close": 99100,
   "closeDate": "2026-12-08"
  },
  "090430": {
   "price": 144200,
   "date": "2026-12-09",
   "changePct": 2.1,
   "close": 141200,
   "closeDate": "2026-12-08"
  },
  "MSFT": {
   "price": 476.88,
   "date": "2026-12-08",
   "changePct": 4,
   "close": 476.88,
   "closeDate": "2026-12-08"
  },
  "V": {
   "price": 437.47,
   "date": "2026-12-08",
   "changePct": 0.9,
   "close": 437.47,
   "closeDate": "2026-12-08"
  },
  "MA": {
   "price": 677.43,
   "date": "2026-12-08",
   "changePct": 0.4,
   "close": 677.43,
   "closeDate": "2026-12-08"
  },
  "GOOGL": {
   "price": 284.55,
   "date": "2026-12-08",
   "changePct": -1.1,
   "close": 284.55,
   "closeDate": "2026-12-08"
  },
  "META": {
   "price": 660.62,
   "date": "2026-12-08",
   "changePct": 1.5,
   "close": 660.62,
   "closeDate": "2026-12-08"
  },
  "AVGO": {
   "price": 312.04,
   "date": "2026-12-08",
   "changePct": 0.6,
   "close": 312.04,
   "closeDate": "2026-12-08"
  },
  "TSM": {
   "price": 337.64,
   "date": "2026-12-08",
   "changePct": -0.9,
   "close": 337.64,
   "closeDate": "2026-12-08"
  },
  "GM": {
   "price": 83.71,
   "date": "2026-12-08",
   "changePct": -0.8,
   "close": 83.71,
   "closeDate": "2026-12-08"
  },
  "VZ": {
   "price": 49.03,
   "date": "2026-12-08",
   "changePct": 0.6,
   "close": 49.03,
   "closeDate": "2026-12-08"
  },
  "C": {
   "price": 113.36,
   "date": "2026-12-08",
   "changePct": -1.6,
   "close": 113.36,
   "closeDate": "2026-12-08"
  },
  "DUK": {
   "price": 130.67,
   "date": "2026-12-08",
   "changePct": -1.1,
   "close": 130.67,
   "closeDate": "2026-12-08"
  },
  "KO": {
   "price": 97.05,
   "date": "2026-12-08",
   "changePct": 0.7,
   "close": 97.05,
   "closeDate": "2026-12-08"
  },
  "JNJ": {
   "price": 267.84,
   "date": "2026-12-08",
   "changePct": 0,
   "close": 267.84,
   "closeDate": "2026-12-08"
  },
  "LLY": {
   "price": 1424.1,
   "date": "2026-12-08",
   "changePct": -0.3,
   "close": 1424.1,
   "closeDate": "2026-12-08"
  },
  "CI": {
   "price": 267.6,
   "date": "2026-12-08",
   "changePct": -0.8,
   "close": 267.6,
   "closeDate": "2026-12-08"
  },
  "TSLA": {
   "price": 364.7,
   "date": "2026-12-08",
   "changePct": -0.9,
   "close": 364.7,
   "closeDate": "2026-12-08"
  },
  "AAPL": {
   "price": 354.05,
   "date": "2026-12-08",
   "changePct": 1.3,
   "close": 354.05,
   "closeDate": "2026-12-08"
  },
  "MU": {
   "price": 665.15,
   "date": "2026-12-08",
   "changePct": -1.9,
   "close": 665.15,
   "closeDate": "2026-12-08"
  },
  "MDT": {
   "price": 93.7,
   "date": "2026-12-08",
   "changePct": -0.4,
   "close": 93.7,
   "closeDate": "2026-12-08"
  },
  "IREN": {
   "price": 13.35,
   "date": "2026-12-08",
   "changePct": 0.6,
   "close": 13.35,
   "closeDate": "2026-12-08"
  },
  "DVN": {
   "price": 43.38,
   "date": "2026-12-08",
   "changePct": 0.2,
   "close": 43.38,
   "closeDate": "2026-12-08"
  },
  "GS": {
   "price": 806.23,
   "date": "2026-12-08",
   "changePct": 0.6,
   "close": 806.23,
   "closeDate": "2026-12-08"
  },
  "AMP": {
   "price": 494.81,
   "date": "2026-12-08",
   "changePct": 0.4,
   "close": 494.81,
   "closeDate": "2026-12-08"
  },
  "PNC": {
   "price": 209.59,
   "date": "2026-12-08",
   "changePct": -0.6,
   "close": 209.59,
   "closeDate": "2026-12-08"
  },
  "MTB": {
   "price": 203.49,
   "date": "2026-12-08",
   "changePct": -0.3,
   "close": 203.49,
   "closeDate": "2026-12-08"
  },
  "SO": {
   "price": 95.31,
   "date": "2026-12-08",
   "changePct": -0.2,
   "close": 95.31,
   "closeDate": "2026-12-08"
  },
  "WEC": {
   "price": 118.64,
   "date": "2026-12-08",
   "changePct": -0.5,
   "close": 118.64,
   "closeDate": "2026-12-08"
  },
  "TJX": {
   "price": 136.87,
   "date": "2026-12-08",
   "changePct": -0.3,
   "close": 136.87,
   "closeDate": "2026-12-08"
  },
  "ANET": {
   "price": 193.62,
   "date": "2026-12-08",
   "changePct": 1.3,
   "close": 193.62,
   "closeDate": "2026-12-08"
  },
  "GD": {
   "price": 376.93,
   "date": "2026-12-08",
   "changePct": 1.2,
   "close": 376.93,
   "closeDate": "2026-12-08"
  },
  "LMT": {
   "price": 623.01,
   "date": "2026-12-08",
   "changePct": 0.8,
   "close": 623.01,
   "closeDate": "2026-12-08"
  },
  "CB": {
   "price": 378.93,
   "date": "2026-12-08",
   "changePct": 0.1,
   "close": 378.93,
   "closeDate": "2026-12-08"
  },
  "GILD": {
   "price": 171.72,
   "date": "2026-12-08",
   "changePct": -0.9,
   "close": 171.72,
   "closeDate": "2026-12-08"
  },
  "BRK.B": {
   "price": 577.37,
   "date": "2026-12-08",
   "changePct": 0.2,
   "close": 577.37,
   "closeDate": "2026-12-08"
  },
  "TMO": {
   "price": 714.15,
   "date": "2026-12-08",
   "changePct": 0.7,
   "close": 714.15,
   "closeDate": "2026-12-08"
  },
  "ECL": {
   "price": 309.57,
   "date": "2026-12-08",
   "changePct": 0.1,
   "close": 309.57,
   "closeDate": "2026-12-08"
  },
  "RSG": {
   "price": 249.96,
   "date": "2026-12-08",
   "changePct": -0.4,
   "close": 249.96,
   "closeDate": "2026-12-08"
  },
  "CTAS": {
   "price": 221.75,
   "date": "2026-12-08",
   "changePct": 0.7,
   "close": 221.75,
   "closeDate": "2026-12-08"
  },
  "ORLY": {
   "price": 90.07,
   "date": "2026-12-08",
   "changePct": -2.4,
   "close": 90.07,
   "closeDate": "2026-12-08"
  },
  "ADP": {
   "price": 321.71,
   "date": "2026-12-08",
   "changePct": 0.4,
   "close": 321.71,
   "closeDate": "2026-12-08"
  },
  "FAST": {
   "price": 52.89,
   "date": "2026-12-08",
   "changePct": -0.3,
   "close": 52.89,
   "closeDate": "2026-12-08"
  },
  "VRT": {
   "price": 178.85,
   "date": "2026-12-08",
   "changePct": 2.3,
   "close": 178.85,
   "closeDate": "2026-12-08"
  },
  "CSCO": {
   "price": 117.01,
   "date": "2026-12-08",
   "changePct": 5.8,
   "close": 117.01,
   "closeDate": "2026-12-08"
  },
  "TEL": {
   "price": 210.82,
   "date": "2026-12-08",
   "changePct": -0.4,
   "close": 210.82,
   "closeDate": "2026-12-08"
  },
  "RMD": {
   "price": 239.31,
   "date": "2026-12-08",
   "changePct": 0.2,
   "close": 239.31,
   "closeDate": "2026-12-08"
  },
  "DG": {
   "price": 136.71,
   "date": "2026-12-08",
   "changePct": -2,
   "close": 136.71,
   "closeDate": "2026-12-08"
  },
  "ABNB": {
   "price": 185.76,
   "date": "2026-12-08",
   "changePct": 0.9,
   "close": 185.76,
   "closeDate": "2026-12-08"
  },
  "AMAT": {
   "price": 316.38,
   "date": "2026-12-08",
   "changePct": 1.4,
   "close": 316.38,
   "closeDate": "2026-12-08"
  },
  "PPL": {
   "price": 35.24,
   "date": "2026-12-08",
   "changePct": -1.1,
   "close": 35.24,
   "closeDate": "2026-12-08"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5262.92,
   "date": "2026-12-09",
   "changePct": -1.2,
   "close": 5328.4102,
   "closeDate": "2026-12-08",
   "at": "2026-12-09T04:54:37Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7257.08,
   "date": "2026-12-08",
   "changePct": 0.5,
   "close": 7257.08,
   "closeDate": "2026-12-08",
   "at": "2026-12-09T04:54:37Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 217.78,
   "date": "2026-12-08",
   "changePct": 0,
   "close": 217.78,
   "closeDate": "2026-12-08",
   "at": "2026-12-09T04:54:37Z"
  }
 }
};
