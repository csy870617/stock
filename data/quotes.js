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
   "price": 60700,
   "date": "2026-12-15",
   "changePct": 0.3,
   "close": 60700,
   "closeDate": "2026-12-15"
  },
  "105560": {
   "price": 133200,
   "date": "2026-12-15",
   "changePct": -7.7,
   "close": 133200,
   "closeDate": "2026-12-15"
  },
  "139130": {
   "price": 14650,
   "date": "2026-12-15",
   "changePct": -5.2,
   "close": 14650,
   "closeDate": "2026-12-15"
  },
  "175330": {
   "price": 21750,
   "date": "2026-12-15",
   "changePct": -7.1,
   "close": 21750,
   "closeDate": "2026-12-15"
  },
  "192820": {
   "price": 355000,
   "date": "2026-12-15",
   "changePct": 1.7,
   "close": 355000,
   "closeDate": "2026-12-15"
  },
  "207940": {
   "price": 1420000,
   "date": "2026-12-15",
   "changePct": -6.6,
   "close": 1420000,
   "closeDate": "2026-12-15"
  },
  "241560": {
   "price": 47700,
   "date": "2026-12-15",
   "changePct": -0.7,
   "close": 47700,
   "closeDate": "2026-12-15"
  },
  "267250": {
   "price": 153100,
   "date": "2026-12-15",
   "changePct": -2.6,
   "close": 153100,
   "closeDate": "2026-12-15"
  },
  "267260": {
   "price": 505000,
   "date": "2026-12-15",
   "changePct": -1.2,
   "close": 505000,
   "closeDate": "2026-12-15"
  },
  "267270": {
   "price": 84500,
   "date": "2026-12-15",
   "changePct": -0.1,
   "close": 84500,
   "closeDate": "2026-12-15"
  },
  "271560": {
   "price": 116300,
   "date": "2026-12-15",
   "changePct": -1.6,
   "close": 116300,
   "closeDate": "2026-12-15"
  },
  "298040": {
   "price": 2073000,
   "date": "2026-12-15",
   "changePct": 0.9,
   "close": 2073000,
   "closeDate": "2026-12-15"
  },
  "316140": {
   "price": 28350,
   "date": "2026-12-15",
   "changePct": -6.9,
   "close": 28350,
   "closeDate": "2026-12-15"
  },
  "323410": {
   "price": 21000,
   "date": "2026-12-15",
   "changePct": -5.6,
   "close": 21000,
   "closeDate": "2026-12-15"
  },
  "361610": {
   "price": 10850,
   "date": "2026-12-15",
   "changePct": -2.3,
   "close": 10850,
   "closeDate": "2026-12-15"
  },
  "402340": {
   "price": 673000,
   "date": "2026-12-15",
   "changePct": -2,
   "close": 673000,
   "closeDate": "2026-12-15"
  },
  "005930": {
   "price": 171300,
   "date": "2026-12-15",
   "changePct": -2.4,
   "close": 171300,
   "closeDate": "2026-12-15"
  },
  "055550": {
   "price": 79800,
   "date": "2026-12-15",
   "changePct": -7.7,
   "close": 79800,
   "closeDate": "2026-12-15"
  },
  "000810": {
   "price": 507000,
   "date": "2026-12-15",
   "changePct": -4.3,
   "close": 507000,
   "closeDate": "2026-12-15"
  },
  "012450": {
   "price": 669000,
   "date": "2026-12-15",
   "changePct": -4.2,
   "close": 669000,
   "closeDate": "2026-12-15"
  },
  "009540": {
   "price": 257500,
   "date": "2026-12-15",
   "changePct": -1.5,
   "close": 257500,
   "closeDate": "2026-12-15"
  },
  "068270": {
   "price": 214500,
   "date": "2026-12-15",
   "changePct": -5.3,
   "close": 214500,
   "closeDate": "2026-12-15"
  },
  "000270": {
   "price": 98000,
   "date": "2026-12-15",
   "changePct": -1.4,
   "close": 98000,
   "closeDate": "2026-12-15"
  },
  "032640": {
   "price": 14810,
   "date": "2026-12-15",
   "changePct": -3.4,
   "close": 14810,
   "closeDate": "2026-12-15"
  },
  "029780": {
   "price": 41200,
   "date": "2026-12-15",
   "changePct": -2.6,
   "close": 41200,
   "closeDate": "2026-12-15"
  },
  "035900": {
   "price": 47800,
   "date": "2026-12-15",
   "changePct": -2.1,
   "close": 47800,
   "closeDate": "2026-12-15"
  },
  "036570": {
   "price": 188600,
   "date": "2026-12-15",
   "changePct": -1.9,
   "close": 188600,
   "closeDate": "2026-12-15"
  },
  "035720": {
   "price": 31050,
   "date": "2026-12-15",
   "changePct": -2.5,
   "close": 31050,
   "closeDate": "2026-12-15"
  },
  "001040": {
   "price": 126900,
   "date": "2026-12-15",
   "changePct": -6.3,
   "close": 126900,
   "closeDate": "2026-12-15"
  },
  "012750": {
   "price": 103900,
   "date": "2026-12-15",
   "changePct": 1.2,
   "close": 103900,
   "closeDate": "2026-12-15"
  },
  "000660": {
   "price": 1150000,
   "date": "2026-12-15",
   "changePct": -3.4,
   "close": 1150000,
   "closeDate": "2026-12-15"
  },
  "086790": {
   "price": 105150,
   "date": "2026-12-15",
   "changePct": -8.2,
   "close": 105150,
   "closeDate": "2026-12-15"
  },
  "001120": {
   "price": 33700,
   "date": "2026-12-15",
   "changePct": -4.4,
   "close": 33700,
   "closeDate": "2026-12-15"
  },
  "005830": {
   "price": 151600,
   "date": "2026-12-15",
   "changePct": -4.6,
   "close": 151600,
   "closeDate": "2026-12-15"
  },
  "066570": {
   "price": 150900,
   "date": "2026-12-15",
   "changePct": -0.5,
   "close": 150900,
   "closeDate": "2026-12-15"
  },
  "086280": {
   "price": 214500,
   "date": "2026-12-15",
   "changePct": 0,
   "close": 214500,
   "closeDate": "2026-12-15"
  },
  "018260": {
   "price": 285500,
   "date": "2026-12-15",
   "changePct": 2.7,
   "close": 285500,
   "closeDate": "2026-12-15"
  },
  "005850": {
   "price": 48500,
   "date": "2026-12-15",
   "changePct": -7.6,
   "close": 48500,
   "closeDate": "2026-12-15"
  },
  "005490": {
   "price": 272000,
   "date": "2026-12-15",
   "changePct": -2,
   "close": 272000,
   "closeDate": "2026-12-15"
  },
  "035420": {
   "price": 154900,
   "date": "2026-12-15",
   "changePct": -2.9,
   "close": 154900,
   "closeDate": "2026-12-15"
  },
  "010120": {
   "price": 145100,
   "date": "2026-12-15",
   "changePct": 0.8,
   "close": 145100,
   "closeDate": "2026-12-15"
  },
  "030200": {
   "price": 46750,
   "date": "2026-12-15",
   "changePct": 1.9,
   "close": 46750,
   "closeDate": "2026-12-15"
  },
  "012330": {
   "price": 387500,
   "date": "2026-12-15",
   "changePct": -0.5,
   "close": 387500,
   "closeDate": "2026-12-15"
  },
  "047050": {
   "price": 53300,
   "date": "2026-12-15",
   "changePct": -3.1,
   "close": 53300,
   "closeDate": "2026-12-15"
  },
  "042700": {
   "price": 162100,
   "date": "2026-12-15",
   "changePct": -1.7,
   "close": 162100,
   "closeDate": "2026-12-15"
  },
  "064400": {
   "price": 93700,
   "date": "2026-12-15",
   "changePct": 1.2,
   "close": 93700,
   "closeDate": "2026-12-15"
  },
  "095340": {
   "price": 112000,
   "date": "2026-12-15",
   "changePct": 0.4,
   "close": 112000,
   "closeDate": "2026-12-15"
  },
  "009450": {
   "price": 63100,
   "date": "2026-12-15",
   "changePct": -1.3,
   "close": 63100,
   "closeDate": "2026-12-15"
  },
  "096770": {
   "price": 92100,
   "date": "2026-12-15",
   "changePct": -2.2,
   "close": 92100,
   "closeDate": "2026-12-15"
  },
  "090430": {
   "price": 141200,
   "date": "2026-12-15",
   "changePct": -2.6,
   "close": 141200,
   "closeDate": "2026-12-15"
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
   "price": 4993.61,
   "date": "2026-12-15",
   "changePct": -2.7,
   "close": 4993.61,
   "closeDate": "2026-12-15",
   "at": "2026-12-15T06:49:41Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 6984.58,
   "date": "2026-12-14",
   "changePct": -1.2,
   "close": 6984.58,
   "closeDate": "2026-12-14",
   "at": "2026-12-15T06:49:41Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 210.23,
   "date": "2026-12-14",
   "changePct": -0.8,
   "close": 210.23,
   "closeDate": "2026-12-14",
   "at": "2026-12-15T06:49:41Z"
  }
 }
};
