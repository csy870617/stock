// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-11T10:29:39.335Z",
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
  "at": "2026-12-11T10:30:57.556Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 99,
  "fetched": 99,
  "called": 68,
  "lines": 75,
  "usage": {
   "calls": 68,
   "input": 119942,
   "output": 4894,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.014
  }
 },
 "daily": {
  "at": "2026-12-10T23:35:02.684Z",
  "T": "2026-12-10",
  "basis": {
   "kr": "2026-12-10",
   "us": "2026-12-10"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-11T10:30:57.429Z",
   "basis": {
    "kr": "2026-12-11",
    "us": "2026-12-10"
   },
   "items": {
    "market": {
     "sig": "미국 증시가 12/10 AI 인프라 자금 조달 우려와 연준 추가 인상 경#otvoc7",
     "basis": {
      "kr": "2026-12-11",
      "us": "2026-12-10"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름이 5년 하위 15%로 빠지는 가운데 AI 자금 조달 우#1silly9",
     "basis": {
      "kr": "2026-12-11",
      "us": "2026-12-10"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 매도 사이드카 속에 5.36% 내려 구름 아래로 밀렸고 RSI#1niufrn",
     "basis": {
      "kr": "2026-12-11",
      "us": "2026-12-10"
     }
    },
    "topPicks": {
     "sig": "건강 조건을 통과했고, 3년 매출 연 +20.7%와 3분기 영업이익 +3#i669nk",
     "basis": {
      "kr": "2026-12-11",
      "us": "2026-12-10"
     }
    }
   }
  },
  "inputs": {
   "market": "u07yw0",
   "indexNotes": "bnyhxi"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름이 5년 하위 13%까지 빠졌고 한국은 예탁금·신용융자가#ipsgnf",
   "indexNotes": "하락세 — 구름 아래지만 MACD가 시그널을 웃돌고 RSI 51.4 중립#67ssyz",
   "market": "12/10 미국 3대 지수가 3% 안팎 급락해 연준의 추가 인상 부담이 #j0dt5n",
   "topPicks": "흑자·희석 없음 등 건강 조건을 통과했고, 증권사 예상 이익 성장 +17#10n796t"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 449040,
   "output": 14146,
   "cacheRead": 0,
   "searches": 6,
   "usd": 2.079
  },
  "checkedAt": "2026-12-11T10:30:57.429Z",
  "skipped": "오늘(2026-12-11) 몫이 이미 최신 — 루틴 세션이 작성"
 }
};
