/* agentc.io: draws the current look's artwork, changes the look, and lets the eye follow the pointer.
   The look itself is chosen in the page head, before paint (layouts/base.njk). */
{
const root = document.documentElement, art = document.querySelector('.art'), bg = document.querySelector('.bg');
const styles = window.AGENTC_STYLES, home = document.body.classList.contains('home');
const still = matchMedia('(prefers-reduced-motion: reduce)');

// House Style's background: faint points drifting slowly, joined when they come close. It stops
// when the tab is hidden, when the reader pauses it, and for readers who ask for less motion.
let ctx = null, w = 0, h = 0, points = [], last = 0, frame = 0, paused = false;
try { paused = localStorage.getItem('field') === 'off'; } catch {}
const LINK = 165, SPEED = 2.5; // px: how close points join; px per second, at most

function drift(canvas) {
  cancelAnimationFrame(frame); frame = 0; w = h = 0;
  ctx = canvas && canvas.getContext('2d');
  if (ctx) { size(); draw(); run(); }
}
// Phones fire a resize whenever the toolbar slides, so only a change of width lays the points out again.
function size() {
  const nw = innerWidth, nh = innerHeight;
  if (!ctx || (nw === w && nh <= h)) return false;
  const wider = nw !== w, dpr = Math.min(devicePixelRatio || 1, 2), c = ctx.canvas;
  w = nw; h = wider ? nh : Math.max(h, nh);
  c.style.width = w + 'px'; c.style.height = h + 'px';
  c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (wider) points = Array.from({ length: Math.max(14, Math.min(70, Math.round((w * h) / 20000))) }, () => {
    const a = Math.random() * Math.PI * 2, v = SPEED * (0.3 + Math.random() * 0.7);
    return { x: Math.random() * w, y: Math.random() * h, vx: Math.cos(a) * v, vy: Math.sin(a) * v };
  });
  return true;
}
function draw() {
  if (!ctx) return;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = ctx.fillStyle = getComputedStyle(root).getPropertyValue('--ink').trim();
  points.forEach((p, i) => {
    for (const q of points.slice(i + 1)) {
      const d = Math.hypot(q.x - p.x, q.y - p.y);
      if (d >= LINK) continue;
      ctx.globalAlpha = 0.09 * (1 - d / LINK);
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
    }
    ctx.globalAlpha = 0.13;
    ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2); ctx.fill();
  });
}
function run() {
  if (!ctx || frame || paused || still.matches || document.hidden) return;
  last = performance.now();
  frame = requestAnimationFrame(tick);
}
function tick(now) {
  frame = 0;
  const dt = Math.max(0, Math.min((now - last) / 1000, 0.1));
  for (const p of points) {
    p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.x < 0 || p.x > w) { p.vx = p.x < 0 ? Math.abs(p.vx) : -Math.abs(p.vx); p.x = Math.max(0, Math.min(w, p.x)); }
    if (p.y < 0 || p.y > h) { p.vy = p.y < 0 ? Math.abs(p.vy) : -Math.abs(p.vy); p.y = Math.max(0, Math.min(h, p.y)); }
  }
  draw(); run(); last = now;
}
const halt = () => { cancelAnimationFrame(frame); frame = 0; };
addEventListener('resize', () => { if (size()) draw(); });
document.addEventListener('visibilitychange', () => (document.hidden ? halt() : run()));
still.addEventListener('change', () => (still.matches ? halt() : run()));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);

const pause = document.querySelector('.still'), day = document.querySelector('.daylight');
const label = () => { pause.firstElementChild.textContent = paused ? 'resume background' : 'pause background'; };
label();
pause.hidden = still.matches;
pause.firstElementChild.addEventListener('click', () => {
  paused = !paused;
  try { localStorage.setItem('field', paused ? 'off' : 'on'); } catch {}
  label();
  paused ? halt() : run();
});
day.hidden = false;
day.addEventListener('click', () => {
  const now = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = now === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  draw();
});

function paint() {
  const id = root.dataset.style, a = ART[id];
  if (!a) return;
  const scene = a.bg && (home || !a.small);
  bg.innerHTML = scene ? a.bg() : '';
  drift(bg.querySelector('.field'));
  if (art) art.innerHTML = !home && a.small ? a.small() : a.art();
  for (const el of document.querySelectorAll('.look')) { el.hidden = false; el.querySelector('span').textContent = styles.find((s) => s.id === id).name; }
}
function change() {
  root.dataset.style = AGENTC_LOOK.deal();
  // A link that asked for a look has been overruled, so a reload must not bring it back.
  const url = new URL(location.href);
  if (url.searchParams.has('style')) { url.searchParams.delete('style'); history.replaceState(history.state, '', url); }
  paint();
}
for (const b of document.querySelectorAll('.look button')) {
  b.addEventListener('click', () => (document.startViewTransition && !still.matches ? document.startViewTransition(change) : change()));
}
paint();

// The visit's clock runs from when a page is left or hidden, so a long read never ends a visit.
// A page never changes under its reader: one reopened after the visit ended keeps its look, stops
// the clock from restarting, and the next page loaded gets a new one.
let over = false;
const leave = () => { if (!over) AGENTC_LOOK.stamp(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) leave(); else over = AGENTC_LOOK.ended(); });
addEventListener('pagehide', leave);
// The back button can restore a page as it was in an earlier visit; bring it into this one.
addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  const id = AGENTC_LOOK.current();
  over = false;
  if (id !== root.dataset.style) { root.dataset.style = id; paint(); }
});

let queued = false;
addEventListener('pointermove', (e) => {
  if (queued || still.matches || !art) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    const r = art.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 320) / d;
    root.style.setProperty('--ex', (dx * k).toFixed(3));
    root.style.setProperty('--ey', (dy * k).toFixed(3));
  });
}, { passive: true });
}
