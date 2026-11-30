// 유동성 게이지 자동 baseline — scripts/update-liquidity-gauge.js 가 자동 생성 (LLM 토큰 0)
// Yahoo 시장지표(금리·일드커브·VIX·HY신용·달러·원달러·코스피)의 가중 합성 → 5단계.
// 온디맨드 유동성(data/liquidity.js)이 있으면 그것을 우선 표시하고, 이 baseline 을 함께 보여준다.
window.LIQUIDITY_AUTO = {
 "asOf": "2026-11-30",
 "note": "Yahoo 시장지표 기반 자동 baseline(금리·일드커브·VIX·HY신용·달러·원달러·코스피). 거시 이벤트·내러티브는 미반영 — 온디맨드 유동성이 보정.",
 "inputs": {
  "us10y": "4.94",
  "curve": "0.78",
  "vix": "23.8",
  "hyg20": "-0.7",
  "dxy": "104.0",
  "usdkrw": "1344"
 },
 "us": {
  "shortTerm": "신중",
  "midTerm": "부정",
  "shortScore": -0.25,
  "midScore": -1.14,
  "drivers": [
   "VIX 23.8 (−1)",
   "10Y 추세 (+1)",
   "HY 신용(20d) (−1)",
   "달러 추세 (−1)"
  ]
 },
 "korea": {
  "shortTerm": "부정",
  "midTerm": "매우 부정",
  "shortScore": -1,
  "midScore": -1.39,
  "drivers": [
   "코스피 모멘텀(20d) (−2)",
   "글로벌 변동성 VIX (−1)",
   "글로벌 신용(20d) (−1)",
   "달러 추세 (−1)"
  ]
 },
 "fed": {
  "asOf": "2026-11-30",
  "current": 3.882,
  "meetings": [
   {
    "date": "2026-12-09",
    "rate": 4.129,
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
    "rate": 4.305,
    "stepBp": 17.6,
    "cumBp": 42.3,
    "outcomes": [
     {
      "n": 2,
      "p": 69
     },
     {
      "n": 1,
      "p": 31
     }
    ]
   },
   {
    "date": "2027-03-17",
    "rate": 4.471,
    "stepBp": 16.6,
    "cumBp": 58.9,
    "outcomes": [
     {
      "n": 2,
      "p": 64
     },
     {
      "n": 3,
      "p": 36
     }
    ]
   },
   {
    "date": "2027-04-28",
    "rate": 4.53,
    "stepBp": 5.9,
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
   },
   {
    "date": "2027-06-09",
    "rate": 4.609,
    "stepBp": 7.9,
    "cumBp": 72.6,
    "outcomes": [
     {
      "n": 3,
      "p": 90
     },
     {
      "n": 2,
      "p": 10
     }
    ]
   },
   {
    "date": "2027-07-28",
    "rate": 4.615,
    "stepBp": 0.6,
    "cumBp": 73.2,
    "outcomes": [
     {
      "n": 3,
      "p": 93
     },
     {
      "n": 2,
      "p": 7
     }
    ]
   },
   {
    "date": "2027-09-15",
    "rate": 4.625,
    "stepBp": 1,
    "cumBp": 74.3,
    "outcomes": [
     {
      "n": 3,
      "p": 97
     },
     {
      "n": 2,
      "p": 3
     }
    ]
   }
  ],
  "source": "CBOT 연방기금금리 선물(ZQ, 야후) — 월물 가격으로 회의별 기대 금리를 푼 값(CME FedWatch 방식)"
 },
 "bok": {
  "asOf": "2026-11-30",
  "base": 3.25,
  "call": 3.305,
  "cd91": 3.4,
  "y1": 3.643,
  "y2": 3.708,
  "y3": 3.672,
  "exp3m": {
   "rate": 3.22,
   "chg": -0.03,
   "sd": 0.15,
   "label": "3개월 동결 기대"
  },
  "exp12m": {
   "rate": 3.593,
   "chg": 0.343,
   "sd": 0.17,
   "label": "1년 인상 기대 — 기간 평균 금리가 지금보다 인상 약 1.4회분 높다"
  },
  "source": "네이버 증권 — 한국은행 기준금리·콜·CD 91일·국고채 1~3년. 기대 금리 = 시장 금리 − 과거 평균 기간 프리미엄(CD 0.18%p·국고 1년 0.05%p)"
 },
 "rateModel": {
  "validatedAt": "2026-10-20",
  "us": {
   "asOf": "2026-11-26",
   "policy": 3.88,
   "forecasts": [
    {
     "h": 3,
     "rate": 4.33,
     "chg": 0.45,
     "rmse": 0.33,
     "noChangeRmse": 0.47,
     "market": 4.16
    },
    {
     "h": 6,
     "rate": 4.71,
     "chg": 0.83,
     "rmse": 0.52,
     "noChangeRmse": 0.86,
     "market": 4.32
    },
    {
     "h": 12,
     "rate": 4.97,
     "chg": 1.09,
     "rmse": 1.08,
     "noChangeRmse": 1.53,
     "market": 4.56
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
    "rate": 5.08,
    "infl": 2.78,
    "inflAt": "2026-10",
    "unemp": 2.6,
    "ustar": 3.31
   }
  }
 }
};
