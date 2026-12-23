/* Six landscapes, one for each school year, plus the station that stands in them.
   Every landscape is LEN long and joins up with itself, so it can scroll for ever. */
import * as THREE from 'three';
import { Kit, hash } from './kit.js';
import { surfaced, PLAIN, BRICK, TILES, BOARDS, STONE, PLANKS, BARK, ROCK, PAVING } from './look.js';
import { buildPerson } from './people.js';
import { LEN, Garden, buildGround, buildGrass, buildSea, buildRidges } from './nature.js';

export { LEN };
const wave = (n, x, shift = 0) => Math.sin((n * x * Math.PI * 2) / LEN + shift);
const ease = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const back = (z, from, to) => ease(-from, -to, z);
const lumps = (x, z) => back(z, 11, 22) * (0.55 * wave(9, x, z * 0.21) + 0.32 * wave(17, x, -z * 0.33));

export const PLACES = [
  { // Meadow, morning
    sky: ['#3f8fd0', '#dcecf2'], fog: '#cfe2ea', near: 55, far: 210, sun: '#ffedc9', power: 3.3, from: [-24, 24, 15], fill: 0.75,
    ground: ['#5a8040', '#6b8e46'], high: ['#557d42'], dry: '#8f9c4a', tip: '#a9bd68', ballast: '#9a9186', grass: { much: 1, tall: 1 },
    flowers: ['#ffffff', '#ffd23e', '#e8483c', '#8d6fe0', '#ffffff'], cover: 0.46, cloud: ['#ffffff', '#a9c0d6'], ridgeColour: '#5f8f7c', ridge: [[-150, 14, 7, false, 0.42], [-230, 24, 10, false, 0.66]], motes: ['#fff6cf', -0.004, 1, 0.55],
    height: (x, z) => back(z, 9, 34) * (3.6 + 2.6 * wave(3, x) + 2 * wave(5, x, 1.4)) + back(z, 34, 80) * (5 + 4 * wave(2, x, 2)) + lumps(x, z),
    things: ['oak', 'oak', 'birch', 'bush', 'sheep', 'sheep', 'barn', 'oak', 'bush', 'poplar'], count: 190, leaf: ['#7fa83e', '#6b9a3a', '#90b549', '#5f8f3a'],
  },
  { // Coast, bright noon
    sky: ['#2b86cf', '#e6eef0'], fog: '#cfe4ec', near: 90, far: 330, sun: '#fff0d2', power: 2.7, from: [-20, 28, 14], fill: 0.75,
    ground: ['#d3b27a', '#dfc590'], high: ['#8fa85a'], dry: '#cdb27c', tip: '#d8cf8e', ballast: '#ab9d8a', sea: '#1c6c9c', grass: { much: 0.4, tall: 1.35 }, rock: '#b8a78c',
    cover: 0.52, cloud: ['#ffffff', '#b5cde0'], ridgeColour: '#5b8c95', ridge: [[-260, 3, 9, false, 0.55]],
    height: (x, z) => -back(z, 17, 25) * 3.4 + back(z, 30, 62) * Math.max(0, wave(2, x, 0.6) - 0.35) * 17 + ease(-9, -11, z) * ease(-17, -14, z) * 0.35 * (1 + wave(13, x, z)),
    things: ['hut', 'hut', 'boat', 'rock', 'boat', 'bush', 'hut'], count: 100, leaf: ['#93a85a', '#a3b065'],
  },
  { // Forest, soft light
    sky: ['#6fa7b8', '#e6eed8'], fog: '#cfe0cf', near: 40, far: 175, sun: '#ffe7b0', power: 3.1, from: [-27, 20, 13], fill: 0.5,
    ground: ['#4c6e33', '#5c7c39'], high: ['#3d5f35'], dry: '#75653f', tip: '#8fae52', ballast: '#8d857a', grass: { much: 0.8, tall: 1.05 },
    flowers: ['#b7a2ea', '#ffffff', '#8fa8f2'], cover: 0.5, cloud: ['#fffdf2', '#c3d3cf'], ridgeColour: '#3e6b59', ridge: [[-130, 20, 8, false, 0.5], [-210, 34, 11, false, 0.74]], motes: ['#ffe9a3', 0.004, 1.3, 0.7],
    height: (x, z) => back(z, 9, 40) * (5 + 2.8 * wave(4, x) + 2 * wave(7, x, 2)) + back(z, 40, 84) * (8 + 5 * wave(3, x, 1)) + lumps(x, z),
    things: ['pine', 'pine', 'pine', 'birch', 'pine', 'pine', 'rock', 'cabin', 'pine', 'bush'], count: 380, leaf: ['#4f8248', '#457a4a', '#5b8a45', '#3f7050'],
  },
  { // Town, golden hour
    sky: ['#5f86c4', '#ffd3a4'], fog: '#f0cfae', near: 55, far: 210, sun: '#ffbe78', power: 3.7, from: [-30, 15, 14], fill: 0.5, glow: 0.35,
    ground: ['#72843c', '#849145'], high: ['#6c7d3c'], dry: '#a4934f', tip: '#cdbb62', ballast: '#988c7e', grass: { much: 0.75, tall: 0.75 },
    flowers: ['#ffffff', '#f2a03c', '#d8567a'], cover: 0.44, cloud: ['#ffe3c4', '#b99db4'], ridgeColour: '#8d7f8c', ridge: [[-150, 15, 6, false, 0.45], [-230, 26, 9, false, 0.7]], motes: ['#ffd9a0', 0.006, 1.2, 0.5],
    height: (x, z) => back(z, 12, 46) * (3.4 + 2 * wave(2, x)) + back(z, 46, 86) * (6 + 3 * wave(3, x, 1)),
    things: ['house', 'house', 'house', 'oak', 'house', 'poplar', 'oak', 'church', 'bush', 'birch'], count: 170, leaf: ['#b08a34', '#8f9a3c', '#c4772f', '#7c9140', '#a9983a'],
  },
  { // Mountains, dusk
    sky: ['#4d5aa8', '#ffc0a0'], fog: '#d9b3b4', near: 60, far: 260, sun: '#ffb588', power: 4.4, from: [-28, 18, 17], fill: 1.0, glow: 0.4,
    ground: ['#6f8a4a', '#7d9452'], high: ['#6b6d5c'], dry: '#9a9260', tip: '#b9c07a', ballast: '#8a848a', snow: 9.5, rock: '#77727f', grass: { much: 0.7, tall: 0.75 },
    flowers: ['#e9a3d0', '#ffffff', '#a48be0'], cover: 0.47, cloud: ['#ffd0b4', '#8f7fae'], ridgeColour: '#6a6590', ridge: [[-150, 13, 15, true, 0.12], [-240, 26, 22, true, 0.42]], motes: ['#ffffff', 0.02, 0.9, 0.8],
    height: (x, z) => back(z, 9, 26) * 2.5 + back(z, 22, 62) * (4 + 9 * (1 - Math.abs(wave(3, x, 0.4))) + 3 * wave(8, x)) * (0.8 + 0.2 * wave(5, x, 2)) + back(z, 24, 44) * (1.6 * wave(19, x, z * 0.3) + 0.9 * wave(31, x, -z * 0.5)) + lumps(x, z),
    things: ['pine', 'pine', 'pine', 'rock', 'rock', 'cabin', 'pine', 'bush'], count: 240, leaf: ['#4a7058', '#54785a', '#416452'],
  },
  { // City, night
    sky: ['#070d26', '#34467c'], fog: '#25325e', near: 45, far: 190, sun: '#a9c2ff', power: 2.3, from: [-20, 26, 16], fill: 0.7, night: true,
    ground: ['#2f5250', '#38605a'], high: ['#2b3a4c'], dry: '#3d5560', tip: '#6f9a8c', ballast: '#454c62', grass: { much: 0.55, tall: 0.5 },
    cover: 0.55, cloud: ['#5a6a9c', '#1c274c'],
    height: () => 0,
    things: ['tower', 'tower', 'tower', 'poplar', 'tower', 'tower', 'lamp', 'lamp', 'bush', 'oak'], count: 200, leaf: ['#33564f', '#3a5f55'],
  },
];

/* A window: frame, sill, bars, and a pane that lights up when the line is open. */
function pane(k, lit, w, h, x, y, z, frame = '#efe8da') {
  k.as(PLAIN).box(frame, w + 0.16, h + 0.16, 0.08, x, y, z).box(frame, w + 0.3, 0.08, 0.18, x, y - h / 2 - 0.1, z + 0.05);
  lit.box('#ffffff', w, h, 0.05, x, y, z + 0.03);
  k.box(frame, 0.045, h, 0.04, x, y, z + 0.065).box(frame, w, 0.045, 0.04, x, y + h * 0.1, z + 0.065);
}

const MAKE = {
  sheep(k, x, y, z, r) {
    const f = r > 0.5 ? 1 : -1; k.as(PLAIN);
    for (let i = 0; i < 9; i++) k.ball(i % 2 ? '#efe9dc' : '#fbf7ec', 0.2 + hash(r + i) * 0.07, x + (hash(r * 9 + i) - 0.5) * 0.75, y + 0.58 + hash(r * 5 + i) * 0.22, z + (hash(r * 3 + i) - 0.5) * 0.4);
    k.ball('#f3eee2', 0.4, x, y + 0.6, z, { sx: 1.2, sy: 0.85 }, 2).ball('#37322f', 0.16, x + 0.58 * f, y + 0.72, z, { sx: 1.35 }, 2).box('#37322f', 0.05, 0.05, 0.34, x + 0.5 * f, y + 0.8, z);
    for (const a of [-0.25, 0.25]) for (const b of [-0.13, 0.13]) k.tube('#37322f', 0.04, 0.035, 0.4, x + a, y + 0.18, z + b, null, 6);
  },
  barn(k, x, y, z, r, lit) {
    k.as(STONE).box('#9c948a', 4.6, 0.8, 3.2, x, y, z).as(BOARDS).box('#a8412f', 4.4, 2.2, 3, x, y + 1.3, z).as(TILES).roof('#6b5248', 5, 1.7, 3.8, x, y + 2.35, z);
    k.as(BOARDS).box('#8c3324', 1.3, 1.7, 0.08, x, y + 1.0, z + 1.53).as(PLAIN);
    for (const a of [-1, 1]) k.box('#efe6d8', 0.1, 1.75, 0.1, x + a * 0.68, y + 1.0, z + 1.55).box('#efe6d8', 0.1, 2.1, 0.06, x, y + 1.0, z + 1.6, { rz: a * 0.68 });
    k.box('#efe6d8', 1.46, 0.1, 0.1, x, y + 1.88, z + 1.55); pane(k, lit, 0.5, 0.5, x + 1.45, y + 1.5, z + 1.52); pane(k, lit, 0.5, 0.5, x - 1.45, y + 1.5, z + 1.52);
  },
  cabin(k, x, y, z, r, lit) {
    k.as(STONE).box('#8b857e', 3, 0.8, 2.4, x, y - 0.1, z).as(PLANKS).box('#8f6440', 2.8, 1.5, 2.2, x, y + 0.95, z).as(TILES).roof('#55433a', 3.5, 1.5, 3.1, x, y + 1.65, z).as(STONE).box('#857e79', 0.5, 1.7, 0.5, x + 0.8, y + 2.5, z - 0.3);
    k.as(BOARDS).box('#4e6a4a', 0.6, 1.15, 0.06, x, y + 0.85, z + 1.12); pane(k, lit, 0.5, 0.5, x - 0.85, y + 1.05, z + 1.1); pane(k, lit, 0.5, 0.5, x + 0.85, y + 1.05, z + 1.1);
  },
  hut(k, x, y, z, r, lit) {
    const c = ['#c8463a', '#2f78a5', '#f0eadc', '#3f9a80', '#e6ab3c'][Math.floor(r * 5)];
    k.as(PLAIN).box('#8f7a5e', 1.8, 0.14, 2.1, x, y + 0.14, z + 0.1).as(BOARDS).box(c, 1.5, 1.5, 1.6, x, y + 0.95, z);
    k.as(BOARDS).box('#f4efe2', 0.12, 1.5, 0.1, x - 0.72, y + 0.95, z + 0.8).box('#f4efe2', 0.12, 1.5, 0.1, x + 0.72, y + 0.95, z + 0.8);
    k.as(TILES).add(new THREE.ConeGeometry(1.32, 0.85, 4), '#e9e2d2', x, y + 2.1, z, { ry: Math.PI / 4 }).as(PLAIN).ball('#f4efe2', 0.09, x, y + 2.58, z); pane(k, lit, 0.42, 0.42, x + 0.36, y + 1.15, z + 0.8); k.as(BOARDS).box('#f4efe2', 0.5, 1.05, 0.05, x - 0.3, y + 0.75, z + 0.82);
  },
  boat(k, x, y, z, r) {
    const hull = new THREE.SphereGeometry(1, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), c = r > 0.5 ? '#c8463a' : '#f2eee2'; k.as(PLAIN).add(hull, c, x, -1.25, z, { sx: 1.5, sy: 0.75, sz: 0.5 }).add(new THREE.CylinderGeometry(1, 1, 0.08, 18), '#a87a4c', x, -1.24, z, { sx: 1.5, sz: 0.5 }).tube('#6b4f38', 0.04, 0.05, 4, x + 0.1, 0.6, z, null, 6);
    const sail = (a, b, h) => { const s = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(a, 0), new THREE.Vector2(b, h)]); return new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }); };
    k.add(sail(-1.25, 0, 3.2), '#fbf7ec', x + 0.02, -0.75, z).add(sail(1.15, 0, 2.7), r > 0.3 ? '#fbf7ec' : '#e6ab3c', x + 0.2, -0.75, z);
  },
  house(k, x, y, z, r, lit) {
    const w = 2.8 + r * 1.6, h = 2.3 + Math.floor(hash(r * 77) * 2) * 1.35, brick = hash(r * 31) > 0.45, wall = brick ? ['#a9573f', '#b96a4a', '#9c5342'][Math.floor(hash(r * 13) * 3)] : ['#eadfca', '#dcc3a0', '#e7d9c4'][Math.floor(hash(r * 13) * 3)];
    k.as(STONE).box('#94897d', w + 0.12, 1, 2.72, x, y, z).as(brick ? BRICK : PLAIN).box(wall, w, h + 1, 2.6, x, y + h / 2 - 0.4, z).as(TILES).roof(r > 0.5 ? '#54505c' : '#8a4c3a', w + 0.45, 1.6, 3.3, x, y + h + 0.1, z);
    for (const a of [-1, 1]) k.as(BRICK).box('#96523f', 0.5, 1.3, 0.5, x + a * w * 0.32, y + h + 1.2, z).as(PLAIN).tube('#b9765a', 0.09, 0.11, 0.3, x + a * w * 0.32, y + h + 1.98, z, null, 8);
    const door = ['#2f5d56', '#8b2f2a', '#294a78', '#3b3b46'][Math.floor(hash(r * 91) * 4)];
    k.as(PLAIN).box('#efe8da', 0.8, 1.35, 0.08, x, y + 0.8, z + 1.31).as(BOARDS).box(door, 0.62, 1.2, 0.08, x, y + 0.75, z + 1.34).as(PLAIN).box('#8f867b', 0.9, 0.14, 0.4, x, y + 0.12, z + 1.5).box('#54505c', 1, 0.08, 0.4, x, y + 1.6, z + 1.48);
    for (const a of [-1, 1]) for (let f = 1.05; f < h; f += 1.35) pane(k, lit, 0.5, 0.65, x + a * w * 0.3, y + f + 0.05, z + 1.3);
    if (h > 3) pane(k, lit, 0.45, 0.65, x, y + 2.45, z + 1.3);
  },
  church(k, x, y, z, r, lit) {
    k.as(STONE).box('#b9ad99', 4.6, 3.6, 2.6, x, y + 0.9, z).box('#c0b5a1', 1.8, 6.4, 1.8, x - 2.9, y + 2.2, z).as(TILES).roof('#54505c', 4.9, 1.9, 3.2, x, y + 2.65, z).add(new THREE.ConeGeometry(1.4, 3.6, 4), '#54505c', x - 2.9, y + 7.1, z, { ry: Math.PI / 4 });
    k.as(PLAIN).box('#d9b24a', 0.06, 0.7, 0.06, x - 2.9, y + 9.1, z).box('#d9b24a', 0.4, 0.06, 0.06, x - 2.9, y + 9.2, z).tube('#17244f', 0.42, 0.42, 0.1, x - 2.9, y + 4.3, z + 0.9, 'z', 20); lit.tube('#ffffff', 0.34, 0.34, 0.12, x - 2.9, y + 4.3, z + 0.92, 'z', 20);
    for (let i = 0; i < 3; i++) pane(k, lit, 0.4, 1.2, x - 0.9 + i * 1.2, y + 1.3, z + 1.3, '#d5cab6');
  },
  tower(k, x, y, z, r, lit) {
    const far = Math.min(1, (-z - 12) / 50), w = 3 + r * 2.4, h = 4 + far * 12 + hash(r * 53) * 9, c = ['#3a4972', '#4a567f', '#31406a', '#565c82'][Math.floor(hash(r * 17) * 4)], d = w * 0.9, step = hash(r * 7) > 0.5;
    k.as(hash(r * 23) > 0.5 ? BRICK : PLAIN).box(c, w, h, d, x, h / 2, z).as(PLAIN).box('#566390', w + 0.2, 0.24, d + 0.2, x, h, z).box('#2a3459', w * 0.45, 0.8, w * 0.4, x - w * 0.15, h + 0.4, z).tube('#2a3459', 0.03, 0.05, 2.4, x + w * 0.25, h + 1.3, z, null, 5).box('#8a93bb', w + 0.12, 1.3, d + 0.12, x, 0.6, z);
    if (step) k.box(c, w * 0.6, h * 0.22, d * 0.6, x, h * 1.1, z);
    const n = Math.max(3, Math.round(w / 0.85)); lit.box('#ffffff', w * 0.8, 0.7, 0.05, x, 0.75, z + d / 2 + 0.07);
    for (let f = 1.9; f < h - 0.8; f += 1.15) { k.box('#59669a', w + 0.06, 0.07, d + 0.06, x, f - 0.45, z); for (let i = 0; i < n; i++) (hash(r * 999 + f * 7 + i) > 0.45 ? lit : k).box(hash(r * 999 + f * 7 + i) > 0.45 ? '#ffffff' : '#18213f', (w / n) * 0.55, 0.62, 0.05, x + (i - (n - 1) / 2) * (w / n) * 0.92, f + 0.05, z + d / 2 + 0.02); }
    if (r > 0.6) lit.ball('#ff5a4a', 0.12, x + w * 0.25, h + 2.5, z);
  },
  lamp(k, x, y, z, r, lit) { k.as(PLAIN).tube('#232b44', 0.05, 0.1, 3.1, x, 1.5, z, null, 8).tube('#232b44', 0.14, 0.18, 0.3, x, 0.15, z, null, 8).tube('#232b44', 0.3, 0.12, 0.16, x, 3.45, z, null, 10); lit.ball('#ffffff', 0.2, x, 3.2, z, {}, 2); },
};
const PLANTS = { oak: 1.35, birch: 1.15, poplar: 1.25, pine: 1, bush: 0.85, rock: 0.8 };

const matte = surfaced();

export function buildPlace(index) {
  const p = PLACES[index], k = new Kit(), lit = new Kit(), g = new THREE.Group(), garden = new Garden();
  const plant = (name, x, z, size, y = p.height(x, z)) => {
    const rock = name === 'rock', c = rock ? p.rock || '#8f8c8a' : p.leaf[Math.floor(hash(x * 1.7 + z) * p.leaf.length)];
    garden.add(name, x, y - (rock ? 0.12 : 0.06) * size, z, size, c, hash(x + z) * 6.28, rock ? 0.72 : 1);
  };
  // Sleepers and loose stones travel with the land. The rails are part of the fixed set.
  k.as(PLANKS); for (let x = 0; x < LEN; x += 1.25) k.box(p.night ? '#333849' : '#6d5745', 0.5, 0.2, 2.7, x + 0.6, 0.22, (hash(x) - 0.5) * 0.08, { rz: 0 });
  { const s = new THREE.Shape([[-2.5, -0.05], [2.5, -0.05], [1.6, 0.2], [-1.6, 0.2]].map(([a, b]) => new THREE.Vector2(a, b))); k.as(ROCK).add(new THREE.ExtrudeGeometry(s, { depth: LEN, bevelEnabled: false }), p.ballast, 0, 0, 0, { ry: Math.PI / 2 }).as(PLAIN); }
  for (let x = 0; x < LEN; x += 1.25) for (const z of [-0.78, 0.78]) k.box('#4a4540', 0.24, 0.1, 0.42, x + 0.6, 0.33, z); // chairs that hold the rail
  for (let i = 0; i < 5200; i++) { const u = hash(i * 1.7) * 2 - 1, z = Math.sign(u) * Math.abs(u) ** 0.7 * 2.5, s = 0.06 + hash(i * 3.1) * 0.075; garden.add('gravel', hash(i * 2.3 + 5) * LEN, 0.16 - Math.max(0, Math.abs(z) - 1.35) * 0.17, z, s, p.ballast, i); }
  for (let i = 0; i < p.count; i++) {
    const name = p.things[i % p.things.length], r = hash(i * 7.3 + index * 91), x = hash(i * 3.7 + index * 13) * (LEN - 6) + 3, u = hash(i * 9.1 + index * 5);
    let z = -10.5 - u ** 1.4 * 62;
    if (name === 'hut') z = -10.8 - u * 2.5;
    if (name === 'sheep') z = -9.5 - u * 16;
    if (name === 'boat') z = -34 - u * 50;
    if (name === 'house' || name === 'tower') z = -12 - u ** 1.3 * 52;
    if (name === 'church' || name === 'barn' || name === 'cabin') z = -15 - u * 18;
    if (name === 'lamp') z = -8.6;
    if (name !== 'boat' && p.sea && z < -17) z = -10.5 - u * 5;
    const y = p.height(x, z);
    if (p.snow && y > p.snow - (PLANTS[name] ? 1 : 0)) continue;
    if (PLANTS[name]) plant(name, x, z, PLANTS[name] * (0.75 + r * 0.65)); else MAKE[name](k, x, y - 0.1, z, r, lit);
  }
  // Low planting along the front, kept clear of the wheels, then hedges and stones behind the panels
  for (let i = 0; i < 130; i++) {
    const near = i < 40, x = hash(i * 5.7 + index) * (LEN - 4) + 2, z = near ? 5.6 + hash(i * 2.3) * 3 : 10 + hash(i * 4.9) * 17;
    plant(i % 3 || p.sea ? (p.sea && i % 2 ? 'rock' : 'bush') : 'rock', x, z, (near ? 0.35 : 0.6) + hash(i + index) * 0.35, 0);
  }
  for (let x = 6; x < LEN; x += 20) { // telegraph poles and their wires
    const c = p.night ? '#262d45' : '#6b5442'; k.as(BARK).tube(c, 0.08, 0.12, 5.8, x, 2.7, -7.4, null, 8).as(PLAIN).box(c, 0.12, 0.12, 1.5, x, 5.1, -7.4);
    for (const z of [-0.6, 0.6]) { k.tube('#dfe5e6', 0.05, 0.06, 0.16, x, 5.24, -7.4 + z, null, 6); let py = 5.3, px = x; for (let s = 1; s <= 8; s++) { const u = s / 8, nx = x + u * 20, ny = 5.3 - Math.sin(u * Math.PI) * 0.55; k.box('#2a2c33', Math.hypot(nx - px, ny - py), 0.022, 0.022, (nx + px) / 2, (ny + py) / 2, -7.4 + z, { rz: Math.atan2(ny - py, nx - px) }); px = nx; py = ny; } }
  }
  const windows = new THREE.MeshStandardMaterial({ color: '#1b2534', roughness: 0.12, metalness: 0.3, envMapIntensity: 1.3, emissive: '#ffb95a', emissiveIntensity: 0, vertexColors: false });
  g.add(buildGround(p), k.mesh(matte), lit.mesh(windows, false), garden.build(), buildGrass(p, index));
  const twin = g.clone(); // same geometry, laid end to end
  twin.position.x = LEN;
  const loop = new THREE.Group(); loop.add(g, twin);
  loop.userData.still = new THREE.Group(); // what does not travel with the land
  if (p.sea) loop.userData.still.add(buildSea(p));
  loop.userData.ridges = buildRidges(p); loop.userData.still.add(loop.userData.ridges);
  loop.userData.windows = windows;
  return loop;
}

/* ---------- Station ---------- */
function signTexture() {
  const canvas = document.createElement('canvas'); canvas.width = 1024; canvas.height = 160;
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 8;
  const draw = (text) => {
    const c = canvas.getContext('2d');
    c.fillStyle = '#f7f3e8'; c.fillRect(0, 0, 1024, 160); c.strokeStyle = '#17244f'; c.lineWidth = 12; c.strokeRect(12, 12, 1000, 136);
    c.fillStyle = '#17244f'; c.textAlign = 'center'; c.textBaseline = 'middle';
    let px = 88; do { c.font = `400 ${px}px "Lato Digits", "Hammersmith One", "Trebuchet MS", sans-serif`; px -= 4; } while (c.measureText(text).width > 930);
    c.fillText(text, 512, 84); texture.needsUpdate = true;
  };
  return { texture, draw };
}

const COATS = ['#b8483c', '#3a6ea5', '#5c8a4a', '#7c5295', '#c9822f', '#2f7d7a'];
const SKINS = ['#f0c8a4', '#8d5a3b', '#d9a06f', '#5f3b29', '#e8b98f'];
const HATS = ['#2d3448', '#7a4a3e', '#e9dcc6', '#3f5d49'];

export function buildStation() {
  const g = new THREE.Group(), k = new Kit(), lit = new Kit(), paint = surfaced();
  k.as(STONE).box('#a79f92', 58, 1.0, 5.4, -6, 0.5, -4.85).as(PAVING).box('#b8b0a2', 58, 0.1, 5.3, -6, 1.0, -4.85).box('#ded6c4', 58, 0.14, 0.75, -6, 1.02, -2.3).as(PLAIN).box('#e2b330', 58, 0.15, 0.14, -6, 1.02, -2.85);
  // Fence and shrubs at the back of the platform
  k.as(BOARDS); for (let x = -34.5; x < 22.6; x += 0.42) if (x < 3.6 || x > 15.2) k.box('#ece4d2', 0.12, 0.95, 0.05, x, 1.5, -7.35); k.as(PLAIN).box('#ece4d2', 38.4, 0.08, 0.05, -15.6, 1.68, -7.4).box('#ece4d2', 7.4, 0.08, 0.05, 19, 1.68, -7.4);
  // Main building
  k.as(BRICK).box('#ab5a42', 9, 3.4, 3, 9.5, 2.7, -6).as(TILES).roof('#525a6b', 9.9, 2, 4.2, 9.5, 4.4, -6).as(STONE).box('#a79f92', 9.3, 0.5, 3.2, 9.5, 1.25, -6);
  k.as(STONE); for (const x of [5.2, 13.8]) k.box('#e9dcc6', 0.4, 3.4, 3.1, x, 2.7, -6);
  k.as(PLAIN).box('#e9dcc6', 9.1, 0.25, 3.1, 9.5, 4.3, -6);
  for (const x of [7.2, 12]) { k.as(BRICK).box('#8e4f3c', 0.7, 2, 0.7, x, 6.2, -6.4).as(PLAIN).box('#d8c9ae', 0.86, 0.14, 0.86, x, 7.2, -6.4); for (const a of [-0.17, 0.17]) k.tube('#b9765a', 0.1, 0.13, 0.42, x + a, 7.45, -6.4, null, 10); }
  k.box('#e9dcc6', 1.4, 2.5, 0.08, 9.5, 2.2, -4.49).as(BOARDS).box('#2f5d56', 1.1, 2.1, 0.1, 9.5, 2.05, -4.46).as(PLAIN).ball('#e2b04a', 0.06, 9.9, 2.05, -4.38);
  for (const x of [6.7, 8, 11, 12.3]) pane(k, lit, 0.72, 1.25, x, 2.6, -4.49, '#e9dcc6');
  lit.box('#ffffff', 0.7, 0.35, 0.06, 9.5, 3.4, -4.44);
  // Canopy
  k.as(BOARDS).box('#2f5d56', 10, 0.14, 1.9, 9.5, 4.0, -3.6, { rx: 0.12 }).as(PLAIN).box('#e9dcc6', 10, 0.07, 0.1, 9.5, 3.92, -2.66);
  for (let i = 0; i < 20; i++) k.box(i % 2 ? '#f1ead9' : '#2f5d56', 0.5, 0.36, 0.06, 4.75 + i * 0.5, 3.72, -2.7);
  for (const x of [5.2, 9.5, 13.8]) { k.tube('#2f5d56', 0.07, 0.09, 2.9, x, 2.45, -2.95, null, 12).tube('#2f5d56', 0.15, 0.18, 0.4, x, 1.2, -2.95, null, 12).tube('#e2b04a', 0.11, 0.11, 0.08, x, 3.45, -2.95, null, 12); for (const a of [-1, 1]) k.box('#2f5d56', 0.07, 0.7, 0.07, x + a * 0.24, 3.6, -2.95, { rz: a * -0.8 }); }
  // Clock, benches, lamps
  k.tube('#17244f', 0.55, 0.55, 0.16, 9.5, 5.15, -4.0, 'z', 32).tube('#e2b04a', 0.49, 0.49, 0.2, 9.5, 5.15, -4.0, 'z', 32); lit.tube('#ffffff', 0.45, 0.45, 0.2, 9.5, 5.15, -3.98, 'z', 32);
  k.box('#17244f', 0.045, 0.3, 0.02, 9.42, 5.25, -3.86, { rz: 0.6 }).box('#17244f', 0.035, 0.38, 0.02, 9.62, 5.29, -3.86, { rz: -0.7 }).ball('#17244f', 0.045, 9.5, 5.15, -3.86); for (let i = 0; i < 12; i++) k.box('#17244f', 0.025, 0.07, 0.02, 9.5 + Math.sin(i * 0.5236) * 0.38, 5.15 + Math.cos(i * 0.5236) * 0.38, -3.87, { rz: -i * 0.5236 });
  for (const x of [-2, -14]) k.box('#7a5a3e', 2, 0.12, 0.6, x, 1.55, -5.6).box('#7a5a3e', 2, 0.5, 0.1, x, 1.95, -5.9).box('#2b334c', 0.12, 0.5, 0.5, x - 0.8, 1.25, -5.6).box('#2b334c', 0.12, 0.5, 0.5, x + 0.8, 1.25, -5.6);
  for (const x of [-28, -18, -1.7, 2.6, 17.5]) { k.tube('#2b334c', 0.07, 0.11, 3.6, x, 2.8, -4.2, null, 8).box('#2b334c', 0.6, 0.1, 0.6, x, 5.0, -4.2); lit.box('#ffffff', 0.4, 0.5, 0.4, x, 4.72, -4.2); }
  const building = k.mesh(paint);
  const lamps = new THREE.MeshStandardMaterial({ color: '#1b2534', roughness: 0.15, metalness: 0.3, envMapIntensity: 1.2, emissive: '#ffc873', emissiveIntensity: 0 });
  g.add(building, lit.mesh(lamps, false));

  const sign = signTexture(), face = new THREE.MeshStandardMaterial({ map: sign.texture, roughness: 0.6, envMapIntensity: 0.3 });
  const posts = new Kit();
  for (const x of [-9.8, -3.2, 19.7, 26.3]) posts.tube('#2b334c', 0.08, 0.08, 4.6, x, 3.2, -6.6, null, 8);
  g.add(posts.mesh(paint));
  for (const x of [-6.5, 23]) { const b = new THREE.Mesh(new THREE.BoxGeometry(7, 1.1, 0.12), face); b.position.set(x, 4.9, -6.5); b.castShadow = true; g.add(b); }

  // Boards across the door and windows while the station is closed
  const shut = new Kit();
  for (const x of [6.7, 8, 11, 12.3]) shut.box('#8a6b4c', 1.25, 0.2, 0.08, x, 2.8, -4.38, { rz: 0.35 }).box('#7d6045', 1.25, 0.2, 0.08, x, 2.4, -4.38, { rz: -0.3 });
  shut.box('#8a6b4c', 1.7, 0.24, 0.08, 9.5, 2.3, -4.38, { rz: 0.5 }).box('#7d6045', 1.7, 0.24, 0.08, 9.5, 2.3, -4.34, { rz: -0.5 });
  const boards = shut.mesh(matte); g.add(boards);

  // Flags and flowers once it is open
  const fun = new Kit(), flag = new THREE.ConeGeometry(0.26, 0.6, 3);
  for (let i = 0; i < 22; i++) { const u = i / 21; fun.add(flag, ['#c94f43', '#e2b04a', '#3b7ea6', '#4f9a80'][i % 4], 4.5 + u * 10, 4.75 - Math.sin(u * Math.PI * 3) ** 2 * 0.35, -2.5, { rx: Math.PI, sz: 0.2 }); }
  for (const x of [5.9, 13.1, -4.4, -11]) { fun.box('#7a4a3e', 1.3, 0.45, 0.5, x, 1.25, -3.6); for (let i = 0; i < 6; i++) fun.ball(['#f0b429', '#dd3f35', '#fbf3e2'][i % 3], 0.13, x - 0.5 + i * 0.2, 1.68, -3.5 + (i % 2) * 0.14, {}, 2).ball('#4f8a35', 0.17, x - 0.5 + i * 0.2, 1.54, -3.55, {}, 1); }
  const party = fun.mesh(matte); g.add(party);

  const people = new THREE.Group(); g.add(people);
  const person = (seed, x, z, coat, hat) => {
    const m = buildPerson(seed, coat, hat, SKINS[Math.floor(hash(seed) * SKINS.length)]);
    m.position.set(x, 1.05, z); m.userData.at = seed; people.add(m); return m;
  };

  let light = 0, target = 0;
  const grey = new THREE.Color('#8f929c'), white = new THREE.Color('#ffffff');
  const api = {
    group: g, name: '',
    set(name, open, who) {
      api.name = name; sign.draw(name); light = target = open ? 1 : 0;
      people.children.forEach((m) => m.geometry.dispose()); people.clear();
      const seed = name.length * 7 + name.charCodeAt(0);
      if (who === 'wren') person(3, 4.2, -2.75, '#e0a92e', '#17244f');
      else {
        person(seed, 4.2, -2.75, COATS[seed % COATS.length], HATS[seed % HATS.length]);
        person(seed + 5, 15.6, -3.4, COATS[(seed + 2) % COATS.length], HATS[(seed + 1) % HATS.length]);
        person(seed + 9, -1, -3.3, COATS[(seed + 4) % COATS.length], HATS[(seed + 3) % HATS.length]);
      }
      api.first = who; api.talking = false;
      api.tick(0, 0);
    },
    open() { target = 1; },
    redraw() { sign.draw(api.name); },
    get light() { return light; },
    tick(dt, time) {
      light += Math.sign(target - light) * Math.min(Math.abs(target - light), dt * 0.9);
      const v = ease(0, 1, light);
      lamps.emissiveIntensity = v * (api.night ? 1.15 : 0.7); paint.color.copy(grey).lerp(white, v);
      boards.visible = v < 0.5; party.visible = v > 0.02; party.scale.y = Math.max(0.01, v); party.position.y = (1 - v) * 1.2;
      people.children.forEach((m, i) => { m.visible = api.first === 'wren' || v > 0.5; m.position.y = 1.05 + (v > 0.5 ? Math.abs(Math.sin(time * 5 + i * 1.3)) * (api.talking ? 0.05 : 0.16) * v : 0); });
      const speaker = people.children[0]; // nods along while talking
      if (speaker) { speaker.rotation.x = api.talking ? Math.sin(time * 9) * 0.05 : 0; speaker.scale.y = api.talking ? 1 + Math.abs(Math.sin(time * 11)) * 0.05 : 1; }
    },
  };
  return api;
}
