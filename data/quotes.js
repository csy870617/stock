// 시세 스냅샷 — scripts/update-quotes.js 가 자동 생성 (LLM 토큰 0, 순수 스크립트)
// 분석(recommendations.js) 과 분리되어 시세만 매일 저비용으로 갱신된다.
// 페이지 가격 우선순위: 실시간 API(config.js) > 이 스냅샷 > recommendations.js 종가(폴백)
// 각 항목: ticker → { price, date, changePct, close, closeDate }
//   price·date 는 조회 시각의 현재가(장중이면 장중가), close·closeDate 는 마지막으로 끝난 정규장 종가(스냅샷 기록용)
// indices: 성과 기준 지수(kospi ^KS11·sp500 ^GSPC·rsp RSP) — 같은 형식, snapshot.js 가 종목 종가와 짝지어 기록
window.STOCK_QUOTES = {
 "generatedAt": "2026-12-26",
 "quotes": {
  "103590": {
   "price": 62400,
   "date": "2026-12-24",
   "changePct": 0,
   "close": 62400,
   "closeDate": "2026-12-24"
  },
  "105560": {
   "price": 143500,
   "date": "2026-12-24",
   "changePct": 0.6,
   "close": 143500,
   "closeDate": "2026-12-24"
  },
  "139130": {
   "price": 16320,
   "date": "2026-12-24",
   "changePct": 1.4,
   "close": 16320,
   "closeDate": "2026-12-24"
  },
  "175330": {
   "price": 24200,
   "date": "2026-12-24",
   "changePct": 1,
   "close": 24200,
   "closeDate": "2026-12-24"
  },
  "192820": {
   "price": 344000,
   "date": "2026-12-24",
   "changePct": -2.1,
   "close": 344000,
   "closeDate": "2026-12-24"
  },
  "207940": {
   "price": 1426000,
   "date": "2026-12-24",
   "changePct": -1,
   "close": 1426000,
   "closeDate": "2026-12-24"
  },
  "232140": {
   "price": 16540,
   "date": "2026-12-24",
   "changePct": 2,
   "close": 16540,
   "closeDate": "2026-12-24"
  },
  "241560": {
   "price": 48600,
   "date": "2026-12-24",
   "changePct": 0.4,
   "close": 48600,
   "closeDate": "2026-12-24"
  },
  "267250": {
   "price": 155500,
   "date": "2026-12-24",
   "changePct": 1.7,
   "close": 155500,
   "closeDate": "2026-12-24"
  },
  "267260": {
   "price": 552000,
   "date": "2026-12-24",
   "changePct": 0.4,
   "close": 552000,
   "closeDate": "2026-12-24"
  },
  "267270": {
   "price": 88700,
   "date": "2026-12-24",
   "changePct": -0.6,
   "close": 88700,
   "closeDate": "2026-12-24"
  },
  "271560": {
   "price": 116300,
   "date": "2026-12-24",
   "changePct": -1,
   "close": 116300,
   "closeDate": "2026-12-24"
  },
  "298040": {
   "price": 2196000,
   "date": "2026-12-24",
   "changePct": -0.6,
   "close": 2196000,
   "closeDate": "2026-12-24"
  },
  "316140": {
   "price": 30200,
   "date": "2026-12-24",
   "changePct": 0.5,
   "close": 30200,
   "closeDate": "2026-12-24"
  },
  "323410": {
   "price": 21800,
   "date": "2026-12-24",
   "changePct": -0.2,
   "close": 21800,
   "closeDate": "2026-12-24"
  },
  "356860": {
   "price": 44800,
   "date": "2026-12-24",
   "changePct": 1.8,
   "close": 44800,
   "closeDate": "2026-12-24"
  },
  "361610": {
   "price": 10790,
   "date": "2026-12-24",
   "changePct": -1.4,
   "close": 10790,
   "closeDate": "2026-12-24"
  },
  "402340": {
   "price": 714000,
   "date": "2026-12-24",
   "changePct": 2.9,
   "close": 714000,
   "closeDate": "2026-12-24"
  },
  "005930": {
   "price": 183700,
   "date": "2026-12-24",
   "changePct": 1.6,
   "close": 183700,
   "closeDate": "2026-12-24"
  },
  "055550": {
   "price": 86000,
   "date": "2026-12-24",
   "changePct": 0.4,
   "close": 86000,
   "closeDate": "2026-12-24"
  },
  "000810": {
   "price": 598000,
   "date": "2026-12-24",
   "changePct": -0.2,
   "close": 598000,
   "closeDate": "2026-12-24"
  },
  "012450": {
   "price": 737000,
   "date": "2026-12-24",
   "changePct": -0.7,
   "close": 737000,
   "closeDate": "2026-12-24"
  },
  "009540": {
   "price": 271500,
   "date": "2026-12-24",
   "changePct": -0.7,
   "close": 271500,
   "closeDate": "2026-12-24"
  },
  "068270": {
   "price": 212000,
   "date": "2026-12-24",
   "changePct": -1.9,
   "close": 212000,
   "closeDate": "2026-12-24"
  },
  "000270": {
   "price": 111500,
   "date": "2026-12-24",
   "changePct": 1.5,
   "close": 111500,
   "closeDate": "2026-12-24"
  },
  "032640": {
   "price": 15060,
   "date": "2026-12-24",
   "changePct": 0.5,
   "close": 15060,
   "closeDate": "2026-12-24"
  },
  "029780": {
   "price": 44450,
   "date": "2026-12-24",
   "changePct": -0.9,
   "close": 44450,
   "closeDate": "2026-12-24"
  },
  "035900": {
   "price": 46950,
   "date": "2026-12-24",
   "changePct": -0.3,
   "close": 46950,
   "closeDate": "2026-12-24"
  },
  "036570": {
   "price": 183300,
   "date": "2026-12-24",
   "changePct": -0.8,
   "close": 183300,
   "closeDate": "2026-12-24"
  },
  "035720": {
   "price": 30900,
   "date": "2026-12-24",
   "changePct": 0.7,
   "close": 30900,
   "closeDate": "2026-12-24"
  },
  "001040": {
   "price": 124400,
   "date": "2026-12-24",
   "changePct": -0.1,
   "close": 124400,
   "closeDate": "2026-12-24"
  },
  "012750": {
   "price": 99500,
   "date": "2026-12-24",
   "changePct": 0.2,
   "close": 99500,
   "closeDate": "2026-12-24"
  },
  "000660": {
   "price": 1178000,
   "date": "2026-12-24",
   "changePct": 0.1,
   "close": 1178000,
   "closeDate": "2026-12-24"
  },
  "086790": {
   "price": 113600,
   "date": "2026-12-24",
   "changePct": 0.7,
   "close": 113600,
   "closeDate": "2026-12-24"
  },
  "001120": {
   "price": 34000,
   "date": "2026-12-24",
   "changePct": 0,
   "close": 34000,
   "closeDate": "2026-12-24"
  },
  "005830": {
   "price": 175000,
   "date": "2026-12-24",
   "changePct": -0.8,
   "close": 175000,
   "closeDate": "2026-12-24"
  },
  "066570": {
   "price": 177800,
   "date": "2026-12-24",
   "changePct": 5.5,
   "close": 177800,
   "closeDate": "2026-12-24"
  },
  "086280": {
   "price": 235000,
   "date": "2026-12-24",
   "changePct": 1.5,
   "close": 235000,
   "closeDate": "2026-12-24"
  },
  "018260": {
   "price": 306000,
   "date": "2026-12-24",
   "changePct": 5.5,
   "close": 306000,
   "closeDate": "2026-12-24"
  },
  "005850": {
   "price": 52700,
   "date": "2026-12-24",
   "changePct": 0.8,
   "close": 52700,
   "closeDate": "2026-12-24"
  },
  "005490": {
   "price": 278000,
   "date": "2026-12-24",
   "changePct": -0.4,
   "close": 278000,
   "closeDate": "2026-12-24"
  },
  "035420": {
   "price": 158500,
   "date": "2026-12-24",
   "changePct": 1.1,
   "close": 158500,
   "closeDate": "2026-12-24"
  },
  "010120": {
   "price": 156100,
   "date": "2026-12-24",
   "changePct": 0.3,
   "close": 156100,
   "closeDate": "2026-12-24"
  },
  "030200": {
   "price": 47650,
   "date": "2026-12-24",
   "changePct": 0.7,
   "close": 47650,
   "closeDate": "2026-12-24"
  },
  "012330": {
   "price": 460500,
   "date": "2026-12-24",
   "changePct": 3.6,
   "close": 460500,
   "closeDate": "2026-12-24"
  },
  "047050": {
   "price": 53300,
   "date": "2026-12-24",
   "changePct": -2.6,
   "close": 53300,
   "closeDate": "2026-12-24"
  },
  "042700": {
   "price": 165100,
   "date": "2026-12-24",
   "changePct": -1.8,
   "close": 165100,
   "closeDate": "2026-12-24"
  },
  "064400": {
   "price": 104800,
   "date": "2026-12-24",
   "changePct": 7,
   "close": 104800,
   "closeDate": "2026-12-24"
  },
  "095340": {
   "price": 109800,
   "date": "2026-12-24",
   "changePct": -0.7,
   "close": 109800,
   "closeDate": "2026-12-24"
  },
  "009450": {
   "price": 66100,
   "date": "2026-12-24",
   "changePct": -0.2,
   "close": 66100,
   "closeDate": "2026-12-24"
  },
  "096770": {
   "price": 92300,
   "date": "2026-12-24",
   "changePct": -1.5,
   "close": 92300,
   "closeDate": "2026-12-24"
  },
  "016360": {
   "price": 81700,
   "date": "2026-12-24",
   "changePct": 1.4,
   "close": 81700,
   "closeDate": "2026-12-24"
  },
  "MSFT": {
   "price": 466.63,
   "date": "2026-12-24",
   "changePct": 1.4,
   "close": 466.63,
   "closeDate": "2026-12-24"
  },
  "V": {
   "price": 447.41,
   "date": "2026-12-24",
   "changePct": 1.5,
   "close": 447.41,
   "closeDate": "2026-12-24"
  },
  "MA": {
   "price": 685.49,
   "date": "2026-12-24",
   "changePct": 1.8,
   "close": 685.49,
   "closeDate": "2026-12-24"
  },
  "GOOGL": {
   "price": 292.91,
   "date": "2026-12-24",
   "changePct": 1.2,
   "close": 292.91,
   "closeDate": "2026-12-24"
  },
  "META": {
   "price": 736.89,
   "date": "2026-12-24",
   "changePct": 0.9,
   "close": 736.89,
   "closeDate": "2026-12-24"
  },
  "AVGO": {
   "price": 398.38,
   "date": "2026-12-24",
   "changePct": -0.3,
   "close": 398.38,
   "closeDate": "2026-12-24"
  },
  "TSM": {
   "price": 348.11,
   "date": "2026-12-24",
   "changePct": -0.5,
   "close": 348.11,
   "closeDate": "2026-12-24"
  },
  "GM": {
   "price": 91.67,
   "date": "2026-12-24",
   "changePct": 1.2,
   "close": 91.67,
   "closeDate": "2026-12-24"
  },
  "VZ": {
   "price": 51.29,
   "date": "2026-12-24",
   "changePct": 0.8,
   "close": 51.29,
   "closeDate": "2026-12-24"
  },
  "C": {
   "price": 112.22,
   "date": "2026-12-24",
   "changePct": 0.7,
   "close": 112.22,
   "closeDate": "2026-12-24"
  },
  "DUK": {
   "price": 129.14,
   "date": "2026-12-24",
   "changePct": 1.2,
   "close": 129.14,
   "closeDate": "2026-12-24"
  },
  "KO": {
   "price": 94.07,
   "date": "2026-12-24",
   "changePct": 0.5,
   "close": 94.07,
   "closeDate": "2026-12-24"
  },
  "JNJ": {
   "price": 257.76,
   "date": "2026-12-24",
   "changePct": 0.6,
   "close": 257.76,
   "closeDate": "2026-12-24"
  },
  "LLY": {
   "price": 1349.81,
   "date": "2026-12-24",
   "changePct": 1.5,
   "close": 1349.81,
   "closeDate": "2026-12-24"
  },
  "CI": {
   "price": 264.71,
   "date": "2026-12-24",
   "changePct": 0.7,
   "close": 264.71,
   "closeDate": "2026-12-24"
  },
  "TSLA": {
   "price": 393.52,
   "date": "2026-12-24",
   "changePct": -0.1,
   "close": 393.52,
   "closeDate": "2026-12-24"
  },
  "AAPL": {
   "price": 345.67,
   "date": "2026-12-24",
   "changePct": 0.9,
   "close": 345.67,
   "closeDate": "2026-12-24"
  },
  "MU": {
   "price": 760.19,
   "date": "2026-12-24",
   "changePct": -1.4,
   "close": 760.19,
   "closeDate": "2026-12-24"
  },
  "MDT": {
   "price": 94.26,
   "date": "2026-12-24",
   "changePct": 1,
   "close": 94.26,
   "closeDate": "2026-12-24"
  },
  "IREN": {
   "price": 13.74,
   "date": "2026-12-24",
   "changePct": 8.6,
   "close": 13.74,
   "closeDate": "2026-12-24"
  },
  "DVN": {
   "price": 43.59,
   "date": "2026-12-24",
   "changePct": 1.7,
   "close": 43.59,
   "closeDate": "2026-12-24"
  },
  "GS": {
   "price": 819.19,
   "date": "2026-12-24",
   "changePct": 0.4,
   "close": 819.19,
   "closeDate": "2026-12-24"
  },
  "AMP": {
   "price": 484.98,
   "date": "2026-12-24",
   "changePct": 1.3,
   "close": 484.98,
   "closeDate": "2026-12-24"
  },
  "PNC": {
   "price": 203,
   "date": "2026-12-24",
   "changePct": 0.8,
   "close": 203,
   "closeDate": "2026-12-24"
  },
  "MTB": {
   "price": 192.07,
   "date": "2026-12-24",
   "changePct": 0.8,
   "close": 192.07,
   "closeDate": "2026-12-24"
  },
  "SO": {
   "price": 94.38,
   "date": "2026-12-24",
   "changePct": 1,
   "close": 94.38,
   "closeDate": "2026-12-24"
  },
  "WEC": {
   "price": 117.86,
   "date": "2026-12-24",
   "changePct": 1.1,
   "close": 117.86,
   "closeDate": "2026-12-24"
  },
  "TJX": {
   "price": 139.58,
   "date": "2026-12-24",
   "changePct": 0.5,
   "close": 139.58,
   "closeDate": "2026-12-24"
  },
  "ANET": {
   "price": 234.54,
   "date": "2026-12-24",
   "changePct": 1.2,
   "close": 234.54,
   "closeDate": "2026-12-24"
  },
  "GD": {
   "price": 381.32,
   "date": "2026-12-24",
   "changePct": 0.6,
   "close": 381.32,
   "closeDate": "2026-12-24"
  },
  "LMT": {
   "price": 624.79,
   "date": "2026-12-24",
   "changePct": 0.7,
   "close": 624.79,
   "closeDate": "2026-12-24"
  },
  "CB": {
   "price": 362.98,
   "date": "2026-12-24",
   "changePct": 0.7,
   "close": 362.98,
   "closeDate": "2026-12-24"
  },
  "BRK.B": {
   "price": 587.84,
   "date": "2026-12-24",
   "changePct": 0.4,
   "close": 587.84,
   "closeDate": "2026-12-24"
  },
  "RSG": {
   "price": 248.44,
   "date": "2026-12-24",
   "changePct": 0.8,
   "close": 248.44,
   "closeDate": "2026-12-24"
  },
  "CTAS": {
   "price": 228.32,
   "date": "2026-12-24",
   "changePct": 1.4,
   "close": 228.32,
   "closeDate": "2026-12-24"
  },
  "ADP": {
   "price": 317.59,
   "date": "2026-12-24",
   "changePct": 1.6,
   "close": 317.59,
   "closeDate": "2026-12-24"
  },
  "FAST": {
   "price": 52.43,
   "date": "2026-12-24",
   "changePct": 0.7,
   "close": 52.43,
   "closeDate": "2026-12-24"
  },
  "VRT": {
   "price": 185.55,
   "date": "2026-12-24",
   "changePct": -0.8,
   "close": 185.55,
   "closeDate": "2026-12-24"
  },
  "CSCO": {
   "price": 133.23,
   "date": "2026-12-24",
   "changePct": 1.6,
   "close": 133.23,
   "closeDate": "2026-12-24"
  },
  "TEL": {
   "price": 220.36,
   "date": "2026-12-24",
   "changePct": 1,
   "close": 220.36,
   "closeDate": "2026-12-24"
  },
  "RMD": {
   "price": 243.21,
   "date": "2026-12-24",
   "changePct": 0.6,
   "close": 243.21,
   "closeDate": "2026-12-24"
  },
  "DG": {
   "price": 139.51,
   "date": "2026-12-24",
   "changePct": -0.8,
   "close": 139.51,
   "closeDate": "2026-12-24"
  },
  "ABNB": {
   "price": 184.62,
   "date": "2026-12-24",
   "changePct": 0.6,
   "close": 184.62,
   "closeDate": "2026-12-24"
  },
  "AMAT": {
   "price": 297.52,
   "date": "2026-12-24",
   "changePct": -1.5,
   "close": 297.52,
   "closeDate": "2026-12-24"
  },
  "WM": {
   "price": 241.52,
   "date": "2026-12-24",
   "changePct": 1.1,
   "close": 241.52,
   "closeDate": "2026-12-24"
  },
  "LYV": {
   "price": 197.5,
   "date": "2026-12-24",
   "changePct": 0.8,
   "close": 197.5,
   "closeDate": "2026-12-24"
  },
  "MEDP": {
   "price": 650.9,
   "date": "2026-12-24",
   "changePct": 1.6,
   "close": 650.9,
   "closeDate": "2026-12-24"
  },
  "T": {
   "price": 24.44,
   "date": "2026-12-24",
   "changePct": 1.1,
   "close": 24.44,
   "closeDate": "2026-12-24"
  },
  "SSNC": {
   "price": 82.2,
   "date": "2026-12-24",
   "changePct": 1.6,
   "close": 82.2,
   "closeDate": "2026-12-24"
  }
 },
 "indices": {
  "kospi": {
   "symbol": "^KS11",
   "price": 5246.43,
   "date": "2026-12-24",
   "changePct": 0.4,
   "close": 5246.43,
   "closeDate": "2026-12-24",
   "at": "2026-12-26T09:13:04Z"
  },
  "sp500": {
   "symbol": "^GSPC",
   "price": 7430.93,
   "date": "2026-12-24",
   "changePct": 0.7,
   "close": 7430.93,
   "closeDate": "2026-12-24",
   "at": "2026-12-26T09:13:04Z"
  },
  "rsp": {
   "symbol": "RSP",
   "price": 217.85,
   "date": "2026-12-24",
   "changePct": 0.8,
   "close": 217.85,
   "closeDate": "2026-12-24",
   "at": "2026-12-26T09:13:04Z"
  }
 }
};
