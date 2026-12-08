// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-08T07:53:26.614Z",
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
  "at": "2026-12-08T07:57:36.402Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 96,
  "fetched": 96,
  "called": 38,
  "lines": 63,
  "usage": {
   "calls": 38,
   "input": 75994,
   "output": 2645,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.009
  }
 },
 "daily": {
  "at": "2026-12-08T07:54:55.358Z",
  "T": "2026-12-08",
  "basis": {
   "kr": "2026-12-08",
   "us": "2026-12-07"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-08T07:57:36.272Z",
   "basis": {
    "kr": "2026-12-08",
    "us": "2026-12-07"
   },
   "items": {
    "market": {
     "sig": "미국은 테슬라·엔비디아 급락과 FOMC 경계로 나스닥이 1.49% 내렸고#yy2bxd",
     "basis": {
      "kr": "2026-12-08",
      "us": "2026-12-07"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름 점수가 5년 하위 13%이고 연준 인상이 이어질 것으로#1w8xo19",
     "basis": {
      "kr": "2026-12-08",
      "us": "2026-12-07"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일봉 구름 아래·전환선<기준선이며, 종가가 저항 5,332 바#1wuitsb",
     "basis": {
      "kr": "2026-12-08",
      "us": "2026-12-07"
     }
    },
    "topPicks": {
     "sig": "성장 쪽 점수가 높은 종목으로 증권사 예상 이익 성장 +17.9%에 1~#8qepnr",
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
   "indexNotes",
   "market",
   "topPicks"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름 점수가 5년 하위 13%이고 연준 인상이 이어질 것으로#1w8xo19",
   "indexNotes": "하락세 — 일봉 구름 아래·전환선<기준선이며, 종가가 저항 5,332 바#1wuitsb",
   "market": "미국은 테슬라·엔비디아 급락과 FOMC 경계로 나스닥이 1.49% 내렸고#yy2bxd",
   "topPicks": "성장 쪽 점수가 높은 종목으로 증권사 예상 이익 성장 +17.9%에 1~#8qepnr"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 451170,
   "output": 15764,
   "cacheRead": 0,
   "searches": 6,
   "usd": 2.12
  }
 }
};
