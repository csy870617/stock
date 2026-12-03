// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-03T08:09:56.591Z",
  "model": "claude-sonnet-5-5",
  "ok": true,
  "pending": 1,
  "judged": 1,
  "items": [
   {
    "g": "korea|dividend",
    "t": "030200",
    "name": "KT",
    "verdict": "형식"
   }
  ],
  "usage": {
   "calls": 2,
   "input": 25897,
   "output": 1210,
   "cacheRead": 0,
   "searches": 3,
   "usd": 0.064
  }
 },
 "news": {
  "at": "2026-12-03T08:14:08.989Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 99,
  "fetched": 99,
  "called": 82,
  "lines": 79,
  "usage": {
   "calls": 82,
   "input": 137237,
   "output": 5866,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.017
  }
 },
 "daily": {
  "at": "2026-12-03T08:11:39.953Z",
  "T": "2026-12-03",
  "basis": {
   "kr": "2026-12-03",
   "us": "2026-12-02"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-03T08:14:08.907Z",
   "basis": {
    "kr": "2026-12-03",
    "us": "2026-12-02"
   },
   "items": {
    "market": {
     "sig": "코스피·코스닥이 외국인·기관 동반 순매수로 3%대 올랐고, 미국은 다우가#1mej3l3",
     "basis": {
      "kr": "2026-12-03",
      "us": "2026-12-02"
     }
    },
    "liquidity": {
     "sig": "미국은 돈의 흐름이 5년 하위 17%에 금리 인상 기대가 겹치고, 한국은#1rz4voc",
     "basis": {
      "kr": "2026-12-03",
      "us": "2026-12-02"
     }
    },
    "indexNotes": {
     "sig": "하락세 — 일봉 구름 아래·전환선<기준선이며 저항 5,548 바로 아래에#qi2pfq",
     "basis": {
      "kr": "2026-12-03",
      "us": "2026-12-02"
     }
    },
    "topPicks": {
     "sig": "3년 매출 연 +20.7%, 3분기 영업이익 +33.9%로 성장 점수 만#1i03jqh",
     "basis": {
      "kr": "2026-12-03",
      "us": "2026-12-02"
     }
    }
   }
  },
  "inputs": {
   "market": "2e3uir",
   "indexNotes": "m8qx7p"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market",
   "topPicks"
  ],
  "sig": {
   "liquidity": "미국은 돈의 흐름이 5년 하위 17%에 금리 인상 기대가 겹치고, 한국은#1rz4voc",
   "indexNotes": "하락세 — 일봉 구름 아래·전환선<기준선이며 저항 5,548 바로 아래에#qi2pfq",
   "market": "코스피·코스닥이 외국인·기관 동반 순매수로 3%대 올랐고, 미국은 다우가#1mej3l3",
   "topPicks": "3년 매출 연 +20.7%, 3분기 영업이익 +33.9%로 성장 점수 만#1i03jqh"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 420584,
   "output": 14430,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.971
  }
 }
};
