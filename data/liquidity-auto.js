// 유동성 게이지 자동 baseline — scripts/update-liquidity-gauge.js 가 자동 생성 (LLM 토큰 0)
// Yahoo 시장지표(금리·일드커브·VIX·HY신용·달러·원달러·코스피)의 가중 합성 → 5단계.
// 온디맨드 유동성(data/liquidity.js)이 있으면 그것을 우선 표시하고, 이 baseline 을 함께 보여준다.
window.LIQUIDITY_AUTO = {
 "asOf": "2026-12-09",
 "note": "Yahoo 시장지표 기반 자동 baseline(금리·일드커브·VIX·HY신용·달러·원달러·코스피). 거시 이벤트·내러티브는 미반영 — 온디맨드 유동성이 보정.",
 "inputs": {
  "us10y": "5.00",
  "curve": "0.76",
  "vix": "21.8",
  "hyg20": "-1.7",
  "dxy": "104.6",
  "usdkrw": "1312"
 },
 "us": {
  "shortTerm": "부정",
  "midTerm": "부정",
  "shortScore": -0.67,
  "midScore": -1.14,
  "drivers": [
   "VIX 21.8 (−1)",
   "10Y 추세 (−1)",
   "HY 신용(20d) (−1)",
   "달러 추세 (−1)"
  ]
 },
 "korea": {
  "shortTerm": "신중",
  "midTerm": "부정",
  "shortScore": -0.04,
  "midScore": -1.15,
  "drivers": [
   "원/달러 추세 (+1)",
   "코스피 모멘텀(20d) (+1)",
   "글로벌 변동성 VIX (−1)",
   "글로벌 신용(20d) (−1)"
  ]
 },
 "fed": {
  "asOf": "2026-12-09",
  "current": 3.89,
  "meetings": [
   {
    "date": "2026-12-09",
    "rate": 4.144,
    "stepBp": 25.4,
    "cumBp": 25.4,
    "outcomes": [
     {
      "n": 1,
      "p": 98
     },
     {
      "n": 2,
      "p": 2
     }
    ]
   },
   {
    "date": "2027-01-27",
    "rate": 4.315,
    "stepBp": 17.1,
    "cumBp": 42.5,
    "outcomes": [
     {
      "n": 2,
      "p": 70
     },
     {
      "n": 1,
      "p": 30
     }
    ]
   },
   {
    "date": "2027-03-17",
    "rate": 4.492,
    "stepBp": 17.7,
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
    "date": "2027-04-28",
    "rate": 4.575,
    "stepBp": 8.3,
    "cumBp": 68.5,
    "outcomes": [
     {
      "n": 3,
      "p": 74
     },
     {
      "n": 2,
      "p": 26
     }
    ]
   },
   {
    "date": "2027-06-09",
    "rate": 4.675,
    "stepBp": 10,
    "cumBp": 78.5,
    "outcomes": [
     {
      "n": 3,
      "p": 86
     },
     {
      "n": 4,
      "p": 14
     }
    ]
   },
   {
    "date": "2027-07-28",
    "rate": 4.7,
    "stepBp": 2.5,
    "cumBp": 81,
    "outcomes": [
     {
      "n": 3,
      "p": 76
     },
     {
      "n": 4,
      "p": 24
     }
    ]
   },
   {
    "date": "2027-09-15",
    "rate": 4.71,
    "stepBp": 1,
    "cumBp": 82,
    "outcomes": [
     {
      "n": 3,
      "p": 72
     },
     {
      "n": 4,
      "p": 28
     }
    ]
   }
  ],
  "source": "CBOT 연방기금금리 선물(ZQ, 야후) — 월물 가격으로 회의별 기대 금리를 푼 값(CME FedWatch 방식)"
 },
 "bok": {
  "asOf": "2026-12-08",
  "base": 3.25,
  "call": 3.114,
  "cd91": 3.41,
  "y1": 3.676,
  "y2": 3.725,
  "y3": 3.675,
  "exp3m": {
   "rate": 3.23,
   "chg": -0.02,
   "sd": 0.15,
   "label": "3개월 동결 기대"
  },
  "exp12m": {
   "rate": 3.626,
   "chg": 0.376,
   "sd": 0.17,
   "label": "1년 인상 기대 — 기간 평균 금리가 지금보다 인상 약 1.5회분 높다"
  },
  "source": "네이버 증권 — 한국은행 기준금리·콜·CD 91일·국고채 1~3년. 기대 금리 = 시장 금리 − 과거 평균 기간 프리미엄(CD 0.18%p·국고 1년 0.05%p)"
 },
 "rateModel": {
  "validatedAt": "2026-10-20",
  "us": {
   "asOf": "2026-12-07",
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
     "rate": 5.22,
     "chg": 1.33,
     "rmse": 1.08,
     "noChangeRmse": 1.53,
     "market": 4.68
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
