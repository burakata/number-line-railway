/* Things that block the line. Each is made of loose pieces, so a blast of steam
   can scatter them. Animals are never knocked about: they hop out of the way. */
import * as THREE from 'three';
import { Kit, hash } from './kit.js';
import { surfaced, PLAIN, BOARDS, BARK, ROCK } from './look.js';
import { stone } from './nature.js';

const matte = surfaced();
const ends = (k, r, len) => { for (let i = 0; i < 5; i++) k.as(PLAIN).tube(i % 2 ? '#c89a64' : '#ecd0a0', r - i * r * 0.2, r - i * r * 0.2, len + 0.02 + i * 0.008, 0, 0, 0, 'z', 24); return k; }; // sawn ends with rings
const leafy = (k) => { k.as(PLAIN); for (let i = 0; i < 26; i++) k.ball(i % 2 ? '#5f9a3d' : '#4f8a35', 0.15, (hash(i) - 0.5) * 0.7, 1.25 + (hash(i + 9) - 0.5) * 0.6, (hash(i + 20) - 0.5) * 0.7, { sy: 0.45, rx: i, ry: i * 2 }, 0); return k; };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const KINDS = {
  rocks(add, r) {
    [[-0.2, 0.75, -1.1, 1.05], [0.3, 0.7, 0.2, 1.2], [-0.1, 0.65, 1.4, 0.95], [0.9, 0.5, -0.6, 0.7], [0.1, 1.75, -0.5, 0.85], [0.2, 1.6, 0.8, 0.7], [-0.8, 0.45, 0.5, 0.6], [0.1, 2.5, 0.1, 0.55]]
      .forEach(([x, y, z, s], i) => add((k) => k.as(ROCK).add(stone(i + 1), ['#98949a', '#aaa39c', '#85848f'][i % 3], 0, 0, 0, { s: s * 1.12, sy: s * 0.95, ry: r(i) * 6, rz: r(i + 9) }), x, y, z));
  },
  log(add) { // fell from the far side, so the trunk points at the viewer
    for (let i = 0; i < 4; i++) add((k) => ends(k.as(BARK).tube('#8a6749', 0.56, 0.6, 1.5, 0, 0, 0, 'z', 24), 0.5, 1.5), 1.5 - i * 0.85, 1.0, -2.1 + i * 1.25, -0.6);
    add((k) => { for (let i = 0; i < 90; i++) { const a = hash(i) * 6.28, u = hash(i + 40) * 2 - 1, s = Math.sqrt(1 - u * u) * 1.15; k.ball(['#4f8a35', '#5f9a3d', '#3f7430'][i % 3], 0.2 + hash(i + 7) * 0.12, Math.cos(a) * s, u, Math.sin(a) * s, { sy: 0.5, ry: a, rx: u }, 0); } k.ball('#2c4d22', 0.95, 0, 0, 0, {}, 2); }, 2.6, 1.5, -3.3);
    add((k) => leafy(k.as(BARK).tube('#7a5a40', 0.08, 0.17, 1.3, 0, 0.6, 0, null, 10)), 0.3, 1.4, -0.4);
    add((k) => k.as(BARK).tube('#7a5a40', 0.05, 0.13, 0.9, 0, 0.4, 0, null, 10), -0.6, 1.4, 0.8);
  },
  snow(add) {
    [[0, 0.7, -1.2, 1.25], [0.2, 0.8, 0.3, 1.45], [0, 0.6, 1.6, 1.1], [1, 0.45, -0.2, 0.85], [-0.9, 0.45, 0.6, 0.8], [0.1, 1.75, -0.3, 0.9], [0.1, 1.6, 0.8, 0.7]]
      .forEach(([x, y, z, s], i) => add((k) => k.ball(i % 2 ? '#fbfdff' : '#eaf1fb', s, 0, 0, 0, { sy: 0.8 }, 4), x, y, z));
  },
  hay(add) {
    for (const [x, y, z] of [[0, 0.95, -1.5], [0, 0.95, 0.1], [0, 0.95, 1.7], [0.1, 2.15, -0.7], [0.1, 2.15, 0.9]]) add((k) => {
      k.as(BARK).tube('#e3b850', 0.72, 0.72, 1.42, 0, 0, 0, 'z', 32).as(PLAIN); for (let i = 0; i < 6; i++) k.add(new THREE.TorusGeometry(0.62 - i * 0.11, 0.06, 6, 28), i % 2 ? '#c99b38' : '#ecc968', 0, 0, 0.7).add(new THREE.TorusGeometry(0.62 - i * 0.11, 0.06, 6, 28), '#c99b38', 0, 0, -0.7);
      for (const a of [-0.35, 0.35]) k.add(new THREE.TorusGeometry(0.73, 0.018, 5, 32), '#8a6a2a', 0, 0, a);
      for (let i = 0; i < 46; i++) { const a = hash(i * 3) * 6.28; k.box(i % 2 ? '#f0d27a' : '#c99b38', 0.02, 0.3, 0.02, Math.cos(a) * 0.74, Math.sin(a) * 0.74, hash(i) * 1.4 - 0.7, { rz: a + hash(i + 5) - 0.5, rx: hash(i + 9) - 0.5 }); }
    }, x, y, z);
  },
  crates(add, r) {
    for (const [i, x, y, z, s] of [[0, 0, 0.95, -1.4, 1.35], [1, 0.1, 0.95, 0.2, 1.35], [2, -0.1, 0.85, 1.7, 1.15], [3, 0, 2.2, -0.7, 1.1], [4, 0.1, 2.1, 0.7, 0.95], [5, 1.2, 0.7, 0.4, 0.85]])
      add((k) => { k.as(BOARDS).box(['#c08850', '#ad7743', '#cb9960'][i % 3], s, s, s, 0, 0, 0); for (const a of [-1, 1]) k.box('#7d5330', s * 1.04, s * 0.13, s * 1.04, 0, a * s * 0.44, 0).box('#7d5330', s * 0.13, s, s * 1.03, a * s * 0.46, 0, 0); }, x, y, z, r(i) * 0.4 - 0.2);
  },
  goats(add, r) {
    for (const [i, x, z] of [[0, 0, -1.3], [1, 0.5, 0.3], [2, -0.2, 1.7]]) add((k) => {
      const coat = ['#f3efe4', '#8a6a52', '#d8cdbb'][i];
      k.ball(coat, 0.5, 0, 0.75, 0, { sx: 1.4, sy: 0.92 }, 4).ball(coat, 0.25, -0.76, 1.24, 0, { sx: 1.25 }, 3).ball(coat, 0.16, -1.0, 1.15, 0, { sx: 1.2 }, 3).tube(coat, 0.17, 0.27, 0.62, -0.56, 1.0, 0, null, 16).ball(coat, 0.1, 0.72, 1.0, 0, { sy: 1.6 }, 2).ball('#4b3a36', 0.05, -1.17, 1.17, 0, { sz: 1.4 }, 2);
      for (let j = 0; j < 40; j++) { const f = hash(j) * 6.28, u = hash(j + 60) * 1.3 - 0.65; k.ball(coat, 0.13, u, 0.72 + Math.sin(f) * 0.38, Math.cos(f) * 0.42, { sy: 1.4, rx: f }, 1); }
      for (const a of [-1, 1]) k.ball(coat, 0.09, -0.62, 1.32, a * 0.26, { sz: 1.7, sy: 0.5 }, 2);
      for (const a of [-1, 1]) k.add(new THREE.ConeGeometry(0.07, 0.42, 6), '#4b4038', -0.72, 1.6, a * 0.13, { rz: -0.5 }).ball('#22222a', 0.05, -1.02, 1.28, a * 0.16).box('#4b4038', 0.12, 0.62, 0.12, -0.4, 0.2, a * 0.2).box('#4b4038', 0.12, 0.62, 0.12, 0.42, 0.2, a * 0.2);
      k.add(new THREE.ConeGeometry(0.09, 0.3, 5), '#efe9dc', -0.98, 0.95, 0, { rx: Math.PI });
    }, x, 0.42, z, r(i) - 0.5, true);
  },
};

// Which ones turn up in each landscape, in the order of PLACES in world.js
export const FOUND = [['hay', 'log', 'goats', 'crates'], ['crates', 'rocks', 'log', 'goats'], ['log', 'rocks', 'goats', 'log'], ['crates', 'hay', 'log', 'rocks'], ['snow', 'rocks', 'goats', 'snow'], ['crates', 'rocks', 'log', 'snow']];

export function buildBlock(kind, seed) {
  const g = new THREE.Group(), r = (i) => hash(seed * 3.7 + i * 1.9), pieces = [];
  KINDS[kind]((draw, x, y, z, ry = 0, alive = false) => {
    const k = new Kit(); draw(k);
    const m = k.mesh(matte); m.position.set(x, y, z); m.rotation.y = ry; g.add(m);
    pieces.push({ m, alive, v: V(0, 0, 0), w: V(0, 0, 0), home: y });
  }, r);
  let flying = false, age = 0;
  return {
    group: g, from: null, u: null,
    burst(force) {
      flying = true;
      pieces.forEach((p, i) => {
        const side = p.m.position.z >= 0.1 ? 1 : -1;
        if (p.alive) p.v.set(1 + r(i) * 2, 7.5, side * 6.5);
        else { p.v.set((5 + r(i) * 9) * force, (6 + r(i + 5) * 8) * force, (side * (3 + r(i + 11) * 6) - 1) * force); p.w.set(r(i) * 9 - 4, r(i + 3) * 9 - 4, -4 - r(i + 7) * 7); }
      });
    },
    tick(dt, time) {
      if (!flying) { pieces.forEach((p, i) => { if (p.alive) p.m.position.y = p.home + Math.max(0, Math.sin(time * 5 + i * 2)) * 0.1; }); return true; }
      age += dt;
      for (const p of pieces) {
        p.m.scale.setScalar(Math.max(0.001, Math.min(1, (1.35 - age) / 0.45))); // gone before the next block matters
        p.v.y -= 22 * dt; p.m.position.addScaledVector(p.v, dt);
        p.m.rotation.x += p.w.x * dt; p.m.rotation.y += p.w.y * dt; p.m.rotation.z += p.w.z * dt;
        if (p.m.position.y < p.home * 0.5 && p.v.y < 0) { p.m.position.y = p.home * 0.5; p.v.y *= p.alive ? -0.8 : -0.35; p.v.x *= 0.6; p.v.z *= p.alive ? 0.95 : 0.6; p.w.multiplyScalar(0.5); }
      }
      return age < 1.35;
    },
    dispose() { pieces.forEach((p) => p.m.geometry.dispose()); },
  };
}
