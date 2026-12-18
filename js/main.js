import { JOURNEY, CASES, TIERS, TIER_ORDER, FACTS, CATEGORIES } from './data.js';
import * as store from './store.js';
import { sfx, sound } from './audio.js';
import { icon, startHero } from './sprites.js';
import { WorldMap, bearingArrow } from './map.js';
/* global d3 */

const ROUNDS = 5;
const GUESSES = 6;
const EQUATOR = 40075;
const RANKS = [
  [0, 'Med Student'], [3000, 'Intern'], [8000, 'Resident'],
  [13000, 'Field Epidemiologist'], [18000, 'Global Health Fellow'], [23000, 'Legend of the Atlas'],
];
const SITE = location.origin + location.pathname;

const app = document.getElementById('app');
let map;
let screen = null; // { onKey, cleanup }

// ───────────────────────── helpers ─────────────────────────
const fmt = n => Math.round(n).toLocaleString('en-US');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const emph = s => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>');
const rankFor = km => RANKS.filter(r => km >= r[0]).pop()[1];
const nextRank = km => RANKS.find(r => r[0] > km);
const $ = (sel, root = document) => root.querySelector(sel);
const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const ARROWS = ['⬆️', '↗️', '➡️', '↘️', '⬇️', '↙️', '⬅️', '↖️'];
const heat = d3.scaleLinear().domain([0, 0.35, 0.6, 0.8, 1]).range(['#3d6fb6', '#7fc3d9', '#ffe08a', '#ff9e45', '#d8412f']).clamp(true);
const proximity = km => Math.max(0, Math.round((20000 - km) / 20000 * 100));
const byName = (a, b) => map.name(a).localeCompare(map.name(b));
const factBox = (title, text, color, cls = '') =>
  `<div class="fact ${cls}" style="--c:${color}"><div class="fact-h">${icon('lens', 14)} ${esc(title)}</div><p>${emph(text)}</p></div>`;
// One-line blurbs for the Question Bank
const CAT_BLURB = {
  'Outbreaks': 'Where epidemics started, spread and were stopped.',
  'Elimination': 'Countries WHO has certified free of a disease.',
  'Tropical medicine': 'Vector-borne and neglected tropical diseases.',
  'Epidemiology': 'Where disease clusters, and why.',
  'Infectious disease': 'The heaviest infectious burdens, country by country.',
  'Global health': 'How WHO divides up the world.',
  'Nobel laureates': 'Where the Nobel Prize winners in medicine were born.',
  'Drug discovery': 'Where landmark drugs were found or made.',
  'Microbiology': 'Microbes named after places and people.',
  'Medical firsts': 'Where famous operations and inventions happened first.',
  'Eponyms': 'The people behind the names of diseases and signs.',
  'Vaccines': 'Where vaccines were invented.',
  'Public health': 'Landmark laws, policies and disasters.',
  'Medical history': 'Healers and physicians who shaped medicine.',
};

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 1800);
}
async function share(text) {
  try {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ text }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(text); toast('COPIED TO CLIPBOARD'); sfx.coin(); }
  catch { prompt('Copy your result:', text); }
}
function countdown(el) {
  const tick = () => {
    const now = new Date(), next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const s = Math.max(0, Math.floor((next - now) / 1000));
    el.textContent = [s / 3600, (s % 3600) / 60, s % 60].map(v => String(Math.floor(v)).padStart(2, '0')).join(':');
  };
  tick();
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}
function countryList() {
  return Object.entries(map.names).filter(([id]) => map.has(id)).sort((a, b) => a[1].localeCompare(b[1]));
}
// Typed search: an alternative to clicking for small or unfamiliar countries
function searchBox(onPick, placeholder = 'or type a country…') {
  const id = 'dl' + Math.random().toString(36).slice(2, 7);
  const el = h(`<form class="search" autocomplete="off">
      <input type="text" list="${id}" placeholder="${placeholder}" aria-label="Type a country name" spellcheck="false">
      <datalist id="${id}">${countryList().map(([, n]) => `<option value="${esc(n)}">`).join('')}</datalist>
      <button class="btn btn-small" type="submit">GO</button></form>`);
  const input = $('input', el);
  const resolve = () => {
    const v = input.value.trim().toLowerCase();
    if (!v) return null;
    const list = countryList();
    return (list.find(([, n]) => n.toLowerCase() === v) || list.find(([, n]) => n.toLowerCase().startsWith(v)) || [])[0];
  };
  el.addEventListener('submit', e => {
    e.preventDefault();
    if (!input.value.trim()) return;
    const code = resolve();
    if (!code) { toast('COUNTRY NOT FOUND'); return; }
    input.value = ''; input.blur();
    onPick(code, map.projected(code));
  });
  input.addEventListener('change', () => { const c = resolve(); if (c && map.name(c).toLowerCase() === input.value.trim().toLowerCase()) el.requestSubmit(); });
  return el;
}
function overlay(html, { onClose, cls = '' } = {}) {
  const o = h(`<div class="overlay ${cls}"><div class="end-card px" role="dialog" aria-modal="true">${html}</div></div>`);
  o.close = () => { o.remove(); onClose && onClose(); };
  return o;
}

// ───────────────────────── router ─────────────────────────
function route() {
  if (screen && screen.cleanup) screen.cleanup();
  screen = null;
  closeModal();
  if (map) { map.setInteractive(false); map.clear(); map.reset(0); }
  window.scrollTo(0, 0);
  const r = location.hash.replace(/^#\/?/, '');
  document.body.dataset.screen = r.split('/')[0] || 'home';
  if (r.startsWith('journey')) journey(!r.includes('practice'));
  else if (r.startsWith('case')) mysteryCase(!r.includes('practice'));
  else if (r.startsWith('bank')) bank();
  else home();
}

// ───────────────────────── home ─────────────────────────
function home() {
  const st = store.load(), n = store.dailyNumber();
  const jDone = store.todaysJourney(), cDone = store.todaysCase();
  const jStreak = store.currentStreak('journey'), cStreak = store.currentStreak('case');
  const winPct = st.case.played ? Math.round(st.case.wins / st.case.played * 100) : 0;
  const facts = [...FACTS, ...FACTS].map(f => `<span>${icon('cross', 14)} ${esc(f)}</span>`).join('');
  app.innerHTML = `
  <section class="home">
    <div class="hero">
      <canvas class="hero-canvas" aria-hidden="true"></canvas>
      <div class="hero-hud"><span>1UP</span><span>HI-SCORE ${String(st.journey.best).padStart(5, '0')} KM</span><span>DAY ${String(n).padStart(3, '0')}</span></div>
      <div class="hero-title">
        <h1 class="logo-big" aria-label="MedAtlas">MED<span>ATLAS</span></h1>
        <p class="tagline">WORLD EXPEDITION</p>
        <p class="sub">A medical-geography arcade for clinicians, students &amp; map nerds</p>
        <a class="press-start" href="#modes">PRESS START</a>
      </div>
    </div>

    <div class="cabinets" id="modes">
      <article class="cab cab-journey px">
        <div class="cab-marquee">${icon('ship', 34)}<h2>JOURNEY</h2><span class="cab-ins">5 ROUNDS</span></div>
        <p class="cab-desc">One pin per question. Any correct country scores, but the <b>rarer</b> your answer, the farther your expedition travels.</p>
        <ul class="tier-key">${TIER_ORDER.map(t => `<li style="--c:${TIERS[t].color}"><i></i>${TIERS[t].label}<b>+${fmt(TIERS[t].km)}</b></li>`).join('')}<li style="--c:#6b6658"><i></i>Miss<b>+0</b></li></ul>
        <div class="cab-btns">
          <a class="btn btn-big" href="#/journey">${jDone ? `DAILY #${n} ✓` : `DAILY #${n}`}</a>
          <a class="btn btn-teal" href="#/journey/practice">PRACTICE</a>
        </div>
        <div class="cab-stats"><span>BEST <b>${fmt(st.journey.best)} km</b></span><span>STREAK <b>${jStreak}</b></span><span>RUNS <b>${st.journey.played}</b></span></div>
      </article>
      <article class="cab cab-case px">
        <div class="cab-marquee">${icon('lens', 34)}<h2>MYSTERY CASE</h2><span class="cab-ins">6 GUESSES</span></div>
        <p class="cab-desc">One mystery country. Clues unlock one by one, from obscure to obvious. Every wrong guess tells you <b>how far</b> and <b>which way</b>.</p>
        <ol class="case-demo">
          <li><span>Brazil</span><b>9,912 km</b>${bearingArrow(70)}<b>50%</b></li>
          <li><span>Nigeria</span><b>2,412 km</b>${bearingArrow(105)}<b>88%</b></li>
          <li class="hit"><span>Uganda</span><b>0 km</b>🎯<b>100%</b></li>
        </ol>
        <div class="cab-btns">
          <a class="btn btn-big btn-red" href="#/case">${cDone ? `CASE #${n} ✓` : `CASE #${n}`}</a>
          <a class="btn btn-teal" href="#/case/practice">PRACTICE</a>
        </div>
        <div class="cab-stats"><span>SOLVED <b>${winPct}%</b></span><span>STREAK <b>${cStreak}</b></span><span>CASES <b>${st.case.played}</b></span></div>
      </article>
    </div>

    <div class="ticker" aria-label="Did you know"><div class="ticker-label">DID YOU KNOW?</div><div class="ticker-win"><div class="ticker-track">${facts}</div></div></div>

    <div class="home-links">
      <a class="btn btn-ghost" href="#/bank">QUESTION BANK</a>
      <button class="btn btn-ghost" data-modal="help">HOW TO PLAY</button>
      <button class="btn btn-ghost" data-modal="stats">STATS</button>
      <button class="btn btn-ghost" data-modal="about">ABOUT</button>
    </div>
    <footer class="site-foot">${icon('cross', 12)} New daily puzzles every midnight (your time). Sources: WHO, nobelprize.org and others, linked in every answer.</footer>
  </section>`;
  const stop = startHero($('.hero-canvas'));
  $('.press-start').addEventListener('click', e => {
    e.preventDefault(); sfx.start();
    $('#modes').scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.querySelectorAll('.cab').forEach(c => { c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash'); });
  });
  app.querySelectorAll('.cab .btn').forEach(b => b.addEventListener('click', () => sfx.start()));
  screen = { cleanup: stop };
}

// ───────────────────────── shared game chrome ─────────────────────────
function gameShell(kind) {
  app.innerHTML = `
  <section class="game game-${kind}">
    <div class="map-wrap"></div>
    <aside class="panel px"></aside>
  </section>`;
  map.mount($('.map-wrap'));
  return { panel: $('.panel'), wrap: $('.map-wrap'), section: $('.game') };
}
function odometer(el, from, to) {
  const digits = v => String(Math.round(v)).padStart(5, '0').split('').map(d => `<i>${d}</i>`).join('');
  if (from === to) { el.innerHTML = digits(to); return; }
  const start = performance.now(), dur = 900;
  let lastTick = 0;
  const step = now => {
    const u = Math.min(1, (now - start) / dur);
    const v = from + (to - from) * (1 - Math.pow(1 - u, 3));
    el.innerHTML = digits(v);
    if (now - lastTick > 60) { sfx.tick(); lastTick = now; }
    if (u < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function maybeHelp() {
  const st = store.load();
  if (!st.seenHelp) { st.seenHelp = true; store.save(); openModal('help'); }
}

// ───────────────────────── JOURNEY ─────────────────────────
function journey(daily) {
  const n = store.dailyNumber();
  const done = daily && store.todaysJourney();
  const qs = daily ? store.dailyJourney(JOURNEY, ROUNDS, n) : store.shuffle(JOURNEY).slice(0, ROUNDS);
  const S = { qs, i: 0, km: 0, rounds: [], sel: null, selPt: null, locked: false, lastPt: null, daily, n };
  const { panel, wrap, section } = gameShell('journey');
  wrap.insertAdjacentHTML('beforeend', `<div class="map-legend">${TIER_ORDER.map(t => `<span style="--c:${TIERS[t].color}"><i></i>${TIERS[t].label}</span>`).join('')}</div>`);
  let stopCount = null;

  if (done) { showSummary(done, true); screen = { cleanup: () => stopCount && stopCount() }; return; }

  map.on('pick', (id, pt) => {
    if (S.locked) return;
    S.sel = id; S.selPt = pt;
    map.select(id); map.pin(pt, { kind: 'temp' });
    sfx.pin();
    const nm = $('.pick-name', panel);
    nm.textContent = map.name(id); nm.classList.remove('empty'); nm.classList.remove('pop'); void nm.offsetWidth; nm.classList.add('pop');
    $('.lock', panel).disabled = false;
  });

  function hud() {
    return `<div class="hud">
      <div class="hud-round">${daily ? `DAILY #${n}` : 'PRACTICE'}<b>ROUND ${Math.min(S.i + 1, ROUNDS)}/${ROUNDS}</b></div>
      <div class="odo" aria-label="Distance travelled"><span class="odo-num"></span><span class="odo-unit">KM</span></div>
    </div>
    <div class="pips">${S.qs.map((_, k) => {
      const r = S.rounds[k];
      const c = r ? (r.tier ? TIERS[r.tier].color : '#6b6658') : '';
      return `<i class="${k === S.i && !S.locked ? 'cur' : ''}" style="${c ? `--c:${c}` : ''}"></i>`;
    }).join('')}</div>`;
  }

  function ask() {
    const q = S.qs[S.i];
    S.sel = null; S.selPt = null; S.locked = false;
    map.select(null); map.unpaint('ans'); map.unpaint('picked'); map.unpaint('miss');
    map.setInteractive(true);
    const total = Object.keys(q.key).length;
    panel.innerHTML = `${hud()}
      <div class="qcard">
        <div class="cat">${icon(q.icon, 18)}<span>${esc(q.cat)}</span></div>
        <p class="prompt">${emph(q.prompt)}</p>
        <p class="hint">${total} correct countries. Pin one: the rarer, the farther.</p>
      </div>
      <div class="pick">
        <div class="pick-label">YOUR PIN</div>
        <div class="pick-name empty">Click a country on the map</div>
        <div class="pick-row"><button class="btn btn-big lock" disabled>LOCK IN</button></div>
      </div>`;
    $('.pick', panel).insertBefore(searchBox((id, pt) => map.emit('pick', id, pt)), $('.pick-row', panel));
    odometer($('.odo-num', panel), S.km, S.km);
    $('.lock', panel).addEventListener('click', lock);
    panel.scrollTop = 0;
    section.classList.remove('revealed');
  }

  function lock() {
    if (!S.sel || S.locked) return;
    const q = S.qs[S.i];
    S.locked = true;
    map.setInteractive(false);
    map.clearTempPin();
    const tier = q.key[S.sel] || null;
    const gain = tier ? TIERS[tier].km : 0;
    const before = S.km;
    S.km += gain;
    const why = c => (q.why && q.why[c]) || '';
    const legends = Object.keys(q.key).filter(c => q.key[c] === 'legendary' && c !== S.sel && why(c));
    const deep = legends.length ? legends[Math.floor(Math.random() * legends.length)] : null;
    S.rounds.push({ id: q.id, pick: S.sel, tier, deep });

    for (const [code, t] of Object.entries(q.key)) map.paint(code, 'ans', TIERS[t].color);
    if (tier) map.paint(S.sel, 'picked');
    else map.paint(S.sel, 'miss', '#6b6658');
    map.select(S.sel);
    const color = tier ? TIERS[tier].color : '#6b6658';
    map.pin(S.selPt, { kind: 'trail', color, label: tier ? `+${fmt(gain)}` : 'MISS' });
    if (S.lastPt) map.route(S.lastPt, S.selPt);
    S.lastPt = S.selPt;
    map.reset(700);
    tier ? sfx.tier(tier) : sfx.miss();
    section.classList.add('revealed');

    const groups = TIER_ORDER.map(t => {
      const codes = Object.keys(q.key).filter(c => q.key[c] === t).sort(byName);
      if (!codes.length) return '';
      return `<div class="ans-group" style="--c:${TIERS[t].color}">
        <div class="ans-tier"><i></i>${TIERS[t].label} <b>+${fmt(TIERS[t].km)}</b></div>
        <div class="ans-list">${codes.map(c => `<button type="button" class="chip ${c === S.sel ? 'me' : ''}" data-c="${c}" ${why(c) ? '' : 'disabled'}>${esc(map.name(c))}</button>`).join('')}</div></div>`;
    }).join('');
    const last = S.i === ROUNDS - 1;
    panel.innerHTML = `${hud()}
      <div class="qcard small"><div class="cat">${icon(q.icon, 18)}<span>${esc(q.cat)}</span></div><p class="prompt">${emph(q.prompt)}</p></div>
      <div class="result ${tier ? 'hit' : 'miss'}" style="--c:${color}">
        <div class="result-top"><span class="result-badge">${tier ? TIERS[tier].label.toUpperCase() : 'MISS'}</span><span class="result-km">+${fmt(gain)} KM</span></div>
        <div class="result-pick">${esc(map.name(S.sel))} ${tier ? '✔' : '✘'}</div>
      </div>
      ${tier && why(S.sel) ? factBox(`Why ${map.name(S.sel)}?`, why(S.sel), color) : ''}
      <div class="pick-row sticky"><button class="btn btn-big next">${last ? 'FINISH ▶' : 'NEXT ▶'}</button></div>
      <p class="note">${esc(q.note)}</p>
      ${deep ? factBox(`Deepest cut: ${map.name(deep)}`, why(deep), TIERS.legendary.color, 'deep') : ''}
      <a class="source" href="${q.source[1]}" target="_blank" rel="noopener">SOURCE: ${esc(q.source[0])} ↗</a>
      <div class="answers"><div class="answers-h">ALL ${Object.keys(q.key).length} ANSWERS<small>Tap a country to see why it counts</small></div>${groups}</div>`;
    odometer($('.odo-num', panel), before, S.km);
    const banner = h(`<div class="pop-banner" style="--c:${color}">${tier ? `${TIERS[tier].label.toUpperCase()}! +${fmt(gain)} KM` : 'MISS!'}</div>`);
    wrap.appendChild(banner);
    setTimeout(() => banner.remove(), 1500);
    $('.next', panel).addEventListener('click', next);
    $('.next', panel).focus({ preventScroll: true });
    const af = h('<p class="ans-fact"></p>');
    panel.querySelectorAll('.chip[data-c]').forEach(b => b.addEventListener('click', () => {
      const c = b.dataset.c, on = b.classList.contains('on');
      panel.querySelectorAll('.chip.on').forEach(x => x.classList.remove('on'));
      if (on) { af.remove(); return; }
      b.classList.add('on');
      af.innerHTML = `<b>${esc(map.name(c))}.</b> ${emph(why(c))}`;
      b.closest('.ans-group').appendChild(af);
      sfx.select();
    }));
  }

  function next() {
    if (!S.locked) return;
    S.i++;
    if (S.i < ROUNDS) { sfx.select(); ask(); return; }
    finish();
  }

  function finish() {
    const rank = rankFor(S.km);
    const result = { km: S.km, rank, rounds: S.rounds, daily, n };
    store.recordJourney(result);
    map.unpaint('ans');
    S.rounds.forEach(r => map.paint(r.pick, 'ans', r.tier ? TIERS[r.tier].color : '#6b6658'));
    sfx.fanfare();
    showSummary({ ...result, n }, false);
  }

  function shareText(res) {
    const emo = res.rounds.map(r => r.tier ? TIERS[r.tier].emoji : '⬛').join('');
    return `MedAtlas ${res.daily === false ? 'Journey (practice)' : `Journey #${res.n}`} 🧭\n${emo}  ${fmt(res.km)} km\n${res.rank}\n${SITE}`;
  }

  // One fact per round for the recap: why your pick counts, or one you could have pinned
  function roundFact(q, r) {
    if (!q || !q.why) return '';
    const w = q.why;
    if (r.tier && w[r.pick]) return `<p class="er-fact">${emph(w[r.pick])}</p>`;
    const alt = (r.deep && w[r.deep]) ? r.deep : Object.keys(q.key).find(c => w[c]);
    return alt ? `<p class="er-fact"><b>${r.tier ? 'Also' : 'You could have pinned'} ${esc(map.name(alt))}:</b> ${emph(w[alt])}</p>` : '';
  }

  function showSummary(res, already) {
    const qById = Object.fromEntries(JOURNEY.map(q => [q.id, q]));
    const nr = nextRank(res.km);
    if (already) {
      panel.innerHTML = `<div class="hud"><div class="hud-round">DAILY #${n}<b>COMPLETE</b></div><div class="odo"><span class="odo-num"></span><span class="odo-unit">KM</span></div></div>
        <p class="note">You have finished today's Journey. A new one unlocks at midnight.</p>
        <div class="pick-row"><a class="btn btn-teal" href="#/journey/practice">PRACTICE RUN</a></div>`;
      odometer($('.odo-num', panel), res.km, res.km);
      res.rounds.forEach(r => map.has(r.pick) && map.paint(r.pick, 'ans', r.tier ? TIERS[r.tier].color : '#6b6658'));
    } else {
      panel.innerHTML = `<div class="hud"><div class="hud-round">${daily ? `DAILY #${n}` : 'PRACTICE'}<b>COMPLETE</b></div><div class="odo"><span class="odo-num"></span><span class="odo-unit">KM</span></div></div>
        <div class="pick-row"><button class="btn btn-big show-res">RESULTS</button></div>`;
      odometer($('.odo-num', panel), res.km, res.km);
      $('.show-res', panel).addEventListener('click', () => open());
    }
    const open = () => {
      const o = overlay(`
        <div class="end-title">${already ? 'TODAY’S EXPEDITION' : 'EXPEDITION COMPLETE'}</div>
        <div class="end-km"><span>${fmt(res.km)}</span> KM</div>
        <div class="end-rank">${icon('trophy', 22)} ${esc(res.rank)}</div>
        <div class="end-sub">${(res.km / EQUATOR * 100).toFixed(1)}% of the way around the equator${nr ? ` · ${fmt(nr[0] - res.km)} km to ${esc(nr[1])}` : ''}</div>
        <div class="end-h">${icon('lens', 14)} WHAT YOU LEARNED</div>
        <ol class="end-rounds">${res.rounds.map(r => {
          const q = qById[r.id];
          return `<li style="--c:${r.tier ? TIERS[r.tier].color : '#6b6658'}"><i></i><span class="er-q">${q ? icon(q.icon, 14) : ''} ${esc(q ? q.cat : r.id)}</span><span class="er-a">${esc(map.name(r.pick))}</span><b>${r.tier ? '+' + fmt(TIERS[r.tier].km) : 'MISS'}</b>${roundFact(q, r)}</li>`;
        }).join('')}</ol>
        ${daily ? `<div class="end-next">NEXT DAILY IN <b class="cd">--:--:--</b></div>` : ''}
        <div class="end-btns">
          <button class="btn btn-big share">SHARE ${icon('heart', 14)}</button>
          <a class="btn btn-teal" href="#/journey/practice">${daily ? 'PRACTICE' : 'PLAY AGAIN'}</a>
          <a class="btn btn-ghost" href="#/">HOME</a>
          <button class="btn btn-ghost view">VIEW MAP</button>
        </div>`, { cls: 'mid', onClose: () => stopCount && stopCount() });
      section.appendChild(o);
      if ($('.cd', o)) stopCount = countdown($('.cd', o));
      $('.share', o).addEventListener('click', () => share(shareText({ ...res, daily })));
      $('.view', o).addEventListener('click', () => o.close());
      if (location.hash === '#/journey/practice') $('a.btn-teal', o).addEventListener('click', e => { e.preventDefault(); route(); });
    };
    open();
  }

  screen = {
    onKey(e) {
      if (e.key !== 'Enter' || e.target.closest('input')) return;
      if (S.locked) next(); else lock();
    },
    cleanup: () => stopCount && stopCount(),
  };
  maybeHelp();
  ask();
}

// ───────────────────────── MYSTERY CASE ─────────────────────────
function mysteryCase(daily) {
  const n = store.dailyNumber();
  const todays = store.dailyCase(CASES, n);
  const done = daily && store.todaysCase();
  const pool = CASES.filter(c => c !== todays);
  const kase = daily ? todays : pool[Math.floor(Math.random() * pool.length)];
  const S = { kase, guesses: [], sel: null, selPt: null, over: false, won: false };
  const { panel, wrap, section } = gameShell('case');
  wrap.insertAdjacentHTML('beforeend', `<div class="map-legend heat"><span>COLD</span><i class="heatbar"></i><span>HOT</span></div>`);
  let stopCount = null;

  map.on('pick', (id, pt) => {
    if (S.over) return;
    if (S.guesses.some(g => g.id === id)) { map.toast(`Already guessed ${map.name(id)}`); return; }
    S.sel = id; S.selPt = pt;
    map.select(id); map.pin(pt, { kind: 'temp' });
    sfx.pin();
    const nm = $('.pick-name', panel);
    nm.textContent = map.name(id); nm.classList.remove('empty', 'pop'); void nm.offsetWidth; nm.classList.add('pop');
    $('.guess', panel).disabled = false;
  });

  const label = daily ? `CASE FILE #${String(n).padStart(3, '0')}` : 'PRACTICE CASE';

  function render() {
    const shown = S.over ? GUESSES : Math.min(GUESSES, S.guesses.length + 1);
    const lives = Array.from({ length: GUESSES }, (_, k) => `<span class="${k < GUESSES - S.guesses.filter(g => !g.hit).length ? '' : 'lost'}">${icon('heart', 16)}</span>`).join('');
    const rows = Array.from({ length: GUESSES }, (_, k) => {
      const g = S.guesses[k];
      if (!g) return `<li class="empty"><span>${k + 1}</span></li>`;
      if (g.hit) return `<li class="hit"><span>${esc(map.name(g.id))}</span><b>0 km</b><b>🎯</b><b>100%</b></li>`;
      return `<li style="--c:${heat(g.p / 100)}"><span>${esc(map.name(g.id))}</span><b>${fmt(g.km)} km</b><b>${bearingArrow(g.deg)}</b><b>${g.p}%</b></li>`;
    }).join('');
    panel.innerHTML = `
      <div class="hud"><div class="hud-round">${label}<b>${S.over ? (S.won ? 'CASE CLOSED' : 'CASE COLD') : `GUESS ${S.guesses.length + 1}/${GUESSES}`}</b></div><div class="lives">${lives}</div></div>
      <div class="dossier">
        <div class="stamp">${S.over ? (S.won ? 'SOLVED' : 'UNSOLVED') : 'CONFIDENTIAL'}</div>
        <div class="dossier-h">${icon('lens', 16)} ${S.over ? esc(map.name(kase.a)).toUpperCase() : 'WHERE IN THE WORLD?'}</div>
        ${S.over ? `<p class="dossier-sum">${emph(kase.sum)}</p>` : ''}
        <ol class="clues">${kase.c.map((c, k) => k < shown
          ? `<li class="${k === shown - 1 && !S.over ? 'new' : ''}"><span class="cn">${k + 1}</span><p>${esc(c)}</p></li>`
          : `<li class="locked"><span class="cn">${k + 1}</span><p>CLASSIFIED · unlocks after guess ${k}</p></li>`).join('')}</ol>
      </div>
      <ol class="guess-grid">${rows}</ol>
      ${S.over ? '' : `<div class="pick">
        <div class="pick-label">YOUR GUESS</div>
        <div class="pick-name empty">Click a country on the map</div>
        <div class="pick-row"><button class="btn btn-big btn-red guess" disabled>GUESS</button></div>
      </div>`}
      ${S.over ? `<div class="pick-row"><button class="btn btn-big show-res">OPEN CASE FILE</button></div>
        <a class="source" href="${kase.s}" target="_blank" rel="noopener">READ MORE ABOUT THESE CLUES ↗</a>` : ''}`;
    if (!S.over) {
      $('.pick', panel).insertBefore(searchBox((id, pt) => map.emit('pick', id, pt)), $('.pick-row', panel));
      $('.guess', panel).addEventListener('click', guess);
    } else {
      $('.show-res', panel).addEventListener('click', () => results());
    }
  }

  function guess() {
    if (!S.sel || S.over) return;
    const id = S.sel, pt = S.selPt;
    S.sel = null;
    map.clearTempPin(); map.select(null);
    if (id === kase.a) {
      S.guesses.push({ id, hit: true, km: 0, p: 100, deg: 0 });
      S.over = true; S.won = true;
      map.paint(id, 'answer');
      map.pin(map.projected(id), { kind: 'trail', color: '#57bb62', label: map.name(id) });
      sfx.win();
      end();
      return;
    }
    const km = map.distanceKm(id, kase.a), deg = map.bearing(id, kase.a), p = proximity(km);
    S.guesses.push({ id, km, deg, p });
    map.paint(id, 'guessed', heat(p / 100));
    map.pin(pt, { kind: 'trail', color: heat(p / 100), label: `${fmt(km)} km` });
    sfx.warm(p);
    if (S.guesses.length >= GUESSES) { S.over = true; S.won = false; setTimeout(sfx.lose, 350); end(); return; }
    setTimeout(sfx.clue, 300);
    render();
    // newest clue sits just above the guess list: scroll so both are in view
    if (matchMedia('(min-width: 901px)').matches) panel.scrollTo({ top: panel.scrollHeight, behavior: 'smooth' });
    else { const nc = $('.clues li.new', panel); if (nc) nc.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }

  function end() {
    map.setInteractive(false);
    if (!S.won) {
      map.paint(kase.a, 'answer', '#ffcb55');
      map.pin(map.projected(kase.a), { kind: 'trail', color: '#ffcb55', label: map.name(kase.a) });
    }
    map.zoomTo([kase.a], { maxK: 4 });
    store.recordCase({ won: S.won, guesses: S.guesses.map(g => g.id), answer: kase.a, daily });
    render();
    setTimeout(results, 900);
  }

  function shareText() {
    const lines = S.guesses.map(g => {
      if (g.hit) return '🟩🟩🟩🟩🟩🎉';
      const full = Math.floor(g.p / 20), half = g.p - full * 20 >= 10 ? 1 : 0;
      return '🟩'.repeat(full) + '🟨'.repeat(half) + '⬜'.repeat(5 - full - half) + ARROWS[Math.round(g.deg / 45) % 8];
    });
    return `MedAtlas ${daily ? `Mystery Case #${n}` : 'Mystery Case (practice)'} 🔎 ${S.won ? S.guesses.length : 'X'}/${GUESSES}\n${lines.join('\n')}\n${SITE}`;
  }

  function results() {
    const st = store.load().case;
    const max = Math.max(1, ...st.dist);
    const seen = S.won ? S.guesses.length : GUESSES;
    const quip = S.won ? ['Diagnosed on first look!', 'Sharp clinical eye.', 'Solid workup.', 'Got there with the full history.', 'Close call, but correct.', 'Saved by the last clue!'][S.guesses.length - 1] : 'Even the best differential misses sometimes.';
    const o = overlay(`
      <div class="debrief">
        <div class="df-main">
          <div class="df-kicker">${icon('lens', 14)} ${label} · ${S.won ? 'SOLVED' : 'UNSOLVED'}</div>
          <h2 class="df-title">${esc(map.name(kase.a))}</h2>
          <p class="df-sum">${emph(kase.sum)}</p>
          <div class="df-h">THE EVIDENCE${seen < GUESSES ? `<small>${GUESSES - seen} bonus clue${GUESSES - seen > 1 ? 's' : ''} you didn’t need</small>` : ''}</div>
          <ol class="clues df-clues">${kase.c.map((c, k) => `<li class="${k >= seen ? 'bonus' : ''}"><span class="cn">${k + 1}</span><p>${esc(c)}${k >= seen ? ' <i class="tag">BONUS</i>' : ''}</p></li>`).join('')}</ol>
          <a class="source" href="${kase.s}" target="_blank" rel="noopener">READ MORE ABOUT THIS CASE ↗</a>
        </div>
        <div class="df-side">
          <div class="end-title ${S.won ? '' : 'cold'}">${S.won ? 'CASE CLOSED!' : 'CASE GONE COLD'}</div>
          <div class="end-km"><span>${S.won ? S.guesses.length : 'X'}</span>/${GUESSES}</div>
          <p class="end-sub">${quip}</p>
          <div class="dist">${st.dist.map((v, k) => `<div class="dist-row ${S.won && k === S.guesses.length - 1 ? 'me' : ''}"><span>${k < 6 ? k + 1 : 'X'}</span><i style="width:${Math.max(6, v / max * 100)}%">${v}</i></div>`).join('')}</div>
          ${daily ? `<div class="end-next">NEXT CASE IN <b class="cd">--:--:--</b></div>` : ''}
          <div class="end-btns">
            <button class="btn btn-big share">SHARE ${icon('heart', 14)}</button>
            <a class="btn btn-teal again" href="#/case/practice">${daily ? 'PRACTICE' : 'NEW CASE'}</a>
            <a class="btn btn-ghost" href="#/">HOME</a>
            <button class="btn btn-ghost view">VIEW MAP</button>
          </div>
        </div>
      </div>`, { cls: 'wide', onClose: () => stopCount && stopCount() });
    section.appendChild(o);
    if ($('.cd', o)) stopCount = countdown($('.cd', o));
    $('.share', o).addEventListener('click', () => share(shareText()));
    $('.view', o).addEventListener('click', () => o.close());
    if (!daily) $('.again', o).addEventListener('click', e => { e.preventDefault(); route(); });
  }

  if (done) {
    // Rebuild the finished board from saved guesses
    for (const id of done.guesses) {
      if (!map.has(id)) continue;
      if (id === kase.a) S.guesses.push({ id, hit: true, km: 0, p: 100, deg: 0 });
      else {
        const km = map.distanceKm(id, kase.a);
        S.guesses.push({ id, km, deg: map.bearing(id, kase.a), p: proximity(km) });
        map.paint(id, 'guessed', heat(proximity(km) / 100));
      }
    }
    S.over = true; S.won = done.won;
    map.paint(kase.a, 'answer', S.won ? null : '#ffcb55');
    map.setInteractive(false);
    map.zoomTo([kase.a], { maxK: 4, dur: 0 });
    render();
    results();
  } else {
    map.setInteractive(true);
    render();
    maybeHelp();
  }

  screen = {
    onKey(e) { if (e.key === 'Enter' && !e.target.closest('input')) guess(); },
    cleanup: () => stopCount && stopCount(),
  };
}

// ───────────────────────── QUESTION BANK ─────────────────────────
function bank() {
  const n = store.dailyNumber();
  // Spoiler guard: today's dailies stay locked until played
  const lockedQ = new Set(store.todaysJourney() ? [] : store.dailyJourney(JOURNEY, ROUNDS, n).map(q => q.id));
  const todaysCase = store.todaysCase() ? null : store.dailyCase(CASES, n);
  const lock = (title, msg) => `<details class="bq locked"><summary><span class="bq-p">${title}</span><span class="bq-n">🔒 TODAY’S DAILY</span></summary><p class="fine">${msg}</p></details>`;
  const qHtml = q => {
    if (lockedQ.has(q.id)) return lock(emph(q.prompt), 'This one is in today’s Journey. Play it first and the answers unlock here.');
    const tiers = TIER_ORDER.map(t => {
      const codes = Object.keys(q.key).filter(c => q.key[c] === t).sort(byName);
      return `<div class="bq-tier" style="--c:${TIERS[t].color}"><div class="ans-tier"><i></i>${TIERS[t].label} <b>+${fmt(TIERS[t].km)} km</b></div>
        <ul>${codes.map(c => `<li><b>${esc(map.name(c))}</b>${q.why && q.why[c] ? ` ${emph(q.why[c])}` : ''}</li>`).join('')}</ul></div>`;
    }).join('');
    return `<details class="bq"><summary><span class="bq-p">${emph(q.prompt)}</span><span class="bq-n">${Object.keys(q.key).length} ANSWERS</span></summary>
      <div class="bq-body"><p class="note">${esc(q.note)}</p>${tiers}<a class="source" href="${q.source[1]}" target="_blank" rel="noopener">SOURCE: ${esc(q.source[0])} ↗</a></div></details>`;
  };
  const caseHtml = c => c === todaysCase ? lock('Today’s mystery case', 'Solve today’s case first and its file unlocks here.')
    : `<details class="bq"><summary><span class="bq-p"><b>${esc(map.name(c.a))}</b></span><span class="bq-n">CASE FILE</span></summary>
      <div class="bq-body"><p class="note">${emph(c.sum)}</p><ol class="clues">${c.c.map((t, k) => `<li><span class="cn">${k + 1}</span><p>${esc(t)}</p></li>`).join('')}</ol>
      <a class="source" href="${c.s}" target="_blank" rel="noopener">READ MORE ↗</a></div></details>`;
  const cases = [...CASES].sort((a, b) => (a === todaysCase) - (b === todaysCase) || byName(a.a, b.a));
  if (todaysCase) cases.unshift(cases.pop());
  const sample = q => JOURNEY.find(x => x.cat === q);
  app.innerHTML = `
  <section class="bank">
    <header class="bank-head px">
      <h1>${icon('lens', 26)} QUESTION BANK</h1>
      <p>Every question in MedAtlas, with every accepted answer and the fact behind it. Study before you play, check an answer after, or use it to suggest new questions.</p>
      <p class="fine">${JOURNEY.length} Journey questions across ${CATEGORIES.length} categories · ${CASES.length} Mystery Cases · today’s dailies stay locked until you play them.</p>
      <input class="bank-search" type="search" placeholder="Search a country, disease or person…" aria-label="Search the question bank">
      <nav class="bank-cats" aria-label="Categories">
        <button class="chip on" data-f="">All</button>
        ${CATEGORIES.map(c => `<button class="chip" data-f="${esc(c)}">${icon(sample(c).icon, 14)} ${esc(c)} <b>${JOURNEY.filter(q => q.cat === c).length}</b></button>`).join('')}
        <button class="chip" data-f="cases">${icon('lens', 14)} Mystery Cases <b>${CASES.length}</b></button>
      </nav>
    </header>
    ${CATEGORIES.map(c => `<div class="bank-sec" data-f="${esc(c)}">
      <h2>${icon(sample(c).icon, 20)} ${esc(c)}</h2><p class="bank-blurb">${esc(CAT_BLURB[c] || '')}</p>
      ${JOURNEY.filter(q => q.cat === c).map(qHtml).join('')}</div>`).join('')}
    <div class="bank-sec" data-f="cases">
      <h2>${icon('lens', 20)} Mystery Cases</h2><p class="bank-blurb">Every case file: the story, then the six clues from obscure to obvious.</p>
      <div class="bank-cases">${cases.map(caseHtml).join('')}</div></div>
    <p class="bank-empty fine" hidden>Nothing matches that search.</p>
    <footer class="site-foot">${icon('cross', 12)} Spotted an error or have a question idea? Open an issue on the project’s GitHub page.</footer>
  </section>`;
  let f = '';
  const input = $('.bank-search');
  const apply = () => {
    const term = input.value.trim().toLowerCase();
    let any = false;
    app.querySelectorAll('.bank-sec').forEach(sec => {
      let vis = 0;
      sec.querySelectorAll('details').forEach(d => {
        const hit = !term || d.textContent.toLowerCase().includes(term);
        d.hidden = !hit; if (hit) vis++;
        if (term.length >= 3 && hit && !d.classList.contains('locked')) d.open = true;
      });
      sec.hidden = (f && sec.dataset.f !== f) || !vis;
      if (!sec.hidden) any = true;
    });
    $('.bank-empty').hidden = any;
  };
  input.addEventListener('input', apply);
  app.querySelectorAll('.bank-cats .chip').forEach(b => b.addEventListener('click', () => {
    app.querySelectorAll('.bank-cats .chip').forEach(x => x.classList.toggle('on', x === b));
    f = b.dataset.f; apply(); sfx.select();
  }));
}

// ───────────────────────── modals ─────────────────────────
function closeModal() { const m = $('#modal'); if (m.open) m.close(); }
function openModal(kind) {
  const m = $('#modal'), body = $('.modal-body', m);
  sfx.select();
  if (kind === 'help') body.innerHTML = `
    <h2>HOW TO PLAY</h2>
    <h3>${icon('ship', 20)} JOURNEY</h3>
    <ul>
      <li>Five questions. Each has <b>at least 12</b> correct countries, with at least one in every rarity tier.</li>
      <li>Click a country on the map (or type its name), then <b>LOCK IN</b>. One pin per question.</li>
      <li>After each pin you’ll see why your answer counts, plus a fact about one of the rarest answers.</li>
      <li>Every correct answer scores, but rarer answers carry you farther:</li>
    </ul>
    <ul class="tier-key big">${TIER_ORDER.map(t => `<li style="--c:${TIERS[t].color}"><i></i>${TIERS[t].label}<b>+${fmt(TIERS[t].km)} km</b></li>`).join('')}<li style="--c:#6b6658"><i></i>Miss<b>+0 km</b></li></ul>
    <p class="fine">Ranks: ${RANKS.map(r => `${esc(r[1])} (${fmt(r[0])}+)`).join(' · ')}</p>
    <h3>${icon('lens', 20)} MYSTERY CASE</h3>
    <ul>
      <li>Find the mystery country in <b>six guesses</b>.</li>
      <li>You start with one clue. Each miss unlocks another, from obscure to obvious.</li>
      <li>Each wrong guess shows the distance, the direction (arrow) and a proximity score. The map glows from <span style="color:#3d6fb6">cold</span> to <span style="color:#d8412f">hot</span>.</li>
    </ul>
    <h3>${icon('globe', 20)} THE MAP</h3>
    <ul>
      <li>Scroll or pinch to zoom, drag to pan. Tiny nations have a small circle you can click.</li>
      <li>Hover a country to see its name. Press <b>Enter</b> to lock in.</li>
      <li>The daily puzzles are the same for everyone and reset at midnight. Practice as much as you like.</li>
    </ul>
    <p class="fine">Want to study? Every question, answer and fact is in the <a href="#/bank">Question Bank</a>.</p>`;
  else if (kind === 'stats') {
    const st = store.load(), j = st.journey, c = st.case;
    const max = Math.max(1, ...c.dist);
    body.innerHTML = `
      <h2>STATS</h2>
      <h3>${icon('ship', 20)} JOURNEY</h3>
      <div class="stat-grid">
        <div><b>${j.played}</b>RUNS</div><div><b>${fmt(j.best)}</b>BEST KM</div>
        <div><b>${j.played ? fmt(j.total / j.played) : 0}</b>AVG KM</div><div><b>${store.currentStreak('journey')}</b>STREAK</div><div><b>${j.maxStreak}</b>MAX STREAK</div>
      </div>
      <div class="ranks">${RANKS.map(r => `<span class="${j.ranks[r[1]] ? 'got' : ''}">${icon('trophy', 14)} ${esc(r[1])}${j.ranks[r[1]] ? ` ×${j.ranks[r[1]]}` : ''}</span>`).join('')}</div>
      <h3>${icon('lens', 20)} MYSTERY CASE</h3>
      <div class="stat-grid">
        <div><b>${c.played}</b>CASES</div><div><b>${c.played ? Math.round(c.wins / c.played * 100) : 0}%</b>SOLVED</div>
        <div><b>${store.currentStreak('case')}</b>STREAK</div><div><b>${c.maxStreak}</b>MAX STREAK</div>
      </div>
      <div class="dist">${c.dist.map((v, k) => `<div class="dist-row"><span>${k < 6 ? k + 1 : 'X'}</span><i style="width:${Math.max(6, v / max * 100)}%">${v}</i></div>`).join('')}</div>
      <p class="fine">Stats live in this browser only.</p>`;
  } else body.innerHTML = `
    <h2>ABOUT</h2>
    <p>MedAtlas is a medical-geography trivia game: outbreaks, eliminations, Nobel laureates, drug discovery, eponyms, vaccines and the places where medicine happened. Browse every category in the <a href="#/bank">Question Bank</a>.</p>
    <h3>${icon('cross', 18)} EDITORIAL RULES</h3>
    <ul>
      <li>Every Journey question has a closed, checkable answer set (an official list or register) with a source link.</li>
      <li>Rarity tiers are editorial estimates for now. Once enough people play, they will come from real answer frequencies.</li>
      <li>Borders are present-day. Overseas territories don’t count for their parent country.</li>
    </ul>
    <p>Spotted an error? Open an issue on the project’s GitHub page.</p>
    <h3>${icon('globe', 18)} CREDITS</h3>
    <p class="fine">Map: Natural Earth via world-atlas (public domain). Rendering: d3 and topojson (ISC/BSD). Fonts: Press Start 2P, Space Mono, VT323 (SIL OFL). Inspired by Worldle and Farflung.</p>`;
  m.showModal();
}

// ───────────────────────── boot ─────────────────────────
function chrome() {
  const sb = $('#sound-btn');
  const paint = () => { sb.classList.toggle('off', !sound.on); sb.setAttribute('aria-pressed', String(sound.on)); sb.title = sound.on ? 'Sound on' : 'Sound off'; };
  paint();
  sb.addEventListener('click', () => { sound.toggle(); paint(); });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-modal]');
    if (b) { e.preventDefault(); openModal(b.dataset.modal); }
  });
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal' || e.target.closest('.modal-close')) closeModal(); });
  document.addEventListener('keydown', e => { if (screen && screen.onKey && !$('#modal').open && !document.querySelector('.overlay')) screen.onKey(e); });
  $('.brand').insertAdjacentHTML('afterbegin', icon('cross', 26));
}

async function boot() {
  chrome();
  // Ranks were renamed when the game left its tropics-only edition
  const st = store.load(), rr = st.journey.ranks || {};
  for (const [o, nw] of [['Tropical Medicine Fellow', 'Global Health Fellow'], ['Legend of the Tropics', 'Legend of the Atlas']])
    if (rr[o]) { rr[nw] = (rr[nw] || 0) + rr[o]; delete rr[o]; store.save(); }
  const bar = $('#boot .boot-bar i');
  try {
    const res = await fetch('data/world-50m.json');
    const topo = await res.json();
    bar.style.width = '80%';
    map = new WorldMap(topo);
    const bad = [...JOURNEY.flatMap(q => Object.keys(q.key)), ...CASES.map(c => c.a)].filter(c => !map.has(c));
    if (bad.length) console.warn('Codes missing from map:', bad);
    bar.style.width = '100%';
    setTimeout(() => $('#boot').classList.add('done'), 250);
    setTimeout(() => $('#boot').remove(), 800);
  } catch (err) {
    console.error(err);
    $('#boot .boot-msg').textContent = 'MAP FAILED TO LOAD. CHECK YOUR CONNECTION AND REFRESH.';
    return;
  }
  window.addEventListener('hashchange', route);
  route();
}
boot();
