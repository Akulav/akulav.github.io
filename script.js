// The projects themselves are in projects.js. This script runs on the home page and on every project page, so
// anything only one of them has is checked first.
const GH = "https://github.com/Akulav/";

// ---------- home page: cards ----------
const pinnedGrid = document.getElementById("pinned-grid");
const catalog = document.getElementById("catalog");

const cardFoot = (p) => `
    <div class="card-foot">
      <span class="lang"><i></i>${p.lang}<span class="plat">${p.platforms}</span></span>
      ${p.release ? `<a class="dl" href="${GH}${p.repo}/releases/latest" target="_blank" rel="noopener" aria-label="Download ${p.title}">Download ↓</a>` : ""}
      <span class="view" aria-hidden="true"><span class="arrow">→</span></span>
    </div>`;

function card(p, kind, i) {
  const el = document.createElement("article");
  el.className = `card ${kind} reveal tilt`;
  el.style.setProperty("--accent", p.accent);
  el.style.transitionDelay = `${i * 80}ms`;
  const link = `<a class="stretched" href="projects/${p.repo}/" aria-label="About ${p.title}"></a>`;
  const icon = `<img class="app-icon" src="${iconOf(p)}" alt="" width="54" height="54">`;
  el.innerHTML = kind === "pinned"
    ? `${link}
    <div class="top">${icon}<span class="pin">★ featured</span></div>
    <h3>${p.title}</h3>
    <p class="desc">${p.desc}</p>
    <ul class="features">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>${cardFoot(p)}`
    : `${link}
    <h3>${icon}${p.title}</h3>
    <p>${p.tagline}</p>${cardFoot(p)}`;
  return el;
}

if (pinnedGrid && catalog) {
  projects.filter((p) => p.featured).forEach((p, i) => pinnedGrid.appendChild(card(p, "pinned", i)));

  const jump = document.getElementById("category-nav");
  categories.forEach((c) => {
    const list = projects.filter((p) => p.category === c.id);
    jump.insertAdjacentHTML("beforeend", `<a href="#${c.id}">${c.title}<span>${list.length}</span></a>`);

    const group = document.createElement("section");
    group.className = "category";
    group.id = c.id;
    group.innerHTML = `<div class="category-head reveal"><h3>${c.title}</h3><p>${c.desc}</p></div><div class="grid more-grid"></div>`;
    list.forEach((p, i) => group.lastElementChild.appendChild(card(p, "mini", i)));
    catalog.appendChild(group);
  });
  // the categories exist only now: honour a link such as /#games
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

// ---------- project page: the project's own colour ----------
const pageAccent = document.body.dataset.accent;
if (pageAccent) document.body.style.setProperty("--accent", pageAccent);

// footer marquee + year
const words = ["self-hosted", "local AI", "privacy first", "Rust", "Python", "JavaScript", "no telemetry", "one file per system", "updates itself"];
const track = document.getElementById("marquee");
if (track) track.innerHTML = [...words, ...words].map((w) => `<span>${w}</span><span>✦</span>`).join("");
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- scroll reveal ----------
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
      // drop the stagger delay once revealed so tilt stays snappy
      setTimeout(() => (e.target.style.transitionDelay = "0ms"), 1200);
    }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ---------- typing effect ----------
const phrases = ["local AI tools.", "self-hosted clouds.", "privacy-first apps.", "desktop apps for every OS.", "things that just work."];
const typedEl = document.getElementById("typed");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
let pi = 0, ci = 0, deleting = false;
if (!typedEl) { /* home page only */ }
else if (reducedMotion) typedEl.textContent = phrases[0];
else (function type() {
  const word = phrases[pi];
  typedEl.textContent = word.slice(0, ci);
  if (!deleting && ci < word.length) ci++;
  else if (deleting && ci > 0) ci--;
  else if (!deleting) { deleting = true; return setTimeout(type, 1600); }
  else { deleting = false; pi = (pi + 1) % phrases.length; }
  setTimeout(type, deleting ? 35 : 70);
})();

// ---------- card tilt + spotlight ----------
const canHover = matchMedia("(hover: hover)").matches;
document.querySelectorAll(".tilt").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
    if (!canHover) return;
    const rx = (y / r.height - 0.5) * -8;
    const ry = (x / r.width - 0.5) * 8;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  });
  card.addEventListener("pointerleave", () => (card.style.transform = ""));
});

// ---------- cursor glow ----------
const glow = document.querySelector(".cursor-glow");
let gx = innerWidth / 2, gy = innerHeight / 3, tx = gx, ty = gy;
addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; });
// The glow follows a mouse only: no endless animation on touch screens or with reduced motion.
if (!canHover || reducedMotion) glow.style.display = "none";
else (function follow() {
  gx += (tx - gx) * 0.08;
  gy += (ty - gy) * 0.08;
  glow.style.transform = `translate(${gx - 260}px, ${gy - 260}px)`;
  requestAnimationFrame(follow);
})();

// ---------- star constellation background ----------
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
const reduced = reducedMotion;
let W, H, DPR, nodes = [];
const mouse = { x: -9999, y: -9999 };

function resize() {
  DPR = Math.min(devicePixelRatio || 1, 2);
  W = canvas.width = innerWidth * DPR;
  H = canvas.height = innerHeight * DPR;
  const count = Math.min(140, Math.floor((innerWidth * innerHeight) / 11000));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.25 * DPR,
    vy: (Math.random() - 0.5) * 0.25 * DPR,
    r: (Math.random() * 1.4 + 0.4) * DPR,
    tw: Math.random() * Math.PI * 2,
  }));
}
addEventListener("resize", resize);
addEventListener("pointermove", (e) => { mouse.x = e.clientX * DPR; mouse.y = e.clientY * DPR; });
// window never gets pointerleave: watch the pointer leaving the document instead
document.addEventListener("mouseout", (e) => { if (!e.relatedTarget) mouse.x = mouse.y = -9999; });
resize();

let scrollY0 = scrollY;
function draw(t) {
  ctx.clearRect(0, 0, W, H);
  const link = 130 * DPR;
  const parallax = (scrollY - scrollY0) * 0.15 * DPR;
  scrollY0 = scrollY;

  for (const n of nodes) {
    n.x += n.vx; n.y += n.vy - parallax;
    // gentle push away from the cursor
    const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy);
    if (d < 150 * DPR) { n.x += (dx / d) * 0.8; n.y += (dy / d) * 0.8; }
    if (n.x < 0) n.x += W; if (n.x > W) n.x -= W;
    if (n.y < 0) n.y += H; if (n.y > H) n.y -= H;
  }

  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < link) {
        ctx.strokeStyle = `rgba(150, 140, 255, ${(1 - d / link) * 0.22})`;
        ctx.lineWidth = DPR * 0.6;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
    const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
    if (md < link * 1.4) {
      ctx.strokeStyle = `rgba(0, 212, 255, ${(1 - md / (link * 1.4)) * 0.45})`;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
    }
    const tw = 0.55 + Math.sin(t * 0.002 + a.tw) * 0.45;
    ctx.fillStyle = `rgba(230, 228, 255, ${tw})`;
    ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
  }
  if (!reduced) requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
