// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-09T07:07:57.558Z",
  "model": "claude-sonnet-5-5",
  "ok": true,
  "pending": 1,
  "judged": 1,
  "items": [
   {
    "g": "korea|core",
    "t": "402340",
    "name": "SK스퀘어",
    "verdict": "형식"
   }
  ],
  "usage": {
   "calls": 2,
   "input": 26962,
   "output": 1434,
   "cacheRead": 0,
   "searches": 3,
   "usd": 0.068
  }
 },
 "news": {
  "at": "2026-12-09T07:12:00.711Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 98,
  "fetched": 98,
  "called": 47,
  "lines": 71,
  "usage": {
   "calls": 47,
   "input": 89447,
   "output": 3083,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.01
  }
 },
 "daily": {
  "at": "2026-12-09T07:09:44.298Z",
  "T": "2026-12-09",
  "basis": {
   "kr": "2026-12-09",
   "us": "2026-12-08"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-09T07:12:00.620Z",
   "basis": {
    "kr": "2026-12-09",
    "us": "2026-12-08"
   },
   "items": {
    "market": {
     "sig": "미국은 12/8 기술주 반등으로 나스닥 +0.84%, 다우 +0.63%로#ilr761",
     "basis": {
      "kr": "2026-12-09",
      "us": "2026-12-08"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름 점수가 5년 하위 13%에 연준 인상이 이어질 것으로 #8677ob",
     "basis": {
      "kr": "2026-12-09",
      "us": "2026-12-08"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일봉 구름 아래·전환선<기준선이고 머리 위 매물이 78%다. #1nrxsx5",
     "basis": {
      "kr": "2026-12-09",
      "us": "2026-12-08"
     }
    },
    "topPicks": {
     "sig": "3년 매출 연 20.7% 성장과 3분기 영업이익 33.9% 증가로 성장 #n3jk2t",
     "basis": {
      "kr": "2026-12-09",
      "us": "2026-12-08"
     }
    }
   }
  },
  "inputs": {
   "market": "gi4h3h",
   "indexNotes": "e4j4wx"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market",
   "topPicks"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름 점수가 5년 하위 13%에 연준 인상이 이어질 것으로 #8677ob",
   "indexNotes": "하락세 — 일봉 구름 아래·전환선<기준선이고 머리 위 매물이 78%다. #1nrxsx5",
   "market": "미국은 12/8 기술주 반등으로 나스닥 +0.84%, 다우 +0.63%로#ilr761",
   "topPicks": "3년 매출 연 20.7% 성장과 3분기 영업이익 33.9% 증가로 성장 #n3jk2t"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 228692,
   "output": 14547,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.206
  }
 }
};
