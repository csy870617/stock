// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2027-01-01T01:33:58.931Z",
  "model": "claude-sonnet-5-6",
  "ok": true,
  "pending": 1,
  "judged": 1,
  "items": [
   {
    "g": "us|growth",
    "t": "MU",
    "name": "마이크론 테크놀로지",
    "verdict": "실질"
   }
  ],
  "usage": {
   "calls": 2,
   "input": 119550,
   "output": 4805,
   "cacheRead": 0,
   "searches": 3,
   "usd": 0.287
  }
 },
 "news": {
  "at": "2027-01-01T01:39:12.158Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 102,
  "fetched": 102,
  "called": 70,
  "lines": 69,
  "usage": {
   "calls": 70,
   "input": 117884,
   "output": 5230,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.014
  }
 },
 "daily": {
  "at": "2027-01-01T01:36:22.915Z",
  "T": "2026-12-31",
  "basis": {
   "kr": "2026-12-30",
   "us": "2026-12-31"
  },
  "model": "claude-opus-5-6",
  "ok": true,
  "seen": {
   "at": "2027-01-01T01:39:12.056Z",
   "basis": {
    "kr": "2026-12-30",
    "us": "2026-12-31"
   },
   "items": {
    "market": {
     "sig": "미국과 한국 증시 모두 약세로 2026년을 마쳤다. 나스닥은 12월 31#1teamkn",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-31"
     }
    },
    "liquidity": {
     "sig": "두 나라 모두 단기 유동성은 위축 쪽이고, 중기 흐름 점수는 최근 5년의#pbty07",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-31"
     }
    },
    "indexNotes": {
     "sig": "횡보. 구름 아래에 있고 RSI 48.5로 중립이며 MACD는 시그널을 #1hf2ba",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-31"
     }
    },
    "topPicks": {
     "sig": "건강 조건을 통과했고 증권사 예상 이익 성장 +18.6%로 성장 쪽 점수#128q4s7",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-31"
     }
    }
   }
  },
  "inputs": {
   "market": "1k5hqib",
   "indexNotes": "w3i5cd"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market",
   "topPicks"
  ],
  "sig": {
   "liquidity": "두 나라 모두 단기 유동성은 위축 쪽이고, 중기 흐름 점수는 최근 5년의#pbty07",
   "indexNotes": "횡보. 구름 아래에 있고 RSI 48.5로 중립이며 MACD는 시그널을 #1hf2ba",
   "market": "미국과 한국 증시 모두 약세로 2026년을 마쳤다. 나스닥은 12월 31#1teamkn",
   "topPicks": "건강 조건을 통과했고 증권사 예상 이익 성장 +18.6%로 성장 쪽 점수#128q4s7"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 285249,
   "output": 13541,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.412
  }
 }
};
