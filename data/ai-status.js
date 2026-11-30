// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-11-30T22:44:20.457Z",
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
  "at": "2026-11-30T22:48:06.170Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 100,
  "fetched": 100,
  "called": 56,
  "lines": 61,
  "usage": {
   "calls": 56,
   "input": 94259,
   "output": 3521,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.011
  }
 },
 "daily": {
  "at": "2026-11-30T22:45:51.516Z",
  "T": "2026-11-30",
  "basis": {
   "kr": "2026-11-30",
   "us": "2026-11-30"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-11-30T22:48:06.068Z",
   "basis": {
    "kr": "2026-11-30",
    "us": "2026-11-30"
   },
   "items": {
    "market": {
     "sig": "11/30 코스피는 증안펀드 가동으로 6.21% 폭등했고, 나스닥은 AI#47fjsj",
     "basis": {
      "kr": "2026-11-30",
      "us": "2026-11-30"
     }
    },
    "liquidity": {
     "sig": "두 나라 모두 단기 유동성은 부정이다. 미국은 돈의 흐름이 5년 하위 1#tjzzs8",
     "basis": {
      "kr": "2026-11-30",
      "us": "2026-11-30"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일목 구름 아래, 전환선<기준선이고 머리 위 매물이 79%이며#1objq7u",
     "basis": {
      "kr": "2026-11-30",
      "us": "2026-11-30"
     }
    },
    "topPicks": {
     "sig": "주식 수를 연 2.9% 줄이고 배당을 이어 가는 주주환원 쪽과 예상 이익#rjzyui",
     "basis": {
      "kr": "2026-11-30",
      "us": "2026-11-27"
     }
    }
   }
  },
  "inputs": {
   "market": "4znq30",
   "indexNotes": "1ic5z7e"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "두 나라 모두 단기 유동성은 부정이다. 미국은 돈의 흐름이 5년 하위 1#tjzzs8",
   "indexNotes": "하락세 — 일목 구름 아래, 전환선<기준선이고 머리 위 매물이 79%이며#1objq7u",
   "market": "11/30 코스피는 증안펀드 가동으로 6.21% 폭등했고, 나스닥은 AI#47fjsj",
   "topPicks": "주식 수를 연 2.9% 줄이고 배당을 이어 가는 주주환원 쪽과 예상 이익#lnh1tv"
  },
  "sources": 35,
  "usage": {
   "calls": 2,
   "input": 144494,
   "output": 13499,
   "cacheRead": 0,
   "searches": 6,
   "usd": 0.848
  },
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes"
 }
};
