// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-08",
 "quotes": {
  "103590": {
   "price": 63500,
   "date": "2026-12-08",
   "changePct": 1,
   "close": 63500,
   "closeDate": "2026-12-08"
  },
  "105560": {
   "price": 154700,
   "date": "2026-12-08",
   "changePct": 3.6,
   "close": 154700,
   "closeDate": "2026-12-08"
  },
  "139130": {
   "price": 16550,
   "date": "2026-12-08",
   "changePct": 2.1,
   "close": 16550,
   "closeDate": "2026-12-08"
  },
  "175330": {
   "price": 24100,
   "date": "2026-12-08",
   "changePct": 1.3,
   "close": 24100,
   "closeDate": "2026-12-08"
  },
  "192820": {
   "price": 319500,
   "date": "2026-12-08",
   "changePct": -3.3,
   "close": 319500,
   "closeDate": "2026-12-08"
  },
  "207940": {
   "price": 1364000,
   "date": "2026-12-08",
   "changePct": 1.9,
   "close": 1364000,
   "closeDate": "2026-12-08"
  },
  "241560": {
   "price": 48650,
   "date": "2026-12-08",
   "changePct": 0.8,
   "close": 48650,
   "closeDate": "2026-12-08"
  },
  "267250": {
   "price": 155300,
   "date": "2026-12-08",
   "changePct": 8.3,
   "close": 155300,
   "closeDate": "2026-12-08"
  },
  "267260": {
   "price": 544000,
   "date": "2026-12-08",
   "changePct": -2.2,
   "close": 544000,
   "closeDate": "2026-12-08"
  },
  "267270": {
   "price": 83800,
   "date": "2026-12-08",
   "changePct": 2.2,
   "close": 83800,
   "closeDate": "2026-12-08"
  },
  "298040": {
   "price": 2194000,
   "date": "2026-12-08",
   "changePct": -0.2,
   "close": 2194000,
   "closeDate": "2026-12-08"
  },
  "316140": {
   "price": 33250,
   "date": "2026-12-08",
   "changePct": 4.2,
   "close": 33250,
   "closeDate": "2026-12-08"
  },
  "323410": {
   "price": 22600,
   "date": "2026-12-08",
   "changePct": -0.9,
   "close": 22600,
   "closeDate": "2026-12-08"
  },
  "361610": {
   "price": 11640,
   "date": "2026-12-08",
   "changePct": 2.4,
   "close": 11640,
   "closeDate": "2026-12-08"
  },
  "402340": {
   "price": 770000,
   "date": "2026-12-08",
   "changePct": 0.4,
   "close": 770000,
   "closeDate": "2026-12-08"
  },
  "005930": {
   "price": 187000,
   "date": "2026-12-08",
   "changePct": 0.8,
   "close": 187000,
   "closeDate": "2026-12-08"
  },
  "055550": {
   "price": 91200,
   "date": "2026-12-08",
   "changePct": 2.7,
   "close": 91200,
   "closeDate": "2026-12-08"
  },
  "000810": {
   "price": 574000,
   "date": "2026-12-08",
   "changePct": 1.6,
   "close": 574000,
   "closeDate": "2026-12-08"
  },
  "012450": {
   "price": 716000,
   "date": "2026-12-08",
   "changePct": 1,
   "close": 716000,
   "closeDate": "2026-12-08"
  },
  "009540": {
   "price": 260000,
   "date": "2026-12-08",
   "changePct": 3.2,
   "close": 260000,
   "closeDate": "2026-12-08"
  },
  "068270": {
   "price": 219500,
   "date": "2026-12-08",
   "changePct": 0.9,
   "close": 219500,
   "closeDate": "2026-12-08"
  },
  "000270": {
   "price": 100500,
   "date": "2026-12-08",
   "changePct": 0.5,
   "close": 100500,
   "closeDate": "2026-12-08"
  },
  "032640": {
   "price": 15920,
   "date": "2026-12-08",
   "changePct": 1.1,
   "close": 15920,
   "closeDate": "2026-12-08"
  },
  "029780": {
   "price": 43600,
   "date": "2026-12-08",
   "changePct": 1.5,
   "close": 43600,
   "closeDate": "2026-12-08"
  },
  "035900": {
   "price": 47500,
   "date": "2026-12-08",
   "changePct": -1.5,
   "close": 47500,
   "closeDate": "2026-12-08"
  },
  "036570": {
   "price": 186800,
   "date": "2026-12-08",
   "changePct": 0.3,
   "close": 186800,
   "closeDate": "2026-12-08"
  },
  "035720": {
   "price": 31250,
   "date": "2026-12-08",
   "changePct": 1.3,
   "close": 31250,
   "closeDate": "2026-12-08"
  },
  "001040": {
   "price": 144400,
   "date": "2026-12-08",
   "changePct": 3.2,
   "close": 144400,
   "closeDate": "2026-12-08"
  },
  "012750": {
   "price": 109400,
   "date": "2026-12-08",
   "changePct": -0.4,
   "close": 109400,
   "closeDate": "2026-12-08"
  },
  "000660": {
   "price": 1270000,
   "date": "2026-12-08",
   "changePct": 2.9,
   "close": 1270000,
   "closeDate": "2026-12-08"
  },
  "086790": {
   "price": 126600,
   "date": "2026-12-08",
   "changePct": 2.4,
   "close": 126600,
   "closeDate": "2026-12-08"
  },
  "001120": {
   "price": 36050,
   "date": "2026-12-08",
   "changePct": 2.6,
   "close": 36050,
   "closeDate": "2026-12-08"
  },
  "005830": {
   "price": 176500,
   "date": "2026-12-08",
   "changePct": 3,
   "close": 176500,
   "closeDate": "2026-12-08"
  },
  "066570": {
   "price": 152100,
   "date": "2026-12-08",
   "changePct": 1.3,
   "close": 152100,
   "closeDate": "2026-12-08"
  },
  "086280": {
   "price": 214000,
   "date": "2026-12-08",
   "changePct": 3.6,
   "close": 214000,
   "closeDate": "2026-12-08"
  },
  "018260": {
   "price": 275500,
   "date": "2026-12-08",
   "changePct": 5.2,
   "close": 275500,
   "closeDate": "2026-12-08"
  },
  "005850": {
   "price": 44550,
   "date": "2026-12-08",
   "changePct": 1.3,
   "close": 44550,
   "closeDate": "2026-12-08"
  },
  "005490": {
   "price": 289500,
   "date": "2026-12-08",
   "changePct": 8.4,
   "close": 289500,
   "closeDate": "2026-12-08"
  },
  "035420": {
   "price": 162900,
   "date": "2026-12-08",
   "changePct": 1,
   "close": 162900,
   "closeDate": "2026-12-08"
  },
  "010120": {
   "price": 153400,
   "date": "2026-12-08",
   "changePct": 0.3,
   "close": 153400,
   "closeDate": "2026-12-08"
  },
  "030200": {
   "price": 45350,
   "date": "2026-12-08",
   "changePct": 1,
   "close": 45350,
   "closeDate": "2026-12-08"
  },
  "012330": {
   "price": 345000,
   "date": "2026-12-08",
   "changePct": 0.6,
   "close": 345000,
   "closeDate": "2026-12-08"
  },
  "047050": {
   "price": 55800,
   "date": "2026-12-08",
   "changePct": 4.9,
   "close": 55800,
   "closeDate": "2026-12-08"
  },
  "042700": {
   "price": 171000,
   "date": "2026-12-08",
   "changePct": 2.1,
   "close": 171000,
   "closeDate": "2026-12-08"
  },
  "064400": {
   "price": 89900,
   "date": "2026-12-08",
   "changePct": 4.5,
   "close": 89900,
   "closeDate": "2026-12-08"
  },
  "095340": {
   "price": 119000,
   "date": "2026-12-08",
   "changePct": 0.8,
   "close": 119000,
   "closeDate": "2026-12-08"
  },
  "009450": {
   "price": 65500,
   "date": "2026-12-08",
   "changePct": -0.3,
   "close": 65500,
   "closeDate": "2026-12-08"
  },
  "096770": {
   "price": 99100,
   "date": "2026-12-08",
   "changePct": 2.3,
   "close": 99100,
   "closeDate": "2026-12-08"
  },
  "090430": {
   "price": 141200,
   "date": "2026-12-08",
   "changePct": -0.8,
   "close": 141200,
   "closeDate": "2026-12-08"
  },
  "MSFT": {
   "price": 458.57,
   "date": "2026-12-07",
   "changePct": 1.9,
   "close": 458.57,
   "closeDate": "2026-12-07"
  },
  "V": {
   "price": 433.56,
   "date": "2026-12-07",
   "changePct": 0.6,
   "close": 433.56,
   "closeDate": "2026-12-07"
  },
  "MA": {
   "price": 674.55,
   "date": "2026-12-07",
   "changePct": 1,
   "close": 674.55,
   "closeDate": "2026-12-07"
  },
  "GOOGL": {
   "price": 287.75,
   "date": "2026-12-07",
   "changePct": 0.8,
   "close": 287.75,
   "closeDate": "2026-12-07"
  },
  "META": {
   "price": 650.6,
   "date": "2026-12-07",
   "changePct": 4,
   "close": 650.6,
   "closeDate": "2026-12-07"
  },
  "AVGO": {
   "price": 310.22,
   "date": "2026-12-07",
   "changePct": -2.2,
   "close": 310.22,
   "closeDate": "2026-12-07"
  },
  "TSM": {
   "price": 340.8,
   "date": "2026-12-07",
   "changePct": -4.9,
   "close": 340.8,
   "closeDate": "2026-12-07"
  },
  "GM": {
   "price": 84.35,
   "date": "2026-12-07",
   "changePct": 0,
   "close": 84.35,
   "closeDate": "2026-12-07"
  },
  "VZ": {
   "price": 48.72,
   "date": "2026-12-07",
   "changePct": 0.6,
   "close": 48.72,
   "closeDate": "2026-12-07"
  },
  "C": {
   "price": 115.24,
   "date": "2026-12-07",
   "changePct": -1.2,
   "close": 115.24,
   "closeDate": "2026-12-07"
  },
  "DUK": {
   "price": 132.09,
   "date": "2026-12-07",
   "changePct": -0.1,
   "close": 132.09,
   "closeDate": "2026-12-07"
  },
  "KO": {
   "price": 96.34,
   "date": "2026-12-07",
   "changePct": 0.6,
   "close": 96.34,
   "closeDate": "2026-12-07"
  },
  "JNJ": {
   "price": 267.91,
   "date": "2026-12-07",
   "changePct": -0.1,
   "close": 267.91,
   "closeDate": "2026-12-07"
  },
  "LLY": {
   "price": 1428.54,
   "date": "2026-12-07",
   "changePct": 0.3,
   "close": 1428.54,
   "closeDate": "2026-12-07"
  },
  "CI": {
   "price": 269.63,
   "date": "2026-12-07",
   "changePct": -1.5,
   "close": 269.63,
   "closeDate": "2026-12-07"
  },
  "TSLA": {
   "price": 368.12,
   "date": "2026-12-07",
   "changePct": -10.4,
   "close": 368.12,
   "closeDate": "2026-12-07"
  },
  "AAPL": {
   "price": 349.46,
   "date": "2026-12-07",
   "changePct": 1,
   "close": 349.46,
   "closeDate": "2026-12-07"
  },
  "MU": {
   "price": 678.12,
   "date": "2026-12-07",
   "changePct": -6.7,
   "close": 678.12,
   "closeDate": "2026-12-07"
  },
  "MDT": {
   "price": 94.12,
   "date": "2026-12-07",
   "changePct": 0.1,
   "close": 94.12,
   "closeDate": "2026-12-07"
  },
  "IREN": {
   "price": 13.27,
   "date": "2026-12-07",
   "changePct": -8.4,
   "close": 13.27,
   "closeDate": "2026-12-07"
  },
  "DVN": {
   "price": 43.31,
   "date": "2026-12-07",
   "changePct": -0.6,
   "close": 43.31,
   "closeDate": "2026-12-07"
  },
  "GS": {
   "price": 801.5,
   "date": "2026-12-07",
   "changePct": -2.2,
   "close": 801.5,
   "closeDate": "2026-12-07"
  },
  "AMP": {
   "price": 492.94,
   "date": "2026-12-07",
   "changePct": -0.9,
   "close": 492.94,
   "closeDate": "2026-12-07"
  },
  "PNC": {
   "price": 210.85,
   "date": "2026-12-07",
   "changePct": -0.9,
   "close": 210.85,
   "closeDate": "2026-12-07"
  },
  "MTB": {
   "price": 204.05,
   "date": "2026-12-07",
   "changePct": -1.4,
   "close": 204.05,
   "closeDate": "2026-12-07"
  },
  "SO": {
   "price": 95.52,
   "date": "2026-12-07",
   "changePct": -0.3,
   "close": 95.52,
   "closeDate": "2026-12-07"
  },
  "WEC": {
   "price": 119.22,
   "date": "2026-12-07",
   "changePct": -0.1,
   "close": 119.22,
   "closeDate": "2026-12-07"
  },
  "TJX": {
   "price": 137.27,
   "date": "2026-12-07",
   "changePct": -1.1,
   "close": 137.27,
   "closeDate": "2026-12-07"
  },
  "ANET": {
   "price": 191.2,
   "date": "2026-12-07",
   "changePct": -2.5,
   "close": 191.2,
   "closeDate": "2026-12-07"
  },
  "GD": {
   "price": 372.52,
   "date": "2026-12-07",
   "changePct": -1.2,
   "close": 372.52,
   "closeDate": "2026-12-07"
  },
  "LMT": {
   "price": 618.24,
   "date": "2026-12-07",
   "changePct": -1.4,
   "close": 618.24,
   "closeDate": "2026-12-07"
  },
  "CB": {
   "price": 378.46,
   "date": "2026-12-07",
   "changePct": 0.3,
   "close": 378.46,
   "closeDate": "2026-12-07"
  },
  "GILD": {
   "price": 173.35,
   "date": "2026-12-07",
   "changePct": -0.9,
   "close": 173.35,
   "closeDate": "2026-12-07"
  },
  "BRK.B": {
   "price": 576.28,
   "date": "2026-12-07",
   "changePct": -1,
   "close": 576.28,
   "closeDate": "2026-12-07"
  },
  "TMO": {
   "price": 709.34,
   "date": "2026-12-07",
   "changePct": 0.5,
   "close": 709.34,
   "closeDate": "2026-12-07"
  },
  "ECL": {
   "price": 309.36,
   "date": "2026-12-07",
   "changePct": -1.3,
   "close": 309.36,
   "closeDate": "2026-12-07"
  },
  "RSG": {
   "price": 251.01,
   "date": "2026-12-07",
   "changePct": -0.1,
   "close": 251.01,
   "closeDate": "2026-12-07"
  },
  "CTAS": {
   "price": 220.14,
   "date": "2026-12-07",
   "changePct": -1,
   "close": 220.14,
   "closeDate": "2026-12-07"
  },
  "ORLY": {
   "price": 92.32,
   "date": "2026-12-07",
   "changePct": 1.4,
   "close": 92.32,
   "closeDate": "2026-12-07"
  },
  "ADP": {
   "price": 320.56,
   "date": "2026-12-07",
   "changePct": 0.2,
   "close": 320.56,
   "closeDate": "2026-12-07"
  },
  "FAST": {
   "price": 53.04,
   "date": "2026-12-07",
   "changePct": -2.4,
   "close": 53.04,
   "closeDate": "2026-12-07"
  },
  "VRT": {
   "price": 174.77,
   "date": "2026-12-07",
   "changePct": -8.8,
   "close": 174.77,
   "closeDate": "2026-12-07"
  },
  "CSCO": {
   "price": 110.64,
   "date": "2026-12-07",
   "changePct": 1.1,
   "close": 110.64,
   "closeDate": "2026-12-07"
  },
  "TEL": {
   "price": 211.74,
   "date": "2026-12-07",
   "changePct": -2.2,
   "close": 211.74,
   "closeDate": "2026-12-07"
  },
  "RMD": {
   "price": 238.91,
   "date": "2026-12-07",
   "changePct": -0.3,
   "close": 238.91,
   "closeDate": "2026-12-07"
  },
  "DG": {
   "price": 139.56,
   "date": "2026-12-07",
   "changePct": 1,
   "close": 139.56,
   "closeDate": "2026-12-07"
  },
  "ABNB": {
   "price": 184.18,
   "date": "2026-12-07",
   "changePct": 2.1,
   "close": 184.18,
   "closeDate": "2026-12-07"
  },
  "AMAT": {
   "price": 312.06,
   "date": "2026-12-07",
   "changePct": -3,
   "close": 312.06,
   "closeDate": "2026-12-07"
  },
  "PPL": {
   "price": 35.62,
   "date": "2026-12-07",
   "changePct": -0.6,
   "close": 35.62,
   "closeDate": "2026-12-07"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5328.41,
   "date": "2026-12-08",
   "changePct": 2,
   "close": 5328.41,
   "closeDate": "2026-12-08",
   "at": "2026-12-08T09:18:23Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7222.54,
   "date": "2026-12-07",
   "changePct": -1,
   "close": 7222.54,
   "closeDate": "2026-12-07",
   "at": "2026-12-08T09:18:23Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 217.78,
   "date": "2026-12-07",
   "changePct": -0.9,
   "close": 217.78,
   "closeDate": "2026-12-07",
   "at": "2026-12-08T09:18:23Z"
  }
 }
};
