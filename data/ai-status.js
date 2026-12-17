// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-17T01:34:48.172Z",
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
  "at": "2026-12-17T01:39:15.629Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 99,
  "fetched": 99,
  "called": 86,
  "lines": 80,
  "usage": {
   "calls": 86,
   "input": 134361,
   "output": 5948,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.016
  }
 },
 "daily": {
  "at": "2026-12-17T01:36:19.048Z",
  "T": "2026-12-16",
  "basis": {
   "kr": "2026-12-16",
   "us": "2026-12-16"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-17T01:39:15.537Z",
   "basis": {
    "kr": "2026-12-16",
    "us": "2026-12-16"
   },
   "items": {
    "market": {
     "sig": "12/16 미국과 한국 증시는 반도체를 중심으로 반등했다. 나스닥은 +1#hijtd2",
     "basis": {
      "kr": "2026-12-16",
      "us": "2026-12-16"
     }
    },
    "liquidity": {
     "sig": "미국과 한국 모두 돈이 빠지는 국면이다. 미국은 신용 경고와 연준 추가 #ain3y3",
     "basis": {
      "kr": "2026-12-16",
      "us": "2026-12-16"
     }
    },
    "indexNotes": {
     "sig": "하락세다. 일봉 구름 아래에 있고 위쪽 매물이 86%다. 다만 전환선이 #1pevg5q",
     "basis": {
      "kr": "2026-12-16",
      "us": "2026-12-16"
     }
    },
    "topPicks": {
     "sig": "3년 매출 연 +20.7%와 3분기 영업이익 +33.9%로 성장 쪽 만점#xcf70b",
     "basis": {
      "kr": "2026-12-16",
      "us": "2026-12-15"
     }
    }
   }
  },
  "inputs": {
   "market": "bqvw7o",
   "indexNotes": "4tjyyk"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "미국과 한국 모두 돈이 빠지는 국면이다. 미국은 신용 경고와 연준 추가 #ain3y3",
   "indexNotes": "하락세다. 일봉 구름 아래에 있고 위쪽 매물이 86%다. 다만 전환선이 #1pevg5q",
   "market": "12/16 미국과 한국 증시는 반도체를 중심으로 반등했다. 나스닥은 +1#hijtd2",
   "topPicks": "건강 조건을 통과했고 3년 매출 연평균 20.7% 성장으로 성장 점수가 #2s5452"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 412939,
   "output": 16338,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.979
  },
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes"
 }
};
