#!/usr/bin/env node
// 배포 전 연기 시험 — 저장소를 정적 서버로 띄워 index.html 을 헤드리스 크롬으로 열고, 홈(Top Pick 전체 순위·건강 점검·돈의 흐름 지표 상세) → 추천 종목(종목 상세 하나 열기) →
// 미국 → 내 종목 → 성과 → 과거 보기를 차례로 돈다. 앱 오류(잡히지 않은 예외·데이터 파일 문법 오류·우리 파일 404)가 하나라도 나면
// exit 1 → deploy-pages 가 배포하지 않는다(지난 정상 버전이 그대로 남는다). 2026-10-25 약점 점검: 그 전엔 validate-reco.js 만 봐서
// index.html 이나 다른 데이터 파일이 깨져도 빈 화면이 그대로 배포됐다.
// 외부 요청(시세 서버·야후·네이버·GitHub·CDN)은 막는다 — 네트워크 상태와 무관하게 저장소 파일만 시험한다.
// 브라우저를 띄우지 못하면(실행 환경 문제) 경고만 하고 exit 0 — 시험 장치 문제로 매일 데이터 배포가 멈추지 않게 한다.
// 사용: node scripts/smoke-app.js
//   로컬: playwright(전역 설치면 NODE_PATH="$(npm root -g)"), CI: playwright-core + 러너에 설치된 Chrome(channel chrome) 또는 CHROME_PATH
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");

const ROOT = path.join(__dirname, "..");
const TYPE = { ".html": "text/html; charset=utf-8", ".js": "application/javascript; charset=utf-8", ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".webmanifest": "application/manifest+json", ".css": "text/css" };

function serve() {
  return new Promise((ok) => {
    const srv = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split("?")[0]);
      if (p.endsWith("/")) p += "index.html";
      const f = path.join(ROOT, p);
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { "Content-Type": TYPE[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-store" });
      res.end(fs.readFileSync(f));
    }).listen(0, "127.0.0.1", () => ok(srv));
  });
}

async function launch() {
  for (const m of ["playwright", "playwright-core"]) {
    let pw;
    try { pw = require(m); } catch (_e) { continue; }
    const tries = process.env.CHROME_PATH ? [{ executablePath: process.env.CHROME_PATH }] : m === "playwright" ? [{}, { channel: "chrome" }] : [{ channel: "chrome" }, {}];
    for (const o of tries) {
      try { return await pw.chromium.launch(o); } catch (_e) {}
    }
  }
  return null;
}

async function run(browser, base) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push("페이지 오류: " + String(e && e.message || e)));
  page.on("response", (r) => { const u = r.url(); if (u.startsWith(base) && r.status() >= 400) errors.push("파일 없음(" + r.status() + "): " + u.slice(base.length)); });
  await page.route((url) => !String(url).startsWith(base), (r) => r.abort());   // 외부 요청은 막는다
  const step = async (name, fn) => {
    try { await fn(); console.log("  ✓ " + name); } catch (e) { errors.push(name + " 실패: " + String(e && e.message || e).split("\n")[0]); }
  };
  const T = { timeout: 20000 };
  const tab = (t) => page.click('#tabbar [data-tab="' + t + '"]');

  await page.goto(base + "/index.html", { waitUntil: "load", timeout: 60000 });
  await step("홈(지수·Top Pick)", () => page.waitForFunction(() => document.querySelectorAll("#idxGrid > *").length > 0 || document.querySelectorAll("#picksList > *").length > 0, null, T));
  await step("제외 종목 상세(종목 업데이트 제외 칩)", async () => {
    const ok = await page.evaluate(() => {
      const sel = document.getElementById("rosterDate");
      if (!sel) return false;
      // 지금 편성에 아예 없는 종목의 제외 칩만 — 한 주제에서만 빠지고 다른 주제에 남은 종목(2026-11-07~ 주제별 제외 기록)은
      // 지금 상세가 열려 '제외 사유'가 없다(그걸 기다리다 상세가 열린 채 남아 뒤 단계가 모두 막혔다)
      const D = window.STOCK_DATA || {}, inRoster = (c, t) => (D[c] || []).some((x) => x.ticker === t);
      const pick = () => [].find.call(document.querySelectorAll(".roster-line.out [data-open]"), (e) => !inRoster(e.getAttribute("data-c"), e.getAttribute("data-t")));
      let e = pick();
      if (!e) for (const o of [].filter.call(sel.options, (x) => /제외/.test(x.textContent))) {
        sel.value = o.value; sel.dispatchEvent(new Event("change"));
        if ((e = pick())) break;
      }
      if (e) e.setAttribute("data-smoke", "1");
      return !!e;
    });
    if (!ok) return;   // 완전히 빠진 종목의 제외 기록이 없으면 건너뛴다
    await page.click('.roster-line.out [data-open][data-smoke="1"]');
    await page.waitForFunction(() => { const s = document.getElementById("sheet"), o = document.getElementById("dt-out"); return s && !s.hidden && o && !/불러오는 중/.test(o.textContent); }, null, T);
    await page.click("#shBack");
    await page.waitForFunction(() => document.getElementById("sheet").hidden, null, T);
  });
  await step("Top Pick 전체 순위·종목 상세 건강 점검", async () => {
    if (!(await page.$("#pkAllBtn"))) return;   // 순위 파일(pick-scores.js)이 없으면 건너뛴다
    await page.click("#pkAllBtn");
    await page.waitForFunction(() => document.querySelectorAll("#picksAll .pk-all [data-open]").length > 0, null, T);
    await page.click("#picksAll .pk-all [data-open]");
    try {
      // 건강 점검 섹션은 자료(pick-scores.js health)가 있을 때만 요구한다 — 옛 형식 파일이면 앱이 섹션을 빼고 그대로 동작한다
      const hasHealth = await page.evaluate(() => { const P = window.PICK_SCORES; return !!(P && ((P.korea && P.korea.health) || (P.us && P.us.health))); });
      await page.waitForFunction((need) => { const s = document.getElementById("sheet"), h = document.getElementById("dt-health"); return s && !s.hidden && (!need || (h && h.querySelectorAll(".hc-list li").length > 0)); }, hasHealth, T);
    } finally {
      // 실패해도 창을 닫는다 — 열린 채 두면 뒤 단계가 모두 누르기 시간 초과로 실패한다
      if (await page.evaluate(() => { const s = document.getElementById("sheet"); return !!s && !s.hidden; })) {
        await page.click("#shBack");
        await page.waitForFunction(() => document.getElementById("sheet").hidden, null, T);
      }
    }
    await page.click("#pkAllBtn");   // 접기
  });
  await step("오늘의 시장 섹터 쪽·섹터 상세", async () => {
    await page.click('#mkTabs [data-mkp="1"]');
    await page.waitForFunction(() => document.querySelectorAll("#secBody .sx").length > 0, null, T);
    await page.click("#secBody .sx");
    await page.waitForFunction(() => { const s = document.getElementById("sheet"); return s && !s.hidden && document.querySelector("#shBody .sxt"); }, null, T);
    await page.waitForTimeout(800);   // 섹터 차트(data/chart/idx-sec-*)를 받아 그릴 시간
    await page.click("#shBack");
    await page.waitForFunction(() => document.getElementById("sheet").hidden, null, T);
    await page.click('#mkTabs [data-mkp="0"]');
  });
  await step("시장 심리 카드·상세", async () => {
    if (!(await page.$("[data-se]"))) return;   // 심리 자료가 없으면 건너뛴다
    await page.click("[data-se]");
    await page.waitForFunction(() => { const s = document.getElementById("sheet"); return s && !s.hidden && document.querySelector("#se-sc svg"); }, null, T);
    await page.click("#shBack");
    await page.waitForFunction(() => document.getElementById("sheet").hidden, null, T);
  });
  await step("돈의 흐름 지표 칸·지표 상세", async () => {
    if (!(await page.$("button.fw-c[data-fi]"))) return;   // 돈의 흐름 자료가 없으면 건너뛴다
    await page.click("button.fw-c[data-fi]");
    // 지표 상세 — 긴 추이(data/liquidity-ind.json)를 받아 3단 그래프와 검증 목록을 그린다(2026-11-19)
    await page.waitForFunction(() => { const s = document.getElementById("sheet"); return s && !s.hidden && document.querySelector('#fi-ch [data-fic="sig"] svg') && document.querySelector("#fi-ev li"); }, null, T);
    await page.click("#shNext");   // 같은 나라의 다음 지표
    await page.waitForFunction(() => /^2\//.test(document.getElementById("shPos").textContent) && document.querySelector("#fi-ch svg"), null, T);
    await page.click(".fi-back");   // 돈의 흐름 전체로
    await page.waitForFunction(() => document.querySelector("#fw-sc svg") && document.querySelector("#shBody .fw-row[data-fi]"), null, T);
    await page.click("#shBody .fw-row[data-fi]");   // 상세의 지표 줄 → 지표 상세
    await page.waitForFunction(() => document.querySelector("#fi-ch svg"), null, T);
    await page.click("#shBack");
    await page.waitForFunction(() => document.getElementById("sheet").hidden, null, T);
  });
  await step("추천 종목 목록", async () => { await tab("reco"); await page.waitForFunction(() => document.querySelectorAll("#recoList .row").length > 0, null, T); });
  await step("종목 상세 열기·닫기", async () => {
    await page.click("#recoList [data-open]");
    await page.waitForFunction(() => { const s = document.getElementById("sheet"); return s && !s.hidden && document.getElementById("shName").textContent && document.getElementById("shBody").children.length > 0; }, null, T);
    await page.waitForTimeout(1500);   // 차트·현재 추세(data/chart·data/trend)를 받아 그릴 시간
    await page.click("#shBack");
    await page.waitForFunction(() => document.getElementById("sheet").hidden, null, T);
  });
  await step("미국 목록", async () => {
    await page.click('#countrySeg button[data-c="us"]');
    await page.waitForFunction(() => document.querySelectorAll("#recoList .row").length > 0, null, T);
  });
  await step("내 종목", async () => { await tab("mine"); await page.waitForFunction(() => !document.getElementById("pg-mine").hidden, null, T); });
  await step("보유 점검", async () => {   // 보유 목록 위 카드 → 합쳐서 본 위험 → 수량 넣기 → 종목 상세 → 돌아가기
    if (!(await page.$("#ptCard"))) {   // 편성에 보유 종목이 없거나 보유 목록이 아니면 카드가 없다
      await page.evaluate(() => { localStorage.setItem("myHold.v1", JSON.stringify([{ t: "005930", n: "삼성전자", c: "korea" }, { t: "AAPL", n: "Apple", c: "us" }, { t: "MA", n: "Mastercard", c: "us" }])); });
      await page.reload({ waitUntil: "load" }); await tab("mine");
      if (!(await page.$("#ptCard"))) { const b = await page.$('[data-mine="hold"]'); if (b) await b.click(); }
    }
    await page.waitForFunction(() => /연 변동성 \d+%/.test((document.getElementById("ptCard") || {}).textContent || ""), null, T);
    try {
      await page.click("#ptCard .fw-main");
      await page.waitForFunction(() => document.querySelector("#shBody .pt-r") && document.getElementById("pt-ev"), null, T);
      await page.click("#shBody [data-portedit='1']");
      const qs = await page.$$("#ptForm [data-pt='n']");   // 두 종목 이상이어야 비중·위험 막대가 나온다
      for (const q of qs.slice(0, 2)) await q.fill("1,000");
      await page.click("#ptForm button[type='submit']");
      await page.waitForFunction(() => !document.getElementById("ptForm") && /평가액/.test(document.getElementById("shBody").textContent), null, T);
      if (/NaN|undefined|Infinity/.test(await page.evaluate(() => document.getElementById("shBody").textContent))) throw new Error("보유 점검에 계산되지 않은 값이 보인다");
      await page.click("#shBody .pt-r[data-portopen]");
      await page.waitForFunction(() => document.querySelector("#shBody .fi-back[data-port]"), null, T);
      await page.click("#shBody .fi-back[data-port]");
      await page.waitForFunction(() => document.getElementById("pt-ev"), null, T);
    } finally {   // 실패해도 창을 닫는다(뒤 단계가 막히지 않게)
      await page.evaluate(() => localStorage.removeItem("holdQty.v1"));
      if (await page.evaluate(() => !document.getElementById("sheet").hidden)) {
        await page.click("#shBack");
        await page.waitForFunction(() => document.getElementById("sheet").hidden, null, T);
      }
    }
  });
  await step("성과", async () => {
    await tab("perf");
    await page.waitForFunction(() => { const b = document.getElementById("perfBody"); return b && b.querySelector(".blk") && !/불러오는 중/.test(b.textContent); }, null, T);
    const fail = await page.evaluate(() => /불러오기 실패|불러오지 못했/.test(document.getElementById("perfBody").textContent));
    if (fail) throw new Error("perf.json 을 읽지 못했다");
  });
  await step("과거 보기", async () => {
    const n = await page.evaluate(() => { const s = document.getElementById("asofSel"); return s ? s.options.length : 0; });
    if (n < 2) return;   // 고를 과거가 없으면 건너뛴다
    await page.evaluate(() => { const s = document.getElementById("asofSel"); s.value = s.options[1].value; s.dispatchEvent(new Event("change")); });
    await page.waitForFunction(() => !document.getElementById("pastView").hidden && document.querySelectorAll("#pastView tr[data-pt]").length > 0, null, T);
    await page.click("#pastView .past-back");
  });
  await ctx.close();
  return errors;
}

(async () => {
  const browser = await launch();
  if (!browser) {
    console.log("::warning::연기 시험 건너뜀 — 브라우저를 띄우지 못했다(playwright·Chrome 확인). 앱 오류 검사는 하지 않았다.");
    process.exit(0);
  }
  const srv = await serve();
  const base = "http://127.0.0.1:" + srv.address().port;
  let errors = [];
  try {
    for (let k = 0; k < 2; k++) {   // 느린 러너의 일시적 시간 초과는 한 번 다시 해 본다(페이지 오류는 다시 해도 같다)
      console.log("연기 시험" + (k ? " (다시)" : "") + " — " + base);
      errors = await run(browser, base);
      if (!errors.length || errors.some((e) => /^페이지 오류|^파일 없음/.test(e))) break;
    }
  } finally {
    await browser.close();
    srv.close();
  }
  if (errors.length) {
    console.log("연기 시험 실패 — 배포하지 않는다:");
    errors.forEach((e) => console.log("  ✗ " + e));
    process.exit(1);
  }
  console.log("연기 시험 통과");
})();
