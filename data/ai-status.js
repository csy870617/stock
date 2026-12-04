// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-04T10:29:33.438Z",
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
  "at": "2026-12-04T10:31:01.293Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 98,
  "fetched": 98,
  "called": 75,
  "lines": 74,
  "usage": {
   "calls": 75,
   "input": 128606,
   "output": 4627,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.015
  }
 },
 "daily": {
  "at": "2026-12-03T21:53:51.357Z",
  "T": "2026-12-03",
  "basis": {
   "kr": "2026-12-03",
   "us": "2026-12-03"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-04T10:31:01.217Z",
   "basis": {
    "kr": "2026-12-04",
    "us": "2026-12-03"
   },
   "items": {
    "market": {
     "sig": "한국은 오픈AI 매출 보도에 반도체 대형주가 급락하며 코스피 -5.01%#m47hsb",
     "basis": {
      "kr": "2026-12-04",
      "us": "2026-12-03"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름이 5년 하위 15%에 12/9 금리 인상 기대가 겹치고#tnzoqp",
     "basis": {
      "kr": "2026-12-04",
      "us": "2026-12-03"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일목 구름 아래·전환선<기준선이고 오픈AI 매출 보도 뒤 반도#1xps4kg",
     "basis": {
      "kr": "2026-12-04",
      "us": "2026-12-03"
     }
    },
    "topPicks": {
     "sig": "증권사 예상 이익 성장 +17.9%와 1~3분기 누적 보험손익 +9.8%#1cadsla",
     "basis": {
      "kr": "2026-12-04",
      "us": "2026-12-03"
     }
    }
   }
  },
  "inputs": {
   "market": "1lvpw2l",
   "indexNotes": "r85wv7"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름이 5년 하위 15%에 금리 인상 기대가 겹치고, 한국은#jpct0u",
   "indexNotes": "하락세 — 일목 구름 아래·전환선<기준선이고 이번 상승은 반등 시도다. #9jmg07",
   "market": "미국은 고용 지표 호조 속 혼조, 한국은 반도체 대형주와 외국인·기관 동#h3w5tl",
   "topPicks": "3년 매출 연 +20.7%, 3분기 영업이익 +33.9%로 성장 점수 만#1i03jqh"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 321145,
   "output": 14148,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.568
  },
  "note": "새 종가로 세션 문장 갱신: market, indexNotes",
  "checkedAt": "2026-12-04T10:31:01.217Z",
  "skipped": "오늘(2026-12-04) 몫이 이미 최신 — 루틴 세션이 작성"
 }
};
