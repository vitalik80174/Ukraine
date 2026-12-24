// Suggested electrical points for the furnished flat (on top of the developer's ones in plan.js), and real-looking plates.
import * as THREE from 'three';
import { rbox } from './detail.js';
import { mergeStatic } from './merge.js';

// x, z — on the wall face; f — which way the face looks; h — height of the centre, m; n — how many sockets in the frame; t — what for
export const EXTRA = [
  ['Кухня', [
    { x: 0.32, z: 0, f: 'S', h: 1.05, n: 2, name: '2 розетки в куті', t: 'кавомашина, тостер' },
    { x: 3.86, z: 0, f: 'S', h: 1.05, n: 2, name: '2 розетки край стільниці', t: 'чайник, блендер; одна з USB-C' },
    { x: 1.6, z: 0, f: 'S', h: 0.45, n: 2, name: '2 розетки під мийкою', t: 'посудомийка (окрема лінія), подрібнювач або фільтр' },
    { x: 2.8, z: 0, f: 'S', h: 0.45, n: 1, name: 'Вивід варильної поверхні', t: 'окрема лінія, переріз і автомат за паспортом плити' },
    { x: 0, z: 0.9, f: 'E', h: 2.4, n: 1, name: 'Холодильник', t: 'над холодильником, окрема лінія' },
    { x: 0, z: 1.5, f: 'E', h: 2.4, n: 2, name: 'Духовка й мікрохвильовка', t: 'над пеналом, духовка окремою лінією' },
    { x: 1.0, z: 0, f: 'S', h: 1.42, n: 0, k: 'led', name: 'Вивід підсвітки стільниці', t: 'блок живлення LED під шафками' } ]],
  ['Вітальня', [
    { x: 0, z: 2.9, f: 'E', h: 0.95, n: 2, name: '2 розетки біля столу', t: 'ноутбук, гриль чи фондю' },
    { x: 0, z: 4.22, f: 'E', h: 0.6, n: 2, name: '2 розетки + USB біля дивана', t: 'телефони, торшер' },
    { x: 0, z: 6.78, f: 'E', h: 0.6, n: 2, name: '2 розетки + USB з другого боку', t: 'торшер, зволожувач' },
    { x: 4.05, z: 5.5, f: 'W', h: 1.25, n: 4, net: 1, name: '3 розетки + інтернет за ТВ', t: 'сховані за екраном' },
    { x: 4.05, z: 4.75, f: 'W', h: 0.35, n: 3, net: 1, name: '2 розетки + інтернет у тумбі', t: 'приставка, роутер, саундбар' },
    { x: 4.05, z: 6.75, f: 'W', h: 0.3, n: 2, name: '2 розетки біля вікна', t: 'взимку гірлянда на ялинці, влітку вентилятор' },
    { x: 3.3, z: 7.7, f: 'N', h: 2.5, n: 1, name: 'Електрокарниз', t: 'за шторою під стелею' } ]],
  ['Кімната, два робочих місця', [
    { x: 7.17, z: 4.94, f: 'W', h: 0.92, n: 4, name: '4 розетки над столом 1', t: 'ноутбук, зарядки, лампа; одна з USB-C' },
    { x: 7.17, z: 4.3, f: 'W', h: 0.36, n: 3, net: 1, name: '2 розетки + інтернет під столом 1', t: 'комп\'ютер, монітор' },
    { x: 7.17, z: 6.34, f: 'W', h: 0.92, n: 4, name: '4 розетки над столом 2', t: 'ноутбук, зарядки, лампа; одна з USB-C' },
    { x: 7.17, z: 5.7, f: 'W', h: 0.35, n: 3, net: 1, name: '2 розетки + інтернет під столом 2', t: 'комп\'ютер, монітор' },
    { x: 4.17, z: 4.1, f: 'E', h: 0.6, n: 2, name: '2 розетки + USB біля дивана', t: 'зарядка, лампа' },
    { x: 7.0, z: 7.7, f: 'N', h: 2.5, n: 1, name: 'Електрокарниз', t: 'за шторою під стелею' } ]],
  ['Спальня', [
    { x: 10.29, z: 4.57, f: 'W', h: 0.68, n: 3, sw: 1, name: '2 розетки + вимикач біля ліжка', t: 'телефон, лампа; прохідний вимикач світла' },
    { x: 10.29, z: 6.79, f: 'W', h: 0.68, n: 3, sw: 1, name: '2 розетки + вимикач з другого боку', t: 'телефон, лампа; прохідний вимикач світла' },
    { x: 7.29, z: 6.6, f: 'E', h: 0.3, n: 2, name: '2 розетки біля балкона', t: 'обігрівач, пилосос' },
    { x: 10.05, z: 7.7, f: 'N', h: 2.5, n: 1, name: 'Електрокарниз', t: 'за шторою під стелею' } ]],
  ['Передпокій і гардеробна', [
    { x: 7.0, z: 2.83, f: 'N', h: 0.3, n: 2, name: '2 розетки', t: 'робот-пилосос, пилосос' },
    { x: 7.86, z: 0, f: 'S', h: 0.3, n: 2, name: '2 розетки біля лавки', t: 'роутер (інтернет заведено поруч), сушарка для взуття' },
    { x: 4.17, z: 1.45, f: 'E', h: 1.1, n: 2, only: 'closet', name: '2 розетки в гардеробній', t: 'відпарювач, зарядка пилососа' } ]],
  ['Ванна й туалет', [
    { x: 8.76, z: 1.12, f: 'S', h: 0.95, n: 1, ip: 1, name: 'Пральна машина, IP44', t: 'окрема лінія з ПЗВ' },
    { x: 8.76, z: 2.83, f: 'N', h: 1.15, n: 2, ip: 1, name: '2 розетки біля дзеркала, IP44', t: 'фен, щітка; далі 60 см від ванни' },
    { x: 8.59, z: 1.55, f: 'E', h: 0.6, n: 1, ip: 1, name: 'Рушникосушка, IP44', t: 'електрична, з ПЗВ' },
    { x: 10.29, z: 0.86, f: 'W', h: 0.4, n: 1, ip: 1, name: 'Біде-кришка, IP44', t: 'на майбутнє' } ]],
  ['Балкон', [
    { x: 9.78, z: 8.0, f: 'S', h: 0.5, n: 1, ip: 1, name: 'Вулична розетка, IP54', t: 'гірлянда, пилосос' } ]]
];
const ROT = { S: 0, N: Math.PI, E: Math.PI / 2, W: -Math.PI / 2 };
const std = (c, r, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
const M = { plate: std(0xf7f7f5, 0.32), inset: std(0xe4e4e1, 0.4), hole: std(0x26282b, 0.7), pin: std(0xb9bec4, 0.3, 0.8), lid: std(0xd3d6d8, 0.45) };
/** kinds: 's' socket, 'r' rocker switch, 'n' network, 'b' blank box, 'i' intercom, 'x' socket with a lid */
export function plate(parent, x, y, z, f, kinds) {
  const g = new THREE.Group(), w = 0.071, n = kinds.length; g.position.set(x, y, z); g.rotation.y = ROT[f]; parent.add(g);
  const put = (geo, m, px, py, pz, rx = 0) => { const q = new THREE.Mesh(geo, m); q.position.set(px, py, pz); q.rotation.x = rx; q.castShadow = false; q.receiveShadow = true; g.add(q); };
  if (kinds === 'i') { put(rbox(0.13, 0.2, 0.022, 0.006), M.plate, 0, 0, 0.011); put(rbox(0.1, 0.075, 0.004, 0.001), M.hole, 0, 0.04, 0.0235); return; }
  put(rbox(w * n + 0.012, 0.083, 0.009, 0.0035), M.plate, 0, 0, 0.0045);
  [...kinds].forEach((k, i) => { const px = (i - (n - 1) / 2) * w;
    if (k === 's') { put(rbox(0.056, 0.056, 0.004, 0.0015), M.plate, px, 0, 0.0105); put(new THREE.CylinderGeometry(0.0195, 0.0195, 0.0015, 32), M.inset, px, 0, 0.0128, Math.PI / 2); put(new THREE.TorusGeometry(0.0197, 0.0011, 8, 36), M.lid, px, 0, 0.0133);
      for (const s of [-1, 1]) { put(new THREE.CylinderGeometry(0.0026, 0.0026, 0.001, 12), M.hole, px + s * 0.0095, 0, 0.0139, Math.PI / 2); put(rbox(0.005, 0.003, 0.003, 0.0008), M.pin, px, s * 0.0178, 0.0142); } }
    if (k === 'r') put(rbox(0.056, 0.062, 0.009, 0.003), M.plate, px, 0, 0.0115, 0.07);
    if (k === 'n') { put(rbox(0.056, 0.056, 0.004, 0.0015), M.plate, px, 0, 0.0105); for (const s of [-1, 1]) put(rbox(0.013, 0.012, 0.002, 0.0005), M.hole, px + s * 0.012, -0.004, 0.0126); }
    if (k === 'x') { put(rbox(0.064, 0.07, 0.022, 0.005), M.lid, px, 0, 0.018); put(rbox(0.03, 0.004, 0.004, 0.001), M.inset, px, -0.022, 0.03); }
    if (k === 'b') put(rbox(0.05, 0.05, 0.002, 0.0008), M.inset, px, 0, 0.0095); });
}
export const kindsOf = e => e.n === 0 ? 'b' : (e.ip ? 'x' : 's').repeat(e.n - (e.net ? 1 : 0) - (e.sw ? 1 : 0)) + (e.net ? 'n' : '') + (e.sw ? 'r' : '');
export const finish = g => mergeStatic(g);
