/* The gem mine: a cave with lanterns, rocks that split along real cracks, and the cart
   that catches falling stones. The rules live in ../gems.js. This only draws them. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Kit, hash } from './kit.js';
import { surfaced, noise, U, GEMLIGHT, PLAIN, BOARDS, BARK, CAVE, PLANKS } from './look.js';
import { stone } from './nature.js';
import { buildPerson } from './people.js';
import { buildGem, faces, solid, crystal } from './gem.js';

// Described like a landscape, so the same lights and lenses can be set from it
export const CAVERN = {
  sky: ['#1a1c3a', '#4a3a58'], fog: '#141226', near: 46, far: 90, sun: '#a9bfff', power: 1.7, from: [-12, 26, 16], fill: 0.6, glare: 0.5, cut: 1.35,
  ground: ['#3a2c30'], night: true, ridgeColour: '#141226', motes: ['#ffdca0', 0.003, 0.8, 0.5],
};
const V = (x, y, z) => new THREE.Vector3(x, y, z), ease = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }, C = (c) => new THREE.Color(c);
const rough = surfaced({ roughness: 0.68, envMapIntensity: 0.55 }), matte = surfaced({ roughness: 0.7 });
const steel = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.32, metalness: 0.85, envMapIntensity: 1.3 });
const lit = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.12, metalness: 0.1, envMapIntensity: 1.6 }); // crystals that glow by themselves
lit.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vColor.rgb * vColor.rgb * (0.35 + 0.9 * pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 1.5));'); };

/* ----- The cave ----- */
function buildShell() { // one long tunnel, swept from the floor, up the wall and over the roof
  const path = [[34, -1.2], [13, -0.5], [4, -0.05], [1.6, 0.12], [-1.6, 0.12], [-6, 0.3], [-8.6, 1.6], [-10.6, 5], [-10.4, 9], [-7.5, 13], [-1, 15.6], [8, 16.4], [16, 17]].map(([z, y]) => V(0, y, z));
  const curve = new THREE.CatmullRomCurve3(path), NU = 170, NV = 88, W = 120, pos = [], col = [], idx = [], c = C('#fff'), a = C('#6e6070'), b = C('#4d4a68'), d = C('#8a6a5a');
  const n3 = (x, y, z) => Math.sin(x * 0.9 + z) * Math.sin(y * 0.8 + x * 0.3) + 0.55 * Math.sin(x * 2.1 + y * 1.7) * Math.sin(z * 1.9 + y) + 0.3 * Math.sin(x * 4.3 + z * 3.1) * Math.sin(y * 4.1 + 1);
  for (let j = 0; j <= NV; j++) {
    const v = j / NV, p = curve.getPointAt(v), t = curve.getTangentAt(v), n = V(0, t.z, -t.y);
    for (let i = 0; i <= NU; i++) {
      const x = (i / NU - 0.5) * W, flat = p.y < 1 ? ease((Math.abs(p.z + 1.4) - 3.6) / 3) * 0.35 + 0.02 : 1, big = 0.5 + 0.5 * Math.sin(x * 0.21 + 1);
      const k = (n3(x * 0.55, p.y * 0.6, p.z * 0.6) * 1.1 + n3(x * 1.7, p.y * 1.9, p.z * 1.8) * 0.3 + (p.y > 9 ? -big * 1.6 : 0)) * flat;
      pos.push(x, p.y + n.y * k, p.z + n.z * k);
      c.copy(a).lerp(b, 0.5 + 0.5 * Math.sin(x * 0.17 + p.y * 0.4)).lerp(d, 0.35 * (0.5 + 0.5 * Math.sin(x * 0.31 - p.y * 0.7 + 2))); if (p.y < 0.6) c.lerp(d, 0.4); col.push(c.r, c.g, c.b);
      if (i < NU && j < NV) { const o = j * (NU + 1) + i; idx.push(o, o + 1, o + NU + 1, o + 1, o + NU + 2, o + NU + 1); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('surf', new THREE.BufferAttribute(new Float32Array(pos.length / 3).fill(CAVE), 1)); g.setIndex(idx); g.computeVertexNormals();
  const mat = surfaced({ roughness: 0.62, envMapIntensity: 0.5, side: THREE.DoubleSide }), m = new THREE.Mesh(g, mat); m.receiveShadow = true;
  return m;
}
const HUES = ['#4fd8e8', '#9a5cf0', '#f05c9a', '#4fe0a0', '#5c86f5', '#f0a84a'];
function buildCrystals() {
  const k = new Kit(), shape = [1, 2, 3].map((s) => solid(crystal(0.26, 1.35, s)));
  [[-27, 3.4, -8.6], [-19.5, 1.2, -7.4], [-15.4, 6.5, -9.6], [-10.6, 1, -7], [-6.8, 7.6, -9.4], [-2.6, 4.6, -9.9], [2.6, 7.4, -9.6], [7.2, 4.4, -9.8], [11.4, 1, -7], [14.6, 6.4, -9.6], [19, 1.4, -7.4], [26, 4, -8.8], [-23, 9, -9.4], [21.5, 9, -9.4]].forEach(([x, y, z], i) => {
    const hue = HUES[i % HUES.length], up = y < 2;
    for (let j = 0; j < 8; j++) { const h = (n) => hash(i * 13.1 + j * 3.7 + n), s = 0.35 + h(1) * 0.75, side = (h(2) - 0.5) * 1.7; k.add(shape[j % 3], C(hue).lerp(C(j % 3 ? hue : '#ffffff'), 0.35), x + side * 1.1, y + (up ? 0 : (h(3) - 0.5) * 1.5), z + 0.3 + h(5) * 0.5, { s, rx: (up ? 0.25 : 1.05) + (h(4) - 0.5) * 0.6, rz: -side * 0.75, ry: h(6) * 3 }); }
  });
  return k.mesh(lit, false);
}
function buildTimber() { // props, beams, sleepers and a few things miners leave behind
  const k = new Kit(), metal = new Kit(), glow = new Kit(), wood = '#8a6547';
  k.as(PLANKS); for (let x = -50; x < 50; x += 1.25) k.box('#6d5745', 0.5, 0.2, 2.7, x, 0.2, 0, { ry: (hash(x) - 0.5) * 0.06 });
  k.as(CAVE); for (let i = 0; i < 260; i++) { const s = 0.07 + hash(i) * 0.2, z = (hash(i + 5) - 0.5) * 11 - 1; k.add(stone(i % 7, 0), ['#6b6070', '#584f66', '#7d6a62'][i % 3], hash(i * 1.7) * 76 - 38, 0.16, z, { s, sy: s * 0.7, ry: i }); }
  for (const x of [-26, -13.2, 13.2, 26]) {
    k.as(BARK); for (const z of [-6.4, 3.4]) k.tube(wood, 0.36, 0.42, 10.4, x + (z > 0 ? 0.15 : 0), 5, z, null, 14);
    k.tube(wood, 0.42, 0.42, 11.6, x, 10.2, -1.5, 'z', 14).add(new THREE.CylinderGeometry(0.2, 0.2, 3, 10), wood, x, 9, -5.4, { rx: -0.8 }).add(new THREE.CylinderGeometry(0.2, 0.2, 3, 10), wood, x, 9, 2.4, { rx: 0.8 });
    k.as(PLAIN); for (const z of [-6.8, 3.9]) k.tube('#d9b27e', 0.3, 0.3, 0.02, x, 10.2, z < 0 ? -7.31 : 4.31, 'z', 14);
  }
  for (const [x, y, z] of LANTERNS) {
    metal.tube('#3a3d48', 0.02, 0.02, 10.2 - y - 0.75, x, (10.2 + y + 0.75) / 2, z, null, 6).add(new THREE.ConeGeometry(0.42, 0.3, 12), '#4a4d58', x, y + 0.62, z).tube('#4a4d58', 0.4, 0.4, 0.1, x, y - 0.48, z, null, 12);
    for (let i = 0; i < 4; i++) metal.tube('#4a4d58', 0.025, 0.025, 0.95, x + Math.cos(i * 1.57 + 0.78) * 0.34, y, z + Math.sin(i * 1.57 + 0.78) * 0.34, null, 5);
    glow.tube('#ffb950', 0.27, 0.3, 0.85, x, y, z, null, 14);
  }
  for (const [x, z, s] of [[-17.4, -4, 1.3], [-16.6, -2.7, 0.9], [16.8, -4.3, 1.2], [18, -3, 0.95]]) { k.as(BOARDS).box('#a8743f', s, s, s, x, 0.3 + s / 2, z, { ry: x }).as(PLAIN); for (const a of [-1, 1]) k.box('#6f4a2c', s * 1.05, s * 0.12, s * 1.05, x, 0.3 + s / 2 + a * s * 0.43, z, { ry: x }); }
  const lamps = glow.mesh(new THREE.MeshBasicMaterial({ color: C('#ffd18a').multiplyScalar(2.6) }), false), g = new THREE.Group();
  g.add(k.mesh(rough), metal.mesh(steel), lamps); return g;
}
const LANTERNS = [[-12.4, 7.4, -1.6], [12.4, 7.4, -1.6]];
function buildShaft() { // daylight from a hole in the roof
  const m = new THREE.ShaderMaterial({ uniforms: { uNoise: { value: noise }, uTime: U.time }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 v; uniform sampler2D uNoise; uniform float uTime; void main() { float x = (v.x - 0.5) / mix(0.5, 0.2, v.y), s = texture2D(uNoise, vec2(x * 0.24 + uTime * 0.004, 0.3)).r, d = texture2D(uNoise, vec2(x * 0.3, v.y * 0.5 + uTime * 0.012)).r; gl_FragColor = vec4(vec3(0.5, 0.62, 1.0) * smoothstep(1.0, 0.35, abs(x)) * smoothstep(0.0, 0.35, v.y) * (0.25 + s * s * 1.5) * (0.6 + d * 0.6) * 0.34, 1.0); }` });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(15, 21), m); p.position.set(-3.5, 9, -6.2); p.rotation.z = -0.3; p.renderOrder = 4; return p;
}

/* ----- Rocks that come apart. The whole rock is cut into pieces before anyone touches it. ----- */
const grain = (p) => p.multiplyScalar(1 + 0.035 * (Math.sin(p.x * 5.1 + 1) + Math.sin(p.y * 4.7 + p.z * 3) + Math.sin(p.z * 5.9 + p.x * 2))); // the same for every piece, so they fit
function rockGeometry(list, whole, colour, tone, middle) {
  const pos = [], nor = [], col = [], surf = [], c = C('#fff'), pale = C('#efe6f2'), gem = C(colour);
  list.forEach(({ n, poly, outer }) => {
    const mid = poly.reduce((a, b) => a.add(b), V(0, 0, 0)).divideScalar(poly.length), cut = (A, B, D, l) => {
      if (l) { const ab = A.clone().lerp(B, 0.5), bd = B.clone().lerp(D, 0.5), da = D.clone().lerp(A, 0.5); for (const t of [[A, ab, da], [ab, B, bd], [da, bd, D], [ab, bd, da]]) cut(...t, l - 1); return; }
      for (const q of [A, B, D]) {
        const far = q.length(), p = grain(q.clone()).sub(middle), m = outer ? n.clone().lerp(q.clone().normalize(), 0.5).normalize() : n;
        pos.push(p.x, p.y, p.z); nor.push(m.x, m.y, m.z); surf.push(outer ? CAVE : PLAIN);
        if (outer) c.copy(tone).multiplyScalar(0.9 + 0.2 * hash(Math.round(q.y * 3) + 0.3)); else c.copy(gem).lerp(pale, far < 0.42 ? 0.12 : far < 0.52 ? 0.8 : far < 0.62 ? 0.35 : 0.75).lerp(tone, ease((far - 0.66) / 0.2)); // rings of crystal round the stone
        col.push(c.r, c.g, c.b);
      }
    };
    for (let i = 0; i < poly.length; i++) cut(mid, poly[i], poly[(i + 1) % poly.length], 2);
  });
  const g = new THREE.BufferGeometry(); for (const [name, a, k] of [['position', pos, 3], ['normal', nor, 3], ['color', col, 3], ['surf', surf, 1]]) g.setAttribute(name, new THREE.Float32BufferAttribute(a, k));
  return g;
}
// The cracks of a rock that was answered wrong: one down the front with branches, as x and y from the middle of the front to its edge.
const CRACK = [[0.05, 1.1, 0.16, 0.6, -0.1, 0.24, 0.13, -0.18, -0.06, -0.55, 0.1, -1], [0.16, 0.6, 0.5, 0.68, 0.74, 0.42, 1.05, 0.5], [-0.1, 0.24, -0.45, 0.12, -0.62, -0.22, -1, -0.3], [0.13, -0.18, 0.46, -0.34, 0.62, -0.75], [-0.45, 0.12, -0.72, 0.5]];
// planes: the sides of the rock. turn: how far it stands turned round. thick, out: how wide the line is and how far it stands out.
function crackGeometry(planes, turn, seed, thick, out, lines = CRACK) {
  const parts = [], way = seed % 2 ? 1 : -1, at = (x, y) => { // that point on the surface
    const a = way * x * 1.15 - turn, e = y * 0.95 + 0.1, d = V(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e));
    return grain(d.multiplyScalar(Math.min(...planes.map(([p, q, r, far]) => { const c = d.x * p + d.y * q + d.z * r; return c > 0 ? far / c : 9; })) + out));
  };
  lines.forEach((line, n) => {
    for (let i = 0; i < line.length - 2; i += 2) for (let k = 0; k < 3; k++) { // crooked between its points
      const [a, b] = [k, k + 1].map((j) => { const u = j / 3, off = j % 3 ? (hash(seed + n * 5 + i * 3 + j) - 0.5) * 0.14 : 0; return at(line[i] + (line[i + 2] - line[i]) * u + off, line[i + 1] + (line[i + 3] - line[i + 1]) * u + off); });
      const w = thick * (n ? 0.75 : 1), g = new THREE.CylinderGeometry(w, w, a.distanceTo(b) + w, 5, 1); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()));
      a.lerp(b, 0.5); g.translate(a.x, a.y, a.z); parts.push(g);
    }
  });
  return mergeGeometries(parts);
}
const seams = (list) => list.map(([colour, k, thick, out]) => ({ thick, out, m: new THREE.MeshBasicMaterial({ color: C(colour).multiplyScalar(k), fog: false }) }));
const CRACKS = seams([['#3a1408', 1, 0.062, -0.02], ['#ff9a1e', 1.7, 0.036, 0.02], ['#ffe08a', 2.4, 0.017, 0.045]]), DARK = seams([['#160a0c', 1, 0.046, 0.004]]);
const halo = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), f = g.createRadialGradient(32, 32, 0, 32, 32, 32); f.addColorStop(0, '#fff'); f.addColorStop(0.3, 'rgba(255,255,255,.45)'); f.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = f; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const rays = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.translate(64, 64); for (const [a, l] of [[0, 62], [Math.PI / 2, 62], [Math.PI / 4, 26], [-Math.PI / 4, 26]]) { g.save(); g.rotate(a); const f = g.createLinearGradient(-l, 0, l, 0); f.addColorStop(0, 'rgba(255,255,255,0)'); f.addColorStop(0.5, '#fff'); f.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = f; g.beginPath(); g.moveTo(-l, 0); g.lineTo(0, -2.6); g.lineTo(l, 0); g.lineTo(0, 2.6); g.fill(); g.restore(); } return new THREE.CanvasTexture(c); })();
const glint = (map, colour, k = 1, front = true) => new THREE.Sprite(new THREE.SpriteMaterial({ map, color: C(colour).multiplyScalar(k), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: !front, fog: false }));

const marksOf = (v) => (v.glowing ? 'glow' : v.cracked ? 'dark' : '');
export function buildRock(seed, size, colour) {
  const h = (n) => hash(seed * 7.13 + n * 1.31), tone = C(['#8d8390', '#7c7689', '#94857f'][seed % 3]), group = new THREE.Group(), body = new THREE.Group(), pieces = [], N = 8 + size;
  const planes = Array.from({ length: 17 }, (_, i) => { const y = 1 - ((i + 0.5) / 17) * 2, a = i * 2.39996 + seed, r = Math.sqrt(1 - y * y), n = V(Math.cos(a) * r + (h(i) - 0.5) * 0.4, y + (h(i + 20) - 0.5) * 0.3, Math.sin(a) * r + (h(i + 40) - 0.5) * 0.4).normalize(); return [n.x, n.y, n.z, 0.8 + h(i + 60) * 0.2]; });
  const seeds = Array.from({ length: N }, (_, i) => { const y = 1 - ((i + 0.5) / N) * 2, a = i * 2.39996 + seed * 2, r = Math.sqrt(1 - y * y), k = 0.45 + h(i + 80) * 0.25; return V(Math.cos(a) * r * k, y * k, Math.sin(a) * r * k); });
  seeds.forEach((s, i) => {
    const between = seeds.filter((_, j) => j !== i).map((o) => { const n = o.clone().sub(s), l = n.length(), m = o.clone().add(s).multiplyScalar(0.5); n.divideScalar(l); return [n.x, n.y, n.z, n.dot(m)]; });
    const all = [...planes, ...between], list = all.map((p, j) => ({ p, j })), found = faces(all).map((f) => ({ ...f, outer: list.some(({ p, j }) => j < planes.length && p[0] === f.n.x && p[1] === f.n.y && p[2] === f.n.z) }));
    if (!found.length) return;
    const middle = s.clone(), m = new THREE.Mesh(rockGeometry(found, planes, colour, tone, middle), rough); m.position.copy(middle); m.castShadow = m.receiveShadow = true; body.add(m);
    pieces.push({ m, home: middle.clone(), out: middle.clone().normalize(), v: V(0, 0, 0), w: V(0, 0, 0) });
  });
  const R = [1.05, 1.42, 1.85][size]; body.scale.set(R * 1.1, R, R); body.rotation.y = h(90) * 6;
  // Crystals poking out, so the colour of the stone inside can be seen
  const k = new Kit(), tip = solid(crystal(0.3, 1.3, seed)), spots = [];
  for (let i = 0; i < 6 + size * 3; i++) { const a = (h(i + 100) - 0.5) * 2.4, e = h(i + 130) * 1.3 - 0.15, n = V(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)), s = 0.17 + h(i + 160) * 0.17; k.add(tip, C(colour).lerp(C('#ffffff'), 0.15), n.x * R * 1.02, n.y * R * 0.9, n.z * R * 0.92, { s: s * (0.8 + size * 0.25), rx: Math.PI / 2 - Math.asin(n.y) + (h(i) - 0.5) * 0.4, ry: Math.atan2(n.x, n.z), rz: (h(i + 9) - 0.5) * 0.5 }); spots.push(n.multiplyScalar(R * 1.12)); }
  const tips = k.mesh(lit), core = glint(halo, colour, 2.2, false), star = glint(rays, '#ffffff', 1.6); core.scale.setScalar(0); star.scale.setScalar(0);
  group.add(body, tips, core, star);
  let open = 0, want = 0, broken = -1, shudder = 0, cracks = [], look = '';
  return {
    group, R, crack() { want = 1; }, shake() { shudder = 0.45; }, get gone() { return broken > 1.5; },
    // Dark after a mistake. They glow, with more branches, when an old mistake is waiting in this rock.
    marks(now) {
      if (now === look) return; look = now;
      cracks.forEach((c) => { body.remove(c); c.geometry.dispose(); }); cracks = (now === 'glow' ? CRACKS : now ? DARK : []).map(({ thick, out, m }) => new THREE.Mesh(crackGeometry(planes, body.rotation.y, seed, thick, out, now === 'glow' ? CRACK : CRACK.slice(0, 3)), m));
      if (cracks.length) body.add(...cracks);
    },
    burst() {
      broken = 0; tips.visible = star.visible = false; for (const c of cracks) c.visible = false;
      pieces.forEach((p, i) => { const o = p.out.clone().applyEuler(body.rotation); p.v.set(o.x * (5 + h(i) * 5), 3.5 + o.y * 4 + h(i + 3) * 4, o.z * 5 + 1.5).applyEuler(new THREE.Euler(0, -body.rotation.y, 0)).divideScalar(R); p.w.set(h(i + 5) * 12 - 6, h(i + 7) * 12 - 6, h(i + 11) * 12 - 6); });
    },
    tick(dt, time, calm) {
      open += (want - open) * Math.min(1, dt * 14); shudder = Math.max(0, shudder - dt);
      body.position.x = tips.position.x = calm ? 0 : Math.sin(time * 70) * shudder * 0.12;
      const t = (time * 0.45 + seed * 0.37) % 1, s = spots[Math.floor(time * 0.45 + seed * 0.37) % spots.length]; star.position.copy(s); star.scale.setScalar(calm ? 0 : Math.sin(Math.min(1, t * 2.6) * Math.PI) * 0.75 * R); star.material.rotation = t;
      if (broken < 0) { for (const p of pieces) p.m.position.copy(p.home).addScaledVector(p.out, open * 0.1); core.scale.setScalar(R * 2.4 * open); return; }
      broken += dt; core.scale.setScalar(R * (3 + broken * 12) * Math.max(0, 1 - broken * 2.4));
      const small = Math.max(0.001, Math.min(1, (1.45 - broken) / 0.5));
      for (const p of pieces) {
        if (calm) { p.m.position.copy(p.home).addScaledVector(p.out, 0.1); p.m.scale.setScalar(small); continue; }
        p.v.y -= (20 / R) * dt; p.m.position.addScaledVector(p.v, dt); p.m.rotation.x += p.w.x * dt; p.m.rotation.y += p.w.y * dt; p.m.rotation.z += p.w.z * dt; p.m.scale.setScalar(small);
        if (p.m.position.y < -0.75 && p.v.y < 0) { p.m.position.y = -0.75; p.v.y *= -0.35; p.v.x *= 0.6; p.v.z *= 0.6; p.w.multiplyScalar(0.5); }
      }
    },
    dispose() { for (const o of [...pieces.map((p) => p.m), ...cracks]) o.geometry.dispose(); tips.geometry.dispose(); core.material.dispose(); star.material.dispose(); },
  };
}

function buildPick() {
  const g = new THREE.Group(), w = new Kit().as(BARK).tube('#a9743f', 0.075, 0.1, 2.7, 0, 1.35, 0, null, 12), m = new Kit(), arc = new THREE.TorusGeometry(1.5, 0.12, 8, 26, 1.5); arc.rotateZ(Math.PI / 2 - 0.75);
  m.add(arc, '#aeb6c4', 0, 1.15, 0, { sz: 1.3 }).box('#7b8494', 0.32, 0.34, 0.34, 0, 2.62, 0);
  g.add(w.mesh(matte), m.mesh(steel)); return g;
}
function buildCart() {
  const g = new THREE.Group(), k = new Kit(), m = new Kit(), wheels = [], side = new THREE.Shape([[-1.25, 0], [1.25, 0], [1.62, 1.25], [-1.62, 1.25]].map(([a, b]) => new THREE.Vector2(a, b)));
  for (const z of [-0.95, 0.83]) k.as(BOARDS).add(new THREE.ExtrudeGeometry(side, { depth: 0.12, bevelEnabled: false }), '#9c6b3f', 0, 0.75, z);
  for (const a of [-1, 1]) k.box('#8d5f38', 0.12, 1.3, 1.8, a * 1.44, 1.38, 0, { rz: -a * 0.29 });
  k.box('#5e4330', 2.5, 0.12, 1.8, 0, 0.78, 0);
  for (const z of [-0.98, 0.98]) { m.box('#6a7180', 3.36, 0.13, 0.1, 0, 1.98, z).box('#6a7180', 2.6, 0.13, 0.1, 0, 0.8, z); for (const a of [-1, 0, 1]) { m.box('#6a7180', 0.12, 1.24, 0.09, a * 1.22, 1.38, z, { rz: -a * 0.2 }); for (const y of [1, 1.4, 1.8]) m.ball('#b8c0ce', 0.045, a * (0.98 + y * 0.18), y, z + Math.sign(z) * 0.06, {}, 1); } }
  for (const a of [-1, 1]) m.box('#6a7180', 0.1, 0.13, 2.05, a * 1.64, 1.98, 0);
  m.box('#454a56', 2.7, 0.2, 1.2, 0, 0.62, 0); g.add(k.mesh(matte), m.mesh(steel));
  for (const x of [-0.85, 0.85]) for (const z of [-0.8, 0.8]) { const w = new Kit().tube('#565d6b', 0.4, 0.4, 0.14, 0, 0, 0, 'z', 20).tube('#8e97a6', 0.27, 0.27, 0.17, 0, 0, 0, 'z', 16); for (let i = 0; i < 3; i++) w.box('#565d6b', 0.56, 0.08, 0.19, 0, 0, 0, { rz: (i * Math.PI) / 3 }); const o = w.mesh(steel); o.position.set(x, 0.4, z); g.add(o); wheels.push(o); }
  g.userData.wheels = wheels; return g;
}

/* ----- Everything together ----- */
export function buildMine(puff, glow) {
  const group = new THREE.Group(), cart = buildCart(), pick = buildPick(), miner = buildPerson(3, '#e0a92e', '#c9822f', '#c98e66'), shell = buildShell(), lamps = LANTERNS.map(([x, y, z]) => { const l = new THREE.PointLight('#ffb057', 70, 34, 1.5); l.position.set(x * 0.9, y - 0.2, z + 1.6); return l; });
  const heap = new THREE.Group(), plinth = new Kit().as(CAVE).tube('#8b8296', 1.15, 1.3, 0.5, 0, 0.45, 0, null, 40).tube('#9a91a6', 0.95, 1.05, 0.9, 0, 1.1, 0, null, 40).as(PLAIN).tube('#e2b04a', 1.0, 1.0, 0.08, 0, 1.56, 0, null, 40).mesh(surfaced({ roughness: 0.4 }));
  group.add(shell, buildCrystals(), buildTimber(), buildShaft(), cart, pick, miner, plinth, ...lamps); for (const l of lamps) { const h = glint(halo, '#ff9a3c', 0.5); h.position.copy(l.position); h.scale.setScalar(9); group.add(h); } cart.add(heap); heap.position.y = 1.78;
  const stars = Array.from({ length: 4 }, () => { const s = glint(rays, '#ffffff', 2.2); s.renderOrder = 7; s.scale.setScalar(0); group.add(s); return s; });
  const marks = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.5), new THREE.MeshBasicMaterial({ map: halo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); m.rotation.x = -Math.PI / 2; m.visible = false; group.add(m); return m; });

  const M = { mode: '', rocks: [], going: [], at: -1, swing: -1, then: null, out: null, gap: 5, game: null, items: new Map(), bag: 0, seen: null, spin: 0, tip: 0, push: 0, held: false, tx: 0 };
  const add = (id, bright, s) => { const g = buildGem(id, bright); g.scale.setScalar(s); group.add(g); return g; };
  const drop = (o) => { group.remove(o); };
  function empty() {
    for (const r of [...M.rocks, ...M.going]) if (r) { drop(r.group); r.dispose(); }
    if (M.out) drop(M.out.g); if (M.seen) { drop(M.seen.group); M.seen.dispose?.(); }
    for (const o of M.items.values()) drop(o.g); M.items.clear(); heap.clear();
    Object.assign(M, { rocks: [], going: [], at: -1, swing: -1, then: null, out: null, game: null, bag: 0, seen: null }); glow.intensity = 0;
  }
  const SPOT = (i) => (i - 1) * M.gap + [0.2, -0.1, 0][i];
  function pour(id, n) { // a stone dropped into the cart
    if (n >= 26) return; const g = buildGem(id), a = n * 2.4, r = Math.sqrt((n % 9) / 9); g.scale.setScalar(0.36); g.position.set(Math.cos(a) * r * 1.1, Math.floor(n / 9) * 0.3 + hash(n) * 0.15, Math.sin(a) * r * 0.6); g.userData.turn(n * 1.7); g.rotation.z = hash(n) * 2 - 1; heap.add(g);
  }

  return {
    group, get mode() { return M.mode; }, get focus() { return M.at < 0 ? null : { x: SPOT(M.at), out: !!M.out }; },
    enter(mode) { empty(); M.mode = mode; cart.visible = mode !== 'show'; miner.visible = mode === 'wall'; pick.visible = false; plinth.visible = mode === 'show'; marks.forEach((m) => { m.visible = false; }); stars.forEach((s) => s.scale.setScalar(0)); },
    // The three rocks. A rock that was opened is replaced; the others stay as they are.
    wall(list) {
      if (M.then) { M.then(); M.then = null; } // a slow device may not have shown the blow yet
      list.forEach((v, i) => {
        if (M.rocks[i]?.id === v.id) return M.rocks[i].marks(marksOf(v));
        const r = buildRock(v.id * 3 + v.size, v.size, v.gem.colour); r.id = v.id; r.gem = v.gem; r.rise = M.rocks[i] === undefined && !M.going.length ? 1 : 0; if (M.rocks[i]) M.going.push(M.rocks[i]); M.rocks[i] = r; r.marks(marksOf(v)); group.add(r.group);
      });
    },
    choose(i) { if (M.then) { M.then(); M.then = null; } M.at = i; pick.visible = i >= 0; M.swing = -1; if (M.out) { M.out.leave = 0; } },
    strike(bright) { // bright: true or false for the stone that comes out, null when the rock holds
      M.swing = 0; const r = M.rocks[M.at]; if (bright !== null) r.crack();
      M.then = () => {
        const x = SPOT(M.at), y = 0.2 + r.R * 0.9;
        if (bright === null) { r.shake(); for (let i = 0; i < 5; i++) puff(x + r.R * 0.5, y + 0.4, -2.2, 0.35, hash(i) * 8 - 2, 2, 3); return; }
        r.burst(); M.out = { g: add(r.gem.id, bright, 0.2), t: 0, x, y, leave: -1, bright, id: r.gem.id }; glow.color.set(r.gem.colour);
        for (let i = 0; i < 14; i++) puff(x + hash(i) * 2 - 1, y * 0.7 + hash(i + 3), -2.6, 0.9, hash(i + 5) * 12 - 6, hash(i + 7) * 5, hash(i + 9) * 6 - 2);
      };
    },
    run(game) { M.game = game; heap.clear(); M.bag = 0; },
    // One stone up close, to turn by hand. Not found yet: its rock, still shut.
    show(gem, bright) { if (M.seen) { drop(M.seen.group); M.seen.dispose?.(); } if (bright === null) { const r = buildRock(gem.size * 5 + gem.name.length, gem.size, gem.colour); r.group.scale.setScalar(1.35 / r.R); M.seen = r; } else { const g = buildGem(gem.id, bright); g.scale.setScalar(1.42); M.seen = { group: g, gem: true, bright }; } M.seen.group.position.set(0, 3.55, -2.6); plinth.position.z = -2.6; group.add(M.seen.group); M.seen.group.scale.multiplyScalar(0.6); M.seen.full = M.seen.group.scale.x / 0.6; M.spin = 0.4; M.tip = 0; M.push = 0; glow.color.set(gem.colour); },
    drag(dx, dy, held) { M.held = held; M.spin += dx; M.push = dx * 30; M.tip = Math.max(-0.7, Math.min(0.7, M.tip + dy)); },
    tick(dt, time, calm, wide) {
      let cast = 0; const from = GEMLIGHT.uGemAt.value;
      lamps.forEach((l, i) => { l.intensity = 74 * (calm ? 1 : 1 + 0.07 * Math.sin(time * 9 + i * 4) * Math.sin(time * 5.3 + i) + 0.04 * Math.sin(time * 23 + i)); });
      M.gap = Math.min(7.6, Math.max(4.3, wide * 0.26));
      let sparkle = null;
      if (M.mode === 'wall') {
        M.rocks.forEach((r, i) => { r.rise = Math.min(1, r.rise + dt * 2.4); const s = ease(r.rise); r.group.position.set(SPOT(i), 0.15 + r.R * 0.88 - (1 - s) * r.R * 2, -3.2); r.tick(dt, time, calm); });
        M.going = M.going.filter((r) => { r.tick(dt, time, calm); if (r.gone) { drop(r.group); r.dispose(); } return !r.gone; });
        cart.position.set(-M.gap - 5.7, 0.46, 0); miner.position.set(-M.gap - 3.3, 0.15, -2.6); miner.rotation.y = 0.5; miner.position.y = 0.15 + (calm ? 0 : Math.abs(Math.sin(time * 1.6)) * 0.03);
        const r = M.rocks[M.at];
        if (r && pick.visible) { // raised, down, and a bounce back
          if (M.swing >= 0) M.swing += dt; const t = M.swing, a = t < 0 ? -0.75 + (calm ? 0 : Math.sin(time * 2.2) * 0.05) : t < 0.13 ? -0.75 - Math.sin(t / 0.13 * Math.PI * 0.5) * 0.3 + (t / 0.13) ** 2 * 1.9 : 0.85 - ease((t - 0.13) / 0.4) * 1.6;
          pick.position.set(SPOT(M.at) + r.R * 0.95 + 1.5, 0.25 + r.R * 0.45, -0.9); pick.rotation.set(0, 0.25, a); pick.scale.setScalar(0.85);
          if (t >= 0.13 && M.then) { M.then(); M.then = null; }
          if (M.out) pick.visible = false;
        }
        if (M.out) {
          const o = M.out; o.t += dt; const u = ease(o.t / 0.4), x = o.x, y = o.y + u * (3.5 - o.y) + (calm ? 0 : Math.sin(time * 2) * 0.06); let s = 0.2 + u * 1.12;
          o.g.userData.turn(calm ? 0.4 : 0.4 + o.t * 1.9, 0); o.g.position.set(x, y, -3.2 + u * 3.2);
          if (o.leave >= 0) { o.leave += dt; const v = Math.min(1, o.leave / 0.45), e = v * v; s *= 1 - e * 0.7; o.g.position.set(x + (cart.position.x - x) * v, y + Math.sin(v * Math.PI) * 1.6 - e * 1.6, 0); if (v >= 1) { drop(o.g); pour(o.id, M.bag++); M.out = null; } }
          o.g.scale.setScalar(s); glow.position.set(o.g.position.x, o.g.position.y, 1.6); glow.intensity = 16 * u * (1 - Math.max(0, o.leave) * 2); if (o.leave < 0) cast = u * (o.bright ? 1.5 : 0.9), from.copy(o.g.position), GEMLIGHT.uGemTurn.value = o.t * 0.9, sparkle = { p: o.g.position, r: 1.15, k: (o.bright ? 1.5 : 0.75) * u };
        } else if (r) { glow.color.set(r.gem.colour); glow.position.set(SPOT(M.at), 2.4, 0.4); glow.intensity += (7 - glow.intensity) * Math.min(1, dt * 6); } else glow.intensity *= Math.exp(-dt * 6);
      } else if (M.mode === 'cart' && M.game) {
        const g = M.game; cart.position.set(g.x, 0.46, 0); cart.rotation.z = calm ? 0 : Math.max(-0.09, Math.min(0.09, -g.vx * 0.006)) + Math.sin(g.bump * 45) * g.bump * 0.2; for (const w of cart.userData.wheels) w.rotation.z = -g.x / 0.4;
        while (heap.children.length > g.bag.length) heap.remove(heap.children[heap.children.length - 1]);
        while (heap.children.length < Math.min(26, g.bag.length)) pour(g.bag[heap.children.length], heap.children.length);
        let n = 0;
        for (const it of g.items) {
          let o = M.items.get(it); const live = !it.gone && it.y < 12.5 && (it.hit < 0.35 || !it.hit);
          if (!live) { if (o) { if (it.gone) for (let i = 0; i < 2; i++) puff(it.x, 2.4, 0.4, 0.28, hash(i + time) * 6 - 3, 3, 1); drop(o.g); M.items.delete(it); } continue; }
          if (!o) { let m; if (it.what === 'gem') m = add(it.id, true, 0.82); else { m = new THREE.Mesh(boulder, rough); m.castShadow = true; m.scale.setScalar(0.85); group.add(m); } o = { g: m, s: m.scale.x }; M.items.set(it, o); for (let i = 0; i < 3; i++) puff(it.x + hash(i) - 0.5, 12, 0, 0.5, 0, -2); }
          o.g.position.set(it.x + (it.hit && it.what === 'rock' ? it.hit * 6 : 0), it.y + 0.7, 0); if (it.what === 'gem') { o.g.userData.turn(it.spin + (calm ? 0 : time * 2.2)); } else o.g.rotation.set(time * 1.3 + it.spin, it.spin, time * 0.9);
          o.g.scale.setScalar(o.s * (1 - Math.min(1, it.hit / 0.35)));
          if (!it.hit && n < marks.length) { const m = marks[n++], u = 1 - it.y / 12.5; m.visible = true; m.position.set(it.x, 0.52, 0.2); m.scale.setScalar(1.5 - u * 0.6); m.material.color.set(it.what === 'gem' ? COLOUR[it.id] : '#ff4030').multiplyScalar(0.25 + u * 0.8); }
        }
        for (; n < marks.length; n++) marks[n].visible = false;
        glow.intensity = 0;
      } else if (M.mode === 'show' && M.seen) {
        const o = M.seen; if (!M.held) { M.push += (0.5 - M.push) * Math.min(1, dt * 1.6); M.spin += M.push * dt * (calm ? 0 : 1); M.tip *= Math.exp(-dt * 0.8); }
        const s = o.group.scale.x; o.group.scale.setScalar(s + (o.full - s) * Math.min(1, dt * 8)); o.group.position.y = 3.55 + (calm ? 0 : Math.sin(time * 1.3) * 0.07);
        if (o.gem) { const g = o.group.userData; g.turn(M.spin, M.tip); if (g.flat) o.group.rotation.y = M.held || Math.abs(M.push - 0.5) > 0.6 ? M.spin : (M.tx = Math.sin(M.spin) * 0.6); sparkle = { p: o.group.position, r: 1.35, k: o.bright ? 1.5 : 0.8 }; } else { o.group.rotation.y = M.spin; o.tick(dt, time, calm); }
        glow.position.set(0, 2.2, 0); glow.intensity = 9;
        if (o.gem) { cast = o.bright ? 1.5 : 0.9; from.copy(o.group.position); GEMLIGHT.uGemTurn.value = M.spin * 0.5; }
      }
      const gc = GEMLIGHT.uGemC.value; if (cast) gc.copy(glow.color).multiplyScalar(cast); else gc.multiplyScalar(Math.exp(-dt * 6));
      stars.forEach((s, i) => { // twinkles, more of them on a shining stone
        if (!sparkle || calm) { s.scale.setScalar(0); return; }
        const t = time * (0.55 + i * 0.13) + i * 0.31, k = Math.floor(t), f = t - k, a = hash(k * 3.1 + i) * 6.28, r = sparkle.r * (0.35 + 0.5 * hash(k + i * 7)); s.position.set(sparkle.p.x + Math.cos(a) * r, sparkle.p.y + Math.sin(a) * r * 0.8, sparkle.p.z + 1.2); s.scale.setScalar((i > 1 && sparkle.k < 1 ? 0 : 1.3) * sparkle.k * Math.sin(Math.min(1, f * 1.8) * Math.PI)); s.material.rotation = f * 0.8;
      });
    },
    colours(list) { list.forEach((g) => { COLOUR[g.id] = g.colour; }); },
  };
}
const COLOUR = {}, boulder = stone(5, 3); boulder.setAttribute('surf', new THREE.BufferAttribute(new Float32Array(boulder.attributes.position.count).fill(CAVE), 1));
{ const c = C('#8a8292'), a = new Float32Array(boulder.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) a.set([c.r, c.g, c.b], i); boulder.setAttribute('color', new THREE.BufferAttribute(a, 3)); }
