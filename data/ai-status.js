// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-29T17:13:35.328Z",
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
  "at": "2026-12-29T17:15:21.628Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 102,
  "fetched": 102,
  "called": 74,
  "lines": 64,
  "usage": {
   "calls": 74,
   "input": 115882,
   "output": 4442,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.014
  }
 },
 "daily": {
  "at": "2026-12-29T07:12:40.775Z",
  "T": "2026-12-29",
  "basis": {
   "kr": "2026-12-29",
   "us": "2026-12-28"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-29T17:15:21.504Z",
   "basis": {
    "kr": "2026-12-29",
    "us": "2026-12-28"
   },
   "items": {
    "market": {
     "sig": "미국 증시는 쿠바 공습과 1월 1일 대중 반도체 수출규제 시행을 앞둔 경#1t93g5j",
     "basis": {
      "kr": "2026-12-29",
      "us": "2026-12-28"
     }
    },
    "liquidity": {
     "sig": "미국은 신용 경고 2/4와 1월 금리 인상 기대, 한국은 예탁금·신용융자#hl0qzn",
     "basis": {
      "kr": "2026-12-29",
      "us": "2026-12-28"
     }
    },
    "indexNotes": {
     "sig": "횡보 — 일봉 구름 아래·전환선<기준선이나 MACD가 시그널을 상회하고 #19ndpgd",
     "basis": {
      "kr": "2026-12-29",
      "us": "2026-12-28"
     }
    },
    "topPicks": {
     "sig": "주식 수를 연 2.9% 줄이고 배당을 이어 온 주주환원 쪽과 증권사 예상#18l07gj",
     "basis": {
      "kr": "2026-12-29",
      "us": "2026-12-28"
     }
    }
   }
  },
  "inputs": {
   "market": "16pqot2",
   "indexNotes": "fbvqxq"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market",
   "topPicks"
  ],
  "sig": {
   "liquidity": "미국은 신용 경고 2/4와 1월 금리 인상 기대, 한국은 예탁금·신용융자#leai5p",
   "indexNotes": "횡보 — 일봉 구름 아래·전환선<기준선이나 MACD가 시그널을 상회하고 #zioevw",
   "market": "미국 증시는 쿠바 공습과 1월 1일 대중 반도체 수출규제 시행을 앞둔 경#1jlorrm",
   "topPicks": "주식 수를 연 2.9% 줄이고 배당을 이어 온 주주환원 쪽과 증권사 예상#18l07gj"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 502621,
   "output": 16999,
   "cacheRead": 0,
   "searches": 6,
   "usd": 2.35
  },
  "checkedAt": "2026-12-29T17:15:21.504Z",
  "skipped": "오늘(2026-12-29) 몫이 이미 최신 — AI 작성분 유지"
 }
};
