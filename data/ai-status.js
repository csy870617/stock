// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-26T00:20:12.114Z",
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
  "at": "2026-12-26T00:21:31.037Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 101,
  "fetched": 101,
  "called": 76,
  "lines": 70,
  "usage": {
   "calls": 76,
   "input": 120602,
   "output": 4653,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.014
  }
 },
 "daily": {
  "at": "2026-12-25T00:39:48.946Z",
  "T": "2026-12-24",
  "basis": {
   "kr": "2026-12-24",
   "us": "2026-12-24"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-26T00:21:30.936Z",
   "basis": {
    "kr": "2026-12-24",
    "us": "2026-12-24"
   },
   "items": {
    "market": {
     "sig": "미·중 무역휴전 6개월 연장에 미국·한국 증시가 함께 올랐지만, 온도 차#1alsfsg",
     "basis": {
      "kr": "2026-12-24",
      "us": "2026-12-24"
     }
    },
    "liquidity": {
     "sig": "미국은 돈이 빠지는 국면에 신용 경고 2/4와 1월 금리 인상 기대가 겹#yj2j2r",
     "basis": {
      "kr": "2026-12-24",
      "us": "2026-12-24"
     }
    },
    "indexNotes": {
     "sig": "횡보다. 일봉 구름 아래이고 RSI 50.6, MACD는 시그널을 웃돈다#1075e9r",
     "basis": {
      "kr": "2026-12-24",
      "us": "2026-12-24"
     }
    },
    "topPicks": {
     "sig": "주식 수를 연 2.9% 줄이고 배당을 이어가는 주주환원에 증권사 예상 이#1b9e9rt",
     "basis": {
      "kr": "2026-12-24",
      "us": "2026-12-24"
     }
    }
   }
  },
  "inputs": {
   "market": "4j1a0f",
   "indexNotes": "govant"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "미국은 돈이 빠지는 국면에 신용 경고 2/4와 1월 금리 인상 기대가 겹#yj2j2r",
   "indexNotes": "횡보다. 일봉 구름 아래이고 RSI 50.6, MACD는 시그널을 웃돈다#1075e9r",
   "market": "미·중 무역휴전 6개월 연장에 미국·한국 증시가 함께 올랐지만, 온도 차#1alsfsg",
   "topPicks": "건강 조건을 통과했고 3년 매출 연평균 20.7% 성장으로 성장 점수가 #2s5452"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 299999,
   "output": 15825,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.516
  },
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes",
  "checkedAt": "2026-12-26T00:21:30.936Z",
  "skipped": "오늘(2026-12-24) 몫이 이미 최신 — AI 작성분 유지"
 }
};
