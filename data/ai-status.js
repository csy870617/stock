// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-02T03:34:13.228Z",
  "model": "claude-sonnet-5-5",
  "ok": true,
  "pending": 1,
  "judged": 1,
  "items": [
   {
    "g": "us|dividend",
    "t": "MTB",
    "name": "M&T Bank",
    "verdict": "형식"
   }
  ],
  "usage": {
   "calls": 2,
   "input": 36611,
   "output": 1422,
   "cacheRead": 0,
   "searches": 3,
   "usd": 0.087
  }
 },
 "news": {
  "at": "2026-12-02T03:38:28.633Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 99,
  "fetched": 99,
  "called": 87,
  "lines": 71,
  "usage": {
   "calls": 87,
   "input": 137998,
   "output": 5184,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.016
  }
 },
 "daily": {
  "at": "2026-12-02T03:36:03.573Z",
  "T": "2026-12-01",
  "basis": {
   "kr": "2026-12-01",
   "us": "2026-12-01"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-02T03:38:28.506Z",
   "basis": {
    "kr": "2026-12-01",
    "us": "2026-12-01"
   },
   "items": {
    "market": {
     "sig": "미국 AI주 회복과 반도체 강세가 이어지며 나스닥 +1.31%, 코스피 #jimcrt",
     "basis": {
      "kr": "2026-12-01",
      "us": "2026-12-01"
     }
    },
    "liquidity": {
     "sig": "두 나라 모두 단기 유동성은 부정이다. 미국은 돈의 흐름이 5년 하위 1#188xoaw",
     "basis": {
      "kr": "2026-12-01",
      "us": "2026-12-01"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일봉 구름 아래, 전환선<기준선이며 거래가 몰린 가격 5,33#1avz6vm",
     "basis": {
      "kr": "2026-12-01",
      "us": "2026-12-01"
     }
    },
    "topPicks": {
     "sig": "주식 수를 연 2.9% 줄이고 배당을 이어 가는 주주환원 쪽과 예상 이익#hvk548",
     "basis": {
      "kr": "2026-12-01",
      "us": "2026-11-30"
     }
    }
   }
  },
  "inputs": {
   "market": "12s5pvc",
   "indexNotes": "2c9jmi"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "두 나라 모두 단기 유동성은 부정이다. 미국은 돈의 흐름이 5년 하위 1#188xoaw",
   "indexNotes": "하락세 — 일봉 구름 아래, 전환선<기준선이며 거래가 몰린 가격 5,33#1avz6vm",
   "market": "미국 AI주 회복과 반도체 강세가 이어지며 나스닥 +1.31%, 코스피 #jimcrt",
   "topPicks": "주식 수를 연 2.9% 줄이고 배당을 이어 가는 주주환원 쪽과 예상 이익#lnh1tv"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 304481,
   "output": 14194,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.502
  },
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes"
 }
};
