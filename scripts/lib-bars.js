// 야후 일봉에서 빠진 최근 봉을 지난번 차트 파일(data/chart/<이름>.json)로 메운다 — update-stock-ta·update-indices·update-trend·update-quotes 공용.
//   왜: 야후가 직전 거래일 봉 하나를 빼고 주는 응답이 있다. 2026-12-23 저녁 실행은 미국 전 종목·지수·섹터에서 12-22 봉이 없어
//   12-21 → 12-23 이틀치 움직임을 '하루 등락'으로 저장했다(나스닥 +1.14% 가 +0.05%, IREN +2.5% 가 −6.3%). 간격 검사(3일 초과)는 하루 누락을 못 잡고
//   나스닥·다우가 함께 빠지면 짝 대조로도 못 잡는다. 마지막 봉이 빠지면 이미 반영한 종가가 하루 전으로 되돌아갔다(12-22 다우).
//   지난 실행이 쓴 차트 파일엔 그 봉이 있으므로 그대로 끼운다(차트 파일엔 끝난 장의 봉만 있다).
"use strict";
const fs = require("fs");
const { chartFile } = require("./lib-chart");
const DAY = 86400000, LOOK = 12;                                    // 최근 12거래일만 본다
const ymd = (n) => { const s = String(n); return s.slice(0, 4) + "-" + s.slice(4, 6) + "-" + s.slice(6, 8); };
const ms = (d) => Date.parse(d + "T00:00:00Z");

// 지난 차트 파일의 최근 일봉 — [{d, open, high, low, close, vol}]. volScale: 차트에 곱해 쓴 거래량 배수(코스피·코스닥 1000)
function chartBars(name, volScale) {
  let j; try { j = JSON.parse(fs.readFileSync(chartFile(name), "utf8")); } catch (_e) { return []; }
  return ((j && j.d) || []).slice(-LOOK).filter((r) => r[4] > 0)
    .map((r) => ({ d: ymd(r[0]), open: r[1], high: r[2], low: r[3], close: r[4], vol: r[5] != null ? r[5] / (volScale || 1) : null }));
}
const flat = (b) => !(b.high > b.low) && !(b.vol > 0);              // 종가만 채운 봉(시=고=저=종·거래량 0)

// rows([{t, d, open, high, low, close, vol}] 오름차순)를 제자리에서 메운다 → { added: [날짜], fixed: [날짜] }
//   같은 날짜 종가가 서로 맞을 때만(분할·병합으로 가격 눈금이 바뀌었으면 손대지 않는다). 새 응답에 있는 날의 종가는 늘 새 응답이 이긴다.
function patchRecent(rows, prev) {
  const res = { added: [], fixed: [] };
  if (!rows || rows.length < 5 || !prev || prev.length < 4) return res;
  const at = new Map(rows.slice(-LOOK * 2).map((r) => [r.d, r]));
  const both = prev.filter((p) => at.has(p.d)), off = both.map((p) => Math.abs(p.close / at.get(p.d).close - 1)).sort((a, b) => a - b);
  if (both.length < 3 || off[off.length >> 1] > 0.002 || off.filter((x) => x <= 0.006).length < both.length * 0.7) return res;
  // 시세만 채워 뭉개진 봉은 지난 파일의 시가·고가·저가·거래량으로 되살린다
  both.forEach((p) => {
    const r = at.get(p.d);
    if (!flat(r) || flat(p) || Math.abs(p.close / r.close - 1) > 0.006) return;
    r.open = p.open; r.high = Math.max(p.high, r.close); r.low = Math.min(p.low, r.close); r.vol = p.vol;
    res.fixed.push(p.d);
  });
  const first = rows[Math.max(0, rows.length - LOOK * 2)].d;
  prev.forEach((p, i) => {
    const wd = new Date(ms(p.d)).getUTCDay();
    if (at.has(p.d) || p.d <= first || wd === 0 || wd === 6) return;
    if (flat(p) && i > 0 && p.close === prev[i - 1].close) return;   // 휴장일에 전날 값을 되풀이한 헛봉
    let k = rows.length; while (k > 0 && rows[k - 1].d > p.d) k--;
    const nb = rows[k - 1] || rows[k];
    const row = { t: nb.t != null ? nb.t + Math.round((ms(p.d) - ms(nb.d)) / 1000) : ms(p.d) / 1000, d: p.d, close: p.close, open: p.open, high: p.high, low: p.low, vol: p.vol };
    rows.splice(k, 0, row);
    at.set(p.d, row); res.added.push(p.d);
  });
  return res;
}
// 한 실행에서 메운 것을 모아 한 줄로 알린다(Action 이면 경고)
function report(tag, list) {
  if (!list.length) return;
  const by = {}; list.forEach((x) => x.added.forEach((d) => { (by[d] = by[d] || []).push(x.name); }));
  const s = Object.keys(by).sort().map((d) => d + " " + by[d].length + "개(" + by[d].slice(0, 5).join("·") + (by[d].length > 5 ? "…" : "") + ")");
  if (s.length) console.warn((process.env.GITHUB_ACTIONS ? "::warning::" : "  ⚠ ") + tag + ": 야후 응답에 빠진 봉을 지난 차트 파일로 메움 — " + s.join(", "));
}
module.exports = { chartBars, patchRecent, report };
