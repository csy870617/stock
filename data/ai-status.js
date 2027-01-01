// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2027-01-01T15:20:50.966Z",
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
  "at": "2027-01-01T15:22:42.021Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 102,
  "fetched": 102,
  "called": 58,
  "lines": 61,
  "usage": {
   "calls": 58,
   "input": 90446,
   "output": 3115,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.011
  }
 },
 "daily": {
  "at": "2027-01-01T07:00:06.148Z",
  "T": "2026-12-31",
  "basis": {
   "kr": "2026-12-30",
   "us": "2026-12-31"
  },
  "model": "claude-opus-5-6",
  "ok": true,
  "seen": {
   "at": "2027-01-01T15:22:41.925Z",
   "basis": {
    "kr": "2026-12-30",
    "us": "2026-12-31"
   },
   "items": {
    "market": {
     "sig": "미국과 한국 모두 대형 기술주 약세 속에 2026년 거래를 마쳤다. 나스#phztuk",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-31"
     }
    },
    "liquidity": {
     "sig": "두 나라 모두 단기 유동성은 위축 쪽이고, 중기 흐름 점수는 최근 5년의#1fec6pt",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-31"
     }
    },
    "indexNotes": {
     "sig": "횡보. 일목균형표 구름 아래이고 RSI는 48.5, MACD는 시그널을 #8zcecb",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-31"
     }
    },
    "topPicks": {
     "sig": "흑자와 희석 없음 등 건강 조건을 통과했고, 증권사 예상 이익 성장 18#1ob6tzu",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-31"
     }
    }
   }
  },
  "inputs": {
   "market": "1k5hqib",
   "indexNotes": "pirpe1"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market",
   "topPicks"
  ],
  "sig": {
   "liquidity": "두 나라 모두 단기 유동성은 위축 쪽이고, 중기 흐름 점수는 최근 5년의#1fec6pt",
   "indexNotes": "횡보. 일목균형표 구름 아래이고 RSI는 48.5, MACD는 시그널을 #8zcecb",
   "market": "미국과 한국 모두 대형 기술주 약세 속에 2026년 거래를 마쳤다. 나스#phztuk",
   "topPicks": "흑자와 희석 없음 등 건강 조건을 통과했고, 증권사 예상 이익 성장 18#1ob6tzu"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 335280,
   "output": 15019,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.642
  },
  "checkedAt": "2027-01-01T15:22:41.924Z",
  "skipped": "오늘(2026-12-31) 몫이 이미 최신 — AI 작성분 유지"
 }
};
