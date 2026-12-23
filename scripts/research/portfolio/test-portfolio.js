#!/usr/bin/env node
/* 보유 점검 연구 — PREREG.md 의 A~E. 네트워크 없이 data/chart 주봉으로 돈다: node scripts/research/portfolio/test-portfolio.js [--out result.json] */
const fs = require("fs"), path = require("path");
const DIR = path.join(__dirname, "..", "..", "..", "data", "chart");
let seed = 1223;
function rnd() { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const sd = (a) => { const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) * (x - m), 0) / (a.length - 1)); };

// ── 자료: 월요일 시작 주로 맞춘 주간 로그수익 ──
const wk = (n) => { const s = String(n), d = new Date(Date.UTC(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8))); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); };
function load(name) { const j = JSON.parse(fs.readFileSync(path.join(DIR, name + ".json"), "utf8")); const m = new Map(); j.w.forEach((r) => m.set(wk(r[0]), r[4])); return m; }
const names = fs.readdirSync(DIR).map((f) => f.replace(".json", ""));
const base = load("idx-kospi");
let weeks = [...base.keys()].sort(); weeks = weeks.slice(0, -1);          // 미완성 마지막 주 제외
function series(m) { const p = []; let last = null; for (const w of weeks) { if (m.has(w)) last = m.get(w); p.push(last); } if (p[0] == null) return null; return p.slice(1).map((x, i) => Math.log(x / p[i])); }
const fx = series(load("idx-usdkrw"));
const K = [], U = [];
names.forEach((n) => { if (n.startsWith("idx-")) return; const m = load(n); if (m.size < 199) return; const r = series(m); if (!r || r.some((x) => !isFinite(x))) return; (/^\d{6}$/.test(n) ? K : U).push({ n, r }); });
const UK = U.map((s) => ({ n: s.n, r: s.r.map((x, i) => x + fx[i]) }));    // 원화 기준 미국
const T = weeks.length - 1;
const mk = { korea: series(base), us: series(load("idx-nasdaq")) };
console.log("종목 한국 " + K.length + " · 미국 " + U.length + " · 주 " + T + " (" + weeks[0] + "~" + weeks[weeks.length - 1] + ")");

// ── 추정 ──
const win = (s, a, b) => s.r.slice(a, b);
function corr(sts, t, L) {
  const z = sts.map((s) => { const x = win(s, t - L, t), m = mean(x), v = sd(x) || 1e-9; return x.map((y) => (y - m) / v); });
  const n = sts.length, C = sts.map(() => Array(n).fill(1));
  for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) { let q = 0; for (let k = 0; k < L; k++) q += z[i][k] * z[j][k]; C[i][j] = C[j][i] = q / (L - 1); }
  return C;
}
function shrink(C, d) { const n = C.length; let s = 0, k = 0; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) { s += C[i][j]; k++; } const a = k ? s / k : 0; return C.map((r, i) => r.map((x, j) => (i === j ? 1 : d * a + (1 - d) * x))); }
function cov(kind, sts, t) {
  const n = sts.length, sg = (L) => sts.map((s) => sd(win(s, t - L, t)));
  let C, v;
  if (kind === "N0") { C = sts.map(() => Array(n).fill(1)); v = sg(52); }
  else if (kind === "S1") { C = corr(sts, t, 104); v = sg(104); }
  else { C = shrink(corr(sts, t, 104), 0.5); v = sg(kind === "S3" ? 26 : 52); }
  return C.map((r, i) => r.map((x, j) => x * v[i] * v[j]));
}
const mulW = (V, w) => V.map((r) => r.reduce((s, x, j) => s + x * w[j], 0));
const pv = (V, w) => mulW(V, w).reduce((s, x, i) => s + x * w[i], 0);
// 실현: 형성 시점 비중으로 사서 그대로 둔 포트폴리오의 주간 로그수익
function hold(sts, w, t, h) { const v = w.slice(), out = []; let tot = 1; for (let k = 0; k < h; k++) { sts.forEach((s, i) => { v[i] *= Math.exp(s.r[t + k]); }); const n = v.reduce((a, b) => a + b, 0); out.push(Math.log(n / tot)); tot = n; } return out; }
const mdd = (r) => { let c = 0, p = 0, m = 0; r.forEach((x) => { c += x; if (c > p) p = c; m = Math.min(m, Math.exp(c - p) - 1); }); return m; };
function pick(pool, n) { const a = pool.slice(), o = []; for (let i = 0; i < n; i++) o.push(a.splice(Math.floor(rnd() * a.length), 1)[0]); return o; }
function draw(mkt, n) { if (mkt === "korea") return pick(K, n); if (mkt === "us") return pick(U, n); const k = Math.floor(n / 2) + (rnd() < 0.5 ? n % 2 : 0); return pick(K, k).concat(pick(UK, n - k)); }
const dir = (n) => { const g = Array.from({ length: n }, () => -Math.log(1 - rnd())), s = g.reduce((a, b) => a + b, 0); return g.map((x) => x / s); };
const eq = (n) => Array(n).fill(1 / n);
const rank = (a) => { const o = a.map((x, i) => [x, i]).sort((p, q) => p[0] - q[0]), r = []; o.forEach((p, i) => { r[p[1]] = i; }); return r; };
const rho = (a, b) => { const x = rank(a), y = rank(b), m = (x.length - 1) / 2; let s = 0, q = 0; x.forEach((v, i) => { s += (v - m) * (y[i] - m); q += (v - m) * (v - m); }); return s / q; };

const MK = ["korea", "us", "mixed"], NS = [3, 5, 10, 20], KIND = ["N0", "S1", "S2", "S3"], R = {};
const forms = []; for (let t = 104; t + 4 <= T; t += 4) forms.push(t);
const halfT = forms[Math.floor(forms.length / 2)];
console.log("형성 시점 " + forms.length + "개 · 후반 시작 " + weeks[halfT]);

// ── A ──
{
  const st = {}; const add = (k, key, hit80, hit50, sc) => { const o = ((st[k] = st[k] || {})[key] = st[k][key] || { n: 0, h8: 0, h5: 0, s: 0 }); o.n++; o.h8 += hit80; o.h5 += hit50; o.s += sc; };
  for (const t of forms) for (const m of MK) for (const n of NS) for (let p = 0; p < 300; p++) {
    const s = draw(m, n), w = p % 2 ? dir(n) : eq(n), y = hold(s, w, t, 4).reduce((a, b) => a + b, 0);
    for (const k of KIND) {
      const sg = Math.sqrt(pv(cov(k, s, t), w) * 4), b8 = 1.28 * sg, b5 = 0.674 * sg, a = Math.abs(y);
      const sc = 2 * b8 + (a > b8 ? (2 / 0.2) * (a - b8) : 0), h8 = a <= b8 ? 1 : 0, h5 = a <= b5 ? 1 : 0;
      ["all", m + "/" + n, t < halfT ? "전반" : "후반", p % 2 ? "쏠림" : "동일", m].forEach((key) => add(k, key, h8, h5, sc));
    }
  }
  console.log("\nA. 1개월 80%(50%) 적중률 · 구간 점수(%)");
  R.A = {};
  for (const k of KIND) {
    const c = st[k], f = (o) => (100 * o.h8 / o.n).toFixed(1) + "(" + (100 * o.h5 / o.n).toFixed(0) + ")";
    const all = 100 * c.all.h8 / c.all.n, cells = MK.flatMap((m) => NS.map((n) => 100 * c[m + "/" + n].h8 / c[m + "/" + n].n)), hv = ["전반", "후반"].map((h) => 100 * c[h].h8 / c[h].n);
    const ok = all >= 77 && all <= 83 && cells.every((x) => x >= 73 && x <= 87) && hv.every((x) => x >= 74 && x <= 86);
    R.A[k] = { all, cells, halves: hv, h50: 100 * c.all.h5 / c.all.n, score: 100 * c.all.s / c.all.n, ok };
    console.log(k + (ok ? " 통과" : " 미달") + " 전체 " + f(c.all) + " 전반 " + f(c["전반"]) + " 후반 " + f(c["후반"]) + " 동일 " + f(c["동일"]) + " 쏠림 " + f(c["쏠림"]) + " 점수 " + (100 * c.all.s / c.all.n).toFixed(2) + "\n   " + MK.map((m) => m + " " + NS.map((n) => f(c[m + "/" + n])).join(" ")).join(" | "));
  }
}
const okA = KIND.filter((k) => R.A[k].ok).sort((a, b) => R.A[a].score - R.A[b].score);
const USE = okA[0] || "S2"; R.use = USE; console.log("→ 이후 추정: " + USE + (okA.length ? "" : " (A 통과 없음)"));

const f13 = forms.filter((t) => t + 13 <= T);
// ── B·C·D ──
{
  const B = {}, C = {}, D = {}; const push = (o, k, v) => (o[k] = o[k] || []).push(v);
  for (const t of f13) for (const m of MK) { const hf = t < halfT ? "전반" : "후반";
    for (const n of [5, 10]) for (let p = 0; p < 150; p++) {
      const s = draw(m, n), V = cov(USE, s, t), w = dir(n), a = mulW(V, w).map((x, i) => x * w[i]);
      const X = s.map((q) => q.r.slice(t, t + 13)), P = X[0].map((_, k) => w.reduce((z, wi, i) => z + wi * X[i][k], 0)), mp = mean(P);
      const act = X.map((x, i) => { const mx = mean(x); return w[i] * x.reduce((z, v, k) => z + (v - mx) * (P[k] - mp), 0); });
      push(B, m + "/" + hf, [rho(a, act), rho(w, act), rank(act)[a.indexOf(Math.max(...a))] === n - 1 ? 1 : 0, rank(act)[w.indexOf(Math.max(...w))] === n - 1 ? 1 : 0]);
      const iv = V.map((r, i) => 1 / Math.sqrt(r[i])); let q = iv.map((x) => x / iv.reduce((g, h) => g + h, 0)); const cap = 2 / n;
      for (let k = 0; k < 20; k++) { const over = q.reduce((g, x) => g + Math.max(0, x - cap), 0); if (over < 1e-9) break; const free = q.reduce((g, x) => g + (x < cap ? x : 0), 0); q = q.map((x) => (x >= cap ? cap : x + over * x / free)); }
      const re = hold(s, eq(n), t, 13), ri = hold(s, q, t, 13);
      push(C, m + "/" + hf, [sd(re), sd(ri), mdd(re), mdd(ri), re.reduce((x, y) => x + y, 0), ri.reduce((x, y) => x + y, 0)]);
    }
    for (let p = 0; p < 150; p++) {
      const all = draw(m, m === "mixed" ? 26 : 25), h = all.slice(0, 5), c = all.slice(5, 25), w = eq(6);
      const ex = c.map((x) => pv(cov(USE, h.concat(x), t), w)), own = c.map((x) => sd(win(x, t - 52, t)));
      const real = c.map((x) => sd(hold(h.concat(x), w, t, 13))), r0 = sd(hold(h, eq(5), t, 13));
      push(D, m + "/" + hf, [r0, real[ex.indexOf(Math.min(...ex))], mean(real), real[own.indexOf(Math.min(...own))]]);
    }
  }
  const avg = (o, k, i) => mean(o[k].map((x) => x[i])), Y = 100 * Math.sqrt(52);
  console.log("\nB. 위험 기여 순위상관(사전 기여 vs 비중만) · 실현 1위 적중"); R.B = {};
  Object.keys(B).sort().forEach((k) => { const v = [0, 1, 2, 3].map((i) => avg(B, k, i)); R.B[k] = v; console.log("  " + k + ": " + v[0].toFixed(3) + " vs " + v[1].toFixed(3) + " · " + (100 * v[2]).toFixed(0) + "% vs " + (100 * v[3]).toFixed(0) + "%"); });
  console.log("C. 역변동성 vs 동일비중 — 실현 변동성(연 %)·13주 최대 낙폭(참고: 13주 수익)"); R.C = {};
  Object.keys(C).sort().forEach((k) => { const v = [0, 1, 2, 3, 4, 5].map((i) => avg(C, k, i)); R.C[k] = v; console.log("  " + k + ": " + (Y * v[1]).toFixed(1) + " vs " + (Y * v[0]).toFixed(1) + " · " + (100 * v[3]).toFixed(1) + " vs " + (100 * v[2]).toFixed(1) + " · (" + (100 * v[5]).toFixed(1) + " vs " + (100 * v[4]).toFixed(1) + ")"); });
  console.log("D. 하나 더 담기 — 실현 변동성(연 %): 지금 5종목 / 예상 위험 최소 / 후보 평균 / 개별 변동성 최소"); R.D = {};
  Object.keys(D).sort().forEach((k) => { const v = [0, 1, 2, 3].map((i) => avg(D, k, i)); R.D[k] = v; console.log("  " + k + ": " + v.map((x) => (Y * x).toFixed(1)).join(" / ")); });
  R.verdict = {
    A: !!okA.length,
    B: Object.values(R.B).every((v) => v[0] > v[1]),
    C: Object.values(R.C).every((v) => v[1] < v[0]),
    D: Object.values(R.D).every((v) => v[1] < v[2]),
    Dcorr: Object.values(R.D).every((v) => v[1] < v[3]),
  };
}
// ── E ──
{
  console.log("\nE. 종목 수와 위험(동일비중, 13주): 연 변동성 % · 평균 최대 낙폭 % · 13주 −15% 넘게 빠진 비율"); R.E = {};
  for (const m of MK) { const row = []; for (const n of [1, 2, 3, 5, 7, 10, 15, 20, 30]) { const a = [], d = []; for (const t of f13) for (let p = 0; p < 150; p++) { const r = hold(draw(m, n), eq(n), t, 13); a.push(sd(r)); d.push(mdd(r)); }
    row.push([n, 100 * Math.sqrt(52) * mean(a), 100 * mean(d), 100 * d.filter((x) => x <= -0.15).length / d.length]); } R.E[m] = row;
    console.log("  " + m + ": " + row.map((x) => x[0] + "종목 " + x[1].toFixed(0) + "·" + x[2].toFixed(1) + "·" + x[3].toFixed(0)).join(" | ")); }
  for (const c of ["korea", "us"]) { const a = f13.map((t) => sd(mk[c].slice(t, t + 13))), d = f13.map((t) => mdd(mk[c].slice(t, t + 13))); console.log("  지수 " + c + ": " + (100 * Math.sqrt(52) * mean(a)).toFixed(0) + "·" + (100 * mean(d)).toFixed(1)); }
}
console.log("\n판정", JSON.stringify(R.verdict));
const oi = process.argv.indexOf("--out"); if (oi > 0) fs.writeFileSync(process.argv[oi + 1], JSON.stringify(R, null, 1));
