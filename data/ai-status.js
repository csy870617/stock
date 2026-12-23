// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-23T14:20:05.542Z",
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
  "at": "2026-12-23T14:23:53.044Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 101,
  "fetched": 101,
  "called": 81,
  "lines": 72,
  "usage": {
   "calls": 81,
   "input": 132366,
   "output": 5436,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.016
  }
 },
 "daily": {
  "at": "2026-12-23T14:21:25.184Z",
  "T": "2026-12-23",
  "basis": {
   "kr": "2026-12-23",
   "us": "2026-12-22"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-23T14:23:52.938Z",
   "basis": {
    "kr": "2026-12-23",
    "us": "2026-12-22"
   },
   "items": {
    "market": {
     "sig": "미국은 반도체 악재로 나스닥이 1.08% 내렸고, 한국은 기관 매수로 코#6860wq",
     "basis": {
      "kr": "2026-12-23",
      "us": "2026-12-22"
     }
    },
    "liquidity": {
     "sig": "미국은 돈이 빠지는 국면에 신용 경고 2/4가 켜져 있고, 한국은 예탁금#1xpemjh",
     "basis": {
      "kr": "2026-12-23",
      "us": "2026-12-22"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일목 구름 아래이고 거래가 몰린 가격 5,666 위로 머리위 #18x5kbh",
     "basis": {
      "kr": "2026-12-23",
      "us": "2026-12-22"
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
   "market": "1rpdm2x",
   "indexNotes": "nj1xdz"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "미국은 돈이 빠지는 국면에 신용 경고 2/4가 켜져 있고, 한국은 예탁금#1xpemjh",
   "indexNotes": "하락세 — 일목 구름 아래이고 거래가 몰린 가격 5,666 위로 머리위 #18x5kbh",
   "market": "미국은 반도체 악재로 나스닥이 1.08% 내렸고, 한국은 기관 매수로 코#6860wq",
   "topPicks": "건강 조건을 통과했고 3년 매출 연평균 20.7% 성장으로 성장 점수가 #2s5452"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 321705,
   "output": 13507,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.557
  },
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes"
 }
};
