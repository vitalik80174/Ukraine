// Interior variants for «Квартира»: palettes + one furniture layout built from simple shapes.
// Coordinates are metres in the plan's frame (see plan.js). Each style recolours the same layout and adds its own touches.
import * as THREE from 'three';
import { rbox, radiusFor } from './detail.js';
import { STRIP, STRIP_Y, STRIP_Z } from './daylight.js';
import { tileMat, surface, pillowGeo, coverGeo, leafGeo, triUV } from './surfaces.js';

export const STYLES = [
  { id: 'raw', short: 'Як є', name: 'Як є', sub: 'зараз: стяжка, білі стіни, без дверей' },
  { id: 'base', short: 'Ремонт', name: 'Ремонт', sub: 'перший варіант: підлога, кухня, ванна' },
  {
    id: 'scandi', short: 'Сканді', name: 'Скандинавський', sub: 'світлий дуб, біле, сіре й гірчичне',
    wall: 0xf7f6f2, door: 0xf2f0ea, cabinet: 0xf4f2ec, counter: 0xc9a77c, upper: 0xf4f2ec,
    floors: { 'Кухня-вітальня': 'ash', 'Передпокій': 'ash', 'Кімната': 'ash', 'Спальня': 'ash', 'Ванна': 'tileTerr', 'Туалет': 'tileTerr', 'Балкон': 'stone' },
    accent: { living: 0xe8e3d8, bedroom: 0xb9c4bf, room: 0xf0ebe0 },
    sofa: 0xb8bbbd, cushion: 0xd9a63e, wood: 0xd4b48c, metal: 0x1e1f22, rug: 0xe9e4da, rug2: 0xcfc8bb,
    bed: 0xf1efe9, duvet: 0xdcdfe0, throw: 0xd9a63e, textile: 0xf3f1ec, plants: 3, shade: 0xffffff, lamp: 0xffe2b0
  },
  {
    // the version with JYSK pieces: their sizes and catalogue colours, a name and price over each one (see jysk.js)
    id: 'jysk', short: 'JYSK', name: 'Меблі JYSK', sub: 'розміри й кольори з каталогу, над меблями назва й ціна',
    wall: 0xf6f4ef, door: 0xf2f0ea, cabinet: 0xefede7, counter: 0xc9a77c, upper: 0xefede7,
    floors: { 'Кухня-вітальня': 'oakWarm', 'Передпокій': 'oakWarm', 'Кімната': 'oakWarm', 'Спальня': 'oakWarm', 'Ванна': 'tileTerr', 'Туалет': 'tileTerr', 'Балкон': 'stone' },
    accent: { living: 0xdfe3df, bedroom: 0xa9b7bb, room: 0xe9e4da },
    sofa: 0xc3c5c6, cushion: 0x4f7079, wood: 0xcba36f, metal: 0x1b1c1f, rug: 0xddd8cd, rug2: 0xb9b3a6,
    bed: 0xcba36f, duvet: 0xe6e6e2, throw: 0x4f7079, textile: 0xe9e6de, plants: 3, shade: 0xfaf8f2, lamp: 0xffe2b0
  },
  {
    id: 'japandi', short: 'Japandi', name: 'Japandi', sub: 'теплий мінімалізм: беж, горіх, оливка',
    wall: 0xece4d7, door: 0xb79a78, cabinet: 0x7f8562, counter: 0xe9e2d4, upper: 0xe9e2d4,
    floors: { 'Кухня-вітальня': 'oakWarm', 'Передпокій': 'oakWarm', 'Кімната': 'oakWarm', 'Спальня': 'oakWarm', 'Ванна': 'tileTerrWarm', 'Туалет': 'tileTerrWarm', 'Балкон': 'stone' },
    accent: { living: 0xd9cbb5, bedroom: 0xcbb79a, room: 0xe3d7c4 },
    sofa: 0xd8ccb8, cushion: 0xb5653f, wood: 0x6b4a32, metal: 0x2a2622, rug: 0xcdbfa6, rug2: 0xb9a888,
    bed: 0x6b4a32, duvet: 0xe7dfd0, throw: 0x8a8f6a, textile: 0xe4d9c6, plants: 2, shade: 0xf1e6cf, lamp: 0xffd39a, low: true
  },
  {
    id: 'loft', short: 'Лофт', name: 'Лофт', sub: 'графіт, горіх, коньячна шкіра й чорний метал',
    wall: 0xe9e8e5, door: 0x2b2d30, cabinet: 0x26282b, counter: 0x8d6a4a, upper: 0x26282b,
    floors: { 'Кухня-вітальня': 'walnutDark', 'Передпокій': 'polished', 'Кімната': 'walnutDark', 'Спальня': 'walnutDark', 'Ванна': 'tileTerrDark', 'Туалет': 'tileTerrDark', 'Балкон': 'polished' },
    accent: { living: 0x9a9c9e, bedroom: 0x5d6064, room: 0xa3a5a7 },
    sofa: 0x8a4f2a, cushion: 0xd8d2c6, wood: 0x5a3b26, metal: 0x151618, rug: 0x5c5f63, rug2: 0x3e4044,
    bed: 0x2b2d30, duvet: 0xbfc2c4, throw: 0x8a4f2a, textile: 0x8f9396, plants: 2, shade: 0x151618, lamp: 0xffc070
  },
  {
    id: 'lviv', short: 'Класика', name: 'Львівська класика', sub: 'смарагд, ялинка-паркет, латунь і оксамит',
    wall: 0xf4efe6, door: 0xf4efe6, cabinet: 0x2f4a3f, counter: 0xece7dd, upper: 0xf4efe6,
    floors: { 'Кухня-вітальня': 'herring', 'Передпокій': 'herring', 'Кімната': 'herring', 'Спальня': 'herring', 'Ванна': 'tileHex', 'Туалет': 'tileHex', 'Балкон': 'stone' },
    accent: { living: 0x2f4a3f, bedroom: 0x6b3a3f, room: 0x2e3f5c },
    sofa: 0x2e3f5c, cushion: 0xc9a14a, wood: 0x6d4a2f, metal: 0xb8914a, rug: 0x8c3b34, rug2: 0xd9c49c,
    bed: 0x6b3a3f, duvet: 0xf2ede2, throw: 0xc9a14a, textile: 0xe7dcc8, plants: 3, shade: 0xf1e6cf, lamp: 0xffd08a, classic: true
  },
  {
    id: 'avtor', short: 'Авторський', name: 'Авторський', sub: 'глина й чорнильна ялина, латунь, ялинка-паркет',
    // стеля 2,62 → низькі меблі (low), верхні шафи в колір стін «розчиняються»; кухня в глибині — темний якір,
    // світло тікає до вікон; тепла база під південно-східне сонце; латунь замість сталі
    wall: 0xefe9df, door: 0xe3dccd, cabinet: 0x2a362e, counter: 0xd9cfbc, upper: 0xefe9df,
    floors: { 'Кухня-вітальня': 'herring', 'Передпокій': 'herring', 'Кімната': 'herring', 'Спальня': 'herring', 'Ванна': 'tileCement', 'Туалет': 'tileCement', 'Балкон': 'stone' },
    accent: { living: 0xa9643f, bedroom: 0x2f4147, room: 0xcbb795 },
    sofa: 0xe5ded1, cushion: 0xb3572f, wood: 0x5f4530, metal: 0xb08d57, rug: 0xc9bca4, rug2: 0x9e8e72,
    bed: 0x5f4530, duvet: 0xe9e2d4, throw: 0xc08a3e, textile: 0xe8e0d0, plants: 3, shade: 0xefe4cf, lamp: 0xffd9a0, low: true
  }
];

// extra floor textures the styles use
export function extraFloors(canvasTex, woodTex, tileTex, rnd) {
  const herring = () => { // true herringbone: planks 36 × 7 cm; the pattern repeats every 4 plank lengths
    const t = canvasTex(2048, 2048, (g, w) => {
      const L = w / 4, Wd = L / 5, r = rnd(41);
      const plank = (x, y, up) => {
        const h = 29 + (r() - 0.5) * 7, l = 43 + (r() - 0.5) * 13, seed = Math.floor(r() * 1e6) + 1;
        for (const ox of [-w, 0, w]) for (const oy of [-w, 0, w]) {
          const X = x + ox, Y = y + oy, bw = up ? Wd : L, bh = up ? L : Wd; if (X > w || Y > w || X + bw < 0 || Y + bh < 0) continue;
          g.save(); g.translate(X, Y); if (up) { g.translate(Wd, 0); g.rotate(Math.PI / 2); } g.beginPath(); g.rect(0, 0, L, Wd); g.clip();
          g.fillStyle = `hsl(${h},42%,${l}%)`; g.fillRect(0, 0, L, Wd); const q = rnd(seed);
          for (let k = 0; k < 34; k++) { const yy = q() * Wd; g.globalAlpha = 0.05 + q() * 0.13; g.strokeStyle = q() > 0.3 ? '#3a200c' : '#f6dcb8'; g.lineWidth = 0.6 + q() * 1.8; g.beginPath(); g.moveTo(0, yy); g.bezierCurveTo(L * 0.3, yy + (q() - 0.5) * 12, L * 0.7, yy + (q() - 0.5) * 12, L, yy + (q() - 0.5) * 8); g.stroke(); }
          g.globalAlpha = 1; g.strokeStyle = 'rgba(28,14,5,.75)'; g.lineWidth = 3; g.strokeRect(0, 0, L, Wd); g.restore();
        }
      };
      const n = Math.round(w / Wd); for (let k = 0; k < n; k++) for (let j = 0; j < 2; j++) { const x = (k * Wd + j * 2 * L) % w, y = k * Wd; plank(x, y, false); plank((x + L) % w, (y + Wd - L + w) % w, true); }
    }, 0.7, 0.7); t.rotation = Math.PI / 4; return t;
  };
  const polished = () => canvasTex(512, 512, (g, w, h) => {
    const r = rnd(9); g.fillStyle = '#b4b3ae'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 6000; i++) { const v = 150 + r() * 60 | 0; g.fillStyle = `rgba(${v},${v},${v},${0.03 + r() * 0.05})`; const s = 1 + r() * 5; g.fillRect(r() * w, r() * h, s, s); }
  }, 0.4, 0.4);
  // floor tiles for the wet rooms. size — metres covered by one repeat, bump — a separate height picture, so that a flat matt tile stays flat and only the joints sink
  const wet = (w, h, size, draw) => {
    const b = document.createElement('canvas'); b.width = w; b.height = h; const k = b.getContext('2d'); k.fillStyle = '#fff'; k.fillRect(0, 0, w, h);
    const t = canvasTex(w, h, g => draw(g, k, w, h), 1 / size[0], 1 / size[1]); t.tileSize = size; t.bump = b; return t;
  };
  const terrazzo = (base, chips, joint, seed) => wet(1536, 1536, [1.2, 1.2], (g, k, w) => { // 60 × 60 cm
    const r = rnd(seed), T = w / 2; g.fillStyle = base; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 9000; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,.14)' : 'rgba(60,54,46,.10)'; const q = 1 + r() * 2.4; g.fillRect(r() * w, r() * w, q, q); }
    for (let tx = 0; tx < 2; tx++) for (let ty = 0; ty < 2; ty++) { g.save(); g.beginPath(); g.rect(tx * T, ty * T, T, T); g.clip();
      for (let i = 0; i < 620; i++) { const big = r() > 0.86, R = big ? 11 + r() * 12 : 2.5 + r() * r() * 9, x = tx * T + r() * T, y = ty * T + r() * T, n = 5 + (r() * 3 | 0), a0 = r() * 7, sq = 0.55 + r() * 0.45;
        g.fillStyle = chips[r() * chips.length | 0]; g.globalAlpha = 0.72 + r() * 0.28; g.beginPath(); for (let q = 0; q < n; q++) { const a = a0 + q / n * Math.PI * 2 + (r() - 0.5) * 0.5, d = R * (0.72 + r() * 0.4); g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d * sq); } g.fill(); }
      g.globalAlpha = 1; g.restore(); }
    g.fillStyle = joint; k.fillStyle = '#666'; for (const c of [g, k]) for (const p of [0, T]) { c.fillRect(p, 0, 3, w); c.fillRect(0, p, w, 3); }
  });
  const hex = () => wet(1536, 1330, [1.2, 1.2 * Math.sqrt(3) / 2], (g, k, w, h) => { // hexagons 20 cm across, green ones scattered over cream
    const r = rnd(19), n = 6, dx = w / n, dy = h / 6, R = dx / Math.sqrt(3); g.fillStyle = '#b9b2a2'; g.fillRect(0, 0, w, h); k.fillStyle = '#666'; k.fillRect(0, 0, w, h);
    for (let j = 0; j < 6; j++) for (let i = 0; i < n; i++) { const green = (i * 2 + j * 3 + (j >> 1)) % 7 < 2, l = (r() - 0.5) * 5, col = green ? `hsl(156,${28 + r() * 6}%,${29 + l}%)` : `hsl(42,28%,${86 + l * 0.6}%)`;
      for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { const x = i * dx + (j % 2) * dx / 2 + ox, y = j * dy + oy; if (x < -dx || x > w + dx || y < -dx || y > h + dx) continue;
        for (const c of [g, k]) { c.beginPath(); for (let q = 0; q < 6; q++) c.lineTo(x + Math.sin(q * Math.PI / 3) * (R - 2.2), y + Math.cos(q * Math.PI / 3) * (R - 2.2)); c.fillStyle = c === k ? '#fff' : col; c.fill(); } } }
    for (let i = 0; i < 5000; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(40,36,28,.05)'; const q = 1 + r() * 5; g.fillRect(r() * w, r() * h, q, q); }
  });
  const cement = () => wet(1536, 1536, [1.2, 1.2], (g, k, w) => { // 20 × 20 cm cement-look tiles, the ornament closes over four of them
    const r = rnd(31), n = 6, T = w / n, A = '#e6dccb', B = '#c09274', C = '#6b7a78';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.save(); g.translate(i * T + T / 2, j * T + T / 2); g.rotate(((i % 2) ? (j % 2 ? 2 : 1) : (j % 2 ? 3 : 0)) * Math.PI / 2); g.translate(-T / 2, -T / 2); g.beginPath(); g.rect(0, 0, T, T); g.clip();
      g.fillStyle = A; g.fillRect(0, 0, T, T);
      const ring = (x, y, R, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); };
      ring(T, T, T * 0.86, B); ring(T, T, T * 0.7, A); ring(T, T, T * 0.3, C); // big circle around the shared corner
      g.fillStyle = C; g.beginPath(); g.moveTo(T, T * 0.36); g.quadraticCurveTo(T * 0.8, T * 0.55, T * 0.42, T * 0.42); g.quadraticCurveTo(T * 0.55, T * 0.8, T * 0.36, T); g.lineTo(T * 0.58, T); g.quadraticCurveTo(T * 0.66, T * 0.66, T, T * 0.58); g.fill();
      ring(0, 0, T * 0.24, B); ring(0, 0, T * 0.13, A); g.restore();
      g.fillStyle = `rgba(${r() > 0.5 ? '255,250,240' : '60,48,36'},${r() * 0.07})`; g.fillRect(i * T, j * T, T, T); }
    for (let i = 0; i < 9000; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,250,240,.07)' : 'rgba(50,40,30,.06)'; const q = 1 + r() * 5; g.fillRect(r() * w, r() * w, q, q); }
    g.fillStyle = '#c9bda8'; k.fillStyle = '#666'; for (const c of [g, k]) for (let i = 0; i < n; i++) { c.fillRect(i * T - 1, 0, 2.5, w); c.fillRect(0, i * T - 1, w, 2.5); }
  });
  return {
    herring, polished,
    tileTerr: () => terrazzo('#e9e6df', ['#86a094', '#5f7d70', '#c9a77c', '#b9b4aa', '#8d8a84', '#d8c9b0', '#f8f6f1'], '#c3beb4', 53),
    tileTerrWarm: () => terrazzo('#dccfba', ['#b08a62', '#8a8f6a', '#f1e8d8', '#a99b86', '#c7a98a', '#7a6a55'], '#b8aa94', 59),
    tileTerrDark: () => terrazzo('#5a5d60', ['#8f9396', '#6b6f73', '#c9c6bf', '#8a5a3c', '#55585b', '#26282b'], '#2b2d30', 67),
    tileHex: hex, tileCement: cement,
    ash: () => woodTex([38, 30, 76], 51),
    oakWarm: () => woodTex([30, 42, 60], 61),
    walnutDark: () => woodTex([24, 35, 30], 71),
    tileWhite: () => tileTex('#f2f3f3', '#eceeee', 3),
    tileSand: () => tileTex('#d8ccb6', '#d2c5ae', 3),
    tileDark: () => tileTex('#4a4d51', '#45484c', 3),
    tileGreen: () => tileTex('#5d7d6c', '#577665', 5)
  };
}

/** Builds the furniture group for a style. `solids` gets 2D boxes for walking. */
export function buildInterior(S, P, solids, hooks = {}) {
  const g = new THREE.Group(), spots = g.userData.spots = [];
  // a lamp with its own switch: id, name, place, power
  const spot = (id, name, x, y, z, power, o = {}) => { const bm = new THREE.MeshBasicMaterial({ color: 0xd8d5cc }); spots.push(Object.assign({ id, name, x, y, z, power, bm, lit: 0xfff0cf, dark: 0xd8d5cc, size: 0.12 }, o)); return bm; };
  const mats = new Map(), LEAVES = [0x4f7a4a, 0x3f6a3d, 0x5d7d5a];
  const mat = (c, rough = 0.7, metal = 0) => {
    const k = c + ':' + rough + ':' + metal;
    if (!mats.has(k)) {
      const m = new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: metal }); mats.set(k, m);
      if (!metal && rough >= 0.5 && rough < 0.9 && (c === S.wood || c === 0x8a6a48 || (c === S.counter && c !== 0xf4f2ec))) surface(m, 'wood', 0.5);
      else if (!metal && rough >= 0.9 && !LEAVES.includes(c)) surface(m, 'cloth', rough >= 1 ? 1.1 : 0.8);
    }
    return mats.get(k);
  };
  // every piece gets rounded edges: fabric (rough ≥ 0.9) soft and plump, the rest a small bevel
  const box = (x1, z1, x2, z2, y1, y2, m, solid) => {
    const w = Math.abs(x2 - x1), h = y2 - y1, d = Math.abs(z2 - z1), r = radiusFor(w, h, d, m.roughness >= 0.9 && m.metalness === 0);
    const mesh = new THREE.Mesh(r > 0 ? rbox(w, h, d, r) : new THREE.BoxGeometry(w, h, d), m);
    mesh.position.set((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2); mesh.castShadow = true; mesh.receiveShadow = true; mesh.userData.y1 = y1; mesh.userData.h = h;
    g.add(mesh); if (solid) solids.push([Math.min(x1, x2), Math.min(z1, z2), Math.max(x1, x2), Math.max(z1, z2), 2]);
    return mesh;
  };
  const cyl = (x, z, r1, r2, y1, y2, m, seg = 16) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, y2 - y1, seg), m);
    mesh.position.set(x, (y1 + y2) / 2, z); mesh.castShadow = true; g.add(mesh); return mesh;
  };
  const ball = (x, y, z, r, m) => { const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), m); mesh.position.set(x, y, z); mesh.castShadow = true; g.add(mesh); return mesh; };
  const add = (geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); q.rotation.set(rx, ry, rz); q.castShadow = q.receiveShadow = true; g.add(q); return q; };
  // a stuffed cushion; tilt leans it back (rotation around Z for ones that face ±X, around X for ones that face ±Z)
  const pillow = (x, y, z, w, d, t, m, rx = 0, rz = 0, ry = 0, seed = 1) => { for (const geo of pillowGeo(w, d, t, seed)) add(geo, m, x, y, z, rx, ry, rz); };
  const cotton = c => { const k = 'cotton' + c; if (!mats.has(k)) mats.set(k, surface(new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, side: THREE.DoubleSide }), 'cotton', 0.9)); return mats.get(k); };
  const W = P.width, D = P.depth, RB = 2.95;
  const wood = mat(S.wood, 0.6), metal = mat(S.metal, 0.4, 0.6), fabric = mat(S.sofa, 0.95), cush = mat(S.cushion, 0.95);
  const textile = mat(S.textile, 0.95), white = mat(0xfafafa, 0.5);
  const legH = S.low ? 0.05 : 0.14;

  // ---- feature walls (thin paint layers) ----
  const paint = (x1, z1, x2, z2, c) => { const pm = surface(new THREE.MeshStandardMaterial({ color: c, roughness: 0.9 }), 'plaster', 0.35); if (hooks.addWallAO) hooks.addWallAO(pm); const m = box(x1, z1, x2, z2, 0, P.height - 0.01, pm); m.userData.wallLike = true; m.castShadow = false; };
  const east = S.id === 'jysk' || (((hooks.layout | 0) % 8) + 8) % 8 === 0; // the default arrangement: sofa on the partition, TV on the outer wall
  if (east) paint(4.047, RB, 4.0495, D, S.accent.living); else paint(0.001, 2.6, 0.012, D, S.accent.living); // living: wall behind the sofa
  paint(W - 0.012, RB + 0.02, W - 0.001, D, S.accent.bedroom); // bedroom: wall behind the bed
  paint(4.18, RB + 0.02, 4.19, D, S.accent.room);           // room: left wall

  // ---- kitchen: upper cabinets + pendant lamps over the table ----
  const KX = 4.05, KS = 0.65, KM = (KX - KS) / 5; // uppers/counter run from the oven пенал to the vent block: five modules
  const steelH = () => mat(0xb9bec4, 0.25, 0.9);
  const upM = hooks.addDepth ? hooks.addDepth(new THREE.MeshStandardMaterial({ color: S.upper, roughness: 0.55 })) : mat(S.upper, 0.55); upM.userData.own = true;
  const UT = P.height - 0.004, UD = 2.16; // cabinets go up to the ceiling: main doors, then a row of short ones
  box(0, 0, KX, 0.36, 1.45, UT, upM);
  box(0.004, 0.36, KX - 0.004, 0.378, 1.452, UD - 0.003, mat(S.upper, 0.4)); box(0.004, 0.36, KX - 0.004, 0.378, UD + 0.003, UT - 0.03, mat(S.upper, 0.4)); // fronts
  { // Г-shaped corner cabinet: its short leg runs on to the tall column, so no dark slot is left; a two-part folding door opens the whole corner
    const fr = mat(S.upper, 0.4), gap = mat(0x33353a, 0.7);
    box(0, 0.36, 0.36, 0.6, 1.45, UT, upM);
    box(0.36, 0.384, 0.378, 0.597, 1.452, UD - 0.003, fr); box(0.36, 0.384, 0.378, 0.597, UD + 0.003, UT - 0.03, fr);
    box(0.36, 0.38, 0.379, 0.598, UD - 0.003, UD + 0.003, gap); box(0.376, 0.376, 0.382, 0.384, 1.452, UT - 0.03, gap);
    box(0.378, 0.5, 0.398, 0.512, 1.5, 1.68, steelH());
  }
  for (const y of [UD - 0.003]) box(0.004, 0.3605, KX - 0.004, 0.379, y, y + 0.006, mat(0x33353a, 0.7));
  { // the corner: coffee machine, jars, a tray
    const cm = mat(S.id === 'loft' || S.id === 'lviv' ? 0x26282b : 0x3a3d41, 0.35, 0.2), st2 = mat(0xc2c7cc, 0.25, 0.85), jar = mat(0xe9e4da, 0.3);
    box(0.12, 0.08, 0.36, 0.44, 0.9, 0.935, cm); box(0.12, 0.08, 0.36, 0.22, 0.935, 1.24, cm); box(0.12, 0.08, 0.36, 0.42, 1.16, 1.26, cm); box(0.135, 0.24, 0.345, 0.43, 0.935, 0.942, st2);
    cyl(0.24, 0.33, 0.012, 0.016, 1.1, 1.16, st2, 20); cyl(0.24, 0.33, 0.036, 0.03, 0.942, 1.01, jar, 28); box(0.17, 0.42, 0.31, 0.424, 1.185, 1.235, mat(0x0c0d0f, 0.15, 0.2));
    for (const [jx, h] of [[0.5, 0.2], [0.62, 0.16]]) { cyl(jx, 0.14, 0.048, 0.048, 0.9, 0.9 + h, jar, 30); cyl(jx, 0.14, 0.05, 0.05, 0.9 + h, 0.92 + h, wood, 30); }
    box(0.002, 0.002, 0.012, 0.6, 0.9, 1.45, mat(S.id === 'loft' ? 0x3a3c40 : S.id === 'lviv' ? 0xe9e4d6 : 0xf3f1ec, 0.18));
  }
  for (let x = KS; x < KX - 0.05; x += KM) box(x - 0.002, 0.362, x + 0.002, 0.3795, 1.452, UT - 0.03, mat(0x33353a, 0.7));
  const steel = steelH();
  for (let x = KS + KM / 2; x < KX; x += KM) { box(x - 0.09, 0.378, x + 0.09, 0.398, 1.5, 1.512, steel); box(x - 0.09, 0.6, x + 0.09, 0.625, 0.78, 0.795, steel); } // handles
  for (let x = KS + KM; x < KX - 0.05; x += KM) box(x - 0.003, 0.598, x + 0.003, 0.606, 0.12, 0.84, mat(0x333333, 0.6)); // gaps between base fronts
  cyl(1.6, 0.1, 0.022, 0.026, 0.9, 1.18, steel); { const sp = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.016, 8, 16, Math.PI), steel); sp.position.set(1.6, 1.18, 0.21); sp.rotation.y = Math.PI / 2; g.add(sp); } // faucet
  for (const [hx, hz, rr] of [[2.65, 0.18, 0.09], [2.95, 0.18, 0.07], [2.65, 0.42, 0.07], [2.95, 0.42, 0.09]]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.006, 6, 28), mat(0x555555, 0.5)); ring.rotation.x = Math.PI / 2; ring.position.set(hx, 0.908, hz); g.add(ring); } // hob rings
  // ---- built-in appliances: Г-kitchen — integrated green fridge + oven/microwave пенал on the WEST wall (facing +X), hood over the hob ----
  {
    const dg = mat(0x121418, 0.1, 0.35), inner = mat(0x1b1d20, 0.3), ksteel = mat(0xc2c7cc, 0.22, 0.85), ctrl = mat(0x26282b, 0.35);
    const fx2 = 0.6; // east face of the west columns, facing the room
    // integrated fridge (z 0.6–1.2): long vertical handle + fridge/freezer split
    box(fx2, 0.66, fx2 + 0.02, 0.69, 0.25, 2.05, ksteel);
    box(fx2, 0.6, fx2 + 0.006, 1.2, 1.28, 1.31, mat(0x1f2a24, 0.5));
    // oven пенал (z 1.2–1.8): oven + microwave above it
    const oz1 = 1.26, oz2 = 1.74;
    box(fx2, oz1, fx2 + 0.025, oz2, 0.82, 1.42, dg); box(fx2 + 0.012, oz1 + 0.03, fx2 + 0.02, oz2 - 0.03, 0.9, 1.3, inner);
    box(fx2 + 0.025, oz1, fx2 + 0.035, oz2, 1.34, 1.4, ctrl); box(fx2 + 0.035, oz1 + 0.05, fx2 + 0.045, oz2 - 0.05, 1.355, 1.37, ksteel);
    box(fx2, oz1, fx2 + 0.025, oz2, 1.47, 1.8, dg); box(fx2 + 0.012, oz1 + 0.03, fx2 + 0.02, oz2 - 0.22, 1.52, 1.74, inner);
    box(fx2 + 0.012, oz2 - 0.2, fx2 + 0.02, oz2 - 0.04, 1.54, 1.76, ctrl); box(fx2 + 0.035, oz1 + 0.05, fx2 + 0.045, oz2 - 0.05, 1.78, 1.792, ksteel);
    // hood — integrated glass visor under the cabinets over the hob (north wall)
    box(2.42, 0, 3.18, 0.4, 1.36, 1.5, mat(S.upper, 0.5), false); box(2.47, 0.36, 3.13, 0.5, 1.28, 1.42, dg);
    box(2.5, 0.05, 3.1, 0.38, 1.345, 1.36, ksteel); ball(2.8, 1.375, 0.3, 0.028, new THREE.MeshBasicMaterial({ color: 0xfff1d6 }));
  }



  // ===== dining + living: three arrangements (LAY 0/1/2). The kitchen never leaves the north wall / vent block. =====
  const LAY = S.id === 'jysk' ? 0 : (((hooks.layout | 0) % 8) + 8) % 8;
  const chair = (x, z, face) => { // face: direction the sitter looks, ±1 along X
    const seat = S.id === 'scandi' ? mat(0xf2f0ea, 0.6) : S.id === 'loft' ? mat(0x8a4f2a, 0.8) : S.classic ? mat(S.sofa, 0.95) : wood;
    box(x - 0.21, z - 0.21, x + 0.21, z + 0.21, 0.44, 0.48, seat);
    for (const [dx, dz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) box(x + dx - 0.015, z + dz - 0.015, x + dx + 0.015, z + dz + 0.015, 0, 0.44, S.id === 'loft' ? metal : wood);
    const bx = x - face * 0.2; box(bx - 0.02, z - 0.2, bx + 0.02, z + 0.2, 0.48, 0.9, seat);
  };
  const buildDining = (tx, tz) => {
    box(tx - 1.1, tz - 0.9, tx + 1.1, tz + 0.9, 0.001, 0.011, mat(S.rug2, 1)); // rug under the table
    if (S.classic) { cyl(tx, tz, 0.55, 0.55, 0.72, 0.76, wood, 32); cyl(tx, tz, 0.06, 0.12, 0, 0.72, wood); solids.push([tx - 0.55, tz - 0.55, tx + 0.55, tz + 0.55, 2]); }
    else { box(tx - 0.7, tz - 0.42, tx + 0.7, tz + 0.42, 0.72, 0.76, wood, true); for (const [dx, dz] of [[-0.62, -0.34], [0.62, -0.34], [-0.62, 0.34], [0.62, 0.34]]) box(tx + dx - 0.025, tz + dz - 0.025, tx + dx + 0.025, tz + dz + 0.025, 0, 0.72, S.id === 'loft' ? metal : wood); }
    chair(tx - 0.95, tz - 0.2, 1); chair(tx - 0.95, tz + 0.25, 1); chair(tx + 0.95, tz - 0.2, -1); chair(tx + 0.95, tz + 0.25, -1);
    cyl(tx, tz, 0.05, 0.07, 0.76, 0.97, mat(0x9aa08a, 0.5)); // ваза з гілкою
    const spr = mat(0x5d7d5a, 0.75); spr.side = THREE.DoubleSide;
    for (let i = 0; i < 22; i++) { const a = i * 2.4, h = 0.98 + (i % 11) * 0.026; add(leafGeo(0.085 + (i % 3) * 0.02, 0.04, 0.5), spr, tx + Math.cos(a) * 0.02 * (i % 4), h, tz + Math.sin(a) * 0.02 * (i % 4), 0, a, 0.55); }
    for (const [sx, sz] of [[0.02, 0], [-0.015, 0.015], [0, -0.02]]) cyl(tx + sx, tz + sz, 0.002, 0.003, 0.95, 1.25, mat(0x4a5a3a, 0.8), 6);
    const tb = spot('table', 'Над столом', tx, 1.52, tz, 2.2, { up: 0.42 });
    for (const dx of S.classic ? [0] : [-0.4, 0.4]) {
      box(tx + dx - 0.004, tz - 0.004, tx + dx + 0.004, tz + 0.004, 1.75, 2.7, metal);
      const sh = new THREE.Mesh(new THREE.ConeGeometry(S.classic ? 0.32 : 0.17, 0.22, 24, 1, true), mat(S.shade, 0.6, S.id === 'loft' ? 0.5 : 0));
      sh.material.side = THREE.DoubleSide; sh.position.set(tx + dx, 1.68, tz); g.add(sh);
      ball(tx + dx, 1.6, tz, 0.05, tb);
    }
  };
  // 3-seat sofa, backrest on the west wall (x = x1), seat facing +X; optional L-chaise returning toward the window
  const buildSofa = (x1, z1, x2, z2, chaise) => {
    box(x1, z1, x2, z2, legH, legH + 0.24, fabric, true);                 // base
    box(x1, z1, x1 + 0.24, z2, legH + 0.24, legH + 0.71, fabric);         // back
    box(x1, z1, x2, z1 + 0.18, legH + 0.24, legH + 0.49, fabric);         // arms
    box(x1, z2 - 0.18, x2, z2, legH + 0.24, legH + 0.49, fabric);
    const n = Math.max(2, Math.round((z2 - z1 - 0.3) / 0.8)), sp = (z2 - z1 - 0.3) / n;
    for (let i = 0; i < n; i++) { const z = z1 + 0.15 + sp * (i + 0.5); box(x1 + 0.24, z - sp / 2 + 0.03, x2 - 0.04, z + sp / 2 - 0.03, legH + 0.24, legH + 0.36, fabric); }
    pillow(x1 + 0.35, legH + 0.57, z1 + 0.48, 0.46, 0.46, 0.17, cush, 0, -1.25, 0, 2); pillow(x1 + 0.36, legH + 0.57, z2 - 0.5, 0.46, 0.46, 0.17, cush, 0, -1.2, 0, 5); pillow(x1 + 0.46, legH + 0.53, z1 + 0.82, 0.38, 0.38, 0.15, textile, 0.12, -1.05, 0, 8);
    box(x1 + 0.26, z2 - 0.88, x2 - 0.05, z2 - 0.32, legH + 0.37, legH + 0.415, mat(S.throw, 0.95)); box(x2 - 0.05, z2 - 0.88, x2 + 0.04, z2 - 0.32, legH + 0.08, legH + 0.38, mat(S.throw, 0.95)); // плед
    if (!S.low) for (const [x, z] of [[x1 + 0.06, z1 + 0.06], [x2 - 0.06, z1 + 0.06], [x1 + 0.06, z2 - 0.06], [x2 - 0.06, z2 - 0.06]]) box(x - 0.02, z - 0.02, x + 0.02, z + 0.02, 0, legH, metal);
    if (chaise) { box(x1, z2 - 0.02, x2 + 0.78, z2 + 0.9, legH, legH + 0.24, fabric, true); box(x1, z2 + 0.72, x2 + 0.78, z2 + 0.9, legH + 0.24, legH + 0.49, fabric); } // chaise + its low back
  };
  const coffeeTable = (cx, cz) => {
    if (S.low || S.classic) { cyl(cx, cz, 0.45, 0.45, 0.32, 0.36, wood, 32); cyl(cx, cz, 0.36, 0.36, 0.0, 0.32, wood, 32); solids.push([cx - 0.4, cz - 0.4, cx + 0.4, cz + 0.4, 2]); }
    else { box(cx - 0.4, cz - 0.5, cx + 0.4, cz + 0.5, 0.36, 0.4, S.id === 'loft' ? mat(0x5a3b26, 0.5) : wood, true); for (const [x, z] of [[cx - 0.37, cz - 0.47], [cx + 0.37, cz - 0.47], [cx - 0.37, cz + 0.47], [cx + 0.37, cz + 0.47]]) box(x - 0.015, z - 0.015, x + 0.015, z + 0.015, 0, 0.36, metal); }
    const ty = (S.low || S.classic) ? 0.365 : 0.405;
    const b1 = box(cx - 0.3, cz - 0.32, cx - 0.02, cz - 0.1, ty, ty + 0.022, mat(0x2e3f5c, 0.7)); b1.rotation.y = 0.16;
    const b2 = box(cx - 0.27, cz - 0.3, cx - 0.05, cz - 0.12, ty + 0.022, ty + 0.04, mat(0xc9a14a, 0.7)); b2.rotation.y = -0.09;
    ball(cx, 0.45, cz, 0.07, mat(S.cushion, 0.5));
  };
  // 60 × 110 × 45 cm coffee table with a shelf
  const lowTable = (cx, cz) => {
    box(cx - 0.3, cz - 0.55, cx + 0.3, cz + 0.55, 0.425, 0.45, wood, true); box(cx - 0.27, cz - 0.5, cx + 0.27, cz + 0.5, 0.15, 0.168, wood);
    for (const x of [cx - 0.28, cx + 0.28]) for (const z of [cz - 0.53, cz + 0.53]) box(x - 0.012, z - 0.012, x + 0.012, z + 0.012, 0, 0.425, metal);
    const b1 = box(cx - 0.2, cz - 0.38, cx + 0.06, cz - 0.18, 0.451, 0.473, mat(0x2e3f5c, 0.7)); b1.rotation.y = 0.16; const b2 = box(cx - 0.17, cz - 0.36, cx + 0.03, cz - 0.19, 0.473, 0.49, mat(0xc9a14a, 0.7)); b2.rotation.y = -0.09;
    cyl(cx + 0.05, cz + 0.2, 0.13, 0.13, 0.451, 0.463, mat(0x26282b, 0.5), 40); cyl(cx + 0.02, cz + 0.18, 0.035, 0.032, 0.463, 0.55, mat(0xefece4, 0.3), 28); cyl(cx + 0.1, cz + 0.24, 0.028, 0.028, 0.463, 0.53, mat(0xe8dcc4, 0.5), 28);
    box(cx - 0.18, cz - 0.3, cx + 0.12, cz - 0.05, 0.168, 0.2, mat(0xe7dcc8, 0.8));
  };
  // 180 × 40 × 50 cm bench, 55-inch screen above, soundbar
  const tvBench = (z1, z2) => {
    const x1 = 3.64, x2 = 4.04, zc = (z1 + z2) / 2, dark = mat(0x0c0d0f, 0.18, 0.25);
    box(x1 + 0.02, z1, x2, z2, 0.1, 0.5, wood, true); for (const z of [z1 + 0.08, z2 - 0.08]) for (const x of [x1 + 0.05, x2 - 0.05]) box(x - 0.012, z - 0.012, x + 0.012, z + 0.012, 0, 0.1, metal);
    box(x1, z1 + 0.012, x1 + 0.02, z1 + 0.6, 0.112, 0.478, wood); box(x1, z2 - 0.6, x1 + 0.02, z2 - 0.012, 0.112, 0.478, wood); box(x1 + 0.012, z1 + 0.62, x1 + 0.03, z2 - 0.62, 0.112, 0.478, mat(0x1b1c1f, 0.8)); box(x1, z1 + 0.62, x1 + 0.035, z2 - 0.62, 0.285, 0.305, wood);
    box(3.995, zc - 0.615, 4.035, zc + 0.615, 0.86, 1.56, mat(0x17181b, 0.45, 0.2)); box(3.992, zc - 0.608, 3.996, zc + 0.608, 0.868, 1.552, dark);
    box(3.8, zc - 0.42, 3.9, zc + 0.42, 0.5, 0.56, mat(0x232529, 0.92)); cyl(3.84, z2 - 0.18, 0.05, 0.065, 0.5, 0.7, mat(0x9aa08a, 0.45), 30);
  };
  const tvWall = (z1, z2) => { // low console + TV on the partition (x ≈ 4.0, from z ≥ 2.83)
    box(3.62, z1, 4.04, z2, S.low ? 0.0 : 0.2, 0.55, S.id === 'loft' ? metal : wood, true);
    box(3.99, (z1 + z2) / 2 - 0.6, 4.04, (z1 + z2) / 2 + 0.6, 1.0, 1.68, mat(0x0c0d0f, 0.25, 0.3));
  };
  let _rugM = null; // woven rug texture, generated once per build
  const rugMat = () => {
    if (_rugM) return _rugM;
    if (!hooks.canvasTex) return _rugM = mat(S.rug, 1);
    const hx = v => '#' + v.toString(16).padStart(6, '0');
    const tex = hooks.canvasTex(256, 256, (c, w, h) => {
      c.fillStyle = hx(S.rug); c.fillRect(0, 0, w, h);
      c.strokeStyle = hx(S.rug2); c.lineWidth = 2;
      c.globalAlpha = 0.4; for (let y = 3; y < h; y += 7) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
      c.globalAlpha = 0.14; for (let x = 3; x < w; x += 7) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    }, 1.6, 1.6);
    _rugM = new THREE.MeshStandardMaterial({ map: tex, roughness: 1 }); _rugM.userData.own = true; return _rugM;
  };
  const rugAt = (x1, z1, x2, z2) => { box(x1, z1, x2, z2, 0.002, 0.012, rugMat()); if (S.classic) box(x1 + 0.15, z1 + 0.15, x2 - 0.15, z2 - 0.15, 0.0125, 0.014, mat(S.rug2, 1)); };
  const armchairAt = (ax, az) => {
    box(ax - 0.4, az - 0.4, ax + 0.4, az + 0.4, legH, legH + 0.32, cush, true);
    box(ax - 0.4, az + 0.22, ax + 0.4, az + 0.4, legH + 0.32, legH + 0.8, cush);
  };
  // kitchen island: turns the straight run into a П — sink, hob and risers stay on the north wall
  const kitchenIsland = () => {
    const cab = mat(S.cabinet, 0.5), top = mat(S.counter, 0.35);
    box(1.2, 1.2, 2.8, 1.92, 0, 0.86, cab, true);          // body
    box(1.12, 1.12, 2.88, 2.06, 0.86, 0.9, top);           // worktop with a south overhang for stools
    for (const x of [1.5, 2.0, 2.5]) { cyl(x, 2.3, 0.18, 0.21, 0.58, 0.62, mat(S.id === 'loft' ? 0x8a4f2a : S.wood, 0.6), 20); cyl(x, 2.3, 0.02, 0.02, 0, 0.58, metal); }
    solids.push([1.2, 1.2, 2.8, 2.5, 2]);
  };
  // sofa with the backrest on the NORTH side (z = z1), seat faces +Z (the windows)
  const sofaN = (x1, z1, x2, z2) => {
    box(x1, z1, x2, z2, legH, legH + 0.3, fabric, true);
    box(x1, z1, x2, z1 + 0.24, legH + 0.3, legH + 0.78, fabric);
    box(x1, z1, x1 + 0.18, z2, legH + 0.3, legH + 0.55, fabric);
    box(x2 - 0.18, z1, x2, z2, legH + 0.3, legH + 0.55, fabric);
    const n = Math.max(2, Math.round((x2 - x1 - 0.3) / 0.8)), sp = (x2 - x1 - 0.3) / n;
    for (let i = 0; i < n; i++) { const x = x1 + 0.15 + sp * (i + 0.5); box(x - sp / 2 + 0.03, z1 + 0.24, x + sp / 2 - 0.03, z2 - 0.04, legH + 0.3, legH + 0.42, fabric); }
    pillow(x1 + 0.5, legH + 0.63, z1 + 0.35, 0.46, 0.46, 0.17, cush, 1.25, 0, 0, 2); pillow(x2 - 0.5, legH + 0.63, z1 + 0.36, 0.46, 0.46, 0.17, cush, 1.2, 0, 0, 5);
    box(x2 - 0.88, z1 + 0.26, x2 - 0.32, z2 - 0.05, legH + 0.43, legH + 0.475, mat(S.throw, 0.95)); box(x2 - 0.88, z2 - 0.05, x2 - 0.32, z2 + 0.04, legH + 0.08, legH + 0.44, mat(S.throw, 0.95)); // плед
    if (!S.low) for (const [x, z] of [[x1 + 0.06, z1 + 0.06], [x2 - 0.06, z1 + 0.06], [x1 + 0.06, z2 - 0.06], [x2 - 0.06, z2 - 0.06]]) box(x - 0.02, z - 0.02, x + 0.02, z + 0.02, 0, legH, metal);
  };
  // sofa with the backrest on the EAST side (x = x2, the partition), seat faces -X
  const sofaE = (x1, z1, x2, z2) => {
    box(x1, z1, x2, z2, legH, legH + 0.3, fabric, true);
    box(x2 - 0.24, z1, x2, z2, legH + 0.3, legH + 0.78, fabric);
    box(x1, z1, x2, z1 + 0.18, legH + 0.3, legH + 0.55, fabric);
    box(x1, z2 - 0.18, x2, z2, legH + 0.3, legH + 0.55, fabric);
    const n = Math.max(2, Math.round((z2 - z1 - 0.3) / 0.8)), sp = (z2 - z1 - 0.3) / n;
    for (let i = 0; i < n; i++) { const z = z1 + 0.15 + sp * (i + 0.5); box(x1 + 0.04, z - sp / 2 + 0.03, x2 - 0.24, z + sp / 2 - 0.03, legH + 0.3, legH + 0.42, fabric); }
    pillow(x2 - 0.35, legH + 0.63, z1 + 0.48, 0.46, 0.46, 0.17, cush, 0, 1.25, 0, 2); pillow(x2 - 0.36, legH + 0.63, z2 - 0.5, 0.46, 0.46, 0.17, cush, 0, 1.2, 0, 5);
    box(x1 + 0.05, z2 - 0.88, x2 - 0.26, z2 - 0.32, legH + 0.43, legH + 0.475, mat(S.throw, 0.95)); box(x1 - 0.04, z2 - 0.88, x1 + 0.05, z2 - 0.32, legH + 0.08, legH + 0.44, mat(S.throw, 0.95)); // плед
    if (!S.low) for (const [x, z] of [[x1 + 0.06, z1 + 0.06], [x2 - 0.06, z1 + 0.06], [x1 + 0.06, z2 - 0.06], [x2 - 0.06, z2 - 0.06]]) box(x - 0.02, z - 0.02, x + 0.02, z + 0.02, 0, legH, metal);
  };
  // desk against the window (faces +Z), with a chair and a monitor
  const deskAt = (dx, dz) => {
    box(dx - 0.5, dz - 0.28, dx + 0.5, dz + 0.28, 0.72, 0.75, wood, true);
    for (const [x, z] of [[dx - 0.46, dz - 0.24], [dx + 0.46, dz - 0.24], [dx - 0.46, dz + 0.24], [dx + 0.46, dz + 0.24]]) box(x - 0.02, z - 0.02, x + 0.02, z + 0.02, 0, 0.72, S.id === 'loft' ? metal : wood);
    box(dx - 0.22, dz + 0.22, dx + 0.22, dz + 0.25, 0.75, 1.22, mat(0x0c0d0f, 0.3)); box(dx - 0.06, dz + 0.2, dx + 0.06, dz + 0.24, 0.75, 0.9, metal);
    box(dx - 0.22, dz - 0.78, dx + 0.22, dz - 0.36, 0.44, 0.48, cush); box(dx - 0.22, dz - 0.78, dx + 0.22, dz - 0.74, 0.48, 0.86, cush);
    solids.push([dx - 0.55, dz - 0.85, dx + 0.55, dz + 0.3, 2]);
  };
  // a dining chair as a group: padded seat, curved back, splayed legs; ry = 0 looks along +Z
  const chairAt = (x, z, ry) => {
    const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry; g.add(c);
    const put = (geo, m, px, py, pz, rx = 0, rz = 0) => { const q = new THREE.Mesh(geo, m); q.position.set(px, py, pz); q.rotation.set(rx, 0, rz); q.castShadow = q.receiveShadow = true; c.add(q); };
    const soft = S.id === 'loft' ? mat(0x8a4f2a, 0.6) : S.classic ? fabric : textile, leg = S.id === 'loft' ? metal : wood;
    put(rbox(0.44, 0.055, 0.42, 0.024), soft, 0, 0.455, 0); put(rbox(0.4, 0.025, 0.38, 0.008), leg, 0, 0.418, 0);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) put(new THREE.CylinderGeometry(0.016, 0.011, 0.425, 14), leg, sx * 0.19, 0.21, sz * 0.175, sz * -0.09, sx * 0.09);
    const bg = new THREE.BoxGeometry(0.45, 0.3, 0.03, 14, 6, 1), p = bg.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + p.getX(i) ** 2 * 1.5 - (p.getY(i) + 0.15) * 0.16); bg.computeVertexNormals(); put(bg, soft, 0, 0.72, -0.2);
    for (const sx of [-1, 1]) put(new THREE.CylinderGeometry(0.011, 0.013, 0.3, 12), leg, sx * 0.15, 0.55, -0.175, -0.1);
    solids.push([x - 0.2, z - 0.2, x + 0.2, z + 0.2, 2]);
  };
  // table with its short end to the west wall: four seats, and the way in from the hall stays open
  const diningWall = tz => {
    box(0.03, tz - 0.4, 1.43, tz + 0.4, 0.728, 0.76, wood, true);
    for (const x of [0.12, 1.34]) for (const z of [tz - 0.34, tz + 0.34]) box(x - 0.022, z - 0.022, x + 0.022, z + 0.022, 0, 0.72, S.id === 'loft' ? metal : wood);
    box(0.12, tz - 0.35, 1.34, tz - 0.33, 0.65, 0.72, wood); box(0.12, tz + 0.33, 1.34, tz + 0.35, 0.65, 0.72, wood);
    for (const x of [0.42, 1.04]) { chairAt(x, tz - 0.62, 0); chairAt(x, tz + 0.62, Math.PI); }
    cyl(0.32, tz, 0.045, 0.06, 0.752, 0.95, mat(0x9aa08a, 0.5), 28);
    const spr = mat(0x5d7d5a, 0.75); spr.side = THREE.DoubleSide;
    for (let i = 0; i < 24; i++) { const a = i * 2.4, h = 0.96 + (i % 12) * 0.026; add(leafGeo(0.085 + (i % 3) * 0.02, 0.04, 0.5), spr, 0.32 + Math.cos(a) * 0.02 * (i % 4), h, tz + Math.sin(a) * 0.02 * (i % 4), 0, a, 0.55); }
    const dish = mat(0xf2efe8, 0.25); for (const x of [0.62, 1.1]) for (const s of [-1, 1]) { cyl(x, tz + s * 0.25, 0.125, 0.085, 0.753, 0.767, dish, 40); cyl(x, tz + s * 0.25, 0.09, 0.09, 0.767, 0.769, mat(0xe6e2d8, 0.3), 36); }
    const tb = spot('table', 'Над столом', 0.735, 1.5, tz, 2.2, { up: 0.42 });
    for (const x of [0.45, 1.02]) {
      cyl(x, tz, 0.003, 0.003, 1.68, P.height, metal, 8); cyl(x, tz, 0.05, 0.05, P.height - 0.025, P.height - 0.001, metal, 28);
      const sh = add(new THREE.CylinderGeometry(0.035, 0.17, 0.17, 40, 1, true), mat(S.shade, 0.55, S.id === 'loft' ? 0.5 : 0), x, 1.6, tz); sh.material.side = THREE.DoubleSide; ball(x, 1.56, tz, 0.04, tb);
    }
  };
  // tall open bookcase with closed doors below
  const shelfCase = (x1, z1, x2, z2) => {
    const T = 2.1; box(x1, z1, x2, z1 + 0.02, 0, T, wood, false); box(x1, z2 - 0.02, x2, z2, 0, T, wood); box(x2 - 0.012, z1, x2, z2, 0, T, wood); box(x1, z1, x2, z2, T, T + 0.02, wood);
    box(x1 + 0.02, z1 + 0.02, x2, z2 - 0.02, 0.05, 0.75, wood); for (const s of [0, 1]) { const a = z1 + 0.02 + s * (z2 - z1 - 0.04) / 2; box(x1, a + 0.002, x1 + 0.018, a + (z2 - z1 - 0.04) / 2 - 0.002, 0.06, 0.74, mat(S.upper, 0.5)); box(x1 - 0.014, a + (s ? 0.05 : (z2 - z1 - 0.04) / 2 - 0.062), x1, a + (s ? 0.062 : (z2 - z1 - 0.04) / 2 - 0.05), 0.5, 0.66, metal); }
    let q = 23; const r = () => (q = (q * 16807) % 2147483647) / 2147483647, cols = [0x8c3b34, 0x2e3f5c, 0xc9a14a, 0x5d7d6c, 0xe7dcc8, 0x3a3a3a, 0xb8b2a6, 0xd8cdbb];
    for (let k = 0; k < 4; k++) { const y = 0.75 + k * 0.338; box(x1 + 0.01, z1 + 0.02, x2 - 0.012, z2 - 0.02, y, y + 0.02, wood);
      let z = z1 + 0.05; const end = z1 + (k % 2 ? 0.45 : 0.62); while (z < end) { const t = 0.018 + r() * 0.03, h = 0.19 + r() * 0.09, d = 0.14 + r() * 0.05; box(x1 + 0.05, z, x1 + 0.05 + d, z + t, y + 0.02, y + 0.02 + h, mat(cols[(r() * 8) | 0], 0.75)); z += t + 0.0015; }
      if (k === 0) { cyl((x1 + x2) / 2, z2 - 0.2, 0.05, 0.07, y + 0.02, y + 0.2, mat(0x9aa08a, 0.45), 30); } else if (k === 1) { ball((x1 + x2) / 2, y + 0.09, z2 - 0.3, 0.07, mat(S.cushion, 0.4)); } else if (k === 2) box(x1 + 0.08, z2 - 0.34, x1 + 0.1, z2 - 0.1, y + 0.02, y + 0.26, metal); else { cyl((x1 + x2) / 2, z2 - 0.22, 0.06, 0.05, y + 0.02, y + 0.12, mat(0xe9e2d4, 0.6), 28); for (let i = 0; i < 14; i++) add(leafGeo(0.15, 0.04, 0.9), leafM(), (x1 + x2) / 2, y + 0.12, z2 - 0.22, 0, i * 2.4, 0.6 + (i % 3) * 0.25); } }
    solids.push([x1, z1, x2, z2, 2]);
  };
  const leafM = () => { const m = mat(0x4f7a4a, 0.42); m.side = THREE.DoubleSide; return m; };
  // peninsula: the worktop returns down the WEST wall from the fridge column — a Г-shaped kitchen
  const peninsulaG = () => {
    const cab = mat(S.cabinet, 0.5), top = mat(S.counter, 0.35);
    box(0, 1.82, 0.72, 3.5, 0, 0.86, cab, true);
    box(0, 1.78, 0.8, 3.56, 0.86, 0.9, top);
    for (const z of [2.35, 3.05]) { cyl(0.98, z, 0.18, 0.21, 0.58, 0.62, mat(S.id === 'loft' ? 0x8a4f2a : S.wood, 0.6), 20); cyl(0.98, z, 0.02, 0.02, 0, 0.58, metal); }
    solids.push([0, 1.82, 1.2, 3.5, 2]);
  };

  if (LAY === 0) {          // вздовж стіни
    diningWall(2.95); const k0 = g.children.length, s0 = solids.length;
    rugAt(0.6, 4.2, 3.1, 6.7); buildSofa(0.02, 4.4, 0.86, 6.5, false); lowTable(1.75, 5.45); tvBench(4.55, 6.35); shelfCase(3.61, 3.46, 4.04, 4.35);
    // the lounge is drawn with the sofa on the outer wall, then turned half round: the sofa stands by the partition, the TV opposite
    const turn = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI);
    for (const c of g.children.slice(k0)) { c.position.x = 4.05 - c.position.x; c.position.z = 10.9 - c.position.z; c.quaternion.premultiply(turn); }
    for (const q of solids.slice(s0)) { const [a, b, c, d] = q; q[0] = 4.05 - c; q[1] = 10.9 - d; q[2] = 4.05 - a; q[3] = 10.9 - b; }
  } else if (LAY === 1) {   // їдальня біля вікна + острів (П-кухня)
    buildDining(2.0, 6.5); rugAt(0.6, 2.55, 3.2, 5.05); buildSofa(0.02, 2.7, 0.95, 5.0, false); coffeeTable(1.8, 3.85); tvWall(2.95, 4.8); kitchenIsland();
  } else if (LAY === 2) {   // кутовий диван
    rugAt(0.6, 3.9, 3.5, 6.9); buildSofa(0.02, 4.0, 0.95, 6.4, true); coffeeTable(2.15, 5.0); tvWall(4.4, 6.3); buildDining(2.0, 2.15);
  } else if (LAY === 3) {   // диван до вікна: лаунж на краєвид + два крісла
    rugAt(0.6, 4.4, 3.5, 7.0); sofaN(0.9, 4.65, 3.3, 5.6); coffeeTable(2.1, 6.15); armchairAt(0.6, 6.55); armchairAt(3.4, 6.55); tvWall(3.0, 4.4); buildDining(2.0, 2.15);
  } else if (LAY === 4) {   // два дивани навпроти, вікно як фокус
    rugAt(0.55, 3.6, 3.5, 6.2); buildSofa(0.02, 3.7, 0.9, 6.0, false); sofaE(3.15, 3.7, 4.03, 6.0); coffeeTable(2.0, 4.85); buildDining(2.0, 2.15);
  } else if (LAY === 5) {   // робочий кут: стіл-офіс біля вікна
    rugAt(0.6, 4.0, 3.2, 6.1); buildSofa(0.02, 4.2, 0.95, 6.5, false); coffeeTable(1.8, 5.35); tvWall(4.4, 6.3); deskAt(3.3, 7.05); buildDining(2.0, 2.15);
  } else if (LAY === 6) {   // острів по центру: їмо за островом, лаунж до вікон
    kitchenIsland(); rugAt(0.6, 4.1, 3.4, 6.7); sofaN(0.9, 4.3, 3.0, 5.2); coffeeTable(1.95, 5.7); tvWall(3.6, 5.2);
  } else {                  // Г-кухня з півостровом, їдальня біля вікна
    peninsulaG(); rugAt(0.7, 3.8, 3.4, 6.3); buildSofa(0.02, 3.75, 0.9, 6.0, false); coffeeTable(1.7, 4.85); tvWall(4.0, 5.6); buildDining(2.6, 6.4);
  }
  // floor lamp in a free window corner, per arrangement
  const LAMP = [[3.76, 4.1], [0.45, 6.95], [3.5, 7.0], [2.05, 7.25], [2.0, 6.9], [0.45, 6.95], [2.0, 6.95], [3.6, 6.9]];
  const [lx, lz] = LAMP[LAY] || [0.45, 6.95];
  cyl(lx, lz, 0.14, 0.16, 0, 0.03, metal); cyl(lx, lz, 0.012, 0.012, 0.03, 1.5, metal);
  const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.28, 24, 1, true), mat(S.shade, 0.8)); fl.material.side = THREE.DoubleSide; fl.position.set(lx, 1.6, lz); g.add(fl);
  ball(lx, 1.6, lz, 0.045, spot('floor', 'Торшер', lx, 1.62, lz, 1.7, { up: 0.3 }));
  // curtains by the living window and bedroom window
  // curtains: cloth gathered in folds, hanging from a thin rod
  const curtainMat = surface(new THREE.MeshStandardMaterial({ color: S.textile, roughness: 1, side: THREE.DoubleSide }), 'cloth', 0.5);
  const curtain = (x, z1, w) => {
    const hgt = P.height - 0.12, geo = new THREE.PlaneGeometry(w, hgt, 72, 1), pos = geo.attributes.position, folds = Math.max(3, Math.round(w / 0.085));
    for (let i = 0; i < pos.count; i++) { const u = pos.getX(i) / w + 0.5; pos.setZ(i, Math.sin(u * Math.PI * 2 * folds) * 0.03 + Math.sin(u * 9.4 + x) * 0.012); }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, curtainMat); m.position.set(x, 0.02 + hgt / 2, z1 + 0.05); m.castShadow = true; m.receiveShadow = true;
    m.userData.wallLike = true; m.userData.y1 = 0.02; m.userData.h = hgt; g.add(m);
  };
  const rod = (x1, x2) => { box(x1, D - 0.225, x2, D - 0.205, P.height - 0.1, P.height - 0.08, metal).userData.wallLike = true; };
  curtain(0.85, D - 0.26, 0.42); curtain(3.15, D - 0.26, 0.42); rod(0.55, 3.45);
  curtain(4.5, D - 0.26, 0.34); curtain(6.8, D - 0.26, 0.34); rod(4.28, 7.05);
  curtain(7.6, D - 0.26, 0.34); curtain(9.9, D - 0.26, 0.42); rod(7.4, 10.18);
  // tiled splash-back between the worktop and the upper cabinets
  box(0, 0.001, KX, 0.012, 0.9, 1.45, mat(S.id === 'loft' ? 0x3a3c40 : S.id === 'lviv' ? 0xe9e4d6 : 0xf3f1ec, 0.18));
  { // LED strip in an aluminium profile with a frosted cover, along the front of the wall cupboards; it stops at the hood
    const al = mat(0xc2c7cc, 0.35, 0.8), glow = spot('led', 'Підсвітка стільниці', 1.95, 0.98, 1.25, 0.5, { chip: [1.95, 1.2, 0.42], size: 0.1, auto: true, line: STRIP.map(([a, b]) => [a, b, STRIP_Y - 0.004, STRIP_Z]), lit: 0xfffaf0 });
    for (const [a, b] of STRIP) { box(a, STRIP_Z - 0.011, b, STRIP_Z + 0.011, STRIP_Y + 0.004, 1.4505, al); const q = box(a + 0.003, STRIP_Z - 0.0085, b - 0.003, STRIP_Z + 0.0085, STRIP_Y - 0.002, STRIP_Y + 0.005, glow); q.castShadow = false; }
  }
  // посуд на стільниці: дошка, чайник, миска з фруктами
  const brd = box(3.22, 0.14, 3.68, 0.46, 0.905, 0.925, mat(0x8a6a48, 0.7)); brd.rotation.y = 0.12;
  cyl(3.85, 0.27, 0.1, 0.12, 0.9, 1.08, mat(S.id === 'loft' ? 0x2b2d30 : 0xd8d2c6, 0.35, 0.4)); ball(3.85, 1.1, 0.27, 0.04, metal);
  cyl(2.2, 0.3, 0.16, 0.1, 0.9, 0.99, mat(S.counter, 0.5));
  for (const [fx, fz] of [[2.13, 0.26], [2.27, 0.31], [2.2, 0.37]]) ball(fx, 1.0, fz, 0.05, mat(0xd98f3c, 0.6));
  // pictures: an abstract print for each room in the colours of the style
  const hex = v => '#' + v.toString(16).padStart(6, '0');
  const art = (cx, cy, cz, w, h, face, seed) => { // face +1: hangs on a wall at x = cx and looks along +X; −1: looks along −X
    if (!hooks.canvasTex) return;
    const tex = hooks.canvasTex(256, Math.round(256 * h / w), (c, cw, ch) => {
      let q = seed; const r = () => (q = (q * 16807) % 2147483647) / 2147483647;
      const pal = [S.cushion, S.sofa, S.wood, S.accent.bedroom, S.throw].map(hex);
      c.fillStyle = hex(S.id === 'loft' ? 0xd8d6d0 : 0xf4f0e6); c.fillRect(0, 0, cw, ch);
      for (let i = 0; i < 5; i++) {
        c.globalAlpha = 0.82; c.fillStyle = pal[(i + seed) % pal.length]; c.beginPath();
        const px = cw * (0.18 + r() * 0.64), py = ch * (0.3 + r() * 0.45), pr = ch * (0.16 + r() * 0.22);
        if (i % 2) c.arc(px, py, pr, Math.PI, Math.PI * 2); else c.ellipse(px, py, pr * 1.2, pr * 0.75, r() * 3, 0, 7);
        c.fill();
      }
      c.globalAlpha = 1; c.strokeStyle = '#26282b'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(cw * 0.08, ch * 0.78); c.bezierCurveTo(cw * 0.35, ch * 0.5, cw * 0.6, ch * 0.95, cw * 0.93, ch * 0.62); c.stroke();
      c.fillStyle = hex(S.cushion); c.beginPath(); c.arc(cw * 0.78, ch * 0.24, ch * 0.07, 0, 7); c.fill();
    }, 1, 1);
    const pm = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }); pm.userData.own = true;
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(w, h), pm); pic.position.set(cx + face * 0.024, cy, cz); pic.rotation.y = face * Math.PI / 2; pic.userData.hideLow = true; g.add(pic);
    const fr = box(Math.min(cx, cx + face * 0.022), cz - w / 2 - 0.025, Math.max(cx, cx + face * 0.022), cz + w / 2 + 0.025, cy - h / 2 - 0.025, cy + h / 2 + 0.025, S.classic ? mat(S.metal, 0.35, 0.8) : S.id === 'loft' ? metal : wood);
    fr.userData.hideLow = true; fr.castShadow = false;
  };
  if (east) art(4.037, 1.62, 5.45, 1.35, 0.85, -1, 5); else art(0.013, 1.62, 5.35, 1.35, 0.85, 1, 5);
  art(4.192, 1.6, 5.2, 0.7, 0.95, 1, 9);
  art(W - 0.013, 1.9, 5.6, 1.1, 0.6, -1, 13);

  // ---- room (study / guest): daybed, desk at the window, bookcase ----
  { // sofa bed 192 × 83 × 83 cm, seat at 41
    const z1 = 4.25, z2 = 6.17, x1 = 4.2, x2 = 5.03, m = textile; box(x1, z1, x2, z2, 0.05, 0.27, m, true);
    for (const [a, b] of [[z1 + 0.11, (z1 + z2) / 2 - 0.004], [(z1 + z2) / 2 + 0.004, z2 - 0.11]]) { box(x1 + 0.2, a, x2 + 0.005, b, 0.27, 0.41, m); box(x1 + 0.08, a, x1 + 0.27, b, 0.4, 0.83, m); }
    box(x1, z1, x1 + 0.1, z2, 0.05, 0.76, m); box(x1, z1, x2 - 0.02, z1 + 0.11, 0.05, 0.58, m); box(x1, z2 - 0.11, x2 - 0.02, z2, 0.05, 0.58, m);
  }
  pillow(4.57, 0.62, 4.62, 0.46, 0.46, 0.17, cush, 0, -1.2, 0, 3); pillow(4.57, 0.62, 5.8, 0.46, 0.46, 0.17, cush, 0, -1.2, 0, 6);
  // two workplaces side by side along the right wall: daylight comes from the side, the socket is between the desks
  const workplace = (z1, z2, seed) => {
    const x1 = 6.56, x2 = 7.16, zc = (z1 + z2) / 2, dark = mat(0x17181b, 0.45, 0.1), scr = mat(0x0b0c0f, 0.12, 0.2), grey = mat(0xb9bec4, 0.3, 0.8), cz = zc, cx = 6.24;
    box(x1, z1, x2, z2, 0.715, 0.745, wood, true);
    for (const z of [z1 + 0.1, z2 - 0.1]) { box(x1 + 0.08, z - 0.03, x2 - 0.06, z + 0.03, 0, 0.03, metal); box(6.76, z - 0.035, 6.86, z + 0.035, 0.03, 0.69, metal); box(x1 + 0.1, z - 0.025, x2 - 0.08, z + 0.025, 0.685, 0.715, metal); }
    box(7.09, z1 + 0.14, 7.11, z2 - 0.14, 0.5, 0.69, metal); // back panel, hides the cables
    // 27-inch monitor on a stand, facing the sitter
    box(6.985, zc - 0.305, 7.01, zc + 0.305, 0.9, 1.26, dark); box(6.981, zc - 0.297, 6.986, zc + 0.297, 0.912, 1.252, scr);
    box(7.01, zc - 0.03, 7.03, zc + 0.03, 0.76, 1.1, grey); box(6.9, zc - 0.11, 7.08, zc + 0.11, 0.745, 0.753, grey);
    // desk mat, keyboard with rows of keys, mouse, mug, notebook
    box(6.575, zc - 0.36, 6.845, zc + 0.36, 0.745, 0.748, mat(S.id === 'loft' ? 0x3a3c40 : 0x8f8a80, 0.9)); box(6.62, zc - 0.3, 6.74, zc + 0.06, 0.748, 0.76, mat(0xd9dadc, 0.5));
    const key = mat(0xf4f4f2, 0.6); for (let r = 0; r < 4; r++) for (let k = 0; k < 13; k++) box(6.63 + r * 0.026, zc - 0.29 + k * 0.0262, 6.652 + r * 0.026, zc - 0.268 + k * 0.0262, 0.76, 0.765, key);
    { const ms = ball(6.68, 0.752, zc + 0.19, 0.03, mat(0xf4f4f2, 0.4)); ms.scale.set(1.75, 0.9, 1); }
    cyl(6.76, z1 + 0.16, 0.04, 0.035, 0.745, 0.835, mat(seed ? S.cushion : 0xe9e6df, 0.35), 24);
    const nb = box(6.64, z2 - 0.29, 6.84, z2 - 0.15, 0.745, 0.758, mat(seed ? 0x2e3f5c : 0x3a3a3a, 0.7)); nb.rotation.y = 0.12;
    // lamp: base, two arms, a shade over the desk
    const lz = seed ? z2 - 0.12 : z1 + 0.12; cyl(7.03, lz, 0.075, 0.08, 0.745, 0.765, metal, 28); cyl(7.03, lz, 0.007, 0.007, 0.76, 1.15, metal, 10);
    { const arm = add(new THREE.CylinderGeometry(0.007, 0.007, 0.34, 10), metal, 6.875, 1.19, lz, 0, 0, 1.33); arm.castShadow = true; }
    { const sh = add(new THREE.CylinderGeometry(0.03, 0.075, 0.09, 28, 1, true), metal, 6.71, 1.2, lz); sh.material.side = THREE.DoubleSide; ball(6.71, 1.175, lz, 0.026, spot(seed ? 'desk2' : 'desk1', seed ? 'Лампа, стіл 2' : 'Лампа, стіл 1', 6.71, 1.13, lz, 0.9, { up: 0.24, size: 0.1 })); }
    // office chair: five-star base on castors, gas lift, padded seat, curved back, armrests; turned a little
    const ch = new THREE.Group(); ch.position.set(cx, 0, cz + (seed ? 0.04 : -0.05)); ch.rotation.y = seed ? 0.35 : -0.2; g.add(ch);
    const put = (geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); q.rotation.set(rx, ry, rz); q.castShadow = q.receiveShadow = true; ch.add(q); };
    for (let k = 0; k < 5; k++) { const a = k * Math.PI * 0.4 + 0.3, c = Math.cos(a), s2 = Math.sin(a); put(rbox(0.29, 0.028, 0.045, 0.01), dark, c * 0.15, 0.085, s2 * 0.15, 0, -a, 0.09); put(new THREE.CylinderGeometry(0.027, 0.027, 0.04, 16), dark, c * 0.29, 0.027, s2 * 0.29, Math.PI / 2, 0, a); }
    put(new THREE.CylinderGeometry(0.024, 0.03, 0.32, 18), grey, 0, 0.26, 0); put(rbox(0.24, 0.04, 0.2, 0.01), dark, 0, 0.425, 0);
    const pad = S.id === 'jysk' ? mat(0x26282c, 0.95) : seed ? cush : fabric; put(rbox(0.49, 0.085, 0.5, 0.038), pad, 0.01, 0.485, 0);
    { const bg = new THREE.PlaneGeometry(0.46, 0.6, 16, 12), bp = bg.attributes.position; for (let i = 0; i < bp.count; i++) { const u = bp.getX(i), v = bp.getY(i); bp.setX(i, u * (1 - 0.16 * Math.max(0, v / 0.3) ** 2)); bp.setZ(i, u * u * 0.55 + Math.sin((v + 0.3) * 5.2) * 0.028); } bg.computeVertexNormals();
      for (const [dx, m] of [[0, pad], [-0.022, dark]]) { m.side = THREE.DoubleSide; put(bg, m, -0.235 + dx, 0.86, 0, 0, Math.PI / 2, 0); } }
    put(rbox(0.03, 0.36, 0.06, 0.01), dark, -0.262, 0.6, 0);
    if (S.id === 'jysk') { put(rbox(0.05, 0.13, 0.28, 0.024), pad, -0.225, 1.26, 0, 0, 0, 0.06); put(rbox(0.018, 0.16, 0.03, 0.006), dark, -0.245, 1.17, 0); put(rbox(0.03, 0.11, 0.32, 0.014), dark, -0.2, 0.7, 0); } // headrest and lumbar support
    for (const s2 of [-1, 1]) { put(rbox(0.035, 0.2, 0.03, 0.01), dark, -0.02, 0.57, s2 * 0.275); put(rbox(0.25, 0.03, 0.075, 0.012), dark, 0.02, 0.68, s2 * 0.275); }
    solids.push([cx - 0.24, cz - 0.24, cx + 0.24, cz + 0.24, 2]);
  };
  workplace(4.0, 5.2, 0); workplace(5.4, 6.6, 1);
  box(4.19, 3.15, 4.55, 3.95, 0, 2.1, wood, true);
  const r = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const bookCols = [0x8c3b34, 0x2e3f5c, 0xc9a14a, 0x5d7d6c, 0xe7dcc8, 0x3a3a3a];
  for (let shelf = 0; shelf < 5; shelf++) {
    const y = 0.05 + shelf * 0.41; box(4.2, 3.17, 4.55, 3.93, y, y + 0.02, mat(S.wood, 0.6));
    let z = 3.2; while (z < 3.85) { const t = 0.03 + r() * 0.04, hh = 0.22 + r() * 0.1; box(4.25, z, 4.5, z + t, y + 0.02, y + 0.02 + hh, mat(bookCols[(r() * 6) | 0], 0.8)); z += t + 0.005; }
  }
  box(4.6, 4.0, 6.3, 6.4, 0.002, 0.012, mat(S.rug2, 1));

  // ---- bedroom: bed against the right wall, nightstands, wardrobe, rug ----
  const bx2 = W - 0.01, bx1 = bx2 - 2.05, bz1 = 4.775, bz2 = 6.425;
  box(bx1, bz1, bx2, bz2, 0, 0.36, S.id === 'loft' ? mat(S.bed, 0.8) : wood, true); for (const z of [bz1 + 0.42, bz2 - 0.42]) box(bx1 - 0.004, z - 0.36, bx1 + 0.012, z + 0.36, 0.05, 0.27, wood);
  box(bx1 + 0.04, bz1 + 0.04, bx2 - 0.05, bz2 - 0.04, 0.34, 0.56, white);
  add(coverGeo(bx1 + 0.03, bz1 + 0.03, bx2 - 0.62, bz2 - 0.03, 0.57, 0.3, 0.075, 4), cotton(S.duvet));
  { const th = mat(S.throw, 0.95); th.side = THREE.DoubleSide; add(coverGeo(bx1 + 0.12, bz1 + 0.01, bx1 + 0.62, bz2 - 0.01, 0.648, 0.26, 0.02, 9, { z0: 1, z1: 1 }), th); }
  for (const [pz, sd] of [[bz1 + 0.42, 2], [bz2 - 0.42, 7]]) { pillow(bx2 - 0.3, 0.72, pz, 0.48, 0.68, 0.19, cotton(0xfafafa), 0, -0.45, 0, sd); pillow(bx2 - 0.5, 0.67, pz, 0.46, 0.66, 0.17, cotton(S.duvet), 0, -0.25, 0, sd + 3); }
  box(bx2 - 0.05, bz1, bx2, bz2, 0, 0.91, S.id === 'loft' ? mat(S.bed, 0.8) : wood); box(bx2 - 0.12, bz1 + 0.04, bx2 - 0.045, bz2 - 0.04, 0.5, 1.02, mat(S.classic ? S.sofa : S.textile, 0.95)); // soft pad over the headboard
  for (const [z, id, nm] of [[bz1 - 0.44, 'bedL', 'Лампа біля ліжка'], [bz2 + 0.03, 'bedR', 'Лампа біля ліжка']]) {
    box(bx2 - 0.48, z, bx2 - 0.005, z + 0.41, 0, 0.56, wood, true); for (const y of [0.05, 0.3]) { box(bx2 - 0.494, z + 0.012, bx2 - 0.48, z + 0.398, y, y + 0.235, wood); box(bx2 - 0.508, z + 0.14, bx2 - 0.494, z + 0.27, y + 0.17, y + 0.18, metal); }
    const lx = bx2 - 0.24, lz = z + 0.2; cyl(lx, lz, 0.055, 0.06, 0.56, 0.575, metal, 28); cyl(lx, lz, 0.009, 0.009, 0.575, 0.8, metal, 10);
    const sh = add(new THREE.CylinderGeometry(0.085, 0.115, 0.15, 40, 1, true), mat(S.shade, 0.6), lx, 0.85, lz); sh.material.side = THREE.DoubleSide; ball(lx, 0.85, lz, 0.03, spot(id, nm, lx, 0.87, lz, 1, { up: 0.22 }));
    box(lx - 0.16, lz + 0.09, lx - 0.02, lz + 0.18, 0.56, 0.58, mat(0x5d7d6c, 0.7));
  }
  box(7.8, 4.3, 9.6, 7.0, 0.002, 0.012, mat(S.rug, 1));
  // wardrobe along the wall by the door (right of the switch, under the AC outlet) — the left side of the room stays a free path to the balcony
  box(8.52, 2.96, W - 0.01, 3.56, 0, 2.25, mat(S.id === 'scandi' ? 0xf4f2ec : S.id === 'loft' ? 0x26282b : S.id === 'lviv' ? 0xf4efe6 : 0xd9cbb5, 0.6), true);
  for (const x of [9.11, 9.7]) box(x - 0.003, 3.56, x + 0.003, 3.57, 0.05, 2.2, mat(0x333333, 0.6));
  for (const x of [9.0, 9.22, 9.59, 9.81]) box(x - 0.008, 3.57, x + 0.008, 3.6, 0.95, 1.35, mat(0xb9bec4, 0.25, 0.9)); // handles

  // ---- hall: wardrobe, bench, round mirror ----
  if (!P.closet) {
    box(4.35, 0.01, 5.95, 0.6, 0, 2.5, mat(S.id === 'loft' ? 0x26282b : S.upper, 0.55), true);
    for (const x of [4.75, 5.15, 5.55]) box(x - 0.003, 0.6, x + 0.003, 0.61, 0.05, 2.45, mat(0x333333, 0.6));
  } else { // walk-in wardrobe: an open system along the back wall and the left wall
    const C = P.closet, carc = mat(S.id === 'loft' ? 0x26282b : S.id === 'lviv' ? 0xf4efe6 : S.upper, 0.55), rail = mat(0xb9bec4, 0.25, 0.9);
    const clothes = [S.sofa, S.textile, S.throw, S.cushion, S.duvet, 0x2e3440, 0xd9d4ca, 0x7a8a9a].map(c => mat(c, 0.95));
    let q = 3; const r2 = () => (q = (q * 16807) % 2147483647) / 2147483647;
    // back wall (z = 0): two hanging sections and a column of shelves, kept clear of the door's swing
    const bx1 = C.x1 + 0.02, bx2 = C.x2 - 0.62, bd = 0.56; // the last 60 cm stay free: that is where the door swings
    for (const x of [bx1, (bx1 + bx2) / 2 - 0.25, (bx1 + bx2) / 2 + 0.25, bx2 - 0.02]) box(x - 0.01, 0.01, x + 0.01, bd, 0, 2.3, carc, true);
    box(bx1, 0.01, bx2, bd, 2.28, 2.3, carc); box(bx1, 0.01, bx2, bd, 0, 0.06, carc);
    for (const [a, b] of [[bx1 + 0.01, (bx1 + bx2) / 2 - 0.26], [(bx1 + bx2) / 2 + 0.26, bx2 - 0.03]]) {
      box(a, 0.01, b, bd, 1.9, 1.92, carc); box(a, bd / 2 - 0.01, b, bd / 2 + 0.01, 1.78, 1.8, rail); // shelf + rail
      for (let x = a + 0.05; x < b - 0.04; x += 0.045 + r2() * 0.03) { const len = 0.65 + r2() * 0.35; box(x - 0.012, 0.07, x + 0.012, bd - 0.05, 1.78 - len, 1.77, clothes[(r2() * clothes.length) | 0]); }
      box(a + 0.02, 0.05, b - 0.02, bd - 0.05, 0.12, 0.14, carc); // shoe shelf
      for (let x = a + 0.1; x < b - 0.1; x += 0.22) box(x - 0.08, 0.1, x + 0.08, 0.36, 0.14, 0.24, clothes[5]);
    }
    for (let y = 0.4; y < 2.2; y += 0.36) box((bx1 + bx2) / 2 - 0.25, 0.01, (bx1 + bx2) / 2 + 0.25, bd, y, y + 0.02, carc); // middle shelves
    for (let y = 0.42; y < 2.2; y += 0.36) box((bx1 + bx2) / 2 - 0.2, 0.08, (bx1 + bx2) / 2 + 0.2, bd - 0.08, y, y + 0.18, clothes[(r2() * 4) | 0]); // folded things
    // left wall: shelves for boxes and bags
    const lx2 = C.x1 + 0.42, lz1 = bd + 0.02, lz2 = C.z2 - 0.02;
    box(C.x1 + 0.01, lz1, lx2, lz1 + 0.02, 0, 2.3, carc, true); box(C.x1 + 0.01, lz2 - 0.02, lx2, lz2, 0, 2.3, carc, true);
    for (let y = 0.05; y < 2.35; y += 0.45) box(C.x1 + 0.01, lz1, lx2, lz2, y, y + 0.02, carc, true);
    for (let y = 0.07; y < 2.2; y += 0.45) for (let z = lz1 + 0.06; z < lz2 - 0.3; z += 0.36) if (r2() > 0.25) box(C.x1 + 0.05, z, lx2 - 0.04, z + 0.3, y, y + 0.2 + r2() * 0.12, mat([0xd9c8a8, 0xe8e4dc, S.cushion, 0x9aa0a6][(r2() * 4) | 0], 0.85));
    // hooks for bags in the free corner by the door
    box(C.x2 - 0.5, 0.002, C.x2 - 0.08, 0.02, 1.62, 1.7, wood); for (const x of [C.x2 - 0.44, C.x2 - 0.29, C.x2 - 0.14]) box(x - 0.008, 0.02, x + 0.008, 0.07, 1.64, 1.66, metal);
  }
  box(7.23, 0.02, 7.57, 0.36, 0.0, 0.42, wood, true); box(7.24, 0.03, 7.56, 0.35, 0.42, 0.47, textile); // bench, clear of the toilet door when it is wide open
  const mirror = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.02, 40), new THREE.MeshBasicMaterial({ color: 0xe4e8ea }));
  mirror.rotation.x = Math.PI / 2; mirror.position.set(7.01, 1.55, 2.818); mirror.scale.set(0.78, 1, 0.78); mirror.name = 'mirror'; mirror.userData.keep = true; mirror.material.userData = { own: true, mirror: true }; g.add(mirror); // between the two room doors, facing the entrance
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.015, 8, 40), metal); ring.position.copy(mirror.position); ring.position.z -= 0.005; ring.scale.set(0.78, 0.78, 1); g.add(ring);

  // ---- bathroom and toilet: tiled walls up to the ceiling, one accent wall in each ----
  {
    const T = { scandi: [0xe4e1da, 0x86a094], japandi: [0xddd0bb, 0x7f8562], loft: [0x8b8d8f, 0x2f3236], lviv: [0xeae4d6, 0x2f5a48], avtor: [0xe6dccb, 0x9c5836] }[S.id] || [0xe4e1da, 0x86a094];
    const main = tileMat('slab', T[0]), acc = tileMat('stick', T[1]), HH = P.height, off = 0.004;
    const tiled = (ax, at, a, b, y1, y2, face, m) => { // ax 'x': wall along X at z = at; face — which way it looks
      const geo = new THREE.PlaneGeometry(b - a, y2 - y1), uv = geo.attributes.uv, p = geo.attributes.position, mid = (a + b) / 2, ym = (y1 + y2) / 2; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) + mid - a, p.getY(i) + ym);
      const q = new THREE.Mesh(geo, m); if (ax === 'x') { q.position.set(mid, ym, at + face * off); q.rotation.y = face > 0 ? 0 : Math.PI; } else { q.position.set(at + face * off, ym, mid); q.rotation.y = face * Math.PI / 2; }
      q.receiveShadow = true; q.userData.wallLike = true; q.userData.y1 = y1; q.userData.h = y2 - y1; g.add(q);
    };
    const X = 8.59, W2 = W;
    tiled('x', 1.12, X, W2, 0, HH, 1, main); tiled('x', 2.83, X, W2, 0, HH, -1, acc); tiled('z', W2, 1.12, 2.83, 0, HH, -1, main);
    tiled('z', X, 1.12, 1.68, 0, HH, 1, main); tiled('z', X, 2.5, 2.83, 0, HH, 1, main); tiled('z', X, 1.68, 2.5, 2.17, HH, 1, main);
    tiled('x', 0, X, W2, 0, HH, 1, main); tiled('x', 1.0, X, 9.1, 0, HH, -1, main); tiled('x', 0.81, 9.1, W2, 0, HH, -1, main); tiled('z', 9.1, 0.81, 1.0, 0, HH, -1, main); tiled('z', W2, 0, 0.81, 0, HH, -1, acc); tiled('z', X, 0, 0.19, 0, HH, 1, main); tiled('z', X, 0.19, 0.97, 2.17, HH, 1, main);
    // mirror over the basin, shower on the bath, glass screen, towel warmer with a towel, paper holder
    const ch = S.id === 'loft' ? mat(0x17181b, 0.4, 0.5) : S.classic || S.id === 'avtor' ? mat(0xb8914a, 0.28, 0.85) : mat(0xc4c9cd, 0.14, 0.95), mir = new THREE.MeshStandardMaterial({ color: 0xd4dce0, roughness: 0.03, metalness: 0.95 });
    add(rbox(0.6, 0.8, 0.02, 0.008), mir, 9.12, 1.5, 2.812); add(rbox(0.62, 0.82, 0.012, 0.006), ch, 9.12, 1.5, 2.82);
    const sx = 9.9, sz = 1.13; cyl(sx, sz + 0.05, 0.011, 0.011, 1.02, 2.12, ch, 16); add(new THREE.CylinderGeometry(0.011, 0.011, 0.36, 16), ch, sx, 2.12, sz + 0.22, Math.PI / 2); cyl(sx, sz + 0.4, 0.125, 0.125, 2.085, 2.095, ch, 48); cyl(sx, sz + 0.4, 0.012, 0.02, 2.095, 2.125, ch, 16);
    add(new THREE.CylinderGeometry(0.02, 0.02, 0.27, 20), ch, sx, 1.02, sz + 0.06, 0, 0, Math.PI / 2); add(new THREE.CylinderGeometry(0.011, 0.011, 0.13, 14), ch, sx, 0.985, sz + 0.13, 1.25); add(new THREE.CylinderGeometry(0.035, 0.022, 0.03, 28), ch, sx + 0.09, 1.55, sz + 0.09, 1.1); add(new THREE.CylinderGeometry(0.01, 0.01, 0.2, 12), ch, sx + 0.09, 1.46, sz + 0.075, 0.12);
    const gl = new THREE.MeshStandardMaterial({ color: 0xdfeeee, transparent: true, opacity: 0.2, roughness: 0.03, depthWrite: false }); { const q = add(new THREE.BoxGeometry(0.008, 1.45, 0.82), gl, 9.54, 1.285, 1.545); q.castShadow = false; } cyl(9.54, 1.955, 0.008, 0.008, 0.56, 2.01, ch, 12);
    for (const z of [1.3, 1.62]) cyl(X + 0.07, z, 0.011, 0.011, 1.0, 1.75, ch, 14); for (let i = 0; i < 7; i++) add(new THREE.CylinderGeometry(0.008, 0.008, 0.32, 12), ch, X + 0.07, 1.05 + i * 0.105, 1.46, Math.PI / 2);
    add(rbox(0.035, 0.42, 0.24, 0.012), mat(S.cushion, 0.95), X + 0.085, 1.48, 1.46);
    add(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 28), mat(0xf6f5f1, 0.92), 9.55, 0.72, 0.755, 0, 0, Math.PI / 2); add(new THREE.CylinderGeometry(0.007, 0.007, 0.15, 10), ch, 9.55, 0.72, 0.755, 0, 0, Math.PI / 2);
  }

  // ---- plants ----
  const leaf = mat(0x4f7a4a, 0.42), leaf2 = mat(0x3f6a3d, 0.42);
  const plant = (x, z, h) => {
    cyl(x, z, 0.16, 0.12, 0, 0.32, mat(S.id === 'loft' ? 0x2b2d30 : S.classic ? 0xb8914a : 0xe9e2d4, 0.7));
    cyl(x, z, 0.145, 0.145, 0.27, 0.3, mat(0x3b2a1e, 0.89), 24); leaf.side = leaf2.side = THREE.DoubleSide;
    const n = Math.round(30 * h) + 8;
    for (let st = 0; st < 3; st++) { const a = st * 2.1 + x; const q = add(new THREE.CylinderGeometry(0.007, 0.012, h * 0.95, 8), mat(0x5a4632, 0.85), x + Math.cos(a) * 0.05, 0.28 + h * 0.46, z + Math.sin(a) * 0.05, Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12); q.receiveShadow = true; }
    for (let i = 0; i < n; i++) { const a = i * 2.39996, t = (i + 0.5) / n, rr = 0.03 + 0.09 * t; add(leafGeo(0.2 + 0.09 * Math.sin(i * 1.7) + 0.05 * (1 - t), 0.105, 0.55 + 0.3 * (1 - t)), i % 2 ? leaf : leaf2, x + Math.cos(a) * rr, 0.42 + h * 0.85 * t, z - Math.sin(a) * rr, 0, a, 0.25 + 0.75 * t); }
    solids.push([x - 0.2, z - 0.2, x + 0.2, z + 0.2, 2]);
  };
  if (LAY === 0) plant(0.27, 4.2, 0.95); else plant(0.4, 7.35, 1.0); if (S.plants > 1) plant(9.95, 7.3, 0.8); if (S.plants > 2) plant(4.6, 7.05, 0.7);
  return g;
}
