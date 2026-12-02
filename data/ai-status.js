// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-02T21:39:09.636Z",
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
  "at": "2026-12-02T21:40:38.735Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 99,
  "fetched": 99,
  "called": 73,
  "lines": 79,
  "usage": {
   "calls": 73,
   "input": 114344,
   "output": 4648,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.014
  }
 },
 "daily": {
  "at": "2026-12-02T07:06:47.702Z",
  "T": "2026-12-02",
  "basis": {
   "kr": "2026-12-02",
   "us": "2026-12-01"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-02T21:40:38.658Z",
   "basis": {
    "kr": "2026-12-02",
    "us": "2026-12-01"
   },
   "items": {
    "market": {
     "sig": "미국은 AI 관련주 매수세 복귀로 나스닥이 1.31% 올랐고, 코스피는 #1xk3emj",
     "basis": {
      "kr": "2026-12-02",
      "us": "2026-12-01"
     }
    },
    "liquidity": {
     "sig": "두 나라 모두 단기 유동성은 부정이다 — 미국은 돈의 흐름이 5년 하위 #iduw0w",
     "basis": {
      "kr": "2026-12-02",
      "us": "2026-12-01"
     }
    },
    "indexNotes": {
     "sig": "하락세 속 반등 시도 — 구름 아래·전환선<기준선이고 MACD가 시그널 #1y5omcj",
     "basis": {
      "kr": "2026-12-02",
      "us": "2026-12-01"
     }
    },
    "topPicks": {
     "sig": "주식 수를 연 2.9% 줄이고 배당을 이어 가는 주주환원 쪽과 증권사 예#ikz18x",
     "basis": {
      "kr": "2026-12-02",
      "us": "2026-12-01"
     }
    }
   }
  },
  "inputs": {
   "market": "1mtpfnu",
   "indexNotes": "121cb8o"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market",
   "topPicks"
  ],
  "sig": {
   "liquidity": "두 나라 모두 단기 유동성은 부정이다 — 미국은 돈의 흐름이 5년 하위 #iduw0w",
   "indexNotes": "하락세 속 반등 시도 — 구름 아래·전환선<기준선이고 MACD가 시그널 #1rox9gm",
   "market": "미국은 AI 관련주 매수세 복귀로 나스닥이 1.31% 올랐고, 코스피는 #vxoncp",
   "topPicks": "주식 수를 연 2.9% 줄이고 배당을 이어 가는 주주환원 쪽과 증권사 예#ymdjsv"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 323300,
   "output": 15497,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.603
  },
  "checkedAt": "2026-12-02T21:40:38.658Z",
  "skipped": "오늘(2026-12-02) 몫이 이미 최신 — AI 작성분 유지"
 }
};
