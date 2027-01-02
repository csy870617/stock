// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2027-01-02T02:35:57.239Z",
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
  "at": "2027-01-02T02:37:47.403Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 102,
  "fetched": 102,
  "called": 17,
  "lines": 65,
  "usage": {
   "calls": 17,
   "input": 36150,
   "output": 1043,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.004
  }
 },
 "daily": {
  "at": "2027-01-02T02:01:47.838Z",
  "T": "2026-12-31",
  "basis": {
   "kr": "2026-12-30",
   "us": "2026-12-31"
  },
  "model": "claude-opus-5-6",
  "ok": true,
  "seen": {
   "at": "2027-01-02T02:37:47.301Z",
   "basis": {
    "kr": "2026-12-30",
    "us": "2026-12-31"
   },
   "items": {
    "market": {
     "sig": "미국과 한국 모두 약세로 2026년을 마감했다. 미국은 이란 추가 공격 #oio8w1",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-31"
     }
    },
    "liquidity": {
     "sig": "두 나라 모두 단기 유동성은 위축 쪽이고, 중기 흐름 점수는 최근 5년의#5y8c1a",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-31"
     }
    },
    "indexNotes": {
     "sig": "횡보. 일목 구름 아래이고 RSI 48.5로 중립이며 MACD는 시그널을#1nsu3qj",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-31"
     }
    },
    "topPicks": {
     "sig": "흑자·희석 없음 등 건강 조건을 통과했고, 증권사 예상 이익 성장 18.#1klzk8p",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-31"
     }
    }
   }
  },
  "inputs": {
   "market": "1k5hqib",
   "indexNotes": "1ioll3"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market",
   "topPicks"
  ],
  "sig": {
   "liquidity": "두 나라 모두 단기 유동성은 위축 쪽이고, 중기 흐름 점수는 최근 5년의#5y8c1a",
   "indexNotes": "횡보. 일목 구름 아래이고 RSI 48.5로 중립이며 MACD는 시그널을#1nsu3qj",
   "market": "미국과 한국 모두 약세로 2026년을 마감했다. 미국은 이란 추가 공격 #oio8w1",
   "topPicks": "흑자·희석 없음 등 건강 조건을 통과했고, 증권사 예상 이익 성장 18.#1klzk8p"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 293891,
   "output": 13256,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.441
  },
  "checkedAt": "2027-01-02T02:37:47.301Z",
  "skipped": "오늘(2026-12-31) 몫이 이미 최신 — AI 작성분 유지"
 }
};
