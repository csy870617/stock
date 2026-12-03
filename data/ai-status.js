// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-03T21:52:22.105Z",
  "model": "claude-sonnet-5-5",
  "ok": true,
  "pending": 0,
  "judged": 0,
  "items": [],
  "usage": {
   "calls": 0,
   "input": 0,
   "output": 0,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0
  }
 },
 "news": {
  "at": "2026-12-03T21:56:27.103Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 98,
  "fetched": 98,
  "called": 85,
  "lines": 79,
  "usage": {
   "calls": 85,
   "input": 133036,
   "output": 5409,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.016
  }
 },
 "daily": {
  "at": "2026-12-03T21:53:51.357Z",
  "T": "2026-12-03",
  "basis": {
   "kr": "2026-12-03",
   "us": "2026-12-03"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-03T21:56:27.026Z",
   "basis": {
    "kr": "2026-12-03",
    "us": "2026-12-03"
   },
   "items": {
    "market": {
     "sig": "미국은 고용 지표 호조 속 혼조, 한국은 반도체 대형주와 외국인·기관 동#h3w5tl",
     "basis": {
      "kr": "2026-12-03",
      "us": "2026-12-03"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름이 5년 하위 15%에 금리 인상 기대가 겹치고, 한국은#jpct0u",
     "basis": {
      "kr": "2026-12-03",
      "us": "2026-12-03"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일목 구름 아래·전환선<기준선이고 이번 상승은 반등 시도다. #9jmg07",
     "basis": {
      "kr": "2026-12-03",
      "us": "2026-12-03"
     }
    },
    "topPicks": {
     "sig": "증권사 예상 이익 성장 +16.3%와 1~3분기 누적 보험손익 +9.8%#1johckj",
     "basis": {
      "kr": "2026-12-03",
      "us": "2026-12-02"
     }
    }
   }
  },
  "inputs": {
   "market": "1lvpw2l",
   "indexNotes": "r85wv7"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름이 5년 하위 15%에 금리 인상 기대가 겹치고, 한국은#jpct0u",
   "indexNotes": "하락세 — 일목 구름 아래·전환선<기준선이고 이번 상승은 반등 시도다. #9jmg07",
   "market": "미국은 고용 지표 호조 속 혼조, 한국은 반도체 대형주와 외국인·기관 동#h3w5tl",
   "topPicks": "3년 매출 연 +20.7%, 3분기 영업이익 +33.9%로 성장 점수 만#1i03jqh"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 321145,
   "output": 14148,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.568
  },
  "note": "새 종가로 세션 문장 갱신: market, indexNotes"
 }
};
