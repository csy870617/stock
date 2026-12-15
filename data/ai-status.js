// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-15T06:53:04.760Z",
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
  "at": "2026-12-15T06:57:01.880Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 99,
  "fetched": 99,
  "called": 52,
  "lines": 71,
  "usage": {
   "calls": 52,
   "input": 98212,
   "output": 3823,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.012
  }
 },
 "daily": {
  "at": "2026-12-15T06:54:37.338Z",
  "T": "2026-12-15",
  "basis": {
   "kr": "2026-12-15",
   "us": "2026-12-14"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-15T06:57:01.793Z",
   "basis": {
    "kr": "2026-12-15",
    "us": "2026-12-14"
   },
   "items": {
    "market": {
     "sig": "미국 증시가 은행·반도체 약세로 1% 넘게 밀려 S&P500이 다시 조정#v5kog3",
     "basis": {
      "kr": "2026-12-15",
      "us": "2026-12-14"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름이 5년 하위 10%로 빠지고 신용 경고가 2개 켜졌고,#14f2kqg",
     "basis": {
      "kr": "2026-12-15",
      "us": "2026-12-14"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 구름 아래이지만 MACD는 시그널 위로 올라섰고 RSI 43.#u704ht",
     "basis": {
      "kr": "2026-12-15",
      "us": "2026-12-14"
     }
    },
    "topPicks": {
     "sig": "주식 수를 연 2.9% 줄이고 배당을 이어가는 주주환원에 증권사 예상 이#14zuv06",
     "basis": {
      "kr": "2026-12-15",
      "us": "2026-12-14"
     }
    }
   }
  },
  "inputs": {
   "market": "ovdg5h",
   "indexNotes": "c3lkf5"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market",
   "topPicks"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름이 5년 하위 10%로 빠지고 신용 경고가 2개 켜졌고,#14f2kqg",
   "indexNotes": "하락세 — 구름 아래이지만 MACD는 시그널 위로 올라섰고 RSI 43.#u704ht",
   "market": "미국 증시가 은행·반도체 약세로 1% 넘게 밀려 S&P500이 다시 조정#v5kog3",
   "topPicks": "주식 수를 연 2.9% 줄이고 배당을 이어가는 주주환원에 증권사 예상 이#14zuv06"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 338972,
   "output": 13653,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.629
  }
 }
};
