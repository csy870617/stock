// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-16T09:17:15.768Z",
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
  "at": "2026-12-16T09:22:38.707Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 98,
  "fetched": 98,
  "called": 57,
  "lines": 77,
  "usage": {
   "calls": 57,
   "input": 107108,
   "output": 4117,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.013
  }
 },
 "daily": {
  "at": "2026-12-16T09:18:50.698Z",
  "T": "2026-12-16",
  "basis": {
   "kr": "2026-12-16",
   "us": "2026-12-15"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-16T09:22:38.602Z",
   "basis": {
    "kr": "2026-12-16",
    "us": "2026-12-15"
   },
   "items": {
    "market": {
     "sig": "미국은 근원 생산자물가 상회와 2027년 추가 금리 인상 우려로 다우가 #kigor7",
     "basis": {
      "kr": "2026-12-16",
      "us": "2026-12-15"
     }
    },
    "liquidity": {
     "sig": "미국은 흐름 점수 5년 하위 10%에 신용 경고 2개, 한국은 예탁금·신#11hum18",
     "basis": {
      "kr": "2026-12-16",
      "us": "2026-12-15"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일봉 구름 아래지만 전환선>기준선·MACD 시그널 상회로 반등#15gibvc",
     "basis": {
      "kr": "2026-12-16",
      "us": "2026-12-15"
     }
    },
    "topPicks": {
     "sig": "건강 조건을 통과했고 3년 매출 연평균 20.7% 성장으로 성장 점수가 #2s5452",
     "basis": {
      "kr": "2026-12-16",
      "us": "2026-12-15"
     }
    }
   }
  },
  "inputs": {
   "market": "acbi71",
   "indexNotes": "8pksyz"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market",
   "topPicks"
  ],
  "sig": {
   "liquidity": "미국은 흐름 점수 5년 하위 10%에 신용 경고 2개, 한국은 예탁금·신#11hum18",
   "indexNotes": "하락세 — 일봉 구름 아래지만 전환선>기준선·MACD 시그널 상회로 반등#15gibvc",
   "market": "미국은 근원 생산자물가 상회와 2027년 추가 금리 인상 우려로 다우가 #kigor7",
   "topPicks": "건강 조건을 통과했고 3년 매출 연평균 20.7% 성장으로 성장 점수가 #2s5452"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 213351,
   "output": 15523,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.164
  }
 }
};
