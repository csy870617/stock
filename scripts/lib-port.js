// 보유 점검 계산(순수 함수) — 앱(내 종목 '보유 점검')·생성 스크립트(build-risk.js)·시험(test-port.js)이 함께 쓴다.
//   보유 종목을 합쳐서 본 변동성과 '이 종목이 내 위험의 몇 %인가'(위험 기여)를 주간 로그수익으로 잰다.
//   주간인 이유: 한국·미국 장이 열리는 시각이 달라 일간 상관은 두 나라가 덜 같이 움직이는 것처럼 보인다.
//   식은 사전 등록 연구(scripts/research/portfolio/) S2 — 상관 = 최근 104주 표본 상관과 평균 상관의 절반씩, σ = 최근 52주.
//   통과: 위험 기여(비중만 볼 때보다 실현 기여와 더 맞음)·위험을 고르게 나눈 비중(실현 변동성↓)·하나 더 담기(예상 위험이 줄면 실현 변동성↓).
//   미달: 계좌 전체의 1개월 예상 범위(한국 80% 범위 적중 63~73%) → 앞으로의 범위는 만들지 않고, 지난 1년에 있었던 일만 보인다.
(function () {
  "use strict";
  var CORR_W = 104, VOL_W = 52, MIN_W = 26, SHRINK = 0.5, YEAR = Math.sqrt(52);

  // 그 날이 든 주의 월요일(YYYY-MM-DD) — d: "YYYY-MM-DD" 또는 YYYYMMDD 정수
  function weekKey(d) {
    var s = String(d).replace(/-/g, "");
    var x = new Date(Date.UTC(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8)));
    x.setUTCDate(x.getUTCDate() - ((x.getUTCDay() + 6) % 7));
    return x.toISOString().slice(0, 10);
  }
  // 날짜·종가 → 주마다 마지막 종가를 이은 주간 로그수익(weeks 가 n+1 개면 n 개). 상장 전은 null, 중간에 빈 주는 직전 종가(수익 0).
  function weeklyReturns(weeks, dates, closes) {
    var m = {}, i, last = null, p = [], out = [];
    for (i = 0; i < dates.length; i++) if (closes[i] > 0) m[weekKey(dates[i])] = closes[i];
    for (i = 0; i < weeks.length; i++) { if (m[weeks[i]] > 0) last = m[weeks[i]]; p.push(last); }
    for (i = 1; i < p.length; i++) out.push(p[i - 1] > 0 && p[i] > 0 ? Math.log(p[i] / p[i - 1]) : null);
    return out;
  }
  function ok(v) { return typeof v === "number" && isFinite(v); }
  function count(r) { var n = 0; for (var i = 0; i < r.length; i++) if (ok(r[i])) n++; return n; }
  function sdLast(r, n) {
    var a = r.slice(-n).filter(ok), m = 0, s = 0, i;
    if (a.length < 2) return null;
    for (i = 0; i < a.length; i++) m += a[i];
    m /= a.length;
    for (i = 0; i < a.length; i++) s += (a[i] - m) * (a[i] - m);
    return Math.sqrt(s / (a.length - 1));
  }
  // 두 종목이 함께 있는 주만으로 잰 상관(26주 미만이면 null — 평균 상관으로 채운다)
  function corr(a, b, n) {
    var x = [], y = [], i, la = a.length, lb = b.length, k = Math.min(n, la, lb);
    for (i = 1; i <= k; i++) if (ok(a[la - i]) && ok(b[lb - i])) { x.push(a[la - i]); y.push(b[lb - i]); }
    if (x.length < MIN_W) return null;
    var mx = 0, my = 0, sx = 0, sy = 0, q = 0;
    for (i = 0; i < x.length; i++) { mx += x[i]; my += y[i]; }
    mx /= x.length; my /= x.length;
    for (i = 0; i < x.length; i++) { sx += (x[i] - mx) * (x[i] - mx); sy += (y[i] - my) * (y[i] - my); q += (x[i] - mx) * (y[i] - my); }
    return sx > 0 && sy > 0 ? q / Math.sqrt(sx * sy) : null;
  }
  // 주간 공분산 — rs: 종목별 주간 로그수익(같은 주 축, 끝이 최신)
  function covariance(rs) {
    var n = rs.length, C = [], sum = 0, k = 0, i, j;
    for (i = 0; i < n; i++) { C.push([]); for (j = 0; j < i; j++) { var c = corr(rs[i], rs[j], CORR_W); C[i][j] = c; if (c != null) { sum += c; k++; } } }
    var avg = k ? sum / k : 0, sg = rs.map(function (r) { return sdLast(r, VOL_W) || 0; }), V = [];
    for (i = 0; i < n; i++) { V.push([]); for (j = 0; j < n; j++) {
      var cc = i === j ? 1 : C[Math.max(i, j)][Math.min(i, j)];
      if (i !== j) cc = cc == null ? avg : SHRINK * avg + (1 - SHRINK) * cc;
      V[i][j] = cc * sg[i] * sg[j];
    } }
    return V;
  }
  function risk(V, w) {
    var n = w.length, mv = [], v = 0, i, j;
    for (i = 0; i < n; i++) { var s = 0; for (j = 0; j < n; j++) s += V[i][j] * w[j]; mv.push(s); v += s * w[i]; }
    v = Math.max(0, v);
    return { vol: Math.sqrt(v) * YEAR, contrib: w.map(function (x, k) { return v > 0 ? x * mv[k] / v : 0; }) };
  }
  // 위험을 고르게 나눈 비중 — 변동성에 반비례, 한 종목 상한 2/N(연구 C 와 같다). total = 나눌 비중 합(현금을 뺀 몫)
  function evenRisk(V, total) {
    var n = V.length, inv = V.map(function (r, i) { return r[i] > 0 ? 1 / Math.sqrt(r[i]) : 0; }), s = inv.reduce(function (a, b) { return a + b; }, 0);
    if (!n || !(s > 0)) return null;
    var q = inv.map(function (x) { return x / s; }), cap = n > 1 ? 2 / n : 1, k;
    for (k = 0; k < 20; k++) {
      var over = 0, free = 0;
      q.forEach(function (x) { over += Math.max(0, x - cap); if (x < cap) free += x; });
      if (over < 1e-9 || !(free > 0)) break;
      q = q.map(function (x) { return x >= cap ? cap : x + over * x / free; });
    }
    return q.map(function (x) { return x * total; });
  }
  // 지금 비중을 매주 유지했다면 지난 n 주에 있었던 일 — 최대 낙폭·가장 나빴던 4주(주간 종가 기준, 0 보다 작은 비율). 모든 종목 자료가 있는 주만.
  function past(rs, w, n) {
    var L = rs.length ? rs[0].length : 0, seq = [], i, k;
    for (k = Math.max(0, L - n); k < L; k++) {
      var g = 0, miss = false, tot = 0;
      for (i = 0; i < rs.length; i++) { tot += w[i]; if (!ok(rs[i][k])) { miss = true; break; } g += w[i] * (Math.exp(rs[i][k]) - 1); }
      if (miss) { seq = []; continue; }                                   // 자료가 비는 주에서 끊고 그 뒤부터 다시
      seq.push(Math.log(1 + g));                                          // 현금 몫(1 − Σw)은 수익 0
    }
    if (seq.length < MIN_W) return null;
    var c = 0, top = 0, mdd = 0, worst = 0;
    seq.forEach(function (x, j) {
      c += x; if (c > top) top = c;
      mdd = Math.min(mdd, Math.exp(c - top) - 1);
      if (j >= 3) worst = Math.min(worst, Math.exp(seq[j] + seq[j - 1] + seq[j - 2] + seq[j - 3]) - 1);
    });
    return { weeks: seq.length, mdd: mdd, worst4: worst };
  }
  // items: [{id, v: 평가액(같은 통화) 또는 비중, r: 주간 로그수익(같은 통화)}], cash: 같은 통화의 현금
  //   → { n, w[], vol, contrib[], own[], avgVol, eff(비중으로 본 종목 수), even[], evenVol, past, V } — 자료 짧은 종목은 부르기 전에 뺀다(usable)
  function usable(r) { return !!r && count(r.slice(-VOL_W)) >= MIN_W; }
  function analyze(items, cash) {
    var its = items.filter(function (x) { return x.v > 0 && usable(x.r); });
    var sum = its.reduce(function (s, x) { return s + x.v; }, 0), tot = sum + (cash > 0 ? cash : 0);
    if (!its.length || !(tot > 0)) return null;
    var rs = its.map(function (x) { return x.r; }), w = its.map(function (x) { return x.v / tot; }), V = covariance(rs), a = risk(V, w);
    var inv = sum / tot, even = its.length > 1 ? evenRisk(V, inv) : null;
    return {
      ids: its.map(function (x) { return x.id; }), n: its.length, w: w, cash: 1 - inv, vol: a.vol, contrib: a.contrib,
      own: V.map(function (r, i) { return Math.sqrt(r[i]) * YEAR; }),
      eff: 1 / w.reduce(function (s, x) { return s + (x / inv) * (x / inv); }, 0),
      even: even, evenVol: even ? risk(V, even).vol : null, past: past(rs, w, VOL_W), V: V
    };
  }
  // 하나 더 담기 — 새 종목을 share(새 돈까지 합친 비중)만큼 더했을 때의 변동성(현금 몫 포함, 나머지는 같은 비율로 줄어든다).
  //   새 종목이 끼면 평균 상관이 조금 달라지므로 '지금'도 같은 공분산으로 재서 그 비율만 지금 변동성에 곱한다(비중을 바꾼 효과만 남는다)
  function addOne(items, cash, r, share) {
    var its = items.filter(function (x) { return x.v > 0 && usable(x.r); });
    if (!its.length || !usable(r)) return null;
    var tot = its.reduce(function (s, x) { return s + x.v; }, 0) + (cash > 0 ? cash : 0), rs = its.map(function (x) { return x.r; }), w = its.map(function (x) { return x.v / tot; });
    var V = covariance(rs.concat([r])), b = risk(V, w.concat([0])).vol, a = risk(V, w.map(function (x) { return x * (1 - share); }).concat([share])).vol;
    return b > 0 ? risk(covariance(rs), w).vol * a / b : null;
  }
  var API = { CORR_W: CORR_W, VOL_W: VOL_W, MIN_W: MIN_W, weekKey: weekKey, weeklyReturns: weeklyReturns, usable: usable, covariance: covariance, risk: risk, evenRisk: evenRisk, past: past, analyze: analyze, addOne: addOne };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  if (typeof window !== "undefined") window.LIB_PORT = API;
})();
