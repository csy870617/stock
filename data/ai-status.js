// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-10T08:57:08.946Z",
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
  "at": "2026-12-10T09:01:36.140Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 98,
  "fetched": 98,
  "called": 73,
  "lines": 74,
  "usage": {
   "calls": 73,
   "input": 122081,
   "output": 4530,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.014
  }
 },
 "daily": {
  "at": "2026-12-10T08:58:40.041Z",
  "T": "2026-12-10",
  "basis": {
   "kr": "2026-12-10",
   "us": "2026-12-09"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-10T09:01:36.004Z",
   "basis": {
    "kr": "2026-12-10",
    "us": "2026-12-09"
   },
   "items": {
    "market": {
     "sig": "연준이 12/9 기준금리를 25bp 올려 4.00~4.25%로 만들었지만#1ijamht",
     "basis": {
      "kr": "2026-12-10",
      "us": "2026-12-09"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름이 5년 하위 17%로 빠지는 중이고 연준이 추가 인상을#1mag1cd",
     "basis": {
      "kr": "2026-12-10",
      "us": "2026-12-09"
     }
    },
    "indexNotes": {
     "sig": "횡보 — 일봉 구름 아래이나 전환>기준이고 RSI 51.4, MACD는 #1hbsreg",
     "basis": {
      "kr": "2026-12-10",
      "us": "2026-12-09"
     }
    },
    "topPicks": {
     "sig": "흑자·희석 없음 등 건강 조건을 통과했고, 증권사 예상 이익 성장 +17#10n796t",
     "basis": {
      "kr": "2026-12-10",
      "us": "2026-12-09"
     }
    }
   }
  },
  "inputs": {
   "market": "ne9i2r",
   "indexNotes": "1kxwlkj"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market",
   "topPicks"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름이 5년 하위 17%로 빠지는 중이고 연준이 추가 인상을#1mag1cd",
   "indexNotes": "횡보 — 일봉 구름 아래이나 전환>기준이고 RSI 51.4, MACD는 #1hbsreg",
   "market": "연준이 12/9 기준금리를 25bp 올려 4.00~4.25%로 만들었지만#1ijamht",
   "topPicks": "흑자·희석 없음 등 건강 조건을 통과했고, 증권사 예상 이익 성장 +17#10n796t"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 633601,
   "output": 15832,
   "cacheRead": 0,
   "searches": 6,
   "usd": 2.851
  }
 }
};
