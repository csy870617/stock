// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-08T06:49:43.325Z",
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
  "at": "2026-12-08T06:53:38.514Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 96,
  "fetched": 96,
  "called": 64,
  "lines": 65,
  "usage": {
   "calls": 64,
   "input": 107212,
   "output": 4640,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.013
  }
 },
 "daily": {
  "at": "2026-12-08T06:50:58.057Z",
  "T": "2026-12-08",
  "basis": {
   "kr": "2026-12-08",
   "us": "2026-12-07"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-08T06:53:38.404Z",
   "basis": {
    "kr": "2026-12-08",
    "us": "2026-12-07"
   },
   "items": {
    "market": {
     "sig": "미국은 AI주·반도체 불안에 나스닥이 1.49% 내렸고, 한국은 장 초반#8lwp7k",
     "basis": {
      "kr": "2026-12-08",
      "us": "2026-12-07"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름 점수가 5년 하위 13%로 빠지는 중이고 연준 인상이 #4q86ny",
     "basis": {
      "kr": "2026-12-08",
      "us": "2026-12-07"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일봉 구름 아래·전환선<기준선이고 RSI 50.6, MACD는#1g2yc4x",
     "basis": {
      "kr": "2026-12-08",
      "us": "2026-12-07"
     }
    },
    "topPicks": {
     "sig": "주식 수를 연 2.9% 줄이고 증권사 예상 이익 성장 +17.9%로 성장#1uhuooi",
     "basis": {
      "kr": "2026-12-08",
      "us": "2026-12-07"
     }
    }
   }
  },
  "inputs": {
   "market": "z7rto5",
   "indexNotes": "a5p0bt"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market",
   "topPicks"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름 점수가 5년 하위 13%로 빠지는 중이고 연준 인상이 #4q86ny",
   "indexNotes": "하락세 — 일봉 구름 아래·전환선<기준선이고 RSI 50.6, MACD는#1g2yc4x",
   "market": "미국은 AI주·반도체 불안에 나스닥이 1.49% 내렸고, 한국은 장 초반#8lwp7k",
   "topPicks": "주식 수를 연 2.9% 줄이고 증권사 예상 이익 성장 +17.9%로 성장#1uhuooi"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 283796,
   "output": 15302,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.441
  }
 }
};
