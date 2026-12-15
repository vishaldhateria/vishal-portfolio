/* ---------------- Helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const pad = (n) => String(n).padStart(2, "0");
const esc = (s) => s.replace(/&/g, "&amp;");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------- Capabilities ---------------- */
$("#capability-list").innerHTML = CAPABILITIES.map(c => {
  let viz = "";
  if (c.viz) {
    const cells = Array.from({ length: 40 }, (_, i) => `<i class="${i < Math.round(40 * c.viz.on / c.viz.total) ? "on" : ""}"></i>`).join("");
    viz = `<div class="cap-viz"><div class="meter">${cells}</div><div class="meter-label mono">${c.viz.label.map(l => `<span>${l}</span>`).join("")}</div></div>`;
  }
  return `<li class="capability reveal" style="--cc:${PALS[CAPABILITIES.indexOf(c) % PALS.length].b}"><h3>${c.title}</h3><p>${c.proof}</p>${viz}<div class="tags">${c.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div></li>`;
}).join("");

/* ---------------- Experience slider ---------------- */
const track = $("#exp-track");
track.innerHTML = ROLES.map(r => `
  <article class="exp-slide" data-year="${r.ghost}" style="--rc:${PALS[r.pal].bg}">
    <div class="exp-role">
      <p class="mono">${r.company}</p>
      <h3>${r.title}</h3>
      <p class="mono exp-dates">${r.dates}</p>
      <p class="exp-summary">${r.summary}</p>
    </div>
    <div class="exp-cols">${r.cols.map(c => `
      <div class="exp-col">
        <p class="mono">${c.label}</p>
        <h4>${esc(c.title)}</h4>
        <ul class="pts">${c.pts.map(p => `<li>${p}</li>`).join("")}</ul>
        <div class="tags">${c.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      </div>`).join("")}
    </div>
  </article>`).join("");
const chrono = ROLES.map((r, i) => ({ ...r, i })).sort((a, b) => a.at - b.at);
$("#exp-timeline").innerHTML = chrono.map(r => `<button class="tl-item" data-i="${r.i}"><span class="role">${r.tl}</span><span class="yr mono">${r.yr}</span></button>`).join("");
let expIdx = 0;
const expSec = $("#experience");
const HOLD = .55; // share of each chapter's scroll spent resting before the track moves on
const canPin = () => !reduce && innerWidth >= 1000 && innerHeight >= 620;
function markExp(i) {
  expIdx = i;
  $("#exp-count").textContent = `${pad(i + 1)} / ${pad(ROLES.length)}`;
  $$(".tl-item").forEach(b => b.classList.toggle("active", +b.dataset.i === i));
  expSec.style.setProperty("--rc", PALS[ROLES[i].pal].bg);
}
const xpTravel = $("#xp-travel");
function pinRange() { const top = xpTravel.getBoundingClientRect().top + scrollY, dist = xpTravel.offsetHeight - innerHeight; return { top, dist }; }
function goExp(i) {
  i = (i + ROLES.length) % ROLES.length;
  if (expSec.classList.contains("pinned")) {
    const { top, dist } = pinRange();
    scrollTo({ top: top + dist * (i / (ROLES.length - 1)), behavior: reduce ? "auto" : "smooth" });
    return;
  }
  track.style.transform = `translateX(${-100 * i}%)`;
  markExp(i);
}
function expScroll() {
  if (!expSec.classList.contains("pinned")) return;
  const { top, dist } = pinRange();
  const q = Math.min(1, Math.max(0, (scrollY - top) / dist)) * (ROLES.length - 1);
  const k = Math.floor(q), f = q - k;
  const p = Math.min(ROLES.length - 1, k + Math.min(1, Math.max(0, (f - HOLD / 2) / (1 - HOLD))));
  track.style.transform = `translateX(${-100 * p}%)`;
  const near = Math.round(p);
  if (near !== expIdx) markExp(near);
}
function setPin() {
  expSec.classList.toggle("pinned", canPin());
  expSec.style.setProperty("--xp-n", ROLES.length);
  if (!expSec.classList.contains("pinned")) goExp(expIdx); else expScroll();
}
$("#exp-prev").onclick = () => goExp(expIdx - 1);
$("#exp-next").onclick = () => goExp(expIdx + 1);
$$(".tl-item").forEach(b => b.onclick = () => goExp(+b.dataset.i));
$("#exp-viewport").addEventListener("keydown", e => {
  if (e.key === "ArrowRight") goExp(expIdx + 1);
  if (e.key === "ArrowLeft") goExp(expIdx - 1);
});
swipe($("#exp-viewport"), dx => { if (!expSec.classList.contains("pinned")) goExp(expIdx + (dx < 0 ? 1 : -1)); }, "x");
addEventListener("scroll", expScroll, { passive: true });
addEventListener("resize", setPin);
markExp(0); setPin();

/* ---------------- Projects orbit ---------------- */
const orbit = $("#orbit");
const N = PROJECTS.length;
orbit.insertAdjacentHTML("beforeend", PROJECTS.map((p, i) => `<div class="shot" data-i="${i}" style="background:${PALS[p.pal].bg}">${mock(p.ui, p.pal, i + 1)}</div>`).join(""));
$("#orbit-total").textContent = `· ${pad(N)} ·`;
$("#index-list").innerHTML = PROJECTS.map((p, i) => `<li style="--pc:${PALS[p.pal].bg}"><button data-i="${i}"><span class="n">${pad(i + 1)}</span>${esc(p.title)}</button></li>`).join("");
let active = 0;
function layoutOrbit() {
  const w = orbit.clientWidth, h = orbit.clientHeight;
  const rx = w * .36, ry = h * .36;
  $$(".shot", orbit).forEach(el => {
    const i = +el.dataset.i;
    const a = ((i - active) / N) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(a) * rx, y = Math.sin(a) * ry;
    const tilt = Math.cos(a) * 24 + (i % 2 ? -6 : 6);
    const isA = i === active;
    const sc = isA ? 1.12 : .82 + (Math.sin(a) + 1) * .08;
    el.style.transform = `translate(${x}px, ${y}px) rotate(${isA ? -3 : tilt}deg) scale(${sc})`;
    el.style.zIndex = isA ? 4 : Math.round((Math.sin(a) + 1) * 1.5);
    el.classList.toggle("is-active", isA);
  });
}
function setProject(i) {
  active = (i + N) % N;
  const p = PROJECTS[active];
  $("#index-count").textContent = `${pad(active + 1)} / ${pad(N)}`;
  $$("#index-list li").forEach((li, k) => li.classList.toggle("active", k === active));
  $("#stage-title").textContent = p.title;
  $("#stage-cat").textContent = `${p.cat}   ${pad(active + 1)} / ${pad(N)}`;
  $("#stage-focus").textContent = p.focus;
  $("#open-case").href = `projects/${p.slug}.html`;
  $("#stage").style.setProperty("--pc", PALS[p.pal].bg);
  $("#stage").style.setProperty("--pd", PALS[p.pal].b);
  layoutOrbit();
}
$$("#index-list button").forEach(b => b.onclick = () => setProject(+b.dataset.i));
orbit.addEventListener("click", e => { if (orbit.dataset.dragged) { delete orbit.dataset.dragged; return; } const s = e.target.closest(".shot"); if (!s) return; +s.dataset.i === active ? openCase() : setProject(+s.dataset.i); });
let wheelLock = 0;
orbit.addEventListener("wheel", e => {
  if (Math.abs(e.deltaY) < 4) return;
  const dir = e.deltaY > 0 ? 1 : -1;
  if ((dir > 0 && active === N - 1) || (dir < 0 && active === 0)) return; // let the page scroll on at the ends
  e.preventDefault();
  const now = Date.now(); if (now - wheelLock < 420) return; wheelLock = now;
  setProject(active + dir);
}, { passive: false });
swipe(orbit, d => setProject(active + (d < 0 ? 1 : -1)), "both");
$("#stage").addEventListener("keydown", e => {
  if (["ArrowDown", "ArrowRight"].includes(e.key)) { e.preventDefault(); setProject(active + 1); }
  if (["ArrowUp", "ArrowLeft"].includes(e.key)) { e.preventDefault(); setProject(active - 1); }
});
$("#stage").tabIndex = 0;
addEventListener("resize", layoutOrbit);
setProject(0);

function openCase() { location.href = `projects/${PROJECTS[active].slug}.html`; }

/* ---------------- Evidence visuals ---------------- */
$("#dup-bars").innerHTML = Array.from({ length: 81 }, (_, i) => `<i class="${i % 9 === 4 ? "hi" : "on"}"></i>`).join("");
$("#spark").innerHTML = `
  <g font-family="Geist Mono, monospace" font-size="9" fill="#686960" letter-spacing=".5">
    <text x="0" y="10">RELEASE CYCLE · BEFORE CI/CD</text><text x="300" y="10" text-anchor="end">100%</text>
    <text x="0" y="46">AFTER CI/CD</text><text x="300" y="46" text-anchor="end">~70%</text>
  </g>
  <rect x="0" y="16" width="300" height="12" fill="#171716"/>
  <rect x="0" y="52" width="210" height="12" fill="#627942"/>
  <rect x="210" y="52" width="90" height="12" fill="none" stroke="#b8b8b0" stroke-dasharray="3 3"/>`;

/* ---------------- Skills ---------------- */
$("#skill-rows").innerHTML = SKILLS.map(([k, v], gi) => `
  <div class="skill-row reveal" style="--gc:${PALS[gi % PALS.length].b};--gl:${PALS[gi % PALS.length].bg}"><span class="mono">${esc(k)}</span><div class="tags">${v.map(([t, d]) => `<span class="tag${d ? " dot" : ""}">${esc(t)}</span>`).join("")}</div></div>`).join("");

/* ---------------- Principles accordion ---------------- */
$("#principles").innerHTML = PRINCIPLES.map((p, i) => `
  <div class="principle${i === 0 ? " open" : ""}">
    <button class="principle-head" aria-expanded="${i === 0}"><span class="mono">${pad(i + 1)}</span><h3>${p.title}</h3><span class="pm" aria-hidden="true">+</span></button>
    <div class="principle-body"><div><div class="principle-inner">
      <p>${p.body}</p>
      <div class="principle-foot"><span class="mono">${p.tags}</span><a class="pill-button ghost small" href="#experience">See the experience <span class="i">↑</span></a></div>
    </div></div></div>
  </div>`).join("");
$$(".principle-head").forEach(btn => btn.onclick = () => {
  const item = btn.parentElement, wasOpen = item.classList.contains("open");
  $$(".principle").forEach(p => { p.classList.remove("open"); $(".principle-head", p).setAttribute("aria-expanded", "false"); });
  if (!wasOpen) { item.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
});

/* ---------------- Contact ---------------- */
const ca = $("#contact-actions");
if (CONTACT_EMAIL) {
  $(".contact-kicker").textContent = "Email is the fastest way to reach me.";
  ca.innerHTML = `<a class="pill-button light" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL} <span class="i">↗</span></a><button class="pill-button ghost" id="copy">Copy email</button>`;
} else {
  ca.innerHTML = `<a class="pill-button light" href="${LINKEDIN}" target="_blank" rel="noopener">Message me on LinkedIn <span class="i">↗</span></a><button class="pill-button ghost" id="copy">Copy profile link</button>`;
}
$("#copy").onclick = async (e) => {
  try { await navigator.clipboard.writeText(CONTACT_EMAIL || LINKEDIN); e.target.textContent = "Copied ✓"; }
  catch { e.target.textContent = CONTACT_EMAIL || "linkedin.com/in/vishal-dhateria"; }
  setTimeout(() => e.target.textContent = CONTACT_EMAIL ? "Copy email" : "Copy profile link", 2200);
};
$("#year").textContent = new Date().getFullYear();

/* ---------------- Flow-field background (about) ---------------- */
function drawFlow() {
  const c = $("#flow"), dpr = Math.min(devicePixelRatio || 1, 2);
  const w = c.clientWidth, h = c.clientHeight; if (!w || !h) return;
  c.width = w * dpr; c.height = h * dpr;
  const g = c.getContext("2d"); g.scale(dpr, dpr);
  g.fillStyle = "#121316"; g.fillRect(0, 0, w, h);
  const swirls = [[w * .12, h * .15, 1], [w * .88, h * .1, -1], [w * .5, h * .95, 1], [w * .82, h * .75, -1], [w * .2, h * .8, -1]];
  const field = (x, y) => {
    let a = Math.sin(x * .0032) * 1.2 + Math.cos(y * .0041) * 1.1;
    for (const [sx, sy, d] of swirls) { const dx = x - sx, dy = y - sy, r2 = dx * dx + dy * dy + 900; a += d * 9000 / r2 * (Math.atan2(dy, dx) + Math.PI / 2) * .02 * 40 / Math.sqrt(r2) ; }
    return a;
  };
  let seed = 3; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const lines = Math.round(w * h / 1400);
  for (let k = 0; k < lines; k++) {
    let x = rnd() * w, y = rnd() * h;
    g.beginPath(); g.moveTo(x, y);
    const len = 30 + rnd() * 70;
    for (let s = 0; s < len; s++) { const a = field(x, y); x += Math.cos(a) * 3; y += Math.sin(a) * 3; g.lineTo(x, y); }
    const hue = [[185,205,150],[169,198,221],[203,192,234],[230,184,150],[236,216,140]][Math.floor(rnd() * 5)]; g.strokeStyle = `rgba(${hue},${.14 + rnd() * .42})`; g.lineWidth = rnd() < .1 ? 1.2 : .6; g.stroke();
  }
  for (let k = 0; k < 60; k++) { g.fillStyle = `rgba(${[[185,205,150],[169,198,221],[236,216,140]][k % 3]},${rnd() * .7})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, rnd() * 1.4, 0, 7); g.fill(); }
}
let flowT; addEventListener("resize", () => { clearTimeout(flowT); flowT = setTimeout(drawFlow, 200); });
drawFlow();

/* ---------------- Wireframe sphere (intro) ---------------- */
const sph = $("#sphere");
let sphT = 0, sphVisible = false;
function drawSphere() {
  const R = 92; let s = `<defs><radialGradient id="sg" cx="40%" cy="35%"><stop offset="0" stop-color="#3b3d40"/><stop offset="1" stop-color="#0e0f11" stop-opacity="0"/></radialGradient></defs><circle r="${R}" fill="url(#sg)"/>`;
  for (let i = -3; i <= 3; i++) { const y = (i / 4) * R, rx = Math.sqrt(R * R - y * y); s += `<ellipse cx="0" cy="${y}" rx="${rx}" ry="${rx * .18}" fill="none" stroke="${["#b9c99a","#a9c6dd","#cbc0ea","#e6b896","#ecd88c","#eaaeb0","#b9c99a"][i + 3]}" stroke-opacity=".55" stroke-width=".7"/>`; }
  for (let j = 0; j < 8; j++) { const a = sphT + (j / 8) * Math.PI; const rx = Math.abs(Math.cos(a)) * R; s += `<ellipse cx="0" cy="0" rx="${rx}" ry="${R}" fill="none" stroke="${j % 2 ? "#a9c6dd" : "#b9c99a"}" stroke-opacity="${.1 + .18 + Math.abs(Math.sin(a)) * .35}" stroke-width=".8"/>`; }
  for (let k = 0; k < 14; k++) { const a = sphT * 1.3 + k * 2.4, b = k * .7; const x = Math.cos(a) * Math.cos(b) * R, y = Math.sin(b) * R * .9; if (Math.sin(a) > -.2) s += `<circle cx="${x}" cy="${y}" r="${k % 4 ? 1.6 : 3}" fill="${k % 4 ? "#e6e6df" : "#c7d2a8"}"/>`; }
  sph.innerHTML = s;
}
function loopSphere() { if (sphVisible && !reduce) { sphT += .006; drawSphere(); } requestAnimationFrame(loopSphere); }
new IntersectionObserver(e => sphVisible = e[0].isIntersecting).observe(sph);
drawSphere(); loopSphere();

/* ---------------- Header state, nav, menu ---------------- */
const header = $("#site-header"), navLinks = $$(".main-nav a");
const nav = $("#main-nav"), mt = $("#menu-toggle");
const darks = $$(".dark-section");
const NAVMAP = { home: null, about: "about", introduction: "about", capabilities: "about", experience: "experience", work: "work", evidence: "evidence", skills: "skills", approach: null, contact: "contact" };
let lastY = scrollY, travel = 0;
function onScroll() {
  header.classList.toggle("scrolled", scrollY > 24);
  const dy = scrollY - lastY; lastY = scrollY;
  travel = Math.sign(dy) === Math.sign(travel) ? travel + dy : dy;
  if (scrollY < 160 || nav.classList.contains("open")) header.classList.remove("tucked");
  else if (travel > 8) header.classList.add("tucked");
  else if (travel < -8) header.classList.remove("tucked");
  const probe = header.offsetHeight - 10;
  header.classList.toggle("is-dark", darks.some(s => { const r = s.getBoundingClientRect(); return r.top <= probe && r.bottom > probe; }));
  let cur = "home";
  $$("main > section[id]").forEach(s => { if (s.getBoundingClientRect().top <= innerHeight * .4) cur = s.id; });
  navLinks.forEach(a => a.toggleAttribute("aria-current", a.getAttribute("href") === `#${NAVMAP[cur]}`));
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();
header.addEventListener("focusin", () => header.classList.remove("tucked"));

mt.onclick = () => { const o = nav.classList.toggle("open"); mt.setAttribute("aria-expanded", o); mt.textContent = o ? "Close" : "Menu"; };
navLinks.forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); mt.setAttribute("aria-expanded", "false"); mt.textContent = "Menu"; }));

/* ---------------- Reveal + counters ---------------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
$$(".reveal, .lab-card, .exp-viewport, .stage, .intro-panel").forEach(el => { el.classList.add("reveal"); io.observe(el); });
$$("[data-count]").forEach(el => {
  if (reduce) return;
  const end = +el.dataset.count, suf = el.dataset.suffix || "", final = end.toLocaleString("en-US") + suf, dur = 1400;
  new IntersectionObserver((e, o) => {
    if (!e[0].isIntersecting) return; o.disconnect();
    const t0 = performance.now();
    const tick = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = k < 1 ? Math.round(end * (1 - Math.pow(1 - k, 3))).toLocaleString("en-US") + suf : final; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); setTimeout(() => el.textContent = final, dur + 200);
  }).observe(el);
});

/* ---------------- Swipe / drag helper ---------------- */
function swipe(el, cb, axis) {
  let sx = 0, sy = 0, on = false;
  el.addEventListener("pointerdown", e => { on = true; sx = e.clientX; sy = e.clientY; });
  addEventListener("pointerup", e => {
    if (!on) return; on = false;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    const d = axis === "x" ? dx : (Math.abs(dx) > Math.abs(dy) ? dx : dy);
    if (Math.abs(d) > 45) { el.dataset.dragged = "1"; setTimeout(() => delete el.dataset.dragged, 50); cb(d); }
  });
}
