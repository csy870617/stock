// 유동성 게이지 자동 baseline — scripts/update-liquidity-gauge.js 가 자동 생성 (LLM 토큰 0)
// Yahoo 시장지표(금리·일드커브·VIX·HY신용·달러·원달러·코스피)의 가중 합성 → 5단계.
// 온디맨드 유동성(data/liquidity.js)이 있으면 그것을 우선 표시하고, 이 baseline 을 함께 보여준다.
window.LIQUIDITY_AUTO = {
 "asOf": "2026-12-31",
 "note": "Yahoo 시장지표 기반 자동 baseline(금리·일드커브·VIX·HY신용·달러·원달러·코스피). 거시 이벤트·내러티브는 미반영 — 온디맨드 유동성이 보정.",
 "inputs": {
  "us10y": "5.06",
  "curve": "0.75",
  "vix": "16.8",
  "hyg20": "0.3",
  "dxy": "107.0",
  "usdkrw": "1331"
 },
 "us": {
  "shortTerm": "신중",
  "midTerm": "부정",
  "shortScore": 0,
  "midScore": -0.61,
  "drivers": [
   "달러 추세 (−1)",
   "일드커브 (+1)",
   "VIX 16.8 (·0)",
   "10Y 추세 (·0)"
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "부정",
  "shortScore": -0.4,
  "midScore": -0.87,
  "drivers": [
   "코스피 모멘텀(20d) (−1)",
   "달러 추세 (−1)",
   "원/달러 추세 (·0)",
   "글로벌 변동성 VIX (·0)"
  ]
 },
 "fed": {
  "asOf": "2026-12-31",
  "current": 4.138,
  "meetings": [
   {
    "date": "2027-01-27",
    "rate": 4.35,
    "stepBp": 21.2,
    "cumBp": 21.2,
    "outcomes": [
     {
      "n": 1,
      "p": 85
     },
     {
      "n": 0,
      "p": 15
     }
    ]
   },
   {
    "date": "2027-03-17",
    "rate": 4.549,
    "stepBp": 19.9,
    "cumBp": 41.2,
    "outcomes": [
     {
      "n": 2,
      "p": 65
     },
     {
      "n": 1,
      "p": 35
     }
    ]
   },
   {
    "date": "2027-04-28",
    "rate": 4.64,
    "stepBp": 9.1,
    "cumBp": 50.2,
    "outcomes": [
     {
      "n": 2,
      "p": 99
     },
     {
      "n": 3,
      "p": 1
     }
    ]
   },
   {
    "date": "2027-06-09",
    "rate": 4.74,
    "stepBp": 10,
    "cumBp": 60.2,
    "outcomes": [
     {
      "n": 2,
      "p": 59
     },
     {
      "n": 3,
      "p": 41
     }
    ]
   },
   {
    "date": "2027-07-28",
    "rate": 4.775,
    "stepBp": 3.5,
    "cumBp": 63.7,
    "outcomes": [
     {
      "n": 3,
      "p": 55
     },
     {
      "n": 2,
      "p": 45
     }
    ]
   },
   {
    "date": "2027-09-15",
    "rate": 4.785,
    "stepBp": 1,
    "cumBp": 64.7,
    "outcomes": [
     {
      "n": 3,
      "p": 59
     },
     {
      "n": 2,
      "p": 41
     }
    ]
   }
  ],
  "source": "CBOT 연방기금금리 선물(ZQ, 야후) — 월물 가격으로 회의별 기대 금리를 푼 값(CME FedWatch 방식)"
 },
 "bok": {
  "asOf": "2026-12-30",
  "base": 3.25,
  "call": 3.225,
  "cd91": 3.41,
  "y1": 3.627,
  "y2": 3.621,
  "y3": 3.511,
  "exp3m": {
   "rate": 3.23,
   "chg": -0.02,
   "sd": 0.15,
   "label": "3개월 동결 기대"
  },
  "exp12m": {
   "rate": 3.577,
   "chg": 0.327,
   "sd": 0.17,
   "label": "1년 인상 기대 — 기간 평균 금리가 지금보다 인상 약 1.3회분 높다"
  },
  "source": "네이버 증권 — 한국은행 기준금리·콜·CD 91일·국고채 1~3년. 기대 금리 = 시장 금리 − 과거 평균 기간 프리미엄(CD 0.18%p·국고 1년 0.05%p)"
 },
 "rateModel": {
  "validatedAt": "2026-10-20",
  "us": {
   "asOf": "2026-12-29",
   "policy": 4.14,
   "forecasts": [
    {
     "h": 3,
     "rate": 4.49,
     "chg": 0.35,
     "rmse": 0.33,
     "noChangeRmse": 0.47,
     "market": 4.33
    },
    {
     "h": 6,
     "rate": 4.84,
     "chg": 0.7,
     "rmse": 0.52,
     "noChangeRmse": 0.86,
     "market": 4.5
    },
    {
     "h": 12,
     "rate": 5.08,
     "chg": 0.94,
     "rmse": 1.08,
     "noChangeRmse": 1.53,
     "market": 4.75
    }
   ],
   "taylor": {
    "rate": 5.4,
    "infl": 3.41,
    "inflAt": "2026-11",
    "unemp": 4,
    "ustar": 4.39
   }
  },
  "korea": {
   "policy": 3.25,
   "forecasts": [
    {
     "h": 3,
     "rate": 3.25,
     "chg": 0,
     "rmse": 0.34,
     "method": "변화 없음"
    },
    {
     "h": 6,
     "rate": 3.25,
     "chg": 0,
     "rmse": 0.43,
     "method": "변화 없음"
    },
    {
     "h": 12,
     "rate": 3.25,
     "chg": 0,
     "rmse": 0.94,
     "method": "변화 없음"
    }
   ],
   "taylor": {
    "rate": 5.37,
    "infl": 2.85,
    "inflAt": "2026-11",
    "unemp": 2.5,
    "ustar": 3.3
   }
  }
 }
};
