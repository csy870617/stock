// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-09T22:26:56.190Z",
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
  "at": "2026-12-09T22:30:46.353Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 98,
  "fetched": 98,
  "called": 29,
  "lines": 74,
  "usage": {
   "calls": 29,
   "input": 55065,
   "output": 1841,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.006
  }
 },
 "daily": {
  "at": "2026-12-09T22:28:11.166Z",
  "T": "2026-12-09",
  "basis": {
   "kr": "2026-12-09",
   "us": "2026-12-09"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-09T22:30:46.252Z",
   "basis": {
    "kr": "2026-12-09",
    "us": "2026-12-09"
   },
   "items": {
    "market": {
     "sig": "연준이 기준금리를 0.25%p 올려 4.00~4.25%로 만들고 2027#gs0a5i",
     "basis": {
      "kr": "2026-12-09",
      "us": "2026-12-09"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름 점수가 5년 하위 17%로 빠지는 중에 연준이 추가 인#1eziyqq",
     "basis": {
      "kr": "2026-12-09",
      "us": "2026-12-09"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일봉 구름 아래·전환<기준이며 RSI 49.1, MACD 시그#qxf5bn",
     "basis": {
      "kr": "2026-12-09",
      "us": "2026-12-09"
     }
    },
    "topPicks": {
     "sig": "3년 매출 연 20.7% 성장과 3분기 영업이익 33.9% 증가로 성장 #nz451m",
     "basis": {
      "kr": "2026-12-09",
      "us": "2026-12-08"
     }
    }
   }
  },
  "inputs": {
   "market": "1pch7js",
   "indexNotes": "1jhd5e8"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름 점수가 5년 하위 17%로 빠지는 중에 연준이 추가 인#1eziyqq",
   "indexNotes": "하락세 — 일봉 구름 아래·전환<기준이며 RSI 49.1, MACD 시그#qxf5bn",
   "market": "연준이 기준금리를 0.25%p 올려 4.00~4.25%로 만들고 2027#gs0a5i",
   "topPicks": "3년 매출 연 20.7% 성장과 3분기 영업이익 33.9% 증가로 성장 #n3jk2t"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 298179,
   "output": 15453,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.502
  },
  "note": "새 종가로 세션 문장 갱신: market, indexNotes"
 }
};
