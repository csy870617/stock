// 유동성 게이지 자동 baseline — scripts/update-liquidity-gauge.js 가 자동 생성 (LLM 토큰 0)
// Yahoo 시장지표(금리·일드커브·VIX·HY신용·달러·원달러·코스피)의 가중 합성 → 5단계.
// 온디맨드 유동성(data/liquidity.js)이 있으면 그것을 우선 표시하고, 이 baseline 을 함께 보여준다.
window.LIQUIDITY_AUTO = {
 "asOf": "2026-12-15",
 "note": "Yahoo 시장지표 기반 자동 baseline(금리·일드커브·VIX·HY신용·달러·원달러·코스피). 거시 이벤트·내러티브는 미반영 — 온디맨드 유동성이 보정.",
 "inputs": {
  "us10y": "4.86",
  "curve": "0.60",
  "vix": "24.6",
  "hyg20": "-0.6",
  "dxy": "105.9",
  "usdkrw": "1323"
 },
 "us": {
  "shortTerm": "신중",
  "midTerm": "부정",
  "shortScore": -0.04,
  "midScore": -0.94,
  "drivers": [
   "10Y 추세 (+2)",
   "VIX 24.6 (−1)",
   "HY 신용(20d) (−1)",
   "달러 추세 (−1)"
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "부정",
  "shortScore": -0.52,
  "midScore": -0.72,
  "drivers": [
   "글로벌 변동성 VIX (−1)",
   "글로벌 신용(20d) (−1)",
   "달러 추세 (−1)",
   "원/달러 추세 (·0)"
  ]
 },
 "fed": {
  "asOf": "2026-12-15",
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
    "rate": 4.532,
    "stepBp": 17.7,
    "cumBp": 39,
    "outcomes": [
     {
      "n": 2,
      "p": 56
     },
     {
      "n": 1,
      "p": 44
     }
    ]
   },
   {
    "date": "2027-04-28",
    "rate": 4.605,
    "stepBp": 7.3,
    "cumBp": 46.2,
    "outcomes": [
     {
      "n": 2,
      "p": 85
     },
     {
      "n": 1,
      "p": 15
     }
    ]
   },
   {
    "date": "2027-06-09",
    "rate": 4.676,
    "stepBp": 7.1,
    "cumBp": 53.4,
    "outcomes": [
     {
      "n": 2,
      "p": 86
     },
     {
      "n": 3,
      "p": 14
     }
    ]
   },
   {
    "date": "2027-07-28",
    "rate": 4.675,
    "stepBp": -0.1,
    "cumBp": 53.2,
    "outcomes": [
     {
      "n": 2,
      "p": 87
     },
     {
      "n": 3,
      "p": 13
     }
    ]
   },
   {
    "date": "2027-09-15",
    "rate": 4.655,
    "stepBp": -2,
    "cumBp": 51.2,
    "outcomes": [
     {
      "n": 2,
      "p": 95
     },
     {
      "n": 3,
      "p": 5
     }
    ]
   }
  ],
  "source": "CBOT 연방기금금리 선물(ZQ, 야후) — 월물 가격으로 회의별 기대 금리를 푼 값(CME FedWatch 방식)"
 },
 "bok": {
  "asOf": "2026-12-15",
  "base": 3.25,
  "call": 3.315,
  "cd91": 3.42,
  "y1": 3.655,
  "y2": 3.656,
  "y3": 3.515,
  "exp3m": {
   "rate": 3.24,
   "chg": -0.01,
   "sd": 0.15,
   "label": "3개월 동결 기대"
  },
  "exp12m": {
   "rate": 3.605,
   "chg": 0.355,
   "sd": 0.17,
   "label": "1년 인상 기대 — 기간 평균 금리가 지금보다 인상 약 1.4회분 높다"
  },
  "source": "네이버 증권 — 한국은행 기준금리·콜·CD 91일·국고채 1~3년. 기대 금리 = 시장 금리 − 과거 평균 기간 프리미엄(CD 0.18%p·국고 1년 0.05%p)"
 },
 "rateModel": {
  "validatedAt": "2026-10-20",
  "us": {
   "asOf": "2026-12-11",
   "policy": 4.14,
   "forecasts": [
    {
     "h": 3,
     "rate": 4.42,
     "chg": 0.28,
     "rmse": 0.33,
     "noChangeRmse": 0.47,
     "market": 4.26
    },
    {
     "h": 6,
     "rate": 4.67,
     "chg": 0.53,
     "rmse": 0.52,
     "noChangeRmse": 0.86,
     "market": 4.4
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
    "rate": 5.19,
    "infl": 2.85,
    "inflAt": "2026-11",
    "unemp": 2.6,
    "ustar": 3.31
   }
  }
 }
};
