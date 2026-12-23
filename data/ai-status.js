// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-23T00:37:21.724Z",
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
  "at": "2026-12-23T00:39:02.914Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 101,
  "fetched": 101,
  "called": 82,
  "lines": 68,
  "usage": {
   "calls": 82,
   "input": 129164,
   "output": 4846,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.015
  }
 },
 "daily": {
  "at": "2026-12-22T02:17:03.628Z",
  "T": "2026-12-21",
  "basis": {
   "kr": "2026-12-21",
   "us": "2026-12-21"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-23T00:39:02.834Z",
   "basis": {
    "kr": "2026-12-22",
    "us": "2026-12-21"
   },
   "items": {
    "market": {
     "sig": "12/22 코스피는 미국 하원의 대중국 반도체 수출통제법 가결 여파로 반#szr7t2",
     "basis": {
      "kr": "2026-12-22",
      "us": "2026-12-21"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름이 최근 5년 하위 12%로 빠지는 중이고 신용 경고가 #ojdtpu",
     "basis": {
      "kr": "2026-12-22",
      "us": "2026-12-21"
     }
    },
    "indexNotes": {
     "sig": "횡보. 구름 아래에서 MACD는 시그널을 웃돌고 RSI는 48.4다. 거#jkfdqo",
     "basis": {
      "kr": "2026-12-22",
      "us": "2026-12-21"
     }
    },
    "topPicks": {
     "sig": "3년 매출 연 +20.7%와 3분기 영업이익 +33.9%로 성장 쪽 만점#1n03j1e",
     "basis": {
      "kr": "2026-12-22",
      "us": "2026-12-21"
     }
    }
   }
  },
  "inputs": {
   "market": "1y2fw34",
   "indexNotes": "x5y78e"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름이 최근 5년 하위 10%로 빠지는 중이고 신용 경고가 #1l57mu",
   "indexNotes": "횡보. 구름 아래에서 MACD는 시그널을 웃돌고 RSI는 51.8이다. #i5rby7",
   "market": "12/21 미국은 AI 종목 강세로 S&P500이 4거래일 연속 올랐고,#15kfsrd",
   "topPicks": "건강 조건을 통과했고 3년 매출 연평균 20.7% 성장으로 성장 점수가 #2s5452"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 343504,
   "output": 14340,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.661
  },
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes",
  "checkedAt": "2026-12-23T00:39:02.834Z",
  "skipped": "오늘(2026-12-22) 몫이 이미 최신 — 루틴 세션이 작성"
 }
};
