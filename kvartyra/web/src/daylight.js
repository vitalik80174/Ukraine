// How much daylight reaches each spot of the flat: straight from the windows (walls block it) plus light passed on from
// spot to spot around corners. Kept as a small picture over the plan; every indoor material multiplies its soft light by it,
// so the hall and the bathroom stay dim by day and nothing shines through walls.
import * as THREE from 'three';

const CELL = 0.1, PAD = 0.3;
export const dayU = { map: { value: null }, box: { value: new THREE.Vector4() }, k: { value: 1 } };
export function bakeDaylight(P, walls) {
  const nx = Math.ceil((P.width + PAD * 2) / CELL), nz = Math.ceil((P.depth + PAD * 2) / CELL), N = nx * nz;
  const X = i => -PAD + (i + 0.5) * CELL, Z = j => -PAD + (j + 0.5) * CELL;
  const solid = new Uint8Array(N); for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) if (walls.some(([a, b, c, d]) => X(i) > a && X(i) < c && Z(j) > b && Z(j) < d)) solid[j * nx + i] = 1;
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) if (X(i) < 0 || X(i) > P.width || Z(j) < 0 || Z(j) > P.depth) solid[j * nx + i] = 1;
  const src = []; for (const w of P.walls) if (w.ext && w.axis === 'x' && w.t1 > 1) for (const h of w.holes || []) if (h.type !== 'door') { const n = Math.max(3, Math.round((h.b - h.a) / 0.2)); for (let k = 0; k < n; k++) src.push([h.a + (k + 0.5) / n * (h.b - h.a), w.t1 - 0.02, (h.b - h.a) / n]); }
  const free = (x, z) => { const i = Math.floor((x + PAD) / CELL), j = Math.floor((z + PAD) / CELL); return i >= 0 && j >= 0 && i < nx && j < nz && !solid[j * nx + i]; };
  const direct = new Float32Array(N);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const q = j * nx + i; if (solid[q]) continue; let s = 0;
    for (const [sx, sz, len] of src) {
      const dx = X(i) - sx, dz = Z(j) - sz, d = Math.hypot(dx, dz), n = Math.ceil(d / 0.07); let ok = true;
      for (let t = 1; t < n && ok; t++) if (!free(sx + dx * t / n, sz + dz * t / n)) ok = false;
      if (ok) s += len * Math.max(0.05, -dz / d) * 2.2 / (d * d + 1.1); // window about 2,4 m high
    }
    direct[q] = s;
  }
  // bounced light: every free cell keeps exchanging light with its neighbours, a little is lost each time
  let a = new Float32Array(N), b = new Float32Array(N);
  for (let it = 0; it < 420; it++) {
    for (let j = 1; j < nz - 1; j++) for (let i = 1; i < nx - 1; i++) { const q = j * nx + i; if (solid[q]) continue; let s = 0; for (const o of [q - 1, q + 1, q - nx, q + nx]) s += solid[o] ? a[q] * 0.93 : a[o]; b[q] = s / 4 * 0.996 + direct[q] * 0.0085; }
    const t = a; a = b; b = t;
  }
  const v = new Float32Array(N); for (let q = 0; q < N; q++) v[q] = solid[q] ? -1 : 0.14 + 0.42 * direct[q] + 1.15 * a[q];
  // wall cells take the nearest room's value, so interpolation never drags the neighbour's light in from a black cell
  for (let it = 0; it < 4; it++) { const c = v.slice(); for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const q = j * nx + i; if (c[q] >= 0) continue; let s = 0, n = 0; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const I = i + di, J = j + dj; if (I >= 0 && J >= 0 && I < nx && J < nz && c[J * nx + I] >= 0) { s += c[J * nx + I]; n++; } } if (n) v[q] = s / n; } }
  for (let it = 0; it < 3; it++) { const c = v.slice(); for (let j = 1; j < nz - 1; j++) for (let i = 1; i < nx - 1; i++) { const q = j * nx + i; if (solid[q]) continue; let s = c[q] * 2, n = 2; for (const o of [q - 1, q + 1, q - nx, q + nx]) if (!solid[o]) { s += c[o]; n++; } v[q] = s / n; } }
  const d = new Uint16Array(N * 4); for (let q = 0; q < N; q++) { const g = THREE.DataUtils.toHalfFloat(Math.min(1, Math.max(0, v[q]) / 1.5)); d[q * 4] = d[q * 4 + 1] = d[q * 4 + 2] = g; d[q * 4 + 3] = 15360; }
  const t = new THREE.DataTexture(d, nx, nz, THREE.RGBAFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true;
  dayU.map.value = t; dayU.box.value.set(-PAD, -PAD, 1 / (nx * CELL), 1 / (nz * CELL));
  return { at: (x, z) => { const i = Math.floor((x + PAD) / CELL), j = Math.floor((z + PAD) / CELL); return +v[j * nx + i].toFixed(3); } };
}
export const lampU = { map: { value: new THREE.DataArrayTexture(new Uint8Array(4), 1, 1, 1) } };
lampU.map.value.needsUpdate = true;
/** For every lamp: which spots of the flat it reaches directly (walls block it, open doors let it through) and by reflection. */
export function bakeLamps(P, walls, list) {
  const nx = Math.ceil((P.width + PAD * 2) / CELL), nz = Math.ceil((P.depth + PAD * 2) / CELL), N = nx * nz, X = i => -PAD + (i + 0.5) * CELL, Z = j => -PAD + (j + 0.5) * CELL, solid = new Uint8Array(N);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = X(i), z = Z(j); if (x < 0 || x > P.width || z < 0 || z > P.depth || walls.some(([a, b, c, d]) => x > a && x < c && z > b && z < d)) solid[j * nx + i] = 1; }
  const data = new Uint8Array(N * 4 * list.length);
  list.forEach((L, n) => {
    const dir = new Float32Array(N); let a = new Float32Array(N), b = new Float32Array(N);
    const pts = []; for (let k = 0; k < 6; k++) { const x = L.x + Math.cos(k * 1.047) * 0.14, z = L.z + Math.sin(k * 1.047) * 0.14, i = Math.floor((x + PAD) / CELL), j = Math.floor((z + PAD) / CELL); if (i >= 0 && j >= 0 && i < nx && j < nz && !solid[j * nx + i]) pts.push([x, z]); }
    if (!pts.length) pts.push([L.x, L.z]);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const q = j * nx + i; if (solid[q]) continue; let s = 0;
      for (const [sx, sz] of pts) { const dx = X(i) - sx, dz = Z(j) - sz, m = Math.ceil(Math.hypot(dx, dz) / 0.08); let ok = 1; for (let t = 1; t < m; t++) if (solid[Math.floor((sz + dz * t / m + PAD) / CELL) * nx + Math.floor((sx + dx * t / m + PAD) / CELL)]) { ok = 0; break; } s += ok; }
      dir[q] = s / pts.length; }
    for (let it = 0; it < 160; it++) { for (let j = 1; j < nz - 1; j++) for (let i = 1; i < nx - 1; i++) { const q = j * nx + i; if (solid[q]) continue; let s = 0; for (const o of [q - 1, q + 1, q - nx, q + nx]) s += solid[o] ? a[q] * 0.95 : a[o]; const d2 = (X(i) - L.x) ** 2 + (Z(j) - L.z) ** 2; b[q] = s / 4 * 0.99 + dir[q] * 0.02 / (1 + d2 * 0.6); } const t = a; a = b; b = t; }
    for (const v of [dir, a]) for (let it = 0; it < 3; it++) { const c = v.slice(); for (let j = 1; j < nz - 1; j++) for (let i = 1; i < nx - 1; i++) { const q = j * nx + i; if (!solid[q] || c[q] > 0) continue; let s = 0, k = 0; for (const o of [q - 1, q + 1, q - nx, q + nx]) if (!solid[o] || c[o] > 0) { s += c[o]; k++; } if (k) v[q] = s / k; } }
    for (let q = 0; q < N; q++) { const o = (n * N + q) * 4; data[o] = dir[q] * 255; data[o + 1] = Math.min(1, a[q]) * 255; data[o + 3] = 255; }
  });
  if (lampU.map.value) lampU.map.value.dispose(); const t = new THREE.DataArrayTexture(data, nx, nz, list.length); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; lampU.map.value = t;
}
/** The LED strip under the wall cupboards: a true line of light, summed along its two runs for every point near the worktop. */
export const STRIP = [[0.05, 2.38], [3.22, 4.0]], STRIP_Y = 1.432, STRIP_Z = 0.3;
export const stripU = { value: new THREE.Vector4(1, 1, 1, 0) };
const STRIP_GLSL = `
#if defined(RE_IndirectDiffuse)
  if (uStrip.w > 0.0) { mat3 kvR = transpose(mat3(viewMatrix)); vec3 kvP = cameraPosition - kvR * vViewPosition, kvN = normalize(kvR * normal);
    if (kvP.z > -0.02 && kvP.z < 2.6 && kvP.x > -0.02 && kvP.x < 4.06 && kvP.y < ${STRIP_Y.toFixed(3)}) { float kvS = 0.0;
      for (int i = 0; i < 10; i++) { float len = i < 7 ? ${((STRIP[0][1] - STRIP[0][0]) / 7).toFixed(4)} : ${((STRIP[1][1] - STRIP[1][0]) / 3).toFixed(4)}; float x = i < 7 ? ${STRIP[0][0].toFixed(3)} + (float(i) + 0.5) * len : ${STRIP[1][0].toFixed(3)} + (float(i - 7) + 0.5) * len;
        // each piece is integrated exactly along x, so there are no spots of light between the samples
        vec3 d = vec3(x, ${STRIP_Y.toFixed(3)}, ${STRIP_Z.toFixed(3)}) - kvP; d.x -= clamp(d.x, -len * 0.5, len * 0.5) * 0.5; float r2 = dot(d.yz, d.yz) + 0.0009, a = (x - kvP.x - len * 0.5), b = a + len;
        float w = (b / sqrt(b * b + r2) - a / sqrt(a * a + r2)) / r2; vec3 u = d / sqrt(dot(d, d) + 0.0009);
        kvS += w * max(dot(kvN, u), 0.0) * max(u.y, 0.0) * sqrt(r2) * 0.8; }
      irradiance += uStrip.rgb * uStrip.w * min(kvS, 6.0); } }
#endif
`;
export const LAMP_REACH = 6; // a lamp's number travels to the shader in its reach: 6,00 6,01 6,02 …
const BEGIN = `vec3 kvInd = vec3(0.0); { mat3 kvR = transpose(mat3(viewMatrix)); vec3 kvP = cameraPosition - kvR * vViewPosition + kvR * nonPerturbedNormal * 0.13; kvLQ = vec3((kvP.xz - uDayBox.xy) * uDayBox.zw, kvP.y); }
` + THREE.ShaderChunk.lights_fragment_begin.replace('getPointLightInfo( pointLight, geometryPosition, directLight );', 'getPointLightInfo( pointLight, geometryPosition, directLight ); { vec4 kvL = kvLamp( pointLight.distance ); kvInd += pointLight.color * kvL.g; directLight.color *= kvL.r; }');
const GLSL = `{ mat3 kvR = transpose(mat3(viewMatrix)); vec3 kvP = cameraPosition - kvR * vViewPosition + kvR * nonPerturbedNormal * 0.13;
  vec2 kvQ = (kvP.xz - uDayBox.xy) * uDayBox.zw;
  if (kvQ.x > 0.0 && kvQ.x < 1.0 && kvQ.y > 0.0 && kvQ.y < 1.0 && kvP.y > -0.2 && kvP.y < 2.7) {
    float kvD = mix(1.0, texture2D(uDay, kvQ).r * 1.5, uDayK);
    #if defined(RE_IndirectDiffuse)
      irradiance *= kvD;
      #if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
        iblIrradiance *= kvD;
      #endif
    #endif
    #if defined(RE_IndirectSpecular)
      radiance *= mix(1.0, kvD, 0.45);
    #endif
  } }
#if defined(RE_IndirectDiffuse)
  irradiance += kvInd * 0.32;
#endif
${STRIP_GLSL}
#include <lights_fragment_end>`;
/** Adds the daylight picture to every lit material under `root` (once per material, on top of what it already does). */
export function useDaylight(root) {
  root.traverse(o => { const m = o.material; if (!m || !m.isMeshStandardMaterial || m.userData.day) return;
    m.userData.day = true; const prev = m.onBeforeCompile, own = Object.prototype.hasOwnProperty.call(m, 'customProgramCacheKey') ? m.customProgramCacheKey() : prev.toString();
    m.onBeforeCompile = (sh, r) => { prev.call(m, sh, r); sh.uniforms.uDay = dayU.map; sh.uniforms.uDayBox = dayU.box; sh.uniforms.uDayK = dayU.k; sh.uniforms.uLamps = lampU.map; sh.uniforms.uStrip = stripU;
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uDay;\nuniform vec4 uDayBox;\nuniform float uDayK;\nuniform vec4 uStrip;\nuniform highp sampler2DArray uLamps;\nvec3 kvLQ;\nvec4 kvLamp(float reach) { if (kvLQ.x < 0.0 || kvLQ.x > 1.0 || kvLQ.y < 0.0 || kvLQ.y > 1.0) return vec4(0.0); return texture(uLamps, vec3(kvLQ.xy, floor((reach - 6.0) * 100.0 + 0.5))); }').replace('#include <lights_fragment_begin>', BEGIN).replace('#include <lights_fragment_end>', GLSL); };
    m.customProgramCacheKey = () => 'day:' + own; m.needsUpdate = true; });
}
