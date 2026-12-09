// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-09T04:56:02.820Z",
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
  "at": "2026-12-09T04:59:45.032Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 98,
  "fetched": 98,
  "called": 64,
  "lines": 77,
  "usage": {
   "calls": 64,
   "input": 112863,
   "output": 5077,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.014
  }
 },
 "daily": {
  "at": "2026-12-09T04:57:27.818Z",
  "T": "2026-12-08",
  "basis": {
   "kr": "2026-12-08",
   "us": "2026-12-08"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-09T04:59:44.949Z",
   "basis": {
    "kr": "2026-12-08",
    "us": "2026-12-08"
   },
   "items": {
    "market": {
     "sig": "미국은 이틀 매도 뒤 기술주가 반등해 나스닥 +0.84%, 다우 +0.6#1uxld69",
     "basis": {
      "kr": "2026-12-08",
      "us": "2026-12-08"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름 점수가 5년 하위 13%이고 연준 인상이 이어질 것으로#1ecju4f",
     "basis": {
      "kr": "2026-12-08",
      "us": "2026-12-08"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 구름 아래, 전환선<기준선이다. 저항 5,332 부근에서 마감#13cpql7",
     "basis": {
      "kr": "2026-12-08",
      "us": "2026-12-08"
     }
    },
    "topPicks": {
     "sig": "HBM용 TC본더 선두 업체로 3년 매출 연 +20.7%와 3분기 영업이#15nvmjl",
     "basis": {
      "kr": "2026-12-08",
      "us": "2026-12-08"
     }
    }
   }
  },
  "inputs": {
   "market": "1u5p4yz",
   "indexNotes": "163mrz7"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market",
   "topPicks"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름 점수가 5년 하위 13%이고 연준 인상이 이어질 것으로#1ecju4f",
   "indexNotes": "하락세 — 구름 아래, 전환선<기준선이다. 저항 5,332 부근에서 마감#13cpql7",
   "market": "미국은 이틀 매도 뒤 기술주가 반등해 나스닥 +0.84%, 다우 +0.6#1uxld69",
   "topPicks": "HBM용 TC본더 선두 업체로 3년 매출 연 +20.7%와 3분기 영업이#15nvmjl"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 256137,
   "output": 14395,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.312
  },
  "note": "새 종가로 세션 문장 갱신: market, indexNotes"
 }
};
