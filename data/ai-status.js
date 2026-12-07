// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-07T20:12:55.809Z",
  "model": "claude-sonnet-5-5",
  "ok": true,
  "pending": 2,
  "judged": 2,
  "items": [
   {
    "g": "korea|growth",
    "t": "095340",
    "name": "ISC",
    "verdict": "형식"
   },
   {
    "g": "us|dividend",
    "t": "MDT",
    "name": "메드트로닉",
    "verdict": "형식"
   }
  ],
  "usage": {
   "calls": 4,
   "input": 64659,
   "output": 2937,
   "cacheRead": 0,
   "searches": 6,
   "usd": 0.159
  }
 },
 "news": {
  "at": "2026-12-07T20:15:01.915Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 96,
  "fetched": 96,
  "called": 86,
  "lines": 64,
  "usage": {
   "calls": 86,
   "input": 125874,
   "output": 5656,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.015
  }
 },
 "daily": {
  "at": "2026-12-05T02:38:34.751Z",
  "T": "2026-12-04",
  "basis": {
   "kr": "2026-12-04",
   "us": "2026-12-04"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-07T20:15:01.813Z",
   "basis": {
    "kr": "2026-12-07",
    "us": "2026-12-04"
   },
   "items": {
    "market": {
     "sig": "AI 수익성 우려가 이어져 12/07 한국 증시는 반도체 대형주 중심으로#12pmdfs",
     "basis": {
      "kr": "2026-12-07",
      "us": "2026-12-04"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름이 5년 하위 17%이고 12/9 FOMC 인상이 거의 #muv84c",
     "basis": {
      "kr": "2026-12-07",
      "us": "2026-12-04"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일봉 구름 아래·전환선<기준선이고 머리위 매물 79%, 거래가#1eyey5t",
     "basis": {
      "kr": "2026-12-07",
      "us": "2026-12-04"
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
   "market": "a6ln03",
   "indexNotes": "mve96l"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름이 5년 하위 17%에 FOMC 인상 기대가 겹치고, 한#iwm6qu",
   "indexNotes": "하락세 — 일봉 구름 아래·전환선<기준선이고 머리위 매물 79%, 거래가#l5zap5",
   "market": "12/04 OpenAI 매출 정체 보도와 엔비디아 분기보고서 제출 지연이#11my8rz",
   "topPicks": "3년 매출 연 +20.7%, 3분기 영업이익 +33.9%로 성장 점수 만#1i03jqh"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 311261,
   "output": 15739,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.56
  },
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes",
  "checkedAt": "2026-12-07T20:15:01.813Z",
  "skipped": "오늘(2026-12-07) 몫이 이미 최신 — 루틴 세션이 작성"
 }
};
