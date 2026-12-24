// Plan of the apartment in metres, from the developer's dimensioned plan (room widths 4,05 / 3,00 / 3,00, depth 7,70, bedroom depth 4,75).
// X runs left→right on the plan, Z runs top (entrance side) → bottom (windows side). Interior box is W×D; exterior walls sit outside it.
const W = 10.29, D = 7.7, RT = 2.83, RB = 2.95; // RT..RB — wall between hall and the two rooms
export const PLAN = {
  width: W, depth: D, depthWithBalcony: D + 0.3 + 0.97, height: 2.62, officialArea: '77,3',
  // windows are panoramic: glass from the floor almost to the ceiling
  winSill: 0.05, winTop: 2.42,
  walls: [
    { axis: 'x', t1: -0.3, t2: 0, from: -0.3, to: W + 0.3, ext: 1, holes: [{ a: 6.2, b: 7.2, type: 'door' }] },
    { axis: 'x', t1: D, t2: D + 0.3, from: -0.3, to: W + 0.3, ext: 1, holes: [
      { a: 1.09, b: 2.91, type: 'win' }, { a: 4.74, b: 6.51, type: 'win' }, { a: 7.85, b: 8.65, type: 'balcony' }, { a: 8.65, b: 9.66, type: 'fixed' }] }, // bedroom: two sections — the door and a fixed pane
    { axis: 'z', t1: -0.3, t2: 0, from: 0, to: D, ext: 1 },
    { axis: 'z', t1: W, t2: W + 0.3, from: 0, to: D, ext: 1 },
    { axis: 'z', t1: 4.05, t2: 4.17, from: RT, to: D },
    { axis: 'z', t1: 7.17, t2: 7.29, from: RT, to: D },
    { axis: 'x', t1: RT, t2: RB, from: 4.05, to: W, holes: [{ a: 5.77, b: 6.6, type: 'door' }, { a: 7.42, b: 8.25, type: 'door' }] },
    { axis: 'z', t1: 8.47, t2: 8.59, from: 0, to: RT, holes: [{ a: 0.26, b: 0.9, type: 'door' }, { a: 1.75, b: 2.43, type: 'door' }] },
    { axis: 'x', t1: 1.0, t2: 1.12, from: 8.59, to: W }
  ],
  // door leaves: hinge point, width, opening angle (degrees, three.js Y rotation of a leaf pointing +X)
  doors: [
    { x: 7.2, z: -0.15, w: 0.95, angle: 88, closed: 180, entry: 1 },
    { x: 5.77, z: 2.89, w: 0.8, angle: -92, closed: 0 },
    { x: 7.42, z: 2.89, w: 0.8, angle: -92, closed: 0 },
    { x: 8.53, z: 0.26, w: 0.62, angle: -172, closed: -90 },
    { x: 8.53, z: 2.43, w: 0.66, angle: 180, closed: 90 },
    { x: 7.88, z: 7.85, w: 0.75, angle: 90, closed: 0, white: 1 }
  ],
  rooms: [
    { name: 'Кухня-вітальня', area: 31.18, floor: 'oak', rects: [[0, 0, 4.05, D]], label: [2.0, 3.9] },
    { name: 'Передпокій', area: 12.62, floor: 'stone', rects: [[4.05, 0, 8.47, RT]], label: [6.2, 1.5] },
    { name: 'Кімната', area: 14.2, floor: 'light', rects: [[4.17, RB, 7.17, D]], label: [5.67, 5.3] },
    { name: 'Спальня', area: 14.25, floor: 'walnut', rects: [[7.29, RB, W, D]], label: [8.8, 5.3] },
    { name: 'Ванна', area: 2.8, floor: 'tileTerr', rects: [[8.59, 1.12, W, RT]], label: [9.2, 2.0] },
    { name: 'Туалет', area: 1.65, floor: 'tileTerr', rects: [[8.59, 0, W, 1.0]], label: [9.2, 0.5] },
    { name: 'Балкон', area: 2.13, floor: 'stone', rects: [[7.79, D + 0.3, 9.89, D + 1.17]], label: [8.84, D + 0.75] }
  ],
  balcony: [[7.69, D + 0.3, 7.79, D + 1.27], [9.89, D + 0.3, 9.99, D + 1.27], [7.69, D + 1.17, 9.99, D + 1.27]],
  fixtures: [
    { type: 'counter', r: [0, 0, 4.05, 0.6], sink: [1.32, 1.88], hob: [2.52, 3.08] }, // Г-кухня: north leg (full wall)
    { type: 'fridge', r: [0, 0.6, 0.6, 1.2] },    // west leg: integrated fridge, turned to face the room (+X)
    { type: 'tall', r: [0, 1.2, 0.6, 1.8] },      // west leg: oven + microwave пенал
    { type: 'vent', r: [4.05, 0, 4.3, 0.66] }, // вентиляційний блок до стелі (між кухнею-вітальнею й передпокоєм)
    { type: 'vent', r: [7.82, 0, 8.47, 0.235] }, // shaft in the hall corner, beside the toilet door (developer's plan)
    { type: 'vent', r: [9.1, 0.81, W, 1.0] },    // shaft between the toilet and the bathroom, on the toilet side
    { type: 'panel', r: [7.4, 0, 7.75, 0.08] }, // in the hall, right of the entrance door (confirmed by the user)
    { type: 'bath', r: [9.52, 1.15, W, 2.8] },
    { type: 'washer', r: [8.86, 1.15, 9.3, 1.75] },
    { type: 'sink', r: [8.8, 2.35, 9.43, RT] },
    { type: 'toilet', r: [9.6, 0.24, W, 0.68], back: [10.08, 0.24, W, 0.68] }
  ],
  // electrical points following the developer's plan legend (positions approximate); f = which way the wall face looks
  power: [
    { x: 2.0, z: 0, f: 'S', k: 'kitchen' }, { x: 3.2, z: 0, f: 'S', k: 'kitchen' }, { x: 2.8, z: 0, f: 'S', k: 'hood' },
    { x: 0, z: 3.24, f: 'E', k: 'socket' }, { x: 0, z: 5.31, f: 'E', k: 'socket2' }, { x: 0, z: 6.7, f: 'E', k: 'socket' },
    { x: 4.05, z: 3.3, f: 'W', k: 'switch' },
    { x: 6.05, z: 0, f: 'S', k: 'intercom' }, { x: 6.05, z: 0, f: 'S', k: 'switch2' }, { x: 7.78, z: 0, f: 'S', k: 'net' },
    { x: 4.17, z: 4.2, f: 'E', k: 'socket' }, { x: 4.17, z: 6.33, f: 'E', k: 'socket2' }, { x: 7.17, z: 5.27, f: 'W', k: 'socket' }, { x: 6.75, z: RB, f: 'S', k: 'switch' }, { x: 5.4, z: RB, f: 'S', k: 'net' },
    { x: W, z: 3.97, f: 'W', k: 'socket' }, { x: W, z: 6.11, f: 'W', k: 'socket2' }, { x: 7.29, z: 5.1, f: 'E', k: 'socket' }, { x: 8.4, z: RB, f: 'S', k: 'switch' }, { x: 9.2, z: RB, f: 'S', k: 'ac' },
    { x: 9.9, z: 1.12, f: 'S', k: 'boiler' }, { x: 8.59, z: 2.6, f: 'E', k: 'km' }, { x: 8.47, z: 1.3, f: 'W', k: 'switch2' }
  ],
  lamps: [[2.0, 1.7], [2.0, 5.3], [6.3, 1.4], [5.67, 5.3], [8.8, 5.3], [9.4, 2.0], [9.4, 0.5]],
  start: [6.7, 0.9, 3.7]
};

/** Second layout, drawn by the user: a walk-in wardrobe in the hall next to the kitchen-living room.
 *  Walls from the ventilation block to the entrance side, a door facing the entrance, and a 1.14 m passage
 *  left between the wardrobe and the room so the hall still opens into the kitchen-living room. */
export const CLOSET = { x1: 4.17, x2: 6.08, z2: 1.59, wall: 0.1, door: [0.35, 1.15] };
export function withCloset(P) {
  const C = CLOSET, xr = C.x2 + C.wall, zb = C.z2 + C.wall; // outer faces: right wall 6.18, bottom wall 1.69 → passage 1.69…2.83 = 1.14 m
  P.closet = C;
  P.walls.push(
    { axis: 'z', t1: 4.05, t2: C.x1, from: 0.66, to: C.z2 },                                  // left, from the ventilation block
    { axis: 'x', t1: C.z2, t2: zb, from: 4.05, to: xr },                                       // bottom, along the passage
    { axis: 'z', t1: C.x2, t2: xr, from: 0, to: C.z2, holes: [{ a: C.door[0], b: C.door[1], type: 'door' }] } // right, with the door
  );
  P.doors.push({ x: (C.x2 + xr) / 2, z: C.door[1], w: C.door[1] - C.door[0], angle: 201, closed: 90 }); // opens into the wardrobe, away from the hangers, and rests by the passage wall
  const hall = P.rooms.find(r => r.name === 'Передпокій');
  hall.rects = [[xr, 0, 8.47, 2.83], [4.05, zb, xr, 2.83]]; hall.area = 0; hall.label = [7.25, 1.5];
  P.rooms.splice(P.rooms.indexOf(hall) + 1, 0, { name: 'Гардеробна', floor: hall.floor, floorAs: 'Передпокій', rects: [[C.x1, 0, C.x2, C.z2]], label: [5.25, 1.05] });
  for (const r of [hall, P.rooms[P.rooms.indexOf(hall) + 1]]) r.area = r.rects.reduce((s, [a, b, c, d]) => s + (c - a) * (d - b), 0);
  // the intercom and the switch by the entrance would end up inside the wardrobe — moved onto its outer wall, below the door
  for (const p of P.power) if (p.x === 6.05 && p.z === 0) { p.x = xr; p.z = C.door[1] + 0.25; p.f = 'E'; }
  P.lamps[2] = [7.3, 1.45]; // the old spot is now inside the wardrobe's wall
  P.lamps.push([5.0, 1.08], [5.1, 2.26]);
  return P;
}
