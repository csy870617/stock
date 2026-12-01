// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-01T09:28:42.691Z",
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
  "at": "2026-12-01T09:30:11.354Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 99,
  "fetched": 99,
  "called": 77,
  "lines": 65,
  "usage": {
   "calls": 77,
   "input": 127611,
   "output": 5138,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.015
  }
 },
 "daily": {
  "at": "2026-11-30T22:45:51.516Z",
  "T": "2026-11-30",
  "basis": {
   "kr": "2026-11-30",
   "us": "2026-11-30"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-01T09:30:11.252Z",
   "basis": {
    "kr": "2026-12-01",
    "us": "2026-11-30"
   },
   "items": {
    "market": {
     "sig": "12/1 코스피는 외국인 순매수에 1.21% 올라 4거래일 연속 상승했고#1x3qsi7",
     "basis": {
      "kr": "2026-12-01",
      "us": "2026-11-30"
     }
    },
    "liquidity": {
     "sig": "두 나라 모두 단기 유동성은 부정이다. 미국은 돈의 흐름이 5년 하위 2#1l9tv5p",
     "basis": {
      "kr": "2026-12-01",
      "us": "2026-11-30"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일목 구름 아래, 전환선<기준선이고 머리 위 매물이 76%이며#egwhkl",
     "basis": {
      "kr": "2026-12-01",
      "us": "2026-11-30"
     }
    },
    "topPicks": {
     "sig": "3년 매출 연 +20.7%와 3분기 영업이익 +33.9%로 성장 쪽 점수#1xvljse",
     "basis": {
      "kr": "2026-12-01",
      "us": "2026-11-30"
     }
    }
   }
  },
  "inputs": {
   "market": "4znq30",
   "indexNotes": "1ic5z7e"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "두 나라 모두 단기 유동성은 부정이다. 미국은 돈의 흐름이 5년 하위 1#tjzzs8",
   "indexNotes": "하락세 — 일목 구름 아래, 전환선<기준선이고 머리 위 매물이 79%이며#1objq7u",
   "market": "11/30 코스피는 증안펀드 가동으로 6.21% 폭등했고, 나스닥은 AI#47fjsj",
   "topPicks": "주식 수를 연 2.9% 줄이고 배당을 이어 가는 주주환원 쪽과 예상 이익#lnh1tv"
  },
  "sources": 35,
  "usage": {
   "calls": 2,
   "input": 144494,
   "output": 13499,
   "cacheRead": 0,
   "searches": 6,
   "usd": 0.848
  },
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes",
  "checkedAt": "2026-12-01T09:30:11.252Z",
  "skipped": "오늘(2026-12-01) 몫이 이미 최신 — 루틴 세션이 작성"
 }
};
