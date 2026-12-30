// AI 자동 분석 상태 — scripts/ai-daily.js·ai-defects.js·ai-news.js 가 기록(Claude API, 키는 GitHub Secrets ANTHROPIC_API_KEY).
// 앱 'AI 연결' 창이 '매일 자동 분석' 칸에 보여 준다. 비용은 토큰 기준 추정(웹 검색은 횟수만 — 검색당 요금 별도).
window.AI_STATUS = {
 "defects": {
  "at": "2026-12-30T16:20:36.707Z",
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
  "at": "2026-12-30T16:22:26.982Z",
  "model": "claude-haiku-5-5",
  "ok": true,
  "stocks": 102,
  "fetched": 102,
  "called": 79,
  "lines": 61,
  "usage": {
   "calls": 79,
   "input": 129342,
   "output": 5177,
   "cacheRead": 0,
   "searches": 0,
   "usd": 0.016
  }
 },
 "daily": {
  "at": "2026-12-30T02:46:53.929Z",
  "T": "2026-12-29",
  "basis": {
   "kr": "2026-12-29",
   "us": "2026-12-29"
  },
  "model": "claude-opus-5-5",
  "ok": true,
  "seen": {
   "at": "2026-12-30T16:22:26.877Z",
   "basis": {
    "kr": "2026-12-30",
    "us": "2026-12-29"
   },
   "items": {
    "market": {
     "sig": "한국은 연내 마지막 거래일에 코스피 -1.16%(5,177.80)·코스닥#1x3wkyj",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-29"
     }
    },
    "liquidity": {
     "sig": "두 나라 모두 단기 유동성은 빠지는 쪽이다. 미국은 신용 경고 2/4와 #12uyf41",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-29"
     }
    },
    "indexNotes": {
     "sig": "횡보다. 일봉 구름 아래, RSI 48.5에 MACD는 시그널을 웃돈다.#1u5vghh",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-29"
     }
    },
    "topPicks": {
     "sig": "주식 수를 연 2.9% 줄인 주주환원과 증권사 예상 이익 성장 +18.6#rf652w",
     "basis": {
      "kr": "2026-12-30",
      "us": "2026-12-29"
     }
    }
   }
  },
  "inputs": {
   "market": "udjib5",
   "indexNotes": "1k15f03"
  },
  "wrote": [
   "liquidity",
   "indexNotes",
   "market",
   "topPicks"
  ],
  "sig": {
   "liquidity": "두 나라 모두 단기 유동성은 빠지는 쪽이다. 미국은 신용 경고 2/4와 #15k9hpq",
   "indexNotes": "횡보다. 일봉 구름 아래, RSI 50.5다. 지지 5,221 바로 위에#1o9o1qs",
   "market": "미국은 10년물 금리 5% 돌파와 지정학 긴장으로 기술주 중심 약세, 한#9a6k6b",
   "topPicks": "주식 수를 연 2.9% 줄인 주주환원과 증권사 예상 이익 성장 +18.6#1kshex1"
  },
  "sources": 40,
  "usage": {
   "calls": 2,
   "input": 312008,
   "output": 13914,
   "cacheRead": 0,
   "searches": 6,
   "usd": 1.526
  },
  "note": "새 종가로 세션 문장 갱신: market, liquidity, indexNotes",
  "checkedAt": "2026-12-30T16:22:26.877Z",
  "skipped": "오늘(2026-12-30) 몫이 이미 최신 — 루틴 세션이 작성"
 }
};
