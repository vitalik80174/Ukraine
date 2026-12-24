// Seasonal decorations. The Christmas tree stands in the living room corner by the window, next to the TV: seen from the
// sofa, the table and the street, out of the way to the kitchen, with its own socket beside it.
import * as THREE from 'three';
import { rbox } from './detail.js';
import { surface, leafGeo, pillowGeo } from './surfaces.js';

export const SEASONS = [['auto', 'За датою'], ['winter', 'Зима з ялинкою', [11, 24]], ['spring', 'Весна', [3, 18]], ['summer', 'Літо', [6, 10]], ['autumn', 'Осінь', [9, 12]], ['none', 'Без декору']];
export const seasonFor = (m, d) => (m === 11 && d >= 5) || (m === 0 && d <= 20) ? 'winter' : m <= 1 ? 'none' : m <= 4 ? 'spring' : m <= 7 ? 'summer' : m <= 10 ? 'autumn' : 'none';
const TREE = [[3.42, 7.08], [3.45, 2.6], [3.6, 7.2], [3.55, 7.1], [0.55, 6.95], [0.5, 3.6], [3.5, 7.05], [3.6, 7.2]];

export function buildSeason(id, { S, P, LAY, spots, solids }) {
  const g = new THREE.Group(); if (id === 'none') return g;
  const mats = {}, mat = (c, r = 0.7, m = 0) => mats[c + ':' + r + m] || (mats[c + ':' + r + m] = new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m }));
  const cloth = c => mats['c' + c] || (mats['c' + c] = surface(new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, side: THREE.DoubleSide }), 'cloth', 0.9));
  const add = (geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); q.rotation.set(rx, ry, rz); q.castShadow = q.receiveShadow = true; g.add(q); return q; };
  const cyl = (x, z, r1, r2, y1, y2, m, n = 28) => add(new THREE.CylinderGeometry(r1, r2, y2 - y1, n), m, x, (y1 + y2) / 2, z), ball = (x, y, z, r, m, n = 20) => add(new THREE.SphereGeometry(r, n, Math.round(n * 0.7)), m, x, y, z);
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const lay = LAY % 8, table = lay === 0 ? [0.95, 0.761, 2.95] : lay === 1 ? [2.0, 0.761, 6.5] : lay === 7 ? [2.6, 0.761, 6.4] : lay === 6 ? null : [2.0, 0.761, 2.15], D = P.depth;
  const vase = (x, y, z, c) => { cyl(x, z, 0.042, 0.055, y, y + 0.19, mat(c, 0.35)); };

  if (id === 'winter') {
    const [tx, tz] = TREE[lay], TH = 1.95, green = [0x24472f, 0x2d5638, 0x1c3a27].map(c => { const m = mat(c, 0.75); m.side = THREE.DoubleSide; return m; });
    cyl(tx, tz, 0.17, 0.14, 0, 0.24, mat(0xcdbfa6, 0.9)); cyl(tx, tz, 0.012, 0.035, 0.1, TH, mat(0x4e3a28, 0.9), 14);
    // branches: spiral up the trunk; each one is a drooping twig with needle sprays on both sides
    const twig = (len, sprays) => { const p = [], idx = []; const quad = (a, b, w) => { const d = b.clone().sub(a).normalize(), s = new THREE.Vector3(-d.z, 0, d.x).normalize().multiplyScalar(w), u = new THREE.Vector3(0, w * 0.9, 0), o = p.length / 3, m = a.clone().lerp(b, 0.4); for (const v of [a, m.clone().add(s), m.clone().sub(s), b, m.clone().add(u), m.clone().sub(u)]) p.push(v.x, v.y, v.z); idx.push(o, o + 1, o + 3, o, o + 3, o + 2, o, o + 4, o + 3, o, o + 3, o + 5); };
      for (let i = 0; i < sprays; i++) { const t = (i + 0.6) / sprays, x = len * t, y = -len * 0.28 * t * t, r = len * 0.36 * (1 - t * 0.72) + 0.03; for (const s of [-1, 1]) quad(new THREE.Vector3(x, y, 0), new THREE.Vector3(x + r * 0.75, y - r * 0.12 + 0.012, s * r * 0.8), 0.013); quad(new THREE.Vector3(x, y, 0), new THREE.Vector3(x + r * 0.6, y + r * 0.42, 0), 0.012); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setIndex(idx); geo.computeVertexNormals(); return geo; };
    const R = y => 0.52 * Math.pow(Math.max(0, 1 - (y - 0.3) / (TH - 0.3)), 0.86) + 0.03, tips = [], cache = {};
    const N = 330; for (let i = 0; i < N; i++) { const y = 0.33 + (TH - 0.36) * (i / N), len = R(y) * (0.8 + rnd() * 0.28), a = i * 2.39996 + rnd() * 0.3, k = Math.max(1, Math.round(len / 0.05)); const geo = cache[k] || (cache[k] = twig(k * 0.05, 3 + Math.round(k * 0.9))); add(geo, green[i % 3], tx, y, tz, 0, a, 0.16 + 0.35 * (y / TH) - rnd() * 0.14); tips.push([tx + Math.cos(a) * len * 0.88, y - len * 0.1, tz - Math.sin(a) * len * 0.88]); }
    const glass = [mat(0xb3282d, 0.16, 0.35), mat(0xd9b45a, 0.2, 0.75), mat(0xf1ede4, 0.25, 0.1), mat(0x9fb0a6, 0.2, 0.5)];
    const inside = (x, z) => x > 0.06 && x < 3.99 && z < D - 0.06; let last = -9;
    tips.forEach(([x, y, z], i) => { if (i - last < 6 || !inside(x, z) || i > N * 0.95) return; last = i; const r = 0.024 + rnd() * 0.013; ball(x, y - 0.045, z, r, glass[(rnd() * 4) | 0], 24); cyl(x, z, 0.007, 0.007, y - 0.045 + r, y - 0.038 + r, glass[1], 10); });
    const lit = new THREE.MeshBasicMaterial({ color: 0xcfc6b0 }); tips.forEach(([x, y, z], i) => { if (i % 3 === 1) ball(tx + (x - tx) * 0.93, y + 0.02, tz + (z - tz) * 0.93, 0.0075, lit, 8); });
    { const st = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? 0.035 : 0.085; i ? st.lineTo(Math.cos(a) * r, Math.sin(a) * r) : st.moveTo(Math.cos(a) * r, Math.sin(a) * r); } add(new THREE.ExtrudeGeometry(st, { depth: 0.014, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2 }), glass[1], tx, TH + 0.08, tz, 0, -0.7, 0); }
    spots.push({ id: 'tree', name: 'Гірлянда', x: tx, y: 1.0, z: tz, power: 1.3, bm: lit, lit: 0xffe2a0, dark: 0xcfc6b0, col: 0xffc878, up: 0.35, size: 0.5 });
    solids.push([tx - 0.36, tz - 0.36, tx + 0.36, tz + 0.36, 2]);
    // presents
    const gift = (x, z, w, h, d, c, rb, ry) => { const q = new THREE.Group(); q.position.set(x, 0, z); q.rotation.y = ry; g.add(q); const p2 = (geo, m, X, Y, Z, rx = 0, rz = 0) => { const b = new THREE.Mesh(geo, m); b.position.set(X, Y, Z); b.rotation.set(rx, 0, rz); b.castShadow = b.receiveShadow = true; q.add(b); }; p2(rbox(w, h, d, 0.006), mat(c, 0.6), 0, h / 2, 0); p2(rbox(0.024, h + 0.004, d + 0.004, 0.001), mat(rb, 0.4), 0, h / 2, 0); p2(rbox(w + 0.004, h + 0.004, 0.024, 0.001), mat(rb, 0.4), 0, h / 2, 0); for (const s of [-1, 1]) p2(new THREE.TorusGeometry(0.03, 0.007, 10, 24), mat(rb, 0.4), s * 0.03, h + 0.022, 0, 0, s * 0.5); };
    gift(tx - 0.42, tz - 0.12, 0.26, 0.16, 0.2, 0x8f2a2c, 0xe9e0cc, 0.3); gift(tx - 0.3, tz - 0.42, 0.2, 0.22, 0.2, 0xe9e2d2, 0x8f2a2c, -0.2); gift(tx - 0.62, tz - 0.4, 0.3, 0.09, 0.22, 0x35563f, 0xd9b45a, 0.7);
    // wreath on the inside of the entrance door, star garland in the bedroom window, candles on the table
    for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 2, r = 0.155 + (rnd() - 0.5) * 0.035; add(leafGeo(0.085, 0.02, 0.4), green[i % 3], 6.72 + Math.cos(a) * r, 1.55 + Math.sin(a) * r, -0.075 + rnd() * 0.03, rnd() * 0.8 - 0.4, 0, a + 1.1 + rnd() * 0.9); }
    for (let i = 0; i < 9; i++) { const a = i * 0.7; ball(6.72 + Math.cos(a) * 0.155, 1.55 + Math.sin(a) * 0.155, -0.05, 0.014, glass[i % 2], 14); }
    if (table) { const [x, y, z] = table; for (const [dx, h] of [[-0.05, 0.16], [0.05, 0.11], [0.14, 0.2]]) { cyl(x + dx, z, 0.024, 0.024, y, y + h, mat(0xf1ebdd, 0.6)); cyl(x + dx, z, 0.034, 0.036, y - 0.001, y + 0.01, glass[1]); } for (let i = 0; i < 26; i++) add(leafGeo(0.1, 0.02, 0.3), green[i % 3], x + 0.04 + (rnd() - 0.5) * 0.3, y + 0.012, z + (rnd() - 0.5) * 0.08, 0, rnd() * 6.3, 0.15); }
    for (const geo of pillowGeo(0.42, 0.42, 0.16, 4)) if (lay === 0) add(geo, cloth(0x9c2f31), 3.63, 0.7, 5.28, 0.05, 0, 1.15);
  }
  if (id === 'spring') {
    const tul = [0xd9556b, 0xf0c24a, 0xf3ece4, 0xb77bc0], lf = mat(0x6f9b5a, 0.6); lf.side = THREE.DoubleSide;
    const bunch = (x, y, z, n) => { vase(x, y, z, 0xdfe6e4); for (let i = 0; i < n; i++) { const a = i * 2.4, r = 0.02 + (i % 5) * 0.014, h = 0.34 + rnd() * 0.08, X = x + Math.cos(a) * r * 2.2, Z = z + Math.sin(a) * r * 2.2; cyl(X, Z, 0.0028, 0.0028, y + 0.12, y + h, lf, 8); const b = ball(X, y + h + 0.018, Z, 0.02, mat(tul[i % 4], 0.55), 18); b.scale.set(0.85, 1.4, 0.85); if (i % 2) add(leafGeo(0.22, 0.03, 0.7), lf, X, y + 0.15, Z, 0, a, 1.0); } };
    if (table) bunch(table[0] + 0.02, table[1], table[2], 15); lay === 0 ? bunch(0.21, 0.501, 6.15, 9) : bunch(3.84, 0.501, 4.7, 9);
    // seedlings on the balcony
    for (const [x, c] of [[8.1, 0xd9556b], [8.5, 0xf0c24a], [8.9, 0xf3ece4]]) { add(rbox(0.34, 0.16, 0.16, 0.012), mat(0xb5714d, 0.85), x, 0.09, D + 1.03); for (let i = 0; i < 16; i++) { const X = x + (rnd() - 0.5) * 0.28, Z = D + 1.03 + (rnd() - 0.5) * 0.1, h = 0.25 + rnd() * 0.1; add(leafGeo(0.12, 0.025, 0.6), lf, X, 0.16, Z, 0, rnd() * 6.3, 1.1); if (i % 2) ball(X, h + 0.04, Z, 0.02, mat(c, 0.6), 12); } }
    if (lay === 0) for (const geo of pillowGeo(0.42, 0.42, 0.16, 4)) add(geo, cloth(0x9fbf9a), 3.63, 0.7, 5.28, 0.05, 0, 1.15);
  }
  if (id === 'summer') {
    // fan by the window, lemons on the table, two folding chairs and herbs on the balcony
    const wh = mat(0xf2f2ef, 0.4), gr = mat(0xc7cbce, 0.35, 0.6), [fx, fz] = [TREE[lay][0], Math.min(TREE[lay][1], 7.1)]; cyl(fx, fz, 0.17, 0.18, 0, 0.03, wh, 40); cyl(fx, fz, 0.014, 0.014, 0.03, 1.12, gr);
    for (const [r, t] of [[0.2, 0.006], [0.15, 0.0025], [0.1, 0.0025], [0.05, 0.0025]]) for (const s of [-0.045, 0.045]) add(new THREE.TorusGeometry(r, t, 8, 56), gr, fx - s * 0.7, 1.2, fz - s * 0.7, 0, 0.785 + Math.PI, 0);
    for (let i = 0; i < 4; i++) add(leafGeo(0.17, 0.12, 0.1), wh, fx, 1.2, fz, 0, 0.785 + Math.PI / 2, i * Math.PI / 2); wh.side = THREE.DoubleSide; ball(fx, 1.2, fz, 0.04, wh); solids.push([fx - 0.16, fz - 0.16, fx + 0.16, fz + 0.16, 2]);
    if (table) { const [x, y, z] = table; cyl(x, z, 0.13, 0.07, y, y + 0.07, mat(0x6f94a6, 0.3), 40); for (let i = 0; i < 8; i++) { const a = i * 2.4, b = ball(x + Math.cos(a) * 0.055 * (i % 3), y + 0.075 + (i > 5 ? 0.04 : 0), z + Math.sin(a) * 0.055 * (i % 3), 0.032, mat(0xf0cf3f, 0.5), 18); b.scale.x = 1.25; } }
    for (const [x, ry] of [[8.35, 0.25], [9.3, -0.25]]) { const c = new THREE.Group(); c.position.set(x, 0, D + 0.68); c.rotation.y = ry; g.add(c); const p2 = (w, h, d, X, Y, Z, rx = 0) => { const b = new THREE.Mesh(rbox(w, h, d, 0.004), mat(0xa8794f, 0.6)); b.position.set(X, Y, Z); b.rotation.x = rx; b.castShadow = b.receiveShadow = true; c.add(b); }; for (let i = 0; i < 5; i++) p2(0.38, 0.014, 0.055, 0, 0.44, -0.14 + i * 0.066); for (let i = 0; i < 3; i++) p2(0.38, 0.055, 0.012, 0, 0.62 + i * 0.09, -0.2 - i * 0.012, -0.12); for (const s of [-0.18, 0.18]) { p2(0.018, 0.92, 0.03, s, 0.44, -0.08, -0.32); p2(0.018, 0.52, 0.03, s, 0.22, 0.02, 0.5); } }
    const lf = mat(0x5f8f4e, 0.6); lf.side = THREE.DoubleSide; for (const x of [8.0, 8.85, 9.75]) { cyl(x, D + 1.08, 0.075, 0.055, 0, 0.14, mat(0xb5714d, 0.85)); for (let i = 0; i < 26; i++) add(leafGeo(0.09, 0.035, 0.5), lf, x + (rnd() - 0.5) * 0.05, 0.13 + rnd() * 0.12, D + 1.08 + (rnd() - 0.5) * 0.05, 0, rnd() * 6.3, 0.3 + rnd()); }
    if (lay === 0) for (const geo of pillowGeo(0.42, 0.42, 0.16, 4)) add(geo, cloth(0x7fa6b5), 3.63, 0.7, 5.28, 0.05, 0, 1.15);
  }
  if (id === 'autumn') {
    const pumpkin = (x, y, z, r, c) => { const geo = new THREE.SphereGeometry(r, 60, 24), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), a = Math.atan2(Z, X), q = Math.hypot(X, Z) / r, k = 1 - 0.1 * q * Math.pow(Math.abs(Math.cos(a * 5)), 6); p.setXYZ(i, X * k, Y * 0.72 - 0.16 * r * Math.pow(1 - q, 2) * Math.sign(Y), Z * k); } geo.computeVertexNormals(); add(geo, mat(c, 0.55), x, y + r * 0.7, z); add(new THREE.CylinderGeometry(r * 0.07, r * 0.13, r * 0.42, 10), mat(0x7b6b3f, 0.9), x, y + r * 1.42, z, 0.15, 0, 0.18); };
    const [tx, tz] = TREE[lay]; pumpkin(tx, 0, tz, 0.2, 0xd07a2c); pumpkin(tx - 0.36, 0, tz - 0.08, 0.13, 0xe3cfa2); pumpkin(tx - 0.12, 0, tz - 0.32, 0.1, 0x8a9a6a); solids.push([tx - 0.45, tz - 0.4, tx + 0.2, tz + 0.2, 2]);
    const lv = [0xb5562a, 0xd19a3a, 0x8f3b28, 0xc9782f].map(c => { const m = mat(c, 0.7); m.side = THREE.DoubleSide; return m; });
    if (table) { const [x, y, z] = table; vase(x, y, z, 0x6e5a48); for (let i = 0; i < 5; i++) { const a = i * 1.3; add(new THREE.CylinderGeometry(0.002, 0.003, 0.42, 6), mat(0x5a4632, 0.9), x + Math.cos(a) * 0.05, y + 0.34, z + Math.sin(a) * 0.05, Math.sin(a) * 0.25, 0, -Math.cos(a) * 0.25); for (let k = 0; k < 9; k++) { const t = 0.35 + k * 0.075; add(leafGeo(0.075, 0.045, 0.5), lv[(i + k) % 4], x + Math.cos(a) * 0.1 * t, y + 0.15 + 0.4 * t, z + Math.sin(a) * 0.1 * t, rnd() - 0.5, rnd() * 6.3, 0.3 + rnd() * 0.5); } } pumpkin(x + 0.2, y, z + 0.02, 0.055, 0xd07a2c); }
    for (let i = 0; i < 24; i++) add(leafGeo(0.075, 0.05, 0.15), lv[i % 4], 7.95 + rnd() * 1.8, 0.012 + rnd() * 0.01, D + 0.4 + rnd() * 0.7, 0, rnd() * 6.3, 0.02);
    if (lay === 0) for (const geo of pillowGeo(0.42, 0.42, 0.16, 4)) add(geo, cloth(0xa9552c), 3.63, 0.7, 5.28, 0.05, 0, 1.15);
  }
  return g;
}
