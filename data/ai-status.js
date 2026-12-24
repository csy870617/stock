// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-24T00:34:49.486Z",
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
  "at": "2026-12-24T00:38:40.070Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 101,
  "fetched": 101,
  "called": 79,
  "lines": 75,
  "usage": {
   "calls": 79,
   "input": 129191,
   "output": 5067,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.015
  }
 },
 "daily": {
  "at": "2026-12-24T00:36:13.894Z",
  "T": "2026-12-23",
  "basis": {
   "kr": "2026-12-23",
   "us": "2026-12-23"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-24T00:38:39.989Z",
   "basis": {
    "kr": "2026-12-23",
    "us": "2026-12-23"
   },
   "items": {
    "market": {
     "sig": "12/23 미국은 반도체 반등과 미·중 무역휴전 연장 발표로 나스닥 +1#p68p7l",
     "basis": {
      "kr": "2026-12-23",
      "us": "2026-12-23"
     }
    },
    "liquidity": {
     "sig": "미국은 돈이 빠지는 국면에 신용 경고 2/4가 켜져 있고, 한국은 예탁금#1lacw0u",
     "basis": {
      "kr": "2026-12-23",
      "us": "2026-12-23"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일봉 구름 아래, 머리위 매물 81%(POC 5,666)다. #1qvh3r6",
     "basis": {
      "kr": "2026-12-23",
      "us": "2026-12-23"
     }
    },
    "topPicks": {
     "sig": "3년 매출 연 +20.7%와 3분기 영업이익 +33.9%로 성장 쪽 만점#1tdltk8",
     "basis": {
      "kr": "2026-12-23",
      "us": "2026-12-22"
     }
    }
   }
  },
  "inputs": {
   "market": "4ora54",
   "indexNotes": "hi74bw"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "미국은 돈이 빠지는 국면에 신용 경고 2/4가 켜져 있고, 한국은 예탁금#1lacw0u",
   "indexNotes": "하락세 — 일봉 구름 아래, 머리위 매물 81%(POC 5,666)다. #1qvh3r6",
   "market": "12/23 미국은 반도체 반등과 미·중 무역휴전 연장 발표로 나스닥 +1#p68p7l",
   "topPicks": "건강 조건을 통과했고 3년 매출 연평균 20.7% 성장으로 성장 점수가 #2s5452"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 282039,
   "output": 15151,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.431
  }
 }
};
