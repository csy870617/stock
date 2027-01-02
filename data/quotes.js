// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2027-01-02",
 "quotes": {
  "103590": {
   "price": 64700,
   "date": "2026-12-30",
   "changePct": -0.3,
   "close": 64700,
   "closeDate": "2026-12-30"
  },
  "105560": {
   "price": 142400,
   "date": "2026-12-30",
   "changePct": -1.7,
   "close": 142400,
   "closeDate": "2026-12-30"
  },
  "139130": {
   "price": 16150,
   "date": "2026-12-30",
   "changePct": 0.3,
   "close": 16150,
   "closeDate": "2026-12-30"
  },
  "175330": {
   "price": 23400,
   "date": "2026-12-30",
   "changePct": -0.6,
   "close": 23400,
   "closeDate": "2026-12-30"
  },
  "192820": {
   "price": 330000,
   "date": "2026-12-30",
   "changePct": -0.2,
   "close": 330000,
   "closeDate": "2026-12-30"
  },
  "207940": {
   "price": 1591000,
   "date": "2026-12-30",
   "changePct": 8.5,
   "close": 1591000,
   "closeDate": "2026-12-30"
  },
  "232140": {
   "price": 16370,
   "date": "2026-12-30",
   "changePct": 1.4,
   "close": 16370,
   "closeDate": "2026-12-30"
  },
  "241560": {
   "price": 48950,
   "date": "2026-12-30",
   "changePct": 0.1,
   "close": 48950,
   "closeDate": "2026-12-30"
  },
  "267250": {
   "price": 156700,
   "date": "2026-12-30",
   "changePct": -0.3,
   "close": 156700,
   "closeDate": "2026-12-30"
  },
  "267260": {
   "price": 575000,
   "date": "2026-12-30",
   "changePct": -0.5,
   "close": 575000,
   "closeDate": "2026-12-30"
  },
  "267270": {
   "price": 89400,
   "date": "2026-12-30",
   "changePct": 0.1,
   "close": 89400,
   "closeDate": "2026-12-30"
  },
  "271560": {
   "price": 118900,
   "date": "2026-12-30",
   "changePct": 0.3,
   "close": 118900,
   "closeDate": "2026-12-30"
  },
  "298040": {
   "price": 2231000,
   "date": "2026-12-30",
   "changePct": -3.1,
   "close": 2231000,
   "closeDate": "2026-12-30"
  },
  "316140": {
   "price": 30000,
   "date": "2026-12-30",
   "changePct": -1.8,
   "close": 30000,
   "closeDate": "2026-12-30"
  },
  "323410": {
   "price": 22050,
   "date": "2026-12-30",
   "changePct": 0.7,
   "close": 22050,
   "closeDate": "2026-12-30"
  },
  "356860": {
   "price": 45350,
   "date": "2026-12-30",
   "changePct": 0.1,
   "close": 45350,
   "closeDate": "2026-12-30"
  },
  "361610": {
   "price": 11670,
   "date": "2026-12-30",
   "changePct": 2.6,
   "close": 11670,
   "closeDate": "2026-12-30"
  },
  "402340": {
   "price": 684000,
   "date": "2026-12-30",
   "changePct": -3.3,
   "close": 684000,
   "closeDate": "2026-12-30"
  },
  "005930": {
   "price": 176100,
   "date": "2026-12-30",
   "changePct": -2.8,
   "close": 176100,
   "closeDate": "2026-12-30"
  },
  "055550": {
   "price": 86500,
   "date": "2026-12-30",
   "changePct": -1.4,
   "close": 86500,
   "closeDate": "2026-12-30"
  },
  "000810": {
   "price": 604000,
   "date": "2026-12-30",
   "changePct": 0.3,
   "close": 604000,
   "closeDate": "2026-12-30"
  },
  "012450": {
   "price": 752000,
   "date": "2026-12-30",
   "changePct": -3.2,
   "close": 752000,
   "closeDate": "2026-12-30"
  },
  "009540": {
   "price": 273500,
   "date": "2026-12-30",
   "changePct": 0.2,
   "close": 273500,
   "closeDate": "2026-12-30"
  },
  "068270": {
   "price": 232500,
   "date": "2026-12-30",
   "changePct": 3.6,
   "close": 232500,
   "closeDate": "2026-12-30"
  },
  "000270": {
   "price": 108700,
   "date": "2026-12-30",
   "changePct": -0.4,
   "close": 108700,
   "closeDate": "2026-12-30"
  },
  "032640": {
   "price": 14960,
   "date": "2026-12-30",
   "changePct": -1.3,
   "close": 14960,
   "closeDate": "2026-12-30"
  },
  "029780": {
   "price": 44400,
   "date": "2026-12-30",
   "changePct": -0.9,
   "close": 44400,
   "closeDate": "2026-12-30"
  },
  "035900": {
   "price": 53300,
   "date": "2026-12-30",
   "changePct": 9.7,
   "close": 53300,
   "closeDate": "2026-12-30"
  },
  "036570": {
   "price": 190400,
   "date": "2026-12-30",
   "changePct": 1.9,
   "close": 190400,
   "closeDate": "2026-12-30"
  },
  "035720": {
   "price": 31600,
   "date": "2026-12-30",
   "changePct": 0.8,
   "close": 31600,
   "closeDate": "2026-12-30"
  },
  "001040": {
   "price": 124500,
   "date": "2026-12-30",
   "changePct": 0,
   "close": 124500,
   "closeDate": "2026-12-30"
  },
  "012750": {
   "price": 100600,
   "date": "2026-12-30",
   "changePct": 1,
   "close": 100600,
   "closeDate": "2026-12-30"
  },
  "000660": {
   "price": 1124000,
   "date": "2026-12-30",
   "changePct": -2.9,
   "close": 1124000,
   "closeDate": "2026-12-30"
  },
  "086790": {
   "price": 113800,
   "date": "2026-12-30",
   "changePct": -1.1,
   "close": 113800,
   "closeDate": "2026-12-30"
  },
  "001120": {
   "price": 35150,
   "date": "2026-12-30",
   "changePct": 1.9,
   "close": 35150,
   "closeDate": "2026-12-30"
  },
  "005830": {
   "price": 177500,
   "date": "2026-12-30",
   "changePct": -0.4,
   "close": 177500,
   "closeDate": "2026-12-30"
  },
  "066570": {
   "price": 168200,
   "date": "2026-12-30",
   "changePct": -1.2,
   "close": 168200,
   "closeDate": "2026-12-30"
  },
  "086280": {
   "price": 228500,
   "date": "2026-12-30",
   "changePct": 0.9,
   "close": 228500,
   "closeDate": "2026-12-30"
  },
  "005850": {
   "price": 51800,
   "date": "2026-12-30",
   "changePct": -0.8,
   "close": 51800,
   "closeDate": "2026-12-30"
  },
  "005490": {
   "price": 292500,
   "date": "2026-12-30",
   "changePct": 3.5,
   "close": 292500,
   "closeDate": "2026-12-30"
  },
  "035420": {
   "price": 155100,
   "date": "2026-12-30",
   "changePct": -1.6,
   "close": 155100,
   "closeDate": "2026-12-30"
  },
  "010120": {
   "price": 156600,
   "date": "2026-12-30",
   "changePct": -3.1,
   "close": 156600,
   "closeDate": "2026-12-30"
  },
  "030200": {
   "price": 47000,
   "date": "2026-12-30",
   "changePct": -1.4,
   "close": 47000,
   "closeDate": "2026-12-30"
  },
  "012330": {
   "price": 462500,
   "date": "2026-12-30",
   "changePct": -0.1,
   "close": 462500,
   "closeDate": "2026-12-30"
  },
  "047050": {
   "price": 58000,
   "date": "2026-12-30",
   "changePct": 5.6,
   "close": 58000,
   "closeDate": "2026-12-30"
  },
  "042700": {
   "price": 162000,
   "date": "2026-12-30",
   "changePct": -1.2,
   "close": 162000,
   "closeDate": "2026-12-30"
  },
  "064400": {
   "price": 106600,
   "date": "2026-12-30",
   "changePct": 3.7,
   "close": 106600,
   "closeDate": "2026-12-30"
  },
  "095340": {
   "price": 108600,
   "date": "2026-12-30",
   "changePct": -0.5,
   "close": 108600,
   "closeDate": "2026-12-30"
  },
  "009450": {
   "price": 65600,
   "date": "2026-12-30",
   "changePct": 0,
   "close": 65600,
   "closeDate": "2026-12-30"
  },
  "096770": {
   "price": 99700,
   "date": "2026-12-30",
   "changePct": 2.8,
   "close": 99700,
   "closeDate": "2026-12-30"
  },
  "016360": {
   "price": 79200,
   "date": "2026-12-30",
   "changePct": -1.4,
   "close": 79200,
   "closeDate": "2026-12-30"
  },
  "000990": {
   "price": 75000,
   "date": "2026-12-30",
   "changePct": -0.7,
   "close": 75000,
   "closeDate": "2026-12-30"
  },
  "000640": {
   "price": 116000,
   "date": "2026-12-30",
   "changePct": 2.7,
   "close": 116000,
   "closeDate": "2026-12-30"
  },
  "MSFT": {
   "price": 457.31,
   "date": "2026-12-31",
   "changePct": -1.1,
   "close": 457.31,
   "closeDate": "2026-12-31"
  },
  "V": {
   "price": 434.24,
   "date": "2026-12-31",
   "changePct": -2,
   "close": 434.24,
   "closeDate": "2026-12-31"
  },
  "MA": {
   "price": 663.6,
   "date": "2026-12-31",
   "changePct": -1.9,
   "close": 663.6,
   "closeDate": "2026-12-31"
  },
  "GOOGL": {
   "price": 281.25,
   "date": "2026-12-31",
   "changePct": -0.3,
   "close": 281.25,
   "closeDate": "2026-12-31"
  },
  "META": {
   "price": 703.13,
   "date": "2026-12-31",
   "changePct": -0.3,
   "close": 703.13,
   "closeDate": "2026-12-31"
  },
  "AVGO": {
   "price": 386.85,
   "date": "2026-12-31",
   "changePct": -1.7,
   "close": 386.85,
   "closeDate": "2026-12-31"
  },
  "TSM": {
   "price": 339.09,
   "date": "2026-12-31",
   "changePct": -0.7,
   "close": 339.09,
   "closeDate": "2026-12-31"
  },
  "GM": {
   "price": 90.31,
   "date": "2026-12-31",
   "changePct": -0.4,
   "close": 90.31,
   "closeDate": "2026-12-31"
  },
  "VZ": {
   "price": 51.16,
   "date": "2026-12-31",
   "changePct": -0.1,
   "close": 51.16,
   "closeDate": "2026-12-31"
  },
  "C": {
   "price": 109.7,
   "date": "2026-12-31",
   "changePct": -0.9,
   "close": 109.7,
   "closeDate": "2026-12-31"
  },
  "DUK": {
   "price": 127.08,
   "date": "2026-12-31",
   "changePct": -0.7,
   "close": 127.08,
   "closeDate": "2026-12-31"
  },
  "KO": {
   "price": 93.24,
   "date": "2026-12-31",
   "changePct": -0.9,
   "close": 93.24,
   "closeDate": "2026-12-31"
  },
  "JNJ": {
   "price": 257.09,
   "date": "2026-12-31",
   "changePct": -0.3,
   "close": 257.09,
   "closeDate": "2026-12-31"
  },
  "LLY": {
   "price": 1326.73,
   "date": "2026-12-31",
   "changePct": -0.9,
   "close": 1326.73,
   "closeDate": "2026-12-31"
  },
  "CI": {
   "price": 264.13,
   "date": "2026-12-31",
   "changePct": 0,
   "close": 264.13,
   "closeDate": "2026-12-31"
  },
  "TSLA": {
   "price": 389.99,
   "date": "2026-12-31",
   "changePct": 0.6,
   "close": 389.99,
   "closeDate": "2026-12-31"
  },
  "AAPL": {
   "price": 337.33,
   "date": "2026-12-31",
   "changePct": -0.8,
   "close": 337.33,
   "closeDate": "2026-12-31"
  },
  "MDT": {
   "price": 92.6,
   "date": "2026-12-31",
   "changePct": -0.4,
   "close": 92.6,
   "closeDate": "2026-12-31"
  },
  "IREN": {
   "price": 12.63,
   "date": "2026-12-31",
   "changePct": -3.1,
   "close": 12.63,
   "closeDate": "2026-12-31"
  },
  "DVN": {
   "price": 44.02,
   "date": "2026-12-31",
   "changePct": 0,
   "close": 44.02,
   "closeDate": "2026-12-31"
  },
  "GS": {
   "price": 797.02,
   "date": "2026-12-31",
   "changePct": -0.8,
   "close": 797.02,
   "closeDate": "2026-12-31"
  },
  "AMP": {
   "price": 470.55,
   "date": "2026-12-31",
   "changePct": -0.7,
   "close": 470.55,
   "closeDate": "2026-12-31"
  },
  "PNC": {
   "price": 199.65,
   "date": "2026-12-31",
   "changePct": -0.4,
   "close": 199.65,
   "closeDate": "2026-12-31"
  },
  "MTB": {
   "price": 188.63,
   "date": "2026-12-31",
   "changePct": -0.2,
   "close": 188.63,
   "closeDate": "2026-12-31"
  },
  "SO": {
   "price": 92.63,
   "date": "2026-12-31",
   "changePct": -0.7,
   "close": 92.63,
   "closeDate": "2026-12-31"
  },
  "WEC": {
   "price": 116,
   "date": "2026-12-31",
   "changePct": -0.5,
   "close": 116,
   "closeDate": "2026-12-31"
  },
  "TJX": {
   "price": 138.42,
   "date": "2026-12-31",
   "changePct": -1.1,
   "close": 138.42,
   "closeDate": "2026-12-31"
  },
  "ANET": {
   "price": 228.02,
   "date": "2026-12-31",
   "changePct": -2.2,
   "close": 228.02,
   "closeDate": "2026-12-31"
  },
  "GD": {
   "price": 380.81,
   "date": "2026-12-31",
   "changePct": -0.5,
   "close": 380.81,
   "closeDate": "2026-12-31"
  },
  "LMT": {
   "price": 628.87,
   "date": "2026-12-31",
   "changePct": -0.9,
   "close": 628.87,
   "closeDate": "2026-12-31"
  },
  "CB": {
   "price": 363.74,
   "date": "2026-12-31",
   "changePct": -0.1,
   "close": 363.74,
   "closeDate": "2026-12-31"
  },
  "BRK.B": {
   "price": 587.01,
   "date": "2026-12-31",
   "changePct": -0.7,
   "close": 587.01,
   "closeDate": "2026-12-31"
  },
  "RSG": {
   "price": 250.05,
   "date": "2026-12-31",
   "changePct": -0.4,
   "close": 250.05,
   "closeDate": "2026-12-31"
  },
  "CTAS": {
   "price": 225.65,
   "date": "2026-12-31",
   "changePct": -1.4,
   "close": 225.65,
   "closeDate": "2026-12-31"
  },
  "ADP": {
   "price": 317.76,
   "date": "2026-12-31",
   "changePct": -1.2,
   "close": 317.76,
   "closeDate": "2026-12-31"
  },
  "FAST": {
   "price": 50.83,
   "date": "2026-12-31",
   "changePct": -2,
   "close": 50.83,
   "closeDate": "2026-12-31"
  },
  "VRT": {
   "price": 176.13,
   "date": "2026-12-31",
   "changePct": -2.5,
   "close": 176.13,
   "closeDate": "2026-12-31"
  },
  "CSCO": {
   "price": 134.31,
   "date": "2026-12-31",
   "changePct": -2.2,
   "close": 134.31,
   "closeDate": "2026-12-31"
  },
  "TEL": {
   "price": 211.1,
   "date": "2026-12-31",
   "changePct": -2.6,
   "close": 211.1,
   "closeDate": "2026-12-31"
  },
  "RMD": {
   "price": 237.44,
   "date": "2026-12-31",
   "changePct": -0.1,
   "close": 237.44,
   "closeDate": "2026-12-31"
  },
  "DG": {
   "price": 140.8,
   "date": "2026-12-31",
   "changePct": -0.8,
   "close": 140.8,
   "closeDate": "2026-12-31"
  },
  "ABNB": {
   "price": 178.1,
   "date": "2026-12-31",
   "changePct": -2,
   "close": 178.1,
   "closeDate": "2026-12-31"
  },
  "AMAT": {
   "price": 286.24,
   "date": "2026-12-31",
   "changePct": -1.7,
   "close": 286.24,
   "closeDate": "2026-12-31"
  },
  "WM": {
   "price": 240.21,
   "date": "2026-12-31",
   "changePct": -0.2,
   "close": 240.21,
   "closeDate": "2026-12-31"
  },
  "LYV": {
   "price": 186.73,
   "date": "2026-12-31",
   "changePct": -3.3,
   "close": 186.73,
   "closeDate": "2026-12-31"
  },
  "MEDP": {
   "price": 646.32,
   "date": "2026-12-31",
   "changePct": 0,
   "close": 646.32,
   "closeDate": "2026-12-31"
  },
  "T": {
   "price": 24.27,
   "date": "2026-12-31",
   "changePct": 0.2,
   "close": 24.27,
   "closeDate": "2026-12-31"
  },
  "SSNC": {
   "price": 80.92,
   "date": "2026-12-31",
   "changePct": -0.6,
   "close": 80.92,
   "closeDate": "2026-12-31"
  },
  "AMD": {
   "price": 466.37,
   "date": "2026-12-31",
   "changePct": -1.4,
   "close": 466.37,
   "closeDate": "2026-12-31"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5177.8,
   "date": "2026-12-30",
   "changePct": -1.2,
   "close": 5177.8,
   "closeDate": "2026-12-30",
   "at": "2027-01-02T01:21:31Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7265.61,
   "date": "2026-12-31",
   "changePct": -0.9,
   "close": 7265.61,
   "closeDate": "2026-12-31",
   "at": "2027-01-02T01:21:31Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 213.32,
   "date": "2026-12-31",
   "changePct": -1,
   "close": 213.32,
   "closeDate": "2026-12-31",
   "at": "2027-01-02T01:21:31Z"
  }
 }
};
