// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-18T23:55:42.483Z",
  "model": "claude-sonnet-5-5",
  "ok": true,
  "pending": 1,
  "judged": 1,
  "items": [
   {
    "g": "korea|value",
    "t": "066570",
    "name": "LG전자",
    "verdict": "형식"
   }
  ],
  "usage": {
   "calls": 2,
   "input": 28451,
   "output": 1422,
   "cacheRead": 0,
   "searches": 3,
   "usd": 0.071
  }
 },
 "news": {
  "at": "2026-12-19T00:00:13.942Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 99,
  "fetched": 99,
  "called": 79,
  "lines": 74,
  "usage": {
   "calls": 79,
   "input": 121346,
   "output": 5650,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.015
  }
 },
 "daily": {
  "at": "2026-12-18T23:57:28.277Z",
  "T": "2026-12-18",
  "basis": {
   "kr": "2026-12-18",
   "us": "2026-12-18"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-19T00:00:13.839Z",
   "basis": {
    "kr": "2026-12-18",
    "us": "2026-12-18"
   },
   "items": {
    "market": {
     "sig": "미국은 AI 매수세로 3거래일 연속 크게 올랐지만, 한국은 마이크론 가이#1pjh1yi",
     "basis": {
      "kr": "2026-12-18",
      "us": "2026-12-18"
     }
    },
    "liquidity": {
     "sig": "미국은 연준 추가 인상 기대와 달러 강세로, 한국은 예탁금·신용융자 급감#y4w2vx",
     "basis": {
      "kr": "2026-12-18",
      "us": "2026-12-18"
     }
    },
    "indexNotes": {
     "sig": "하락세. 일봉 구름 아래에 머리 위 매물이 83%이고, 거래가 몰린 가격#10v0xr0",
     "basis": {
      "kr": "2026-12-18",
      "us": "2026-12-18"
     }
    },
    "topPicks": {
     "sig": "3년 매출 연 +20.7%와 3분기 영업이익 +33.9%로 성장 쪽 만점#1clae5z",
     "basis": {
      "kr": "2026-12-17",
      "us": "2026-12-16"
     }
    }
   }
  },
  "inputs": {
   "market": "1e5qc28",
   "indexNotes": "12qu6gk"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "미국은 연준 추가 인상 기대와 달러 강세로, 한국은 예탁금·신용융자 급감#y4w2vx",
   "indexNotes": "하락세. 일봉 구름 아래에 머리 위 매물이 83%이고, 거래가 몰린 가격#10v0xr0",
   "market": "미국은 AI 매수세로 3거래일 연속 크게 올랐지만, 한국은 마이크론 가이#1pjh1yi",
   "topPicks": "건강 조건을 통과했고 3년 매출 연평균 20.7% 성장으로 성장 점수가 #2s5452"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 465959,
   "output": 15595,
   "cacheRead": 0,
   "searches": 6,
   "usd": 2.176
  },
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes"
 }
};
