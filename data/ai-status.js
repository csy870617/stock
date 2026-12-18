// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-18T00:14:03.166Z",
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
  "at": "2026-12-18T00:18:19.840Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 97,
  "fetched": 97,
  "called": 80,
  "lines": 75,
  "usage": {
   "calls": 80,
   "input": 129838,
   "output": 5452,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.016
  }
 },
 "daily": {
  "at": "2026-12-18T00:15:33.926Z",
  "T": "2026-12-17",
  "basis": {
   "kr": "2026-12-17",
   "us": "2026-12-17"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-18T00:18:19.735Z",
   "basis": {
    "kr": "2026-12-17",
    "us": "2026-12-17"
   },
   "items": {
    "market": {
     "sig": "반도체 반등이 미국과 한국 증시를 함께 끌어올렸다. 미국은 엔비디아 12#13c8o7u",
     "basis": {
      "kr": "2026-12-17",
      "us": "2026-12-17"
     }
    },
    "liquidity": {
     "sig": "미국은 신용 경고가 켜진 채 돈이 빠지는 국면이고, 한국은 예탁금·신용융#1lb4ss6",
     "basis": {
      "kr": "2026-12-17",
      "us": "2026-12-17"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일봉 구름 아래·전환<기준이지만 MACD가 시그널을 상회하고 #tbw5d6",
     "basis": {
      "kr": "2026-12-17",
      "us": "2026-12-17"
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
   "market": "1urt66s",
   "indexNotes": "xvhhhc"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "미국은 신용 경고가 켜진 채 돈이 빠지는 국면이고, 한국은 예탁금·신용융#1lb4ss6",
   "indexNotes": "하락세 — 일봉 구름 아래·전환<기준이지만 MACD가 시그널을 상회하고 #tbw5d6",
   "market": "반도체 반등이 미국과 한국 증시를 함께 끌어올렸다. 미국은 엔비디아 12#13c8o7u",
   "topPicks": "건강 조건을 통과했고 3년 매출 연평균 20.7% 성장으로 성장 점수가 #2s5452"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 381102,
   "output": 15865,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.842
  },
  "note": "새 종가로 세션 문장 갱신: market, indexNotes"
 }
};
