// «Квартира» — 3D model of the apartment from its floor plan. three.js only; build with ../build.sh.
import * as THREE from 'three';
import { PLAN, withCloset } from './plan.js';
import { STYLES, extraFloors, buildInterior } from './interior.js';
import { rbox, radiusFor } from './detail.js';
import { mergeStatic } from './merge.js';
import { surface, triUV, normalCanvas } from './surfaces.js';
import { startPhoto } from './photo.js';
import { EXTRA, plate, kindsOf } from './electric.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { bakeDaylight, useDaylight, dayU, bakeLamps, LAMP_REACH, stripU } from './daylight.js';
import { buildSeason, SEASONS, seasonFor } from './seasons.js';
import { JYSK } from './jysk.js';
import { outdoorGlow } from './sun.js';
import { sunAt, kyivDate, dirTo, sunWindow, hhmm, buildSurroundings } from './sun.js';

const $ = id => document.getElementById(id);
const Q = new URLSearchParams(location.search);
const app = window.Kvartyra || null;
const store = {
  get(k, d) { try { const v = localStorage.getItem('kv.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('kv.' + k, JSON.stringify(v)); } catch (e) {} }
};
const H = PLAN.height;
// layout: 'plan' — as on the developer's plan, 'closet' — with the walk-in wardrobe the user drew
const LAYOUT = Q.get('layout') || store.get('layout', 'closet');
if (LAYOUT === 'closet') withCloset(PLAN);

/* ================= renderer & scene ================= */
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
// Sharp when still, lighter while moving: a still frame is drawn once at full resolution, moving frames at a
// resolution that tunes itself to what the tablet can keep smooth (see tune()).
const DPR = window.devicePixelRatio || 1, MOVE_MAX = Math.min(DPR, 1.5);
// Picture quality: 'auto' tunes itself, 'lite' is the simplest shading (for a weak or hot tablet), 'high' never lowers anything.
let quality = Q.get('q') || store.get('q', 'auto'), lite = quality === 'lite' || (quality === 'auto' && store.get('autoLite', false));
const stillPR = () => Math.min(DPR, lite ? 1.5 : 2, Math.sqrt(5.2e6 / Math.max(1, innerWidth * innerHeight)));
let movePR = quality === 'high' ? MOVE_MAX : Math.max(0.6, Math.min(MOVE_MAX, store.get('movePR', Math.min(DPR, 1.25)))), prCeil = MOVE_MAX, curPR = stillPR();
renderer.setPixelRatio(curPR);
renderer.shadowMap.enabled = true;
renderer.shadowMap.autoUpdate = false; // the shadow map is redrawn only when the sun, a door or the furniture changes
let dirty = 3, shadowDirty = true, lastActive = 0;
// the round mirror in the hall: the flat is drawn once around it, again only when the furniture, the hour or the lamps change
let mirCam = null, mirKey = '';
function hallMirror() {
  const m = interiorG && interiorG.visible && interiorG.getObjectByName('mirror'); if (!m) return;
  const key = [m.uuid, seasonNow, SUN.m, SUN.d, Math.round(SUN.h * 4), lampAuto, JSON.stringify(lampSt)].join(); if (key === mirKey) return; mirKey = key;
  if (!mirCam) { mirCam = new THREE.CubeCamera(0.05, 60, new THREE.WebGLCubeRenderTarget(384, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })); mirCam.layers.mask = 7; mirCam.position.set(7.01, 1.55, 2.5); scene.add(mirCam); }
  m.visible = false; mirCam.update(renderer, scene); m.visible = true;
  if (m.material.envMap !== mirCam.renderTarget.texture) { m.material.envMap = mirCam.renderTarget.texture; m.material.needsUpdate = true; }
}
function invalidate(shadow) { dirty = Math.max(dirty, 2); lastActive = performance.now(); if (shadow) shadowDirty = true; }
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.12;
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, 1, 0.05, 200);

const hemi = new THREE.HemisphereLight(0xf1f0ee, 0xa89e90, 1.2);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff1dc, 2.4);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 4;
Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 100 });
sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
sun.shadow.camera.layers.enable(1); // the building across the street casts shadows even when hidden from view
scene.add(sun, sun.target);
const CX = PLAN.width / 2, CZ = PLAN.depth / 2;
sun.target.position.set(CX, 0, CZ);
// soft diffuse daylight coming FROM the windows into the room — the main indoor fill, so light reads as side-lit, not sky-lit
const winFill = new THREE.DirectionalLight(0xf2f0ea, 0);
winFill.position.set(CX, 2.2, PLAN.depth + 4); winFill.target.position.set(CX, 0.2, 0);
scene.add(winFill, winFill.target);

/* ================= procedural textures (no files, works offline) ================= */
function canvasTex(w, h, draw, rx, ry) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function woodTex(base, seed) {
  return canvasTex(1024, 1024, (g, w, h) => {
    const r = rnd(seed), ph = 128;
    for (let y = 0; y < h; y += ph) {
      let x = -r() * 600;
      while (x < w) {
        const len = 520 + r() * 420, l = (r() - 0.5) * 11, hue = base[0] + (r() - 0.5) * 5, sat = base[1] + (r() - 0.5) * 6;
        g.save(); g.beginPath(); g.rect(x, y, len, ph); g.clip();
        g.fillStyle = `hsl(${hue},${sat}%,${base[2] + l}%)`; g.fillRect(x, y, len, ph);
        // long fibres
        for (let k = 0; k < 26; k++) {
          const yy = y + r() * ph, dark = r() > 0.35;
          g.globalAlpha = 0.03 + r() * 0.07; g.strokeStyle = dark ? '#3a2412' : '#fff3dc'; g.lineWidth = 0.6 + r() * 1.6;
          g.beginPath(); g.moveTo(x, yy); g.bezierCurveTo(x + len * 0.3, yy + (r() - 0.5) * 10, x + len * 0.7, yy + (r() - 0.5) * 10, x + len, yy + (r() - 0.5) * 6); g.stroke();
        }
        // now and then a cathedral figure or a small knot
        if (r() > 0.55) {
          const cx = x + len * (0.25 + r() * 0.5), cy = y + ph * (0.35 + r() * 0.3);
          g.strokeStyle = '#3a2412'; g.lineWidth = 1.2;
          for (let k = 1; k < 6; k++) { g.globalAlpha = 0.05 + 0.012 * k; g.beginPath(); g.ellipse(cx, cy, k * (26 + r() * 10), k * 5.5, 0, 0, 7); g.stroke(); }
        }
        if (r() > 0.86) { const cx = x + len * r(), cy = y + ph * (0.2 + r() * 0.6); const gr = g.createRadialGradient(cx, cy, 0, cx, cy, 9); gr.addColorStop(0, 'rgba(50,28,12,.55)'); gr.addColorStop(1, 'rgba(50,28,12,0)'); g.globalAlpha = 1; g.fillStyle = gr; g.fillRect(cx - 10, cy - 10, 20, 20); }
        // a plank is a little lighter along its middle
        const gv = g.createLinearGradient(0, y, 0, y + ph); gv.addColorStop(0, 'rgba(0,0,0,.07)'); gv.addColorStop(0.5, 'rgba(255,255,255,.04)'); gv.addColorStop(1, 'rgba(0,0,0,.09)');
        g.globalAlpha = 1; g.fillStyle = gv; g.fillRect(x, y, len, ph);
        g.restore();
        g.fillStyle = 'rgba(30,18,8,.42)'; g.fillRect(x, y, 2, ph);
        x += len;
      }
      g.fillStyle = 'rgba(30,18,8,.42)'; g.fillRect(0, y, w, 2); g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(0, y + 2, w, 1);
    }
  }, 0.7, 0.7);
}
function tileTex(c1, c2, n) {
  return canvasTex(512, 512, (g, w, h) => {
    const s = w / n, r = rnd(7);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      g.fillStyle = (i + j) % 2 ? c1 : c2; g.fillRect(i * s, j * s, s, s);
      g.globalAlpha = 0.03 + r() * 0.05; g.fillStyle = r() > 0.5 ? '#fff' : '#000'; g.fillRect(i * s, j * s, s, s); g.globalAlpha = 1;
      // faint clouding inside each tile
      for (let k = 0; k < 3; k++) { const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, r() > 0.5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.05)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.beginPath(); g.rect(i * s, j * s, s, s); g.clip(); g.translate(i * s + r() * s, j * s + r() * s); g.scale(s * 0.6, s * 0.35); g.fillStyle = gr; g.fillRect(-1, -1, 2, 2); g.restore(); }
    }
    g.strokeStyle = 'rgba(70,70,68,.35)'; g.lineWidth = 3;
    for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 1;
    for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s + 2.5, 0); g.lineTo(i * s + 2.5, h); g.moveTo(0, i * s + 2.5); g.lineTo(w, i * s + 2.5); g.stroke(); }
  }, 1.6, 1.6);
}
function concreteTex() {
  return canvasTex(512, 512, (g, w, h) => {
    const r = rnd(5); g.fillStyle = '#a3a29d'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { const v = 140 + r() * 50 | 0; g.fillStyle = `rgba(${v},${v},${v - 3},${0.04 + r() * 0.06})`; const s = 1 + r() * 7; g.fillRect(r() * w, r() * h, s, s); }
    for (let i = 0; i < 40; i++) { const v = 120 + r() * 70 | 0; const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, `rgba(${v},${v},${v},.10)`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.translate(r() * w, r() * h); g.scale(40 + r() * 90, 40 + r() * 90); g.fillStyle = gr; g.fillRect(-1, -1, 2, 2); g.restore(); }
  }, 0.4, 0.4);
}
// floor textures are painted only when a look first needs them (faster start, less memory on the tablet)
const FLOOR_MAKERS = {
  concrete: concreteTex,
  oak: () => woodTex([32, 45, 58], 11),
  light: () => woodTex([36, 40, 70], 23),
  walnut: () => woodTex([26, 38, 44], 37),
  tile: () => tileTex('#d9dde0', '#cfd4d8', 4),
  stone: () => tileTex('#bfb6aa', '#b5ab9e', 3)
};
Object.assign(FLOOR_MAKERS, extraFloors(canvasTex, woodTex, tileTex, rnd));
const floorCache = {};
const floorTex = key => floorCache[key] || (floorCache[key] = (FLOOR_MAKERS[key] || FLOOR_MAKERS.oak)());

/* ================= build the apartment ================= */
const M = {
  wall: new THREE.MeshStandardMaterial({ color: 0xf8f7f4, roughness: 0.92 }),
  wallTop: new THREE.MeshStandardMaterial({ color: 0x3b3f4a, roughness: 0.8 }),
  ext: new THREE.MeshStandardMaterial({ color: 0xe6ddd0, roughness: 0.95 }),
  glass: new THREE.MeshStandardMaterial({ color: 0xcfe6f5, transparent: true, opacity: 0.2, roughness: 0.03, metalness: 0, depthWrite: false, envMapIntensity: 2.2 }),
  base: new THREE.MeshStandardMaterial({ color: 0xf3f2ee, roughness: 0.55 }),
  frame: new THREE.MeshStandardMaterial({ color: 0xfafafa, roughness: 0.5 }),
  door: new THREE.MeshStandardMaterial({ color: 0x8a6a4c, roughness: 0.6 }),
  entry: new THREE.MeshStandardMaterial({ color: 0x565a60, roughness: 0.55 }),
  white: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 }),
  counter: new THREE.MeshStandardMaterial({ color: 0xd8d2c8, roughness: 0.4 }),
  cabinet: new THREE.MeshStandardMaterial({ color: 0x6f7a6c, roughness: 0.6 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.3, metalness: 0.7 }),
  ground: new THREE.MeshStandardMaterial({ color: 0x5f6b55, roughness: 1 })
};
surface(M.wall, 'plaster', 0.35); surface(M.ext, 'plaster', 0.35);
const house = new THREE.Group(); scene.add(house);
const wallsG = new THREE.Group(); house.add(wallsG);
const solids = []; // 2D boxes for walking collisions: [x1,z1,x2,z2]
const fullWalls = []; // wall pieces that stand from floor to ceiling

function box(x1, z1, x2, z2, y1, y2, mat, parent, opts = {}) {
  const w = x2 - x1, d = z2 - z1, h = y2 - y1;
  // furniture and fixtures get rounded edges; walls stay crisp
  const r = opts.round || (parent && parent.userData.round) ? radiusFor(w, h, d, false) : 0;
  const m = new THREE.Mesh(r > 0 ? rbox(w, h, d, r) : new THREE.BoxGeometry(w, h, d), mat);
  m.position.set((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2);
  m.castShadow = opts.cast !== false; m.receiveShadow = true;
  (parent || wallsG).add(m);
  return m;
}
// a straight wall along X (z1..z2 is its thickness) or along Z, with window / door holes
function wall(axis, t1, t2, from, to, holes, mat) {
  holes = (holes || []).slice().sort((a, b) => a.a - b.a);
  const seg = (a, b, y1, y2, m) => axis === 'x' ? box(a, t1, b, t2, y1, y2, m) : box(t1, a, t2, b, y1, y2, m);
  const solid = (a, b, full) => { const q = axis === 'x' ? [a, t1, b, t2] : [t1, a, t2, b]; solids.push(q); if (full) fullWalls.push(q); };
  let p = from;
  for (const h of holes) {
    if (h.a > p) { seg(p, h.a, 0, H, mat); solid(p, h.a, true); }
    const top = h.type === 'win' || h.type === 'balcony' || h.type === 'fixed' ? P.winTop : 2.1, sill = P.winSill; // the balcony door is panoramic too
    seg(h.a, h.b, top, H, mat);
    if (h.type === 'fixed') { // fixed glass beside the balcony door, with a transom like the door's crossbar
      seg(h.a, h.b, 0, sill, mat); solid(h.a, h.b);
      const mid = (t1 + t2) / 2, tr = sill + 0.95;
      box(h.a, mid - 0.01, h.b, mid + 0.01, sill, top, M.glass).castShadow = false;
      box(h.a, t1 - 0.02, h.b, t2 + 0.02, sill - 0.03, sill, M.frame);
      box(h.a, mid - 0.04, h.b, mid + 0.04, tr - 0.03, tr + 0.03, M.frame);
      box(h.a, mid - 0.04, h.b, mid + 0.04, top - 0.04, top, M.frame);
      box(h.b - 0.05, mid - 0.04, h.b, mid + 0.04, sill, top, M.frame);
    }
    if (h.type === 'win') {
      seg(h.a, h.b, 0, sill, mat); solid(h.a, h.b);
      const mid = (t1 + t2) / 2;
      // window unit as in the photos (seen from inside): a wide fixed part on the left, a narrower part on the right —
      // looking out the window +X is on the left, so the wide part is at the high-X end;
      // a transom across both at ≈1 m; only the upper right pane tilts open (tap it)
      const split = h.b - (h.b - h.a) * 0.6, tr = sill + 0.95;
      if (axis === 'x') {
        box(split, mid - 0.01, h.b, mid + 0.01, sill, top, M.glass).castShadow = false;
        box(h.a, mid - 0.01, split, mid + 0.01, sill, tr, M.glass).castShadow = false;
        const sw = split - h.a - 0.05, sh = top - tr - 0.03, sg = new THREE.Group(); sg.position.set(h.a + 0.02, tr + 0.03, t1 + 0.03);
        const gl = new THREE.Mesh(new THREE.BoxGeometry(sw, sh - 0.06, 0.02), M.glass); gl.position.set(sw / 2, sh / 2, 0);
        const fr = new THREE.Group();
        for (const [w2, h2, x2, y2] of [[sw, 0.05, sw / 2, 0.025], [sw, 0.05, sw / 2, sh - 0.025], [0.05, sh, 0.025, sh / 2], [0.05, sh, sw - 0.025, sh / 2]]) {
          const fb = new THREE.Mesh(new THREE.BoxGeometry(w2, h2, 0.06), M.frame); fb.position.set(x2, y2, 0); fb.castShadow = true; fr.add(fb);
        }
        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 0.05), M.steel); handle.position.set(sw / 2, sh - 0.12, -0.05);
        sg.add(gl, fr, handle); wallsG.add(sg);
        sg.traverse(o => { o.userData.openable = sg; });
        openables.push({ g: sg, kind: 'win', axis: 'x', a0: 0, a1: -0.14, open: false, cur: 0 }); // tilt only: the top opens a little
        // frame: sill, mullion, transom, head
        box(h.a, t1 - 0.02, h.b, t2 + 0.02, sill - 0.03, sill, M.frame);
        box(split - 0.035, mid - 0.04, split + 0.035, mid + 0.04, sill, top, M.frame);
        box(h.a, mid - 0.04, h.b, mid + 0.04, tr - 0.03, tr + 0.03, M.frame);
        box(h.a, mid - 0.04, h.b, mid + 0.04, top - 0.04, top, M.frame);
      } else { box(mid - 0.01, h.a, mid + 0.01, h.b, sill, top, M.glass).castShadow = false; }
      if (axis !== 'x') box(t1 - 0.02, h.a, t2 + 0.02, h.b, sill - 0.03, sill, M.frame);
    }
    p = h.b;
  }
  if (to > p) { seg(p, to, 0, H, mat); solid(p, to, true); }
}
// door leaf, standing open at an angle; hinge at (hx,hz)
const openables = [];
function doorLeaf(hx, hz, width, angle, mat, thick, glazed) {
  const g = new THREE.Group();
  let leaf;
  if (glazed) { // balcony door: white frame with glass, like the windows
    leaf = new THREE.Group(); const hh = P.winTop - 0.03;
    for (const [w2, h2, x2, y2] of [[width, 0.08, width / 2, 0.04], [width, 0.08, width / 2, hh - 0.04], [0.08, hh, 0.04, hh / 2], [0.08, hh, width - 0.04, hh / 2], [width, 0.06, width / 2, P.winSill + 0.95]]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w2, h2, 0.06), M.frame); b.position.set(x2, y2, 0); b.castShadow = true; leaf.add(b);
    }
    const gl = new THREE.Mesh(new THREE.BoxGeometry(width - 0.12, hh - 0.12, 0.02), M.glass); gl.position.set(width / 2, hh / 2, 0); leaf.add(gl);
  } else {
    leaf = new THREE.Mesh(new THREE.BoxGeometry(width, 2.05, thick || 0.04), mat || M.door);
    leaf.position.set(width / 2, 1.025, 0); leaf.castShadow = true; leaf.receiveShadow = true;
  }
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), M.steel);
  knob.position.set(width - 0.08, 1.0, 0.04);
  g.add(leaf, knob); g.position.set(hx, 0, hz); g.rotation.y = angle;
  wallsG.add(g); return g;
}

const P = PLAN;
for (const w of P.walls) wall(w.axis, w.t1, w.t2, w.from, w.to, w.holes, w.ext ? M.ext : M.wall);
// a piece of the stairwell behind the entrance, seen when that door is open (only while walking)
const stairG = new THREE.Group(); stairG.userData.keep = true; stairG.visible = false; house.add(stairG);
{ const sw = new THREE.MeshStandardMaterial({ color: 0xcfcbc2, roughness: 0.95 }), sf = new THREE.MeshStandardMaterial({ color: 0x9b9891, roughness: 0.7 });
  box(5.5, -1.95, 8.3, -1.85, -0.1, 2.7, sw, stairG); box(5.4, -1.95, 5.5, -0.3, -0.1, 2.7, sw, stairG); box(8.3, -1.95, 8.4, -0.3, -0.1, 2.7, sw, stairG);
  box(5.4, -1.95, 8.4, -0.3, -0.1, -0.005, sf, stairG); box(5.4, -1.95, 8.4, -0.3, 2.62, 2.7, sw, stairG); box(6.2, -1.86, 7.1, -1.84, 0, 2.05, M.entry, stairG);
  solids.push([5.4, -1.95, 8.4, -1.85, 4], [5.4, -1.95, 5.5, -0.3, 4], [8.3, -1.95, 8.4, -0.3, 4]); }
const innerDoors = [];
for (const d of P.doors) {
  const open = d.angle * Math.PI / 180, closed = d.closed != null ? d.closed * Math.PI / 180 : Math.round(open / (Math.PI / 2)) * (Math.PI / 2) || 0;
  const startOpen = !d.entry; // the entrance door starts closed, the rest open
  const g = doorLeaf(d.x, d.z, d.w, startOpen ? open : closed, d.entry ? M.entry : d.white ? M.frame : M.door, d.entry ? 0.07 : 0.04, !!d.white);
  if (!d.entry && !d.white) innerDoors.push(g);
  // a closed door is a wall for walking
  const ex = d.x + Math.cos(closed) * d.w, ez = d.z - Math.sin(closed) * d.w;
  const block = [Math.min(d.x, ex) - 0.03, Math.min(d.z, ez) - 0.03, Math.max(d.x, ex) + 0.03, Math.max(d.z, ez) + 0.03, 3];
  const o = { g, kind: 'door', a0: closed, a1: open, open: startOpen, cur: startOpen ? 1 : 0, block, entry: !!d.entry, inner: !d.entry && !d.white };
  if (!startOpen) solids.push(block);
  g.traverse(m => { m.userData.openable = g; });
  openables.push(o);
}
function toggleOpenable(o) {
  o.open = !o.open;
  if (o.block) { const i = solids.indexOf(o.block); if (o.open && i >= 0) solids.splice(i, 1); if (!o.open && i < 0) solids.push(o.block); }
}
function animateOpenables(dt) { // true while something is still swinging
  let busy = false;
  for (const o of openables) {
    const t = o.open ? 1 : 0; if (o.cur === t) continue;
    busy = true;
    o.cur += Math.sign(t - o.cur) * Math.min(Math.abs(t - o.cur), dt * 1.6);
    const e = o.cur * o.cur * (3 - 2 * o.cur); o.g.rotation[o.axis || 'y'] = o.a0 + (o.a1 - o.a0) * e;
  }
  return busy;
}
function tapOpenable(x, y) { // returns true when a door or window sash was tapped
  ndc.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera);
  const targets = openables.filter(o => o.g.visible && (o.g.parent && o.g.parent.visible)).map(o => o.g);
  const hit = ray.intersectObjects(targets, true)[0];
  if (!hit || (mode === 'walk' && hit.distance > 5)) return false;
  const o = openables.find(q => q.g === hit.object.userData.openable); if (!o) return false;
  if (o.inner && raw) return false;
  toggleOpenable(o); return true;
}

// floors per room (slightly under the walls so they never flicker)
const roomLabels = [], floorMats = [];
function floorUV(g, cx, cz) { const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) + cx, p.getY(i) - cz); }
// the floor goes on under the open doorways and the passage, so there is no gap between rooms
for (const [x1, z1, x2, z2, room] of [[4.05, 2.83, 4.17, 2.95, 0], ...P.walls.filter(w => !w.ext).flatMap(w => (w.holes || []).filter(h => h.type === 'door').map(h => w.axis === 'x' ? [h.a, w.t1, h.b, w.t2, 'Передпокій'] : [w.t1, h.a, w.t2, h.b, 'Передпокій']))]) {
  if (!room) continue; const m = new THREE.Mesh(new THREE.PlaneGeometry(x2 - x1, z2 - z1), M.wall); floorUV(m.geometry, (x1 + x2) / 2, (z1 + z2) / 2);
  m.rotation.x = -Math.PI / 2; m.position.set((x1 + x2) / 2, 0.001, (z1 + z2) / 2); m.receiveShadow = true; house.add(m); floorMats.push({ m, room, w: 1, h: 1, key: 'stone' });
}
for (const r of P.rooms) {
  for (const [x1, z1, x2, z2] of r.rects) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(x2 - x1, z2 - z1), M.wall);
    floorUV(m.geometry, (x1 + x2) / 2, (z1 + z2) / 2); floorMats.push({ m, room: r.name, as: r.floorAs, w: 1, h: 1, key: r.floor });
    m.rotation.x = -Math.PI / 2; m.position.set((x1 + x2) / 2, 0.001, (z1 + z2) / 2); m.receiveShadow = true;
    house.add(m);
  }
  const area = r.area || r.rects.reduce((s, [x1, z1, x2, z2]) => s + (x2 - x1) * (z2 - z1), 0);
  roomLabels.push({ name: r.name, area, pos: new THREE.Vector3(r.label[0], 0.05, r.label[1]) });
}
// what is really there: a radiator in front of every window; the only railing is the balcony's
const railMat = new THREE.MeshStandardMaterial({ color: 0x1f2226, roughness: 0.5, metalness: 0.4 });
const radMat = new THREE.MeshStandardMaterial({ color: 0xf6f6f4, roughness: 0.45 });
const finBatch = [];
const radG = new THREE.Group(); radG.userData.round = true; house.add(radG);
// balcony: open, with a black bar railing (top rail, bottom rail, vertical bars) on each side
for (const b of P.balcony) {
  const [x1, z1, x2, z2] = b, alongX = x2 - x1 > z2 - z1, cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
  const L = alongX ? x2 - x1 : z2 - z1, r = 0.02;
  const bar = (a1, a2, y1, y2, th) => alongX ? box(a1, cz - th, a2, cz + th, y1, y2, railMat, wallsG, { cast: false }) : box(cx - th, a1, cx + th, a2, y1, y2, railMat, wallsG, { cast: false });
  const a = alongX ? x1 : z1;
  bar(a, a + L, 1.0, 1.05, 0.025); bar(a, a + L, 0.1, 0.13, r);
  for (let t = a + 0.06; t < a + L - 0.03; t += 0.12) bar(t - 0.009, t + 0.009, 0.0, 1.0, 0.009);
  solids.push(b);
}
for (const w of P.walls) for (const h of (w.holes || [])) {
  if ((h.type !== 'win' && h.type !== 'fixed') || w.axis !== 'x' || w.t1 < 1) continue;
  const c = h.type === 'fixed' ? (h.a + h.b) / 2 + 0.05 : h.b - (h.b - h.a) * 0.3, rw = Math.min(1.0, h.type === 'fixed' ? h.b - h.a - 0.25 : (h.b - h.a) * 0.6 - 0.15); // under the wide fixed part, as in the photos
  box(c - rw / 2, w.t1 - 0.17, c + rw / 2, w.t1 - 0.07, 0.12, 0.62, radMat, radG);
  for (let x = c - rw / 2 + 0.03; x < c + rw / 2 - 0.02; x += 0.05) finBatch.push([x, w.t1 - 0.175]);
  box(c - 0.015, w.t1 - 0.12, c + 0.015, w.t1 - 0.07, 0.0, 0.12, M.steel, radG);
  solids.push([c - rw / 2, w.t1 - 0.17, c + rw / 2, w.t1 - 0.07]);
}

{ // radiator fins: one instanced mesh
  const fin = new THREE.InstancedMesh(new THREE.BoxGeometry(0.012, 0.44, 0.008), new THREE.MeshStandardMaterial({ color: 0xdedede, roughness: 0.5 }), finBatch.length);
  const mm = new THREE.Matrix4(); finBatch.forEach(([x, z], i) => { mm.makeTranslation(x, 0.37, z); fin.setMatrixAt(i, mm); }); house.add(fin);
}
// door architraves (finished looks only): a white frame around every interior door opening, on both faces
const archG = new THREE.Group(); wallsG.add(archG);
for (const w of P.walls) if (!w.ext) for (const h of (w.holes || [])) if (h.type === 'door') {
  for (const [t1, t2] of [[w.t1 - 0.014, w.t1], [w.t2, w.t2 + 0.014]]) {
    const piece = (a1, a2, y1, y2) => w.axis === 'x' ? box(a1, t1, a2, t2, y1, y2, M.frame, archG, { round: true }) : box(t1, a1, t2, a2, y1, y2, M.frame, archG, { round: true });
    piece(h.a - 0.07, h.a, 0, 2.17); piece(h.b, h.b + 0.07, 0, 2.17); piece(h.a - 0.07, h.b + 0.07, 2.1, 2.17);
  }
}

// fixtures: kitchen, bathroom
const fx = new THREE.Group(); fx.userData.round = true; house.add(fx);
for (const f of P.fixtures) {
  const [x1, z1, x2, z2] = f.r;
  if (f.type === 'kitchen') {
    box(x1, z1, x2, z2, 0, 0.86, M.cabinet, fx); box(x1 - 0.02, z1, x2 + 0.02, z2 + 0.02, 0.86, 0.9, M.counter, fx);
    // sink and hob
    const zs = z1 + (z2 - z1) * 0.7, zh = z1 + (z2 - z1) * 0.25;
    box((x1 + x2) / 2 - 0.2, zs - 0.2, (x1 + x2) / 2 + 0.2, zs + 0.2, 0.9, 0.91, M.steel, fx, { cast: false });
    box((x1 + x2) / 2 - 0.25, zh - 0.25, (x1 + x2) / 2 + 0.25, zh + 0.25, 0.9, 0.905, new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.2 }), fx, { cast: false });
    solids.push([x1, z1, x2, z2, 1]);
  } else if (f.type === 'counter') { // kitchen run along a wall; sink / hob are X ranges on top
    box(x1, z1, x2, z2, 0.1, 0.86, M.cabinet, fx); box(x1, z1 + 0.04, x2, z2 - 0.04, 0, 0.1, M.wallTop, fx, { cast: false });
    box(x1, z1, x2, z2 + 0.02, 0.86, 0.9, M.counter, fx);
    if (f.sink) box(f.sink[0], z1 + 0.08, f.sink[1], z2 - 0.1, 0.9, 0.905, M.steel, fx, { cast: false });
    if (f.hob) box(f.hob[0], z1 + 0.06, f.hob[1], z2 - 0.06, 0.9, 0.906, new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.2 }), fx, { cast: false });
    solids.push([x1, z1, x2, z2, 1]);
  } else if (f.type === 'tall' || f.type === 'fridge') {
    box(x1, z1, x2, z2, 0, H - 0.004, M.cabinet, fx); solids.push([x1, z1, x2, z2, 1]); // fridge & oven column: full height, cabinet colour
  } else if (f.type === 'washer') {
    box(x1, z1, x2, z2, 0, 0.85, M.white, fx); solids.push([x1, z1, x2, z2, 1]);
  } else if (f.type === 'vent') {
    box(x1, z1, x2, z2, 0, H, M.wall); solids.push([x1, z1, x2, z2]); fullWalls.push([x1, z1, x2, z2]);
  } else if (f.type === 'bath') {
    box(x1, z1, x2, z2, 0, 0.56, M.white, fx);
    box(x1 + 0.08, z1 + 0.08, x2 - 0.08, z2 - 0.08, 0.4, 0.565, new THREE.MeshStandardMaterial({ color: 0xcfe6ef, roughness: 0.1 }), fx, { cast: false });
    solids.push([x1, z1, x2, z2, 1]);
  } else if (f.type === 'toilet') {
    const cx = (x1 + x2) / 2 - 0.05, cz = (z1 + z2) / 2;
    // wall-hung toilet: an egg-shaped bowl, a seat and a flush plate on the wall
    const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), M.white); bowl.scale.set(1.35, 0.95, 0.95); bowl.position.set(cx, 0.32, cz); bowl.castShadow = true; fx.add(bowl);
    const seat = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 10, 28), M.white); seat.rotation.x = Math.PI / 2; seat.scale.set(1.3, 1, 1); seat.position.set(cx, 0.43, cz); fx.add(seat);
    const f2 = f.back;
    box(f2[0], f2[1], f2[2], f2[3], 0.2, 1.15, M.white, fx);
    box(f2[0] - 0.012, cz - 0.12, f2[0], cz + 0.12, 0.95, 1.1, M.steel, fx);
    solids.push([x1, z1, x2, z2, 1]);
  } else if (f.type === 'sink') {
    box(x1, z1, x2, z2, 0.15, 0.8, M.cabinet, fx);
    box(x1, z1, x2, z2, 0.8, 0.86, M.white, fx);
    const basin = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xe9eef0, roughness: 0.15, side: THREE.DoubleSide }));
    basin.scale.set(1.1, 0.5, 0.9); basin.position.set((x1 + x2) / 2, 0.865, (z1 + z2) / 2); fx.add(basin);
    const fz = Math.abs(z2 - z1) < Math.abs(x2 - x1) ? (z2 > 2 ? z2 - 0.05 : z1 + 0.05) : (z1 + z2) / 2;
    const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.2, 10), M.steel); tap.position.set((x1 + x2) / 2, 0.96, fz); fx.add(tap);
    solids.push([x1, z1, x2, z2, 1]);
  } else if (f.type === 'panel') {
    box(x1, z1, x2, z2, 1.4, 1.9, M.frame, wallsG); box(x1 + 0.022, z2, x2 - 0.022, z2 + 0.006, 1.422, 1.878, M.white, wallsG); box(x2 - 0.05, z2 + 0.006, x2 - 0.036, z2 + 0.014, 1.61, 1.69, M.steel, wallsG); // consumer unit: case, lid, latch
  }
}

// ceiling lamps (lit in the evening): a flat ceiling light in the finished looks, a bare bulb on a wire as it is now
const lamps = [];
const lampRim = new THREE.MeshStandardMaterial({ color: 0xf4f3f0, roughness: 0.5 });
const lampFin = new THREE.Group(), lampRaw = new THREE.Group(), glowG = new THREE.Group(); house.add(lampFin, lampRaw, glowG);
const glowTex = canvasTex(128, 128, (g, w) => { const gr = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(255,236,200,1)'); gr.addColorStop(0.25, 'rgba(255,214,160,.45)'); gr.addColorStop(1, 'rgba(255,200,140,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); }, 1, 1);
const glowMat = new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.85, fog: false });
const LAMP_NAMES = ['Кухня', 'Вітальня', 'Передпокій', 'Кімната', 'Спальня', 'Ванна', 'Туалет', 'Гардеробна', 'Прохід'];
const LAMP_IDS = ['kitchen', 'living', 'hall', 'room', 'bed', 'bath', 'wc', 'closet', 'pass'];
P.lamps.forEach(([x, z], i) => {
  const l = new THREE.PointLight(0xffd29a, 0, 6, 1.6); l.position.set(x, H - 0.3, z); house.add(l);
  const bm = new THREE.MeshBasicMaterial({ color: 0xb9b8b4 });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.196, 0.186, 0.014, 72), bm); disc.position.set(x, H - 0.063, z);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.058, 72), lampRim); rim.position.set(x, H - 0.029, z);
  lampFin.add(disc, rim);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 24, 16), bm); bulb.position.set(x, H - 0.3, z);
  const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.26, 8), M.entry); wire.position.set(x, H - 0.13, z);
  lampRaw.add(bulb, wire);
  const glow = new THREE.Sprite(glowMat); glow.scale.setScalar(1.1); glow.position.set(x, H - 0.16, z); glowG.add(glow);
  lamps.push({ l, bm, glow, id: LAMP_IDS[i], name: LAMP_NAMES[i], x, y: H - 0.075, z, ceil: true, power: 2.2, size: 0.34 });
});
const ceilLamps = lamps.length;
mergeStatic(lampFin); mergeStatic(lampRaw);
// electrical points (sockets, switches…) — heights from the plan legend
export const POWER = {
  socket: { h: 0.3, c: 0xffffff, name: 'Розетка', note: '30 см' },
  socket2: { h: 0.3, c: 0xffffff, name: 'Подвійна розетка', note: '30 см' },
  kitchen: { h: 1.0, c: 0xf2b45c, name: 'Подвійна розетка над стільницею', note: '100 см' },
  net: { h: 0.3, c: 0x5cc8e8, name: 'Інтернет', note: '30 см' },
  intercom: { h: 1.3, c: 0x9b7bf0, name: 'Домофон', note: '130 см' },
  hood: { h: 2.1, c: 0xe87a5c, name: 'Витяжка', note: '210 см' },
  boiler: { h: 2.1, c: 0xe85c8a, name: 'Бойлер', note: '210 см' },
  ac: { h: 2.4, c: 0x5ce8b0, name: 'Кондиціонер', note: '240 см' },
  switch: { h: 0.9, c: 0xc9733a, name: 'Вимикач', note: '90 см' },
  switch2: { h: 0.9, c: 0xc9733a, name: 'Подвійний вимикач', note: '90 см' },
  km: { h: 0.3, c: 0x9aa0a6, name: 'Монтажна коробка', note: '30 см' },
  panel: { h: 1.6, c: 0x777f8a, name: 'Щиток квартирний', note: '160 см' }
};
const powerG = new THREE.Group(); powerG.visible = false; house.add(powerG);
const platesG = new THREE.Group(), extraG = new THREE.Group(); house.add(platesG, extraG);
const extras = []; for (const [room, list] of EXTRA) for (const e of list) if (!e.only || P.closet) extras.push(Object.assign(e, { room, no: extras.length + 1 }));
let elecMode = false, dimsMode = false;
const NORM = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0] };
// which lamps each wall switch controls
const SWITCHES = [];
function swKeys(p) {
  const near = (x, z) => Math.abs(p.x - x) < 0.2 && Math.abs(p.z - z) < 0.2;
  return near(4.05, 3.3) ? ['kitchen', 'living', 'table'] : near(6.75, 2.95) ? ['room'] : near(8.4, 2.95) ? ['bed'] : near(8.47, 1.3) ? ['bath', 'wc'] : P.closet ? ['hall', 'pass', 'closet'] : ['hall'];
}
for (const p of P.power) if (p.k.startsWith('switch')) SWITCHES.push({ x: p.x, y: 0.9, z: p.z, f: p.f, keys: swKeys(p) });
SWITCHES.push({ x: 10.29, y: 0.68, z: 4.57, f: 'W', keys: ['bed'] }, { x: 10.29, y: 0.68, z: 6.79, f: 'W', keys: ['bed'] });
const plateGeo = new THREE.BoxGeometry(0.09, 0.09, 0.015), dotGeo = new THREE.SphereGeometry(0.032, 12, 8), plateMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 }), dotMats = {};
for (const p of P.power) {
  const k = POWER[p.k], [nx, nz] = NORM[p.f];
  plate(platesG, p.x, k.h, p.z, p.f, p.k.startsWith('switch') ? 'r'.repeat(swKeys(p).length) : { socket: 's', socket2: 'ss', kitchen: 'ss', net: 'n', intercom: 'i', switch: 'r', switch2: 'rr' }[p.k] || 'b');
  const dot = new THREE.Mesh(dotGeo, dotMats[k.c] || (dotMats[k.c] = new THREE.MeshBasicMaterial({ color: k.c })));
  dot.position.set(p.x + nx * 0.06, k.h, p.z + nz * 0.06);
  powerG.add(dot);
}
for (const e of extras) {
  const [nx, nz] = NORM[e.f]; plate(extraG, e.x + nx * 0.003, e.h, e.z + nz * 0.003, e.f, kindsOf(e));
  const dot = new THREE.Mesh(dotGeo, dotMats.extra || (dotMats.extra = new THREE.MeshBasicMaterial({ color: 0x1f8f5f }))); dot.position.set(e.x + nx * 0.06, e.h, e.z + nz * 0.06); powerG.add(dot);
}
// daylight through the windows: a soft wide spot just inside each glazed opening, pointing into the room
const winLights = []; let roofShade = null;
for (const w of P.walls) if (w.ext && w.axis === 'x' && w.t1 > 1) for (const h of (w.holes || [])) if (h.type !== 'door') {
  const cx = (h.a + h.b) / 2, L = new THREE.SpotLight(0xf3f1ec, 0, 5.5, 1.15, 1, 2.1); // short reach + fast decay: window light dies off across the room instead of painting the far wall
  L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.radius = 6; L.shadow.bias = -0.002; L.shadow.normalBias = 0.03; L.shadow.camera.near = 0.05;
  L.position.set(cx, 1.5, w.t1 - 0.12); L.target.position.set(cx, 0.4, w.t1 - 4); house.add(L, L.target);
  winLights.push({ L, w: h.b - h.a });
}
// the rest of our building around the flat (the floor above, the roof, the neighbours' flats beside us) — invisible,
// but it casts shadows, so sunlight can only come in through the windows and never through the ceiling
{
  const shadowOnly = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, shadowSide: THREE.DoubleSide });
  const block = (x1, z1, x2, z2, y1, y2) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x2 - x1, y2 - y1, z2 - z1), shadowOnly); m.position.set((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2); m.castShadow = true; m.layers.set(2); scene.add(m); return m; };
  roofShade = block(-40, -16, P.width + 40, P.depth + 0.3, H + 0.16, H + 3.6);      // floor above + roof (only while walking: the doll-house has no lid, so the sun shines in)
  block(-40, P.depth + 0.302, P.width + 40, P.depth + 0.32, H - 0.02, H + 0.3);
  block(-40, -16, -0.31, P.depth + 0.3, 0, H + 0.3);                   // flats on the left
  block(P.width + 0.31, -16, P.width + 40, P.depth + 0.3, 0, H + 0.3); // flats on the right
  block(-0.3, -16, P.width + 0.3, -0.31, 0, H + 0.3);                  // the corridor side
  // no direct sun in the hall: it has no window of its own, so the openings into the sunny rooms stay dark for sunbeams
  block(5.7, 2.87, 6.64, 2.91, 0, H); block(7.35, 2.87, 8.29, 2.91, 0, H); block(4.09, 0.6, 4.13, 2.9, 0, H);
  sun.shadow.camera.layers.enable(2); camera.layers.enable(2);
}
// ceiling — only while walking, so the doll-house view stays open
const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(P.width + 0.6, P.depth + 0.6), new THREE.MeshStandardMaterial({ color: 0xfbfaf7, roughness: 1, envMapIntensity: 1.7 }));
ceiling.rotation.x = Math.PI / 2; ceiling.position.set(CX, H, CZ); ceiling.visible = false; house.add(ceiling);
// ground outside
const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), M.ground);
ground.rotation.x = -Math.PI / 2; ground.position.set(CX, -0.02, CZ); ground.receiveShadow = true; ground.visible = false; scene.add(ground);

/* ================= finishing touches: skirting boards, merged geometry, soft contact shadows, sky, reflections ================= */
// skirting boards along every full-height wall (finished looks only)
const baseG = new THREE.Group(); house.add(baseG);
{
  const inWall = (x, z) => fullWalls.some(([x1, z1, x2, z2]) => x > x1 && x < x2 && z > z1 && z < z2);
  const BH = 0.07, BT = 0.012, STEP = 0.02;
  const piece = (x1, z1, x2, z2) => box(Math.min(x1, x2), Math.min(z1, z2), Math.max(x1, x2), Math.max(z1, z2), 0, BH, M.base, baseG, { cast: false });
  const run = (fixed, a, b, alongX, out) => { // out: ±1 — the side on which the wall stands
    let start = null;
    for (let t = a; t <= b + STEP; t += STEP) {
      const tt = t + STEP / 2, hit = tt < b && (alongX ? inWall(tt, fixed + out * 0.04) : inWall(fixed + out * 0.04, tt));
      if (hit && start == null) start = t;
      if (!hit && start != null) { if (t - start > 0.06) alongX ? piece(start, fixed, Math.min(t, b), fixed - out * BT) : piece(fixed, start, fixed - out * BT, Math.min(t, b)); start = null; }
    }
  };
  for (const r of P.rooms) if (!['Балкон', 'Ванна', 'Туалет'].includes(r.name)) for (const [x1, z1, x2, z2] of r.rects) { run(z1, x1, x2, true, -1); run(z2, x1, x2, true, 1); run(x1, z1, z2, false, -1); run(x2, z1, z2, false, 1); }
  for (const f of P.fixtures) if (f.type === 'vent') { const [x1, z1, x2, z2] = f.r; if (z1 > 0) continue; if (x1 < 5) piece(x2, z1, x2 + BT, z2 + BT); else piece(x1 - BT, z1, x1, z2 + BT); piece(x1, z2, x2, z2 + BT); }
}
// everything that never moves becomes one mesh per material: a few dozen draw calls instead of several hundred
for (const o of openables) { mergeStatic(o.g, true); o.g.traverse(m => { m.userData.openable = o.g; }); } // a door or a sash: one mesh per material, still tappable
mergeStatic(baseG); mergeStatic(radG); mergeStatic(archG); archG.userData.keep = true; mergeStatic(fx); mergeStatic(powerG); mergeStatic(platesG); mergeStatic(extraG); mergeStatic(wallsG);

// walls get a little darker towards the floor and (under a ceiling) towards the ceiling — cheap ambient occlusion in the shader
const wallAO = { value: 0 };
const depthShade = { value: 0 };          // 0 in doll/plan, 1 while walking
const DWIN = P.depth;                      // window wall is at z = DWIN; deeper into the room (smaller z) is darker
const DEPTH_GLSL = `diffuseColor.rgb *= 1.0 - uDepth * 0.42 * clamp((${DWIN.toFixed(2)} - vKvZ) / ${DWIN.toFixed(2)}, 0.0, 1.0);`;
// paint: every room can get its own wall colour. A small texture over the plan holds the colour of each room (alpha 0 = keep the
// style's colour); a wall fragment looks a few centimetres off its face — into the room it faces — and takes that room's colour.
const PB = { x0: -0.3, z0: -0.3, x1: P.width + 0.3, z1: P.depthWithBalcony + 0.3 }, PK = 30; // texels per metre
const PTW = Math.ceil((PB.x1 - PB.x0) * PK), PTH = Math.ceil((PB.z1 - PB.z0) * PK);
const paintData = new Uint8Array(PTW * PTH * 4);
const paintTex = new THREE.DataTexture(paintData, PTW, PTH, THREE.RGBAFormat);
paintTex.colorSpace = THREE.SRGBColorSpace; paintTex.magFilter = paintTex.minFilter = THREE.NearestFilter; paintTex.generateMipmaps = false; paintTex.needsUpdate = true;
const paintU = { tex: { value: paintTex }, box: { value: new THREE.Vector4(PB.x0, PB.z0, 1 / (PB.x1 - PB.x0), 1 / (PB.z1 - PB.z0)) } };
// accent walls: up to ACC_MAX single wall faces with their own colour. A: (normal along x ? 1 : 0, plane coord, from, to), B: (linear rgb, normal sign)
const ACC_MAX = 8;
const accU = { a: { value: Array.from({ length: ACC_MAX }, () => new THREE.Vector4()) }, b: { value: Array.from({ length: ACC_MAX }, () => new THREE.Vector4()) }, n: { value: 0 } };
// wallpaper: p = (along the wall, height) in metres → how much of the darker "ink" colour; edges softened by the pixel footprint
const PAT_GLSL = `float kvAA(float d, float r, float w) { return 1.0 - smoothstep(r - w, r + w, d); }
float kvPat(float id, vec2 p) {
  float w = max(length(fwidth(p)) * 0.75, 0.0008);
  if (id < 1.5) { float d = abs(fract(p.x / 0.13) - 0.5) * 0.13; return 0.75 * kvAA(d, 0.026, w) + 0.25 * kvAA(abs(d - 0.045), 0.003, w); }
  if (id < 2.5) { vec2 g = p / 0.1; g.x += 0.5 * mod(floor(g.y), 2.0); return kvAA(length(fract(g) - 0.5) * 0.1, 0.017, w); }
  if (id < 3.5) { vec2 f = abs(fract(vec2(p.x / 0.2, p.y / 0.28)) - 0.5); float d = abs(f.x + f.y - 0.5) * 0.17;
    vec2 c = abs(fract(vec2(p.x / 0.2, p.y / 0.28) + 0.5) - 0.5) * vec2(0.2, 0.28);
    return max(kvAA(d, 0.0028, w), kvAA(length(c), 0.013, w)); }
  if (id < 4.5) { vec2 f = (0.5 - abs(fract(p / 0.15) - 0.5)) * 0.15; return max(kvAA(min(f.x, f.y), 0.0035, w), 0.35 * kvAA(min(abs(f.x - 0.075), abs(f.y - 0.075)), 0.0018, w)); }
  float x = p.x + 0.028 * sin(p.y * 6.2832 / 0.24); float d = (0.5 - abs(fract(x / 0.14) - 0.5)) * 0.14;
  return kvAA(d, 0.0055, w * 1.4);
}`;
function paintShader(sh) {
  sh.uniforms.uPaint = paintU.tex; sh.uniforms.uPaintBox = paintU.box; sh.uniforms.uAccA = accU.a; sh.uniforms.uAccB = accU.b; sh.uniforms.uAccN = accU.n;
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vKpW;\nvarying vec3 vKpN;')
    .replace('#include <project_vertex>', '#include <project_vertex>\nvKpW = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvKpN = mat3(modelMatrix) * objectNormal;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vKpW;\nvarying vec3 vKpN;\nuniform sampler2D uPaint;\nuniform vec4 uPaintBox;\nuniform vec4 uAccA[${ACC_MAX}];\nuniform vec4 uAccB[${ACC_MAX}];\nuniform float uAccN;\n${PAT_GLSL}`)
    .replace('#include <color_fragment>', `#include <color_fragment>\n{ vec3 kn = normalize(vKpN); vec2 kq = (vKpW.xz + kn.xz * 0.06 - uPaintBox.xy) * uPaintBox.zw;\n  if (kq.x > 0.0 && kq.x < 1.0 && kq.y > 0.0 && kq.y < 1.0) { vec4 kc = texture2D(uPaint, kq);\n    if (kc.a > 0.5) { diffuseColor.rgb = kc.rgb; float pid = floor((1.0 - kc.a) * 255.0 + 0.5);\n      if (pid > 0.5 && abs(kn.y) < 0.5) { float m = kvPat(pid, vec2(abs(kn.x) > abs(kn.z) ? vKpW.z : vKpW.x, vKpW.y));\n        vec3 ink = dot(kc.rgb, vec3(0.2126, 0.7152, 0.0722)) > 0.16 ? kc.rgb * 0.7 : mix(kc.rgb, vec3(1.0), 0.3);\n        diffuseColor.rgb = mix(kc.rgb, ink, m); } } }\n  for (int i = 0; i < ${ACC_MAX}; i++) { if (float(i) >= uAccN) break; vec4 A = uAccA[i]; vec4 B = uAccB[i];\n    float pc = A.x > 0.5 ? vKpW.x : vKpW.z, al = A.x > 0.5 ? vKpW.z : vKpW.x, nc = A.x > 0.5 ? kn.x : kn.z;\n    if (abs(pc - A.y) < 0.025 && nc * B.w > 0.7 && al > A.z - 0.01 && al < A.w + 0.01) diffuseColor.rgb = B.rgb; } }`);
}
M.ext.onBeforeCompile = paintShader; M.ext.customProgramCacheKey = () => 'kv-ext-paint';
// ceiling colour of each room: the same kind of texture over the plan, read straight above the fragment
const ceilData = new Uint8Array(PTW * PTH * 4);
const ceilTex = new THREE.DataTexture(ceilData, PTW, PTH, THREE.RGBAFormat);
ceilTex.colorSpace = THREE.SRGBColorSpace; ceilTex.magFilter = ceilTex.minFilter = THREE.NearestFilter; ceilTex.generateMipmaps = false; ceilTex.needsUpdate = true;
const ceilU = { value: ceilTex }; // shared, so the side-by-side comparison can swap in another scheme's ceilings for one half of the screen
ceiling.material.customProgramCacheKey = () => 'kv-ceil-paint';
ceiling.material.onBeforeCompile = sh => {
  sh.uniforms.uCeilP = ceilU; sh.uniforms.uPaintBox = paintU.box;
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vKcW;').replace('#include <project_vertex>', '#include <project_vertex>\nvKcW = (modelMatrix * vec4(transformed, 1.0)).xz;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vKcW;\nuniform sampler2D uCeilP;\nuniform vec4 uPaintBox;')
    .replace('#include <color_fragment>', '#include <color_fragment>\n{ vec2 kq = (vKcW - uPaintBox.xy) * uPaintBox.zw; vec4 kc = texture2D(uCeilP, clamp(kq, 0.0, 1.0)); diffuseColor.rgb = mix(diffuseColor.rgb, kc.rgb, kc.a); }');
};
// while choosing ceilings from above (doll-house / plan), the painted ceilings hover over their rooms as see-through lids
const ceilLid = new THREE.Mesh(new THREE.PlaneGeometry(PB.x1 - PB.x0, PB.z1 - PB.z0), new THREE.MeshBasicMaterial({ map: ceilTex, transparent: true, opacity: 0.62, depthWrite: false, side: THREE.DoubleSide }));
ceilLid.rotation.x = -Math.PI / 2; ceilLid.position.set((PB.x0 + PB.x1) / 2, H, (PB.z0 + PB.z1) / 2); ceilLid.visible = false; ceilLid.renderOrder = 5; house.add(ceilLid);
// a face-up plane runs its v from +z to -z; the texture rows go with +z
{ const uv = ceilLid.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i)); uv.needsUpdate = true; }
function addWallAO(mat) {
  mat.customProgramCacheKey = () => 'kv-wall-ao-paint';
  mat.onBeforeCompile = sh => {
    sh.uniforms.uCeil = wallAO; sh.uniforms.uDepth = depthShade;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vKvY;\nvarying float vKvZ;').replace('#include <project_vertex>', '#include <project_vertex>\nvec4 _kvW = modelMatrix * vec4(transformed, 1.0);\nvKvY = _kvW.y;\nvKvZ = _kvW.z;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vKvY;\nvarying float vKvZ;\nuniform float uCeil;\nuniform float uDepth;')
      .replace('#include <color_fragment>', `#include <color_fragment>\ndiffuseColor.rgb *= 1.0 - 0.16 * exp(-max(vKvY, 0.0) * 6.0) - uCeil * 0.24 * exp(-max(${H.toFixed(2)} - vKvY, 0.0) * 5.0);\n${DEPTH_GLSL}`);

    paintShader(sh); // inserted right after color_fragment, so the shading above darkens the new colour too
  };
  return mat;
}
addWallAO(M.wall);
const daylight = bakeDaylight(P, fullWalls);
// daylight falls off with distance from the windows — apply to the kitchen surfaces (and anything passed hooks.addDepth)
function addDepthShade(mat) {
  mat.onBeforeCompile = sh => {
    sh.uniforms.uDepth = depthShade;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vKvZ;').replace('#include <project_vertex>', '#include <project_vertex>\nvKvZ = (modelMatrix * vec4(transformed, 1.0)).z;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vKvZ;\nuniform float uDepth;')
      .replace('#include <color_fragment>', `#include <color_fragment>\n${DEPTH_GLSL}`);
  };
  return mat;
}
addDepthShade(M.cabinet); addDepthShade(M.counter); addDepthShade(M.white);

// soft shadows painted once on a small canvas: along the walls and under the furniture (floor), along the walls (ceiling)
const AOK = 48, aoBox = { x0: -0.3, z0: -0.3, x1: P.width + 0.3, z1: P.depth + 0.3 };
function aoPaint(c, furniture) {
  const g = c.getContext('2d'), OFF = 4000;
  g.shadowColor = 'transparent'; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
  const blob = (x1, z1, x2, z2, blur, a, grow) => {
    g.shadowColor = `rgba(0,0,0,${a})`; g.shadowBlur = blur; g.shadowOffsetX = OFF; g.fillStyle = '#000';
    g.fillRect((x1 - grow - aoBox.x0) * AOK - OFF, (z1 - grow - aoBox.z0) * AOK, (x2 - x1 + grow * 2) * AOK, (z2 - z1 + grow * 2) * AOK);
  };
  for (const q of solids) {
    if (q[4] >= 3) continue;
    if (!q[4]) blob(q[0], q[1], q[2], q[3], 24, 0.5, 0.03);
    else if (furniture && !elecMode && !(q[4] === 1 && raw)) blob(q[0], q[1], q[2], q[3], 13, 0.42, 0.01);
  }
}
function aoPlane(y, side) {
  const c = document.createElement('canvas'); c.width = Math.round((aoBox.x1 - aoBox.x0) * AOK); c.height = Math.round((aoBox.z1 - aoBox.z0) * AOK);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(aoBox.x1 - aoBox.x0, aoBox.z1 - aoBox.z0),
    new THREE.MeshBasicMaterial({ map: t, blending: THREE.MultiplyBlending, premultipliedAlpha: true, transparent: true, depthWrite: false, toneMapped: false, fog: false, side }));
  m.rotation.x = -Math.PI / 2; m.position.set((aoBox.x0 + aoBox.x1) / 2, y, (aoBox.z0 + aoBox.z1) / 2); m.renderOrder = 2; house.add(m);
  return { c, t, m };
}
const aoFloor = aoPlane(0.004, THREE.FrontSide), aoCeil = aoPlane(H - 0.003, THREE.BackSide);
aoPaint(aoCeil.c, false); aoCeil.t.needsUpdate = true; aoCeil.m.visible = false;
function refreshAO() { aoPaint(aoFloor.c, true); aoFloor.t.needsUpdate = true; }

// sky: a soft gradient with the sun's glow where the real sun stands
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3(0, 1, 0) }, sunK: { value: 0 } };
const skyDome = new THREE.Mesh(new THREE.SphereGeometry(150, 32, 16), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform float sunK; varying vec3 vDir;
    void main(){ vec3 d = normalize(vDir); float h = d.y;
      vec3 c = mix(hor, top, pow(clamp(h, 0.0, 1.0), 0.55)); c = mix(c, hor * 0.92, smoothstep(0.0, -0.3, h));
      float s = max(dot(d, sunDir), 0.0);
      c += vec3(1.0, 0.86, 0.66) * sunK * (pow(s, 600.0) * 4.0 + pow(s, 24.0) * 0.28 + pow(s, 4.0) * 0.08);
      gl_FragColor = vec4(c, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
}));
skyDome.renderOrder = 10; skyDome.frustumCulled = false; scene.add(skyDome);

// reflections: a tiny painted room with a bright window wall on the +Z side (where our windows are), blurred once into an environment map
let envOK = false, envTex = null;
try {
  if (!renderer.capabilities.isWebGL2 || !(renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float'))) throw new Error('no float targets');
  const pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene();
  es.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 12), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec3 vDir; void main(){ vec3 d = normalize(vDir);
      vec3 c = mix(vec3(0.5, 0.47, 0.43), vec3(0.78, 0.77, 0.75), smoothstep(-0.5, 0.2, d.y)); c = mix(c, vec3(0.98, 0.97, 0.95), smoothstep(0.35, 0.9, d.y));
      c *= 0.75 + 0.35 * smoothstep(-0.6, 0.8, d.z);
      gl_FragColor = vec4(c, 1.0); }`
  })));
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.4), new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(4.6, 4.8, 5.1), side: THREE.DoubleSide }));
  pane.position.set(0, 1.2, 9); es.add(pane);
  envTex = pm.fromScene(es, 0.03).texture; pm.dispose(); envOK = true;
} catch (e) { /* no reflections on very old devices — everything else still works */ }

// outside: the courtyard and the building across it; our floor is the 3rd (≈6,4 m above the ground)
const SUN = { orient: store.get('orient', 150), gap: store.get('gap', 18), live: true, y: 0, m: 0, d: 0, h: 12 };
if (store.get('sunV', 0) < 2) { SUN.orient = 150; SUN.gap = 18; store.set('orient', 150); store.set('gap', 18); store.set('sunV', 2); } // checked against the satellite map: windows face SE ≈150°
let outside = null;
function buildOutside() {
  if (outside) { scene.remove(outside.group); outside.group.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  outside = buildSurroundings(P, { below: 6.45, gap: SUN.gap, floors: 4 });
  scene.add(outside.group); invalidate(true);
}
buildOutside();
function kyivNow() {
  const n = new Date(), f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Kyiv', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' });
  try { const p = Object.fromEntries(f.formatToParts(n).map(x => [x.type, x.value])); return { y: +p.year, m: +p.month - 1, d: +p.day, h: +p.hour + +p.minute / 60 }; }
  catch (e) { return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate(), h: n.getHours() + n.getMinutes() / 60 }; }
}
Object.assign(SUN, kyivNow());
if (Q.get('date')) { const [y, m, d] = Q.get('date').split('-').map(Number); Object.assign(SUN, { y, m: m - 1, d, live: false }); }
if (Q.get('hour')) { SUN.h = +Q.get('hour'); SUN.live = false; }
if (Q.get('orient')) SUN.orient = +Q.get('orient');
// sunWindow walks the whole day minute by minute; the panel asks for 17 days at every tick of a slider, so the answers are kept
const sunWinC = new Map();
function sunWin(m, d) { const k = [SUN.y, m, d, SUN.orient, SUN.gap, outside.top].join(); let w = sunWinC.get(k); if (!w) { if (sunWinC.size > 400) sunWinC.clear(); w = sunWindow(SUN.y, m, d, SUN.orient, blockAt); sunWinC.set(k, w); } return w; }
const blockAt = dl => Math.atan2(outside.top - 1.2, SUN.gap / Math.max(0.2, Math.cos(dl * Math.PI / 180))) * 180 / Math.PI;

/* ================= views ================= */
let mode = Q.get('mode') || store.get('mode', 'doll'); // doll | walk | plan
let tour = null; // the guided tour while it runs (see tourStart)
let lowWalls = store.get('low', false), evening = Q.get('night') ? true : store.get('evening', false);
const orbit = { yaw: store.get('yaw', -0.5), pitch: 0.95, dist: Math.min(26, 15 * Math.max(1, 1.15 / (innerWidth / Math.max(1, innerHeight)))), tx: CX, tz: CZ + 0.3 };
const walker = { x: P.start[0], z: P.start[1], yaw: P.start[2], pitch: -0.05, bob: 0, goal: null };
if (Q.get('yaw')) orbit.yaw = +Q.get('yaw');
walker.x = 2.2; walker.z = 7.0; walker.yaw = -0.35; // web: start in the living room, facing the kitchen
if (Q.get('wx')) { walker.x = +Q.get('wx'); walker.z = +Q.get('wz'); walker.yaw = +(Q.get('wyaw') || 0); }

function applyWalls() {
  const s = mode === 'walk' ? 1 : lowWalls ? 0.42 : 1;
  wallsG.scale.y = s; ceiling.visible = aoCeil.m.visible = mode === 'walk'; wallAO.value = mode === 'walk' ? 0.6 : 0; depthShade.value = 0;
  const full = mode === 'walk' || !lowWalls;
  // sunlight comes in through the windows only — never through the open top — whenever the walls stand full height
  // (doll-house and walk). With the walls cut down (low) or in the flat plan there is no lid to block, so the roof shade is off.
  stairG.visible = mode === 'walk'; roofShade.visible = true; sun.userData.full = full && mode !== 'plan'; // the sun comes in through the windows only, in every view
  if (interiorG) interiorG.traverse(o => { if (o.userData.wallLike) { o.scale.y = s; o.position.y = (o.userData.y1 + o.userData.h / 2) * s; } if (o.userData.hideLow) o.visible = full; });
  lampFin.visible = full && !raw; lampRaw.visible = full && raw; glowG.visible = full;
  invalidate(true);
}
// the user's own paint: { walls: { room: 0xRRGGBB }, floors: { room: floorKey } }, separately for each layout
const PAINT_KEY = 'paint.' + LAYOUT;
// wallpaper patterns (index = id in the shader; 0 = plain paint)
const PATS = ['Гладко', 'Смужки', 'Горошок', 'Ромби', 'Клітинка', 'Хвилі'];
let paintSet = store.get(PAINT_KEY, null);
if (Q.get('paint')) { try { paintSet = JSON.parse(Q.get('paint')); } catch (e) { paintSet = null; } } // test hook: ?paint={"walls":{"Спальня":12345},"floors":{…}}
function normPaint(ps) {
  if (!ps || typeof ps !== 'object') ps = {};
  if (!ps.walls || typeof ps.walls !== 'object') ps.walls = {};
  if (!ps.floors || typeof ps.floors !== 'object') ps.floors = {};
  if (!ps.ceil || typeof ps.ceil !== 'object') ps.ceil = {};
  if (!Array.isArray(ps.acc)) ps.acc = []; // accent walls: [{ ax: 'x'|'z' (normal axis), c, s (normal sign), a, b, col, room }]
  ps.acc = ps.acc.filter(w => w && (w.ax === 'x' || w.ax === 'z') && [w.c, w.s, w.a, w.b, w.col].every(Number.isFinite)).slice(-ACC_MAX);
  if (!ps.pat || typeof ps.pat !== 'object') ps.pat = {}; // wallpaper pattern of a room's walls: { room: 1…PATS.length-1 } (only with a wall colour)
  for (const k of Object.keys(ps.pat)) if (!(ps.pat[k] >= 1 && ps.pat[k] < PATS.length) || typeof ps.walls[k] !== 'number') delete ps.pat[k];
  return { walls: ps.walls, floors: ps.floors, ceil: ps.ceil, acc: ps.acc, pat: ps.pat };
}
paintSet = normPaint(paintSet);
// interior look: 'raw' (as it is now), 'base' (first finished version) or a designed style from interior.js
let look = Q.get('look') || (Q.get('raw') === '0' ? 'base' : Q.get('raw') === '1' ? 'raw' : null) || store.get('look', 'scandi');
if (!STYLES.some(st => st.id === look)) look = 'raw';
// furniture arrangement of the living-kitchen: 0 along the wall, 1 dining by the window, 2 corner sofa
let arrange = Q.get('arr') != null ? +Q.get('arr') : +store.get('arr', 0);
if (!(arrange >= 0 && arrange <= 7)) arrange = 0;
const ARRANGES = [
  ['Найзручніша', 'стіл торцем до стіни, вільний вхід, диван навпроти ТВ'],
  ['Їдальня біля вікна', 'обід у світлі + кухня-острів (П)'],
  ['Кутовий диван', 'Г-подібний лаунж у кутку'],
  ['Диван до вікна', 'лаунж на краєвид, два крісла'],
  ['Два дивани', 'навпроти через столик, вікно як фокус'],
  ['Робочий кут', 'диван під стіною + стіл-офіс біля вікна'],
  ['Острів по центру', 'їмо за островом, лаунж до вікон'],
  ['Г-кухня, півострів', 'стійка завертає вниз, обід біля вікна']
];
let raw = look === 'raw', interiorG = null, lampsLit = false, seasonG = null, seasonNow = 'none', seasonPick = Q.get('season') || store.get('season', 'auto'), lampKey = '', lightReady = false, lampAuto = false, seasonT = 0;
{ const s = SEASONS.find(q => q[0] === seasonPick); if (s && s[2] && !Q.get('date')) { SUN.m = s[2][0]; SUN.d = s[2][1]; SUN.live = false; } } // a season picked last time comes back with its date
let lampSt = Q.get('lamps') ? Object.fromEntries(Q.get('lamps').split(',').map(k => [k, true])) : store.get('lampSt', {}) || {};
const lampIsOn = l => lampSt[l.id] != null ? !!lampSt[l.id] : (l.ceil || l.auto) && lampAuto;
function applyLamps() {
  lampsLit = false;
  for (const l of lamps) { const on = lampIsOn(l); if (on) lampsLit = true; l.l.visible = on; l.l.intensity = on ? l.power : 0; if (l.bm) l.bm.color.set(on ? (l.lit || 0xfff2d6) : (l.dark || 0xb9b8b4)); if (l.bm) l.bm.userData.lit = on; if (l.glow) l.glow.visible = on; }
  { const s = lamps.find(l => l.id === 'led'); stripU.value.w = s && lampIsOn(s) && !elecMode ? 1.05 : 0; if (s) { const c = s.l.color; stripU.value.x = c.r; stripU.value.y = c.g; stripU.value.z = c.b; } }
  chipsState(); invalidate(true);
}
function lampToggle(ids) { const on = ids.some(id => { const l = lamps.find(q => q.id === id); return l && lampIsOn(l); }); for (const id of ids) lampSt[id] = !on; store.set('lampSt', lampSt); applyLamps(); }
const DEF = { wall: M.wall.color.getHex(), door: M.door.color.getHex(), cabinet: M.cabinet.color.getHex(), counter: M.counter.color.getHex() };
const styleFloorMats = new Map();
function styleFloor(f, key) {
  const k = key + ':' + f.w.toFixed(2) + ':' + f.h.toFixed(2);
  if (!styleFloorMats.has(k)) {
    const coarse = key === 'polished' || key === 'concrete';
    const t = floorTex(key).clone(); const src = floorTex(key), sz = src.tileSize; t.repeat.set(f.w * (sz ? 1 / sz[0] : coarse ? 0.4 : 0.7), f.h * (sz ? 1 / sz[1] : coarse ? 0.4 : 0.7)); if (sz) t.offset.set(-(8.59 / sz[0]) % 1, 0); t.needsUpdate = true; // a whole tile starts at the wall with the doors
    const nk = 'n:' + key; if (!floorCache[nk]) { const nt = new THREE.CanvasTexture(normalCanvas(src.bump || src.image, key === 'concrete' || key === 'polished' ? 0.6 : 1.1)); nt.wrapS = nt.wrapT = THREE.RepeatWrapping; nt.anisotropy = 8; floorCache[nk] = nt; }
    const nm = floorCache[nk].clone(); nm.repeat.copy(t.repeat); nm.offset.copy(t.offset); nm.rotation = t.rotation; nm.needsUpdate = true; // relief from the same picture
    styleFloorMats.set(k, new THREE.MeshStandardMaterial({ map: t, normalMap: nm, normalScale: new THREE.Vector2(0.6, 0.6), roughness: sz ? 0.42 : key.startsWith('tile') ? 0.22 : key === 'polished' ? 0.32 : key === 'concrete' ? 0.95 : key === 'stone' ? 0.6 : 0.5, envMapIntensity: key === 'concrete' ? 0.6 : 1 }));
  }
  return styleFloorMats.get(k);
}
function floorKeyFor(f, ps = paintSet) {
  const own = ps.floors[f.room]; if (own && FLOOR_MAKERS[own]) return own;
  const S = STYLES.find(st => st.id === look);
  return look === 'raw' ? 'concrete' : S.wall ? (S.floors[f.room] || S.floors[f.as] || 'oak') : f.key;
}
function applyFloors() { for (const f of floorMats) f.m.material = styleFloor(f, floorKeyFor(f)); invalidate(); }
function applyFinish() {
  const S = STYLES.find(st => st.id === look); raw = look === 'raw';
  const styled = !!S.wall;
  applyFloors();
  extraG.visible = !raw || elecMode;
  fx.visible = !raw && !elecMode; archG.visible = baseG.visible = !raw; for (const d of innerDoors) d.visible = !raw;
  if (raw) for (const o of openables) if (o.inner && !o.open) toggleOpenable(o);
  M.wall.color.set(styled ? S.wall : DEF.wall); M.door.color.set(styled ? S.door : DEF.door);
  for (const [m, c] of [[M.counter, S.counter], [M.door, S.door]]) { // timber gets its grain, painted or stone ones stay smooth
    const timber = styled ? [0xc9a77c, 0x8d6a4a, 0xb79a78].includes(c) : m === M.door;
    if (timber && !m.map) surface(m, 'wood', 0.5); else if (!timber && m.map) m.map = m.normalMap = null;
    m.needsUpdate = true;
  }
  M.cabinet.color.set(styled ? S.cabinet : DEF.cabinet); M.counter.color.set(styled ? S.counter : DEF.counter);
  if (interiorG) { house.remove(interiorG); interiorG.traverse(o => { if (o.geometry && !o.geometry.userData.cached) o.geometry.dispose(); if (o.material && o.material.userData.own) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); interiorG = null; }
  for (let i = solids.length - 1; i >= 0; i--) if (solids[i][4] === 2) solids.splice(i, 1);
  if (styled) { interiorG = buildInterior(S, P, solids, { canvasTex, addWallAO, addDepth: addDepthShade, layout: arrange }); mergeStatic(interiorG); interiorG.visible = !elecMode; house.add(interiorG); }
  triUV(house); useDaylight(house);
  refreshAO();
  // small lamps that come with the furniture, and the season's decorations
  for (const l of lamps.splice(ceilLamps)) house.remove(l.l);
  if (seasonG) { house.remove(seasonG); seasonG.traverse(o => { if (o.geometry) o.geometry.dispose(); }); seasonG = null; }
  if (styled) {
    const id = seasonPick === 'none' ? 'none' : seasonFor(SUN.m, SUN.d), sp = interiorG.userData.spots.slice(); seasonNow = id;
    seasonG = buildSeason(id, { S, P, LAY: look === 'jysk' ? 0 : arrange, spots: sp, solids }); mergeStatic(seasonG); seasonG.visible = !elecMode; house.add(seasonG); triUV(seasonG); useDaylight(seasonG);
    for (const q of sp) { const l = new THREE.PointLight(0xffd29a, 0, 6, 1.6); l.position.set(q.x, q.y, q.z); house.add(l); lamps.push(Object.assign({ l }, q)); }
  }
  const key = lamps.map(l => l.id + l.x.toFixed(2) + l.z.toFixed(2)).join(); if (key !== lampKey) { lampKey = key; bakeLamps(P, fullWalls, lamps); }
  lamps.forEach((l, i) => { l.l.distance = LAMP_REACH + i * 0.01; l.l.color.set(l.col || (styled ? S.lamp : 0xffd29a)); if (!l.col) l.l.color.lerp(new THREE.Color(0xffffff), ['bath', 'wc', 'kitchen', 'closet', 'led'].includes(l.id) ? 0.8 : 0.5); });
  chipsBuild(); if (lightReady) applyLamps();
  $('vFinish').textContent = S.short; $('bFinish').classList.toggle('on', look !== 'raw');
  applyWalls();
}
function openStyles() {
  const p = $('styles');
  if (!p.hidden) { p.hidden = true; return; }
  const LAYOUTS = [['plan', 'Як у забудовника', 'відкритий передпокій'], ['closet', 'З гардеробною', 'гардеробна біля кухні, прохід 114 см']];
  p.innerHTML = '<div class="sec">Планування</div>' + LAYOUTS.map(([id, n, sub]) => `<button class="chip${id === LAYOUT ? ' on' : ''}" data-layout="${id}"><b>${n}</b><span>${sub}</span></button>`).join('') +
    '<div class="sec">Інтер\'єр</div>' + STYLES.map(st => `<button class="chip${st.id === look ? ' on' : ''}" data-id="${st.id}"><b>${st.name}</b><span>${st.sub}</span></button>`).join('') +
    '<div class="sec">Сезонний декор</div><div class="row2">' + SEASONS.map(([id, n]) => `<button class="mini${id === (seasonPick === 'none' ? 'none' : SUN.live ? 'auto' : seasonFor(SUN.m, SUN.d) === 'none' ? '' : seasonFor(SUN.m, SUN.d)) ? ' on' : ''}" data-season="${id}">${n}</button>`).join('') + '</div>' +
    '<div class="sec">Розстановка меблів</div>' + ARRANGES.map(([n, sub], i) => `<button class="chip${i === arrange ? ' on' : ''}" data-arr="${i}"><b>${n}</b><span>${sub}</span></button>`).join('');
  p.querySelectorAll('[data-layout]').forEach(c => c.addEventListener('click', () => { if (c.dataset.layout === LAYOUT) { p.hidden = true; return; } store.set('layout', c.dataset.layout); location.reload(); }));
  p.querySelectorAll('.chip[data-id]').forEach(c => c.addEventListener('click', () => { look = c.dataset.id; store.set('look', look); applyFinish(); p.hidden = true; }));
  p.querySelectorAll('[data-season]').forEach(c => c.addEventListener('click', () => { seasonPick = c.dataset.season; store.set('season', seasonPick); const s = SEASONS.find(q => q[0] === seasonPick); if (s[2]) { SUN.m = s[2][0]; SUN.d = s[2][1]; SUN.live = false; applyLight(); } else if (seasonPick === 'auto') { Object.assign(SUN, kyivNow(), { live: true }); applyLight(); } if (look === 'raw' || look === 'base') { look = 'scandi'; store.set('look', look); } applyFinish(); p.hidden = true; }));
  p.querySelectorAll('[data-arr]').forEach(c => c.addEventListener('click', () => { arrange = +c.dataset.arr; store.set('arr', arrange); if (look === 'raw' || look === 'base') { look = 'scandi'; store.set('look', look); } applyFinish(); p.hidden = true; }));
  p.hidden = false;
}
const SKY_DAY = new THREE.Color(0xcfe0ee), SKY_DUSK = new THREE.Color(0xe8b48a), SKY_NIGHT = new THREE.Color(0x0e1222);
const TOP_DAY = new THREE.Color(0x4f8fd8), TOP_DUSK = new THREE.Color(0x5d6f9e), TOP_NIGHT = new THREE.Color(0x04060e);
function applyLight() {
  const st = sunAt(kyivDate(SUN.y, SUN.m, SUN.d, SUN.h));
  const el = evening ? -20 : st.el, day = THREE.MathUtils.smoothstep(el, -6, 12);
  const sky = SKY_NIGHT.clone().lerp(SKY_DUSK, THREE.MathUtils.smoothstep(el, -8, 2)).lerp(SKY_DAY, THREE.MathUtils.smoothstep(el, 2, 18));
  scene.background = sky; if (scene.fog) scene.fog.color.copy(sky); else scene.fog = new THREE.Fog(sky, 60, 160);
  const dusk = THREE.MathUtils.smoothstep(el, -8, 2), noon = THREE.MathUtils.smoothstep(el, 2, 18);
  skyU.hor.value.copy(sky); skyU.top.value.copy(TOP_NIGHT).lerp(TOP_DUSK, dusk).lerp(TOP_DAY, noon);
  skyU.sunDir.value.copy(dirTo(st.az, st.el, SUN.orient)); skyU.sunK.value = evening ? 0 : THREE.MathUtils.smoothstep(st.el, -3, 5);
  // inside, daylight comes only through the windows; the sky fill is kept low while walking
  const walkM = mode === 'walk';
  const useEnv = envOK && !lite; // 'lite' shading: no reflections and no window lamps, the sky fill makes up for them
  if (scene.environment !== (useEnv ? envTex : null)) scene.environment = useEnv ? envTex : null;
  hemi.intensity = walkM ? 0.05 + 0.08 * day : 0.1 + 0.5 * day;
  scene.environmentIntensity = walkM ? 0.05 + 0.12 * day : 0.08 + 0.3 * day;
  winFill.intensity = 0; // it had no shadows and shone through walls; see daylight.js
  if (!useEnv) hemi.intensity = walkM ? 0.1 + 0.6 * day : 0.2 + 0.8 * day;
  hemi.groundColor.set(useEnv ? 0xa89e90 : 0xd6d0c6);
  if (walkM && !evening) { hemi.intensity += 1.9 * day; hemi.groundColor.set(0xe0d9ce); if (useEnv) scene.environmentIntensity += 0.45 * day; }
  if (!walkM && !evening) { hemi.intensity += 0.95 * day; hemi.groundColor.set(0xe0d9ce); if (useEnv) scene.environmentIntensity += 0.2 * day; } // web: bounced daylight, so white walls read as white
  for (const { L, w } of winLights) { L.intensity = evening ? 0 : (walkM ? 4 : 3) * w * day; L.visible = !lite && L.intensity > 0.02; }
  dayU.k.value = evening ? 0 : (walkM ? 1 : 0.6) * day;
  outdoorGlow(walkM ? 0.22 * day : 0.04 * day);
  const night = evening || el < -4;
  document.body.classList.toggle('night', night);
  sun.intensity = el > 0 && sun.userData.full !== false ? 2.8 * THREE.MathUtils.smoothstep(el, 0, 10) : 0; sun.visible = sun.intensity > 0.02;
  sun.color.setHSL(0.09, 0.9, 0.55 + 0.4 * THREE.MathUtils.smoothstep(el, 0, 25));
  sun.position.copy(dirTo(st.az, Math.max(el, 1), SUN.orient).multiplyScalar(45)).add(sun.target.position);
  if (interiorG && seasonPick !== 'none' && seasonFor(SUN.m, SUN.d) !== seasonNow) { clearTimeout(seasonT); seasonT = setTimeout(applyFinish, 150); }
  lampAuto = evening || el < 2; lightReady = true; glowG.visible = walkM || !lowWalls; applyLamps();
  $('bLight').classList.toggle('on', evening);
  $('vLight').textContent = evening ? 'Вечір' : 'День';
  $('vSun').textContent = hhmm(SUN.h); $('bSun').title = SUN.d + ' ' + MNAMES[SUN.m];
  outside.setSeason(SUN.m);
  if (!$('sunp').hidden) { sunPanelText(st); if ($('sunYear')) { $('sunYear').innerHTML = sunYearHTML(); $('sunYear').querySelectorAll('[data-m]').forEach(el => el.onclick = () => { SUN.m = +el.dataset.m; SUN.d = 21; SUN.live = false; p2close(); applyLight(); openSun(); }); } }
  if ($('sunFacts')) $('sunFacts').innerHTML = sunFactsHTML();
  invalidate(true);
}
const DIRS = [['Пн', 0], ['ПнСх', 45], ['Сх', 90], ['ПдСх', 135], ['Пд', 180], ['ПдЗх', 225], ['Зх', 270], ['ПнЗх', 315]];
const DATES = [['Сьогодні', null], ['Весна', [3, 20]], ['Літо', [6, 15]], ['Осінь', [9, 15]], ['Зима', [0, 20]]];
const MNAMES = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
const doy = (m, d) => Math.round((Date.UTC(2026, m, d) - Date.UTC(2026, 0, 1)) / 864e5) + 1;
const fromDoy = n => { const t = new Date(Date.UTC(2026, 0, n)); return [t.getUTCMonth(), t.getUTCDate()]; };
function sunPanelText(st) {
  const w = sunWin(SUN.m, SUN.d);
  const dname = DIRS.reduce((a, b) => Math.abs(((SUN.orient - b[1] + 540) % 360) - 180) < Math.abs(((SUN.orient - a[1] + 540) % 360) - 180) ? b : a)[0];
  $('sunInfo').innerHTML = `Схід ${hhmm(w.rise)} · захід ${hhmm(w.set)}<br>` +
    (w.from != null ? `Пряме сонце у вікнах: <b>${hhmm(w.from)}–${hhmm(w.to)}</b>` : 'Цього дня пряме сонце у вікна не потрапляє') +
    `<br><small>Вікна дивляться на ${SUN.orient}° (${dname}); будинок навпроти — 4 поверхи, ${SUN.gap} м. Зараз сонце: висота ${st.el.toFixed(0)}°, азимут ${st.az.toFixed(0)}°.</small>`;
}
function sunFactsHTML() {
  const nm = DIRS.reduce((a, b) => Math.abs(((SUN.orient - b[1] + 540) % 360) - 180) < Math.abs(((SUN.orient - a[1] + 540) % 360) - 180) ? b : a)[0];
  const row = (a, b) => `<div class="row"><span>${a}</span><b>${b}</b></div>`;
  const w = (m, d) => { const x = sunWin(m, d); return x.from != null ? hhmm(x.from) + '–' + hhmm(x.to) : 'немає'; };
  return row('Вікна дивляться', `${nm}, ${SUN.orient}°`) + row('Поверх', '3-й, ≈6,4 м над землею') + row('Будинок навпроти', `4 поверхи, ≈${SUN.gap} м`) +
    row('Сонце у вікнах 21 червня', w(5, 21)) + row('21 березня / 23 вересня', w(2, 21) + ' / ' + w(8, 23)) + row('21 грудня', w(11, 21));
}
const MONTHS = ['Січ', 'Лют', 'Бер', 'Кві', 'Тра', 'Чер', 'Лип', 'Сер', 'Вер', 'Жов', 'Лис', 'Гру'];
function sunYearHTML() {
  return MONTHS.map((n, m) => { const w = sunWin(m, 21); const h = w.from != null ? w.to - w.from : 0;
    return `<div data-m="${m}" class="${m === SUN.m ? 'on' : ''}"><span>${n}</span><i style="width:${Math.round(h / 11 * 100)}%"></i><b>${w.from != null ? hhmm(w.from) + '–' + hhmm(w.to) : 'немає'}</b></div>`; }).join('');
}
function p2close() { $('sunp').hidden = true; }
function openSun() {
  const p = $('sunp'); if (!p.hidden) { p.hidden = true; return; }
  dayEnd();
  $('styles').hidden = true;
  const today = kyivNow();
  p.innerHTML = `<b class="ttl">Сонце над Львовом</b>
    <div class="row2">${DATES.map(([n, v], i) => `<button class="mini${(v ? v[0] === SUN.m && v[1] === SUN.d : SUN.m === today.m && SUN.d === today.d) ? ' on' : ''}" data-date="${i}">${n}</button>`).join('')}</div>
    <label class="lab">Дата: <b id="sunD">${SUN.d} ${MNAMES[SUN.m]}</b></label>
    <input type="range" id="sunDay" min="1" max="365" step="1" value="${doy(SUN.m, SUN.d)}">
    <label class="lab">Час: <b id="sunT">${hhmm(SUN.h)}</b> <button class="mini" id="sunNow">Зараз</button></label>
    <input type="range" id="sunH" min="4" max="22" step="0.0833" value="${SUN.h}">
    <button class="mini play" id="sunPlay"><svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg> Прожити день — сонце від сходу до заходу за пів хвилини</button>
    <label class="lab">Куди дивляться вікна</label>
    <div class="row2">${DIRS.map(([n, a]) => `<button class="mini${Math.abs(SUN.orient - a) < 23 ? ' on' : ''}" data-or="${a}">${n}</button>`).join('')}</div>
    <input type="range" id="sunO" min="0" max="359" step="1" value="${SUN.orient}">
    <label class="lab">До будинку навпроти: <b id="sunGv">${SUN.gap} м</b></label>
    <input type="range" id="sunG" min="12" max="50" step="1" value="${SUN.gap}">
    <div id="sunInfo" class="info"></div>
    <label class="lab">Сонце у вікнах протягом року</label>
    <div id="sunYear" class="year"></div>`;
  p.hidden = false;
  p.querySelectorAll('[data-date]').forEach(b => b.onclick = () => { const v = DATES[+b.dataset.date][1], t = kyivNow(); SUN.y = t.y; if (v) { SUN.m = v[0]; SUN.d = v[1]; } else { SUN.m = t.m; SUN.d = t.d; } SUN.live = false; p.hidden = true; applyLight(); openSun(); });
  p.querySelectorAll('[data-or]').forEach(b => b.onclick = () => { SUN.orient = +b.dataset.or; store.set('orient', SUN.orient); p.hidden = true; applyLight(); openSun(); });
  $('sunDay').oninput = e => { const [m, d] = fromDoy(+e.target.value); SUN.m = m; SUN.d = d; SUN.live = false; $('sunD').textContent = d + ' ' + MNAMES[m]; applyLight(); };
  $('sunH').oninput = e => { SUN.h = +e.target.value; SUN.live = false; $('sunT').textContent = hhmm(SUN.h); applyLight(); };
  $('sunO').oninput = e => { SUN.orient = +e.target.value; store.set('orient', SUN.orient); applyLight(); };
  $('sunG').oninput = e => { SUN.gap = +e.target.value; store.set('gap', SUN.gap); $('sunGv').textContent = SUN.gap + ' м'; buildOutside(); applyLight(); };
  $('sunNow').onclick = () => { dayEnd(); Object.assign(SUN, kyivNow(), { live: true }); p.hidden = true; applyLight(); openSun(); };
  $('sunPlay').onclick = dayStart;
  applyLight();
}
setInterval(() => { if (SUN.live) { Object.assign(SUN, kyivNow()); applyLight(); } }, 60000);
/* ---------- «Прожити день»: the sun runs from sunrise to sunset in half a minute, the sunbeams crawl across the floors ----------
   15 light updates a second (applyLight + one shadow pass each) keep the tablet near 30 fps; the bar can be scrubbed. */
const DAY = { on: false, play: false, speed: 1, t0: 0, t1: 0, w: null, timer: 0, last: 0 };
const DAY_SECS = 32; // a whole day at 1×
function dayStart() {
  const w = sunWin(SUN.m, SUN.d); if (w.rise == null) return;
  DAY.w = w; DAY.t0 = Math.max(4, w.rise - 0.6); DAY.t1 = Math.min(22, w.set + 0.6);
  if (!DAY.on || SUN.h < DAY.t0 || SUN.h >= DAY.t1 - 0.05) SUN.h = DAY.t0;
  if (evening) { evening = false; store.set('evening', false); } // «Вечір» forces night lamps; the day plays in real light
  SUN.live = false; DAY.on = true; $('sunp').hidden = true; document.body.classList.add('dayplay');
  dayBarBuild(); dayPlay(true);
}
function dayPlay(on) {
  DAY.play = on; clearInterval(DAY.timer); DAY.last = performance.now();
  if (on) { if (SUN.h >= DAY.t1 - 0.01) SUN.h = DAY.t0; DAY.timer = setInterval(dayTick, 66); }
  dayBarSync();
}
function dayTick() {
  const now = performance.now(), dt = Math.min(0.25, (now - DAY.last) / 1000); DAY.last = now;
  SUN.h = Math.min(DAY.t1, SUN.h + dt * DAY.speed * (DAY.t1 - DAY.t0) / DAY_SECS);
  applyLight(); dayBarSync();
  if (SUN.h >= DAY.t1) dayPlay(false);
}
function dayEnd() { if (!DAY.on) return; DAY.on = false; dayPlay(false); document.body.classList.remove('dayplay'); $('daybar').hidden = true; }
const dayX = h => (h - DAY.t0) / (DAY.t1 - DAY.t0) * 100;
function dayBarBuild() {
  const b = $('daybar'), w = DAY.w; b.hidden = false;
  const beam = w.from != null ? `<em class="beam" style="left:${dayX(w.from)}%;width:${dayX(w.to) - dayX(w.from)}%"></em>` : '';
  const ticks = []; for (let h = Math.ceil(DAY.t0); h <= DAY.t1; h++) if (h % 3 === 0) ticks.push(`<u style="left:${dayX(h)}%">${h}</u>`);
  b.innerHTML = `<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    <span class="dt"><b id="dayT"></b><small>${SUN.d} ${MNAMES[SUN.m]}</small></span>
    <span class="trk" id="dayTrk"><span class="sky" style="--r:${dayX(w.rise)}%;--s:${dayX(w.set)}%"></span>${beam}${ticks.join('')}<i id="dayDot"></i></span>
    <button id="dayPP" aria-label="Пауза"></button><button id="daySp">1×</button><button id="dayX" class="dk">Готово</button>`;
  $('dayPP').onclick = () => dayPlay(!DAY.play);
  $('daySp').onclick = () => { DAY.speed = DAY.speed === 1 ? 2 : DAY.speed === 2 ? 0.5 : 1; dayBarSync(); };
  $('dayX').onclick = dayEnd;
  const trk = $('dayTrk');
  const seek = e => { const r = trk.getBoundingClientRect(); SUN.h = DAY.t0 + Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * (DAY.t1 - DAY.t0); DAY.last = performance.now(); applyLight(); dayBarSync(); };
  trk.onpointerdown = e => { trk.setPointerCapture(e.pointerId); trk.onpointermove = seek; seek(e); };
  trk.onpointerup = trk.onpointercancel = () => { trk.onpointermove = null; };
}
function dayBarSync() {
  if (!DAY.on) return;
  const w = DAY.w, inSun = w.from != null && SUN.h >= w.from && SUN.h <= w.to;
  $('dayT').textContent = hhmm(SUN.h); $('dayT').classList.toggle('sun', inSun);
  $('dayDot').style.left = dayX(SUN.h) + '%';
  $('dayPP').innerHTML = DAY.play ? '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg>';
  $('dayPP').setAttribute('aria-label', DAY.play ? 'Пауза' : 'Грати');
  $('daySp').textContent = (DAY.speed === 0.5 ? '½' : DAY.speed) + '×';
}
function setMode(m) {
  if (m !== 'walk' && tour) tourEnd(false);
  mode = m; store.set('mode', m);
  document.body.classList.toggle('walking', m === 'walk');
  document.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === m));
  $('joy').hidden = m !== 'walk'; $('bWalls').hidden = m === 'walk';
  if (m === 'plan') { orbit.tx = CX + 0.6; orbit.tz = P.depthWithBalcony / 2 - 0.3; } else if (m === 'doll') { orbit.tx = CX; orbit.tz = CZ + 0.3; }
  applyWalls(); resize(); applyLight(); if (tapeReady) rebuildTape(); // the tape is thinner up close
  if (tapeReady && paintOn) paintBar(); // the ceiling lids and the hint depend on the view
}

function updateCamera() {
  if (mode === 'walk') camera.layers.enable(1); else camera.layers.disable(1); // hide the building across the street in the doll-house and plan views
  if (mode === 'walk') {
    camera.fov = 70;
    const eye = 1.6 + Math.sin(walker.bob) * 0.025;
    camera.position.set(walker.x, eye, walker.z);
    const cp = Math.cos(walker.pitch);
    camera.lookAt(walker.x + Math.sin(walker.yaw) * cp, eye + Math.sin(walker.pitch), walker.z - Math.cos(walker.yaw) * cp);
  } else {
    const pitch = mode === 'plan' ? Math.PI / 2 - 0.001 : orbit.pitch, yaw = mode === 'plan' ? 0 : orbit.yaw;
    camera.fov = mode === 'plan' ? 30 : 45;
    const d = mode === 'plan' ? planDist() : orbit.dist;
    camera.position.set(orbit.tx + Math.sin(yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d, orbit.tz + Math.cos(yaw) * Math.cos(pitch) * d);
    camera.lookAt(orbit.tx, 0, orbit.tz);
  }
  camera.updateProjectionMatrix(); skyDome.position.copy(camera.position);
}
function planDist() { // fit the whole plan on screen
  const a = camera.aspect, f = Math.tan(THREE.MathUtils.degToRad(30 / 2));
  return Math.max((P.depthWithBalcony + 2.4) / 2 / f, (P.width + 3.2) / 2 / f / a) + H;
}

/* ================= walking with collisions ================= */
const RAD = 0.22;
function blocked(x, z, R = RAD) {
  if (x < -0.05 || z < -0.05 || x > P.width + 0.05 || z > P.depthWithBalcony) return true;
  for (const [x1, z1, x2, z2, isFx] of solids) {
    if (isFx && raw) continue;
    const cx = Math.max(x1, Math.min(x, x2)), cz = Math.max(z1, Math.min(z, z2));
    if ((x - cx) ** 2 + (z - cz) ** 2 < R * R) return true;
  }
  return false;
}
function walk(dx, dz) {
  const nx = walker.x + dx, nz = walker.z + dz;
  if (!blocked(nx, nz)) { walker.x = nx; walker.z = nz; }
  else if (!blocked(nx, walker.z)) walker.x = nx;
  else if (!blocked(walker.x, nz)) walker.z = nz;
}

/* ================= input ================= */
const cv = renderer.domElement;
const ptrs = new Map();
let joy = null; // {id, ox, oy, x, y}
cv.addEventListener('pointerdown', e => {
  cv.setPointerCapture(e.pointerId);
  ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() });
  hideTip();
});
cv.addEventListener('pointermove', e => {
  const p = ptrs.get(e.pointerId); if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y;
  if (ptrs.size === 1) {
    if (mode === 'walk') { walker.yaw += dx * 0.005; walker.pitch = Math.max(-1.1, Math.min(1.1, walker.pitch - dy * 0.004)); }
    else if (mode === 'doll') { orbit.yaw -= dx * 0.006; orbit.pitch = Math.max(0.25, Math.min(1.45, orbit.pitch + dy * 0.004)); }
    else panBy(dx, dy);
  } else if (ptrs.size === 2 && mode !== 'walk') {
    const [a, b] = [...ptrs.values()];
    const before = Math.hypot(a.x - b.x, a.y - b.y);
    p.x = e.clientX; p.y = e.clientY;
    const after = Math.hypot(a.x - b.x, a.y - b.y);
    if (mode === 'doll') orbit.dist = Math.max(4, Math.min(28, orbit.dist * before / Math.max(1, after)));
    panBy(dx / 2, dy / 2);
    return;
  }
  p.x = e.clientX; p.y = e.clientY;
});
function panBy(dx, dy) {
  const k = (mode === 'plan' ? planDist() : orbit.dist) * 0.0016;
  const yaw = mode === 'plan' ? 0 : orbit.yaw;
  const s = Math.sin(yaw), c = Math.cos(yaw);
  orbit.tx -= (c * dx + s * dy) * k;
  orbit.tz -= (-s * dx + c * dy) * k;
  orbit.tx = Math.max(-2, Math.min(P.width + 2, orbit.tx)); orbit.tz = Math.max(-2, Math.min(P.depthWithBalcony + 2, orbit.tz));
}
function endPtr(e) {
  const p = ptrs.get(e.pointerId); ptrs.delete(e.pointerId);
  if (p && performance.now() - p.t < 300 && Math.hypot(e.clientX - p.sx, e.clientY - p.sy) < 8) tapAt(e.clientX, e.clientY);
  invalidate();
}
cv.addEventListener('pointerup', endPtr);
cv.addEventListener('pointercancel', e => ptrs.delete(e.pointerId));
cv.addEventListener('wheel', e => { orbit.dist = Math.max(4, Math.min(28, orbit.dist * (1 + e.deltaY * 0.001))); invalidate(); }, { passive: true });
// any button, slider or key may change the picture
for (const ev of ['click', 'input', 'keydown', 'keyup']) addEventListener(ev, () => invalidate(true), true);
window.resumeAll = () => invalidate(true);

// joystick for walking
const jb = $('joy'), jk = $('knob');
jb.addEventListener('pointerdown', e => { e.stopPropagation(); jb.setPointerCapture(e.pointerId); const r = jb.getBoundingClientRect(); joy = { id: e.pointerId, cx: r.left + r.width / 2, cy: r.top + r.height / 2, x: 0, y: 0 }; moveJoy(e); });
jb.addEventListener('pointermove', e => { if (joy && joy.id === e.pointerId) moveJoy(e); });
const endJoy = () => { joy = null; jk.style.transform = ''; };
jb.addEventListener('pointerup', endJoy); jb.addEventListener('pointercancel', endJoy);
function moveJoy(e) {
  let dx = e.clientX - joy.cx, dy = e.clientY - joy.cy; const L = Math.hypot(dx, dy), R = 46;
  if (L > R) { dx *= R / L; dy *= R / L; }
  joy.x = dx / R; joy.y = dy / R; jk.style.transform = `translate(${dx}px,${dy}px)`;
}
const keys = new Set();
const KC = { KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd' };
addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName || '')) return; if (e.key.startsWith('Arrow') && mode === 'walk') e.preventDefault(); keys.add(KC[e.code] || e.key); });
addEventListener('keyup', e => keys.delete(KC[e.code] || e.key)); addEventListener('blur', () => keys.clear());

// tap a room in doll/plan view → walk into it
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
function tapAt(x, y) {
  if (paintOn) { paintTap(x, y); return; }
  if (tapeOn) { tapeTap(x, y); return; }
  if (tapOpenable(x, y)) return;
  if (mode === 'walk') { // tap the floor → walk there
    ndc.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera);
    const hit = new THREE.Vector3(); if (!ray.ray.intersectPlane(floorPlane, hit)) return;
    if (hit.distanceTo(camera.position) > 14) return;
    walker.goal = { x: hit.x, z: hit.z, stuck: 0 }; showMarker(hit.x, hit.z); return;
  }
  ndc.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera);
  const hit = new THREE.Vector3(); if (!ray.ray.intersectPlane(floorPlane, hit)) return;
  const room = P.rooms.find(r => r.rects.some(([x1, z1, x2, z2]) => hit.x >= x1 && hit.x <= x2 && hit.z >= z1 && hit.z <= z2));
  if (!room) return;
  showTip(x, y, room, hit);
}
let tipRoom = null, tipHit = null;
function showTip(x, y, room, hit) {
  const t = $('tip'); tipRoom = room; tipHit = hit.clone();
  const lab = roomLabels.find(l => l.name === room.name);
  t.innerHTML = `<b>${room.name}</b><span>${lab.area.toFixed(2).replace('.', ',')} м²</span><button id="goIn">Зайти сюди</button><div class="tl">${lamps.filter(l => room.rects.some(([a, b, c, d]) => l.x >= a && l.x <= c && l.z >= b && l.z <= d)).map(l => `<button type="button" data-lamp="${l.id}"><i></i>${l.name}</button>`).join('')}</div>`;
  t.querySelectorAll('[data-lamp]').forEach(b => { b.onclick = () => lampToggle([b.dataset.lamp]); }); chipsState();
  t.hidden = false; t.style.left = Math.min(innerWidth - 190, x + 10) + 'px'; t.style.top = Math.max(10, y - 90) + 'px';
  $('goIn').onclick = () => {
    if (!blocked(tipHit.x, tipHit.z)) { walker.x = tipHit.x; walker.z = tipHit.z; }
    else { walker.x = room.label[0]; walker.z = room.label[1]; }
    // look towards the room's window side
    walker.yaw = Math.PI; walker.pitch = -0.05; hideTip(); setMode('walk');
  };
}
function hideTip() { $('tip').hidden = true; }

/* ================= walking helpers: target ring and minimap ================= */
const marker = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.22, 32), new THREE.MeshBasicMaterial({ color: 0xc9733a, transparent: true, opacity: 0.85, depthWrite: false }));
marker.rotation.x = -Math.PI / 2; marker.visible = false; scene.add(marker);
function showMarker(x, z) { marker.position.set(x, 0.02, z); marker.visible = true; }
function hideMarker() { marker.visible = false; }
const mm = $('minimap'), mx = mm.getContext('2d');
const MM_PAD = 8;
function mmScale() { const r = mm.getBoundingClientRect(); return { w: r.width, h: r.height, k: Math.min((r.width - MM_PAD * 2) / (P.width + 0.6), (r.height - MM_PAD * 2) / (P.depthWithBalcony + 0.6)) }; }
function drawMinimap() {
  const show = mode === 'walk'; mm.hidden = !show; if (!show) return;
  const { w, h, k } = mmScale(), dpr = Math.min(2, devicePixelRatio || 1);
  if (mm.width !== Math.round(w * dpr)) { mm.width = Math.round(w * dpr); mm.height = Math.round(h * dpr); }
  mx.setTransform(dpr, 0, 0, dpr, 0, 0); mx.clearRect(0, 0, w, h);
  const ox = MM_PAD + 0.3 * k, oz = MM_PAD + 0.3 * k, X = x => ox + x * k, Z = z => oz + z * k;
  for (const r of P.rooms) for (const [x1, z1, x2, z2] of r.rects) {
    const here = walker.x >= x1 && walker.x <= x2 && walker.z >= z1 && walker.z <= z2;
    mx.fillStyle = here ? 'rgba(201,115,58,.28)' : 'rgba(255,255,255,.55)'; mx.fillRect(X(x1), Z(z1), (x2 - x1) * k, (z2 - z1) * k);
  }
  mx.fillStyle = '#3a3f4a';
  for (const [x1, z1, x2, z2, f] of solids) if (!f) mx.fillRect(X(x1), Z(z1), Math.max(1, (x2 - x1) * k), Math.max(1, (z2 - z1) * k));
  // me: dot + view cone
  const px = X(walker.x), pz = Z(walker.z), a = walker.yaw;
  mx.fillStyle = 'rgba(201,115,58,.35)'; mx.beginPath(); mx.moveTo(px, pz);
  mx.arc(px, pz, 26, a - Math.PI / 2 - 0.6, a - Math.PI / 2 + 0.6); mx.closePath(); mx.fill();
  mx.fillStyle = '#c9733a'; mx.beginPath(); mx.arc(px, pz, 5, 0, 7); mx.fill();
  mx.strokeStyle = '#fff'; mx.lineWidth = 2; mx.stroke();
  drawTourRoute(X, Z);
  if (walker.goal) { mx.strokeStyle = '#c9733a'; mx.beginPath(); mx.arc(X(walker.goal.x), Z(walker.goal.z), 4, 0, 7); mx.stroke(); }
}
mm.addEventListener('pointerdown', e => { // tap the minimap → jump there
  e.stopPropagation();
  const r = mm.getBoundingClientRect(), { k } = mmScale();
  const x = (e.clientX - r.left - MM_PAD) / k - 0.3, z = (e.clientY - r.top - MM_PAD) / k - 0.3;
  for (let rr = 0; rr < 1; rr += 0.05) for (let i = 0; i < 12; i++) { const tx = x + Math.cos(i * 0.52) * rr, tz = z + Math.sin(i * 0.52) * rr; if (!blocked(tx, tz)) { walker.x = tx; walker.z = tz; walker.goal = null; hideMarker(); invalidate(); return; } }
});

/* ================= guided tour: the walk goes room by room on its own ================= */
// Stops are found by room name, so both layouts work; a stop whose room is missing or can't be reached is skipped.
// The route is found on a 8 cm grid (A*, cells near walls cost more, so it keeps to the middle of doorways),
// then straightened where a line stays 27 cm clear of everything; the camera glides along it and looks ahead.
const TOUR_STOPS = [
  { room: 'Передпокій', x: 6.7, z: 0.75, yaw: Math.PI },
  { room: 'Гардеробна', x: 5.1, z: 0.95, yaw: -Math.PI / 2 },
  { room: 'Кухня-вітальня', x: 2.5, z: 6.3, yaw: -0.15 },
  { room: 'Кімната', x: 5.67, z: 4.0, yaw: Math.PI },
  { room: 'Спальня', x: 8.4, z: 4.1, yaw: Math.PI },
  { room: 'Балкон', x: 8.84, z: P.depth + 0.72, yaw: Math.PI },
  { room: 'Ванна', x: 9.0, z: 2.0, yaw: Math.PI / 2 },
  { room: 'Туалет', x: 9.15, z: 0.45, yaw: Math.PI / 2 }
];
const TG = 0.08, TOUR_LOOK = 5.5, TOUR_V = 0.8;
const angTo = (a, b) => ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
const sstep = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
function tourGrid() { // rebuilt at each start: furniture, the style and the doors may have changed
  const x0 = -0.1, z0 = -0.1, nx = Math.ceil((P.width + 0.2) / TG) + 1, nz = Math.ceil((P.depthWithBalcony + 0.2) / TG) + 1;
  const free = new Uint8Array(nx * nz), wide = new Uint8Array(nx * nz), near = new Uint8Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = x0 + i * TG, z = z0 + j * TG, k = j * nx + i;
    if (blocked(x, z)) continue;
    free[k] = 1; wide[k] = blocked(x, z, 0.27) ? 0 : 1; near[k] = blocked(x, z, 0.42) ? 1 : 0;
  }
  return { x0, z0, nx, nz, free, wide, near, cell(x, z) { return [Math.round((x - x0) / TG), Math.round((z - z0) / TG)]; } };
}
function gridNearest(g, x, z, maxR) { // the free cell closest to a point
  const [ci, cj] = g.cell(x, z), rr = Math.ceil(maxR / TG);
  let best = -1, bd = 1e9;
  for (let dj = -rr; dj <= rr; dj++) for (let di = -rr; di <= rr; di++) {
    const i = ci + di, j = cj + dj; if (i < 0 || j < 0 || i >= g.nx || j >= g.nz || !g.free[j * g.nx + i]) continue;
    const d = di * di + dj * dj; if (d < bd) { bd = d; best = j * g.nx + i; }
  }
  return best;
}
function tourPath(g, ax, az, bx, bz) {
  const s = gridNearest(g, ax, az, 0.6), e = gridNearest(g, bx, bz, 0.6); if (s < 0 || e < 0) return null;
  const N = g.nx * g.nz, cost = new Float32Array(N).fill(1e9), from = new Int32Array(N).fill(-1), done = new Uint8Array(N);
  const ex = e % g.nx, ez = (e / g.nx) | 0, h = k => { const dx = Math.abs(k % g.nx - ex), dz = Math.abs(((k / g.nx) | 0) - ez); return Math.max(dx, dz) + 0.414 * Math.min(dx, dz); };
  const heap = [[h(s), s]]; cost[s] = 0;
  const push = it => { heap.push(it); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= it[0]) break; heap[i] = heap[p]; i = p; } heap[i] = it; };
  const pop = () => { const top = heap[0], lastIt = heap.pop(); if (heap.length) { let i = 0; for (;;) { let c = i * 2 + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= lastIt[0]) break; heap[i] = heap[c]; i = c; } heap[i] = lastIt; } return top; };
  while (heap.length) {
    const [, k] = pop(); if (done[k]) continue; done[k] = 1; if (k === e) break;
    const i = k % g.nx, j = (k / g.nx) | 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      if (!di && !dj) continue; const ni = i + di, nj = j + dj; if (ni < 0 || nj < 0 || ni >= g.nx || nj >= g.nz) continue;
      const n = nj * g.nx + ni; if (!g.free[n] || done[n]) continue;
      if (di && dj && (!g.free[j * g.nx + ni] || !g.free[nj * g.nx + i])) continue; // no cutting corners
      const c = cost[k] + (di && dj ? 1.414 : 1) * (g.near[n] ? 2.6 : 1);
      if (c < cost[n]) { cost[n] = c; from[n] = k; push([c + h(n), n]); }
    }
  }
  if (!done[e]) return null;
  const cells = []; for (let k = e; k >= 0; k = from[k]) cells.push([g.x0 + (k % g.nx) * TG, g.z0 + ((k / g.nx) | 0) * TG]);
  cells.reverse(); cells[0] = [ax, az]; if (cells.length > 1) cells[cells.length - 1] = [bx, bz]; else cells.push([bx, bz]);
  const clear = (a, b) => { // the straight line stays 27 cm away from walls and furniture
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / 0.04);
    for (let q = 1; q < n; q++) { const [i, j] = g.cell(a[0] + (b[0] - a[0]) * q / n, a[1] + (b[1] - a[1]) * q / n); if (!g.wide[j * g.nx + i]) return false; }
    return true;
  };
  const pts = [cells[0]]; let i = 0;
  while (i < cells.length - 1) { let j = i + 1; while (j + 1 < cells.length && clear(cells[i], cells[j + 1])) j++; pts.push(cells[j]); i = j; }
  const acc = [0]; for (let q = 1; q < pts.length; q++) acc.push(acc[q - 1] + Math.hypot(pts[q][0] - pts[q - 1][0], pts[q][1] - pts[q - 1][1]));
  return { pts, acc, len: acc[acc.length - 1] };
}
function pathAt(p, s) {
  s = Math.max(0, Math.min(p.len, s)); let q = 1; while (q < p.acc.length - 1 && p.acc[q] < s) q++;
  const a = p.pts[q - 1], b = p.pts[q] || a, L = (p.acc[q] - p.acc[q - 1]) || 1, t = (s - p.acc[q - 1]) / L;
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}
function tourStart(from = 0) {
  if (photo) closePhoto(); hideTip(); setTape(false); setPaint(false); for (const id of ['styles', 'sunp']) $(id).hidden = true; $('panel').classList.remove('open');
  if (elecMode) setElec(false);
  const opened = [];
  for (const o of openables) if (o.kind === 'door' && !o.entry && !o.open) { toggleOpenable(o); opened.push(o); } // every inner door open for the walk
  if (mode !== 'walk') setMode('walk');
  const g = tourGrid(), stops = [];
  for (const d of TOUR_STOPS) {
    const room = P.rooms.find(r => r.name === d.room); if (!room) continue;
    const k = gridNearest(g, d.x, d.z, 0.7); if (k < 0) continue;
    const x = g.x0 + (k % g.nx) * TG, z = g.z0 + ((k / g.nx) | 0) * TG;
    if (!room.rects.some(([a, b, c, e]) => x >= a && x <= c && z >= b && z <= e)) continue;
    const lab = roomLabels.find(l => l.name === d.room);
    stops.push({ ...d, x, z, area: lab ? lab.area : 0 });
  }
  walker.goal = null; hideMarker(); keys.clear();
  tour = { g, stops, i: -1, phase: 'go', path: null, s: 0, t: 0, y0: 0, paused: false, opened, cap: -1 };
  document.body.classList.add('touring'); document.body.classList.remove('tourpause'); $('bTour').classList.add('on');
  if (from === 0 && stops.length) { // begin at the front door, looking in
    walker.x = stops[0].x; walker.z = Math.max(stops[0].z - 0.35, 0.3); walker.yaw = stops[0].yaw; walker.pitch = -0.06;
  }
  tourNext(from);
  tourBar(); invalidate(true);
}
function tourNext(i) {
  const T = tour; if (!T) return;
  for (; i < T.stops.length; i++) {
    const st = T.stops[i], p = tourPath(T.g, walker.x, walker.z, st.x, st.z);
    if (p) { T.i = i; T.path = p; T.s = 0; T.phase = 'go'; T.t = 0; tourBar(); return; }
  }
  tourEnd(true);
}
function tourEnd(finished) {
  if (!tour) return;
  for (const o of tour.opened) if (o.open && !tourInDoor(o)) toggleOpenable(o);
  tour = null; document.body.classList.remove('touring', 'tourpause'); $('bTour').classList.remove('on'); $('tourbar').hidden = true;
  tourCaption(finished ? { room: 'Екскурсію завершено', sub: 'далі — джойстиком або дотиком до підлоги' } : null);
  invalidate(true);
}
function tourInDoor(o) { const [x1, z1, x2, z2] = o.block; return walker.x > x1 - 0.3 && walker.x < x2 + 0.3 && walker.z > z1 - 0.3 && walker.z < z2 + 0.3; }
function tourPause(on) {
  const T = tour; if (!T || T.paused === on) return;
  T.paused = on; document.body.classList.toggle('tourpause', on);
  if (!on) { // go on from wherever the viewer has walked to
    if (T.phase === 'go') tourNext(T.i); else { T.t = 0; T.y0 = walker.yaw; }
  }
  tourBar(); invalidate();
}
let capTimer = 0;
function tourCaption(st) {
  const el = $('tourCap'); clearTimeout(capTimer);
  if (!st) { el.hidden = true; return; }
  const T = tour, sub = st.sub || `${st.area.toFixed(2).replace('.', ',')} м² · ${T ? T.i + 1 : ''} з ${T ? T.stops.length : ''}`;
  el.innerHTML = `<b>${st.room}</b><small>${sub}</small>`; el.hidden = false;
  el.classList.remove('in'); void el.offsetWidth; el.classList.add('in');
  capTimer = setTimeout(() => { el.hidden = true; }, st.sub ? 4000 : 6500);
}
function tourBar() {
  const b = $('tourbar'), T = tour; if (!T) { b.hidden = true; return; }
  b.hidden = false;
  const pp = T.paused ? '<svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>';
  b.innerHTML = `<button id="tourPP" class="pp" aria-label="${T.paused ? 'Далі' : 'Пауза'}">${pp}</button><div class="stops">${T.stops.map((s, i) =>
    `<button data-ts="${i}" class="${i === T.i ? 'on' : i < T.i ? 'was' : ''}">${s.room === 'Кухня-вітальня' ? 'Кухня' : s.room}</button>`).join('')}</div><button id="tourX" aria-label="Закінчити екскурсію">×</button>`;
  $('tourPP').onclick = () => tourPause(!T.paused);
  $('tourX').onclick = () => tourEnd(false);
  b.querySelectorAll('[data-ts]').forEach(c => { c.onclick = () => { T.paused = false; document.body.classList.remove('tourpause'); tourNext(+c.dataset.ts); }; });
  const on = b.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
}
function tourStep(dt) { // true while the camera moves
  const T = tour; if (!T || T.paused || mode !== 'walk') return false;
  const st = T.stops[T.i];
  if (T.phase === 'go') {
    const rem = T.path.len - T.s, v = Math.min(TOUR_V, 0.22 + rem * 0.9, 0.3 + T.s * 1.4);
    T.s = Math.min(T.path.len, T.s + v * dt);
    const [x, z] = pathAt(T.path, T.s); walker.x = x; walker.z = z; walker.bob += dt * 8 * v / TOUR_V;
    const [lx, lz] = pathAt(T.path, T.s + 1.1);
    const travel = Math.hypot(lx - x, lz - z) > 0.05 ? Math.atan2(lx - x, -(lz - z)) : st.yaw;
    const want = travel + angTo(travel, st.yaw) * sstep(1.4, 0.2, rem);
    walker.yaw += angTo(walker.yaw, want) * Math.min(1, dt * 2.6);
    walker.pitch += (-0.06 - walker.pitch) * Math.min(1, dt * 2);
    if (rem < 1.8 && T.cap !== T.i) { T.cap = T.i; tourCaption(st); }
    if (T.s >= T.path.len) { T.phase = 'look'; T.t = 0; T.y0 = walker.yaw; if (T.cap !== T.i) { T.cap = T.i; tourCaption(st); } }
  } else { // look around: face the room, glance right, then left, then back
    T.t += dt; const k = T.t / TOUR_LOOK;
    walker.yaw = T.y0 + angTo(T.y0, st.yaw) * sstep(0, 0.16, k) + 0.62 * Math.sin((k - 0.16) / 0.84 * Math.PI * 2) * (k > 0.16 ? 1 : 0) * sstep(0.16, 0.3, k);
    walker.pitch += (-0.04 - walker.pitch) * Math.min(1, dt * 2);
    if (T.t >= TOUR_LOOK) tourNext(T.i + 1);
  }
  return true;
}
function drawTourRoute(X, Z) { // the rest of the route and the stops on the minimap
  const T = tour; if (!T) return;
  mx.save(); mx.setLineDash([4, 4]); mx.strokeStyle = '#a85522'; mx.lineWidth = 2; mx.beginPath();
  if (T.phase === 'go' && T.path) { const [x, z] = pathAt(T.path, T.s); mx.moveTo(X(x), Z(z)); for (let q = 1; q < T.path.pts.length; q++) if (T.path.acc[q] > T.s) mx.lineTo(X(T.path.pts[q][0]), Z(T.path.pts[q][1])); }
  mx.stroke(); mx.restore();
  T.stops.forEach((s, i) => { mx.fillStyle = i < T.i ? 'rgba(168,85,34,.35)' : i === T.i ? '#a85522' : '#fff'; mx.strokeStyle = '#a85522'; mx.lineWidth = 1.5; mx.beginPath(); mx.arc(X(s.x), Z(s.z), i === T.i ? 4.5 : 3.2, 0, 7); mx.fill(); mx.stroke(); });
}
$('bTour').addEventListener('click', () => tour ? tourEnd(false) : tourStart(0));
cv.addEventListener('pointerdown', () => { if (tour && !tour.paused) tourPause(true); });
mm.addEventListener('pointerdown', () => { if (tour && !tour.paused) tourPause(true); }, true);
jb.addEventListener('pointerdown', () => { if (tour && !tour.paused) tourPause(true); }, true);

/* ================= size and socket tags ================= */
const fmt = v => v.toFixed(2).replace('.', ',');
const tags = []; // { pos, html, kind: 'dims' | 'elec', el }
const dimsG = new THREE.Group(); dimsG.visible = false; scene.add(dimsG);
const dimMat = new THREE.LineBasicMaterial({ color: 0xc9733a });
function dimLine(a, b, tick) { // a, b: Vector3; ticks across the line at both ends
  const pts = [a, b];
  if (tick) for (const p of [a, b]) { pts.push(p.clone().add(tick), p.clone().sub(tick)); }
  const geo = new THREE.BufferGeometry().setFromPoints(pts.length > 2 ? [a, b, pts[2], pts[3], pts[4], pts[5]] : pts);
  dimsG.add(new THREE.LineSegments(geo, dimMat));
}
function tag(pos, html, kind) { const el = document.createElement('div'); el.className = 'tag ' + kind; el.innerHTML = html; $('tags').appendChild(el); tags.push({ pos, el, kind }); }
for (const r of P.rooms) {
  const [x1, z1, x2, z2] = r.rects[0], y = 0.03;
  dimLine(new THREE.Vector3(x1 + 0.05, y, z1 + 0.25), new THREE.Vector3(x2 - 0.05, y, z1 + 0.25), new THREE.Vector3(0, 0, 0.08));
  tag(new THREE.Vector3((x1 + x2) / 2, y, z1 + 0.25), fmt(x2 - x1) + ' м', 'dims');
  dimLine(new THREE.Vector3(x1 + 0.25, y, z1 + 0.05), new THREE.Vector3(x1 + 0.25, y, z2 - 0.05), new THREE.Vector3(0.08, 0, 0));
  tag(new THREE.Vector3(x1 + 0.25, y, (z1 + z2) / 2), fmt(z2 - z1) + ' м', 'dims');
  if (r.name !== 'Балкон') {
    const hx = x2 - 0.3, hz = z2 - 0.3;
    dimLine(new THREE.Vector3(hx, 0, hz), new THREE.Vector3(hx, H, hz), new THREE.Vector3(0.08, 0, 0));
    tag(new THREE.Vector3(hx, H / 2, hz), 'стеля ' + fmt(H) + ' м', 'dims');
  }
}
for (const w of P.walls) for (const h of (w.holes || [])) {
  const isWin = h.type === 'win' || h.type === 'fixed', top = (isWin || h.type === 'balcony') ? P.winTop : 2.1, bottom = isWin ? P.winSill : 0;
  const mid = (w.t1 + w.t2) / 2, side = w.ext ? (w.t1 > 1 ? -0.1 : 0.1) : 0;
  const at = (a, y) => w.axis === 'x' ? new THREE.Vector3(a, y, mid + side * 1.5) : new THREE.Vector3(mid + side * 1.5, y, a);
  dimLine(at(h.a + 0.02, top + 0.06), at(h.b - 0.02, top + 0.06), new THREE.Vector3(0, 0.05, 0));
  dimLine(at(h.a + 0.12, bottom), at(h.a + 0.12, top), w.axis === 'x' ? new THREE.Vector3(0.05, 0, 0) : new THREE.Vector3(0, 0, 0.05));
  const name = h.type === 'door' ? (w.ext ? 'вхідні двері' : 'двері') : h.type === 'balcony' ? 'балконні двері' : 'вікно';
  tag(at((h.a + h.b) / 2, top + 0.14), `${name} ${fmt(h.b - h.a)} × ${fmt(top - bottom)} м`, 'dims');
}
for (const p of P.power) {
  const k = POWER[p.k], [nx, nz] = NORM[p.f];
  tag(new THREE.Vector3(p.x + nx * 0.12, k.h + 0.08, p.z + nz * 0.12), `${k.name.replace('Подвійна розетка над стільницею', 'Розетка над стільницею')} · <b>${k.note}</b>`, 'elec');
}
for (const e of extras) { const [nx, nz] = NORM[e.f]; tag(new THREE.Vector3(e.x + nx * 0.1, e.h + 0.02, e.z + nz * 0.1), `<b>${e.no}</b><span> ${e.name}, ${Math.round(e.h * 100)} см</span>`, 'elec new'); }
tag(new THREE.Vector3(7.575, 2.0, 0.15), 'Щиток · <b>160 см</b>', 'elec');
const tagRay = new THREE.Raycaster(); let tagFrame = 0, wallMeshes = null;
function drawTags(final) {
  // while walking, hide tags that are behind a wall (checked every few frames)
  const check = mode === 'walk' && (final || tagFrame++ % 8 === 0);
  if (check && !wallMeshes) { wallMeshes = []; wallsG.traverse(o => { if (o.isMesh && o.material !== M.glass) wallMeshes.push(o); }); }
  for (const t of tags) {
    const on = t.kind === 'dims' ? dimsMode : elecMode && (mode === 'walk' || t.kind === 'elec new'); // from above only the numbers of the new points, or the labels cover the flat
    if (!on) { t.el.style.display = 'none'; continue; }
    const dist = t.pos.distanceTo(camera.position);
    if (mode === 'walk' && dist > 7) { t.el.style.display = 'none'; continue; }
    if (check) { tagRay.set(camera.position, t.pos.clone().sub(camera.position).normalize()); tagRay.far = dist - 0.2; t.hid = tagRay.intersectObjects(wallMeshes, false).length > 0; }
    if (mode === 'walk' && t.hid) { t.el.style.display = 'none'; continue; }
    v3.copy(t.pos).project(camera);
    if (v3.z > 1 || Math.abs(v3.x) > 1.1 || Math.abs(v3.y) > 1.1) { t.el.style.display = 'none'; continue; }
    t.el.style.display = ''; t.el.style.transform = `translate(${(v3.x + 1) / 2 * innerWidth}px,${(1 - v3.y) / 2 * innerHeight}px) translate(-50%,-50%)`;
  }
}

/* ================= light buttons: next to every switch, and next to every small lamp ================= */
let chips = [], jyTags = [], tagsOn = store.get('tags', true) !== false; // price tags of the JYSK version: own button in the menu
function tagsShow() { $('bTags').classList.toggle('on', tagsOn); $('bTags').setAttribute('aria-pressed', tagsOn); }
tagsShow(); $('bTags').addEventListener('click', () => { tagsOn = !tagsOn; store.set('tags', tagsOn); tagsShow(); chipsBuild(); chipsState(); invalidate(); });
function chipsBuild() {
  const box = $('chips'); box.innerHTML = ''; chips = []; const seen = new Set();
  const make = (pos, keys, far) => {
    const ls = keys.map(k => lamps.find(l => l.id === k)).filter(Boolean); if (!ls.length) return;
    const el = document.createElement('div'); el.className = 'chipbox'; el.style.display = 'none';
    for (const l of ls) { const b = document.createElement('button'); b.type = 'button'; b.dataset.lamp = l.id; b.innerHTML = '<i></i>'; b.append(l.name); b.onclick = () => lampToggle([l.id]); el.append(b); }
    box.append(el); chips.push({ el, pos, far, hid: false });
  };
  jyTags = []; $('bTags').hidden = look !== 'jysk'; if (look === 'jysk' && tagsOn) for (const j of JYSK) { const a = document.createElement('a'); a.className = 'jt'; a.href = j.url; a.target = '_blank'; a.rel = 'noopener'; a.style.display = 'none'; const b = document.createElement('b'); b.textContent = j.price.toLocaleString('uk-UA') + ' грн'; a.append(j.name.split(',')[0].replace(' з дверцятами', '').replace(' з підтримкою попереку', ''), b); box.append(a); jyTags.push({ el: a, pos: new THREE.Vector3(...j.at) }); }
  for (const s of SWITCHES) { const [nx, nz] = NORM[s.f]; make(new THREE.Vector3(s.x + nx * 0.06, s.y + 0.16, s.z + nz * 0.06), s.keys, 3.4); }
  for (const l of lamps) if (!l.ceil) make(l.chip ? new THREE.Vector3(...l.chip) : new THREE.Vector3(l.x, l.y + (l.up || 0.22), l.z), [l.id], 2.9);
}
function chipsState() { document.querySelectorAll('[data-lamp]').forEach(b => { const l = lamps.find(q => q.id === b.dataset.lamp), on = !!l && lampIsOn(l); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); }
const chipRay = new THREE.Raycaster();
function drawChips() {
  const show = mode === 'walk' && !tapeOn && !paintOn && !photo && !elecMode;
  if (show && !wallMeshes) { wallMeshes = []; wallsG.traverse(o => { if (o.isMesh && o.material !== M.glass) wallMeshes.push(o); }); }
  const taken = []; document.body.classList.toggle('jy', look === 'jysk' && tagsOn && mode === 'doll');
  for (const c of jyTags) { // JYSK names and prices: in the walk for what is in sight, in the doll-house for everything
    let ok = !tapeOn && !paintOn && !photo && !elecMode && mode !== 'plan'; const d = c.pos.distanceTo(camera.position); if (mode === 'walk') ok = ok && d < 5;
    if (ok) { v3.copy(c.pos).project(camera); ok = v3.z < 1 && Math.abs(v3.x) < 0.93 && Math.abs(v3.y) < 0.9; }
    if (ok) { const x = (v3.x + 1) / 2 * innerWidth, y = (1 - v3.y) / 2 * innerHeight; if (mode === 'walk') { if (!wallMeshes) { wallMeshes = []; wallsG.traverse(o => { if (o.isMesh && o.material !== M.glass) wallMeshes.push(o); }); } chipRay.set(camera.position, c.pos.clone().sub(camera.position).normalize()); chipRay.far = d - 0.1; ok = !chipRay.intersectObjects(wallMeshes, false).length; }
      if (ok) { const w = (c.w || (c.el.style.display = '', c.w = c.el.offsetWidth || 150)) + 6, h = 50; let dy = null; for (const t of [0, -50, 50, -100, 100, -150]) if (!taken.some(q => Math.abs(q[0] - x) < (q[2] + w) / 2 && Math.abs(q[1] - y - t) < h)) { dy = t; break; } if (dy == null) ok = false; else { taken.push([x, y + dy, w]); c.el.style.transform = `translate(${x}px,${y + dy}px) translate(-50%,-50%)`; } } }
    c.el.style.display = ok ? '' : 'none';
  }
  for (const c of chips) {
    let ok = show; const d = ok ? c.pos.distanceTo(camera.position) : 9; ok = ok && d < c.far;
    if (ok) { v3.copy(c.pos).project(camera); ok = v3.z < 1 && Math.abs(v3.x) < 0.95 && Math.abs(v3.y) < 0.95; }
    if (ok) { const px = (v3.x + 1) / 2 * innerWidth, py = (1 - v3.y) / 2 * innerHeight; chipRay.set(camera.position, c.pos.clone().sub(camera.position).normalize()); chipRay.far = d - 0.1; ok = !chipRay.intersectObjects(wallMeshes, false).length; if (ok) c.el.style.transform = `translate(${Math.min(innerWidth - 70, Math.max(70, px))}px,${py}px) translate(-50%,-50%)`; }
    c.el.style.display = ok ? '' : 'none';
  }
}

/* ================= tape measure: tap two points anywhere — walls, floor, furniture — and read the distance ================= */
const TAPE_KEY = 'tape.' + LAYOUT; var tapeReady = true;
const tapeG = new THREE.Group(); scene.add(tapeG);
const tapeTex = (() => { // yellow tape with a black tick every 10 cm (the texture is 10 cm long)
  const c = document.createElement('canvas'); c.width = 64; c.height = 16; const g = c.getContext('2d');
  g.fillStyle = '#f3c623'; g.fillRect(0, 0, 64, 16); g.fillStyle = '#1e2128'; g.fillRect(0, 0, 3, 16); g.fillRect(32, 0, 2, 7);
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
})();
const tapeEndMat = new THREE.MeshBasicMaterial({ color: 0xc9733a });
const tapeGhostMat = new THREE.MeshBasicMaterial({ color: 0xc9733a, transparent: true, opacity: 0.35, depthTest: false });
const tapeDotGeo = new THREE.SphereGeometry(1, 16, 10), tapeCylGeo = new THREE.CylinderGeometry(1, 1, 1, 10, 1, true);
let tapeOn = false, tapeA = null, tapes = []; // tapes: [{ a: [x,y,z], b: [x,y,z] }]
// area: tap the corners of any patch of floor → its area in m² and perimeter. areas: [[[x,z],…], …]; areaPts — the one being drawn
const AREA_KEY = 'area.' + LAYOUT;
let tapeKind = Q.get('tmode') || store.get('tapeKind', 'line'), areas = [], areaPts = [];
const areaFillMat = new THREE.MeshBasicMaterial({ color: 0xf3c623, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
const tapeViews = []; // { g, el, mid }
const cm = v => Math.round(v * 100);
function tapeTargets() {
  const out = [];
  const visible = o => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  scene.traverse(o => {
    if (!o.isMesh || o === skyDome || o === marker || o.parent === tapeG || tapeG.children.includes(o.parent)) return;
    const m = o.material; if (!m || Array.isArray(m) || m.isShaderMaterial || m.depthWrite === false || (m.transparent && m.opacity < 0.2 && m !== M.glass)) return;
    if (!o.layers.test(camera.layers) || !visible(o)) return;
    out.push(o);
  });
  return out;
}
function tapePick(x, y) {
  ndc.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera); ray.layers.mask = camera.layers.mask & ~4;
  const hit = ray.intersectObjects(tapeTargets(), false).find(h => h.distance > 0.05 && h.distance < 60);
  ray.layers.set(0);
  if (!hit) { const p = new THREE.Vector3(); return ray.ray.intersectPlane(floorPlane, p) ? p : null; }
  const p = hit.point.clone();
  if (hit.face) p.add(hit.face.normal.clone().transformDirection(hit.object.matrixWorld).multiplyScalar(0.012)); // just off the surface so the tape never sinks into it
  return p;
}
function snapAxis(a, b) { // nearly along a wall, the floor or straight up → make it exactly straight
  const d = b.clone().sub(a), L = d.length(); if (L < 1e-3) return b;
  for (const ax of ['x', 'y', 'z']) if (Math.abs(d[ax]) / L > Math.cos(THREE.MathUtils.degToRad(7))) {
    const s = a.clone(); s[ax] = b[ax]; return s;
  }
  return b;
}
function tapeHtml(a, b) {
  const d = b.clone().sub(a), L = d.length(), parts = [];
  const big = `<b>${cm(L)} см</b>`;
  const h = Math.hypot(d.x, d.z), v = Math.abs(d.y);
  if (h > 0.03 && v > 0.03) parts.push(`↔ ${cm(h)}`, `↕ ${cm(v)}`);
  else if (Math.abs(d.x) > 0.03 && Math.abs(d.z) > 0.03) parts.push(`${cm(Math.abs(d.x))} × ${cm(Math.abs(d.z))}`);
  return big + (parts.length ? `<small>${parts.join(' · ')}</small>` : '');
}
function tapeMesh(a, b, ghost) {
  const g = new THREE.Group(), L = a.distanceTo(b);
  const r = mode === 'walk' ? 0.008 : 0.018;
  if (L > 0.005) {
    const mat = ghost ? tapeGhostMat : new THREE.MeshBasicMaterial({ map: tapeTex.clone() });
    if (!ghost) { mat.map.needsUpdate = true; mat.map.repeat.set(1, L / 0.1); mat.map.rotation = Math.PI / 2; mat.map.center.set(0.5, 0.5); }
    const c = new THREE.Mesh(tapeCylGeo, mat); c.scale.set(r, L, r);
    c.position.copy(a).lerp(b, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    c.renderOrder = 20; g.add(c);
  }
  for (const p of (L > 0.005 ? [a, b] : [a])) { const d = new THREE.Mesh(tapeDotGeo, tapeEndMat); d.scale.setScalar(r * 2.4); d.position.copy(p); d.renderOrder = 21; g.add(d); }
  return g;
}
function disposeView(v) {
  v.g.traverse(o => {
    if (o.geometry && o.geometry !== tapeDotGeo && o.geometry !== tapeCylGeo) o.geometry.dispose();
    if (o.material && o.material !== tapeEndMat && o.material !== tapeGhostMat && o.material !== areaFillMat) { o.material.map && o.material.map.dispose(); o.material.dispose(); }
  });
  tapeG.remove(v.g); v.el && v.el.remove();
}
const m2 = v => v.toFixed(2).replace('.', ','), mtr = v => (Math.round(v * 100) / 100).toFixed(2).replace('.', ',');
function polyArea(pts) { let s = 0; for (let i = 0; i < pts.length; i++) { const [x1, z1] = pts[i], [x2, z2] = pts[(i + 1) % pts.length]; s += x1 * z2 - x2 * z1; } return Math.abs(s) / 2; }
function polyPerim(pts, closed) { let s = 0; for (let i = 0; i < pts.length - (closed ? 0 : 1); i++) { const [x1, z1] = pts[i], [x2, z2] = pts[(i + 1) % pts.length]; s += Math.hypot(x2 - x1, z2 - z1); } return s; }
function polyCenter(pts) { // area centroid (falls back to the average for tiny shapes)
  let A = 0, cx = 0, cz = 0;
  for (let i = 0; i < pts.length; i++) { const [x1, z1] = pts[i], [x2, z2] = pts[(i + 1) % pts.length], c = x1 * z2 - x2 * z1; A += c; cx += (x1 + x2) * c; cz += (z1 + z2) * c; }
  if (Math.abs(A) < 1e-4) return pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length], [0, 0]);
  return [cx / (3 * A), cz / (3 * A)];
}
const AY = 0.03; // the outline lies just above the floor
const av = ([x, z]) => new THREE.Vector3(x, AY, z);
function areaViews(pts, closed) { // the yellow patch, its tape outline, side lengths and the big label
  const g = new THREE.Group(), out = [];
  if (closed && pts.length >= 3) {
    const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
    const f = new THREE.Mesh(new THREE.ShapeGeometry(sh), areaFillMat); f.rotation.x = -Math.PI / 2; f.position.y = AY - 0.008; f.renderOrder = 19; g.add(f);
  }
  const n = closed ? pts.length : pts.length - 1;
  for (let i = 0; i < n; i++) {
    const a = av(pts[i]), b = av(pts[(i + 1) % pts.length]);
    g.add(tapeMesh(a, b, !closed));
    if (closed && a.distanceTo(b) > 0.3) { const el = document.createElement('div'); el.className = 'tag tape edge'; el.textContent = `${cm(a.distanceTo(b))}`; $('tags').appendChild(el); out.push({ g: new THREE.Group(), el, mid: a.clone().lerp(b, 0.5) }); }
  }
  if (!closed) for (const p of pts) g.add(tapeMesh(av(p), av(p), true));
  let el = null;
  if (closed) {
    el = document.createElement('div'); el.className = 'tag tape area';
    el.innerHTML = `<b>${m2(polyArea(pts))} м²</b><small>периметр ${mtr(polyPerim(pts, true))} м</small>`; $('tags').appendChild(el);
  }
  const [cx, cz] = closed ? polyCenter(pts) : pts[pts.length - 1];
  out.unshift({ g, el, mid: new THREE.Vector3(cx, AY + 0.05, cz) });
  return out;
}
let snapPts = null;
function areaSnap(x, z, prev) { // corners of the rooms pull the finger in; otherwise a side nearly along a wall becomes exactly straight
  if (!snapPts) { snapPts = []; for (const r of P.rooms) for (const [x1, z1, x2, z2] of r.rects) snapPts.push([x1, z1], [x2, z1], [x1, z2], [x2, z2]); }
  const R = mode === 'walk' ? 0.12 : 0.2;
  let best = null, bd = R;
  for (const c of snapPts) { const d = Math.hypot(c[0] - x, c[1] - z); if (d < bd) { bd = d; best = c; } }
  if (best) return [best[0], best[1]];
  if (prev) { const dx = x - prev[0], dz = z - prev[1], L = Math.hypot(dx, dz), k = Math.cos(THREE.MathUtils.degToRad(7));
    if (L > 0.01 && Math.abs(dx) / L > k) return [x, prev[1]];
    if (L > 0.01 && Math.abs(dz) / L > k) return [prev[0], z]; }
  return [x, z];
}
function areaTap(x, y) {
  ndc.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera);
  const q = new THREE.Vector3(); if (!ray.ray.intersectPlane(floorPlane, q) || q.distanceTo(camera.position) > 40) return;
  const first = areaPts[0];
  if (areaPts.length >= 3 && Math.hypot(q.x - first[0], q.z - first[1]) < (mode === 'walk' ? 0.2 : 0.3)) { closeArea(); return; }
  const p = areaSnap(q.x, q.z, areaPts[areaPts.length - 1]).map(v => +v.toFixed(3));
  const last = areaPts[areaPts.length - 1]; if (last && Math.hypot(p[0] - last[0], p[1] - last[1]) < 0.03) return;
  areaPts.push(p); rebuildTape();
}
function closeArea() {
  if (areaPts.length >= 3 && polyArea(areaPts) > 0.01) { areas.push(areaPts); if (areas.length > 8) areas.shift(); }
  areaPts = []; rebuildTape();
}
function setTapeKind(k) { tapeKind = k; tapeA = null; areaPts = []; store.set('tapeKind', k); rebuildTape(); }
function rebuildTape() {
  while (tapeViews.length) disposeView(tapeViews.pop());
  for (const t of tapes) {
    const a = new THREE.Vector3(...t.a), b = new THREE.Vector3(...t.b);
    const el = document.createElement('div'); el.className = 'tag tape'; el.innerHTML = tapeHtml(a, b); $('tags').appendChild(el);
    tapeViews.push({ g: tapeMesh(a, b), el, mid: a.clone().lerp(b, 0.5) }); tapeG.add(tapeViews[tapeViews.length - 1].g);
  }
  for (const a of areas) for (const v of areaViews(a, true)) { tapeG.add(v.g); tapeViews.push(v); }
  if (areaPts.length) for (const v of areaViews(areaPts, false)) { tapeG.add(v.g); tapeViews.push(v); }
  if (tapeA) { const v = { g: tapeMesh(tapeA, tapeA, true), el: null, mid: tapeA }; tapeG.add(v.g); tapeViews.push(v); }
  store.set(TAPE_KEY, tapes); store.set(AREA_KEY, areas); tapeBar(); invalidate();
}
function tapeTap(x, y) {
  if (tapeKind === 'area') { areaTap(x, y); return; }
  const p = tapePick(x, y); if (!p) return;
  if (mode === 'plan') p.y = 0.015; // seen from above, everything is measured along the floor
  if (!tapeA) { tapeA = p; }
  else { const b = snapAxis(tapeA, p); if (b.distanceTo(tapeA) > 0.02) { tapes.push({ a: tapeA.toArray().map(v => +v.toFixed(3)), b: b.toArray().map(v => +v.toFixed(3)) }); if (tapes.length > 12) tapes.shift(); } tapeA = null; }
  rebuildTape();
}
function tapeBar() {
  const bar = $('tapebar'); bar.hidden = !tapeOn; if (!tapeOn) return;
  $('tapebar').querySelectorAll('[data-tk]').forEach(b => b.classList.toggle('on', b.dataset.tk === tapeKind));
  $('tapeClear').hidden = tapes.length + areas.length < 2; $('tapeClose').hidden = !(tapeKind === 'area' && areaPts.length >= 3);
  if (tapeKind === 'area') {
    const la = areas[areas.length - 1], n = areaPts.length;
    $('tapeMsg').innerHTML = n >= 3 ? `Уже <b>${m2(polyArea(areaPts))} м²</b> · торкніться першої точки, щоб замкнути` :
      n ? `Точок: ${n} · торкайтеся <b>наступних кутів</b>` :
      la ? `Остання площа: <b>${m2(polyArea(la))} м²</b> · обведіть ще` : 'Торкайтеся <b>кутів</b> на підлозі — обведіть ділянку';
    $('tapeUndo').hidden = !areas.length && !n; return;
  }
  const last = tapes[tapes.length - 1];
  $('tapeMsg').innerHTML = tapeA ? 'Тепер торкніться <b>другої точки</b>' : last ? `Останній вимір: <b>${cm(new THREE.Vector3(...last.a).distanceTo(new THREE.Vector3(...last.b)))} см</b> · торкніться, щоб міряти ще` : 'Торкніться <b>першої точки</b> — стіни, підлоги чи меблів';
  $('tapeUndo').hidden = !tapes.length && !tapeA;
}
function setTape(on) {
  if (on && paintOn) setPaint(false);
  tapeOn = on; $('bTape').classList.toggle('on', on); if (!on) { tapeA = null; if (areaPts.length >= 3) closeArea(); areaPts = []; } hideTip(); rebuildTape();
  document.body.classList.toggle('taping', on);
}
function drawTape() {
  const show = tapeOn || tapes.length || areas.length; tapeG.visible = !!show;
  const placed = []; // labels that would overlap are nudged apart (the newest stays where it belongs)
  for (let i = tapeViews.length - 1; i >= 0; i--) { const v = tapeViews[i];
    if (!v.el) continue;
    if (!show) { v.el.style.display = 'none'; continue; }
    if (mode === 'walk') { // the label of a tape hidden behind a wall is hidden too (the tape itself is hidden by the wall)
      if (!wallMeshes) { wallMeshes = []; wallsG.traverse(o => { if (o.isMesh && o.material !== M.glass) wallMeshes.push(o); }); }
      const dist = v.mid.distanceTo(camera.position);
      tagRay.set(camera.position, v.mid.clone().sub(camera.position).normalize()); tagRay.far = dist - 0.05;
      if (dist > 10 || tagRay.intersectObjects(wallMeshes, false).length) { v.el.style.display = 'none'; continue; }
    }
    v3.copy(v.mid).project(camera);
    if (v3.z > 1 || Math.abs(v3.x) > 1.1 || Math.abs(v3.y) > 1.1) { v.el.style.display = 'none'; continue; }
    v.el.style.display = '';
    const w = v.el.offsetWidth || 70, h = v.el.offsetHeight || 34, px = (v3.x + 1) / 2 * innerWidth;
    let py = (1 - v3.y) / 2 * innerHeight - h * 1.3;
    for (let k = 0; k < 8; k++) { const o = placed.find(r => Math.abs(r.x - px) < (r.w + w) / 2 + 4 && Math.abs(r.y - py) < (r.h + h) / 2 + 3); if (!o) break; py = o.y + (o.h + h) / 2 + 4; }
    placed.push({ x: px, y: py, w, h });
    v.el.style.transform = `translate(${px - w / 2}px,${py - h / 2}px)`;
  }
}
$('bTape').addEventListener('click', () => setTape(!tapeOn));
$('tapeUndo').addEventListener('click', () => {
  if (tapeKind === 'area') { if (areaPts.length) areaPts.pop(); else areas.pop(); }
  else if (tapeA) tapeA = null; else tapes.pop();
  rebuildTape();
});
$('tapeClose').addEventListener('click', closeArea);
$('tapebar').querySelectorAll('[data-tk]').forEach(b => b.addEventListener('click', () => setTapeKind(b.dataset.tk)));
$('tapeClear').addEventListener('click', () => { tapes = []; tapeA = null; areas = []; areaPts = []; rebuildTape(); });
$('tapeDone').addEventListener('click', () => setTape(false));
try { tapes = (store.get(TAPE_KEY, []) || []).filter(t => t && t.a && t.b && t.a.length === 3 && t.b.length === 3); } catch (e) { tapes = []; }
const okPoly = a => Array.isArray(a) && a.length >= 3 && a.every(p => Array.isArray(p) && p.length === 2 && p.every(isFinite));
try { areas = (store.get(AREA_KEY, []) || []).filter(okPoly); } catch (e) { areas = []; }
if (Q.get('area')) { // test hook: ?area=x,z,x,z,…;…  (&apts=x,z,… — a shape still being drawn)
  areas = Q.get('area').split(';').map(s => { const n = s.split(',').map(Number), o = []; for (let i = 0; i + 1 < n.length; i += 2) o.push([n[i], n[i + 1]]); return o; }).filter(okPoly);
}
if (Q.get('apts')) { const n = Q.get('apts').split(',').map(Number); for (let i = 0; i + 1 < n.length; i += 2) if (isFinite(n[i]) && isFinite(n[i + 1])) areaPts.push([n[i], n[i + 1]]); }
if (tapeKind !== 'area') tapeKind = 'line';
if (Q.get('tape')) { // test hook: ?tape=x,y,z,x,y,z;… 
  tapes = Q.get('tape').split(';').map(s => s.split(',').map(Number)).filter(n => n.length === 6 && n.every(isFinite)).map(n => ({ a: n.slice(0, 3), b: n.slice(3) }));
}

/* ================= paint: wall colour and floor of each room ================= */
// a brush is picked in the bar, then a tap anywhere in a room (wall, floor, furniture) paints that room;
// in the plan view or from afar, the room chips in the bar do the same
const PAINTS = [
  ['Як у стилі', null], ['Молоко', 0xf4f0e6], ['Льон', 0xe6dac4], ['Пісок', 0xd8c09c], ['Пудра', 0xe6c7bd], ['Теракота', 0xbf7050],
  ['Гірчиця', 0xd2a443], ['Шавлія', 0xb3bfa3], ['Оливка', 0x878c63], ['Смарагд', 0x2f5a4c], ['М’ята', 0xcde0d4],
  ['Небо', 0xc6d7e5], ['Індиго', 0x3d5878], ['Лаванда', 0xc8bfd8], ['Графіт', 0x4a4d52]
];
const FLOORS = [
  ['Як у стилі', null], ['Дуб', 'oak'], ['Світлий дуб', 'light'], ['Ясен', 'ash'], ['Теплий дуб', 'oakWarm'], ['Горіх', 'walnut'], ['Темний горіх', 'walnutDark'],
  ['Ялинка', 'herring'], ['Мікроцемент', 'polished'], ['Стяжка', 'concrete'], ['Камінь', 'stone'],
  ['Терацо світлий', 'tileTerr'], ['Терацо теплий', 'tileTerrWarm'], ['Терацо темний', 'tileTerrDark'], ['Шестикутна', 'tileHex'], ['З візерунком', 'tileCement'],
  ['Плитка біла', 'tileWhite'], ['Плитка сіра', 'tile'], ['Плитка пісок', 'tileSand'], ['Плитка зелена', 'tileGreen'], ['Плитка графіт', 'tileDark']
];
const CEILS = [['Біла', null], ...PAINTS.slice(1)];
let paintOn = false, paintTab = 'walls', brush = { walls: 7, floors: 7, acc: 5, ceil: 11 }, paintLast = null, patBrush = +store.get('patBrush', 0) || 0;
if (Q.get('pat') != null) patBrush = +Q.get('pat') || 0;
if (!(patBrush >= 0 && patBrush < PATS.length)) patBrush = 0;
// the darker "ink" of a wallpaper, worked out like the shader does (in linear colour)
function patInk(hex) {
  const c = new THREE.Color().setHex(hex), l = 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
  if (l > 0.16) c.multiplyScalar(0.7); else c.lerp(new THREE.Color(1, 1, 1), 0.3);
  return '#' + c.getHexString();
}
function patCss(pat, hex) { // a little CSS picture of a wallpaper for the chips
  const c = hex6(hex), k = patInk(hex);
  if (!pat) return 'background:' + c;
  if (pat === 1) return `background:repeating-linear-gradient(90deg,${c} 0 4px,${k} 4px 9px)`;
  if (pat === 2) return `background:radial-gradient(${k} 28%,transparent 34%) 0 0/8px 8px,radial-gradient(${k} 28%,transparent 34%) 4px 4px/8px 8px,${c}`;
  if (pat === 3) return `background:repeating-linear-gradient(55deg,transparent 0 5px,${k} 5px 6px),repeating-linear-gradient(-55deg,transparent 0 5px,${k} 5px 6px),${c}`;
  if (pat === 4) return `background:linear-gradient(90deg,${k} 1.2px,transparent 1.2px) 0 0/8px 8px,linear-gradient(${k} 1.2px,transparent 1.2px) 0 0/8px 8px,${c}`;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='9' height='14'><path d='M4.5 0q3 3.5 0 7t0 7' fill='none' stroke='${k}' stroke-width='1.3'/></svg>`;
  return `background:url(data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27')}) 0 0/9px 14px,${c}`; // unquoted: the chip's style="…" attribute
}
const listFor = tab => tab === 'floors' ? FLOORS : tab === 'ceil' ? CEILS : PAINTS;
const hex6 = c => '#' + c.toString(16).padStart(6, '0');
const roomAt = (x, z) => P.rooms.find(r => r.rects.some(([x1, z1, x2, z2]) => x >= x1 && x <= x2 && z >= z1 && z <= z2));
function rebuildPaintTex() {
  fillPaint(paintSet, paintData, ceilData, accU.a.value, accU.b.value); accU.n.value = paintSet.acc.length;
  paintTex.needsUpdate = ceilTex.needsUpdate = true;
  invalidate();
}
function fillPaint(ps, pData, cData, accA, accB) { // a scheme → wall and ceiling textures over the plan + accent-wall uniforms
  // ceilings first spill 12 cm into the walls around them (only where no room is), so the ceiling has no white seam at the edges
  const pats = ps.pat || {};
  for (const [data, set, grows] of [[pData, ps.walls, [0]], [cData, ps.ceil, [0.12, 0]]]) {
    data.fill(0);
    for (const grow of grows) for (const r of P.rooms) {
      const c = set[r.name]; if (typeof c !== 'number') continue;
      const R = c >> 16 & 255, G = c >> 8 & 255, B = c & 255, A = 255 - (set === ps.walls && pats[r.name] || 0); // alpha 255 = plain, 254… = pattern id
      for (const [x1, z1, x2, z2] of r.rects) {
        const i1 = Math.max(0, Math.floor((x1 - grow - PB.x0) * PK)), i2 = Math.min(PTW, Math.ceil((x2 + grow - PB.x0) * PK));
        const j1 = Math.max(0, Math.floor((z1 - grow - PB.z0) * PK)), j2 = Math.min(PTH, Math.ceil((z2 + grow - PB.z0) * PK));
        for (let j = j1; j < j2; j++) for (let i = i1; i < i2; i++) {
          if (grow && roomAt(PB.x0 + (i + 0.5) / PK, PB.z0 + (j + 0.5) / PK)) continue;
          const k = (j * PTW + i) * 4; data[k] = R; data[k + 1] = G; data[k + 2] = B; data[k + 3] = A;
        }
      }
    }
  }
  const col = new THREE.Color();
  ps.acc.forEach((w, i) => {
    col.setHex(w.col); // sRGB hex → linear working colour, like the texture
    accA[i].set(w.ax === 'x' ? 1 : 0, w.c, w.a, w.b); accB[i].set(col.r, col.g, col.b, w.s);
  });
}
// accent wall from a tap: the wall face that was hit, along the stretch where the room it faces continues
const fmtM = v => v.toFixed(2).replace('.', ',');
function accentAt(hit) {
  if (!hit || !hit.face || (hit.object.material !== M.wall && hit.object.material !== M.ext)) return null;
  const n = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
  if (Math.abs(n.y) > 0.3) return null;
  const ax = Math.abs(n.x) > Math.abs(n.z) ? 'x' : 'z', s = Math.sign(ax === 'x' ? n.x : n.z) || 1;
  const c = ax === 'x' ? hit.point.x : hit.point.z, q = c + s * 0.08, t0 = ax === 'x' ? hit.point.z : hit.point.x;
  const at = t => ax === 'x' ? roomAt(q, t) : roomAt(t, q);
  const room = at(t0); if (!room || room.name === 'Балкон') return null;
  let a = t0, b = t0;
  while (a > -0.4 && at(a - 0.02) === room) a -= 0.02;
  while (b < 11.5 && at(b + 0.02) === room) b += 0.02;
  return { ax, c: +c.toFixed(3), s, a: +(a - 0.03).toFixed(3), b: +(b + 0.03).toFixed(3), room: room.name };
}
const sameWall = (u, w) => u.ax === w.ax && u.s === w.s && Math.abs(u.c - w.c) < 0.03 && u.a < w.b && w.a < u.b;
function paintAccent(hit) {
  const w = accentAt(hit);
  if (!w) { paintLast = { tab: 'acc', miss: true }; paintBar(); return; }
  const [name, val] = PAINTS[brush.acc];
  paintSet.acc = paintSet.acc.filter(u => !sameWall(u, w));
  if (val != null) { w.col = val; paintSet.acc.push(w); if (paintSet.acc.length > ACC_MAX) paintSet.acc.shift(); }
  paintLast = { room: w.room, tab: 'acc', name: val == null ? 'як у кімнаті' : name, len: w.b - w.a - 0.06 };
  savePaint(); rebuildPaintTex(); paintBar();
}
function savePaint() { store.set(PAINT_KEY, paintSet); }
function paintRoom(room) {
  if (!room) return;
  const [name, val] = listFor(paintTab)[brush[paintTab]], set = paintSet[paintTab];
  if (val == null) delete set[room.name]; else set[room.name] = val;
  let pn = name;
  if (paintTab === 'walls') { if (val != null && patBrush) { paintSet.pat[room.name] = patBrush; pn += ', шпалери «' + PATS[patBrush].toLowerCase() + '»'; } else delete paintSet.pat[room.name]; }
  paintLast = { room: room.name, tab: paintTab, name: pn };
  savePaint();
  if (paintTab === 'floors') applyFloors(); else rebuildPaintTex();
  paintBar();
}
const floorThumbs = {};
function floorThumb(key) { // a small square cut from the real floor texture
  if (floorThumbs[key]) return floorThumbs[key];
  const src = floorTex(key).image, c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), cut = Math.min(src.width, src.height) * (key.startsWith('tile') || key === 'stone' ? 0.75 : 0.32);
  g.drawImage(src, 0, 0, cut, cut, 0, 0, 64, 64);
  return (floorThumbs[key] = c.toDataURL());
}
function swatchStyle(tab, val) {
  if (tab === 'ceil') return 'background:' + (val == null ? '#fdfcf9' : hex6(val));
  if (val == null) return 'background:repeating-linear-gradient(135deg,#fff 0 6px,#e9e6e0 6px 12px)';
  return tab === 'walls' ? 'background:' + hex6(val) : `background:url(${floorThumb(val)}) center/cover`;
}
function lidShow() { // the see-through ceilings over the doll-house, only while the «Стеля» tab is open
  const on = paintOn && paintTab === 'ceil' && mode !== 'walk';
  ceilLid.position.y = H * wallsG.scale.y + 0.02;
  if (ceilLid.visible !== on) { ceilLid.visible = on; invalidate(); }
}
function paintBar() {
  const bar = $('paintbar'); bar.hidden = !paintOn; lidShow(); if (!paintOn || paintTab !== 'vars') cmpEnd(); if (!paintOn) return;
  bar.querySelectorAll('[data-pt]').forEach(b => b.classList.toggle('on', b.dataset.pt === paintTab));
  bar.classList.toggle('calc', paintTab === 'calc' || paintTab === 'vars'); $('bPaint').classList.toggle('on', paintOn);
  $('paintPat').hidden = paintTab !== 'walls';
  if (paintTab === 'calc') { $('paintReset').hidden = true; calcBar(); return; }
  if (paintTab === 'vars') { $('paintReset').hidden = true; varsBar(); return; }
  const acc = paintTab === 'acc', list = listFor(paintTab), sTab = acc ? 'walls' : paintTab;
  $('paintPat').hidden = paintTab !== 'walls';
  if (paintTab === 'walls') {
    const bc = list[brush.walls][1], col = bc == null ? 0xd8d4cc : bc;
    $('paintPat').innerHTML = '<span class="plbl">Візерунок</span>' + PATS.map((n, i) => `<button class="rc pt${i === patBrush ? ' on' : ''}" data-pat="${i}"><i style="${patCss(i, col)}"></i>${i ? n : 'Фарба'}</button>`).join('');
    $('paintPat').querySelectorAll('[data-pat]').forEach(b => b.addEventListener('click', () => { patBrush = +b.dataset.pat; store.set('patBrush', patBrush); paintLast = null; paintBar(); }));
  }
  $('paintSw').innerHTML = list.map(([n, v], i) => `<button class="sw${i === brush[paintTab] ? ' on' : ''}" data-b="${i}"><i style="${swatchStyle(sTab, v)}"></i><span>${acc && v == null ? 'Прибрати' : n}</span></button>`).join('');
  $('paintSw').querySelectorAll('[data-b]').forEach(b => b.addEventListener('click', () => { brush[paintTab] = +b.dataset.b; paintLast = null; paintBar(); }));
  if (paintTab === 'walls') $('paintSw').querySelectorAll('[data-b]').forEach(b => { const v = list[+b.dataset.b][1]; if (v != null && patBrush) b.querySelector('i').setAttribute('style', patCss(patBrush, v)); });
  const any = Object.keys(paintSet.walls).length + Object.keys(paintSet.floors).length + Object.keys(paintSet.ceil).length + paintSet.acc.length;
  $('paintReset').hidden = !any;
  $('bPaint').classList.toggle('on', paintOn);
  if (acc) {
    $('paintRooms').innerHTML = paintSet.acc.length ? paintSet.acc.map((w, i) => `<button class="rc" data-acc="${i}"><i style="background:${hex6(w.col)}"></i>${w.room} · ${fmtM(w.b - w.a - 0.06)} м<b class="x">×</b></button>`).join('')
      : '<span class="rnote">Акцентних стін ще немає — одна яскрава стіна оживляє кімнату, решта лишаються спокійними</span>';
    $('paintRooms').querySelectorAll('[data-acc]').forEach(b => b.addEventListener('click', () => { const w = paintSet.acc.splice(+b.dataset.acc, 1)[0]; paintLast = { room: w.room, tab: 'acc', name: 'як у кімнаті', len: w.b - w.a - 0.06 }; savePaint(); rebuildPaintTex(); paintBar(); }));
    const [bn, bv] = list[brush.acc];
    $('paintMsg').innerHTML = paintLast && paintLast.tab === 'acc' ? (paintLast.miss ? (mode === 'plan' ? 'У «Плані» стін не видно — перейдіть у «Будиночок» чи «Прогулянку»' : 'Торкніться саме стіни кімнати') :
      `<b>${paintLast.room}</b> — стіна ${fmtM(paintLast.len)} м: ${paintLast.name.toLowerCase()}`) :
      bv == null ? 'Торкніться акцентної стіни — повернути їй колір кімнати' : `Торкніться однієї стіни, щоб зробити лише її «${bn}»`;
    return;
  }
  const rooms = P.rooms.filter(r => paintTab !== 'floors' ? r.name !== 'Балкон' : true);
  $('paintRooms').innerHTML = rooms.map(r => {
    const v = paintSet[paintTab][r.name], pt = paintTab === 'walls' && v != null && paintSet.pat[r.name];
    return `<button class="rc" data-room="${r.name}"><i style="${pt ? patCss(pt, v) : swatchStyle(paintTab, v == null ? null : v)}"></i>${r.name}</button>`;
  }).join('');
  $('paintRooms').querySelectorAll('[data-room]').forEach(b => b.addEventListener('click', () => paintRoom(P.rooms.find(r => r.name === b.dataset.room))));
  const [bn, bv] = list[brush[paintTab]], what = { walls: 'стіни', floors: 'підлогу', ceil: 'стелю' }[paintTab];
  const see = paintTab === 'ceil' && mode !== 'walk' ? ' · знизу — у «Прогулянці»' : '';
  $('paintMsg').innerHTML = paintLast && paintLast.tab === paintTab ? `<b>${paintLast.room}</b> — ${{ walls: 'стіни', floors: 'підлога', ceil: 'стеля' }[paintTab]}: ${paintLast.name.toLowerCase()}${see}` :
    bv == null ? `Торкніться кімнати — повернути ${what} ${paintTab === 'ceil' ? 'білою' : 'як у стилі'}` : paintTab === 'walls' && patBrush ? `Торкніться кімнати — шпалери «${PATS[patBrush]}» кольору «${bn}»` : paintTab === 'ceil' ? `Торкніться кімнати — стеля «${bn}»` : `Торкніться кімнати, щоб зробити ${what} «${bn}»`;
}
function paintTap(x, y) {
  ndc.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera); ray.layers.mask = camera.layers.mask & ~4;
  const hit = ray.intersectObjects(tapeTargets(), false).find(h => h.distance > 0.05 && h.distance < 60);
  ray.layers.set(0);
  let p = null;
  if (hit) { p = hit.point.clone(); if (hit.face) p.add(hit.face.normal.clone().transformDirection(hit.object.matrixWorld).multiplyScalar(0.08)); }
  else { const q = new THREE.Vector3(); if (ray.ray.intersectPlane(floorPlane, q)) p = q; }
  if (paintTab === 'vars') return;
  if (paintTab === 'acc') { paintAccent(hit); return; }
  if (paintTab === 'ceil') { const q = new THREE.Vector3(), lid = new THREE.Plane(new THREE.Vector3(0, -1, 0), H * wallsG.scale.y);
    if (ray.ray.intersectPlane(lid, q) && (!hit || ray.ray.origin.distanceTo(q) < hit.distance + 0.01)) p = q; }
  if (paintTab === 'calc') { const r = p && roomAt(p.x, p.z); calcSel = r ? r.name : null; paintBar(); const c = r && $('paintSw').querySelector(`[data-room="${r.name}"]`); if (c) c.scrollIntoView({ inline: 'center', block: 'nearest' }); return; }
  if (p) paintRoom(roomAt(p.x, p.z));
}
function setPaint(on) {
  paintOn = on; if (on && tapeOn) setTape(false);
  hideTip(); document.body.classList.toggle('painting', on); $('bPaint').classList.toggle('on', on); paintBar();
}
$('bPaint').addEventListener('click', () => setPaint(!paintOn));
$('paintDone').addEventListener('click', () => setPaint(false));
$('paintReset').addEventListener('click', () => { paintSet = { walls: {}, floors: {}, ceil: {}, acc: [], pat: {} }; paintLast = null; savePaint(); rebuildPaintTex(); applyFloors(); paintBar(); });
$('paintbar').querySelectorAll('[data-pt]').forEach(b => b.addEventListener('click', () => { paintTab = b.dataset.pt; paintLast = null; paintBar(); }));

/* ================= variants: several whole paint schemes, saved side by side ================= */
// kv.paintVars.<layout> = [{ id, n (number), t (saved, ms), set (a whole paintSet) }]; a tap on a card puts that scheme on the flat,
// the scheme that was there before can be brought back once («Як було»). Test: ?painton=1&ptab=vars&pvars=[…]
const VARS_KEY = 'paintVars.' + LAYOUT, VARS_MAX = 8;
// A variant may carry its own name (v.name, up to 28 letters); without one it is «Варіант N». Renaming: ✎ on a card, a tap on the card
// that is already on the flat, or right after «Зберегти» — a row with a text field and ready names to tap. Test: &ren=<index>
const NAME_MAX = 28, cleanName = t => typeof t === 'string' ? t.replace(/\s+/g, ' ').trim().slice(0, NAME_MAX) : '';
const escH = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const vname = v => escH(v.name || 'Варіант ' + v.n);
let renaming = null; // id of the variant whose name is being edited
let paintVars = store.get(VARS_KEY, []);
if (Q.get('pvars')) { try { paintVars = JSON.parse(Q.get('pvars')); } catch (e) { paintVars = []; } }
paintVars = (Array.isArray(paintVars) ? paintVars : []).filter(v => v && v.set).map((v, i) => ({ id: v.id || 'v' + i, n: v.n || i + 1, t: +v.t || Date.now(), name: cleanName(v.name), set: normPaint(v.set) })).slice(0, VARS_MAX);
let varsUndo = null, varsMsg = null;
const paintKey = ps => JSON.stringify([ps.walls, ps.floors, ps.ceil, ps.acc, ps.pat || {}].map(o => Array.isArray(o) ? o : Object.keys(o).sort().map(k => [k, o[k]])));
const saveVars = () => store.set(VARS_KEY, paintVars);
const floorTones = {};
function floorTone(key) { // the average colour of a floor texture, for the little plans
  if (floorTones[key]) return floorTones[key];
  try { const c = document.createElement('canvas'); c.width = c.height = 1; const g = c.getContext('2d');
    g.drawImage(floorTex(key).image, 0, 0, 1, 1); const d = g.getImageData(0, 0, 1, 1).data;
    return (floorTones[key] = `rgb(${d[0]},${d[1]},${d[2]})`); } catch (e) { return (floorTones[key] = '#c9b18f'); }
}
function miniPlan(ps) { // a top view of the flat: every room's floor, its walls as a coloured rim, accent walls as bold strips
  const styleWall = M.wall.color.getHex(), ex = 0.08;
  let x2 = 0, z2 = 0; for (const r of P.rooms) for (const q of r.rects) { x2 = Math.max(x2, q[2]); z2 = Math.max(z2, q[3]); }
  const fk = r => { const own = ps.floors[r.name]; if (own && FLOOR_MAKERS[own]) return own; const S = STYLES.find(st => st.id === look);
    return look === 'raw' ? 'concrete' : S.wall ? (S.floors[r.name] || S.floors[r.floorAs] || 'oak') : r.floor; };
  let o = '';
  for (const r of P.rooms) {
    const wc = r.name === 'Балкон' ? 0xd9d6cf : typeof ps.walls[r.name] === 'number' ? ps.walls[r.name] : styleWall, rim = 0.42;
    for (const [a, b, c, d] of r.rects) {
      o += `<rect x="${a + ex}" y="${b + ex}" width="${c - a - 2 * ex}" height="${d - b - 2 * ex}" fill="${floorTone(fk(r))}"/>`;
      o += `<rect x="${a + ex + rim / 2}" y="${b + ex + rim / 2}" width="${Math.max(0, c - a - 2 * ex - rim)}" height="${Math.max(0, d - b - 2 * ex - rim)}" fill="none" stroke="${hex6(wc)}" stroke-width="${rim}"${ps.pat && ps.pat[r.name] && r.name !== 'Балкон' ? ' stroke-dasharray="0.22 0.14"' : ''}/>`;
      const cc = ps.ceil[r.name]; if (typeof cc === 'number') o += `<circle cx="${(a + c) / 2}" cy="${(b + d) / 2}" r="0.42" fill="${hex6(cc)}" stroke="#fff" stroke-width="0.12"/>`;
    }
  }
  for (const w of ps.acc) { const k = w.c + w.s * 0.3;
    o += w.ax === 'x' ? `<line x1="${k}" y1="${w.a}" x2="${k}" y2="${w.b}" stroke="${hex6(w.col)}" stroke-width="0.5" stroke-linecap="round"/>`
      : `<line x1="${w.a}" y1="${k}" x2="${w.b}" y2="${k}" stroke="${hex6(w.col)}" stroke-width="0.5" stroke-linecap="round"/>`; }
  return `<svg viewBox="-0.1 -0.1 ${x2 + 0.2} ${z2 + 0.2}" preserveAspectRatio="xMidYMid meet"><rect x="-0.1" y="-0.1" width="${x2 + 0.2}" height="${z2 + 0.2}" fill="#5b5f66" rx="0.3"/>${o}</svg>`;
}
function varSummary(ps) { // a few words: the main colours and the floor of the biggest room
  const cols = [...new Set([...Object.values(ps.walls), ...ps.acc.map(w => w.col)])].map(paintName).filter(n => n !== 'Свій');
  const big = P.rooms[0].name, fl = ps.floors[big] && (FLOORS.find(([, v]) => v === ps.floors[big]) || [])[0];
  const parts = [cols.slice(0, 3).join(', ') + (cols.length > 3 ? ` +${cols.length - 3}` : ''), fl].filter(Boolean);
  return parts.join(' · ') || 'як у стилі';
}
function nameIdeas(v) { // ready names: the main colour of the walls first, then moods; the ones already taken go last
  const ps = v.set, cnt = {};
  for (const r of P.rooms) { const c = ps.walls[r.name]; if (typeof c === 'number' && r.name !== 'Балкон') cnt[c] = (cnt[c] || 0) + r.rects.reduce((a, q) => a + (q[2] - q[0]) * (q[3] - q[1]), 0); }
  const main = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0], mn = main != null ? paintName(+main) : null;
  const out = [];
  if (mn && mn !== 'Свій') out.push(mn[0].toUpperCase() + mn.slice(1));
  if (ps.pat && Object.keys(ps.pat).length) out.push('Зі шпалерами');
  if (ps.acc.length) out.push('З акцентом');
  out.push('Світлий', 'Теплий', 'Затишний', 'Контрастний', 'Спокійний', 'Скандинавський', 'Мінімалізм', 'Економний', 'Мрія');
  const taken = new Set(paintVars.filter(u => u !== v).map(u => u.name));
  const uniq = [...new Set(out)].filter(n => n !== v.name);
  return uniq.filter(n => !taken.has(n)).concat(uniq.filter(n => taken.has(n)));
}
function setVarName(v, t) { const n = cleanName(t); v.name = n; saveVars(); renaming = null; cmpShow();
  varsMsg = n ? `Назва збережена: <b>${escH(n)}</b>` : `Повернуто назву <b>Варіант ${v.n}</b>`; varsBar(); }
const fmtDay = t => { const d = new Date(t); return d.getDate() + ' ' + ['січ', 'лют', 'бер', 'квіт', 'трав', 'черв', 'лип', 'серп', 'вер', 'жовт', 'лист', 'груд'][d.getMonth()]; };
function useScheme(ps) { paintSet = normPaint(JSON.parse(JSON.stringify(ps))); savePaint(); rebuildPaintTex(); applyFloors(); }
function varsBar() {
  const cur = paintKey(paintSet), active = paintVars.find(v => paintKey(v.set) === cur), full = paintVars.length >= VARS_MAX;
  const rt = v => cmp && cmp.id === v.id;
  const card = v => `<button class="card vcard${active === v ? ' on' : ''}${rt(v) ? ' onb' : ''}" data-v="${v.id}">${miniPlan(v.set)}${active === v ? `<small class="tag">${cmp ? 'ліворуч' : 'зараз'}</small>` : rt(v) ? '<small class="tag r">праворуч</small>' : ''}
    <b><span class="nm">${vname(v)}</span><span class="ed" data-ren="${v.id}" aria-label="Назва">✎</span><span class="x" data-del="${v.id}">×</span></b><span>${varSummary(v.set)}</span><span class="dim">${fmtDay(v.t)}</span></button>`;
  $('paintSw').innerHTML = (active ? '' : `<button class="card vcard vnew${full ? ' off' : ''}" id="varSave">${miniPlan(paintSet)}<b>＋ Зберегти</b><span>${full ? 'місця немає — видаліть один' : 'поточні кольори'}</span></button>`) + paintVars.map(card).join('');
  $('paintSw').querySelectorAll('[data-v]').forEach(b => b.addEventListener('click', e => {
    const v = paintVars.find(u => u.id === b.dataset.v); if (!v) return;
    if (e.target.dataset.del) { paintVars = paintVars.filter(u => u !== v); saveVars(); if (cmp && cmp.id === v.id) cmpEnd(); if (renaming === v.id) renaming = null; varsMsg = `«${vname(v)}» видалено`; varsBar(); return; }
    if (e.target.dataset.ren || v === active) { renaming = renaming === v.id && e.target.dataset.ren ? null : v.id; varsBar(); return; }
    if (cmp) { cmpRight(v); varsMsg = `Праворуч тепер <b>${vname(v)}</b> — тягніть повзунок, щоб порівняти`; varsBar(); return; }
    if (!paintVars.some(u => paintKey(u.set) === cur)) varsUndo = JSON.parse(JSON.stringify(paintSet)); // unsaved scheme — keep it for «Як було»
    renaming = null; useScheme(v.set); varsMsg = `<b>${vname(v)}</b> на квартирі — торкайтесь карток по черзі, щоб порівняти`; varsBar();
  }));
  const sv = $('varSave'); if (sv) sv.addEventListener('click', () => {
    if (full) return;
    const n = paintVars.reduce((m, v) => Math.max(m, v.n), 0) + 1;
    const id = 'v' + Date.now().toString(36);
    paintVars.push({ id, n, t: Date.now(), name: '', set: JSON.parse(JSON.stringify(paintSet)) }); saveVars(); renaming = id;
    varsUndo = null; varsMsg = `Збережено як <b>Варіант ${n}</b> — дайте йому назву нижче або просто змінюйте кольори далі`; varsBar();
  });
  const rv = renaming && paintVars.find(v => v.id === renaming);
  if (!rv) renaming = null;
  if (rv) { // the naming row instead of the usual buttons
    $('paintRooms').innerHTML = `<span class="plbl">Назва:</span><input id="varName" class="vin" maxlength="${NAME_MAX}" placeholder="Варіант ${rv.n}" value="${escH(rv.name || '')}" enterkeyhint="done" autocomplete="off">`
      + `<button class="rc hot" id="varNameOk">✓ Готово</button>` + (rv.name ? `<button class="rc" id="varNameClr">Без назви</button>` : '')
      + `<button class="rc" id="varNameNo">Скасувати</button><span class="plbl">або торкніться:</span>`
      + nameIdeas(rv).map(n => `<button class="rc sug" data-sug="${escH(n)}">${escH(n)}</button>`).join('');
    const inp = $('varName'), ok = () => setVarName(rv, inp.value);
    $('varNameOk').addEventListener('click', ok);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ok(); } else if (e.key === 'Escape') { renaming = null; varsBar(); } });
    $('varNameNo').addEventListener('click', () => { renaming = null; varsBar(); });
    if ($('varNameClr')) $('varNameClr').addEventListener('click', () => setVarName(rv, ''));
    $('paintRooms').querySelectorAll('[data-sug]').forEach(b => b.addEventListener('click', () => setVarName(rv, b.dataset.sug)));
    if (cmp) cmpShow();
    $('paintMsg').innerHTML = varsMsg || `Як назвати <b>${vname(rv)}</b>? Напишіть свою назву або торкніться готової`;
    varsMsg = null; return;
  }
  const chips = [];
  if (varsUndo && paintKey(varsUndo) !== cur) chips.push('<button class="rc" id="varUndo">↩ Як було (незбережене)</button>');
  if (cmp) chips.push('<button class="rc" id="cmpSwap">⇄ Поміняти сторони</button>', '<button class="rc" id="cmpOff">✕ Закрити порівняння</button>');
  else if (paintVars.some(v => paintKey(v.set) !== cur)) chips.push('<button class="rc hot" id="cmpOn">⇆ Порівняти поруч</button>');
  if (active) chips.push('<button class="rc" id="varRen">✎ Назва</button>');
  if (active && !cmp) chips.push(`<button class="rc" id="varNew">＋ Новий варіант з цього</button>`);
  chips.push(`<span class="rnote">${paintVars.length} з ${VARS_MAX} · кожне планування має свої варіанти</span>`);
  $('paintRooms').innerHTML = chips.join('');
  if ($('varUndo')) $('varUndo').addEventListener('click', () => { useScheme(varsUndo); varsUndo = null; varsMsg = 'Повернуто те, що було до варіантів'; varsBar(); });
  if ($('cmpOn')) $('cmpOn').addEventListener('click', () => { // the right half starts with the next variant after the one on the flat
    const i = paintVars.findIndex(v => v === active), list = paintVars.slice(i + 1).concat(paintVars.slice(0, i + 1)).filter(v => paintKey(v.set) !== cur);
    if (list.length) cmpRight(list[0]); varsBar(); });
  if ($('cmpOff')) $('cmpOff').addEventListener('click', () => { cmpEnd(); varsBar(); });
  if ($('cmpSwap')) $('cmpSwap').addEventListener('click', () => {
    const left = JSON.parse(JSON.stringify(paintSet)), lv = paintVars.find(v => paintKey(v.set) === cur);
    if (!lv) varsUndo = left;
    useScheme(cmp.set); cmpRight(lv || { id: 'cur', set: left }); varsBar(); });
  if (cmp) cmpShow();
  if ($('varRen')) $('varRen').addEventListener('click', () => { renaming = active.id; varsBar(); });
  if ($('varNew')) $('varNew').addEventListener('click', () => { paintTab = 'walls'; paintLast = null; varsMsg = null; paintBar(); });
  const [cl, cr] = cmp ? cmpLabels() : [];
  $('paintMsg').innerHTML = varsMsg || (cmp ? `Ліворуч — <b>${cl}</b>, праворуч — <b>${cr}</b>. Тягніть повзунок; інша картка — стане праворуч` : paintVars.length ? (active ? `На квартирі — <b>${vname(active)}</b>. Змініть щось у «Стінах» чи «Підлозі» — і збережіть як новий` : 'Поточні кольори ще не збережені — «Зберегти», щоб не загубити')
    : 'Збережіть кілька варіантів ремонту й перемикайте їх одним дотиком');
  varsMsg = null;
}

/* ================= compare: two schemes side by side, split by a line you can drag ================= */
// The left half shows what is on the flat (paintSet), the right half another scheme. Both halves are the same scene and camera:
// the right one is drawn with its own wall/ceiling textures, accent uniforms and floor materials swapped in for that draw only.
// Test: ?painton=1&ptab=vars&pvars=[…]&cmp=<index of the right variant>&split=0.5
const cmpP = new Uint8Array(PTW * PTH * 4), cmpC = new Uint8Array(PTW * PTH * 4);
const mkTex = d => { const t = new THREE.DataTexture(d, PTW, PTH, THREE.RGBAFormat); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; return t; };
const cmpPTex = mkTex(cmpP), cmpCTex = mkTex(cmpC);
const cmpA = Array.from({ length: ACC_MAX }, () => new THREE.Vector4()), cmpB = Array.from({ length: ACC_MAX }, () => new THREE.Vector4());
let cmp = null; // { id (variant on the right), set, floors: [material per floorMats], split 0..1 }
function cmpRight(v) {
  const set = normPaint(JSON.parse(JSON.stringify(v.set)));
  fillPaint(set, cmpP, cmpC, cmpA, cmpB); cmpPTex.needsUpdate = cmpCTex.needsUpdate = true;
  cmp = { id: v.id, set, n: set.acc.length, split: cmp ? cmp.split : +store.get('cmpSplit', 0.5) || 0.5 };
  cmpShow(); invalidate();
}
function cmpEnd() { if (!cmp) return; cmp = null; cmpShow(); invalidate(); }
function cmpLabels() {
  const cur = paintKey(paintSet), L = paintVars.find(v => paintKey(v.set) === cur), R = cmp && paintVars.find(v => v.id === cmp.id);
  return [L ? L.name || 'Варіант ' + L.n : 'Незбережене', R ? R.name || 'Варіант ' + R.n : 'Незбережене'];
}
function cmpShow() {
  const el = $('cmp'); el.hidden = !cmp; document.body.classList.toggle('comparing', !!cmp); if (!cmp) return;
  el.style.setProperty('--x', (cmp.split * 100).toFixed(2) + '%');
  const [l, r] = cmpLabels(); $('cmpL').textContent = l; $('cmpR').textContent = r;
}
function drawCompare() {
  const sz = renderer.getSize(new THREE.Vector2()), w = sz.x, h = sz.y, sx = Math.round(w * cmp.split);
  renderer.setScissorTest(true);
  renderer.setScissor(0, 0, sx, h); renderer.render(scene, camera);
  // swap the right-hand scheme in, draw the other half, put everything back
  const keep = { p: paintU.tex.value, c: ceilU.value, a: accU.a.value, b: accU.b.value, n: accU.n.value, lid: ceilLid.material.map, fl: floorMats.map(f => f.m.material) };
  paintU.tex.value = cmpPTex; ceilU.value = cmpCTex; ceilLid.material.map = cmpCTex; accU.a.value = cmpA; accU.b.value = cmpB; accU.n.value = cmp.n;
  floorMats.forEach(f => { f.m.material = styleFloor(f, floorKeyFor(f, cmp.set)); });
  renderer.setScissor(sx, 0, w - sx, h); renderer.render(scene, camera);
  paintU.tex.value = keep.p; ceilU.value = keep.c; ceilLid.material.map = keep.lid; accU.a.value = keep.a; accU.b.value = keep.b; accU.n.value = keep.n;
  floorMats.forEach((f, i) => { f.m.material = keep.fl[i]; });
  renderer.setScissorTest(false);
}
{ // drag the round handle (or the line) to move the split
  const hd = $('cmpH'); let drag = null;
  hd.addEventListener('pointerdown', e => { if (!cmp) return; drag = e.pointerId; hd.setPointerCapture(e.pointerId); e.preventDefault(); e.stopPropagation(); });
  hd.addEventListener('pointermove', e => { if (drag !== e.pointerId || !cmp) return;
    cmp.split = Math.min(0.92, Math.max(0.08, e.clientX / innerWidth)); cmpShow(); invalidate(); });
  const up = e => { if (drag === e.pointerId) { drag = null; store.set('cmpSplit', cmp ? cmp.split : 0.5); } };
  hd.addEventListener('pointerup', up); hd.addEventListener('pointercancel', up);
}
rebuildPaintTex();

/* ================= estimate: how much paint, floor and skirting the chosen finish needs ================= */
// Every room edge is walked in 1 cm steps; a step counts as wall when solid wall (or the ventilation block) stands right behind it.
// Openings take their height off the wall (doors 2,10 m, panoramic windows from sill to top), skirting runs only along solid wall.
const WET = new Set(['Ванна', 'Туалет']), COVER = 9; // м² per litre per coat — usual for interior latex paint
const holeSpan = h => h.type === 'door' ? [0, 2.1] : h.type === 'balcony' ? [0, P.winTop] : [P.winSill, P.winTop];
function wallAt(x, z) {
  for (const w of P.walls) {
    const across = w.axis === 'x' ? z : x, along = w.axis === 'x' ? x : z;
    if (across > w.t1 - 1e-4 && across < w.t2 + 1e-4 && along > w.from && along < w.to) return { hole: (w.holes || []).find(h => along > h.a && along < h.b) || null };
  }
  for (const f of P.fixtures) if (f.type === 'vent') { const [x1, z1, x2, z2] = f.r; if (x > x1 && x < x2 && z > z1 && z < z2) return { hole: null }; }
  return null;
}
const surveys = new Map();
function survey(r) {
  if (surveys.has(r)) return surveys.get(r);
  const H = P.height, ST = 0.01, s = { len: 0, net: 0, gross: 0, plinth: 0, pts: [] };
  const inR = (x, z) => r.rects.some(([x1, z1, x2, z2]) => x > x1 && x < x2 && z > z1 && z < z2);
  const edges = []; // [x1, z1, x2, z2, nx, nz, inner] — n points from the room into the wall
  for (const [x1, z1, x2, z2] of r.rects) edges.push([x1, z1, x1, z2, -1, 0], [x2, z1, x2, z2, 1, 0], [x1, z1, x2, z1, 0, -1], [x1, z2, x2, z2, 0, 1]);
  for (const f of P.fixtures) if (f.type === 'vent') { const [x1, z1, x2, z2] = f.r; edges.push([x1, z1, x1, z2, 1, 0, 1], [x2, z1, x2, z2, -1, 0, 1], [x1, z1, x2, z1, 0, 1, 1], [x1, z2, x2, z2, 0, -1, 1]); }
  for (const [x1, z1, x2, z2, nx, nz, inner] of edges) {
    const L = Math.hypot(x2 - x1, z2 - z1), n = Math.round(L / ST);
    for (let i = 0; i < n; i++) {
      const k = (i + 0.5) / n, x = x1 + (x2 - x1) * k, z = z1 + (z2 - z1) * k;
      if (!inR(x - nx * 0.01, z - nz * 0.01) || inR(x + nx * 0.01, z + nz * 0.01) !== !!inner || wallAt(x - nx * 0.01, z - nz * 0.01)) continue;
      const w = wallAt(x + nx * 0.06, z + nz * 0.06); if (!w) continue;
      const [b, t] = w.hole ? holeSpan(w.hole) : [0, 0], h = H - (t - b), d = L / n;
      s.len += d; s.gross += H * d; s.net += h * d; if (!w.hole) s.plinth += d;
      s.pts.push(nx ? ['x', x, -nx, z, h * d] : ['z', z, -nz, x, h * d]);
    }
  }
  s.floor = r.area || r.rects.reduce((a, [x1, z1, x2, z2]) => a + (x2 - x1) * (z2 - z1), 0);
  surveys.set(r, s); return s;
}
let calcSel = null, calcCoats = +store.get('calcCoats', 2) || 2;
const fm1 = v => v.toFixed(1).replace('.', ',');
const paintName = c => { const p = PAINTS.find(([, v]) => v === c); return p ? p[0] : 'Свій'; };
function cans(L) { // what to buy: 9 l buckets and 2,5 l cans, never far over
  let n9 = Math.floor(L / 9), n25 = Math.ceil(Math.max(0, L - n9 * 9) / 2.5 - 1e-6);
  if (n25 >= 3) { n9++; n25 = 0; }
  return [n9 && `${n9} × 9 л`, n25 && `${n25} × 2,5 л`].filter(Boolean).join(' + ') || '—';
}
// wallpaper rolls 0,53 × 10,05 м: whole drops of wall height + 10 cm for matching the pattern, 10 % on top for the cut-outs
const rolls = a => { const drops = Math.max(1, Math.floor(10.05 / (P.height + 0.1))); return Math.ceil(a * 1.1 / (drops * 0.53 * P.height) - 1e-6); };
function estimate() {
  const styleWall = M.wall.color.getHex(), colours = new Map(), floors = new Map();
  let walls = 0, ceil = 0, plinth = 0, tiles = 0, floorAll = 0; const ceils = new Map(), papers = new Map(); // wallpaper "colour|pattern" → м² // ceiling colour (null = white) → м²
  const rooms = P.rooms.map(r => {
    const s = survey(r), bal = r.name === 'Балкон', wet = WET.has(r.name);
    const own = paintSet.walls[r.name], base = typeof own === 'number' ? own : styleWall;
    const fk = floorKeyFor({ room: r.name, as: r.floorAs, key: r.floor }), fname = (FLOORS.find(([, v]) => v === fk) || ['Як у стилі'])[0];
    const waste = fk === 'herring' ? 0.12 : /^tile|stone/.test(fk) ? 0.1 : 0.07;
    const cur = floors.get(fname) || { area: 0, buy: 0 }; cur.area += s.floor; cur.buy += s.floor * (1 + waste); floors.set(fname, cur); floorAll += s.floor;
    const pat = typeof own === 'number' && paintSet.pat[r.name] || 0;
    const row = { r, s, bal, wet, base, own: typeof own === 'number', fname, acc: [], pat };
    if (bal) return row;
    ceil += s.floor; { const c = typeof paintSet.ceil[r.name] === 'number' ? paintSet.ceil[r.name] : null; ceils.set(c, (ceils.get(c) || 0) + s.floor); }
    if (wet) { tiles += s.net; return row; }
    walls += s.net; plinth += s.plinth;
    let accA = 0;
    for (const w of paintSet.acc) {
      if (w.room !== r.name) continue;
      const a = s.pts.reduce((sum, [ax, c, sg, t, A]) => ax === w.ax && sg === w.s && Math.abs(c - w.c) < 0.1 && t > w.a && t < w.b ? sum + A : sum, 0);
      if (a > 0) { row.acc.push([w.col, a]); accA += a; colours.set(w.col, (colours.get(w.col) || 0) + a); }
    }
    if (pat) { const k = base + '|' + pat; papers.set(k, (papers.get(k) || 0) + s.net - accA); }
    else colours.set(base, (colours.get(base) || 0) + s.net - accA);
    return row;
  });
  return { rooms, colours, papers, floors, walls, ceil, ceils, plinth, tiles, floorAll, styleWall };
}
function calcBar() {
  const E = estimate(), dot = c => `<i style="background:${hex6(c)}"></i>`;
  $('paintSw').innerHTML = E.rooms.map(({ r, s, bal, wet, base, fname, acc, pat }) => `<button class="card${calcSel === r.name ? ' on' : ''}" data-room="${r.name}">
    <b>${bal ? '' : pat ? `<i style="${patCss(pat, base)}"></i>` : dot(base)}${r.name}</b>
    ${bal ? '' : `<span>${wet ? 'Плитка' : pat ? 'Шпалери' : 'Стіни'} <em>${fm1(s.net)} м²</em></span>`}
    ${acc.length ? `<span>${acc.map(([c]) => dot(c)).join('')}акцент <em>${fm1(acc.reduce((a, [, v]) => a + v, 0))} м²</em></span>` : ''}
    <span>${fname === 'Як у стилі' ? 'Підлога' : fname} <em>${fm1(s.floor)} м²</em></span>
    ${bal || wet ? '' : `<span>Плінтус <em>${fm1(s.plinth)} м</em></span>`}
  </button>`).join('');
  $('paintSw').querySelectorAll('[data-room]').forEach(b => b.addEventListener('click', () => { calcSel = calcSel === b.dataset.room ? null : b.dataset.room; calcBar(); }));
  const buy = [`<button class="rc" id="calcCoats"><b>${calcCoats}</b>&nbsp;${calcCoats === 1 ? 'шар' : 'шари'} ⟳</button>`];
  for (const [c, a] of [...E.colours].sort((p, q) => q[1] - p[1])) if (a > 0.05) buy.push(`<span class="rc">${dot(c)}${c === E.styleWall && !Object.values(paintSet.walls).includes(c) ? 'Колір стилю' : paintName(c)} · ${fm1(a)} м² → ${cans(a * calcCoats / COVER)}</span>`);
  for (const [k, a] of [...E.papers].sort((p, q) => q[1] - p[1])) if (a > 0.05) { const [c, pt] = k.split('|').map(Number);
    buy.push(`<span class="rc"><i style="${patCss(pt, c)}"></i>Шпалери «${PATS[pt].toLowerCase()}», ${paintName(c).toLowerCase()} · ${fm1(a)} м² → ${rolls(a)} рул. 0,53×10 м</span>`); }
  for (const [c, a] of [...E.ceils].sort((p, q) => q[1] - p[1])) buy.push(`<span class="rc"><i style="background:${c == null ? '#fff' : hex6(c)}"></i>Стеля ${c == null ? 'біла' : '«' + paintName(c) + '»'} · ${fm1(a)} м² → ${cans(a * calcCoats / COVER)}</span>`);
  for (const [n, f] of E.floors) if (n !== 'Стяжка') buy.push(`<span class="rc"><i class="fl"></i>${n === 'Як у стилі' ? 'Підлога' : n} · ${fm1(f.buy)} м² із запасом</span>`);
  buy.push(`<span class="rc"><i class="pl"></i>Плінтус · ${Math.ceil(E.plinth * 1.05 / 2.5)} × 2,5 м</span>`);
  if (E.tiles) buy.push(`<span class="rc"><i class="fl"></i>Плитка на стіни · ${fm1(E.tiles * 1.1)} м² із запасом</span>`);
  $('paintRooms').innerHTML = buy.join('');
  $('calcCoats').addEventListener('click', () => { calcCoats = calcCoats % 3 + 1; store.set('calcCoats', calcCoats); calcBar(); });
  const sel = calcSel && E.rooms.find(o => o.r.name === calcSel);
  if (sel && !sel.bal) {
    const { s } = sel, off = s.gross - s.net;
    $('paintMsg').innerHTML = `<b>${calcSel}</b>: стіни ${fm1(s.len)} м по периметру × ${fmtM(P.height)} м = ${fm1(s.gross)} м², мінус вікна й двері ${fm1(off)} м² → <b>${fm1(s.net)} м²</b>`;
  } else $('paintMsg').innerHTML = sel ? `<b>${calcSel}</b>: підлога ${fm1(sel.s.floor)} м²` :
    `${E.papers.size ? `Стіни <b>${fm1(E.walls)} м²</b>, з них під шпалери ${fm1([...E.papers.values()].reduce((x, y) => x + y, 0))}` : `Під фарбу <b>${fm1(E.walls)} м²</b> стін (без вікон і дверей)`} · стеля ${fm1(E.ceil)} м² · підлога ${fm1(E.floorAll)} м²`;
}

/* ================= labels ================= */
const labelEls = roomLabels.map(l => { const d = document.createElement('div'); d.className = 'lbl'; d.innerHTML = `${l.name}<small>${l.area.toFixed(2).replace('.', ',')} м²</small>`; $('labels').appendChild(d); return d; });
const v3 = new THREE.Vector3();
function drawLabels() {
  const show = mode !== 'walk' && $('bLabels').classList.contains('on');
  roomLabels.forEach((l, i) => {
    const el = labelEls[i];
    if (!show) { el.style.display = 'none'; return; }
    v3.copy(l.pos).project(camera);
    if (v3.z > 1) { el.style.display = 'none'; return; }
    el.style.display = ''; el.style.transform = `translate(${(v3.x + 1) / 2 * innerWidth}px,${(1 - v3.y) / 2 * innerHeight}px) translate(-50%,-50%)`;
  });
  if (mode === 'walk') {
    const room = P.rooms.find(r => r.rects.some(([x1, z1, x2, z2]) => walker.x >= x1 && walker.x <= x2 && walker.z >= z1 && walker.z <= z2));
    $('where').textContent = room ? room.name : '';
  } else $('where').textContent = '';
}

/* ================= UI ================= */
document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
$('bWalls').addEventListener('click', () => { lowWalls = !lowWalls; store.set('low', lowWalls); $('bWalls').classList.toggle('on', lowWalls); applyWalls(); lidShow(); });
$('bFinish').addEventListener('click', () => { $('sunp').hidden = true; openStyles(); });
$('bSun').addEventListener('click', openSun);
$('bLight').addEventListener('click', () => { dayEnd(); evening = !evening; lampSt = {}; store.set('lampSt', lampSt); store.set('evening', evening); applyLight(); });
$('bLabels').addEventListener('click', () => { $('bLabels').classList.toggle('on'); store.set('labels', $('bLabels').classList.contains('on')); });
function setElec(on) { // electricity view: no furniture, every socket and switch visible with its height
  elecMode = on; powerG.visible = on; store.set('power', on); $('bPower').classList.toggle('on', on); $('legend').hidden = !on; extraG.visible = !raw || on; document.body.classList.toggle('elec', on);
  if (interiorG) interiorG.visible = !on; if (seasonG) seasonG.visible = !on; fx.visible = !raw && !on;
  refreshAO(); invalidate(true);
}
$('bPower').addEventListener('click', () => setElec(!elecMode));
$('bDims').addEventListener('click', () => { dimsMode = !dimsMode; dimsG.visible = dimsMode; store.set('dims', dimsMode); $('bDims').classList.toggle('on', dimsMode); });
if (store.get('power', false) || Q.get('power')) setElec(true);
if (store.get('dims', false) || Q.get('dims')) $('bDims').click();
$('legend').innerHTML = '<h3>Додав до плану забудовника</h3>' + EXTRA.map(([room, list]) => `<h4>${room}</h4>` + list.filter(e => e.no).map(e => `<p><b>${e.no}</b><span>${e.name}, ${Math.round(e.h * 100)} см<small>${e.t}</small></span></p>`).join('')).join('') +
  '<p class="nb">Це пропозиція під меблі. Лінії, автомати, ПЗВ і відстані у ванній має підтвердити електрик.</p><h3>Уже є за планом</h3>' + Object.values(POWER).filter((v, i, a) => a.findIndex(o => o.c === v.c && o.h === v.h) === i)
  .map(v => `<div><i style="background:#${v.c.toString(16).padStart(6, '0')}"></i>${v.name.replace('Подвійна розетка над стільницею', 'Розетки кухні').replace('Подвійна розетка', 'Розетка')}<em>${v.note}</em></div>`).join('');
$('jysk').innerHTML = JYSK.map(j => `<div class="row"><span><a href="${j.url}" target="_blank" rel="noopener">${j.name}</a><small>${j.dim}${j.n > 1 ? ', ' + j.n + ' шт.' : ''}, ${j.where}</small></span><b>${(j.price * j.n).toLocaleString('uk-UA')} грн</b></div>`).join('') + `<div class="row sum"><span>Разом за звичайними цінами</span><b>${JYSK.reduce((s, j) => s + j.price * j.n, 0).toLocaleString('uk-UA')} грн</b></div>`;
$('bMore').addEventListener('click', () => $('panel').classList.add('open'));
$('close').addEventListener('click', () => $('panel').classList.remove('open'));
$('bWalls').classList.toggle('on', lowWalls);
$('bLabels').classList.toggle('on', store.get('labels', true));
function renderDiary() {
  const log = (window.CHANGELOG || []).slice().sort((a, b) => b.day - a.day);
  $('diary').innerHTML = log.map(e => `<div class="entry"><span class="d">ДЕНЬ ${e.day} · ${e.date.split('-').reverse().join('.')}</span><b>${e.title}</b><p>${e.text}</p></div>`).join('');
  if (log.length) $('dayline').textContent = `День ${log[0].day} · щоранку щось нове`;
  const v = app ? app.version() : ''; if (v) $('foot').textContent = `Версія ${v} · Лабораторія Claude`;
  const total = roomLabels.reduce((s, l) => s + l.area * (l.name === 'Балкон' ? 0.3 : 1), 0);
  $('facts').innerHTML = roomLabels.map(l => `<div class="row"><span>${l.name}</span><b>${l.area.toFixed(2).replace('.', ',')} м²</b></div>`).join('') +
    `<div class="row sum"><span>Разом (балкон × 0,3)</span><b>${total.toFixed(1).replace('.', ',')} м²</b></div><div class="row"><span>За документом</span><b>${P.officialArea} м²</b></div>`;
}

function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  if (mode === 'doll') orbit.dist = Math.max(orbit.dist, camera.aspect < 1 ? 17 : 13);
  invalidate();
}
addEventListener('resize', resize);

/* ================= loop ================= */
setMode(mode); applyLight(); applyFinish(); renderDiary(); rebuildTape(); if (Q.get('tapeon')) setTape(true); if (Q.get('painton')) { if (Q.get('ptab')) paintTab = Q.get('ptab'); setPaint(true);
  if (Q.get('cmp') != null && paintTab === 'vars' && paintVars[+Q.get('cmp')]) { cmpRight(paintVars[+Q.get('cmp')]); if (Q.get('split')) { cmp.split = +Q.get('split'); cmpShow(); } varsBar(); }
  if (Q.get('ren') != null && paintTab === 'vars' && paintVars[+Q.get('ren')]) { renaming = paintVars[+Q.get('ren')].id; varsBar(); } }
if (LAYOUT === 'closet') document.querySelector('.title p').textContent = '77,3 м² · дві кімнати · з гардеробною';
if (Q.get('dist')) orbit.dist = +Q.get('dist');
let last = performance.now(), streak = 0, ema = 16, tuneN = 0;
// keeps moving frames smooth: if they get slow, the moving resolution steps down; if there is headroom, it creeps back up
function tune(ms) {
  if (++streak < 6) return; // skip the frames right after a resolution switch
  ema += (Math.min(ms, 100) - ema) * 0.08;
  if (++tuneN < 45) return; tuneN = 0;
  if (quality === 'high') return;
  if (ema > 24 && movePR > 0.6) { prCeil = movePR * 0.97; movePR = Math.max(0.6, movePR * 0.87); store.set('movePR', movePR); ema = 18; }
  else if (ema > 30 && quality === 'auto' && !lite && ++slowRuns >= 3) { store.set('autoLite', true); setQuality('auto'); } // still slow at the lowest resolution → simpler shading
  else if (ema < 17.8 && movePR < prCeil - 0.02) { movePR = Math.min(prCeil, movePR * 1.07); store.set('movePR', movePR); }
}
let slowRuns = 0;
function setQuality(q, init) {
  quality = q;
  if (!init) { store.set('q', q); if (q !== 'auto') store.set('autoLite', false); }
  lite = q === 'lite' || (q === 'auto' && store.get('autoLite', false));
  if (q === 'high') movePR = MOVE_MAX; else if (q === 'lite') movePR = Math.min(movePR, 1);
  slowRuns = 0; ema = 16; tuneN = 0;
  document.querySelectorAll('[data-q]').forEach(b => b.classList.toggle('on', b.dataset.q === q));
  $('qNote').textContent = q === 'auto' ? (lite ? 'Авто: планшету було важко, тож увімкнено легший малюнок.' : 'Авто: поки рухаєшся — малюнок трохи простіший, зупинишся — стає чітким. Саме підлаштовується під планшет.')
    : q === 'lite' ? 'Легка: без відблисків і м\'якого світла з вікон — для слабкого пристрою або щоб менше грівся.' : 'Найкраща: нічого не спрощується навіть у русі.';
  applyLight();
}
document.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => setQuality(b.dataset.q)));
/* ================= «Фото» ================= */
let photo = null, photoBusy = false, photoEnd = 0, phShown = 0;
const PH_MAX = Q.get('phmax') ? +Q.get('phmax') : 400;
const roomEdges = ax => [...new Set(P.rooms.flatMap(r => r.rects.flatMap(q => [q[ax], q[ax + 2]])).concat(P.walls.filter(w => !w.ext && (w.axis === 'x') === (ax === 1)).flatMap(w => [w.t1, w.t2])).map(v => +v.toFixed(3)))];
function planColor(data, x, z, c) { // colour written for this spot of the plan, if any
  const i = Math.floor((x - PB.x0) * PTW / (PB.x1 - PB.x0)), j = Math.floor((z - PB.z0) * PTH / (PB.z1 - PB.z0)); if (i < 0 || j < 0 || i >= PTW || j >= PTH) return false;
  const k = (j * PTW + i) * 4; if (data[k + 3] < 128) return false; c.setRGB(data[k] / 255, data[k + 1] / 255, data[k + 2] / 255, THREE.SRGBColorSpace); return true;
}
const anyPaint = data => { for (let i = 3; i < data.length; i += 4) if (data[i] > 127) return true; return false; };
function photoPaint(m) {
  if (m === ceiling) return anyPaint(ceilData) ? (x, z, n, c) => planColor(ceilData, x, z, c) || c.copy(m.material.color) : null;
  const wallish = m.material === M.wall || m.material === M.ext || (m.userData.wallLike && m.material.userData.kind === 'plaster');
  if (!wallish || !(accU.n.value > 0 || anyPaint(paintData))) return null;
  return (x, z, n, c) => {
    for (let i = 0; i < accU.n.value; i++) { const a = accU.a.value[i], b = accU.b.value[i], alongX = a.x > 0.5, nn = alongX ? n.x : n.z, at = alongX ? x : z, t = alongX ? z : x; if (nn * b.w > 0.5 && Math.abs(at - a.y) < 0.05 && t >= a.z && t <= a.w) { c.setRGB(b.x, b.y, b.z); return true; } }
    return planColor(paintData, x + n.x * 0.06, z + n.z * 0.06, c) || c.copy(m.material.color);
  };
}
async function takePhoto() {
  if (photo || photoBusy) return; photoBusy = true;
  dayEnd(); setTape(false); setPaint(false); for (const id of ['styles', 'sunp']) $(id).hidden = true; $('panel').classList.remove('open'); hideTip();
  document.body.classList.add('photo'); $('phMsg').textContent = 'Готую сцену…'; $('phBar').style.width = '0';
  walker.goal = null; hideMarker(); keys.clear();
  const small = Math.min(innerWidth, innerHeight) < 600 || matchMedia('(pointer:coarse)').matches, px = Q.get('phpx') ? +Q.get('phpx') : small ? 5e5 : 1.25e6;
  curPR = Math.min(DPR, Math.sqrt(px / Math.max(1, innerWidth * innerHeight))); renderer.setPixelRatio(curPR); updateCamera(); renderer.render(scene, camera);
  await new Promise(r => setTimeout(r, 80)); // the message is on screen before the heavy part
  try {
    const st = sunAt(kyivDate(SUN.y, SUN.m, SUN.d, SUN.h)), el = evening ? -20 : st.el, up = THREE.MathUtils.smoothstep(el, -7, 6), sunK = THREE.MathUtils.smoothstep(el, 0, 14);
    photo = await startPhoto(renderer, {
      scene, camera, glass: M.glass, paint: photoPaint, xs: roomEdges(0), zs: roomEdges(1), lampsOn: lampsLit, lampColor: new THREE.Color(0xffe0b4),
      inside: mode === 'walk', outside: outside.g || outside.group || outside, room: (P.rooms.find(r => r.rects.some(([a, b, c, d]) => walker.x > a && walker.x < c && walker.z > b && walker.z < d)) || {}).rects, windows: P.walls.filter(w => w.ext && w.axis === 'x' && w.t1 > 1).flatMap(w => (w.holes || []).filter(h => h.type !== 'door').map(h => [h.a, h.b, w.t2 + 0.02])), winY: [P.winSill, P.winTop],
      lamps: lamps.filter(lampIsOn).map(l => ({ p: [l.x, l.y, l.z], size: l.size || 0.12, k: l.power / 2.2, col: l.col, line: l.line })), bounces: mode === 'walk' ? 7 : 5, tiles: small ? 3 : 2, tex: small ? 512 : 1024, key: lampsLit && lampAuto ? 0.2 : 0.3,
      sky: { hor: skyU.hor.value, top: skyU.top.value, ground: new THREE.Color(0x8d8c84).multiplyScalar(0.5 * up), sky: 0.02 + 1.5 * up, glow: up * sunK * 0.8, sun: 11 * sunK, sunDir: dirTo(st.az, Math.max(st.el, 0.5), SUN.orient), sunCol: sun.color.clone() }
    });
    photoEnd = 0;
  } catch (e) { console.error(e); photo = null; $('phMsg').textContent = 'Цей пристрій не потягнув «Фото»'; setTimeout(() => { if (!photo) closePhoto(); }, 4500); }
  photoBusy = false;
}
function closePhoto() { if (photoBusy) return; if (photo) photo.stop(); photo = null; document.body.classList.remove('photo'); invalidate(true); }
function photoFrame(t) {
  if (photo.samples >= PH_MAX) { if (!photoEnd) { photo.show(PH_MAX); photoEnd = 1; $('phMsg').textContent = 'Готово'; $('phBar').style.width = '100%'; } return; }
  photo.step();
  if (photo.compiling) { $('phMsg').textContent = 'Готую світло, вперше до хвилини'; return; }
  if (t - phShown > 250 && photo.show(PH_MAX)) { phShown = t; $('phMsg').textContent = `Проявляю ${Math.round(photo.samples / PH_MAX * 100)}%`; $('phBar').style.width = photo.samples / PH_MAX * 100 + '%'; }
}
$('bPhoto').onclick = takePhoto; $('phClose').onclick = closePhoto;
cv.addEventListener('pointerdown', () => { if (photo) closePhoto(); }); cv.addEventListener('wheel', () => { if (photo) closePhoto(); }, { passive: true });
addEventListener('keydown', e => { if (photo && (e.key === 'Escape' || /^(Arrow|Key[WASD])/.test(e.code))) closePhoto(); }); addEventListener('resize', () => { if (photo) closePhoto(); });
// the still frame also gets soft shading in corners, under furniture and between things (ambient occlusion)
let fine = null, fineBad = false;
function drawFine() {
  if (fineBad || !envOK) return false;
  try {
    if (!fine) {
      const c = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })); c.addPass(new RenderPass(scene, camera));
      const ao = new GTAOPass(scene, camera, 4, 4), aoR = ao.render.bind(ao); ao.render = (...a) => { const v = [skyDome, aoFloor.m, aoCeil.m, glowG].map(o => [o, o.visible]); for (const [o] of v) o.visible = false; camera.layers.disable(2); try { aoR(...a); } finally { camera.layers.enable(2); for (const [o, w] of v) o.visible = w; } }; ao.blendIntensity = 0.85; ao.updateGtaoMaterial({ radius: 0.38, distanceExponent: 1.4, thickness: 0.6, scale: 1.15, samples: 24, distanceFallOff: 1, screenSpaceRadius: false }); ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 });
      c.addPass(ao); c.addPass(new OutputPass()); fine = c;
    }
    if (fine._pixelRatio !== curPR || fine._width !== innerWidth || fine._height !== innerHeight) { fine.setPixelRatio(curPR); fine.setSize(innerWidth, innerHeight); }
    fine.render(); return true;
  } catch (e) { console.warn(e); fineBad = true; renderer.setRenderTarget(null); return false; }
}
let frames = 0;
function loop(t) {
  requestAnimationFrame(loop);
  if (photo) { photoFrame(t); last = t; return; }
  const rawDt = t - last, dt = Math.min(0.05, rawDt / 1000); last = t;
  let moving = ptrs.size > 0 || !!joy;
  if (mode === 'walk') {
    let fx = 0, fz = 0;
    if (joy) { fx = joy.x; fz = joy.y; }
    if (keys.has('w') || keys.has('ArrowUp')) fz = -1; if (keys.has('s') || keys.has('ArrowDown')) fz = 1;
    if (keys.has('a') || keys.has('ArrowLeft')) fx = -1; if (keys.has('d') || keys.has('ArrowRight')) fx = 1;
    if ((fx || fz) && tour && !tour.paused) tourPause(true);
    if (tourStep(dt)) moving = true;
    else if (fx || fz) {
      walker.goal = null; hideMarker(); moving = true;
      const sp = 1.6 * dt, s = Math.sin(walker.yaw), c = Math.cos(walker.yaw);
      walk((c * fx - s * fz) * sp, (s * fx + c * fz) * sp); walker.bob += dt * 9 * Math.min(1, Math.hypot(fx, fz));
    } else if (walker.goal) {
      moving = true;
      const g = walker.goal, dx = g.x - walker.x, dz = g.z - walker.z, L = Math.hypot(dx, dz);
      // turn smoothly towards the goal, then step
      const want = Math.atan2(dx, -dz); let dy = ((want - walker.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      walker.yaw += dy * Math.min(1, dt * 5);
      if (L < 0.15) { walker.goal = null; hideMarker(); }
      else {
        const sp = Math.min(L, 1.4 * dt) * (Math.abs(dy) > 1.2 ? 0.3 : 1), ox = walker.x, oz = walker.z;
        walk(dx / L * sp, dz / L * sp); walker.bob += dt * 9;
        if (Math.hypot(walker.x - ox, walker.z - oz) < sp * 0.2) { if (++g.stuck > 20) { walker.goal = null; hideMarker(); } } else g.stuck = 0;
      }
    }
  } else if (mode === 'doll' && !ptrs.size && !tapeOn && !paintOn && Q.get('still') == null && idle(t)) { orbit.yaw += dt * 0.04; moving = true; }
  if (animateOpenables(dt)) { moving = true; shadowDirty = true; }
  if (moving) lastActive = t;
  // moving → lighter resolution; a moment after everything stops → one sharp frame, then nothing is drawn until something changes
  const pr = t - lastActive < 200 ? movePR : stillPR();
  if (Math.abs(pr - curPR) > 0.01) { curPR = pr; renderer.setPixelRatio(pr); dirty = Math.max(dirty, 1); }
  if (!moving && dirty <= 0) { streak = 0; return; }
  if (dirty > 0) dirty--;
  if (moving) tune(rawDt); else streak = 0;
  updateCamera();
  if (shadowDirty) { renderer.shadowMap.needsUpdate = true; shadowDirty = false; }
  if (!moving && mode === 'walk' && !cmp && walker.z < 2.9 && walker.x > 4.05) hallMirror(); // it can only be seen from the hall
  if (cmp) drawCompare(); else if (!moving && t - lastActive >= 200 && !lite && mode !== 'plan' && drawFine()) ; else renderer.render(scene, camera); frames++;
  drawLabels(); drawChips(); drawTags(!moving); drawTape(); drawMinimap();
}
let lastTouch = 0; cv.addEventListener('pointerdown', () => lastTouch = performance.now());
const idle = t => t - lastTouch > 8000;
setQuality(quality, true);
requestAnimationFrame(loop);
setInterval(() => store.set('yaw', orbit.yaw), 5000);
window.__kv = { tour: () => tour, tourStart, tourEnd, tourPause, tourNext, day: () => ({ ...DAY }), dayStart, dayPlay, dayEnd, daylight, takePhoto, closePhoto, photo: () => photo, estimate, cmp: () => cmp, vars: () => paintVars, paintSet: () => paintSet, survey, setTape, setTapeKind, tapes: () => tapes, areas: () => areas, areaTap, setMode, walker, orbit, solids, P, openables, stats: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geos: renderer.info.memory.geometries, tex: renderer.info.memory.textures, progs: renderer.info.programs.length, frames, free: (x, z) => !blocked(x, z), pr: curPR, movePR, quality, lite }), invalidate, renderer, scene, sun };
