// 네이버 리서치 제목·미리보기의 HTML 표기(&nbsp;·&amp;·&gt; 등)를 글자로 — 앱이 글자 그대로 보여 '하향&nbsp;삼성전자'처럼 나왔다(2026-12-23).
"use strict";
const NAMED = { nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", middot: "·", hellip: "…", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", ndash: "–", mdash: "—", times: "×", rarr: "→" };
function unent(s) {
  return String(s == null ? "" : s).replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi, (m, h, d, n) => {
    if (n) return NAMED[n.toLowerCase()] != null ? NAMED[n.toLowerCase()] : m;
    const c = h ? parseInt(h, 16) : +d; return c > 0 && c < 0x110000 ? String.fromCodePoint(c) : m;
  }).replace(/\s+/g, " ").trim();
}
module.exports = { unent };
