// 유동성 게이지 자동 baseline — scripts/update-liquidity-gauge.js 가 자동 생성 (LLM 토큰 0)
// Yahoo 시장지표(금리·일드커브·VIX·HY신용·달러·원달러·코스피)의 가중 합성 → 5단계.
// 온디맨드 유동성(data/liquidity.js)이 있으면 그것을 우선 표시하고, 이 baseline 을 함께 보여준다.
window.LIQUIDITY_AUTO = {
 "asOf": "2026-12-09",
 "note": "Yahoo 시장지표 기반 자동 baseline(금리·일드커브·VIX·HY신용·달러·원달러·코스피). 거시 이벤트·내러티브는 미반영 — 온디맨드 유동성이 보정.",
 "inputs": {
  "us10y": "4.94",
  "curve": "0.69",
  "vix": "20.7",
  "hyg20": "-1.1",
  "dxy": "104.7",
  "usdkrw": "1312"
 },
 "us": {
  "shortTerm": "부정",
  "midTerm": "부정",
  "shortScore": -0.42,
  "midScore": -0.82,
  "drivers": [
   "달러 추세 (−2)",
   "HY 신용(20d) (−1)",
   "일드커브 (+1)",
   "VIX 20.7 (·0)"
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "부정",
  "shortScore": -0.5,
  "midScore": -0.83,
  "drivers": [
   "달러 추세 (−2)",
   "원/달러 추세 (+1)",
   "코스피 모멘텀(20d) (−1)",
   "글로벌 신용(20d) (−1)"
  ]
 },
 "fed": {
  "asOf": "2026-12-09",
  "current": 3.89,
  "meetings": [
   {
    "date": "2026-12-09",
    "rate": 4.137,
    "stepBp": 24.7,
    "cumBp": 24.7,
    "outcomes": [
     {
      "n": 1,
      "p": 99
     },
     {
      "n": 0,
      "p": 1
     }
    ]
   },
   {
    "date": "2027-01-27",
    "rate": 4.33,
    "stepBp": 19.3,
    "cumBp": 44,
    "outcomes": [
     {
      "n": 2,
      "p": 76
     },
     {
      "n": 1,
      "p": 24
     }
    ]
   },
   {
    "date": "2027-03-17",
    "rate": 4.518,
    "stepBp": 18.8,
    "cumBp": 62.8,
    "outcomes": [
     {
      "n": 3,
      "p": 51
     },
     {
      "n": 2,
      "p": 49
     }
    ]
   },
   {
    "date": "2027-04-28",
    "rate": 4.595,
    "stepBp": 7.7,
    "cumBp": 70.5,
    "outcomes": [
     {
      "n": 3,
      "p": 82
     },
     {
      "n": 2,
      "p": 18
     }
    ]
   },
   {
    "date": "2027-06-09",
    "rate": 4.695,
    "stepBp": 10,
    "cumBp": 80.5,
    "outcomes": [
     {
      "n": 3,
      "p": 78
     },
     {
      "n": 4,
      "p": 22
     }
    ]
   },
   {
    "date": "2027-07-28",
    "rate": 4.72,
    "stepBp": 2.5,
    "cumBp": 83,
    "outcomes": [
     {
      "n": 3,
      "p": 68
     },
     {
      "n": 4,
      "p": 32
     }
    ]
   },
   {
    "date": "2027-09-15",
    "rate": 4.72,
    "stepBp": 0,
    "cumBp": 83,
    "outcomes": [
     {
      "n": 3,
      "p": 68
     },
     {
      "n": 4,
      "p": 32
     }
    ]
   }
  ],
  "source": "CBOT 연방기금금리 선물(ZQ, 야후) — 월물 가격으로 회의별 기대 금리를 푼 값(CME FedWatch 방식)"
 },
 "bok": {
  "asOf": "2026-12-09",
  "base": 3.25,
  "call": 3.114,
  "cd91": 3.41,
  "y1": 3.668,
  "y2": 3.704,
  "y3": 3.595,
  "exp3m": {
   "rate": 3.23,
   "chg": -0.02,
   "sd": 0.15,
   "label": "3개월 동결 기대"
  },
  "exp12m": {
   "rate": 3.618,
   "chg": 0.368,
   "sd": 0.17,
   "label": "1년 인상 기대 — 기간 평균 금리가 지금보다 인상 약 1.5회분 높다"
  },
  "source": "네이버 증권 — 한국은행 기준금리·콜·CD 91일·국고채 1~3년. 기대 금리 = 시장 금리 − 과거 평균 기간 프리미엄(CD 0.18%p·국고 1년 0.05%p)"
 },
 "rateModel": {
  "validatedAt": "2026-10-20",
  "us": {
   "asOf": "2026-12-08",
   "policy": 3.89,
   "forecasts": [
    {
     "h": 3,
     "rate": 4.44,
     "chg": 0.55,
     "rmse": 0.33,
     "noChangeRmse": 0.47,
     "market": 4.26
    },
    {
     "h": 6,
     "rate": 4.82,
     "chg": 0.93,
     "rmse": 0.52,
     "noChangeRmse": 0.86,
     "market": 4.39
    },
    {
     "h": 12,
     "rate": 5.28,
     "chg": 1.39,
     "rmse": 1.08,
     "noChangeRmse": 1.53,
     "market": 4.71
    }
   ],
   "taylor": {
    "rate": 5.17,
    "infl": 3.26,
    "inflAt": "2026-10",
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
    "rate": 5.19,
    "infl": 2.85,
    "inflAt": "2026-11",
    "unemp": 2.6,
    "ustar": 3.31
   }
  }
 }
};
