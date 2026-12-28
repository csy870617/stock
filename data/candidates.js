// 주제별 후보 종목 + 편성 결격 점검 — scripts/check-defects.js 가 생성(LLM 토큰 0). 앱 '추천 종목' 주제 화면의 T3 아래 '후보 종목'.
// groups["<country>|<theme>"] = {defects 편성 결격(state 결격|점검 필요|감시), list 후보(status 검증 통과|보류|검증 대기|근접 후보)}
// 세션 판정은 data/candidate-notes.json(CLAUDE.md §3-7) — 이 파일을 직접 고치지 않는다.
window.CANDIDATES = {
 "asOf": "2026-12-28",
 "T": "2026-12-28",
 "screenAsOf": "2026-12-27",
 "screenFresh": true,
 "beta": {
  "korea": 0.81,
  "us": 0.88
 },
 "groups": {
  "korea|core": {
   "eligible": 18,
   "defects": [
    {
     "ticker": "207940",
     "name": "삼성바이오로직스",
     "state": "감시",
     "flags": [],
     "note": "추세 붕괴는 코스피 급락(시장 심리 극도의 공포) 속 업종 동반 하락이 겹친 것이다. 3분기 연결 매출 1조4,903억원(+19%)·영업이익 6,401억원(+1%)으로 역성장이 아니고 회사는 연간 매출 성장 전망을 20%로 올렸다 — 5월 파업 여파로 이익률은 낮아졌다. 유상증자(약 4.9%)와 노조 쟁의는 감시한다.",
     "judged": "2026-11-18",
     "verdict": "형식"
    },
    {
     "ticker": "042700",
     "name": "한미반도체",
     "state": "감시",
     "flags": [
      {
       "k": "drop",
       "msg": "5거래일 -11%(시장 중앙값 3.5%) 급락 — 원인 확인",
       "fresh": false
      }
     ],
     "note": "5거래일 급락 신호는 동맹국에도 장비 수출통제를 요구하는 미국 법안 우려로 반도체 업종 전체가 함께 빠진 흐름이다 — 12/22 장비주(피에스케이·원익IPS)와 12/28 코스피·SK하이닉스가 동반 하락했고, 수주 취소·고객 이탈·가이던스 하향 같은 회사 고유 악재는 확인되지 않았다. 법안 확정과 12/31 중국 공장 장비 반입 허가 연장 여부가 중국 매출에 미치는 영향은 감시한다.",
     "judged": "2026-12-28",
     "verdict": "형식"
    },
    {
     "ticker": "064400",
     "name": "LG씨엔에스",
     "state": "감시",
     "flags": [
      {
       "k": "theme",
       "msg": "주제 기준 미달 — 정체성 조건 미달: 시총 순위 64위 — 상위 60 안이어야 한다",
       "fresh": false
      }
     ],
     "note": "5거래일 급락·추세 붕괴 — 11/20 코스피 −5.21%·11/23 −3.31% 시장 급락에 11/23 미국 데이터센터 과세 발언·전력망 비용 부담법으로 IT서비스·클라우드주가 함께 13~15% 내린 업종 충격이다. 11/24 코스피 반등에 주가도 6.6% 올랐다. 회사 실적·가이던스 변화는 없다(3분기 영업이익 +15.0%). 시총 순위 미달도 주가 몫이라 형식, 4분기 실적과 AI 데이터센터 수주로 다시 본다.",
     "judged": "2026-11-24",
     "verdict": "형식"
    },
    {
     "ticker": "402340",
     "name": "SK스퀘어",
     "state": "감시",
     "flags": [],
     "note": "5거래일 -11.8% 급락의 원인은 회사 고유 악재로 확인되지 않았다. 9월 분기 영업이익 +200.2%로 실적은 견조하고 하이닉스·반도체주 약세가 이어져, 원인 확인 전까지 감시한다.",
     "judged": "2026-12-09",
     "verdict": "형식",
     "by": "ai"
    }
   ],
   "list": [
    {
     "ticker": "323410",
     "name": "카카오뱅크",
     "status": "보류",
     "note": "금융 업종 상한(7)에 걸리고, 컨센서스 목표가를 신뢰 출처 2곳으로 최신 확인하지 못함 — 3분기 실적 발표 뒤 재검토.",
     "asOf": "2026-11-03",
     "why": "3년 평균 ROIC 6.9% · 매출 성장 4.8% · 주식 수 연 0%",
     "near": "정체성 조건 미달: 시총 순위 61위 — 상위 60 안이어야 한다",
     "url": "https://m.stock.naver.com/domestic/stock/323410/total"
    },
    {
     "ticker": "003230",
     "name": "삼양식품",
     "status": "보류",
     "note": "우량 수익성·시총 순위(59위) 충족. 시장 민감도가 매우 낮아(일간 β 0.15) 밴드 하단의 한국 편성 β 를 밴드 밖으로 낮춰 지금은 편입 불가.",
     "asOf": "2026-11-17",
     "why": "3년 평균 ROIC 19.5% · 매출 성장 36.1% · 주식 수 연 0%",
     "near": "정체성 조건 미달: 시총 순위 75위 — 상위 60 안이어야 한다",
     "url": "https://m.stock.naver.com/domestic/stock/003230/total"
    },
    {
     "ticker": "033780",
     "name": "KT&G",
     "status": "보류",
     "note": "우량 근접 후보 — 3년 평균 ROIC가 문턱에 조금 못 미치고, 1년 일간 β가 0에 가까워 에이피알 대신 넣으면 한국 편성 시장 민감도(허용 범위 하단)를 더 낮춘다.",
     "asOf": "2026-11-14",
     "why": "3년 평균 ROIC 9.1% · 매출 성장 11.4% · 주식 수 연 -5.9%",
     "near": "정체성 조건 미달(3년 평균 ROIC 상위 절반): 3년 평균 ROIC 9.1% — 적격 후보 중앙값 9.6% 이상이어야 한다",
     "url": "https://m.stock.naver.com/domestic/stock/033780/total"
    },
    {
     "ticker": "021240",
     "name": "코웨이",
     "status": "보류",
     "note": "우량 근접 후보 — 3년 평균 ROIC 13.1%·매출 성장 15.2%·주식 수 감소지만 시총 순위가 우량 정체성 조건 밖이고 시장 민감도가 매우 낮아 한국 편성 β 를 밴드 아래로 낮춘다.",
     "asOf": "2026-11-16",
     "url": "https://m.stock.naver.com/domestic/stock/021240/total"
    },
    {
     "ticker": "307950",
     "name": "현대오토에버",
     "status": "근접 후보",
     "why": "3년 평균 ROIC 8.9% · 매출 성장 14.5% · 주식 수 연 0%",
     "near": "정체성 조건 미달(3년 평균 ROIC 상위 절반): 3년 평균 ROIC 8.9% — 적격 후보 중앙값 9.6% 이상이어야 한다",
     "url": "https://m.stock.naver.com/domestic/stock/307950/total"
    },
    {
     "ticker": "005940",
     "name": "NH투자증권",
     "status": "근접 후보",
     "why": "3년 평균 ROIC 2.8% · 매출 성장 36.5% · 주식 수 연 8.8%",
     "near": "정체성 조건 미달: 시총 순위 68위 — 상위 60 안이어야 한다",
     "cap": "금융 상한",
     "url": "https://m.stock.naver.com/domestic/stock/005940/total"
    },
    {
     "ticker": "071050",
     "name": "한국금융지주",
     "status": "근접 후보",
     "why": "3년 평균 ROIC 2.2% · 매출 성장 6.1% · 주식 수 연 0%",
     "near": "정체성 조건 미달: 시총 순위 74위 — 상위 60 안이어야 한다",
     "cap": "금융 상한",
     "url": "https://m.stock.naver.com/domestic/stock/071050/total"
    },
    {
     "ticker": "278470",
     "name": "에이피알",
     "status": "검증 대기",
     "why": "3년 평균 ROIC 37.1% · 매출 성장 111.3% · 주식 수 연 -1.8%",
     "out": {
      "d": "2026-11-18",
      "th": "core",
      "why": "추세 붕괴(단·중·장기 모두 하락세) — 3분기 영업이익이 원화 강세에 따른 외화 평가손실로 컨센서스를 밑돌고 이익률이 낮아졌다. 대체 없이 28일이 넘어 11-18 규칙대로 스크린 하드 조건을 통과한 최상위 후보 SK스퀘어(시장 민감도가 높아 한국 편성 β 를 1 쪽으로 올림)로 교체"
     },
     "url": "https://m.stock.naver.com/domestic/stock/278470/total"
    },
    {
     "ticker": "138040",
     "name": "메리츠금융지주",
     "status": "검증 대기",
     "why": "3년 평균 ROIC 7.4% · 매출 성장 16.3% · 주식 수 연 -8.1%",
     "cap": "금융 상한",
     "out": {
      "d": "2026-12-05",
      "th": "value",
      "why": "이익 개선 조건이 걸렸다 — 추정 영업이익 −3.8%, 3분기 영업이익 −39.7%(5199억원). 투자손익 악화로 순이익도 −26.6%라 사업 실적 감소이고 회복 실적은 확인되지 않았다."
     },
     "url": "https://m.stock.naver.com/domestic/stock/138040/total"
    }
   ]
  },
  "korea|growth": {
   "eligible": 43,
   "defects": [
    {
     "ticker": "012450",
     "name": "한화에어로스페이스",
     "state": "감시",
     "flags": [],
     "note": "3분기 영업이익 감소는 폴란드 K9 2차 물량 등 수익성 높은 수출 인도가 4분기로 밀리고 일회성 비용이 반영된 탓이다. 지상방산 수주잔고는 약 35조원이고 회사는 4분기 폴란드 천무 인도 목표를 높여 수출 성장 논거는 유지된다.",
     "judged": "2026-11-07",
     "verdict": "형식"
    },
    {
     "ticker": "095340",
     "name": "ISC",
     "state": "감시",
     "flags": [
      {
       "k": "theme",
       "msg": "주제 기준 미달 — 정체성 조건 미달: 시총 순위 172위 — 상위 150 안이어야 한다",
       "fresh": false
      },
      {
       "k": "drop",
       "msg": "5거래일 -9.9%(시장 중앙값 3.5%) 급락 — 원인 확인",
       "fresh": false
      }
     ],
     "note": "시총 순위 경계 이탈(형식)은 그대로다. 12월 셋째 주 급락은 반도체 업종 ETF 1주 −4%(다른 업종 대부분 상승)와 같은 방향의 업종 약세이고, 회사 고유 악재 공시·보도는 확인되지 않았다 — 3분기 매출 +11%·영업이익 +25%로 사업은 이어졌다.",
     "judged": "2026-12-24",
     "verdict": "형식"
    }
   ],
   "list": [
    {
     "ticker": "319660",
     "name": "피에스케이",
     "status": "보류",
     "note": "3년 매출 연평균 음수로 성장 지속성 미달, 3분기 실적·컨센서스 2곳 미확인.",
     "asOf": "2026-11-05",
     "why": "3년 매출 연평균 -0.3% · FCF 마진 9.4% · 3년 평균 ROIC 11.9%",
     "near": "정체성 조건 미달: 시총 순위 163위 — 상위 150 안이어야 한다",
     "url": "https://m.stock.naver.com/domestic/stock/319660/total"
    },
    {
     "ticker": "403870",
     "name": "HPSP",
     "status": "보류",
     "note": "최근 연도·분기 매출 역성장 — 성장 재개 확인 뒤 재검토.",
     "asOf": "2026-11-05",
     "why": "3년 매출 연평균 2.8% · FCF 마진 56.6% · 3년 평균 ROIC 25.2%",
     "url": "https://m.stock.naver.com/domestic/stock/403870/total"
    },
    {
     "ticker": "443060",
     "name": "HD현대마린솔루션",
     "status": "보류",
     "note": "3분기 영업이익 +2.2%로 컨센서스 하회, HD현대그룹 상한·β 낮음 — 계열 내 대체안.",
     "asOf": "2026-11-05",
     "why": "3년 매출 연평균 14.1% · FCF 마진 15.5% · 3년 평균 ROIC 33.3%",
     "url": "https://m.stock.naver.com/domestic/stock/443060/total"
    },
    {
     "ticker": "003230",
     "name": "삼양식품",
     "status": "보류",
     "note": "성장 지속성은 최상위지만 증설로 FCF 적자·자산 증가율이 필터 경계, 변동성 낮아 한국 β 를 더 낮춤.",
     "asOf": "2026-10-26",
     "why": "3년 매출 연평균 37.3% · FCF 마진 -5.9% · 3년 평균 ROIC 19.5%",
     "url": "https://m.stock.naver.com/domestic/stock/003230/total"
    },
    {
     "ticker": "010140",
     "name": "삼성중공업",
     "status": "보류",
     "note": "성장 정체성·현금흐름은 충족하나 삼성그룹 상한(5) 초과로 편입 불가 — 삼성 계열 편성이 줄면 첫 후보. 편입 전 엔진 신호 3종 확인 필요. (HD현대중공업 추세 붕괴 대체 1순위)",
     "asOf": "2026-10-26",
     "why": "3년 매출 연평균 21.5% · FCF 마진 12.6% · 3년 평균 ROIC 6.1%",
     "url": "https://m.stock.naver.com/domestic/stock/010140/total"
    },
    {
     "ticker": "079550",
     "name": "LIG디펜스앤에어로스페이스",
     "status": "보류",
     "note": "FCF 적자·자산 증가율 30%대, 3분기 실적 하회 전망과 제재 심의·증자 일정이 변수.",
     "asOf": "2026-10-26",
     "why": "3년 매출 연평균 24.7% · FCF 마진 -17.5% · 3년 평균 ROIC 10.7%",
     "url": "https://m.stock.naver.com/domestic/stock/079550/total"
    },
    {
     "ticker": "039030",
     "name": "이오테크닉스",
     "status": "보류",
     "note": "3년 매출 연평균이 음수라 성장 지속성 미달, 장기 결격 규칙(14일 이후) 때 재검토.",
     "asOf": "2026-10-26",
     "why": "3년 매출 연평균 -5.2% · FCF 마진 25.3% · 3년 평균 ROIC 5.8%",
     "url": "https://m.stock.naver.com/domestic/stock/039030/total"
    },
    {
     "ticker": "062040",
     "name": "산일전기",
     "status": "보류",
     "note": "성장 지표 최상위(3년 매출 연평균 67%·3년 평균 ROIC 22.8%)지만 3분기 실적 발표 전, 10월 하순 이후 급락 원인 미확인, 전력기기 편중.",
     "asOf": "2026-11-05",
     "why": "3년 매출 연평균 67% · FCF 마진 20% · 3년 평균 ROIC 22.8%",
     "url": "https://m.stock.naver.com/domestic/stock/062040/total"
    },
    {
     "ticker": "058470",
     "name": "리노공업",
     "status": "보류",
     "note": "파업 영향 3분기 감익 추정, 3분기 실적과 4분기 정상화 확인 전.",
     "asOf": "2026-11-05",
     "why": "3년 매출 연평균 4.9% · FCF 마진 32.1% · 3년 평균 ROIC 16.8%",
     "url": "https://m.stock.naver.com/domestic/stock/058470/total"
    },
    {
     "ticker": "006260",
     "name": "LS",
     "status": "검증 대기",
     "why": "3년 매출 연평균 22.1% · FCF 마진 -3% · 3년 평균 ROIC 5.9%",
     "url": "https://m.stock.naver.com/domestic/stock/006260/total"
    },
    {
     "ticker": "007340",
     "name": "DN오토모티브",
     "status": "검증 대기",
     "why": "3년 매출 연평균 5.2% · FCF 마진 2.5% · 3년 평균 ROIC 10.6%",
     "url": "https://m.stock.naver.com/domestic/stock/007340/total"
    },
    {
     "ticker": "000500",
     "name": "가온전선",
     "status": "검증 대기",
     "why": "3년 매출 연평균 21.6% · FCF 마진 0.7% · 3년 평균 ROIC 6%",
     "url": "https://m.stock.naver.com/domestic/stock/000500/total"
    }
   ]
  },
  "korea|value": {
   "eligible": 48,
   "defects": [
    {
     "ticker": "000270",
     "name": "기아",
     "state": "감시",
     "flags": [],
     "note": "추세 붕괴 — 11/20·11/23 이틀 코스피 약 −8.4% 시장 급락(외국인 7거래일 연속 순매도)에 함께 밀린 것이고 회사 고유 악재는 확인되지 않았다. 이익 개선 없음 조건은 확정 3분기 영업이익 +24.3% 로 회복이 확인된 상태 그대로이며, 4분기 감소나 연간 감소가 확정되면 실질로 다시 본다.",
     "judged": "2026-11-23",
     "verdict": "형식",
     "triedAt": "2026-10-30"
    },
    {
     "ticker": "001120",
     "name": "LX인터내셔널",
     "state": "감시",
     "flags": [
      {
       "k": "theme",
       "msg": "주제 기준 미달 — 정체성 조건 미달: 시총 순위 257위 — 상위 200 안이어야 한다",
       "fresh": false
      }
     ],
     "note": "주제 기준 미달(시총 순위 257위 — 상위 200 안이어야 한다)은 주가 하락에서 생긴 경계 이탈이고 EBIT/EV 6.7%·FCF/시총 8.4%로 저평가 정체성은 통과한다. 3분기 영업이익 +120.8%로 1~3분기 누적이 지난해 연간을 넘었다. 12/22·12/24 증권사들이 4분기 자원 부문 부진과 2027년 소폭 감익을 전망해 이익 개선 조건 미달로 이어지는지 감시한다.",
     "judged": "2026-12-27",
     "verdict": "형식"
    },
    {
     "ticker": "267270",
     "name": "HD건설기계",
     "state": "감시",
     "flags": [
      {
       "k": "theme",
       "msg": "주제 기준 미달 — 정체성 조건 미달(EBIT/EV·FCF 수익률 상위 30%): EBIT/EV 3.4% · FCF/시총 0.5% — 둘 중 하나가 문턱(6% · 7.4%) 이상이어야 한다",
       "fresh": false
      }
     ],
     "note": "주제 기준 미달(저평가 정체성 — EBIT/EV 3.4%·FCF/시총 0.5%)은 합병 회계 왜곡이다 — 스크린 재무는 합병 전 존속법인 단독 2025 결산인데 시총은 2026-01 HD현대인프라코어 흡수합병 뒤 주식 수(결산 때의 약 2.7배)로 잰다. 3분기 매출·영업이익은 합병 전 합산 대비 +6.1%·+23.9%이고, 합병이 반영된 2026 결산이 들어가는 2027-03 스크린에서 다시 본다.",
     "judged": "2026-12-27",
     "verdict": "형식"
    },
    {
     "ticker": "066570",
     "name": "LG전자",
     "state": "감시",
     "flags": [
      {
       "k": "theme",
       "msg": "주제 기준 미달 — 정체성 조건 미달(EBIT/EV·FCF 수익률 상위 30%): EBIT/EV 5.8% · FCF/시총 5.8% — 둘 중 하나가 문턱(6% · 7.4%) 이상이어야 한다",
       "fresh": false
      }
     ],
     "note": "주제 기준 미달(저평가 정체성 — EBIT/EV 5.8%·FCF/시총 5.8%, 문턱 6%·7.4%)은 EBIT/EV 가 문턱에 0.2%p 모자란 경계 이탈이다. 11/20~12/24 주가 약 +36%에서 생겼고, 3분기 영업이익 +13.5%·4분기 흑자 전환 전망·자사주 소각(결산 뒤 주식 수 −5.2%)으로 사업은 나빠지지 않았다.",
     "judged": "2026-12-27",
     "verdict": "형식"
    }
   ],
   "list": [
    {
     "ticker": "181710",
     "name": "NHN",
     "status": "보류",
     "note": "3분기 매출 +21.2%·영업이익 +112.6%로 강하지만 정체성 근거인 FCF/시총이 2027년 말까지의 대규모 AI 데이터센터 투자로 깨질 수 있다. 3년 평균 ROIC 가 낮다.",
     "asOf": "2026-12-27",
     "why": "EBIT/EV 4.8% · FCF/시총 12.6% · 매출 성장 2.4%",
     "url": "https://m.stock.naver.com/domestic/stock/181710/total"
    },
    {
     "ticker": "004170",
     "name": "신세계",
     "status": "보류",
     "note": "3분기 영업이익 +64.7%로 3분기 최대지만 11월 증권사 목표가가 일제히 내려갔고 12/8에도 추가 하향이 나왔다. 12월 백화점 매출 감소와 외국인 매출 증가율 둔화 — 4분기 감익이 아닌지 확인 뒤 재검토. EBIT/EV 는 문턱 경계, FCF/시총은 넉넉하다.",
     "asOf": "2026-12-27",
     "why": "EBIT/EV 6% · FCF/시총 18.4% · 매출 성장 5.5%",
     "url": "https://m.stock.naver.com/domestic/stock/004170/total"
    },
    {
     "ticker": "002790",
     "name": "아모레퍼시픽홀딩스",
     "status": "보류",
     "note": "3분기 연결 매출·영업이익 증가는 재확인했지만 컨센서스 목표가가 날짜 지난 집계 두 곳뿐이고 증권사 리포트를 특정하지 못했다.",
     "asOf": "2026-11-20",
     "why": "EBIT/EV 14.9% · FCF/시총 26.1% · 매출 성장 8.5%",
     "url": "https://m.stock.naver.com/domestic/stock/002790/total"
    },
    {
     "ticker": "007070",
     "name": "GS리테일",
     "status": "보류",
     "note": "편의점·슈퍼·홈쇼핑 개선으로 상반기 영업이익이 늘었지만 작년 3분기 높은 기저를 넘는지 3분기 실적 확인이 필요하다.",
     "asOf": "2026-11-04",
     "why": "EBIT/EV 6.6% · FCF/시총 40% · 매출 성장 3.3%",
     "near": "정체성 조건 미달: 시총 순위 210위 — 상위 200 안이어야 한다",
     "url": "https://m.stock.naver.com/domestic/stock/007070/total"
    },
    {
     "ticker": "014680",
     "name": "한솔케미칼",
     "status": "보류",
     "note": "EBIT/EV 로 정체성은 통과하지만 FCF/시총은 문턱 미달이고 최근 분기 영업이익 −0.6%로 정체다. 3분기 실적 기사와 그 뒤 목표가 리포트를 찾지 못했다.",
     "asOf": "2026-12-27",
     "why": "EBIT/EV 6.9% · FCF/시총 5.9% · 매출 성장 13.9%",
     "url": "https://m.stock.naver.com/domestic/stock/014680/total"
    },
    {
     "ticker": "082740",
     "name": "한화엔진",
     "status": "보류",
     "note": "저평가 정체성은 FCF/시총으로만 통과하고(조선 기자재 선수금 효과 가능) 무배당·이익 변동이 커 이익 안정성 점수와 맞지 않는다. 3분기 컨센서스 하회 뒤 목표가 30% 넘게 하향.",
     "asOf": "2026-12-27",
     "why": "EBIT/EV 5.1% · FCF/시총 12% · 매출 성장 14%",
     "url": "https://m.stock.naver.com/domestic/stock/082740/total"
    },
    {
     "ticker": "033780",
     "name": "KT&G",
     "status": "검증 대기",
     "why": "EBIT/EV 7.3% · FCF/시총 -0.3% · 매출 성장 11.4%",
     "url": "https://m.stock.naver.com/domestic/stock/033780/total"
    },
    {
     "ticker": "021240",
     "name": "코웨이",
     "status": "검증 대기",
     "why": "EBIT/EV 9.9% · FCF/시총 -2.8% · 매출 성장 15.2%",
     "url": "https://m.stock.naver.com/domestic/stock/021240/total"
    },
    {
     "ticker": "012750",
     "name": "에스원",
     "status": "검증 대기",
     "why": "EBIT/EV 6.9% · FCF/시총 5.3% · 매출 성장 3%",
     "url": "https://m.stock.naver.com/domestic/stock/012750/total"
    },
    {
     "ticker": "024110",
     "name": "기업은행",
     "status": "검증 대기",
     "why": "EBIT/EV 1.4% · 매출 성장 -9.9%",
     "cap": "금융 상한",
     "url": "https://m.stock.naver.com/domestic/stock/024110/total"
    },
    {
     "ticker": "010140",
     "name": "삼성중공업",
     "status": "검증 대기",
     "why": "EBIT/EV 5.3% · FCF/시총 9.6% · 매출 성장 7.5%",
     "url": "https://m.stock.naver.com/domestic/stock/010140/total"
    },
    {
     "ticker": "001720",
     "name": "신영증권",
     "status": "검증 대기",
     "why": "매출 성장 28.6%",
     "nofx": 1,
     "cap": "금융 상한",
     "url": "https://m.stock.naver.com/domestic/stock/001720/total"
    }
   ]
  },
  "korea|dividend": {
   "eligible": 35,
   "defects": [
    {
     "ticker": "029780",
     "name": "삼성카드",
     "state": "감시",
     "flags": [],
     "note": "3분기 순이익이 전년보다 13.5% 줄어 컨센서스를 밑돌았다. 조달·대손 비용 증가라는 업황 요인이고 증권사들은 목표가를 낮추면서도 매수 의견을 유지했으며 연간 배당은 전년과 같을 것으로 전망된다.",
     "judged": "2026-10-29",
     "verdict": "형식"
    },
    {
     "ticker": "139130",
     "name": "iM금융지주",
     "state": "감시",
     "flags": [],
     "note": "3분기 누적 순이익은 판관비 증가로 소폭 줄었지만 이자이익이 늘고 보통주자본비율이 역대 최고다. 배당 삭감 발표는 없고 회사는 주주환원을 자사주 매입·소각 중심으로 늘리는 방향을 밝혔다.",
     "judged": "2026-11-07",
     "verdict": "형식"
    },
    {
     "ticker": "005850",
     "name": "에스엘",
     "state": "감시",
     "flags": [],
     "note": "3분기 연결 영업이익 461억원(전년 대비 −32.5%)이 증권가 추정을 크게 밑돌았다 — 판관비·보증수리 비용 증가 탓이고 매출은 +4.7%다. 1·2분기 영업이익이 각각 21%·18.8% 늘어 1~3분기 누적은 아직 증가이고 배당성향 40% 이상 방침은 그대로다. 4분기도 감익이거나 배당 방침이 후퇴하면 실질로 다시 본다.",
     "judged": "2026-11-22",
     "verdict": "형식"
    },
    {
     "ticker": "030200",
     "name": "KT",
     "state": "감시",
     "flags": [],
     "note": "5거래일 -4.1% 급락의 원인이 회사 고유 악재인지 시장 요인인지 가려지지 않았다. 배당 하한 2,400원과 자사주 정책 훼손 사건은 확인되지 않아 급락 원인 확인 전까지 감시한다.",
     "judged": "2026-12-03",
     "verdict": "형식",
     "by": "ai"
    },
    {
     "ticker": "047050",
     "name": "포스코인터내셔널",
     "state": "감시",
     "flags": [],
     "note": "추세 붕괴 — 11월 코스피 급락(11/20 −5.21%·11/23 −3.31%)과 기관·외국인 순매도 속 올해 상승분을 되돌린 것이다. 3분기 매출 +9.6%·영업이익 +24.0% 로 배당 논거를 훼손하는 실적·가이던스 변화는 없다.",
     "judged": "2026-11-23",
     "verdict": "형식"
    }
   ],
   "list": [
    {
     "ticker": "383220",
     "name": "F&F",
     "status": "보류",
     "note": "3분기 실적 발표 전이고 2분기 영업이익이 컨센서스를 밑돌았으며 이익 변동이 배당 후보 중 가장 크다.",
     "asOf": "2026-11-07",
     "why": "배당 비감소 4년 · 배당성향 25.4% · 배당 4.4%",
     "url": "https://m.stock.naver.com/domestic/stock/383220/total"
    },
    {
     "ticker": "003690",
     "name": "코리안리",
     "status": "보류",
     "note": "금융(편중 유지), 컨센서스 2곳 교차확인 실패.",
     "asOf": "2026-11-05",
     "why": "배당 비감소 3년 · 배당성향 31.3% · 배당 4.6%",
     "cap": "금융 상한",
     "url": "https://m.stock.naver.com/domestic/stock/003690/total"
    },
    {
     "ticker": "031210",
     "name": "서울보증보험",
     "status": "보류",
     "note": "금융 업종 상한에 걸리고 목표가를 내는 증권사 1곳뿐인 블로커 유지.",
     "asOf": "2026-10-23",
     "why": "배당 비감소 1년 · 배당성향 74.5% · 배당 10.3%",
     "cap": "금융 상한",
     "url": "https://m.stock.naver.com/domestic/stock/031210/total"
    },
    {
     "ticker": "030000",
     "name": "제일기획",
     "status": "보류",
     "note": "삼성그룹 계열이라 삼성그룹 상한 5 초과를 해소하지 못하고 2026E 영업이익 감익 추정 블로커 유지.",
     "asOf": "2026-10-23",
     "why": "배당 비감소 2년 · 배당성향 60% · 배당 6.3%",
     "url": "https://m.stock.naver.com/domestic/stock/030000/total"
    },
    {
     "ticker": "009970",
     "name": "영원무역홀딩스",
     "status": "보류",
     "note": "8월 밸류업(배당성향 30%·자사주 매입) 확인, 지주사 연결 왜곡과 컨센서스 부재가 블로커.",
     "asOf": "2026-10-26",
     "why": "배당 비감소 4년 · 배당성향 20.8% · 배당 3.9%",
     "url": "https://m.stock.naver.com/domestic/stock/009970/total"
    },
    {
     "ticker": "000240",
     "name": "한국앤컴퍼니",
     "status": "보류",
     "note": "배당 지속성은 양호하나 경영권 분쟁 소송과 실적·컨센서스 미확인.",
     "asOf": "2026-10-26",
     "why": "배당 비감소 4년 · 배당성향 30% · 배당 4.8%",
     "url": "https://m.stock.naver.com/domestic/stock/000240/total"
    },
    {
     "ticker": "018670",
     "name": "SK가스",
     "status": "보류",
     "note": "2분기 영업손실로 이익 안정성이 배당 주제에 못 미치고 3분기 실적 발표 전.",
     "asOf": "2026-11-07",
     "why": "배당 비감소 4년 · 배당성향 34.5% · 배당 4.3%",
     "url": "https://m.stock.naver.com/domestic/stock/018670/total"
    },
    {
     "ticker": "001800",
     "name": "오리온홀딩스",
     "status": "보류",
     "note": "배당 증액·최소 배당 계획은 확인했지만 지주사 목표가를 내는 최근 리포트가 네이버 집계 외에 없다.",
     "asOf": "2026-11-07",
     "why": "배당 비감소 4년 · 배당성향 54.7% · 배당 6.4%",
     "url": "https://m.stock.naver.com/domestic/stock/001800/total"
    },
    {
     "ticker": "005380",
     "name": "현대차",
     "status": "보류",
     "note": "분기배당 유지와 연간 최소 배당 정책은 지켜지고 있지만 3분기에 연간 판매·영업이익률 목표를 낮췄고 1~3분기 누적 영업이익이 줄어 이익 안정성 확인이 더 필요하다.",
     "asOf": "2026-11-04",
     "why": "배당 비감소 0년 · 배당성향 27.7% · 배당 3.2%",
     "near": "정체성 조건 미달: 배당수익률 3.2% — 3.5% 이상이어야 한다",
     "url": "https://m.stock.naver.com/domestic/stock/005380/total"
    },
    {
     "ticker": "033780",
     "name": "KT&G",
     "status": "검증 대기",
     "why": "배당 비감소 1년 · 배당성향 57.6% · 배당 4.1%",
     "url": "https://m.stock.naver.com/domestic/stock/033780/total"
    },
    {
     "ticker": "021240",
     "name": "코웨이",
     "status": "검증 대기",
     "why": "배당 비감소 0년 · 배당성향 22.2% · 배당 4.2%",
     "url": "https://m.stock.naver.com/domestic/stock/021240/total"
    },
    {
     "ticker": "024110",
     "name": "기업은행",
     "status": "검증 대기",
     "why": "배당 비감소 0년 · 배당성향 30.8% · 배당 6.7%",
     "cap": "금융 상한",
     "url": "https://m.stock.naver.com/domestic/stock/024110/total"
    }
   ]
  },
  "us|core": {
   "eligible": 58,
   "defects": [
    {
     "ticker": "GOOGL",
     "name": "Alphabet",
     "state": "감시",
     "flags": [],
     "note": "10/28 실적 뒤 급락은 투자 평가손과 AI 설비투자 대비 잉여현금흐름 적자 우려 때문이다. 매출 +25%·클라우드 매출 두 배 성장·연간 capex 가이던스 유지로 사업 논거는 그대로라 형식 판정, 현금흐름 추이를 감시한다.",
     "judged": "2026-10-29",
     "verdict": "형식"
    }
   ],
   "list": [
    {
     "ticker": "KLAC",
     "name": "KLA",
     "status": "보류",
     "note": "영업이익률·자본효율은 최상위지만 반도체 장비 사이클 업종이라 이익 변동이 크고 β 가 높아(일간 약 2.9) 미국 편성 β 를 크게 올린다.",
     "asOf": "2026-11-15",
     "why": "매출 성장 23.9% · 주식 수 연 -1.8%",
     "url": "https://m.stock.naver.com/worldstock/stock/KLAC.O/total"
    },
    {
     "ticker": "ETN",
     "name": "Eaton",
     "status": "보류",
     "note": "3분기 데이터센터 수요로 사상 최대 실적이지만 3년 평균 ROIC 자료가 없어 우량 정체성을 판정할 수 없고 시총 순위가 상위 120 경계다. 성장 주제에 더 맞다.",
     "asOf": "2026-11-15",
     "why": "매출 성장 10.3% · 주식 수 연 -2.1%",
     "near": "정체성 조건 미달: 시총 순위 121위 — 상위 120 안이어야 한다",
     "url": "https://m.stock.naver.com/worldstock/stock/ETN/total"
    },
    {
     "ticker": "VRTX",
     "name": "Vertex Pharmaceuticals Incorporated",
     "status": "보류",
     "note": "낭포성 섬유증 독점·3년 평균 ROIC 약 24%·순현금으로 우량 품질은 최상위이지만 시총 순위가 상위 120 경계(118위)라 편입 직후 주제 기준 미달이 될 수 있다. 3분기 비GAAP EPS 컨센서스 하회, 매출 약 95%가 CF.",
     "asOf": "2026-11-15",
     "why": "3년 평균 ROIC 24.1% · 매출 성장 8.9% · 주식 수 연 0%",
     "url": "https://m.stock.naver.com/worldstock/stock/VRTX.O/total"
    },
    {
     "ticker": "APP",
     "name": "AppLovin",
     "status": "검증 대기",
     "why": "3년 평균 ROIC 51.6% · 매출 성장 70% · 주식 수 연 -1.7%",
     "url": "https://m.stock.naver.com/worldstock/stock/APP.O/total"
    },
    {
     "ticker": "DELL",
     "name": "Dell Technologies",
     "status": "검증 대기",
     "why": "3년 평균 ROIC 29% · 매출 성장 18.8% · 주식 수 연 -5%",
     "url": "https://m.stock.naver.com/worldstock/stock/DELL.K/total"
    },
    {
     "ticker": "FTNT",
     "name": "Fortinet",
     "status": "검증 대기",
     "why": "매출 성장 14.2% · 주식 수 연 -0.9%",
     "url": "https://m.stock.naver.com/worldstock/stock/FTNT.O/total"
    },
    {
     "ticker": "XOM",
     "name": "Exxonmobil",
     "status": "검증 대기",
     "why": "매출 성장 -5% · 주식 수 연 0.2%",
     "url": "https://m.stock.naver.com/worldstock/stock/XOM/total"
    },
    {
     "ticker": "MS",
     "name": "Morgan Stanley",
     "status": "검증 대기",
     "why": "매출 성장 11.5% · 주식 수 연 -1.2%",
     "url": "https://m.stock.naver.com/worldstock/stock/MS/total"
    },
    {
     "ticker": "HD",
     "name": "Home Depot",
     "status": "검증 대기",
     "why": "3년 평균 ROIC 31.9% · 매출 성장 3.2% · 주식 수 연 0.2%",
     "url": "https://m.stock.naver.com/worldstock/stock/HD/total"
    },
    {
     "ticker": "COP",
     "name": "ConocoPhillips",
     "status": "검증 대기",
     "why": "매출 성장 4.9% · 주식 수 연 6.1%",
     "url": "https://m.stock.naver.com/worldstock/stock/COP/total"
    },
    {
     "ticker": "IBKR",
     "name": "Interactive Brokers",
     "status": "검증 대기",
     "why": "매출 성장 23.4% · 주식 수 연 1.8%",
     "url": "https://m.stock.naver.com/worldstock/stock/IBKR.O/total"
    },
    {
     "ticker": "BRK.A",
     "name": "Berkshire Hathaway Class A",
     "status": "검증 대기",
     "why": "매출 성장 -1%",
     "url": "https://m.stock.naver.com/worldstock/stock/BRKa/total"
    }
   ]
  },
  "us|growth": {
   "eligible": 69,
   "defects": [
    {
     "ticker": "MU",
     "name": "마이크론 테크놀로지",
     "state": "감시",
     "flags": [
      {
       "k": "drop",
       "msg": "5거래일 -11.6%(시장 중앙값 3.6%) 급락 — 원인 확인",
       "fresh": false
      },
      {
       "k": "tpcut",
       "msg": "컨센서스 목표가 14일 새 -10.5% 하향 — 논거 확인",
       "fresh": false
      }
     ],
     "note": "목표가 하향 신호는 12월 증권사들이 메모리 사이클 정점·공급 증가 우려로 적용 배수를 낮춘 결과다(번스타인·웰스파고 하향, 스티펠·도이치·BofA·모건스탠리 목표가 인하 — 대부분 매수 의견 유지). 같은 기간 1Q FY27 매출이 가이던스 상단을 넘었고 2Q 매출 가이던스도 1분기보다 높아 실적 논거는 훼손되지 않았다. 2Q 가이던스 하향이나 HBM 가격 하락이 확인되면 실질로 다시 본다.",
     "judged": "2026-12-28",
     "verdict": "형식"
    },
    {
     "ticker": "AMAT",
     "name": "Applied Materials",
     "state": "감시",
     "flags": [
      {
       "k": "drop",
       "msg": "5거래일 -8.9%(시장 중앙값 3.6%) 급락 — 원인 확인",
       "fresh": false
      }
     ],
     "note": "5거래일 하락은 수출통제 현대화법(MATCH 법 포함 — 적성국 기업에 반도체 장비 판매 차단, 동맹 장비사 150일 안 정렬 요구)이 12/20 상원·12/21 하원(331-0)을 통과한 데 따른 장비주 전반 매도다. 대통령 서명·상무부 세부 규정·회사 영향 수치가 아직 없고 가이던스 변경 없음 — 서명 뒤 회사가 중국 매출 영향을 하향 가이던스로 밝히면 실질.",
     "judged": "2026-12-24",
     "verdict": "형식"
    }
   ],
   "list": [
    {
     "ticker": "CDNS",
     "name": "Cadence Design Systems",
     "status": "검증 통과",
     "note": "3분기 매출 +22%·핵심 EDA +20%, 연간 가이던스 세 차례 상향, 3년 평균 ROIC 41%·FCF 마진 30%·순현금. 헥사곤 인수(30% 주식 지급)로 2026년 자산 증가·GAAP 이익 정체, β 1.70·반도체 노출로 그룹 쏠림을 키운다.",
     "asOf": "2026-12-01",
     "why": "3년 매출 연평균 14.1% · FCF 마진 30% · 3년 평균 ROIC 41%",
     "url": "https://m.stock.naver.com/worldstock/stock/CDNS.O/total"
    },
    {
     "ticker": "FTNT",
     "name": "Fortinet",
     "status": "보류",
     "note": "3분기 매출 +20%·billings +29%였지만 제품 성장이 52%→37%로 꺾이고 서비스 가이던스를 낮췄다 — 제품 교체 주기 정점 우려, 컨센서스 보유 의견. 4분기 제품 성장과 2027 가이던스 확인 필요.",
     "asOf": "2026-12-01",
     "why": "3년 매출 연평균 15.5% · FCF 마진 32.7%",
     "url": "https://m.stock.naver.com/worldstock/stock/FTNT.O/total"
    },
    {
     "ticker": "SCCO",
     "name": "Southern Copper",
     "status": "검증 대기",
     "why": "3년 매출 연평균 10.1% · FCF 마진 25.5% · 3년 평균 ROIC 35.4%",
     "url": "https://m.stock.naver.com/worldstock/stock/SCCO.K/total"
    },
    {
     "ticker": "TT",
     "name": "Trane Technologies",
     "status": "검증 대기",
     "why": "3년 매출 연평균 10.1% · FCF 마진 13.2% · 3년 평균 ROIC 24.6%",
     "url": "https://m.stock.naver.com/worldstock/stock/TT/total"
    },
    {
     "ticker": "AMD",
     "name": "Advanced Micro Devices",
     "status": "검증 대기",
     "why": "3년 매출 연평균 13.6% · FCF 마진 19.4% · 3년 평균 ROIC 2.8%",
     "url": "https://m.stock.naver.com/worldstock/stock/AMD.O/total"
    },
    {
     "ticker": "ETN",
     "name": "Eaton",
     "status": "검증 대기",
     "why": "3년 매출 연평균 9.8% · FCF 마진 12.9%",
     "url": "https://m.stock.naver.com/worldstock/stock/ETN/total"
    },
    {
     "ticker": "GEV",
     "name": "GE Vernova",
     "status": "검증 대기",
     "why": "3년 매출 연평균 8.7% · FCF 마진 9.7% · 3년 평균 ROIC 18.2%",
     "url": "https://m.stock.naver.com/worldstock/stock/GEV/total"
    },
    {
     "ticker": "DELL",
     "name": "Dell Technologies",
     "status": "검증 대기",
     "why": "3년 매출 연평균 3.5% · FCF 마진 7.5% · 3년 평균 ROIC 29%",
     "url": "https://m.stock.naver.com/worldstock/stock/DELL.K/total"
    },
    {
     "ticker": "CAT",
     "name": "Caterpillar",
     "status": "검증 대기",
     "why": "3년 매출 연평균 4.4% · FCF 마진 13.2% · 3년 평균 ROIC 21.5%",
     "url": "https://m.stock.naver.com/worldstock/stock/CAT/total"
    },
    {
     "ticker": "MRVL",
     "name": "Marvell Technology",
     "status": "검증 대기",
     "why": "3년 매출 연평균 11.4% · FCF 마진 17% · 3년 평균 ROIC 0.1%",
     "url": "https://m.stock.naver.com/worldstock/stock/MRVL.O/total"
    },
    {
     "ticker": "STX",
     "name": "Seagate Technology",
     "status": "검증 대기",
     "why": "3년 매출 연평균 -5.2% · FCF 마진 9% · 3년 평균 ROIC 29.1%",
     "url": "https://m.stock.naver.com/worldstock/stock/STX.O/total"
    },
    {
     "ticker": "AME",
     "name": "AMETEK",
     "status": "검증 대기",
     "why": "3년 매출 연평균 6.4% · FCF 마진 22.6% · 3년 평균 ROIC 11.9%",
     "url": "https://m.stock.naver.com/worldstock/stock/AME/total"
    }
   ]
  },
  "us|value": {
   "eligible": 79,
   "defects": [
    {
     "ticker": "GM",
     "name": "General Motors",
     "state": "감시",
     "flags": [
      {
       "k": "theme",
       "msg": "주제 기준 미달 — 매출 역성장(가치 함정)",
       "fresh": false
      }
     ],
     "note": "매출 역성장 필터(2025년 결산 매출 감소)에 걸렸다 — 2026년 2·3분기 매출이 각각 1.9%·2.9% 늘어 역성장이 이어지지 않았고 3분기 조정 EBIT도 21.6% 늘었다. 최근 분기 성장·4분기 순이익 조건은 분기 자료가 없어 잴 수 없다(3분기 순이익 흑자).",
     "judged": "2026-11-14",
     "verdict": "형식"
    },
    {
     "ticker": "C",
     "name": "Citigroup",
     "state": "감시",
     "flags": [
      {
       "k": "theme",
       "msg": "주제 기준 미달 — 정체성 조건 미달: 매출·EBIT 모두 줄었다 — 최근 분기 매출 자료 없음 · EBIT −50.6%(둘 중 하나가 증가여야 한다)",
       "fresh": false
      }
     ],
     "note": "매출·EBIT 증가 조건에 걸렸으나 최근 분기 매출·순이익 −100%는 결측 오류로 보이며, 3분기 순이익 52억 달러·매출 238억 달러로 성장이 확인된다. 다음 실적 발표 때 데이터 정정 여부를 본다.",
     "judged": "2026-12-15",
     "verdict": "형식",
     "by": "ai"
    },
    {
     "ticker": "CI",
     "name": "Cigna",
     "state": "감시",
     "flags": [
      {
       "k": "trend",
       "msg": "추세 붕괴(단·중·장기 모두 매도 이하)",
       "fresh": false
      }
     ],
     "note": "추세 붕괴(단·중·장기 적극매도)가 11월부터 이어지지만 회사 고유 악재는 확인되지 않았다 — 12/11 8-K 에서 2026년 조정 EPS 가이던스 최소 30.60달러를 다시 확인했고, 12월 새 PBM 입법이나 CRUSH 규칙 확정은 없다(의견 마감 1/19). 관리의료 업종 동반 매도로 형식을 유지하되, 2/4 4분기 발표의 2027 가이던스가 이익 성장 목표를 낮추거나 CRUSH 최종안이 사업을 직접 겨냥하면 실질로 다시 본다.",
     "judged": "2026-12-27",
     "verdict": "형식"
    }
   ],
   "list": [
    {
     "ticker": "NTAP",
     "name": "NetApp",
     "status": "검증 통과",
     "note": "1분기(FY27) 매출 30% 증가(추가 1주 제외 26%)·비GAAP EPS 66% 증가, 연간 매출·EPS 가이던스 상향. 하반기 성장 둔화 전망과 잉여현금흐름 감소·매출총이익률 하락이 리스크다.",
     "asOf": "2026-11-04",
     "why": "EBIT/EV 4.2% · FCF/시총 4.6% · 매출 성장 5.4%",
     "url": "https://m.stock.naver.com/worldstock/stock/NTAP.O/total"
    },
    {
     "ticker": "KR",
     "name": "Kroger",
     "status": "보류",
     "note": "2분기 조정 EPS 5% 증가·연간 EPS 가이던스 유지. 동일점 매출 증가가 거의 멈춰 연간 동일점 매출 가이던스를 낮췄다 — 다음 분기 동일점 매출 회복 확인 필요.",
     "asOf": "2026-11-04",
     "why": "EBIT/EV 3.5% · FCF/시총 8.6% · 매출 성장 0.4%",
     "url": "https://m.stock.naver.com/worldstock/stock/KR/total"
    },
    {
     "ticker": "WFC",
     "name": "Wells Fargo &",
     "status": "검증 대기",
     "why": "매출 성장 -3.8%",
     "url": "https://m.stock.naver.com/worldstock/stock/WFC/total"
    },
    {
     "ticker": "ROST",
     "name": "Ross Stores",
     "status": "검증 대기",
     "why": "EBIT/EV 4.6% · FCF/시총 3.6% · 매출 성장 7.7%",
     "url": "https://m.stock.naver.com/worldstock/stock/ROST.O/total"
    },
    {
     "ticker": "JPM",
     "name": "JPMorgan Chase &",
     "status": "검증 대기",
     "why": "매출 성장 2.8%",
     "url": "https://m.stock.naver.com/worldstock/stock/JPM/total"
    },
    {
     "ticker": "AZO",
     "name": "AutoZone",
     "status": "검증 대기",
     "why": "EBIT/EV 6.3% · FCF/시총 3.7% · 매출 성장 2.4%",
     "url": "https://m.stock.naver.com/worldstock/stock/AZO/total"
    },
    {
     "ticker": "ADSK",
     "name": "Autodesk",
     "status": "검증 대기",
     "why": "EBIT/EV 3.5% · FCF/시총 5.3% · 매출 성장 17.5%",
     "url": "https://m.stock.naver.com/worldstock/stock/ADSK.O/total"
    },
    {
     "ticker": "XYZ",
     "name": "Block",
     "status": "검증 대기",
     "why": "EBIT/EV 3.7% · FCF/시총 5.4% · 매출 성장 0.3%",
     "url": "https://m.stock.naver.com/worldstock/stock/XYZ/total"
    },
    {
     "ticker": "BNY",
     "name": "Bank of New York Mellon",
     "status": "검증 대기",
     "why": "FCF/시총 5.4% · 매출 성장 7.8%",
     "url": "https://m.stock.naver.com/worldstock/stock/BNY/total"
    },
    {
     "ticker": "AIG",
     "name": "American International",
     "status": "검증 대기",
     "why": "매출 성장 -1.7%",
     "url": "https://m.stock.naver.com/worldstock/stock/AIG/total"
    },
    {
     "ticker": "CVS",
     "name": "CVS Health",
     "status": "검증 대기",
     "why": "EBIT/EV 3% · FCF/시총 7.6% · 매출 성장 7.8%",
     "url": "https://m.stock.naver.com/worldstock/stock/CVS/total"
    },
    {
     "ticker": "MET",
     "name": "MetLife",
     "status": "검증 대기",
     "why": "EBIT/EV 18.8% · 매출 성장 8.5%",
     "url": "https://m.stock.naver.com/worldstock/stock/MET/total"
    }
   ]
  },
  "us|dividend": {
   "eligible": 82,
   "defects": [
    {
     "ticker": "KO",
     "name": "Coca-Cola",
     "state": "감시",
     "flags": [
      {
       "k": "theme",
       "msg": "주제 기준 미달 — 정체성 조건 미달: 배당수익률 2.3% — 2.5% 이상이어야 한다",
       "fresh": false
      }
     ],
     "note": "배당수익률 2.2% — 하한 2.5% 미달은 주가 상승 몫이다. 2026-02 분기 배당을 0.51→0.53달러로 올려 64년 연속 증액했고 증액 당시 수익률은 하한 위였다. 3분기 유기적 매출 +7%·조정 EPS +11%로 사업 악화는 없다.",
     "judged": "2026-11-15",
     "verdict": "형식"
    },
    {
     "ticker": "JNJ",
     "name": "Johnson & Johnson",
     "state": "감시",
     "flags": [
      {
       "k": "theme",
       "msg": "주제 기준 미달 — 정체성 조건 미달: 배당수익률 2.1% — 2.5% 이상이어야 한다",
       "fresh": false
      }
     ],
     "note": "배당수익률 1.9% — 하한 2.5% 미달은 주가 상승 몫이다. 2026-04 분기 배당을 1.30→1.34달러로 올려 64년 연속 증액했고 배당성향은 약 50%다. 하한 회복엔 주가가 약 25% 내려야 해 형식 상태가 길어질 수 있다.",
     "judged": "2026-11-15",
     "verdict": "형식"
    },
    {
     "ticker": "MDT",
     "name": "메드트로닉",
     "state": "감시",
     "flags": [
      {
       "k": "theme",
       "msg": "주제 기준 미달 — 정체성 조건 미달: 배당성향 109.1% — 100% 이하여야 한다",
       "fresh": false
      }
     ],
     "note": "배당성향이 100% 이하 조건을 넘어 109.1%로 올랐다 — 10월 15일 MiniMed 분리의 회계 효과로 GAAP 이익이 왜곡된 것이고, 조정 EPS 가이던스는 유지했다.",
     "judged": "2026-12-07",
     "verdict": "형식",
     "by": "ai"
    },
    {
     "ticker": "MTB",
     "name": "M&T Bank",
     "state": "감시",
     "flags": [
      {
       "k": "theme",
       "msg": "주제 기준 미달 — 정체성 조건 미달: 시총 순위 488위 — 상위 450 안이어야 한다",
       "fresh": false
      }
     ],
     "note": "시총 순위 488위 — 상위 450 미달은 지역은행 업종 주가 하락(11/6 뒤 약 −13%, PNC 동반)에서 생긴 경계 이탈이다. 3분기 희석 EPS 5.04달러(전년 4.82달러)·순이자이익 +2%로 사업 악화는 없고 11월 분기 배당을 20% 올렸다. 단·중기 신호가 매도라 장기마저 매도로 바뀌면 추세 붕괴다.",
     "judged": "2026-12-27",
     "verdict": "형식"
    },
    {
     "ticker": "LMT",
     "name": "Lockheed Martin",
     "state": "감시",
     "flags": [
      {
       "k": "theme",
       "msg": "주제 기준 미달 — 정체성 조건 미달: 배당수익률 2.3% — 2.5% 이상이어야 한다 · 최근 4분기 순이익 흑자가 아니다(또는 자료 없음)",
       "fresh": false
      }
     ],
     "note": "최근 4분기 순이익 조건은 분기 자료가 비어 잴 수 없는 경우다 — 실제 4Q25~3Q26 순이익은 네 분기 모두 흑자(합계 약 65억달러)이고 2025년 2분기 프로그램 손실은 창 밖이다. 배당수익률 하한 미달은 주가 상승 몫이고 10월 분기 배당을 3.60달러로 올려 24년 연속 인상했다.",
     "judged": "2026-12-06",
     "verdict": "형식"
    }
   ],
   "list": [
    {
     "ticker": "BAC",
     "name": "Bank of America",
     "status": "검증 대기",
     "why": "배당 비감소 9년 · 배당성향 29.2% · 배당 2.7%",
     "url": "https://m.stock.naver.com/worldstock/stock/BAC/total"
    },
    {
     "ticker": "USB",
     "name": "U.S. Bancorp",
     "status": "검증 대기",
     "why": "배당 비감소 10년 · 배당성향 41.8% · 배당 4.1%",
     "url": "https://m.stock.naver.com/worldstock/stock/USB/total"
    },
    {
     "ticker": "WFC",
     "name": "Wells Fargo &",
     "status": "검증 대기",
     "why": "배당 비감소 4년 · 배당성향 25.5% · 배당 2.5%",
     "url": "https://m.stock.naver.com/worldstock/stock/WFC/total"
    },
    {
     "ticker": "SRE",
     "name": "Sempra",
     "status": "검증 대기",
     "why": "배당 비감소 10년 · 배당성향 87.3% · 배당 3.3%",
     "url": "https://m.stock.naver.com/worldstock/stock/SRE/total"
    },
    {
     "ticker": "MET",
     "name": "MetLife",
     "status": "검증 대기",
     "why": "배당 비감소 9년 · 배당성향 47.6% · 배당 2.6%",
     "url": "https://m.stock.naver.com/worldstock/stock/MET/total"
    },
    {
     "ticker": "TFC",
     "name": "Truist Financial",
     "status": "검증 대기",
     "why": "배당 비감소 9년 · 배당성향 53.7% · 배당 4.9%",
     "url": "https://m.stock.naver.com/worldstock/stock/TFC/total"
    },
    {
     "ticker": "KDP",
     "name": "Keurig Dr Pepper",
     "status": "검증 대기",
     "why": "배당 비감소 6년 · 배당성향 60.1% · 배당 2.8%",
     "url": "https://m.stock.naver.com/worldstock/stock/KDP.O/total"
    },
    {
     "ticker": "VALE",
     "name": "Vale S.A.",
     "status": "검증 대기",
     "why": "배당 비감소 1년 · 배당성향 19.9% · 배당 9.7%",
     "url": "https://m.stock.naver.com/worldstock/stock/VALE.K/total"
    },
    {
     "ticker": "TM",
     "name": "TOYOTA MOTOR CORPORATION",
     "status": "검증 대기",
     "why": "배당성향 74.1% · 배당 2.8%",
     "url": "https://m.stock.naver.com/worldstock/stock/TM/total"
    },
    {
     "ticker": "AIG",
     "name": "American International",
     "status": "검증 대기",
     "why": "배당 비감소 9년 · 배당성향 31.5% · 배당 2.6%",
     "url": "https://m.stock.naver.com/worldstock/stock/AIG/total"
    },
    {
     "ticker": "BNS",
     "name": "The Bank of Nova Scotia",
     "status": "검증 대기",
     "why": "배당 비감소 0년 · 배당성향 20.1% · 배당 4%",
     "url": "https://m.stock.naver.com/worldstock/stock/BNS/total"
    },
    {
     "ticker": "AEP",
     "name": "American Electric Power",
     "status": "검증 대기",
     "why": "배당 비감소 9년 · 배당성향 56.1% · 배당 3.1%",
     "url": "https://m.stock.naver.com/worldstock/stock/AEP.O/total"
    }
   ]
  }
 },
 "hard": {
  "korea|core|005930": {
   "scheme": "keys",
   "theme": {
    "gate": "-"
   }
  },
  "korea|core|207940": {
   "gone": {
    "trend": [
     "2026-11-18",
     "2026-12-21",
     "",
     0
    ]
   }
  },
  "korea|core|064400": {
   "scheme": "keys",
   "theme": {
    "id:rank": "-"
   }
  },
  "korea|growth|095340": {
   "scheme": "keys",
   "theme": {
    "id:rank": "2026-12-07"
   },
   "vf": {
    "id:rank": "hvy1pp"
   }
  },
  "korea|value|001120": {
   "scheme": "keys",
   "theme": {
    "id:rank": "-"
   }
  },
  "korea|value|267270": {
   "scheme": "keys",
   "theme": {
    "gate": "-"
   }
  },
  "korea|value|066570": {
   "scheme": "keys",
   "theme": {
    "gate": "2026-12-18"
   },
   "vf": {
    "gate": "12nl81n"
   }
  },
  "us|value|GM": {
   "scheme": "keys",
   "theme": {
    "ex:revDown": "-"
   }
  },
  "us|value|C": {
   "scheme": "keys",
   "theme": {
    "id:improve": "2026-12-14"
   },
   "vf": {
    "id:improve": "6i6q9j"
   }
  },
  "us|value|CI": {
   "trend": "2026-11-19",
   "tvf": "1a9bima"
  },
  "us|dividend|KO": {
   "scheme": "keys",
   "theme": {
    "id:divY": "-"
   }
  },
  "us|dividend|JNJ": {
   "scheme": "keys",
   "theme": {
    "id:divY": "-"
   }
  },
  "us|dividend|MDT": {
   "scheme": "keys",
   "theme": {
    "id:payout": "2026-12-07"
   },
   "vf": {
    "id:payout": "13bgv85"
   }
  },
  "us|dividend|MTB": {
   "scheme": "keys",
   "theme": {
    "id:rank": "2026-12-01"
   },
   "vf": {
    "id:rank": "mkjlm7"
   }
  },
  "us|dividend|LMT": {
   "scheme": "keys",
   "theme": {
    "id:divY": "-",
    "id:ttmNi": "-"
   }
  }
 },
 "summary": {
  "review": 0,
  "defect": 0,
  "watch": 26,
  "untried": 0,
  "dup": 0,
  "long": 0
 }
};
