// Generates projects/<slug>.html and now.html from content.js.
// Run after editing content.js:  node scripts/build-pages.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import vm from "node:vm";

const root = new URL("..", import.meta.url).pathname;
const ctx = {}; vm.runInNewContext(readFileSync(root + "content.js", "utf8"), ctx);
const { PROJECTS, PALS, mock, LINKEDIN } = ctx.PORTFOLIO;
const V = "11";
const pad = n => String(n).padStart(2, "0");
const esc = s => String(s).replace(/&(?!amp;)/g, "&amp;").replace(/</g, "&lt;");
const strip = s => s.replace(/<[^>]+>/g, "");

const shell = ({ title, desc, back, backLabel, body, style = "", depth = "" }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${depth}styles.css?v=${V}">
<link rel="stylesheet" href="${depth}pages.css?v=${V}">
</head>
<body class="page"${style ? ` style="${style}"` : ""}>
<header class="page-header">
  <a class="wordmark" href="${depth}index.html" aria-label="Vishal Dhateria, home"><span class="wordmark-first">VISHAL<i class="wm-dot" aria-hidden="true"></i></span><span class="wordmark-last">DHATERIA</span></a>
  <a class="pill-button ghost small" href="${back}"><span class="i">←</span> ${backLabel}</a>
</header>
<main>
${body}
</main>
<footer class="page-footer mono">
  <span>© 2026 Vishal Dhateria</span>
  <a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn ↗</a>
  <a href="${depth}index.html#home">Back to the homepage ↑</a>
</footer>
</body>
</html>
`;

mkdirSync(root + "projects", { recursive: true });
PROJECTS.forEach((p, i) => {
  const P = PALS[p.pal];
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length], next = PROJECTS[(i + 1) % PROJECTS.length];
  const stack = (p.facts.Stack || "").split(/,\s*/).filter(Boolean);
  const nums = p.nums
    ? p.nums.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")
    : Object.entries(p.facts).map(([k, v]) => `<div><span class="mono">${esc(k)}</span><b class="sm">${esc(v)}</b></div>`).join("");
  const proof = p.link
    ? `<a href="${p.link.href}" target="_blank" rel="noopener">${esc(p.link.label)} ↗</a>`
    : `<a href="../index.html#experience">Where it sits in my experience →</a>`;
  const body = `
<section class="cs-hero">
  <h1 class="cs-title">${esc(p.title)}</h1>
  <div class="cs-intro">
    <dl class="cs-meta mono">
      <div><dt>Category</dt><dd>${esc(p.cat)}</dd></div>
      <div><dt>Project</dt><dd>${pad(i + 1)} / ${pad(PROJECTS.length)}</dd></div>
      <div><dt>Role</dt><dd>${esc(p.facts.Role)}</dd></div>
      <div><dt>When</dt><dd>${esc(p.facts.Stage)}</dd></div>
    </dl>
    <p class="cs-lead">${esc(p.tagline)}</p>
  </div>
</section>

<section class="cs-row">
  <h2 class="mono">In 30 seconds</h2>
  <dl class="cs-sum">
    <div><dt class="mono">Problem</dt><dd>${esc(p.problem)}</dd></div>
    <div><dt class="mono">My part</dt><dd>${esc(p.part)}</dd></div>
    <div><dt class="mono">Result</dt><dd>${esc(p.result)}</dd></div>
    <div><dt class="mono">Proof</dt><dd>${proof}</dd></div>
  </dl>
</section>

<figure class="cs-cover">
  <div class="cs-cover-art">${mock(p.ui, p.pal, i + 1)}</div>
  <figcaption class="mono">${p.client ? "Client anonymised. " : ""}No internal code, data or systems are shown. The cover is an original illustration.</figcaption>
</figure>

<section class="cs-nums">
  <p class="mono">${p.nums ? "The project in numbers" : "At a glance"}</p>
  <div class="cs-nums-grid${p.nums ? "" : " facts"}">${nums}</div>
</section>

<section class="cs-block">
  <h2>How it works</h2>
  <ul class="cs-pts">${p.pts.map(x => `<li>${x}</li>`).join("")}</ul>
</section>

<section class="cs-block">
  <h2>Context</h2>
  <div class="cs-text">${p.body.map(b => `<p>${b}</p>`).join("")}</div>
</section>
${stack.length ? `
<section class="cs-block">
  <h2>Stack</h2>
  <div class="tags">${stack.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
</section>` : ""}

<nav class="cs-pager" aria-label="More projects">
  <a href="${prev.slug}.html"><span class="mono">← Previous</span><b>${esc(prev.title)}</b></a>
  <a href="${next.slug}.html"><span class="mono">Next →</span><b>${esc(next.title)}</b></a>
</nav>`;
  writeFileSync(`${root}projects/${p.slug}.html`, shell({
    title: `${p.title}: ${strip(p.tagline)} — Vishal Dhateria`, desc: `${p.tagline} ${p.problem}`,
    back: "../index.html#work", backLabel: "All projects", body, depth: "../",
    style: `--pc:${P.bg};--pd:${P.b};--pf:${P.fg};--pa:${P.a}`,
  }));
});

const nowBody = `
<section class="cs-hero">
  <h1 class="cs-title">Now</h1>
  <div class="cs-intro">
    <dl class="cs-meta mono">
      <div><dt>Updated</dt><dd>December 2026</dd></div>
      <div><dt>Based in</dt><dd>Navi Mumbai · India</dd></div>
    </dl>
    <p class="cs-lead">What I’m working on this month, and what I’m looking for next.</p>
  </div>
</section>
<section class="cs-row">
  <h2 class="mono">In 30 seconds</h2>
  <dl class="cs-sum">
    <div><dt class="mono">Work</dt><dd>Lead Software Engineer at Neev: AI agents, GTM intelligence, meeting intelligence and Microsoft Fabric data platforms for ConstructionTech.</dd></div>
    <div><dt class="mono">Building</dt><dd>Independent forward-deployed AI work, and four vertical platforms on sample data: <a href="https://doctor-os-ai.vercel.app" target="_blank" rel="noopener">Doctor OS ↗</a>, Hostipal, Navis and QuickFMS.</dd></div>
    <div><dt class="mono">Looking for</dt><dd><b>Engineering Lead and AI Solutions Lead roles</b>, Navi Mumbai, hybrid or remote.</dd></div>
    <div><dt class="mono">Reach me</dt><dd><a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn is fastest ↗</a></dd></div>
  </dl>
</section>`;
writeFileSync(root + "now.html", shell({
  title: "Now: what I’m working on, December 2026 — Vishal Dhateria",
  desc: "What Vishal Dhateria is working on this month, and the roles he is looking for next.",
  back: "index.html", backLabel: "Back to the homepage", body: nowBody, style: "--pc:#b9c99a;--pd:#7f9a5a;--pf:#24301c;--pa:#f1f5e8",
}));
console.log(`built ${PROJECTS.length} case studies + now.html`);
