// «Фото»: the current view rendered by following light rays (three-gpu-pathtracer). A cleaned copy of what is on screen is
// built, lit by a real sky with the sun in it (or by the ceiling lamps in the evening), and refined sample by sample.
import * as THREE from 'three';
import { WebGLPathTracer, DenoiseMaterial } from 'three-gpu-pathtracer';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

const FALLBACK = new THREE.Color(1, 1, 1);
let pt = null, quad = null, spot = null, spotRT = null;
// lone bright pixels are brought down to the second brightest of their neighbours before smoothing
const spotMat = () => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: { map: { value: null } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; float l(vec3 c){ return dot(c, vec3(0.21, 0.72, 0.07)); }
    void main(){ ivec2 p = ivec2(gl_FragCoord.xy), s = textureSize(map, 0) - 1; vec4 c = texelFetch(map, p, 0); float a = 0.0, b = 0.0;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { if (x == 0 && y == 0) continue; float v = l(texelFetch(map, clamp(p + ivec2(x, y), ivec2(0), s), 0).rgb); if (v > a) { b = a; a = v; } else if (v > b) b = v; }
      float m = l(c.rgb); if (m > b && m > 0.0) c.rgb *= b / m; gl_FragColor = vec4(c.rgb, 1.0); }` });

/** Sky as a 360° picture: gradient, haze by the horizon and a sun disc bright enough to light the room. */
function skyMap(o) {
  const w = 1024, h = 512, d = new Float32Array(w * h * 4), dir = new THREE.Vector3(), s = o.sunDir.clone().normalize(), c = new THREE.Color();
  const R = 0.0095; let discW = 0; const disc = [];
  for (let j = 0; j < h; j++) {
    const el = ((j + 0.5) / h - 0.5) * Math.PI, y = Math.sin(el), r = Math.cos(el);
    for (let i = 0; i < w; i++) {
      const az = ((i + 0.5) / w - 0.5) * Math.PI * 2; dir.set(Math.cos(az) * r, y, Math.sin(az) * r);
      if (y >= 0) c.copy(o.hor).lerp(o.top, Math.pow(y, 0.55)); else c.copy(o.ground);
      const k = Math.max(0, dir.dot(s)), g = y >= 0 ? o.glow * (Math.pow(k, 60) * 1.6 + Math.pow(k, 6) * 0.35) : 0, q = (j * w + i) * 4;
      d[q] = c.r * o.sky + g; d[q + 1] = c.g * o.sky + g * 0.9; d[q + 2] = c.b * o.sky + g * 0.72; d[q + 3] = 1;
      if (o.sun > 0 && Math.acos(Math.min(1, k)) < R) { const sa = (Math.PI * 2 / w) * (Math.PI / h) * r; disc.push(q); discW += sa; }
    }
  }
  if (o.sun > 0 && disc.length) for (const q of disc) { const L = Math.min(60000, o.sun / discW); d[q] += L * o.sunCol.r; d[q + 1] += L * o.sunCol.g; d[q + 2] += L * o.sunCol.b; }
  const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.FloatType); t.mapping = THREE.EquirectangularReflectionMapping;
  t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true; return t;
}

/** Cuts the triangles of a wall along room borders, so each room's paint can be written into vertex colours. */
function paintedGeometry(mesh, colorAt, xs, zs) {
  const g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry, P = g.attributes.position, U = g.attributes.uv, m = mesh.matrixWorld, e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), n = new THREE.Vector3();
  const pos = [], nor = [], uv = [], col = [], c = new THREE.Color();
  const cut = (poly, ax, at) => { const A = [], B = []; for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length], a = p[ax] - at, b = q[ax] - at; if (a <= 0) A.push(p); if (a >= 0) B.push(p); if ((a < 0 && b > 0) || (a > 0 && b < 0)) { const t = a / (a - b), x = p.map((v, k) => v + (q[k] - v) * t); A.push(x); B.push(x); } } return [A, B].filter(z => z.length > 2); };
  const v = new THREE.Vector3();
  for (let i = 0; i < P.count; i += 3) {
    let polys = [[0, 1, 2].map(k => { v.fromBufferAttribute(P, i + k).applyMatrix4(m); return [v.x, v.y, v.z, U ? U.getX(i + k) : 0, U ? U.getY(i + k) : 0]; })];
    const [a, b, d] = polys[0]; e1.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); e2.set(d[0] - a[0], d[1] - a[1], d[2] - a[2]); n.crossVectors(e1, e2).normalize(); if (!isFinite(n.x) || n.lengthSq() < 0.5) continue;
    for (const x of xs) polys = polys.flatMap(p => cut(p, 0, x)); for (const z of zs) polys = polys.flatMap(p => cut(p, 2, z));
    for (const p of polys) {
      let cx = 0, cz = 0; for (const q of p) { cx += q[0] / p.length; cz += q[2] / p.length; }
      if (!colorAt(cx, cz, n, c)) c.setRGB(1, 1, 1);
      for (let k = 1; k < p.length - 1; k++) for (const q of [p[0], p[k], p[k + 1]]) { pos.push(q[0], q[1], q[2]); nor.push(n.x, n.y, n.z); uv.push(q[3], q[4]); col.push(c.r, c.g, c.b); }
    }
  }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); o.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); o.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return o;
}

/** A plain copy of everything visible: standard materials only, no helper layers, no window glass (it would only add noise). */
export function photoScene(o) {
  const out = new THREE.Scene(), mats = new Map(), M4 = new THREE.Matrix4(); let tris = 0;
  const clean = (m, painted, far) => {
    const key = m.uuid + (painted ? 'p' : '') + (far ? 'o' : ''); if (mats.has(key)) return mats.get(key);
    let r = null;
    if (m === o.glass || (m.transparent && m.opacity < 0.5) || m.isShaderMaterial || m.isSpriteMaterial || m.colorWrite === false) r = null;
    else if (m.userData.mirror) r = new THREE.MeshPhysicalMaterial({ color: 0xe8ecee, metalness: 1, roughness: 0.02 });
    else if (m.isMeshBasicMaterial) r = m.transparent ? null : new THREE.MeshStandardMaterial({ color: 0x000000, emissive: m.color.clone(), emissiveIntensity: m.userData.lit ? 5 : 0.25, roughness: 1 });
    else {
      r = new THREE.MeshPhysicalMaterial({ color: painted ? 0xffffff : m.color.clone(), roughness: Math.max(0.04, m.roughness), metalness: m.metalness, map: m.map, normalMap: m.normalMap, vertexColors: !!painted });
      if (m.normalMap) r.normalScale.copy(m.normalScale); if (m.userData.keepEmissive) { r.metalness = 0; r.roughness = 0.06; r.color.set(0x141a20); }
      if (m.userData.kind === 'cloth') { r.sheen = 0.35; r.sheenRoughness = 0.6; r.sheenColor = new THREE.Color().copy(m.color).lerp(FALLBACK, 0.4); }
    }
    if (r && far && o.inside && !m.isMeshBasicMaterial) { r.emissive.copy(m.color); r.emissiveIntensity = o.sky.sky * 0.38; } // the street gets its skylight painted on
    if (r) r.side = THREE.DoubleSide; mats.set(key, r); return r;
  };
  const isOut = q => { while (q) { if (q === o.outside) return true; q = q.parent; } return false; };
  // lights of the room the camera is in are entered several times at a fraction of the power: rays then pick them more often, so less grain
  const own = (x, z) => o.room && o.room.some(([a, b, c, d]) => x > a && x < c && z > b - 0.1 && z < d + 0.5);
  const lamp = (col, L, w, h, p, t) => { const n = own(p[0], p[2]) ? 5 : 1; for (let i = 0; i < n; i++) { const R = new THREE.RectAreaLight(col, L / n, w, h); R.position.set(...p); R.lookAt(...t); out.add(R); } };
  const visit = q => {
    if (!q.visible) return;
    if (q.isMesh && !Array.isArray(q.material) && q.layers.test(o.camera.layers)) {
      const paint = o.paint && o.paint(q), mat = clean(q.material, paint, isOut(q));
      if (mat) {
        const put = (geo, mw) => { const c = new THREE.Mesh(geo, mat); c.matrixAutoUpdate = false; c.matrix.copy(mw); out.add(c); tris += (geo.index ? geo.index.count : geo.attributes.position.count) / 3; };
        if (paint) put(paintedGeometry(q, paint, o.xs, o.zs), M4.identity());
        else if (q.isInstancedMesh) { const im = new THREE.Matrix4(), w = new THREE.Matrix4(); for (let i = 0; i < q.count; i++) { q.getMatrixAt(i, im); put(q.geometry, w.multiplyMatrices(q.matrixWorld, im)); } }
        else put(q.geometry, q.matrixWorld);
      }
    }
    for (const c of q.children) visit(c);
  };
  o.scene.updateMatrixWorld(true); visit(o.scene);
  for (const q of o.lamps) { if (q.line) { for (const [a, b, y, z] of q.line) { const R = new THREE.RectAreaLight(new THREE.Color(0xfff1de), 34, b - a, 0.015); R.position.set((a + b) / 2, y - 0.004, z); R.rotation.x = -Math.PI / 2; out.add(R); } continue; }
    const [x, y, z] = q.p, big = q.size > 0.3; lamp(q.col ? new THREE.Color(q.col) : o.lampColor, 17 * q.k * (0.34 / q.size) ** 2 * (big ? 1 : 0.6), q.size, q.size, [x, y - (big ? 0 : 0.06), z], [x, y - 1, z]); }
  out.background = skyMap(Object.assign({}, o.sky, { sun: 0 }));
  if (o.inside) { // the sky seen by each window becomes a soft light in its opening: far less grain than searching for the window at random
    const c = o.sky.hor.clone().lerp(o.sky.top, 0.2).lerp(FALLBACK, 0.72); c.b *= 0.96; // white balance set for indoors, like a camera would
    if (o.sky.sky > 0.1) for (const [a, b, z] of o.windows) { const x = (a + b) / 2, y = (o.winY[0] + o.winY[1]) / 2; lamp(c, o.sky.sky * 1.15, b - a, o.winY[1] - o.winY[0], [x, y, z], [x, y, z - 1]); }
    out.environment = skyMap(Object.assign({}, o.sky, { sky: 0, glow: 0 }));
  } else out.environment = skyMap(Object.assign({}, o.sky, { sun: 0 })); out.userData.tris = tris; return out;
}

export async function startPhoto(renderer, o) {
  if (!pt) {
    pt = new WebGLPathTracer(renderer); pt.renderToCanvas = false; pt.rasterizeScene = false; pt.renderDelay = 0; pt.minSamples = 1; pt.dynamicLowRes = false;
    { // light that arrives after a bounce is capped, otherwise single lucky rays leave bright specks
      const m = pt._pathTracer.material, at = '// accumulate a roughness value to offset diffuse', src = m.fragmentShader;
      m.fragmentShader = src.replace('for ( int i = 0; i < bounces; i ++ ) {', 'vec3 kvBefore = vec3( 0.0 );\nfor ( int i = 0; i < bounces; i ++ ) {\nif ( i > 0 ) { vec3 kvAdd = gl_FragColor.rgb - kvBefore; float kvM = max( kvAdd.r, max( kvAdd.g, kvAdd.b ) ); if ( i > 1 && kvM > uKvCap ) gl_FragColor.rgb = kvBefore + kvAdd * uKvCap / kvM; } kvBefore = gl_FragColor.rgb;')
        .replace(/void main\(\)/, 'uniform float uKvCap;\nvoid main()');
      m.uniforms.uKvCap = { value: 0.14 };
      if (m.fragmentShader === src) console.warn('photo: cap not applied');
    }
    pt.filterGlossyFactor = 0.5; quad = new FullScreenQuad(new DenoiseMaterial({}));
  }
  pt.bounces = o.bounces; pt.tiles.set(o.tiles, o.tiles); pt.textureSize.set(o.tex, o.tex);
  const scene = photoScene(o), cam = o.camera.clone(); cam.layers.enableAll(); cam.updateMatrixWorld();
  pt.setScene(scene, cam);
  let exposure = 1, metered = 0, alive = true;
  const size = new THREE.Vector2();
  const meter = () => { // like a camera: the middle tone of the picture decides the exposure
    const t = pt.target, w = t.width, h = t.height, rows = 24, buf = new Float32Array(w * 4); let sum = 0, n = 0;
    for (let r = 0; r < rows; r++) { renderer.readRenderTargetPixels(t, 0, Math.floor((r + 0.5) / rows * h), w, 1, buf); for (let x = 0; x < w; x += 5) { const L = buf[x * 4] * 0.21 + buf[x * 4 + 1] * 0.72 + buf[x * 4 + 2] * 0.07; if (L > 0 && isFinite(L)) { sum += Math.log(Math.min(L, 50) + 1e-4); n++; } } }
    if (n) exposure = Math.min(60, o.key / Math.exp(sum / n));
  };
  return {
    tris: scene.userData.tris, get samples() { return Math.floor(pt.samples); }, get compiling() { return pt.isCompiling; }, get exposure() { return exposure; },
    step() { if (!alive) return; pt.renderSample(); },
    show(max) {
      const s = pt.samples; if (s < 1) return false;
      if ((metered < 1 && s >= 1) || (metered < 6 && s >= 6) || (metered < 40 && s >= 40)) { meter(); metered = s; }
      const m = quad.material, tm = renderer.toneMapping, te = renderer.toneMappingExposure, u = m.uniforms || m;
      if (!spot) { spot = new FullScreenQuad(spotMat()); spotRT = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }); }
      spotRT.setSize(pt.target.width, pt.target.height); spot.material.uniforms.map.value = pt.target.texture; renderer.setRenderTarget(spotRT); spot.render(renderer);
      u.map.value = spotRT.texture; const k = Math.min(1, s / max); u.sigma.value = 5 - 3 * k; u.threshold.value = (0.22 - 0.13 * k) / exposure; u.kSigma.value = 1;
      renderer.toneMapping = THREE.AgXToneMapping; renderer.toneMappingExposure = exposure; renderer.setRenderTarget(null); quad.render(renderer);
      renderer.toneMapping = tm; renderer.toneMappingExposure = te; return true;
    },
    raw() { const t = pt.target, a = new Float32Array(t.width * t.height * 4); renderer.readRenderTargetPixels(t, 0, 0, t.width, t.height, a); return a; },
    stop() { alive = false; scene.environment.dispose(); scene.background.dispose(); scene.traverse(q => { if (q.material) q.material.dispose(); if (q.geometry && q.geometry.attributes.color) q.geometry.dispose(); }); }
  };
}
