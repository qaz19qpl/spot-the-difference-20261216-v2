// game.js — Moth & Moonlight: menu, hunt loop, scoring, hints and overlays.
// Pictures are inline SVG built from scenes.js items via shapes.js stamps.
import { SCENES, buildScene } from './scenes.js';
import { drawItem } from './shapes.js';
import { sfx } from './audio.js';

const $ = (id) => document.getElementById(id);
const PRAISE = ['Found it!', 'Sharp eyes!', 'There it is!', 'Got one!', 'Well spotted!', 'The moths approve!'];

const state = {
  level: 0,
  built: null,
  found: new Set(),
  hints: 3,
  mistakes: 0,
  combo: 1,
  score: 0,
  startedAt: 0,
  elapsed: 0,
  timer: null,
  playing: false,
  stars: loadStars(),
};

function loadStars() {
  try { return JSON.parse(localStorage.getItem('moth-moonlight-stars') || '[]'); }
  catch { return []; }
}
function saveStars() {
  try { localStorage.setItem('moth-moonlight-stars', JSON.stringify(state.stars)); } catch { /* private mode */ }
}

// ---------- picture rendering ----------
function pictureSvg(scene, items, side) {
  const gid = `sky-${side}`;
  const body = items.map(drawItem).join('');
  return `<svg viewBox="0 0 800 600" role="img" aria-label="${scene.name} picture">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${scene.sky[0]}"/><stop offset="1" stop-color="${scene.sky[1]}"/>
    </linearGradient></defs>
    <rect width="800" height="600" fill="url(#${gid})"/>
    <rect y="${scene.groundY}" width="800" height="${600 - scene.groundY}" fill="${scene.ground}"/>
    <rect y="${scene.groundY}" width="800" height="7" fill="#ffffff" opacity=".18"/>
    ${body}
    <g class="marks"></g>
  </svg>`;
}

function markerSvg(spot, fresh) {
  const r = Math.max(34, spot.r * 0.82);
  let sparks = '';
  if (fresh) {
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI / 4) * i;
      sparks += `<circle class="spark" cx="${spot.x + Math.cos(a) * r * 1.25}" cy="${spot.y + Math.sin(a) * r * 1.25}" r="5">
        <animate attributeName="opacity" values="1;0" dur=".8s" fill="freeze"/>
        <animate attributeName="r" values="5;1" dur=".8s" fill="freeze"/></circle>`;
    }
  }
  return `<g class="marker${fresh ? ' new' : ''}">
    <circle class="ring" cx="${spot.x}" cy="${spot.y}" r="${r}"/>
    <circle class="core" cx="${spot.x}" cy="${spot.y}" r="${r * 0.78}"/>
    <path class="tick" d="M${spot.x - r * 0.34},${spot.y + r * 0.02} L${spot.x - r * 0.1},${spot.y + r * 0.3} L${spot.x + r * 0.42},${spot.y - r * 0.32}"/>
    ${sparks}</g>`;
}

function renderMarks(freshIndex = -1) {
  for (const side of ['left', 'right']) {
    const g = $(`panel-${side}`).querySelector('.marks');
    g.innerHTML = [...state.found]
      .map((i) => markerSvg(state.built.spots[i], i === freshIndex))
      .join('');
  }
}

// ---------- HUD ----------
function fmtTime(sec) {
  return `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
}
function renderHud(pop = false) {
  const total = state.built.spots.length;
  const left = total - state.found.size;
  const num = $('remaining-num');
  num.textContent = left;
  if (pop) { num.classList.remove('pop'); void num.offsetWidth; num.classList.add('pop'); }
  $('remaining-label').innerHTML = left === 1 ? 'difference<br>left to find' : 'differences<br>left to find';
  $('stat-score').textContent = state.score;
  const combo = $('stat-combo');
  combo.textContent = `×${state.combo}`;
  combo.classList.toggle('hot', state.combo >= 3);
  $('hint-count').textContent = state.hints;
  $('btn-hint').disabled = state.hints <= 0 || left === 0;
  $('progress').innerHTML = state.built.spots
    .map((_, i) => `<div class="pip${state.found.has(i) ? ' found' : ''}"></div>`).join('');
}
let toastTimer = null;
function toast(text) {
  const el = $('toast');
  el.textContent = text;
  el.classList.remove('hidden', 'show');
  void el.offsetWidth;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2100);
}

// ---------- flow ----------
function showMenu() {
  state.playing = false;
  clearInterval(state.timer);
  $('hud').classList.add('hidden');
  $('progress').classList.add('hidden');
  $('stage').classList.add('hidden');
  $('overlay').classList.add('hidden');
  $('menu').classList.remove('hidden');
  renderMenu();
}

function renderMenu() {
  $('level-grid').innerHTML = SCENES.map((scene, i) => {
    const built = buildScene(i);
    const stars = state.stars[i] || 0;
    const starRow = [1, 2, 3].map((n) => `<span class="${n <= stars ? '' : 'off'}">★</span>`).join('');
    return `<button class="level-card" data-level="${i}">
      <div class="thumb">${pictureSvg(scene, built.original, `menu${i}`)}</div>
      <div class="meta">
        <div class="lv">Scene ${i + 1}</div>
        <div class="nm">${scene.name}</div>
        <div class="sub">${scene.sub}</div>
        <div class="row"><span class="diffs">${built.spots.length} differences</span><span class="stars">${starRow}</span></div>
      </div>
    </button>`;
  }).join('');
  document.querySelectorAll('.level-card').forEach((card) => {
    card.addEventListener('click', () => { sfx.click(); startLevel(Number(card.dataset.level)); });
  });
  const total = state.stars.reduce((a, b) => a + (b || 0), 0);
  const el = $('menu-total');
  if (total > 0) {
    el.textContent = `★ ${total} of ${SCENES.length * 3} stars collected`;
    el.classList.remove('hidden');
  } else el.classList.add('hidden');
}

function startLevel(index, preFound = 0) {
  state.level = index;
  state.built = buildScene(index);
  state.found = new Set();
  state.hints = 3;
  state.mistakes = 0;
  state.combo = 1;
  state.score = 0;
  state.elapsed = 0;
  state.playing = true;
  const { scene, original, changed } = state.built;
  $('panel-left').innerHTML = pictureSvg(scene, original, 'left');
  $('panel-right').innerHTML = pictureSvg(scene, changed, 'right');
  $('hud-level').textContent = `Scene ${index + 1} of ${SCENES.length}`;
  $('hud-name').textContent = scene.name;
  $('menu').classList.add('hidden');
  $('overlay').classList.add('hidden');
  $('hud').classList.remove('hidden');
  $('progress').classList.remove('hidden');
  $('stage').classList.remove('hidden');
  for (let i = 0; i < Math.min(preFound, state.built.spots.length); i++) state.found.add(i);
  state.score = state.found.size * 150;
  state.combo = Math.min(1 + state.found.size, 9);
  renderMarks();
  renderHud();
  $('stat-time').textContent = '0:00';
  state.startedAt = Date.now();
  clearInterval(state.timer);
  state.timer = setInterval(() => {
    state.elapsed = (Date.now() - state.startedAt) / 1000;
    $('stat-time').textContent = fmtTime(state.elapsed);
  }, 250);
  if (preFound > 0) toast(`${state.built.spots.length - state.found.size} differences still hiding…`);
}

function panelPoint(event, panel) {
  const rect = panel.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 800,
    y: ((event.clientY - rect.top) / rect.height) * 600,
  };
}

function onPanelClick(event) {
  if (!state.playing) return;
  const panel = event.currentTarget;
  const p = panelPoint(event, panel);
  const spots = state.built.spots;
  let best = -1;
  let bestDist = Infinity;
  spots.forEach((spot, i) => {
    if (state.found.has(i)) return;
    const d = Math.min(
      Math.hypot(p.x - spot.x, p.y - spot.y),
      spot.ox !== undefined ? Math.hypot(p.x - spot.ox, p.y - spot.oy) : Infinity,
    );
    if (d < spot.r && d < bestDist) { best = i; bestDist = d; }
  });
  if (best >= 0) findSpot(best);
  else wrongClick(panel, p);
}

function findSpot(index) {
  state.found.add(index);
  const gained = 100 * state.combo;
  state.score += gained;
  state.combo = Math.min(state.combo + 1, 9);
  sfx.find(state.combo);
  renderMarks(index);
  renderHud(true);
  const left = state.built.spots.length - state.found.size;
  if (left === 0) finishLevel();
  else toast(`${PRAISE[index % PRAISE.length]} +${gained} · ${left} to go`);
}

function wrongClick(panel, p) {
  state.mistakes += 1;
  state.combo = 1;
  state.startedAt -= 3000; // wrong clicks cost 3 seconds
  sfx.wrong();
  panel.classList.remove('shake');
  void panel.offsetWidth;
  panel.classList.add('shake');
  const g = panel.querySelector('.marks');
  const x = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  x.innerHTML = `<path class="wrong-x" d="M${p.x - 16},${p.y - 16} L${p.x + 16},${p.y + 16} M${p.x + 16},${p.y - 16} L${p.x - 16},${p.y + 16}">
    <animate attributeName="opacity" values="1;1;0" dur=".9s" fill="freeze"/></path>`;
  g.appendChild(x);
  setTimeout(() => x.remove(), 950);
  renderHud();
  toast('Not there — 3 seconds lost');
}

function useHint() {
  if (!state.playing || state.hints <= 0) return;
  const remaining = state.built.spots.map((s, i) => i).filter((i) => !state.found.has(i));
  if (!remaining.length) return;
  state.hints -= 1;
  state.score = Math.max(0, state.score - 50);
  state.combo = 1;
  sfx.hint();
  const spot = state.built.spots[remaining[Math.floor(Math.random() * remaining.length)]];
  for (const side of ['left', 'right']) {
    const g = $(`panel-${side}`).querySelector('.marks');
    const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    ring.setAttribute('class', 'hint-ring');
    ring.setAttribute('cx', spot.x);
    ring.setAttribute('cy', spot.y);
    ring.innerHTML = `<animate attributeName="r" values="14;${Math.max(46, spot.r)};14" dur="1.5s" repeatCount="2"/>
      <animate attributeName="opacity" values="1;.25;1" dur="1.5s" repeatCount="2"/>`;
    g.appendChild(ring);
    setTimeout(() => ring.remove(), 3100);
  }
  renderHud();
  toast('The moth circles something…');
}

function finishLevel() {
  state.playing = false;
  clearInterval(state.timer);
  const { scene, spots } = state.built;
  const timeBonus = Math.max(0, Math.round((scene.par * 1.6 - state.elapsed) * 2));
  state.score += timeBonus;
  renderHud();
  const stars = state.elapsed <= scene.par && state.mistakes <= 2 ? 3
    : state.elapsed <= scene.par * 1.7 ? 2 : 1;
  if (stars > (state.stars[state.level] || 0)) {
    state.stars[state.level] = stars;
    saveStars();
  }
  sfx.win();
  $('overlay-stars').innerHTML = [1, 2, 3]
    .map((n) => `<span class="${n <= stars ? '' : 'off'}">★</span>`).join('');
  const last = state.level === SCENES.length - 1;
  $('overlay-title').textContent = last ? 'Every scene solved!' : `${scene.name} complete!`;
  $('overlay-text').textContent = last
    ? 'The moths settle on the moon. Eight scenes, every last change found.'
    : `All ${spots.length} differences found — ${spots[spots.length - 1].label}, and the rest besides.`;
  $('overlay-stats').innerHTML = [
    ['Time', fmtTime(state.elapsed)],
    ['Mistakes', state.mistakes],
    ['Time bonus', `+${timeBonus}`],
    ['Score', state.score],
  ].map(([k, v]) => `<div class="stat"><span class="stat-label">${k}</span><span>${v}</span></div>`).join('');
  $('btn-next').textContent = last ? 'Back to scenes' : 'Next scene →';
  setTimeout(() => $('overlay').classList.remove('hidden'), 650);
}

// ---------- wiring ----------
$('panel-left').addEventListener('click', onPanelClick);
$('panel-right').addEventListener('click', onPanelClick);
$('btn-menu').addEventListener('click', showMenu);
$('btn-hint').addEventListener('click', useHint);
$('btn-restart').addEventListener('click', () => startLevel(state.level));
$('btn-sound').addEventListener('click', (e) => {
  e.currentTarget.innerHTML = sfx.toggle() ? '&#128263;' : '&#128266;';
});
$('btn-again').addEventListener('click', () => startLevel(state.level));
$('btn-next').addEventListener('click', () => {
  if (state.level >= SCENES.length - 1) showMenu();
  else startLevel(state.level + 1);
});
document.addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();
  if (key === 'escape') showMenu();
  else if (key === 'h') useHint();
  else if (key === 'r' && state.playing) startLevel(state.level);
  else if (key === 'm') $('btn-sound').click();
  else if (/^[1-8]$/.test(key) && !$('menu').classList.contains('hidden')) startLevel(Number(key) - 1);
});

// Deep links double as screenshot poses: #play=<scene>&found=<n>, #menu.
function bootFromHash() {
  const params = new URLSearchParams(location.hash.replace(/^#/, ''));
  if (params.has('play')) {
    startLevel(
      Math.min(SCENES.length - 1, Math.max(0, Number(params.get('play')) || 0)),
      Math.max(0, Number(params.get('found')) || 0),
    );
  } else showMenu();
}
window.addEventListener('hashchange', bootFromHash);
bootFromHash();
