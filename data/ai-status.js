// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-16T02:43:15.790Z",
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
  "at": "2026-12-16T02:47:39.392Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 98,
  "fetched": 98,
  "called": 86,
  "lines": 72,
  "usage": {
   "calls": 86,
   "input": 134132,
   "output": 5583,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.016
  }
 },
 "daily": {
  "at": "2026-12-16T02:44:28.511Z",
  "T": "2026-12-15",
  "basis": {
   "kr": "2026-12-15",
   "us": "2026-12-15"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-16T02:47:39.312Z",
   "basis": {
    "kr": "2026-12-15",
    "us": "2026-12-15"
   },
   "items": {
    "market": {
     "sig": "미국은 AI 수익성·인플레이션·금리 우려가 겹치며 이틀째 하락해 다우가 #1tc0z95",
     "basis": {
      "kr": "2026-12-15",
      "us": "2026-12-15"
     }
    },
    "liquidity": {
     "sig": "두 나라 모두 돈이 빠지는 국면이다 — 미국은 흐름 점수가 5년 하위 5#ev5trb",
     "basis": {
      "kr": "2026-12-15",
      "us": "2026-12-15"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일봉 구름 아래·음운이지만 전환>기준, MACD 시그널 상회,#13r7r5n",
     "basis": {
      "kr": "2026-12-15",
      "us": "2026-12-15"
     }
    },
    "topPicks": {
     "sig": "주식 수를 연 2.9% 줄이고 배당을 이어가는 주주환원에 증권사 예상 이#14q7fkv",
     "basis": {
      "kr": "2026-12-15",
      "us": "2026-12-14"
     }
    }
   }
  },
  "inputs": {
   "market": "1n4i8mo",
   "indexNotes": "10co3wc"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "두 나라 모두 돈이 빠지는 국면이다 — 미국은 흐름 점수가 5년 하위 5#ev5trb",
   "indexNotes": "하락세 — 일봉 구름 아래·음운이지만 전환>기준, MACD 시그널 상회,#13r7r5n",
   "market": "미국은 AI 수익성·인플레이션·금리 우려가 겹치며 이틀째 하락해 다우가 #1tc0z95",
   "topPicks": "주식 수를 연 2.9% 줄이고 배당을 이어가는 주주환원에 증권사 예상 이#14zuv06"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 315060,
   "output": 17226,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.605
  },
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes"
 }
};
