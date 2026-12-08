// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-08T21:31:53.077Z",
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
  "at": "2026-12-08T21:36:07.123Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 98,
  "fetched": 98,
  "called": 85,
  "lines": 73,
  "usage": {
   "calls": 85,
   "input": 131256,
   "output": 7652,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.017
  }
 },
 "daily": {
  "at": "2026-12-08T21:33:34.861Z",
  "T": "2026-12-08",
  "basis": {
   "kr": "2026-12-08",
   "us": "2026-12-07"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-08T21:36:07.014Z",
   "basis": {
    "kr": "2026-12-08",
    "us": "2026-12-07"
   },
   "items": {
    "market": {
     "sig": "미국은 테슬라·엔비디아 급락과 FOMC 경계로 나스닥이 1.49% 내렸고#o6cxhv",
     "basis": {
      "kr": "2026-12-08",
      "us": "2026-12-07"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름 점수가 5년 하위 13%이고 연준 인상이 이어질 것으로#km0elw",
     "basis": {
      "kr": "2026-12-08",
      "us": "2026-12-07"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일봉 구름 아래·전환선<기준선이며, 종가가 저항 5,332 바#1jmvg48",
     "basis": {
      "kr": "2026-12-08",
      "us": "2026-12-07"
     }
    },
    "topPicks": {
     "sig": "성장 점수가 만점인 종목으로, 3년 매출이 연 20.7% 늘고 9월 분기#ml3oxc",
     "basis": {
      "kr": "2026-12-08",
      "us": "2026-12-07"
     }
    }
   }
  },
  "inputs": {
   "market": "uv8msn",
   "indexNotes": "chs4pr"
  },
  "wrote": [
   "liquidity",
   "topPicks"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름 점수가 5년 하위 13%이고 연준 인상이 이어질 것으로#km0elw",
   "indexNotes": "하락세 — 일봉 구름 아래·전환선<기준선이며, 종가가 저항 5,332 바#1wuitsb",
   "market": "미국은 테슬라·엔비디아 급락과 FOMC 경계로 나스닥이 1.49% 내렸고#yy2bxd",
   "topPicks": "성장 점수가 만점인 종목으로, 3년 매출이 연 20.7% 늘고 9월 분기#ml3oxc"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 295652,
   "output": 15468,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.492
  }
 }
};
