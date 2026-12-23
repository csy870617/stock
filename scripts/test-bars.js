#!/usr/bin/env node
// 일봉 보충 시험(네트워크 없이) — 야후가 최근 봉을 빼거나 비워 준 응답에서도 '전일 대비'와 기준일이 맞는지.
//   2026-12-23: 미국 전 종목의 12-22 봉이 빠져 이틀치 움직임이 하루 등락으로 나왔고, 코스피는 저가 0 이 지표에 들어갔다.
//   사용: node scripts/test-bars.js — 어긋나면 exit 1 (배포 게이트)
"use strict";
const { patchRecent } = require("./lib-bars");
const Q = require("./lib-quote");
let bad = 0;
const eq = (name, a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) { bad++; console.error("  ✗ " + name + ": " + JSON.stringify(a) + " ≠ " + JSON.stringify(b)); } };
const D = ["2026-12-14", "2026-12-15", "2026-12-16", "2026-12-17", "2026-12-18", "2026-12-21", "2026-12-22", "2026-12-23"], C = [100, 102, 101, 103, 105, 104, 98, 101];
const bar = (d, c, o) => Object.assign({ d: d, t: Date.parse(d + "T14:30:00Z") / 1000, open: c - 1, high: c + 2, low: c - 2, close: c, vol: 1000 }, o || {});
const all = () => D.map((d, i) => bar(d, C[i]));

// ── patchRecent ──
{
  let rows = all().filter((r) => r.d !== "2026-12-22"), r = patchRecent(rows, all().slice(0, 7));
  eq("가운데 빠진 봉", [r.added, rows.map((x) => x.close), rows[6].t], [["2026-12-22"], C, Date.parse("2026-12-22T14:30:00Z") / 1000]);
  rows = all().slice(0, 7); r = patchRecent(rows, all());
  eq("마지막 봉이 되돌아간 응답", [r.added, rows[rows.length - 1].d], [["2026-12-23"], "2026-12-23"]);
  rows = all().filter((x) => x.d !== "2026-12-22").map((x) => Object.assign(x, { close: x.close / 2 })); r = patchRecent(rows, all().slice(0, 7));
  eq("분할로 눈금이 바뀌면 메우지 않음", [r.added, rows.length], [[], 7]);
  rows = all(); rows.splice(5, 1); r = patchRecent(rows, all().map((x) => (x.d === "2026-12-21" ? bar(x.d, 105, { open: 105, high: 105, low: 105, vol: 0 }) : x)));
  eq("휴장일 헛봉은 넣지 않음", r.added, []);
  rows = all().map((x) => (x.d === "2026-12-22" ? bar(x.d, 98, { open: 98, high: 98, low: 98, vol: 0 }) : x)); r = patchRecent(rows, all().slice(0, 7));
  eq("뭉개진 봉 되살리기", [r.fixed, rows[6].high, rows[6].low, rows[6].vol, rows[6].close], [["2026-12-22"], 100, 96, 1000, 98]);
  rows = all(); rows[6].close = 98.2; patchRecent(rows, all()); eq("새 응답의 종가가 이긴다", rows[6].close, 98.2);
}
// ── lib-quote ──
const res = (tz, off, days, closes, meta) => ({ timestamp: days.map((d) => Date.parse(d + (tz === "Asia/Seoul" ? "T00:00:00Z" : "T14:30:00Z")) / 1000), meta: Object.assign({ exchangeTimezoneName: tz, gmtoffset: off }, meta),
  indicators: { quote: [{ close: closes.slice(), open: closes.slice(), high: closes.map((c) => (c == null ? null : c + 1)), low: closes.map((c) => (c == null ? null : c - 1)), volume: closes.map((c) => (c == null ? null : 10)) }] } });
const reg = (d, a, b) => ({ regular: { start: Date.parse(d + "T" + a + ":00Z") / 1000, end: Date.parse(d + "T" + b + ":00Z") / 1000, gmtoffset: 0 } });
{
  const x = res("Asia/Seoul", 32400, ["2026-12-21", "2026-12-22", "2026-12-23"], [100, 98, null], { regularMarketPrice: 99, regularMarketTime: Date.parse("2026-12-23T06:30:00Z") / 1000,
    regularMarketDayHigh: 0, regularMarketDayLow: 0, regularMarketVolume: 0, currentTradingPeriod: reg("2026-12-24", "00:00", "06:30") });
  const q = x.indicators.quote[0]; Q.fillLastClose(x, Date.parse("2026-12-23T22:20:00Z"));
  eq("장 시작 전 고가·저가 0", [q.close[2], q.high[2], q.low[2]], [99, 99, 99]);
}
(async () => {
  const real = global.fetch;
  const us = { regularMarketPrice: 101, regularMarketTime: Date.parse("2026-12-23T21:00:00Z") / 1000, currentTradingPeriod: reg("2026-12-23", "14:30", "21:00") };
  const now = Date.parse("2026-12-23T22:20:00Z");
  let body = null; global.fetch = async () => ({ ok: true, json: async () => ({ chart: { result: [body] } }) });
  body = { meta: { chartPreviousClose: 98 } };
  let x = res("America/New_York", -18000, ["2026-12-18", "2026-12-21", "2026-12-22", "2026-12-23"], [105, 104, null, 101], us);
  await Q.fillPrevSessionClose(x, "X", now); eq("미국 전날 빈 봉 채움", x.indicators.quote[0].close, [105, 104, 98, 101]);
  body = { meta: { chartPreviousClose: 104 } };
  x = res("America/New_York", -18000, ["2026-12-18", "2026-12-21", "2026-12-22", "2026-12-23"], [105, 104, null, 101], us);
  await Q.fillPrevSessionClose(x, "X", now); eq("쉬는 날 빈 봉은 그대로", x.indicators.quote[0].close, [105, 104, null, 101]);
  body = res("America/New_York", -18000, ["2026-12-17", "2026-12-18", "2026-12-21", "2026-12-23"], [103, 105, 104, 101], us);
  let q = await Q.yahooQuote("X", { now: now }); eq("보충 없으면 이틀치", q.changePct, -2.9);
  q = await Q.yahooQuote("X", { now: now, prevBars: all().slice(0, 7) }); eq("시세 전일 대비", [q.changePct, q.prevClose, q.close, q.closeDate], [3.1, 98, 101, "2026-12-23"]);
  global.fetch = real;
  if (bad) { console.error("test-bars: " + bad + "건 어긋남"); process.exit(1); }
  console.log("test-bars: 일봉 보충·전일 대비 11건 어긋남 0");
})();
