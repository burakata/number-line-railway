/* The eight trains. Each faces +x with its front buffers at x = 0. */
import * as THREE from 'three';
import { Kit } from './kit.js';
import { surfaced, PLAIN, BOARDS } from './look.js';

// Varnished paint: a clear coat over the colour, so the sky slides along it
const paint = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.34, metalness: 0.1, envMapIntensity: 1.25, clearcoat: 1, clearcoatRoughness: 0.05 });
const rough = surfaced({ roughness: 0.8 });
const metal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.24, metalness: 0.92, envMapIntensity: 1.25 });
export const glass = new THREE.MeshStandardMaterial({ color: '#41546e', roughness: 0.06, metalness: 0.75, envMapIntensity: 2.6, emissive: '#ffc766', emissiveIntensity: 0 });
const lampOn = new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff0c0').multiplyScalar(1.9) });
const DARK = '#1b1e27', STEEL = '#c4ccd8', CREAM = '#efe4c8', BRASS = '#e3b04b';

function wheel(r, colour) {
  const k = new Kit();
  const big = r > 0.5, ring = (a, b, d, sides) => { const s = new THREE.Shape().absarc(0, 0, a, 0, Math.PI * 2), h = new THREE.Path().absarc(0, 0, b, 0, Math.PI * 2); s.holes.push(h); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: sides }); g.translate(0, 0, -d / 2); return g; };
  k.add(ring(r, r * 0.88, 0.2, big ? 20 : 12), '#c3cad6').add(ring(r * 0.89, r * 0.76, 0.17, big ? 20 : 12), colour); // bright tyre, painted rim
  if (big) { // open spokes and a balance weight
    for (let i = 0; i < 12; i++) k.add(new THREE.CylinderGeometry(0.022, 0.034, r * 0.64, 6), colour, Math.cos((i * Math.PI) / 6) * r * 0.48, Math.sin((i * Math.PI) / 6) * r * 0.48, 0, { rz: (i * Math.PI) / 6 - Math.PI / 2 });
    k.add(new THREE.CylinderGeometry(r * 0.78, r * 0.78, 0.12, 12, 1, false, Math.PI - 0.55, 1.1), colour, 0, 0, 0, { rx: Math.PI / 2 });
    k.tube(colour, r * 0.2, r * 0.2, 0.26, 0, 0, 0, 'z', 16).tube('#d5dae2', r * 0.1, r * 0.1, 0.32, 0, 0, 0, 'z', 12);
  } else k.tube(colour, r * 0.78, r * 0.78, 0.09, 0, 0, 0, 'z', 18).tube(DARK, r * 0.3, r * 0.36, 0.26, 0, 0, 0, 'z', 12).tube('#c3cad6', r * 0.13, r * 0.13, 0.3, 0, 0, 0, 'z', 10);
  const m = k.mesh(paint); return m;
}

function group(t) {
  const g = new THREE.Group();
  g.userData = { wheels: [], rods: [] };
  const wheels = (r, xs, colour) => {
    for (const x of xs) for (const z of [-0.78, 0.78]) {
      const w = wheel(r, colour); w.position.set(x, r, z); g.add(w); g.userData.wheels.push([w, r]);
    }
  };
  return { g, wheels, body: new Kit(), win: new Kit(), lamp: new Kit(), shine: new Kit(), wood: new Kit(), t };
}
function done({ g, body, win, lamp, shine, wood }) {
  g.add(body.mesh(paint), shine.mesh(metal), wood.mesh(rough));
  const w = win.mesh(glass, false); g.add(w);
  g.add(lamp.mesh(lampOn, false));
  return g;
}

function carriage(t, len) {
  const p = group(t), { body, win, shine, wood } = p, c = -len / 2, low = t.kind === 'maglev' ? 0.35 : 0.85;
  body.box(DARK, len - 0.3, 0.26, 1.7, c, low + 0.02, 0);
  body.soft(t.body, len, 1.9, 2.1, 0.16, c, low + 1.02, 0);
  body.soft(t.roof, len - 0.08, 0.5, 1.96, 0.22, c, low + 2.0, 0);
  body.soft(t.roof, len + 0.06, 0.12, 2.2, 0.05, c, low + 1.95, 0); // gutter
  for (let i = 0; i < 4; i++) wood.as(PLAIN).tube('#6f7684', 0.11, 0.13, 0.14, c + (i - 1.5) * (len / 4), low + 2.3, 0, null, 12).tube('#8b92a0', 0.16, 0.16, 0.04, c + (i - 1.5) * (len / 4), low + 2.39, 0, null, 12);
  for (const x of [-0.04, -len + 0.04]) body.box(DARK, 0.3, 1.75, 1.3, x, low + 1.05, 0); // bellows between carriages
  if (t.kind !== 'maglev') {
    for (const z of [-0.98, 0.98]) { wood.as(BOARDS).box('#5a463a', len - 0.8, 0.06, 0.26, c, low - 0.16, z); wood.as(PLAIN).box(DARK, len - 3.8, 0.05, 0.05, c, low - 0.36, z * 0.85); for (const a of [-1, 1]) wood.box(DARK, 0.7, 0.05, 0.05, c + a * (len / 2 - 2.15), low - 0.26, z * 0.85, { rz: a * 0.35 }); }
    wood.as(PLAIN).box('#363b47', 1.1, 0.42, 1.2, c + 0.5, low - 0.25, 0).tube('#4a505e', 0.2, 0.2, 1.2, c - 0.8, low - 0.25, 0.4, 'x', 14);
    for (const z of [-0.6, 0.6]) for (const x of [0.1, -len - 0.1]) shine.tube(STEEL, 0.13, 0.13, 0.05, x, low + 0.04, z, 'x', 14);
  }
  for (const z of [-1.055, 1.055]) {
    body.soft(CREAM, len - 0.16, 0.98, 0.03, 0.01, c, low + 1.24, z * 0.998); // pale upper panels, as on old express trains
    for (const x of [-0.42, -len + 0.42]) { body.box(t.body, 0.5, 1.62, 0.035, x, low + 0.98, z * 1.004).box(t.trim, 0.02, 1.66, 0.045, x - 0.27, low + 0.98, z).box(t.trim, 0.02, 1.66, 0.045, x + 0.27, low + 0.98, z); win.box('#fff', 0.3, 0.56, 0.05, x, low + 1.32, z * 1.006); shine.box('#e8c56a', 0.03, 0.16, 0.05, x + 0.17, low + 0.86, z * 1.02).tube('#e8c56a', 0.016, 0.016, 0.6, x + 0.33, low + 1.0, z * 1.05, null, 6); }
    body.box(t.trim, len - 0.1, 0.05, 0.05, c, low + 0.73, z).box(t.trim, len - 0.1, 0.03, 0.05, c, low + 1.76, z);
    body.box(t.dark, len - 0.1, 0.32, 0.03, c, low + 0.3, z);
    const n = Math.floor((len - 1.6) / 0.86);
    for (let i = 0; i < n; i++) {
      const x = c + (i - (n - 1) / 2) * 0.86;
      body.soft(t.dark, 0.7, 0.74, 0.05, 0.02, x, low + 1.24, z);
      win.soft('#fff', 0.6, 0.64, 0.07, 0.03, x, low + 1.24, z); shine.box('#d8dde6', 0.6, 0.02, 0.08, x, low + 1.42, z);
    }
  }
  body.box(DARK, 0.5, 0.16, 0.3, 0.2, low, 0);
  if (t.kind !== 'maglev') p.wheels(0.42, [-0.85, -1.75, -len + 1.75, -len + 0.85], '#5c6473');
  else body.soft(t.trim, len - 0.3, 0.12, 1.5, 0.05, c, 0.14, 0);
  return done(p);
}

function steam(t) {
  const p = group(t), { body, win, lamp, shine, wood } = p, tank = t.id === 'pip';
  // Small fittings that catch the light: handrails, rivets, pipes, hinges, whistle, gauges
  for (const z of [-0.93, 0.93]) { shine.tube(STEEL, 0.022, 0.022, 4.2, -2.75, 2.62, z * 0.92, 'x', 8); for (const x of [-0.8, -2, -3.2, -4.6]) shine.ball(BRASS, 0.045, x, 2.62, z * 0.92, {}, 1); }
  for (let i = 0; i < 34; i++) for (const z of [-1.06, 1.06]) shine.ball(i % 2 ? STEEL : '#9aa3b2', 0.022, -0.25 - i * 0.2, 1.18, z, {}, 0);
  for (let i = 0; i < 20; i++) { const a = (i / 20) * 6.2832; for (const x of [-0.46, -1.41]) shine.ball(STEEL, 0.024, x, 2.12 + Math.sin(a) * 0.925 * (x > -1 ? 0.93 : 1), Math.cos(a) * 0.925 * (x > -1 ? 0.93 : 1), {}, 0); }
  shine.tube(STEEL, 0.03, 0.03, 0.9, -0.33, 2.12, 0, 'z', 8).tube(STEEL, 0.03, 0.03, 0.62, -0.31, 2.12, 0, null, 8).box(STEEL, 0.05, 0.07, 0.75, -0.37, 2.42, 0.3).box(STEEL, 0.05, 0.07, 0.75, -0.37, 1.82, 0.3);
  shine.tube(BRASS, 0.05, 0.07, 0.28, -4.75, 3.12, 0.3, null, 10).tube(BRASS, 0.08, 0.05, 0.08, -4.75, 3.28, 0.3, null, 10).tube(BRASS, 0.05, 0.07, 0.28, -4.75, 3.12, -0.3, null, 10);
  body.box('#b3271e', 0.05, 0.26, 0.95, -0.02, 1.62, 0).box(CREAM, 0.06, 0.2, 0.86, -0.01, 1.62, 0);
  wood.as(PLAIN).tube('#2a2d36', 0.05, 0.05, 0.7, 0.1, 0.85, 0.28, null, 8).tube('#2a2d36', 0.045, 0.045, 0.35, 0.22, 0.95, 0, 'x', 8);
  for (const z of [-1.02, 1.02]) { for (const y of [0.42, 0.78]) wood.box('#2a2d36', 0.5, 0.05, 0.3, -6.5, y, z); wood.box('#2a2d36', 0.05, 0.8, 0.05, -6.72, 0.75, z).box('#2a2d36', 0.05, 0.8, 0.05, -6.28, 0.75, z); shine.tube(BRASS, 0.022, 0.022, 1.0, -5.02, 2.1, z * 1.07, null, 8).tube(BRASS, 0.022, 0.022, 1.0, -6.92, 2.1, z * 1.07, null, 8); }
  wood.as(BOARDS).box('#6b4f38', 1.7, 0.05, 1.8, -5.95, 2.56, 0).as(PLAIN); for (let i = 0; i < 40; i++) wood.ball(i % 3 ? '#1c1e25' : '#343843', 0.09 + (i % 5) * 0.018, -6.95 + ((i * 37) % 21) * 0.03, 2.7 + ((i * 13) % 7) * 0.05, -0.75 + ((i * 29) % 31) * 0.05, { ry: i, rx: i * 2 }, 0);
  body.box(DARK, 7, 0.28, 1.5, -3.6, 0.98, 0);
  body.box(t.dark, 7.1, 0.12, 2.1, -3.6, 1.18, 0);
  body.box('#b3271e', 0.2, 0.55, 2.1, -0.1, 1.05, 0);
  for (const z of [-0.65, 0.65]) shine.tube(STEEL, 0.21, 0.21, 0.07, 0.24, 1.08, z, 'x', 24).tube(STEEL, 0.09, 0.12, 0.3, 0.06, 1.08, z, 'x', 16);
  body.tube(t.body, 0.88, 0.88, 3.6, -3.1, 2.12, 0, 'x', 56);
  body.tube(DARK, 0.92, 0.92, 0.95, -0.95, 2.12, 0, 'x', 36).tube('#343a47', 0.74, 0.8, 0.12, -0.43, 2.12, 0, 'x', 30).tube(STEEL, 0.12, 0.12, 0.12, -0.34, 2.12, 0, 'x');
  body.box(DARK, 0.9, 0.7, 1.1, -0.95, 1.4, 0);
  for (const x of [-1.5, -2.5, -3.5, -4.4]) shine.tube(BRASS, 0.905, 0.905, 0.06, x, 2.12, 0, 'x', 48);
  body.tube(DARK, 0.26, 0.32, 0.85, -0.95, 3.32, 0);
  shine.tube('#e08a4e', 0.4, 0.29, 0.16, -0.95, 3.8, 0, null, 32).tube('#e08a4e', 0.42, 0.4, 0.05, -0.95, 3.9, 0, null, 32).tube('#e08a4e', 0.36, 0.4, 0.06, -0.95, 2.98, 0, null, 32); body.tube('#0c0d11', 0.27, 0.27, 0.02, -0.95, 3.93, 0, null, 24);
  shine.add(new THREE.LatheGeometry([[0.56, 0], [0.45, 0.08], [0.38, 0.2], [0.37, 0.42], [0.3, 0.6], [0.15, 0.7], [0, 0.73]].map(([x, y]) => new THREE.Vector2(x, y)), 36), BRASS, -2.35, 2.86, 0);
  shine.tube(BRASS, 0.11, 0.17, 0.42, -3.9, 3.12, 0, null, 20).tube(BRASS, 0.14, 0.14, 0.05, -3.9, 3.34, 0, null, 20);
  if (tank) for (const z of [-0.98, 0.98]) { body.soft(t.body, 2.7, 1.15, 0.42, 0.06, -3.15, 1.82, z); body.box(t.trim, 2.4, 0.05, 0.03, -3.15, 2.2, z * 1.215).box(t.trim, 2.4, 0.05, 0.03, -3.15, 1.44, z * 1.215); }
  else for (const z of [-0.95, 0.95]) for (const x of [-1.95, -3.55]) body.add(new THREE.CylinderGeometry(0.86, 0.86, 0.3, 24, 1, false, Math.PI / 2, Math.PI), t.dark, x, 1.12, z, { rx: Math.PI / 2, sy: 1 });
  // Cab
  body.soft(t.body, 1.9, 1.35, 2.1, 0.06, -5.95, 1.88, 0);
  for (const x of [-5.1, -6.8]) for (const z of [-0.95, 0.95]) body.box(t.body, 0.2, 1.1, 0.2, x, 3.0, z);
  body.box(t.body, 0.14, 1.0, 2, -5.08, 2.95, 0);
  body.soft(t.dark, 2.4, 0.2, 2.35, 0.09, -5.95, 3.62, 0);
  for (const z of [-0.5, 0.5]) { win.tube('#fff', 0.25, 0.25, 0.05, -4.99, 3.05, z, 'x', 28); shine.add(new THREE.TorusGeometry(0.26, 0.03, 8, 28), BRASS, -4.98, 3.05, z, { ry: Math.PI / 2 }); }
  for (const z of [-1.06, 1.06]) body.box(t.trim, 1.5, 0.05, 0.03, -5.95, 2.42, z).box(t.trim, 1.5, 0.05, 0.03, -5.95, 1.36, z);
  body.box('#2c2a2a', 0.9, 0.6, 1.5, -6.6, 2.5, 0);
  lamp.tube('#fff', 0.2, 0.2, 0.08, -0.3, 3.12, 0, 'x'); shine.tube(BRASS, 0.25, 0.22, 0.3, -0.48, 3.12, 0, 'x', 24);
  shine.tube(STEEL, 0.05, 0.05, 1.0, -1.9, 0.98, 1.12, 'x', 10).tube(STEEL, 0.05, 0.05, 1.0, -1.9, 0.98, -1.12, 'x', 10); p.wheels(0.74, [-2.0, -3.6, -5.2], t.wheel); p.wheels(0.42, [-0.75], t.wheel);
  for (const z of [-1.02, 1.02]) {
    const rod = new Kit().box('#c9d0db', 3.5, 0.13, 0.08, 0, 0, 0).tube('#c9d0db', 0.15, 0.15, 0.1, -1.6, 0, 0, 'z').tube('#c9d0db', 0.15, 0.15, 0.1, 0, 0, 0, 'z').tube('#c9d0db', 0.15, 0.15, 0.1, 1.6, 0, 0, 'z').mesh(metal);
    rod.position.set(-3.6, 0.74, z); p.g.add(rod); p.g.userData.rods.push(rod);
    body.tube(t.body, 0.27, 0.27, 0.9, -0.98, 0.98, z * 0.98, 'x', 24); shine.tube(STEEL, 0.29, 0.29, 0.06, -0.52, 0.98, z * 0.98, 'x', 24).tube(STEEL, 0.29, 0.29, 0.06, -1.44, 0.98, z * 0.98, 'x', 24);
  }
  p.g.userData.chimney = [-0.95, 4.0];
  p.g.userData.length = 7.1;
  return done(p);
}

function diesel(t) {
  const p = group(t), { body, win, lamp, shine, wood } = p;
  for (const z of [-0.98, 0.98]) { // handrails along the walkway, tanks, steps, buffers, bonnet doors
    shine.tube('#f4ead0', 0.022, 0.022, 4.0, -2.3, 1.95, z, 'x', 8); for (let i = 0; i < 5; i++) shine.tube('#f4ead0', 0.02, 0.02, 0.8, -0.4 - i * 0.95, 1.55, z, null, 8);
    wood.as(PLAIN).tube('#3a3f4c', 0.24, 0.24, 1.3, -4.1, 0.62, z * 0.8, 'x', 18); for (const y of [0.35, 0.68]) wood.box('#2a2d36', 0.55, 0.05, 0.3, -6.3, y, z);
    for (let i = 0; i < 5; i++) body.box(t.dark, 0.02, 1.2, 0.03, -0.55 - i * 0.86, 1.9, z * 0.825); for (let i = 0; i < 4; i++) shine.box(STEEL, 0.05, 0.14, 0.05, -0.75 - i * 0.86, 1.5, z * 0.83);
    for (const x of [-4.62, -6.38]) shine.tube('#f4ead0', 0.022, 0.022, 1.1, x, 2.1, z * 1.1, null, 8);
    body.box(t.dark, 0.7, 1.5, 0.03, -6.0, 2.0, z * 1.075); shine.box(BRASS, 0.12, 0.04, 0.05, -5.75, 2.0, z * 1.1);
  }
  for (const z of [-0.65, 0.65]) shine.tube(STEEL, 0.2, 0.2, 0.07, 0.24, 1.0, z, 'x', 22).tube(STEEL, 0.09, 0.12, 0.28, 0.08, 1.0, z, 'x', 14);
  wood.box('#2a2d36', 0.03, 0.78, 0.95, -0.24, 1.94, 0); for (let i = 0; i < 9; i++) wood.box('#565c6a', 0.05, 0.03, 0.9, -0.24, 1.62 + i * 0.08, 0); // radiator
  wood.tube('#3a3f4c', 0.34, 0.34, 0.08, -3.2, 2.7, 0, null, 24).box('#2a2d36', 0.05, 0.05, 0.62, -3.2, 2.75, 0).box('#2a2d36', 0.62, 0.05, 0.05, -3.2, 2.75, 0); // roof fan
  shine.tube(BRASS, 0.04, 0.12, 0.4, -4.7, 3.7, 0.45, 'x', 16).tube(BRASS, 0.04, 0.1, 0.34, -4.7, 3.7, 0.18, 'x', 16);
  body.box(DARK, 6.6, 0.4, 1.9, -3.35, 0.95, 0);
  body.soft(t.body, 4.2, 1.5, 1.6, 0.14, -2.35, 1.9, 0);
  body.soft(t.body, 2.1, 2.35, 2.1, 0.12, -5.5, 2.3, 0);
  body.soft(t.dark, 2.4, 0.22, 2.3, 0.1, -5.5, 3.52, 0);
  body.tube(DARK, 0.12, 0.12, 0.6, -1.7, 2.9, 0.3);
  for (let i = 0; i < 6; i++) for (const z of [-0.815, 0.815]) body.box(t.dark, 0.1, 0.8, 0.03, -1.3 - i * 0.32, 1.95, z);
  for (let i = 0; i < 5; i++) body.box(i % 2 ? '#1c1f27' : '#ffd21f', 0.06, 0.62, 0.38, -0.02, 1.05, -0.76 + i * 0.38);
  for (const z of [-1.06, 1.06]) { win.box('#fff', 1.4, 0.75, 0.04, -5.5, 2.85, z); body.box(t.dark, 2, 0.12, 0.03, -5.5, 1.75, z); }
  win.box('#fff', 0.04, 0.65, 1.5, -4.44, 3.0, 0);
  for (const z of [-0.5, 0.5]) lamp.tube('#fff', 0.15, 0.15, 0.08, -0.22, 2.3, z, 'x');
  p.wheels(0.6, [-1.3, -3.1, -5.2], '#c9a227');
  p.g.userData.length = 6.8;
  return done(p);
}

function streamlined(t) {
  const p = group(t), { body, win, lamp, shine, wood } = p, float = t.kind === 'maglev';
  const L = 9.4, low = float ? 0.35 : 0.72, top = low + 2.5, nose = { electric: 0.5, express: 2.6, bullet: 4.4, maglev: 4.8 }[t.kind];
  const profile = (inset, y0, y1) => {
    const s = new THREE.Shape();
    const bottom = low + y0, cut = Math.min(top - inset, low + y1);
    s.moveTo(-L, bottom); s.lineTo(-L, cut);
    const curve = t.kind === 'express' ? (y) => -(Math.max(0, (y - low) / 2.5) ** 1.15) * nose
      : t.kind === 'electric' ? (y) => -(Math.max(0, (y - low) / 2.5) ** 3) * nose : (y) => -(Math.max(0, (y - low - 0.25) / 2.25) ** 1.9) * nose;
    for (let i = 0; i <= 18; i++) { const y = cut + ((bottom - cut) * i) / 18; s.lineTo(Math.min(-0.02, curve(y)), y); }
    s.closePath();
    return s;
  };
  const slab = (colour, w, inset, y0, y1, kit = body, bevel = 0.14) => {
    const g = new THREE.ExtrudeGeometry(profile(inset, y0, y1), { depth: w - bevel * 2, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel * 0.6, bevelOffset: -bevel * 0.6, bevelSegments: 4 });
    kit.add(g, colour, 0, 0, -(w - bevel * 2) / 2);
  };
  slab(t.body, 2.1, 0, 0, 2.5);
  slab(t.dark, 2.14, 0, 0.02, 0.42, body, 0.03);
  slab(t.trim, 2.15, 0, 0.5, 0.6, body, 0.03);
  body.soft(t.roof, L - nose - 0.4, 0.3, 1.7, 0.12, -(L + nose) / 2, top, 0);
  if (t.kind === 'electric' || t.kind === 'express') slab('#ffd21f', 1.7, 0, 0.62, t.kind === 'express' ? 1.25 : 1.2, body, 0.02);
  const n = Math.floor((L - nose - 1.6) / 0.86);
  for (const z of [-1.06, 1.06]) {
    for (let i = 0; i < n; i++) { const x = -L + 1.5 + i * 0.86; if (x > -nose - 1.5) break; body.soft(t.dark, 0.72, 0.76, 0.05, 0.02, x, low + 1.62, z); win.soft('#fff', 0.6, 0.64, 0.08, 0.03, x, low + 1.62, z); }
    for (const x of [-L + 0.65, -nose - 1.1]) { for (const a of [-0.31, 0.31]) body.box(t.dark, 0.025, 1.75, 0.04, x + a, low + 1.38, z); win.soft('#fff', 0.3, 0.6, 0.08, 0.03, x, low + 1.66, z); shine.tube(STEEL, 0.02, 0.02, 0.8, x + 0.4, low + 1.25, z * 1.04, null, 8); }
    for (let i = 0; i < 7; i++) body.box(t.dark, 0.32, 0.03, 0.04, -L / 2 - nose / 2, low + 0.7 + i * 0.055, z); // air grille
    wood.as(PLAIN).box('#363b47', 2.4, 0.4, 0.3, -L / 2 - 0.2, low - (float ? -0.1 : 0.2), z * 0.8);
  }
  body.box(DARK, 0.3, 1.9, 1.4, -L - 0.12, low + 1.15, 0);
  for (const x of [-L + 1.4, -L + 2.6]) wood.soft('#6f7684', 0.8, 0.16, 1.0, 0.04, x, top + 0.2, 0);
  // Windscreen: a dark band wrapped over the nose
  const screen = { electric: [1.35, 2.1, 1.75], express: [1.45, 2.15, 1.7], bullet: [1.35, 2.0, 1.55], maglev: [1.35, 2.05, 1.6] }[t.kind];
  const band = new THREE.ExtrudeGeometry((() => {
    const s = profile(0, screen[0], screen[1]), pts = s.getPoints(), front = pts.filter((q) => q.x > -L + 1);
    const out = new THREE.Shape(); front.forEach((q, i) => (i ? out.lineTo(q.x + 0.07, q.y + 0.03) : out.moveTo(q.x + 0.07, q.y + 0.03)));
    [...front].reverse().forEach((q) => out.lineTo(q.x - 0.5, q.y));
    out.closePath(); return out;
  })(), { depth: screen[2], bevelEnabled: false });
  win.add(band, '#fff', 0, 0, -screen[2] / 2);
  for (const z of [-0.72, 0.72]) lamp.tube('#fff', 0.13, 0.13, 0.1, t.kind === 'express' ? -0.38 : t.kind === 'electric' ? 0.02 : -0.32, low + 0.85, z, 'x');
  if (float) body.soft(t.trim, L - 1, 0.12, 1.5, 0.05, -L / 2 - 0.3, 0.14, 0);
  else p.wheels(0.42, [-1.5, -2.5, -L + 2.4, -L + 1.4], '#5c6473');
  if (t.kind === 'electric' || t.kind === 'express') { // current collector: insulators, frame, bent arm, contact strip
    const x = -L + 4, y = top + 0.18; for (const a of [-0.4, 0.4]) for (const z of [-0.4, 0.4]) wood.tube('#8a4b32', 0.06, 0.09, 0.16, x + a, y, z, null, 12);
    wood.box('#3a3f4c', 1.0, 0.06, 0.95, x, y + 0.1, 0);
    wood.box('#4a505e', 0.92, 0.06, 0.12, x, y + 0.38, 0, { rz: 0.6 }).box('#4a505e', 0.9, 0.05, 0.1, x, y + 0.87, 0, { rz: -0.6 }).tube('#8b92a0', 0.07, 0.07, 0.3, x + 0.37, y + 0.63, 0, 'z', 12);
    wood.box('#4a505e', 0.12, 0.06, 1.5, x - 0.36, y + 1.13, 0).box('#4a505e', 0.4, 0.05, 0.06, x - 0.36, y + 1.13, 0.6).box('#4a505e', 0.4, 0.05, 0.06, x - 0.36, y + 1.13, -0.6);
  }
  p.g.userData.length = L;
  return done(p);
}

export function buildTrain(t, cars = t.cars) {
  const g = new THREE.Group();
  const engine = t.kind === 'steam' ? steam(t) : t.kind === 'diesel' ? diesel(t) : streamlined(t);
  g.add(engine);
  const len = t.kind === 'steam' || t.kind === 'diesel' ? 6.2 : 8;
  let x = -engine.userData.length - 0.35;
  for (let i = 0; i < cars; i++) { const c = carriage(t, len); c.position.x = x; g.add(c); x -= len + 0.35; }
  const wheels = g.children.flatMap((c) => c.userData.wheels || []), rods = engine.userData.rods;
  g.userData = {
    chimney: engine.userData.chimney,
    roll(d) { for (const [w, r] of wheels) w.rotation.z = -d / r; const a = -d / 0.74; for (const r of rods) { r.position.x = -3.6 + Math.cos(a) * 0.36; r.position.y = 0.74 + Math.sin(a) * 0.36; } },
    dispose() { g.traverse((o) => o.geometry && o.geometry.dispose()); },
  };
  return g;
}
