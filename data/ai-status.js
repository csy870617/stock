// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-15T02:39:46.967Z",
  "model": "claude-sonnet-5-5",
  "ok": true,
  "pending": 1,
  "judged": 1,
  "items": [
   {
    "g": "us|value",
    "t": "C",
    "name": "Citigroup",
    "verdict": "형식"
   }
  ],
  "usage": {
   "calls": 2,
   "input": 27931,
   "output": 1764,
   "cacheRead": 0,
   "searches": 3,
   "usd": 0.074
  }
 },
 "news": {
  "at": "2026-12-15T02:44:16.189Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 99,
  "fetched": 99,
  "called": 92,
  "lines": 71,
  "usage": {
   "calls": 92,
   "input": 137706,
   "output": 5979,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.017
  }
 },
 "daily": {
  "at": "2026-12-15T02:41:44.114Z",
  "T": "2026-12-14",
  "basis": {
   "kr": "2026-12-14",
   "us": "2026-12-14"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-15T02:44:16.112Z",
   "basis": {
    "kr": "2026-12-14",
    "us": "2026-12-14"
   },
   "items": {
    "market": {
     "sig": "미국은 AI 투자자금 조달 의구심과 금리 걱정에 나스닥 -1.18%, 다#9t8mqo",
     "basis": {
      "kr": "2026-12-14",
      "us": "2026-12-14"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름이 5년 하위 10%로 많이 빠지고 신용 경고가 2개 켜#o2swck",
     "basis": {
      "kr": "2026-12-14",
      "us": "2026-12-14"
     }
    },
    "indexNotes": {
     "sig": "하락세. 구름 아래지만 MACD가 시그널을 상회했고 RSI는 46.3이다#1fgvpni",
     "basis": {
      "kr": "2026-12-14",
      "us": "2026-12-14"
     }
    },
    "topPicks": {
     "sig": "흑자·희석 없음 등 건강 조건을 통과했고, 증권사 예상 이익 성장 +17#x2ud3u",
     "basis": {
      "kr": "2026-12-14",
      "us": "2026-12-11"
     }
    }
   }
  },
  "inputs": {
   "market": "1325l86",
   "indexNotes": "1fzg1k"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름이 5년 하위 10%로 많이 빠지고 신용 경고가 2개 켜#o2swck",
   "indexNotes": "하락세. 구름 아래지만 MACD가 시그널을 상회했고 RSI는 46.3이다#1fgvpni",
   "market": "미국은 AI 투자자금 조달 의구심과 금리 걱정에 나스닥 -1.18%, 다#9t8mqo",
   "topPicks": "흑자·희석 없음 등 건강 조건을 통과했고, 증권사 예상 이익 성장 +17#10n796t"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 224346,
   "output": 13340,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.164
  },
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes"
 }
};
