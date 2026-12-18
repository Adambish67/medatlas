// Saved progress, daily puzzle numbering and a seeded random generator.

const KEY = 'medatlas.v1';
export const LAUNCH = '2026-12-18'; // puzzle #1

const blank = () => ({
  sound: true,
  seenHelp: false,
  journey: { played: 0, best: 0, total: 0, streak: 0, maxStreak: 0, lastDaily: null, daily: {}, ranks: {} },
  case: { played: 0, wins: 0, streak: 0, maxStreak: 0, lastDaily: null, daily: {}, dist: [0, 0, 0, 0, 0, 0, 0] },
});

let state;
export function load() {
  if (state) return state;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    const b = blank();
    state = raw ? { ...b, ...raw, journey: { ...b.journey, ...raw.journey }, case: { ...b.case, ...raw.case } } : b;
  } catch { state = blank(); }
  return state;
}
export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode */ }
}

// ── dates ──
const pad = n => String(n).padStart(2, '0');
export function todayStr(d = new Date()) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function dayIndex(str) {
  const [y, m, d] = str.split('-').map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
}
export function dailyNumber(str = todayStr()) {
  return Math.max(1, dayIndex(str) - dayIndex(LAUNCH) + 1);
}
function yesterdayOf(str) {
  const [y, m, d] = str.split('-').map(Number);
  return todayStr(new Date(y, m - 1, d - 1));
}

// ── seeded randomness ──
export function hashStr(s) {
  let h = 1779033703 ^ s.length;
  for (let i = 0; i < s.length; i++) {
    h = Math.imul(h ^ s.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
}
export function rng(seed) {
  let a = typeof seed === 'string' ? hashStr(seed) : seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function shuffle(arr, rand = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Daily decks: a fixed shuffled order walked day by day, so consecutive
// days do not repeat until the whole bank has been used.
export function dailyJourney(bank, n, day = dailyNumber()) {
  const deck = shuffle(bank, rng('medatlas-journey-deck'));
  const out = [];
  for (let i = 0; i < n; i++) out.push(deck[((day - 1) * n + i) % deck.length]);
  return out;
}
export function dailyCase(bank, day = dailyNumber()) {
  const deck = shuffle(bank, rng('medatlas-case-deck'));
  return deck[(day - 1) % deck.length];
}

// ── recording results ──
function bumpStreak(s, today, success) {
  if (!success) { s.streak = 0; s.lastDaily = today; return; }
  s.streak = s.lastDaily === yesterdayOf(today) ? s.streak + 1 : (s.lastDaily === today ? s.streak : 1);
  s.maxStreak = Math.max(s.maxStreak, s.streak);
  s.lastDaily = today;
}

export function recordJourney({ km, rank, rounds, daily }) {
  const s = load().journey;
  s.played++; s.total += km; s.best = Math.max(s.best, km);
  s.ranks[rank] = (s.ranks[rank] || 0) + 1;
  if (daily) {
    const today = todayStr();
    s.daily[today] = { n: dailyNumber(today), km, rank, rounds };
    bumpStreak(s, today, true);
  }
  save();
}
export function recordCase({ won, guesses, answer, daily }) {
  const s = load().case;
  s.played++;
  if (won) { s.wins++; s.dist[guesses.length - 1]++; } else s.dist[6]++;
  if (daily) {
    const today = todayStr();
    s.daily[today] = { n: dailyNumber(today), won, guesses, answer };
    bumpStreak(s, today, won);
  }
  save();
}
export function todaysJourney() { return load().journey.daily[todayStr()] || null; }
export function todaysCase() { return load().case.daily[todayStr()] || null; }
export function currentStreak(mode) {
  const s = load()[mode], t = todayStr();
  return (s.lastDaily === t || s.lastDaily === yesterdayOf(t)) ? s.streak : 0;
}
