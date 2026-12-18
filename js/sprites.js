// Pixel-art sprites (as SVG strings) and the animated home-screen scene.

export const PAL = {
  k: '#102f2d', // ink
  w: '#fff6dd', // paper white
  y: '#ffcb55', // sun
  o: '#ef7a32', // orange
  r: '#d8412f', // tomato
  d: '#8f2318', // dark red
  g: '#57bb62', // leaf
  G: '#2c7a4b', // dark leaf
  b: '#4aa3df', // sky blue
  B: '#2a5c9a', // deep blue
  t: '#2a9d8f', // teal
  p: '#f08aa0', // pink
  P: '#a46be0', // purple
  s: '#9aa7a0', // stone
  S: '#5f6e68', // dark stone
  n: '#b07a45', // wood
  N: '#6e4526', // dark wood
  c: '#f3dca0', // sand
};

const ICONS = {
  mosquito: [
    '..ww....ww..',
    '.wbbw..wbbw.',
    '.wbbbwwbbbw.',
    '..wwbkkbww..',
    '....kkkk....',
    '...kkrrkk...',
    '..k.krrk.k..',
    '.k..krrk..k.',
    'k...krrk...k',
    '.....kk.....',
    '.....kk.....',
    '......k.....',
  ],
  pill: [
    '.......kkk..',
    '......krrrk.',
    '.....krrrrrk',
    '....krrrrrrk',
    '...kwkrrrrk.',
    '..kwwwkrrk..',
    '.kwwwwwkk...',
    'kwwwwwwk....',
    'kwwwwwk.....',
    '.kwwwk......',
    '..kkk.......',
    '............',
  ],
  medal: [
    '.rrr....bbb.',
    '..rrr..bbb..',
    '...rrrbbb...',
    '....rrbb....',
    '....kkkk....',
    '..kkyyyykk..',
    '.kyyywwyyyk.',
    '.kyywyyyyyk.',
    '.kyyyyyyoyk.',
    '.kyyyyyooyk.',
    '..kkyyyykk..',
    '....kkkk....',
  ],
  globe: [
    '....kkkk....',
    '..kkbbggkk..',
    '.kbbbgggbbk.',
    '.kbggggbbbk.',
    'kbbbggbbbgbk',
    'kbbbbbbbgggk',
    'kbbgbbbbggbk',
    'kbggggbbbbbk',
    '.kbgggbbbbk.',
    '.kbbggbbbbk.',
    '..kkbbbbkk..',
    '....kkkk....',
  ],
  biohazard: [
    '.....kk.....',
    '....kyyk....',
    '....kyyk....',
    '...kyyyyk...',
    '...kykkyk...',
    '..kyykkyyk..',
    '..kyykkyyk..',
    '.kyyykkyyyk.',
    '.kyyyyyyyyk.',
    'kyyyykkyyyyk',
    'kyyyyyyyyyyk',
    'kkkkkkkkkkkk',
  ],
  bug: [
    '..k......k..',
    '...k....k...',
    '....kkkk....',
    '...kokkok...',
    '..kkkkkkkk..',
    'k.kokkkkok.k',
    '.kkkoookkkk.',
    '..kokkkkok..',
    'kk.kkookk.kk',
    '...kokkok...',
    '....kkkk....',
    '............',
  ],
  eye: [
    '............',
    '............',
    '...kkkkkk...',
    '..kwwwwwwk..',
    '.kwwbbbbwwk.',
    'kwwbbkkwbwwk',
    'kwwbbkkbbwwk',
    '.kwwbbbbwwk.',
    '..kwwwwwwk..',
    '...kkkkkk...',
    '............',
    '............',
  ],
  lungs: [
    '.....kk.....',
    '.....kk.....',
    '..ppkkkkpp..',
    '.ppppkkpppp.',
    'pppppkkppppp',
    'pppdpppdpppp',
    'ppppppppppdp',
    'pdpppppppppp',
    'ppppp..ppppp',
    '.pppp..pppp.',
    '..pp....pp..',
    '............',
  ],
  rat: [
    '............',
    '............',
    '..kk........',
    '.kssk.......',
    '.ksssskkkk..',
    'kwssssssssk.',
    'ksssssssssk.',
    '.kksssssskk.',
    '...k.k..k.kk',
    '...........k',
    '..........k.',
    '............',
  ],
  syringe: [
    '..........k.',
    '.........k..',
    '.......kk...',
    '......kbbk..',
    '.....kbbbk..',
    '....kwbbk...',
    '...kwwbk....',
    '..kwwwk.....',
    '.kkkkk......',
    'kk.kk.......',
    'k...........',
    '............',
  ],
  virus: [
    '.....r......',
    '..r..r..r...',
    '...rrrrr....',
    '..rrwrrrr...',
    'rrrrrrrwrrr.',
    '..rrrrrrr...',
    '..rwrrrrr...',
    '...rrrrr....',
    '..r..r..r...',
    '.....r......',
    '............',
    '............',
  ],
  cross: [
    '...kkkkkk...',
    '...kwwwwk...',
    '...kwrrwk...',
    'kkkkwrrwkkkk',
    'kwwwwrrwwwwk',
    'kwrrrrrrrrwk',
    'kwrrrrrrrrwk',
    'kwwwwrrwwwwk',
    'kkkkwrrwkkkk',
    '...kwrrwk...',
    '...kwwwwk...',
    '...kkkkkk...',
  ],
  ship: [
    '.....kk.....',
    '.....krk....',
    '.....krrk...',
    '.....kk.....',
    '...kkkkkk...',
    '...kwwrwk...',
    'kkkkkkkkkkkk',
    'kwwwwwwrwwwk',
    '.kwwwwrrrwk.',
    '..kkkkkkkk..',
    'bb.bbb..bbb.',
    '.bbb..bbb...',
  ],
  lens: [
    '...kkkk.....',
    '..kbbbbk....',
    '.kbwbbbbk...',
    'kbwbbbbbbk..',
    'kbbbbbbbbk..',
    'kbbbbbbbbk..',
    '.kbbbbbbk...',
    '..kbbbbkk...',
    '...kkkknnk..',
    '.......knnk.',
    '........knnk',
    '.........kk.',
  ],
  trophy: [
    '.kkkkkkkkkk.',
    'kkyyyyyyyykk',
    'k.kywyyyyk.k',
    'k.kywyyyyk.k',
    '.kkyyyyyykk.',
    '...kyyyyk...',
    '....kyyk....',
    '.....kk.....',
    '....kyyk....',
    '...kkkkkk...',
    '...koooook..',
    '...kkkkkkk..',
  ],
  heart: [
    '............',
    '.kkk...kkk..',
    'krrrk.krrrk.',
    'krwrrkrrrrk.',
    'krrrrrrrrrk.',
    'krrrrrrrrrk.',
    '.krrrrrrrk..',
    '..krrrrrk...',
    '...krrrk....',
    '....krk.....',
    '.....k......',
    '............',
  ],
};

// Run-length per row so each sprite is a handful of <rect>s.
export function spriteSVG(rows, { size = 24, cls = '', title = '' } = {}) {
  const h = rows.length, w = Math.max(...rows.map(r => r.length));
  let rects = '';
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let run = 1;
      while (row[x + run] === ch) run++;
      if (ch !== '.' && PAL[ch]) rects += `<rect x="${x}" y="${y}" width="${run}" height="1" fill="${PAL[ch]}"/>`;
      x += run;
    }
  });
  const label = title ? `role="img" aria-label="${title}"` : 'aria-hidden="true"';
  return `<svg class="sprite ${cls}" viewBox="0 0 ${w} ${h}" width="${size}" height="${Math.round(size * h / w)}" shape-rendering="crispEdges" ${label}>${rects}</svg>`;
}
export const icon = (name, size = 24, cls = '') => spriteSVG(ICONS[name] || ICONS.cross, { size, cls });

// ───────────────────────── Home-screen pixel scene ─────────────────────────
// 320×160 logical pixels drawn on a canvas and scaled up with crisp edges.

const SKY = ['#1b1640', '#2b1a52', '#46205e', '#6b2862', '#963462', '#c2445a', '#e2604c', '#f28a45', '#f8b24c'];
const SEA = ['#1f7d80', '#1a6b70', '#155a60', '#114a50', '#0e3c42'];
const W = 320, H = 160, HORIZON = 100;

function px(ctx, c, x, y, w = 1, h = 1) { ctx.fillStyle = c; ctx.fillRect(x | 0, y | 0, w, h); }
function drawRows(ctx, rows, x0, y0, flip = false) {
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const ch = flip ? row[row.length - 1 - x] : row[x];
      if (ch !== '.' && PAL[ch]) px(ctx, PAL[ch], x0 + x, y0 + y);
    }
  });
}

const STARS = Array.from({ length: 34 }, (_, i) => ({ x: (i * 97 + 13) % W, y: (i * 37 + 5) % 46, p: i % 7 }));

const HUT = [
  '.......kkkkkkkk.......',
  '.....kknnnnnnnnkk.....',
  '...kknnNnnnNnnnNnkk...',
  '.kknnnnnnnnnnnnnnnnkk.',
  'kNNNNNNNNNNNNNNNNNNNNk',
  '..kwwwwwwwwwwwwwwwwk..',
  '..kwwwwwwwrrwwwwwwwk..',
  '..kwkkkwwrrrrwwkkkwk..',
  '..kwkbkwwwrrwwwkbkwk..',
  '..kwkkkwwwwwwwwkkkwk..',
  '..kwwwwwwkkkkwwwwwwk..',
  '..kwwwwwwkNNkwwwwwwk..',
  '..kwwwwwwkNNkwwwwwwk..',
  'kkkkkkkkkkkkkkkkkkkkkk',
];
const SHIP = [
  '..............kk..............',
  '..............kk..............',
  '.........kkkkkkkkkk...........',
  '.........kwwwwwwwwk...........',
  '.........kwbwbwbwwk..kkk......',
  '......kkkkkkkkkkkkkkkrrrk.....',
  '......kwwwwwwwwwwwwwkrrrk.....',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  '.kwwwwwwwwwwwwwwwwkwwwwwwwwwk.',
  '.kwwwwwwwwwwwwwwwkrkwwwwwwwwk.',
  '..kwwwwwwwwwwwwwkrrrkwwwwwwk..',
  '..krrrrrrrrrrrrrrkrkrrrrrrrk..',
  '...kkkkkkkkkkkkkkkkkkkkkkkk...',
];

function palm(ctx, x, base, height, sway) {
  for (let i = 0; i < height; i++) {
    const bend = Math.round(Math.sin(i / height * 1.4) * 3 + (i / height) * sway);
    px(ctx, i % 3 === 0 ? PAL.N : PAL.n, x + bend, base - i, 2, 1);
  }
  const tx = x + Math.round(Math.sin(1.4) * 3 + sway), ty = base - height;
  const fronds = [[-1, 0], [1, 0], [-0.7, -0.5], [0.7, -0.5], [-0.9, 0.4], [0.9, 0.4]];
  for (const [dx, dy] of fronds) {
    for (let j = 0; j < 9; j++) {
      const fx = tx + dx * j, fy = ty + dy * j + (j * j) / 14;
      px(ctx, j > 5 ? PAL.G : PAL.g, fx, fy, 2, 1);
    }
  }
  px(ctx, PAL.N, tx, ty + 1, 2, 2);
}

function frame(ctx, t) {
  // sky bands with a dithered edge between each band
  const bandH = HORIZON / SKY.length;
  SKY.forEach((c, i) => px(ctx, c, 0, Math.floor(i * bandH), W, Math.ceil(bandH) + 1));
  for (let i = 1; i < SKY.length; i++) {
    const y = Math.floor(i * bandH);
    ctx.fillStyle = SKY[i];
    for (let x = (i % 2); x < W; x += 2) ctx.fillRect(x, y - 1, 1, 1);
    ctx.fillStyle = SKY[i - 1];
    for (let x = ((i + 1) % 2); x < W; x += 2) ctx.fillRect(x, y, 1, 1);
  }
  // stars
  for (const s of STARS) if (((t / 6 | 0) + s.p) % 9) px(ctx, (t / 4 + s.p) % 6 < 1 ? '#ffffff' : '#c9b8ff', s.x, s.y);

  // striped retro sun
  const cx = 214, cy = 74, r = 30;
  for (let y = -r; y <= 0; y++) {
    const yy = cy + y;
    if (yy >= HORIZON) continue;
    const gapEvery = y > -14 ? 4 : 99;
    if (y > -14 && ((y + (t / 3 | 0)) % gapEvery + gapEvery) % gapEvery === 0) continue;
    const half = Math.floor(Math.sqrt(r * r - y * y));
    px(ctx, y < -18 ? '#ffe27a' : y < -8 ? '#ffcb55' : '#ff9e45', cx - half, yy, half * 2, 1);
  }
  for (let y = 1; y < HORIZON - cy; y++) {
    const yy = cy + y;
    if (((y + (t / 3 | 0)) % 4 + 4) % 4 === 0) continue;
    const half = Math.floor(Math.sqrt(Math.max(0, r * r - y * y)));
    if (half) px(ctx, '#ff8a3d', cx - half, yy, half * 2, 1);
  }

  // distant islands
  ctx.fillStyle = '#7a3a6a';
  for (let x = 0; x < W; x++) {
    const h1 = Math.max(0, 7 - Math.abs(x - 60) / 8) + Math.max(0, 4 - Math.abs(x - 112) / 6);
    const h2 = Math.max(0, 9 - Math.abs(x - 286) / 7);
    const h = Math.round(h1 + h2);
    if (h) ctx.fillRect(x, HORIZON - h, 1, h);
  }

  // birds
  for (let i = 0; i < 3; i++) {
    const bx = ((t * 0.6 + i * 41) % (W + 40)) - 20, by = 28 + i * 7 + Math.sin(t / 5 + i) * 2;
    const flap = ((t / 3 | 0) + i) % 2;
    px(ctx, '#2b1a3a', bx, by, 1, 1); px(ctx, '#2b1a3a', bx + 4, by, 1, 1);
    px(ctx, '#2b1a3a', bx + 1, by + (flap ? -1 : 1)); px(ctx, '#2b1a3a', bx + 3, by + (flap ? -1 : 1));
    px(ctx, '#2b1a3a', bx + 2, by + 1);
  }

  // sea
  const seaBand = (H - HORIZON) / SEA.length;
  SEA.forEach((c, i) => px(ctx, c, 0, HORIZON + Math.floor(i * seaBand), W, Math.ceil(seaBand) + 1));
  // sun reflection and wave glints
  for (let i = 0; i < 18; i++) {
    const y = HORIZON + 2 + i * 3;
    const w = Math.max(2, 26 - i * 1.2) + Math.sin(t / 4 + i) * 3;
    const off = Math.sin(t / 3 + i * 1.7) * 3;
    px(ctx, i < 6 ? '#ffd27a' : '#f29a55', cx - w / 2 + off, y, w, 1);
  }
  for (let i = 0; i < 26; i++) {
    const y = HORIZON + 4 + ((i * 13) % 56);
    const x = ((i * 71 + t * (0.4 + (i % 3) * 0.2)) % (W + 20)) - 10;
    px(ctx, '#5cc4bf', x, y, 3 + (i % 3), 1);
  }

  // hospital ship, bobbing
  const bob = Math.round(Math.sin(t / 6) * 1.5);
  const sx = 120 + Math.round(Math.sin(t / 60) * 6);
  drawRows(ctx, SHIP, sx, HORIZON + 6 + bob);
  px(ctx, '#0e3c42', sx + 1, HORIZON + 19 + bob, 28, 1);
  if ((t / 2 | 0) % 3 === 0) px(ctx, '#ffffff', sx + 22, HORIZON + 2 + bob - ((t / 2 | 0) % 6), 2, 2); // steam

  // island with palms and clinic
  ctx.fillStyle = PAL.c;
  for (let x = 0; x < 112; x++) {
    const h = Math.round(18 + Math.sin(x / 14) * 3 - Math.max(0, (x - 70) / 3.2));
    if (h > 0) ctx.fillRect(x, H - h, 1, h);
  }
  ctx.fillStyle = '#d9b978';
  for (let x = 0; x < 106; x += 3) ctx.fillRect(x, H - 8 + ((x / 3) % 2), 1, 1);
  for (let x = 0; x < 112; x++) { // foam
    const h = Math.round(18 + Math.sin(x / 14) * 3 - Math.max(0, (x - 70) / 3.2));
    if (h > 0 && h < 6 && ((x + (t / 2 | 0)) % 4 < 2)) px(ctx, '#e9fbf7', x + 1, H - h, 2, 1);
  }
  const sway = Math.sin(t / 8) * 1.5;
  palm(ctx, 14, H - 18, 34, 2 + sway);
  palm(ctx, 84, H - 12, 26, -2 - sway);
  drawRows(ctx, HUT, 36, H - 33);
  // waving red-cross flag
  px(ctx, PAL.k, 62, H - 52, 1, 20);
  for (let x = 0; x < 12; x++) {
    const wv = Math.round(Math.sin(t / 2 + x / 2) * 1);
    px(ctx, PAL.w, 63 + x, H - 52 + wv, 1, 8);
    if (x >= 4 && x <= 7) px(ctx, PAL.r, 63 + x, H - 50 + wv, 1, 4);
    if (x === 5 || x === 6) px(ctx, PAL.r, 63 + x, H - 51 + wv, 1, 6);
  }

  // mosquito on a loop
  const mx = 262 + Math.sin(t / 9) * 30, my = 122 + Math.sin(t / 5) * 10;
  const wing = (t | 0) % 2;
  px(ctx, '#d8f2ff', mx - 2, my - 2 - wing, 2, 2); px(ctx, '#d8f2ff', mx + 2, my - 2 - wing, 2, 2);
  px(ctx, PAL.k, mx - 1, my, 4, 2); px(ctx, PAL.r, mx, my, 2, 1);
  px(ctx, PAL.k, mx + 3, my - 1); px(ctx, PAL.k, mx + 4, my - 1); // head + proboscis
  px(ctx, PAL.k, mx - 1, my + 2); px(ctx, PAL.k, mx + 2, my + 2); px(ctx, PAL.k, mx - 2, my + 3); px(ctx, PAL.k, mx + 3, my + 3);
}

export function startHero(canvas) {
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t = 0, raf = 0, last = 0, alive = true;
  const loop = now => {
    if (!alive) return;
    if (now - last > 83) { last = now; t++; frame(ctx, t); }
    raf = requestAnimationFrame(loop);
  };
  frame(ctx, 40);
  if (!still) raf = requestAnimationFrame(loop);
  return () => { alive = false; cancelAnimationFrame(raf); };
}
