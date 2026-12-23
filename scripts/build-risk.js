#!/usr/bin/env node
// data/risk.json — 보유 점검(앱 내 종목 '보유 점검')용 주간 로그수익(토큰 0·추가 조회 0).
//   종목 차트 파일(data/chart/<티커>.json 주봉 — 편성·관심·보유·편출 보관 종목)과 지수·원/달러에서 끝난 주 105개를 뽑아
//   0.01% 단위 정수로 쓴다. 앱은 보유 목록을 열 때만 받고 식은 scripts/lib-port.js 하나를 같이 쓴다.
//   update-stock-ta.js·update-indices.js 다음에 돈다(차트 파일을 읽기만 한다).
const fs = require("fs"), path = require("path");
const P = require("./lib-port.js");
const { CHART_DIR } = require("./lib-chart.js");
const OUT = path.join(__dirname, "..", "data", "risk.json");
const IDX = { kospi: "idx-kospi", sp500: "idx-sp500", nasdaq: "idx-nasdaq", usdkrw: "idx-usdkrw" };

function read(name) { try { return JSON.parse(fs.readFileSync(path.join(CHART_DIR, name + ".json"), "utf8")); } catch (_e) { return null; } }
// 끝난 주만 — 주의 마지막 봉이 금요일이거나 그 뒤 주가 이미 시작했으면 끝난 주(금요일 휴장 주는 다음 주가 시작돼야 센다)
function weeksOf(charts, n) {
  const set = new Set(); let done = null;
  charts.forEach((c) => {
    const w = c.w.map((r) => r[0]), last = String(w[w.length - 1]);
    const fri = new Date(Date.UTC(+last.slice(0, 4), +last.slice(4, 6) - 1, +last.slice(6, 8))).getUTCDay() === 5;
    const keys = w.map(P.weekKey), end = fri ? keys[keys.length - 1] : keys[keys.length - 2];
    keys.forEach((k) => set.add(k));
    if (!done || end < done) done = end;                                  // 두 나라 모두 끝난 마지막 주
  });
  return [...set].filter((k) => k <= done).sort().slice(-n);
}
function build() {
  const ks = read(IDX.kospi), us = read(IDX.sp500) || read(IDX.nasdaq);
  if (!ks || !us) throw new Error("지수 차트 파일이 없다 — update-indices.js 먼저");
  const weeks = weeksOf([ks, us], P.CORR_W + 1);
  const enc = (c) => {
    const r = P.weeklyReturns(weeks, c.w.map((x) => x[0]), c.w.map((x) => x[4])).map((x) => (x == null ? null : Math.round(x * 1e4)));
    return P.usable(r) ? r : null;
  };
  const idx = {}, r = {}; let skip = 0;
  Object.keys(IDX).forEach((k) => { const c = read(IDX[k]), e = c && enc(c); if (e) idx[k] = e; });
  if (!idx.kospi || !idx.usdkrw || !(idx.sp500 || idx.nasdaq)) throw new Error("지수·환율 주봉이 모자란다");
  fs.readdirSync(CHART_DIR).filter((f) => f.endsWith(".json") && !f.startsWith("idx-")).sort().forEach((f) => {
    const c = read(f.replace(/\.json$/, "")), e = c && c.t && Array.isArray(c.w) && c.w.length ? enc(c) : null;
    // 거래가 멈춘 종목(마지막 주봉이 끝난 주보다 5주 넘게 낡음)은 변동성이 0 으로 줄어 위험을 작게 보이므로 뺀다
    const stale = e && P.weekKey(c.w[c.w.length - 1][0]) < weeks[weeks.length - 5];
    if (e && !stale) r[c.t] = e; else skip++;
  });
  return { asOf: weeks[weeks.length - 1], weeks: weeks, idx: idx, r: r, skip: skip };
}
if (require.main === module) {
  const d = build(), n = Object.keys(d.r).length;
  if (n < 50) { console.error("::warning::build-risk — 종목이 " + n + "개뿐이라 이전 data/risk.json 을 그대로 둔다"); process.exit(1); }
  const skip = d.skip; delete d.skip;
  fs.writeFileSync(OUT, JSON.stringify(Object.assign({ builtAt: new Date().toISOString() }, d)));
  console.log("data/risk.json — " + n + "종목(뺀 " + skip + ") · 주 " + d.weeks[0] + "~" + d.asOf + " · " + (fs.statSync(OUT).size / 1024).toFixed(0) + "KB");
}
module.exports = { build, weeksOf };
