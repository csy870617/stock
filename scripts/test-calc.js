#!/usr/bin/env node
/* 계산 시험(네트워크·데이터 파일 없이, 배포 게이트) — 보유 점검 위험 계산(lib-port)·분할 보정과 거래일(lib-perf)·최근 결산 연도(screen-factors)·글자 풀기(lib-text).
   보유 점검은 사전 등록 연구(scripts/research/portfolio/test-portfolio.js 의 S2)를 따로 적은 식과 대조한다 — 두 쪽이 어긋나면 화면의 '위험 몫'이 검증한 식이 아니다. */
"use strict";
const P = require("./lib-port.js"), LP = require("./lib-perf.js"), { baseYear } = require("./screen-factors.js"), { unent } = require("./lib-text.js");
let n = 0, bad = 0;
const ok = (name, c, got) => { n++; if (!c) { bad++; console.log("  ✕ " + name + (got !== undefined ? " — " + JSON.stringify(got) : "")); } };
const near = (a, b, e) => a != null && b != null && Math.abs(a - b) < (e || 1e-9);
let seed = 7; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
const gauss = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());

// ── 연구 S2 를 그대로 옮긴 식(상관 = 104주 표본의 절반 + 평균 상관의 절반, σ = 52주)
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const sd = (a) => { const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1)); };
function s2(rs) {
  const N = rs.length, z = rs.map((r) => { const x = r.slice(-104), m = mean(x), v = sd(x); return x.map((y) => (y - m) / v); });
  const C = rs.map(() => Array(N).fill(1)); let s = 0, k = 0;
  for (let i = 0; i < N; i++) for (let j = 0; j < i; j++) { let q = 0; for (let t = 0; t < 104; t++) q += z[i][t] * z[j][t]; C[i][j] = C[j][i] = q / 103; s += C[i][j]; k++; }
  const a = k ? s / k : 0, v = rs.map((r) => sd(r.slice(-52)));
  return C.map((r, i) => r.map((x, j) => (i === j ? 1 : 0.5 * a + 0.5 * x) * v[i] * v[j]));
}
for (let c = 0; c < 200; c++) {
  const N = 1 + Math.floor(rnd() * 12), mk = Array.from({ length: 104 }, () => gauss() * 0.02);
  const rs = Array.from({ length: N }, () => { const b = rnd() * 2, e = 0.01 + rnd() * 0.05; return mk.map((m) => b * m + e * gauss()); });
  const V = P.covariance(rs), W = s2(rs); let d = 0;
  V.forEach((r, i) => r.forEach((x, j) => { d = Math.max(d, Math.abs(x - W[i][j])); }));
  ok("공분산 = 연구 S2", d < 1e-12, d);
  const g = rs.map(() => rnd() + 0.01), cash = rnd() < 0.5 ? rnd() * 2 : 0, A = P.analyze(rs.map((r, i) => ({ id: "x" + i, v: g[i], r })), cash);
  const tot = g.reduce((a, b) => a + b, 0) + cash, w = g.map((x) => x / tot);
  let pv = 0; W.forEach((r, i) => r.forEach((x, j) => { pv += x * w[i] * w[j]; }));
  ok("합친 변동성", near(A.vol, Math.sqrt(pv * 52), 1e-10), [A.vol, Math.sqrt(pv * 52)]);
  ok("위험 몫의 합 = 1", near(A.contrib.reduce((a, b) => a + b, 0), 1, 1e-9));
  ok("비중 + 현금 = 1", near(A.w.reduce((a, b) => a + b, 0) + A.cash, 1, 1e-9));
  if (N > 1) { ok("고른 비중 합·상한", near(A.even.reduce((a, b) => a + b, 0), 1 - A.cash, 1e-9) && Math.max(...A.even) <= 2 / N * (1 - A.cash) + 1e-9, A.even); }
  { const nr = mk.map((m) => m + 0.03 * gauss()), sh = 0.1, W2 = s2(rs.concat([nr])), q = (u) => { let t = 0; W2.forEach((r, i) => r.forEach((x, j) => { t += x * u[i] * u[j]; })); return Math.sqrt(t); };
    const got = P.addOne(rs.map((r, i) => ({ id: i, v: g[i], r })), cash, nr, sh) / A.vol, want = q(w.map((x) => x * (1 - sh)).concat([sh])) / q(w.concat([0]));
    ok("하나 더 담기 비율", near(got, want, 1e-9), [got, want]); }
  ok("0% 더하기 = 그대로", near(P.addOne(rs.map((r, i) => ({ id: i, v: g[i], r })), cash, rs[0], 0), A.vol, 1e-9));
  ok("겹침 없는 종목 수 ≤ 종목 수", A.eff <= N + 1e-9 && A.eff >= 1 - 1e-9);
}
// 주간 수익 — 주말 경계·빈 주·상장 전
const wk = ["2026-11-30", "2026-12-07", "2026-12-14", "2026-12-21"];
ok("월요일 기준 주", P.weekKey(20261223) === "2026-12-21" && P.weekKey("2026-12-20") === "2026-12-14");
const wr = P.weeklyReturns(wk, [20261204, 20261211, 20261225], [100, 110, 121]);
ok("빈 주는 0, 다음 주가 두 주치", near(wr[0], Math.log(1.1)) && wr[1] === 0 && near(wr[2], Math.log(1.1)), wr);
ok("상장 전은 null", P.weeklyReturns(wk, [20261211], [5])[0] === null);
ok("26주 미만은 계산하지 않음", !P.usable(Array(25).fill(0.01)) && P.usable(Array(26).fill(0.01)));
// 지난 1년 — 최대 낙폭·최악의 4주
const seq = Array(52).fill(0); seq[10] = Math.log(0.9); seq[11] = Math.log(0.9); seq[30] = Math.log(1.2);
const pp = P.past([seq], [1], 52), ph = P.past([seq], [0.5], 52);
ok("최대 낙폭", near(pp.mdd, -0.19, 1e-9) && near(pp.worst4, -0.19, 1e-9), pp);
ok("현금 절반이면 낙폭도 줄어든다", near(ph.mdd, 0.95 * 0.95 - 1, 1e-9), ph);

// ── 분할 보정: 2:1 분할은 이어 붙이고, 차트에도 있는 진짜 급락은 그대로
const mkH = (ps) => ps.map((p, i) => ({ date: "2026-11-0" + (i + 2), sp500: 7000 + i, stocks: [{ c: "us", t: "AAA", p, pd: "2026-11-0" + (i + 2), th: "core", tier: 1 }] }));
const g1 = LP.adjustSplits(mkH([100, 102, 51.5]), () => 1.0098), p1 = g1.map((h) => h.stocks[0].p);
ok("분할 보정", near(p1[2] / p1[1], 1.0098, 1e-3) && near(p1[1] / p1[0], 1.02, 1e-9), p1);
ok("진짜 급락은 그대로", LP.adjustSplits(mkH([100, 102, 40]), () => 0.392)[1].stocks[0].p === 102);
ok("차트가 없으면 그대로", LP.adjustSplits(mkH([100, 102, 40]), () => null)[1].stocks[0].p === 102);
// 거래일 = 가격 기준일이 앞으로 간 날(지수 소수 자리 차이로 하루 더 세지 않는다)
const H = [["2026-11-02", "2026-11-02", 100, 7000], ["2026-11-03", "2026-11-03", 101, 7010.4399], ["2026-11-04", "2026-11-03", 101, 7010.44], ["2026-11-05", "2026-11-05", 102, 7020]]
  .map(([date, pd, p, sp500]) => ({ date, sp500, rsp: 200, stocks: [{ c: "us", t: "AAA", p, pd, th: "core", tier: 1 }] }));
const ch = LP.chain(H, "us", null, () => null);
ok("같은 종가의 소수 자리 차이는 거래일이 아니다", ch.length === 2, ch.length);

// ── 최근 결산 연도: 손익만 먼저 나온 해(6·9월 결산 회사의 새 해)로 넘어가지 않는다
ok("자산까지 나온 해", baseYear({ 2024: { assets: 5 }, 2025: { assets: 6 }, 2026: { assets: null, rev: 9 } }, [2024, 2025, 2026]) === 2025);
ok("자산이 어디에도 없으면 마지막 해", baseYear({ 2024: {}, 2025: {} }, [2024, 2025]) === 2025);
ok("글자 풀기", unent("하향&nbsp;삼성 A&amp;B &gt;&#39;x&#39;  끝") === "하향 삼성 A&B >'x' 끝", unent("하향&nbsp;삼성 A&amp;B &gt;&#39;x&#39;  끝"));
console.log("test-calc: " + n + "건 — 어긋남 " + bad);
process.exit(bad ? 1 : 0);
