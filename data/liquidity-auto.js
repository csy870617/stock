// 유동성 게이지 자동 baseline — scripts/update-liquidity-gauge.js 가 자동 생성 (LLM 토큰 0)
// Yahoo 시장지표(금리·일드커브·VIX·HY신용·달러·원달러·코스피)의 가중 합성 → 5단계.
// 온디맨드 유동성(data/liquidity.js)이 있으면 그것을 우선 표시하고, 이 baseline 을 함께 보여준다.
window.LIQUIDITY_AUTO = {
 "asOf": "2027-01-02",
 "note": "Yahoo 시장지표 기반 자동 baseline(금리·일드커브·VIX·HY신용·달러·원달러·코스피). 거시 이벤트·내러티브는 미반영 — 온디맨드 유동성이 보정.",
 "inputs": {
  "us10y": "5.20",
  "curve": "0.89",
  "vix": "17.7",
  "hyg20": "-0.4",
  "dxy": "107.4",
  "usdkrw": "1327"
 },
 "us": {
  "shortTerm": "신중",
  "midTerm": "부정",
  "shortScore": -0.04,
  "midScore": -0.57,
  "drivers": [
   "일드커브 (+2)",
   "10Y 추세 (−1)",
   "달러 추세 (−1)",
   "VIX 17.7 (·0)"
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "부정",
  "shortScore": -0.4,
  "midScore": -1.07,
  "drivers": [
   "코스피 모멘텀(20d) (−1)",
   "달러 추세 (−1)",
   "원/달러 추세 (·0)",
   "글로벌 변동성 VIX (·0)"
  ]
 },
 "fed": {
  "asOf": "2026-12-31",
  "current": 4.136,
  "meetings": [
   {
    "date": "2027-01-27",
    "rate": 4.36,
    "stepBp": 22.4,
    "cumBp": 22.4,
    "outcomes": [
     {
      "n": 1,
      "p": 90
     },
     {
      "n": 0,
      "p": 10
     }
    ]
   },
   {
    "date": "2027-03-17",
    "rate": 4.57,
    "stepBp": 21,
    "cumBp": 43.4,
    "outcomes": [
     {
      "n": 2,
      "p": 74
     },
     {
      "n": 1,
      "p": 26
     }
    ]
   },
   {
    "date": "2027-04-28",
    "rate": 4.685,
    "stepBp": 11.5,
    "cumBp": 54.9,
    "outcomes": [
     {
      "n": 2,
      "p": 80
     },
     {
      "n": 3,
      "p": 20
     }
    ]
   },
   {
    "date": "2027-06-09",
    "rate": 4.814,
    "stepBp": 12.9,
    "cumBp": 67.7,
    "outcomes": [
     {
      "n": 3,
      "p": 71
     },
     {
      "n": 2,
      "p": 29
     }
    ]
   },
   {
    "date": "2027-07-28",
    "rate": 4.87,
    "stepBp": 5.6,
    "cumBp": 73.4,
    "outcomes": [
     {
      "n": 3,
      "p": 94
     },
     {
      "n": 2,
      "p": 6
     }
    ]
   },
   {
    "date": "2027-09-15",
    "rate": 4.89,
    "stepBp": 2,
    "cumBp": 75.4,
    "outcomes": [
     {
      "n": 3,
      "p": 98
     },
     {
      "n": 4,
      "p": 2
     }
    ]
   },
   {
    "date": "2027-10-27",
    "rate": 4.865,
    "stepBp": -2.5,
    "cumBp": 72.9,
    "outcomes": [
     {
      "n": 3,
      "p": 92
     },
     {
      "n": 2,
      "p": 8
     }
    ]
   }
  ],
  "source": "CBOT 연방기금금리 선물(ZQ, 야후) — 월물 가격으로 회의별 기대 금리를 푼 값(CME FedWatch 방식)"
 },
 "bok": {
  "asOf": "2026-12-31",
  "base": 3.25,
  "call": 3.225,
  "cd91": 3.41,
  "y1": 3.627,
  "y2": 3.613,
  "y3": 3.51,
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
   "asOf": "2026-12-30",
   "policy": 4.14,
   "forecasts": [
    {
     "h": 3,
     "rate": 4.48,
     "chg": 0.34,
     "rmse": 0.33,
     "noChangeRmse": 0.47,
     "market": 4.32
    },
    {
     "h": 6,
     "rate": 4.82,
     "chg": 0.68,
     "rmse": 0.52,
     "noChangeRmse": 0.86,
     "market": 4.49
    },
    {
     "h": 12,
     "rate": 5.05,
     "chg": 0.91,
     "rmse": 1.08,
     "noChangeRmse": 1.53,
     "market": 4.74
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
