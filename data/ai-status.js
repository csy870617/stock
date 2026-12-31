// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-31T14:53:47.531Z",
  "model": "claude-sonnet-5-6",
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
  "at": "2026-12-31T14:55:37.868Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 102,
  "fetched": 102,
  "called": 81,
  "lines": 67,
  "usage": {
   "calls": 81,
   "input": 128629,
   "output": 5216,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.015
  }
 },
 "daily": {
  "at": "2026-12-31T01:17:09.465Z",
  "T": "2026-12-30",
  "basis": {
   "kr": "2026-12-30",
   "us": "2026-12-30"
  },
  "model": "claude-opus-5-6",
  "ok": true,
  "seen": {
   "at": "2026-12-31T14:55:37.765Z",
   "basis": {
    "kr": "2026-12-30",
    "us": "2026-12-30"
   },
   "items": {
    "market": {
     "sig": "미국과 한국 대형주가 연말 마지막 구간에서 함께 밀렸다. 30일 나스닥은#1a9zsvz",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-30"
     }
    },
    "liquidity": {
     "sig": "두 나라 모두 단기 유동성은 빠지는 쪽이고, 중기 흐름 점수는 최근 5년#1yosk01",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-30"
     }
    },
    "indexNotes": {
     "sig": "횡보. 구름 아래에 있고 머리 위 매물이 84%로 많다. 저항은 5,20#1cjvehk",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-30"
     }
    },
    "topPicks": {
     "sig": "주식 수를 연 2.9% 줄인 주주환원과 증권사 예상 이익 성장 +18.6#1melxep",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-29"
     }
    }
   }
  },
  "inputs": {
   "market": "1slzr5l",
   "indexNotes": "1keoz6j"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "두 나라 모두 단기 유동성은 빠지는 쪽이고, 중기 흐름 점수는 최근 5년#1yosk01",
   "indexNotes": "횡보. 구름 아래에 있고 머리 위 매물이 84%로 많다. 저항은 5,20#nxp5l1",
   "market": "미국과 한국 대형주가 연말 마지막 구간에서 함께 밀렸다. 30일 나스닥은#1a9zsvz",
   "topPicks": "주식 수를 연 2.9% 줄인 주주환원과 증권사 예상 이익 성장 +18.6#1kshex1"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 212107,
   "output": 11953,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.087
  },
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes",
  "checkedAt": "2026-12-31T14:55:37.765Z",
  "skipped": "오늘(2026-12-30) 몫이 이미 최신 — AI 작성분 유지"
 }
};
