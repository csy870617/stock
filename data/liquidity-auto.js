// 유동성 게이지 자동 baseline — scripts/update-liquidity-gauge.js 가 자동 생성 (LLM 토큰 0)
// Yahoo 시장지표(금리·일드커브·VIX·HY신용·달러·원달러·코스피)의 가중 합성 → 5단계.
// 온디맨드 유동성(data/liquidity.js)이 있으면 그것을 우선 표시하고, 이 baseline 을 함께 보여준다.
window.LIQUIDITY_AUTO = {
 "asOf": "2026-12-03",
 "note": "Yahoo 시장지표 기반 자동 baseline(금리·일드커브·VIX·HY신용·달러·원달러·코스피). 거시 이벤트·내러티브는 미반영 — 온디맨드 유동성이 보정.",
 "inputs": {
  "us10y": "5.08",
  "curve": "0.86",
  "vix": "18.4",
  "hyg20": "-0.8",
  "dxy": "104.8",
  "usdkrw": "1327"
 },
 "us": {
  "shortTerm": "신중",
  "midTerm": "부정",
  "shortScore": -0.29,
  "midScore": -0.78,
  "drivers": [
   "일드커브 (+2)",
   "10Y 추세 (−1)",
   "HY 신용(20d) (−1)",
   "달러 추세 (−1)"
  ]
 },
 "korea": {
  "shortTerm": "신중",
  "midTerm": "매우 부정",
  "shortScore": 0.14,
  "midScore": -1.26,
  "drivers": [
   "원/달러 추세 (+1)",
   "코스피 모멘텀(20d) (+1)",
   "글로벌 신용(20d) (−1)",
   "달러 추세 (−1)"
  ]
 },
 "fed": {
  "asOf": "2026-12-03",
  "current": 3.88,
  "meetings": [
   {
    "date": "2026-12-09",
    "rate": 4.155,
    "stepBp": 27.4,
    "cumBp": 27.4,
    "outcomes": [
     {
      "n": 1,
      "p": 90
     },
     {
      "n": 2,
      "p": 10
     }
    ]
   },
   {
    "date": "2027-01-27",
    "rate": 4.34,
    "stepBp": 18.5,
    "cumBp": 46,
    "outcomes": [
     {
      "n": 2,
      "p": 84
     },
     {
      "n": 1,
      "p": 16
     }
    ]
   },
   {
    "date": "2027-03-17",
    "rate": 4.539,
    "stepBp": 19.9,
    "cumBp": 65.9,
    "outcomes": [
     {
      "n": 3,
      "p": 64
     },
     {
      "n": 2,
      "p": 36
     }
    ]
   },
   {
    "date": "2027-04-28",
    "rate": 4.615,
    "stepBp": 7.6,
    "cumBp": 73.5,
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
    "date": "2027-06-09",
    "rate": 4.722,
    "stepBp": 10.7,
    "cumBp": 84.2,
    "outcomes": [
     {
      "n": 3,
      "p": 63
     },
     {
      "n": 4,
      "p": 37
     }
    ]
   },
   {
    "date": "2027-07-28",
    "rate": 4.745,
    "stepBp": 2.3,
    "cumBp": 86.5,
    "outcomes": [
     {
      "n": 3,
      "p": 54
     },
     {
      "n": 4,
      "p": 46
     }
    ]
   },
   {
    "date": "2027-09-15",
    "rate": 4.765,
    "stepBp": 2,
    "cumBp": 88.5,
    "outcomes": [
     {
      "n": 4,
      "p": 54
     },
     {
      "n": 3,
      "p": 46
     }
    ]
   }
  ],
  "source": "CBOT 연방기금금리 선물(ZQ, 야후) — 월물 가격으로 회의별 기대 금리를 푼 값(CME FedWatch 방식)"
 },
 "bok": {
  "asOf": "2026-12-02",
  "base": 3.25,
  "call": 3.239,
  "cd91": 3.42,
  "y1": 3.73,
  "y2": 3.786,
  "y3": 3.767,
  "exp3m": {
   "rate": 3.24,
   "chg": -0.01,
   "sd": 0.15,
   "label": "3개월 동결 기대"
  },
  "exp12m": {
   "rate": 3.68,
   "chg": 0.43,
   "sd": 0.17,
   "label": "1년 인상 기대 — 기간 평균 금리가 지금보다 인상 약 1.7회분 높다"
  },
  "source": "네이버 증권 — 한국은행 기준금리·콜·CD 91일·국고채 1~3년. 기대 금리 = 시장 금리 − 과거 평균 기간 프리미엄(CD 0.18%p·국고 1년 0.05%p)"
 },
 "rateModel": {
  "validatedAt": "2026-10-20",
  "us": {
   "asOf": "2026-12-01",
   "policy": 3.89,
   "forecasts": [
    {
     "h": 3,
     "rate": 4.39,
     "chg": 0.5,
     "rmse": 0.33,
     "noChangeRmse": 0.47,
     "market": 4.22
    },
    {
     "h": 6,
     "rate": 4.79,
     "chg": 0.9,
     "rmse": 0.52,
     "noChangeRmse": 0.86,
     "market": 4.37
    },
    {
     "h": 12,
     "rate": 5.24,
     "chg": 1.35,
     "rmse": 1.08,
     "noChangeRmse": 1.53,
     "market": 4.69
    }
   ],
   "taylor": {
    "rate": 4.97,
    "infl": 3.26,
    "inflAt": "2026-10",
    "unemp": 4.1,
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
