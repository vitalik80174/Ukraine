// Surface detail: woven cloth, wood grain and plaster as small tiling maps (colour + normal), laid on by position,
// plus softer shapes (pillows, bedding, leaves) than plain boxes.
import * as THREE from 'three';

const rnd = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function tex(c, srgb, ru, rv) {
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(ru, rv); t.anisotropy = 8;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; return t;
}
/** Normal map from a height picture (its brightness), wrapping at the edges. */
export function normalCanvas(src, k) {
  const w = src.width, h = src.height, d = src.getContext('2d').getImageData(0, 0, w, h).data, c = canvas(w, h), g = c.getContext('2d'), o = g.createImageData(w, h);
  const H = new Float32Array(w * h); for (let i = 0; i < w * h; i++) H[i] = (d[i * 4] * 0.3 + d[i * 4 + 1] * 0.6 + d[i * 4 + 2] * 0.1) / 255;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (H[y * w + (x + w - 1) % w] - H[y * w + (x + 1) % w]) * k, dy = (H[((y + 1) % h) * w + x] - H[((y + h - 1) % h) * w + x]) * k;
    const l = Math.hypot(dx, dy, 1), i = (y * w + x) * 4;
    o.data[i] = (dx / l * 0.5 + 0.5) * 255; o.data[i + 1] = (dy / l * 0.5 + 0.5) * 255; o.data[i + 2] = (1 / l * 0.5 + 0.5) * 255; o.data[i + 3] = 255;
  }
  g.putImageData(o, 0, 0); return c;
}
const makers = {
  // coarse basket weave with slubs; one tile = 16 cm
  cloth() {
    const n = 512, c = canvas(n, n), g = c.getContext('2d'), im = g.createImageData(n, n), r = rnd(17), T = 32, p = n / T;
    const wa = Array.from({ length: T }, () => 0.86 + r() * 0.14), we = Array.from({ length: T }, () => 0.86 + r() * 0.14);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const i = x / p | 0, j = y / p | 0, u = x / p - i - 0.5, v = y / p - j - 0.5, over = (i + j) % 2;
      const across = over ? u : v, along = over ? v : u, prof = Math.sqrt(Math.max(0, 1 - across * across * 3.6)) * (0.78 + 0.22 * Math.cos(along * Math.PI));
      const f = 0.93 + 0.07 * Math.sin((over ? y : x) * 1.9 + (over ? x : y) * 0.9), q = 255 * Math.min(1, (0.5 + 0.5 * prof) * (over ? wa[i] : we[j]) * f + (r() - 0.5) * 0.05), k = (y * n + x) * 4;
      im.data[k] = im.data[k + 1] = im.data[k + 2] = q; im.data[k + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    // the colour map keeps only part of the contrast, so the cloth keeps its own colour
    const m = canvas(n, n), mg = m.getContext('2d'); mg.drawImage(c, 0, 0); mg.globalAlpha = 0.55; mg.fillStyle = '#fff'; mg.fillRect(0, 0, n, n);
    return { map: tex(m, true, 6.25, 6.25), normalMap: tex(normalCanvas(c, 2.6), false, 6.25, 6.25) };
  },
  // smooth cotton: only a hint of thread and soft creases; one tile = 70 cm
  cotton() {
    const n = 512, c = canvas(n, n), g = c.getContext('2d'), r = rnd(29); g.fillStyle = '#999'; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 46; i++) { const x = r() * n, y = r() * n, a = r() * 6.3, L = 50 + r() * 130, li = r() > 0.5;
      for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { g.save(); g.translate(x + ox, y + oy); g.rotate(a); const gr = g.createLinearGradient(0, -16, 0, 16); const col = li ? '255,255,255' : '0,0,0'; gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(0.5, `rgba(${col},.10)`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, L, 16, 0, 0, 7); g.fill(); g.restore(); } }
    return { normalMap: tex(normalCanvas(c, 9), false, 1.43, 1.43) };
  },
  // straight grain with long fibres and pores; one tile = 1,6 m along the grain × 0,4 m across
  wood() {
    const w = 2048, h = 512, c = canvas(w, h), g = c.getContext('2d'), r = rnd(31); g.fillStyle = '#f4efe8'; g.fillRect(0, 0, w, h);
    const line = (y, a, lw, col, amp, ph) => { g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = lw; for (const o of [-h, 0, h]) { g.beginPath(); for (let x = 0; x <= w; x += 32) { const yy = y + o + Math.sin(x / w * Math.PI * 2 + ph) * amp + Math.sin(x / w * Math.PI * 6 + ph * 2) * amp * 0.3; x ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); } };
    for (let i = 0; i < 26; i++) line(r() * h, 0.05 + r() * 0.07, 6 + r() * 18, r() > 0.4 ? '#7a5534' : '#fff', 5 + r() * 9, r() * 6);
    for (let i = 0; i < 230; i++) line(r() * h, 0.06 + r() * 0.16, 0.7 + r() * 1.5, '#5d3b1f', 5 + r() * 9, r() * 6);
    g.fillStyle = '#4a2d16'; for (let i = 0; i < 5200; i++) { g.globalAlpha = 0.12 + r() * 0.26; g.fillRect(r() * w, r() * h, 6 + r() * 26, 1); }
    g.globalAlpha = 1; return { map: tex(c, true, 0.625, 2.5), normalMap: tex(normalCanvas(c, 1.5), false, 0.625, 2.5) };
  },
  // roller-painted wall; one tile = 45 cm
  plaster() {
    const n = 512, c = canvas(n, n), g = c.getContext('2d'), r = rnd(43); g.fillStyle = '#808080'; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 8200; i++) { const x = r() * n, y = r() * n, s = 1.2 + r() * 3; g.globalAlpha = 0.12; g.fillStyle = r() > 0.5 ? '#fff' : '#000'; for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { if (x + ox < -9 || x + ox > n + 9 || y + oy < -9 || y + oy > n + 9) continue; g.beginPath(); g.ellipse(x + ox, y + oy, s, s * 0.8, r() * 3, 0, 7); g.fill(); } }
    g.globalAlpha = 1; return { normalMap: tex(normalCanvas(c, 0.9), false, 2.2, 2.2) };
  }
};
/** Wall tiles as a finished material: 'slab' — 60 × 120 cm stone look, 'stick' — narrow upright 2 × 15 cm sticks. Texture coordinates are in metres. */
const tileMade = {};
export function tileMat(kind, color) {
  const id = kind + color; if (tileMade[id]) return tileMade[id];
  const n = 1024, size = kind === 'slab' ? 1.2 : 0.32, h = canvas(n, n), g = h.getContext('2d'), c = canvas(n, n), k = c.getContext('2d'), r = rnd(kind === 'slab' ? 77 : 91), col = new THREE.Color(color), css = l => { const q = col.clone(); q.offsetHSL(0, 0, l); return '#' + q.getHexString(); };
  if (kind === 'slab') {
    k.fillStyle = css(0); k.fillRect(0, 0, n, n);
    for (let t = 0; t < 2; t++) { k.save(); k.beginPath(); k.rect(0, t * n / 2, n, n / 2); k.clip(); k.fillStyle = css((r() - 0.5) * 0.02); k.fillRect(0, t * n / 2, n, n / 2);
      for (let i = 0; i < 40; i++) { const x = r() * n, y = t * n / 2 + r() * n / 2, R = 60 + r() * 220, gr = k.createRadialGradient(x, y, 0, x, y, R), li = r() > 0.5; gr.addColorStop(0, li ? 'rgba(255,255,255,.06)' : 'rgba(110,102,90,.035)'); gr.addColorStop(1, li ? 'rgba(255,255,255,0)' : 'rgba(110,102,90,0)'); k.fillStyle = gr; k.fillRect(x - R, y - R, R * 2, R * 2); }
      for (let i = 0; i < 9; i++) { k.strokeStyle = `rgba(110,100,86,${0.04 + r() * 0.06})`; k.lineWidth = 0.8 + r() * 1.8; let x = r() * n, y = t * n / 2 + r() * n / 2; k.beginPath(); k.moveTo(x, y); for (let q = 0; q < 14; q++) { x += 26 + r() * 46; y += (r() - 0.45) * 34; k.lineTo(x, y); } k.stroke(); } k.restore(); }
    g.fillStyle = '#fff'; g.fillRect(0, 0, n, n); g.fillStyle = '#555'; k.fillStyle = 'rgba(120,114,104,.55)'; for (const q of [g, k]) { q.fillRect(0, 0, 2, n); q.fillRect(0, 0, n, 2); q.fillRect(0, n / 2, n, 2); }
  } else {
    const cols = 16, w = n / cols, rows = 2, H2 = n / rows; g.fillStyle = '#444'; g.fillRect(0, 0, n, n); k.fillStyle = css(0.16); k.fillRect(0, 0, n, n);
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { k.fillStyle = css((r() - 0.5) * 0.09); k.fillRect(i * w + 2.5, j * H2 + 2.5, w - 5, H2 - 5); const gr = g.createLinearGradient(i * w, 0, (i + 1) * w, 0); gr.addColorStop(0.03, '#777'); gr.addColorStop(0.25, '#eee'); gr.addColorStop(0.75, '#eee'); gr.addColorStop(0.97, '#777'); g.fillStyle = gr; g.fillRect(i * w + 2.5, j * H2 + 2.5, w - 5, H2 - 5); }
  }
  const m = new THREE.MeshStandardMaterial({ map: tex(c, true, 1 / size, 1 / size), normalMap: tex(normalCanvas(h, kind === 'slab' ? 1 : 1.6), false, 1 / size, 1 / size), normalScale: new THREE.Vector2(0.7, 0.7), roughness: kind === 'slab' ? 0.32 : 0.14 });
  return tileMade[id] = m;
}
const made = {};
/** Gives a material one of the surfaces. userData.tri: its meshes need texture coordinates in metres (see triUV). */
export function surface(mat, kind, k = 1) {
  const s = made[kind] || (made[kind] = makers[kind]());
  if (s.map) mat.map = s.map; mat.normalMap = s.normalMap; mat.normalScale = new THREE.Vector2(k, k);
  mat.userData.tri = true; mat.userData.kind = kind; return mat;
}
/** Texture coordinates in metres for `count` vertices starting at `from`, each face projected along its main axis, grain along the longest side. */
export function planarUV(pos, nor, uv, from, count, off) {
  let a = Infinity, b = Infinity, c = Infinity, A = -Infinity, B = -Infinity, C = -Infinity;
  for (let i = from; i < from + count; i++) { const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2]; if (x < a) a = x; if (x > A) A = x; if (y < b) b = y; if (y > B) B = y; if (z < c) c = z; if (z > C) C = z; }
  const e = [A - a, B - b, C - c];
  for (let i = from; i < from + count; i++) {
    const t = i - (i - from) % 3; // one projection for a whole triangle
    let n0 = 0, n1 = 0, n2 = 0; for (let q = t; q < t + 3 && q < from + count; q++) { n0 += nor[q * 3]; n1 += nor[q * 3 + 1]; n2 += nor[q * 3 + 2]; }
    n0 = Math.abs(n0); n1 = Math.abs(n1); n2 = Math.abs(n2);
    let u, v; if (n0 >= n1 && n0 >= n2) { u = 2; v = 1; } else if (n1 >= n2) { u = 0; v = 2; } else { u = 0; v = 1; }
    if (e[v] > e[u]) { const s = u; u = v; v = s; }
    uv[i * 2] = pos[i * 3 + u] + off; uv[i * 2 + 1] = pos[i * 3 + v] + off * 0.37;
  }
}
/** The same for a mesh that was not merged (it moves or is toggled on its own). */
export function triUV(root) {
  root.updateWorldMatrix(true, true);
  root.traverse(m => {
    if (!m.isMesh || !m.material || !m.material.userData || !m.material.userData.tri || m.geometry.userData.triUV) return;
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(), n = g.attributes.position.count, uv = new Float32Array(n * 2);
    planarUV(g.attributes.position.array, g.attributes.normal.array, uv, 0, n, 0); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.userData = { triUV: true }; m.geometry = g;
  });
}

/* ---- soft shapes ---- */
function grid(nu, nv, f) { // f(u, v) → [x, y, z], u and v in 0…1
  const p = [], idx = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) p.push(...f(i / nu, j / nv));
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const wob = (x, y, s) => Math.sin(x * 3.1 + s) * Math.cos(y * 2.7 - s * 1.3) + 0.5 * Math.sin(x * 7.3 - y * 5.1 + s * 2.1);
/** A stuffed cushion lying in the XZ plane: w × d, t thick, corners pulled out, a few dents. Two geometries: top and bottom. */
export function pillowGeo(w, d, t, seed = 1) {
  const side = s => grid(22, 22, (a, b) => {
    const u = s > 0 ? a * 2 - 1 : 1 - a * 2, v = b * 2 - 1, k = Math.pow(Math.max(0, (1 - u ** 4) * (1 - v ** 4)), 0.42), pin = 1 - 0.075 * (1 - Math.abs(v) ** 2) * Math.abs(u) ** 3, pin2 = 1 - 0.075 * (1 - Math.abs(u) ** 2) * Math.abs(v) ** 3;
    return [u * w / 2 * pin, s * t / 2 * k * (1 + 0.07 * wob(u * 1.6, v * 1.6, seed)), v * d / 2 * pin2];
  });
  return [side(1), side(-1)];
}
/** A cover thrown over a block: top at y, hangs `drop` down on the sides listed in hang (x0 = low-X side, z0, z1), with folds. */
export function coverGeo(x1, z1, x2, z2, y, drop, puff, seed, hang = { x0: 1, z0: 1, z1: 1 }) {
  const ox0 = hang.x0 ? drop : 0, oz0 = hang.z0 ? drop : 0, oz1 = hang.z1 ? drop : 0, X = x2 - x1 + ox0, Z = z2 - z1 + oz0 + oz1, R = 0.05;
  return grid(Math.min(90, Math.ceil(X / 0.03)), Math.min(110, Math.ceil(Z / 0.03)), (a, b) => {
    let x = x1 - ox0 + b * 0 + a * X, z = z1 - oz0 + (1 - b) * Z, yy = y, nx = 0, nz = 0;
    const over = (d) => d > 0 ? [Math.min(d, R) * 0.45, Math.max(0, d - R * 0.35)] : [0, 0]; // how far out, how far down
    const [ax, dx] = over(x1 - x), [a0, d0] = over(z1 - z), [a1, d1] = over(z - z2), down = Math.max(dx, d0, d1);
    if (x < x1) { x = x1 - ax; nx = 1; } if (z < z1) { z = z1 - a0; nz = 1; } if (z > z2) { z = z2 + a1; nz = -1; }
    const w = wob(x * 2.2, z * 2.2, seed) * 0.5 + 0.5 * wob(x * 5 + z * 2, z * 4 - x, seed + 3);
    const ex = Math.min(1, (x - x1) / 0.18 + 0.15), ez = Math.min(1, Math.min(z - z1, z2 - z) / 0.18 + 0.15);
    if (down > 0) { const f = (Math.sin((nx ? z : x) * 26 + seed) * 0.5 + Math.sin((nx ? z : x) * 41 + seed * 2) * 0.3) * 0.022 * Math.min(1, down / 0.18); x -= nx * (0.012 + f); z -= nz * (0.012 + f); yy -= down; }
    else yy += puff * (0.55 + 0.32 * w) * Math.max(0.15, Math.min(ex, ez));
    return [x, yy, z];
  });
}
/** One leaf: starts at the origin, grows along +X, bends down. */
export function leafGeo(len, wid, bend) {
  return grid(7, 4, (a, b) => { const v = b * 2 - 1, half = wid / 2 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.04 + a * 0.96)), 0.75); return [len * a * (1 - bend * a * 0.25), -bend * len * a * a * 0.6 + Math.abs(v) * half * 0.35, v * half]; });
}
