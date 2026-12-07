// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-07T23:03:00.350Z",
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
  "at": "2026-12-07T23:06:54.261Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 96,
  "fetched": 96,
  "called": 52,
  "lines": 63,
  "usage": {
   "calls": 52,
   "input": 80152,
   "output": 3119,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.01
  }
 },
 "daily": {
  "at": "2026-12-07T23:04:29.482Z",
  "T": "2026-12-07",
  "basis": {
   "kr": "2026-12-07",
   "us": "2026-12-07"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-07T23:06:54.174Z",
   "basis": {
    "kr": "2026-12-07",
    "us": "2026-12-07"
   },
   "items": {
    "market": {
     "sig": "AI 악재와 12/9 FOMC를 앞둔 경계감에 미국·한국 증시가 함께 밀#29qesb",
     "basis": {
      "kr": "2026-12-07",
      "us": "2026-12-07"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름이 5년 하위 17%이고 12/9 금리 인상이 거의 확실#lu0qg",
     "basis": {
      "kr": "2026-12-07",
      "us": "2026-12-07"
     }
    },
    "indexNotes": {
     "sig": "하락세. 일봉 구름 아래이고 거래가 몰린 가격(POC 5,380) 위 매#1e2ezau",
     "basis": {
      "kr": "2026-12-07",
      "us": "2026-12-07"
     }
    },
    "topPicks": {
     "sig": "증권사 예상 이익 성장 +17.9%와 1~3분기 누적 보험손익 +9.8%#yvmqje",
     "basis": {
      "kr": "2026-12-07",
      "us": "2026-12-04"
     }
    }
   }
  },
  "inputs": {
   "market": "sdstm1",
   "indexNotes": "miigrd"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름이 5년 하위 17%이고 12/9 금리 인상이 거의 확실#lu0qg",
   "indexNotes": "하락세. 일봉 구름 아래이고 거래가 몰린 가격(POC 5,380) 위 매#1e2ezau",
   "market": "AI 악재와 12/9 FOMC를 앞둔 경계감에 미국·한국 증시가 함께 밀#29qesb",
   "topPicks": "3년 매출 연 +20.7%, 3분기 영업이익 +33.9%로 성장 점수 만#1i03jqh"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 335468,
   "output": 14331,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.628
  },
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes"
 }
};
