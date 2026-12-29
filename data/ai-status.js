// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-29T03:06:40.460Z",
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
  "at": "2026-12-29T03:10:47.049Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 102,
  "fetched": 102,
  "called": 73,
  "lines": 60,
  "usage": {
   "calls": 73,
   "input": 119526,
   "output": 5186,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.015
  }
 },
 "daily": {
  "at": "2026-12-29T03:08:17.761Z",
  "T": "2026-12-28",
  "basis": {
   "kr": "2026-12-28",
   "us": "2026-12-28"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-29T03:10:46.968Z",
   "basis": {
    "kr": "2026-12-28",
    "us": "2026-12-28"
   },
   "items": {
    "market": {
     "sig": "반도체 수출통제 우려가 두 나라 증시를 함께 눌렀다. 코스피는 삼성전자·#1laza6q",
     "basis": {
      "kr": "2026-12-28",
      "us": "2026-12-28"
     }
    },
    "liquidity": {
     "sig": "두 나라 모두 돈이 빠지는 쪽이다 — 미국은 신용 경고 2/4와 1월 금#3qjleu",
     "basis": {
      "kr": "2026-12-28",
      "us": "2026-12-28"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일봉 구름 아래·전환<기준이고 거래가 몰린 가격 5,666 위#1ap497o",
     "basis": {
      "kr": "2026-12-28",
      "us": "2026-12-28"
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
   "market": "38apui",
   "indexNotes": "1oti1hy"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "두 나라 모두 돈이 빠지는 쪽이다 — 미국은 신용 경고 2/4와 1월 금#3qjleu",
   "indexNotes": "하락세 — 일봉 구름 아래·전환<기준이고 거래가 몰린 가격 5,666 위#1ap497o",
   "market": "반도체 수출통제 우려가 두 나라 증시를 함께 눌렀다. 코스피는 삼성전자·#1laza6q",
   "topPicks": "건강 조건을 통과했고 3년 매출 연평균 20.7% 성장으로 성장 점수가 #2s5452"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 271043,
   "output": 14042,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.365
  },
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes"
 }
};
