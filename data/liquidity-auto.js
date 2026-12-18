// 유동성 게이지 자동 baseline — scripts/update-liquidity-gauge.js 가 자동 생성 (LLM 토큰 0)
// Yahoo 시장지표(금리·일드커브·VIX·HY신용·달러·원달러·코스피)의 가중 합성 → 5단계.
// 온디맨드 유동성(data/liquidity.js)이 있으면 그것을 우선 표시하고, 이 baseline 을 함께 보여준다.
window.LIQUIDITY_AUTO = {
 "asOf": "2026-12-17",
 "note": "Yahoo 시장지표 기반 자동 baseline(금리·일드커브·VIX·HY신용·달러·원달러·코스피). 거시 이벤트·내러티브는 미반영 — 온디맨드 유동성이 보정.",
 "inputs": {
  "us10y": "4.97",
  "curve": "0.69",
  "vix": "20.4",
  "hyg20": "0.0",
  "dxy": "106.6",
  "usdkrw": "1341"
 },
 "us": {
  "shortTerm": "신중",
  "midTerm": "부정",
  "shortScore": 0.04,
  "midScore": -0.82,
  "drivers": [
   "달러 추세 (−2)",
   "10Y 추세 (+1)",
   "일드커브 (+1)",
   "VIX 20.4 (·0)"
  ]
 },
 "korea": {
  "shortTerm": "신중",
  "midTerm": "부정",
  "shortScore": -0.32,
  "midScore": -1.07,
  "drivers": [
   "달러 추세 (−2)",
   "원/달러 추세 (·0)",
   "코스피 모멘텀(20d) (·0)",
   "글로벌 변동성 VIX (·0)"
  ]
 },
 "fed": {
  "asOf": "2026-12-17",
  "current": 4.143,
  "meetings": [
   {
    "date": "2027-01-27",
    "rate": 4.355,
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
    "rate": 4.543,
    "stepBp": 18.8,
    "cumBp": 40.1,
    "outcomes": [
     {
      "n": 2,
      "p": 60
     },
     {
      "n": 1,
      "p": 40
     }
    ]
   },
   {
    "date": "2027-04-28",
    "rate": 4.61,
    "stepBp": 6.7,
    "cumBp": 46.7,
    "outcomes": [
     {
      "n": 2,
      "p": 87
     },
     {
      "n": 1,
      "p": 13
     }
    ]
   },
   {
    "date": "2027-06-09",
    "rate": 4.696,
    "stepBp": 8.6,
    "cumBp": 55.3,
    "outcomes": [
     {
      "n": 2,
      "p": 79
     },
     {
      "n": 3,
      "p": 21
     }
    ]
   },
   {
    "date": "2027-07-28",
    "rate": 4.705,
    "stepBp": 0.9,
    "cumBp": 56.2,
    "outcomes": [
     {
      "n": 2,
      "p": 75
     },
     {
      "n": 3,
      "p": 25
     }
    ]
   },
   {
    "date": "2027-09-15",
    "rate": 4.705,
    "stepBp": 0,
    "cumBp": 56.2,
    "outcomes": [
     {
      "n": 2,
      "p": 75
     },
     {
      "n": 3,
      "p": 25
     }
    ]
   }
  ],
  "source": "CBOT 연방기금금리 선물(ZQ, 야후) — 월물 가격으로 회의별 기대 금리를 푼 값(CME FedWatch 방식)"
 },
 "bok": {
  "asOf": "2026-12-17",
  "base": 3.25,
  "call": 3.296,
  "cd91": 3.42,
  "y1": 3.64,
  "y2": 3.617,
  "y3": 3.503,
  "exp3m": {
   "rate": 3.24,
   "chg": -0.01,
   "sd": 0.15,
   "label": "3개월 동결 기대"
  },
  "exp12m": {
   "rate": 3.59,
   "chg": 0.34,
   "sd": 0.17,
   "label": "1년 인상 기대 — 기간 평균 금리가 지금보다 인상 약 1.4회분 높다"
  },
  "source": "네이버 증권 — 한국은행 기준금리·콜·CD 91일·국고채 1~3년. 기대 금리 = 시장 금리 − 과거 평균 기간 프리미엄(CD 0.18%p·국고 1년 0.05%p)"
 },
 "rateModel": {
  "validatedAt": "2026-10-20",
  "us": {
   "asOf": "2026-12-16",
   "policy": 4.14,
   "forecasts": [
    {
     "h": 3,
     "rate": 4.44,
     "chg": 0.3,
     "rmse": 0.33,
     "noChangeRmse": 0.47,
     "market": 4.28
    },
    {
     "h": 6,
     "rate": 4.72,
     "chg": 0.58,
     "rmse": 0.52,
     "noChangeRmse": 0.86,
     "market": 4.43
    },
    {
     "h": 12,
     "rate": 4.95,
     "chg": 0.81,
     "rmse": 1.08,
     "noChangeRmse": 1.53,
     "market": 4.69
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
    "rate": 5.37,
    "infl": 2.85,
    "inflAt": "2026-11",
    "unemp": 2.5,
    "ustar": 3.3
   }
  }
 }
};
