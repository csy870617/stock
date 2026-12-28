// 유동성 게이지 자동 baseline — scripts/update-liquidity-gauge.js 가 자동 생성 (LLM 토큰 0)
// Yahoo 시장지표(금리·일드커브·VIX·HY신용·달러·원달러·코스피)의 가중 합성 → 5단계.
// 온디맨드 유동성(data/liquidity.js)이 있으면 그것을 우선 표시하고, 이 baseline 을 함께 보여준다.
window.LIQUIDITY_AUTO = {
 "asOf": "2026-12-28",
 "note": "Yahoo 시장지표 기반 자동 baseline(금리·일드커브·VIX·HY신용·달러·원달러·코스피). 거시 이벤트·내러티브는 미반영 — 온디맨드 유동성이 보정.",
 "inputs": {
  "us10y": "5.03",
  "curve": "0.70",
  "vix": "14.8",
  "hyg20": "0.9",
  "dxy": "106.1",
  "usdkrw": "1336"
 },
 "us": {
  "shortTerm": "신중",
  "midTerm": "신중",
  "shortScore": 0.04,
  "midScore": -0.29,
  "drivers": [
   "10Y 추세 (−2)",
   "VIX 14.8 (+1)",
   "HY 신용(20d) (+1)",
   "달러 추세 (−1)"
  ]
 },
 "korea": {
  "shortTerm": "우호",
  "midTerm": "신중",
  "shortScore": 0.68,
  "midScore": -0.3,
  "drivers": [
   "코스피 모멘텀(20d) (+2)",
   "글로벌 변동성 VIX (+1)",
   "글로벌 신용(20d) (+1)",
   "달러 추세 (−1)"
  ]
 },
 "fed": {
  "asOf": "2026-12-28",
  "current": 4.143,
  "meetings": [
   {
    "date": "2027-01-27",
    "rate": 4.35,
    "stepBp": 20.7,
    "cumBp": 20.7,
    "outcomes": [
     {
      "n": 1,
      "p": 83
     },
     {
      "n": 0,
      "p": 17
     }
    ]
   },
   {
    "date": "2027-03-17",
    "rate": 4.549,
    "stepBp": 19.9,
    "cumBp": 40.6,
    "outcomes": [
     {
      "n": 2,
      "p": 62
     },
     {
      "n": 1,
      "p": 38
     }
    ]
   },
   {
    "date": "2027-04-28",
    "rate": 4.64,
    "stepBp": 9.1,
    "cumBp": 49.7,
    "outcomes": [
     {
      "n": 2,
      "p": 99
     },
     {
      "n": 1,
      "p": 1
     }
    ]
   },
   {
    "date": "2027-06-09",
    "rate": 4.747,
    "stepBp": 10.7,
    "cumBp": 60.4,
    "outcomes": [
     {
      "n": 2,
      "p": 58
     },
     {
      "n": 3,
      "p": 42
     }
    ]
   },
   {
    "date": "2027-07-28",
    "rate": 4.775,
    "stepBp": 2.8,
    "cumBp": 63.2,
    "outcomes": [
     {
      "n": 3,
      "p": 53
     },
     {
      "n": 2,
      "p": 47
     }
    ]
   },
   {
    "date": "2027-09-15",
    "rate": 4.785,
    "stepBp": 1,
    "cumBp": 64.2,
    "outcomes": [
     {
      "n": 3,
      "p": 57
     },
     {
      "n": 2,
      "p": 43
     }
    ]
   }
  ],
  "source": "CBOT 연방기금금리 선물(ZQ, 야후) — 월물 가격으로 회의별 기대 금리를 푼 값(CME FedWatch 방식)"
 },
 "bok": {
  "asOf": "2026-12-28",
  "base": 3.25,
  "call": 3.267,
  "cd91": 3.42,
  "y1": 3.626,
  "y2": 3.566,
  "y3": 3.456,
  "exp3m": {
   "rate": 3.24,
   "chg": -0.01,
   "sd": 0.15,
   "label": "3개월 동결 기대"
  },
  "exp12m": {
   "rate": 3.576,
   "chg": 0.326,
   "sd": 0.17,
   "label": "1년 인상 기대 — 기간 평균 금리가 지금보다 인상 약 1.3회분 높다"
  },
  "source": "네이버 증권 — 한국은행 기준금리·콜·CD 91일·국고채 1~3년. 기대 금리 = 시장 금리 − 과거 평균 기간 프리미엄(CD 0.18%p·국고 1년 0.05%p)"
 },
 "rateModel": {
  "validatedAt": "2026-10-20",
  "us": {
   "asOf": "2026-12-22",
   "policy": 4.14,
   "forecasts": [
    {
     "h": 3,
     "rate": 4.5,
     "chg": 0.36,
     "rmse": 0.33,
     "noChangeRmse": 0.47,
     "market": 4.34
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
