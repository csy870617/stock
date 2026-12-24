// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-24T14:24:08.491Z",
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
  "at": "2026-12-24T14:25:33.954Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 101,
  "fetched": 101,
  "called": 79,
  "lines": 65,
  "usage": {
   "calls": 79,
   "input": 131878,
   "output": 5267,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.016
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
   "at": "2026-12-24T14:25:33.875Z",
   "basis": {
    "kr": "2026-12-24",
    "us": "2026-12-23"
   },
   "items": {
    "market": {
     "sig": "12/24 코스피는 기관의 1조5,420억원 순매수에 5,246.43(+#16poc8",
     "basis": {
      "kr": "2026-12-24",
      "us": "2026-12-23"
     }
    },
    "liquidity": {
     "sig": "미국은 돈이 빠지는 국면에 신용 경고 2/4가 켜져 있고, 한국은 예탁금#at9wnj",
     "basis": {
      "kr": "2026-12-24",
      "us": "2026-12-23"
     }
    },
    "indexNotes": {
     "sig": "횡보 — 일봉 구름 아래, 머리위 매물 80%(POC 5,666)다. R#1iqrpgl",
     "basis": {
      "kr": "2026-12-24",
      "us": "2026-12-23"
     }
    },
    "topPicks": {
     "sig": "주식 수를 연 2.9% 줄이고 배당을 이어가는 주주환원에 증권사 예상 이#19fdm8u",
     "basis": {
      "kr": "2026-12-24",
      "us": "2026-12-23"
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
  },
  "checkedAt": "2026-12-24T14:25:33.875Z",
  "skipped": "오늘(2026-12-24) 몫이 이미 최신 — 루틴 세션이 작성"
 }
};
