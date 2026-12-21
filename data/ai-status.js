// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-21T16:35:01.161Z",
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
  "at": "2026-12-21T16:36:36.037Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 99,
  "fetched": 99,
  "called": 92,
  "lines": 63,
  "usage": {
   "calls": 92,
   "input": 132836,
   "output": 5204,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.016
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
   "at": "2026-12-21T16:36:35.927Z",
   "basis": {
    "kr": "2026-12-21",
    "us": "2026-12-18"
   },
   "items": {
    "market": {
     "sig": "미국 증시가 3거래일 연속 크게 오른 뒤 코스피도 기관 매수와 반도체·자#ow55zb",
     "basis": {
      "kr": "2026-12-21",
      "us": "2026-12-18"
     }
    },
    "liquidity": {
     "sig": "미국은 연준 추가 인상 기대·달러 강세에 신용 경고까지 켜져 여건이 약하#rc2c5r",
     "basis": {
      "kr": "2026-12-21",
      "us": "2026-12-18"
     }
    },
    "indexNotes": {
     "sig": "횡보. 일봉 구름 아래이나 MACD가 시그널을 웃돌고 RSI는 51.8이#1u4mzh1",
     "basis": {
      "kr": "2026-12-21",
      "us": "2026-12-18"
     }
    },
    "topPicks": {
     "sig": "3년 매출 연 +20.7%와 3분기 영업이익 +33.9%로 성장 쪽 만점#18c4ocu",
     "basis": {
      "kr": "2026-12-21",
      "us": "2026-12-18"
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
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes",
  "checkedAt": "2026-12-21T16:36:35.927Z",
  "skipped": "오늘(2026-12-21) 몫이 이미 최신 — 루틴 세션이 작성"
 }
};
