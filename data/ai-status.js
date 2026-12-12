// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-11T23:59:52.702Z",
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
  "at": "2026-12-12T00:03:53.247Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 99,
  "fetched": 99,
  "called": 82,
  "lines": 75,
  "usage": {
   "calls": 82,
   "input": 126521,
   "output": 5639,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.015
  }
 },
 "daily": {
  "at": "2026-12-12T00:01:17.336Z",
  "T": "2026-12-11",
  "basis": {
   "kr": "2026-12-11",
   "us": "2026-12-11"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-12T00:03:53.171Z",
   "basis": {
    "kr": "2026-12-11",
    "us": "2026-12-11"
   },
   "items": {
    "market": {
     "sig": "미국 연준의 추가 긴축 우려와 AI 데이터센터 자금 조달 불안이 겹친 한#9njzmr",
     "basis": {
      "kr": "2026-12-11",
      "us": "2026-12-11"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름이 5년 하위 12%로 빠지는 가운데 1월 추가 인상이 #39iefw",
     "basis": {
      "kr": "2026-12-11",
      "us": "2026-12-11"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일봉 구름 아래·음운, 머리위 매물 85%로 위쪽에 거래가 몰#q26x2b",
     "basis": {
      "kr": "2026-12-11",
      "us": "2026-12-11"
     }
    },
    "topPicks": {
     "sig": "흑자·희석 없음 등 건강 조건을 통과했고, 증권사 예상 이익 성장 +17#17xnd0c",
     "basis": {
      "kr": "2026-12-11",
      "us": "2026-12-10"
     }
    }
   }
  },
  "inputs": {
   "market": "6uebms",
   "indexNotes": "1t5owso"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름이 5년 하위 12%로 빠지는 가운데 1월 추가 인상이 #39iefw",
   "indexNotes": "하락세 — 일봉 구름 아래·음운, 머리위 매물 85%로 위쪽에 거래가 몰#q26x2b",
   "market": "미국 연준의 추가 긴축 우려와 AI 데이터센터 자금 조달 불안이 겹친 한#9njzmr",
   "topPicks": "흑자·희석 없음 등 건강 조건을 통과했고, 증권사 예상 이익 성장 +17#10n796t"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 200175,
   "output": 14981,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.1
  },
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes"
 }
};
