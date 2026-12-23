/* Living things and weather: ground, grass, flowers, trees, rocks, sea, sky, steam. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { hash } from './kit.js';
import { U, noise, leaves, needles, surfaced, ROCK } from './look.js';

export const LEN = 240, CHUNK = 30;
const C = (c) => new THREE.Color(c);
// Grass, leaves and soil cover most of the picture, so they use the cheapest light model.
// This gives them the light of the open sky, which costly materials read from a picture of it.
const AIR = '\nuniform vec3 uHighAir, uLowAir;\n';
const air = (s, extra = '') => { s.uniforms.uHighAir = U.high; s.uniforms.uLowAir = U.low; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + AIR).replace('#include <emissivemap_fragment>', `totalEmissiveRadiance += diffuseColor.rgb * mix(uLowAir, uHighAir, 0.5 + 0.5 * (normal.x * viewMatrix[1][0] + normal.y * viewMatrix[1][1] + normal.z * viewMatrix[1][2]));${extra}`); };

/* ----- Ground ----- */
// The same colour is worked out for the soil and for the roots of the grass, so they blend.
const SOIL = /* glsl */`uniform sampler2D uNoise; uniform vec3 uA, uB, uC, uHigh;
  vec3 soil(vec3 p) { float n = texture2D(uNoise, p.xz / 60.0).r, m = texture2D(uNoise, p.xz / 24.0 + 0.3).r;
    vec3 c = mix(uA, uB, smoothstep(0.3, 0.7, n)); c = mix(c, uC, smoothstep(0.55, 0.85, m) * 0.55); return mix(c, uHigh, smoothstep(1.5, 7.0, p.y) * 0.85); }`;
const soilUniforms = (p) => ({ uNoise: { value: noise }, uA: { value: C(p.ground[0]) }, uB: { value: C(p.ground[1]) }, uC: { value: C(p.dry) }, uHigh: { value: C(p.high[0]) } });

export function buildGround(p) {
  const cols = 240, rows = 90, pos = [], nor = [], index = [], e = 0.4;
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) {
    const x = (i / cols) * LEN, z = 34 - 124 * (j / rows) ** 1.15, h = (a, b) => p.height(a, b);
    pos.push(x, h(x, z), z);
    const n = new THREE.Vector3(h(x - e, z) - h(x + e, z), 2 * e, h(x, z - e) - h(x, z + e)).normalize(); nor.push(n.x, n.y, n.z);
    if (i < cols && j < rows) { const a = j * (cols + 1) + i, b = a + 1, c = a + cols + 1; index.push(a, b, c, b, c + 1, c); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(index);
  const m = new THREE.MeshLambertMaterial();
  m.onBeforeCompile = (s) => {
    air(s);
    Object.assign(s.uniforms, soilUniforms(p), { uBed: { value: C(p.ballast) }, uRock: { value: C(p.rock || '#7d7a78') }, uSnow: { value: p.snow || 999 }, uWet: { value: p.sea ? 1 : 0 } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLP, vLN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLP = position; vLN = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLP, vLN; uniform vec3 uBed, uRock; uniform float uSnow, uWet;\n' + SOIL)
      .replace('#include <color_fragment>', /* glsl */`
        vec4 fine = texture2D(uNoise, vLP.xz / 6.0), mid = texture2D(uNoise, vLP.xz / 20.0), side = texture2D(uNoise, vec2(vLP.x / 15.0, vLP.y / 9.0));
        vec3 g0 = soil(vLP) * (0.82 + 0.36 * fine.g); float wetness = 0.0;
        float steep = smoothstep(0.86, 0.66, vLN.y + (mid.g - 0.5) * 0.22); g0 = mix(g0, uRock * (0.55 + 0.8 * side.g), steep);
        float snow = smoothstep(uSnow - 1.0, uSnow + 1.5, vLP.y + (mid.r - 0.5) * 9.0) * smoothstep(0.42, 0.66, vLN.y + (side.g - 0.5) * 0.25); g0 = mix(g0, vec3(0.86, 0.9, 0.98), snow);
        g0 = mix(g0, uBed * (0.6 + 0.6 * fine.g), smoothstep(3.0, 2.0, abs(vLP.z) + (fine.g - 0.5) * 1.6));
        if (uWet > 0.5) { wetness = smoothstep(-0.5, -1.7, vLP.y + (mid.r - 0.5) * 0.5); g0 *= mix(vec3(1.0), vec3(0.6, 0.56, 0.5), wetness); }
        diffuseColor.rgb = g0;`)
      .replace('#include <normal_fragment_maps>', `vec2 tilt = (fine.ba - 0.5) * (0.55 - 0.35 * snow) + (mid.ba - 0.5) * 0.5 + (side.ba - 0.5) * steep * 1.4;
        normal = normalize(normal + (viewMatrix * vec4(tilt.x, 0.0, tilt.y, 0.0)).xyz);`);
  };
  m.customProgramCacheKey = () => 'ground';
  const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; return mesh;
}

/* ----- Grass ----- */
function tuft(blades, bend) {
  const pos = [], up = [], index = [];
  for (let b = 0; b < blades; b++) {
    const a = hash(b * 3.1) * 6.28, r = hash(b * 7.7) * 0.2, x = Math.cos(a) * r, z = Math.sin(a) * r, h = 0.6 + hash(b * 5.3) * 0.55, w = 0.032 + hash(b) * 0.02, f = hash(b * 9.3) * 6.28, lean = (0.12 + hash(b * 2.9) * 0.34) * h, o = pos.length / 3;
    for (let s = 0; s <= bend; s++) { const u = s / bend, ww = w * (1 - u ** 1.6), l = lean * u * u; for (const k of s === bend ? [0] : [-1, 1]) { pos.push(x + Math.cos(f) * ww * k - Math.sin(f) * l, h * u, z + Math.sin(f) * ww * k + Math.cos(f) * l); up.push(u); } }
    for (let s = 0; s < bend; s++) { const i = o + s * 2; index.push(i, i + 1, i + 2); if (s < bend - 1) index.push(i + 1, i + 3, i + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('up', new THREE.Float32BufferAttribute(up, 1)); g.setAttribute('normal', new THREE.Float32BufferAttribute(up.flatMap(() => [0, 1, 0]), 3)); g.setIndex(index); return g;
}
const NEAR = tuft(6, 3), FAR = tuft(5, 1);
function bloom() { // a stalk with five petals facing up and forward
  const pos = [], up = [], tint = [], index = [];
  const v = (x, y, z, u, t) => { pos.push(x, y, z); up.push(u); tint.push(t); return pos.length / 3 - 1; };
  const a = v(-0.012, 0, 0, 0, 0), b = v(0.012, 0, 0, 0, 0), c = v(0, 0.7, 0, 0.8, 0); index.push(a, b, c);
  const o = v(0, 0.71, 0.02, 1, 2);
  for (let i = 0; i < 5; i++) { const p = (q, r) => { const t = (i + q) * 1.2566; return v(Math.cos(t) * r, 0.71 + Math.sin(t) * r * 0.62, 0.03 - Math.sin(t) * r * 0.75, 1, 1); }; const l = p(-0.42, 0.1), m = p(0, 0.15), n = p(0.42, 0.1); index.push(o, l, m, o, m, n); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('up', new THREE.Float32BufferAttribute(up, 1)); g.setAttribute('normal', new THREE.Float32BufferAttribute(up.flatMap(() => [0, 1, 0]), 3)); g.setAttribute('tint', new THREE.Float32BufferAttribute(tint, 1)); g.setIndex(index); return g;
}
const FLOWER = bloom();

function bladeMaterial(p, flower) {
  const m = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    air(s);
    Object.assign(s.uniforms, soilUniforms(p), { uTime: U.time, uTip: { value: C(p.tip || '#b7c96a') }, uDim: { value: p.night ? 0.75 : 1 } });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
        attribute float up; attribute vec4 spot; attribute vec4 dye; ${flower ? 'attribute float tint;' : ''} varying vec3 vDye; uniform float uTime, uDim; uniform vec3 uTip;\n` + SOIL)
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normalize(vec3(sin(dye.w) * 0.25, 1.0, 0.35 + cos(dye.w) * 0.25));')
      .replace('#include <begin_vertex>', /* glsl */`float cs = cos(dye.w), sn = sin(dye.w); vec3 q = position * spot.w;
        vec3 transformed = vec3(q.x * cs - q.z * sn, q.y, q.x * sn + q.z * cs) + spot.xyz;
        float gust = texture2D(uNoise, vec2(spot.x * 0.0125 - uTime * 0.035, spot.z * 0.0125)).r - 0.4;
        transformed.xz += up * up * spot.w * vec2(gust * 0.9 + sin(uTime * 2.6 + spot.x * 2.0 + dye.w) * 0.045, gust * 0.25);
        ${flower ? 'vDye = tint < 0.5 ? soil(spot.xyz) * 0.8 : tint > 1.5 ? vec3(0.95, 0.68, 0.12) : dye.rgb;' : 'vec3 root = soil(spot.xyz); vDye = mix(root * 0.42, mix(root * 1.18, uTip, dye.x) , up);'} vDye *= uDim;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vDye;').replace('#include <color_fragment>', 'diffuseColor.rgb = vDye;')
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);');
  };
  m.customProgramCacheKey = () => 'blade' + (flower ? 1 : 0);
  return m;
}

export function buildGrass(p, index) {
  const g = new THREE.Group(), m = bladeMaterial(p, false), fm = p.flowers && bladeMaterial(p, true), d = p.grass;
  const lay = (base, material, spots, dyes, x0, z0, z1) => {
    if (!spots.length) return;
    const geo = new THREE.InstancedBufferGeometry(); geo.index = base.index; for (const [k, a] of Object.entries(base.attributes)) geo.setAttribute(k, a);
    geo.setAttribute('spot', new THREE.InstancedBufferAttribute(new Float32Array(spots), 4)); geo.setAttribute('dye', new THREE.InstancedBufferAttribute(new Float32Array(dyes), 4));
    geo.instanceCount = spots.length / 4; geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(x0 + CHUNK / 2, z0 < -12 ? 6 : 0.5, (z0 + z1) / 2), Math.hypot(CHUNK / 2, (z1 - z0) / 2) + (z0 < -12 ? 6 : 1));
    const mesh = new THREE.Mesh(geo, material); mesh.receiveShadow = true; mesh.userData.full = geo.instanceCount; g.add(mesh);
  };
  let n = index * 1000;
  const r = () => hash(++n * 0.731);
  for (let x0 = 0; x0 < LEN; x0 += CHUNK) {
    const near = [], nd = [], deep = [], dd = [], behind = [], bd = [], far = [], fd = [], flowers = [], ld = [];
    const sow = (count, z0, z1, size, to, dye) => {
      for (let i = 0; i < count * d.much; i++) {
        const x = x0 + r() * CHUNK, z = z0 + r() * (z1 - z0), y = p.height(x, z), clump = Math.sin(x * 0.7 + z) * Math.sin(z * 0.9 - x * 0.31);
        if (Math.abs(z) < 2.35 + r() * 0.5 || (p.sea && (y < -0.3 || clump < 0.15)) || (p.snow && y > p.snow - 3)) continue;
        to.push(x, y - 0.03, z, size * d.tall * (0.65 + r() * 0.7 + clump * 0.2)); dye.push(r() * 0.55, 0, 0, r() * 6.28);
      }
    };
    sow(3000, 2, 11, 0.62, near, nd); sow(800, 11, 26, 1, deep, dd); sow(2300, -12, -2, 0.62, behind, bd);
    sow(1900, -34, -12, 0.98, far, fd); sow(600, -60, -34, p.sea ? 0.8 : 1.4, far, fd);
    if (p.flowers) for (let i = 0; i < 26; i++) { // in drifts of one colour
      const cx = x0 + r() * CHUNK, cz = i % 2 ? 3.4 + r() * 7 : -4 - r() * 20, c = C(p.flowers[Math.floor(r() * p.flowers.length)]);
      for (let j = 0; j < 16; j++) { const x = Math.max(x0, Math.min(x0 + CHUNK, cx + (r() + r() - 1) * 2.6)), z = cz + (r() + r() - 1) * 1.3; if (Math.abs(z) < 2.8) continue; flowers.push(x, p.height(x, z), z, 0.6 + r() * 0.45); ld.push(c.r, c.g, c.b, r() * 1.4 - 0.7); }
    }
    lay(NEAR, m, near, nd, x0, 2, 11); lay(FAR, m, deep, dd, x0, 11, 26); lay(FAR, m, behind, bd, x0, -12, -2); lay(FAR, m, far, fd, x0, -60, -12); if (fm) lay(FLOWER, fm, flowers, ld, x0, -25, 12);
  }
  return g;
}

/* ----- Trees and rocks: a few shapes, planted many times ----- */
const white = (g, v = 1, uv = 0.03) => { // colour, and the solid corner of the leaf picture for bark
  const n = g.attributes.position.count; g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(v), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2).fill(uv), 2)); return g;
};
const dye = (g, c) => { const k = C(c), a = g.attributes.color; for (let i = 0; i < a.count; i++) a.setXYZ(i, k.r, k.g, k.b); return g; };
const plain = (g) => (g.index ? g.toNonIndexed() : g);

function cards(list) { // list: { at, face, size, wide, roll, normal, shade }
  const pos = [], nor = [], uv = [], col = [], q = new THREE.Quaternion(), z = new THREE.Vector3(0, 0, 1), v = new THREE.Vector3(), tw = new THREE.Quaternion();
  for (const c of list) {
    q.setFromUnitVectors(z, c.face); q.multiply(tw.setFromAxisAngle(z, c.roll));
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) {
      v.set(a * c.size * (c.wide || 1), b * c.size, 0).applyQuaternion(q).add(c.at); pos.push(v.x, v.y, v.z); nor.push(c.normal.x, c.normal.y, c.normal.z); uv.push(0.54 + a * 0.44, 0.5 + b * 0.48); col.push(c.shade, c.shade, c.shade);
    }
  }
  const g = new THREE.BufferGeometry(); for (const [n, a, s] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['color', col, 3]]) g.setAttribute(n, new THREE.Float32BufferAttribute(a, s)); return g;
}
function broadleaf(seed, { height = 1.7, blobs = 6, wide = 1.15, tall = 1, bark = '#6b5240', per = 30, trunk = true } = {}) {
  const r = (i) => hash(seed * 17.3 + i * 1.91), parts = [], list = [], mid = new THREE.Vector3(0, height + 0.85 * tall, 0);
  if (trunk) {
    const t = plain(new THREE.CylinderGeometry(0.1, 0.2, height + 0.6, 8, 3)); t.translate(0, (height + 0.6) / 2 - 0.1, 0); parts.push(dye(white(t), bark));
    for (let i = 0; i < 3; i++) { const b = plain(new THREE.CylinderGeometry(0.03, 0.08, 1.2, 5)); b.translate(0, 0.6, 0); b.rotateZ(0.7); b.rotateY(i * 2.1 + r(i)); b.translate(0, height * 0.72 + i * 0.1, 0); parts.push(dye(white(b), bark)); }
  }
  for (let i = 0; i < blobs; i++) {
    const a = i * 2.4 + r(i), out = i === 0 ? 0 : 0.38 + r(i + 20) * 0.3, R = (i === 0 ? 1.12 : 0.62 + r(i + 40) * 0.2) * wide * 0.8;
    const c = new THREE.Vector3(Math.cos(a) * out * wide, height + (0.35 + (i === 0 ? 0.55 : r(i + 60) * 1.0)) * tall, Math.sin(a) * out * wide);
    const core = plain(new THREE.IcosahedronGeometry(R * 0.8, 1)); core.scale(1, tall ** 0.5, 1); core.translate(c.x, c.y, c.z); parts.push(white(core, 0.3));
    for (let j = 0; j < per; j++) { // evenly round the ball
      const y = 1 - (2 * (j + 0.5)) / per, f = j * 2.39996 + i, s = Math.sqrt(1 - y * y), n = new THREE.Vector3(Math.cos(f) * s, y, Math.sin(f) * s), at = n.clone().multiplyScalar(R * (0.86 + r(j + i * 31) * 0.24)); at.y *= tall ** 0.5; at.add(c);
      const face = n.clone().add(new THREE.Vector3(r(j) - 0.5, r(j + 9) - 0.3, r(j + 18) - 0.5).multiplyScalar(1.1)).normalize(), normal = at.clone().sub(mid).normalize().lerp(n, 0.45).add(new THREE.Vector3(0, 0.25, 0)).normalize();
      list.push({ at, face, size: 0.4 + r(j + 77) * 0.16, roll: r(j + 5) * 6.28, normal, shade: 0.5 + 0.55 * Math.min(1, Math.max(0, (at.y - height) / (1.9 * tall))) + r(j + 3) * 0.14 });
    }
  }
  parts.push(cards(list)); return mergeGeometries(parts);
}
function fir(seed, layers = 9) {
  const parts = [], list = [], r = (i) => hash(seed * 11.7 + i * 2.3), H = 4.6;
  const t = plain(new THREE.CylinderGeometry(0.03, 0.16, H, 7)); t.translate(0, H / 2 - 0.1, 0); parts.push(dye(white(t), '#5d4634'));
  const core = plain(new THREE.ConeGeometry(0.62, H - 1, 9)); core.translate(0, H / 2 + 0.35, 0); parts.push(white(core, 0.2));
  for (let l = 0; l < layers; l++) {
    const u = l / (layers - 1), y = 0.75 + u * (H - 1.05), len = (1 - u) ** 0.85 * 1.15 + 0.2, n = Math.round(9 - u * 4), droop = 0.45 - u * 0.75;
    for (let i = 0; i < n; i++) {
      const a = ((i + r(l)) / n) * 6.283 + r(i + l * 9) * 0.35, out = new THREE.Vector3(Math.cos(a), 0, Math.sin(a)), dir = out.clone().multiplyScalar(Math.cos(droop)).add(new THREE.Vector3(0, -Math.sin(droop), 0)), side = new THREE.Vector3(-out.z, 0, out.x), face = new THREE.Vector3().crossVectors(side, dir).normalize();
      if (face.y < 0) face.negate();
      // roll the card so its top points along the branch
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), face), top = new THREE.Vector3(0, 1, 0).applyQuaternion(q), roll = Math.atan2(new THREE.Vector3().crossVectors(top, dir).dot(face), top.dot(dir));
      list.push({ at: dir.clone().multiplyScalar(len * 0.5).add(new THREE.Vector3(0, y, 0)), face, size: len * 0.62, wide: 0.95, roll, normal: out.clone().add(new THREE.Vector3(0, 0.75, 0)).normalize(), shade: 0.85 + u * 0.4 + r(i * 3 + l) * 0.2 });
    }
  }
  parts.push(cards(list)); return mergeGeometries(parts);
}
export function stone(seed, detail = 3) {
  const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position, v = new THREE.Vector3(), cut = Array.from({ length: 9 }, (_, i) => new THREE.Vector3(hash(seed + i) - 0.5, hash(seed + i * 3.3) - 0.45, hash(seed + i * 5.1) - 0.5).normalize());
  for (let i = 0; i < p.count; i++) { // a ball with flat faces sliced off
    v.fromBufferAttribute(p, i); for (const [j, c] of cut.entries()) { const d = v.dot(c) - (0.62 + hash(seed * 3 + j) * 0.22); if (d > 0) v.addScaledVector(c, -d * 0.94); }
    v.addScaledVector(v, (Math.sin(v.x * 7 + seed) * Math.sin(v.y * 6) * Math.sin(v.z * 8)) * 0.035); p.setXYZ(i, v.x, v.y, v.z);
  }
  g.deleteAttribute('uv'); g.computeVertexNormals(); return g;
}

let shapes;
const SHAPES = () => (shapes ??= {
  oak: [broadleaf(1), broadleaf(2, { wide: 1.35, blobs: 7 }), broadleaf(3, { height: 1.4 })],
  birch: [broadleaf(4, { height: 2.1, wide: 0.75, tall: 1.35, blobs: 6, bark: '#d8d2c4', per: 24 })],
  poplar: [broadleaf(5, { height: 1.1, wide: 0.6, tall: 2.3, blobs: 7, per: 22 })],
  pine: [fir(1), fir(2, 10), fir(3, 8)],
  bush: [broadleaf(6, { height: -0.15, wide: 0.85, tall: 0.55, blobs: 4, per: 24, trunk: false }), broadleaf(7, { height: -0.2, wide: 1.1, tall: 0.5, blobs: 5, per: 22, trunk: false })],
  rock: [stone(1), stone(2), stone(3)].map((g) => { const n = g.attributes.position.count; g.setAttribute('surf', new THREE.BufferAttribute(new Float32Array(n).fill(ROCK), 1)); return white(g); }),
  gravel: [stone(4, 0), stone(5, 0)].map((g) => { const n = g.attributes.position.count; g.setAttribute('surf', new THREE.BufferAttribute(new Float32Array(n), 1)); return white(g); }),
});
const foliage = (map, cut) => {
  const m = new THREE.MeshLambertMaterial({ map, alphaTest: cut, side: THREE.DoubleSide, vertexColors: true });
  m.onBeforeCompile = (s) => {
    air(s, ' totalEmissiveRadiance += diffuseColor.rgb * vec3(0.1, 0.1, 0.03);'); // light through the leaves
    s.uniforms.uTime = U.time;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', /* glsl */`#include <begin_vertex>
      { float w = uTime * 1.1 + instanceMatrix[3].x * 0.4, h = max(0.0, position.y) * 0.03; transformed.x += (sin(w) + 0.5 * sin(w * 2.3 + position.y)) * h; if (uv.x > 0.06) transformed += normal * sin(uTime * 3.1 + position.x * 7.0 + position.z * 9.0) * 0.018; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);');
  };
  m.customProgramCacheKey = () => 'foliage'; return m;
};
const LEAF = foliage(leaves, 0.4), NEEDLE = foliage(needles, 0.26), STONEWORK = surfaced({ roughness: 0.9 });
const MATERIAL = { pine: NEEDLE, rock: STONEWORK, gravel: STONEWORK };

/* Collects plants, then plants them in strips so strips out of sight cost nothing. */
export class Garden {
  beds = new Map();
  add(kind, x, y, z, scale, tint, turn = 0, squash = 1) {
    const n = SHAPES()[kind].length, v = Math.floor(hash(x * 3.3 + z * 7.1) * n), key = [kind, v, Math.floor(x / (CHUNK * 2))].join();
    if (!this.beds.has(key)) this.beds.set(key, []);
    this.beds.get(key).push([x, y, z, scale, tint, turn, squash]);
  }
  build() {
    const g = new THREE.Group(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
    for (const [key, list] of this.beds) {
      const [kind, v] = key.split(','), mesh = new THREE.InstancedMesh(SHAPES()[kind][v], MATERIAL[kind] || LEAF, list.length);
      list.forEach(([x, y, z, k, tint, turn, sq], i) => { mesh.setMatrixAt(i, m.compose(p.set(x, y, z), q.setFromAxisAngle(up, turn), s.set(k, k * sq, k))); mesh.setColorAt(i, c.set(tint).offsetHSL((hash(x) - 0.5) * 0.035, 0, (hash(z + x) - 0.5) * 0.07)); });
      mesh.castShadow = kind !== 'gravel'; mesh.receiveShadow = true; mesh.computeBoundingSphere(); mesh.boundingSphere.radius += 1; g.add(mesh);
    }
    return g;
  }
}

/* ----- Sea ----- */
export function buildSea(p) {
  const m = new THREE.MeshStandardMaterial({ color: p.sea, roughness: 0.14, metalness: 0, envMapIntensity: 1.1 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uNoise: { value: noise }, uTime: U.time, uScroll: U.scroll, uShallow: { value: C('#58c4bd') } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.0)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; uniform sampler2D uNoise; uniform float uTime, uScroll; uniform vec3 uShallow;')
      .replace('#include <color_fragment>', /* glsl */`vec2 w = vec2(vW.x + uScroll, vW.z);
        vec4 a = texture2D(uNoise, w / vec2(24.0, 12.0) + uTime * vec2(0.008, 0.02)), b = texture2D(uNoise, w / vec2(10.0, 5.0) - uTime * vec2(0.013, -0.017)), big = texture2D(uNoise, w / 120.0 + uTime * 0.002);
        float out_ = -21.0 - vW.z + (big.r - 0.5) * 2.0; diffuseColor.rgb = mix(uShallow, diffuseColor.rgb, smoothstep(0.0, 26.0, out_ + (big.g - 0.5) * 10.0)) * (0.8 + 0.4 * big.r);
        float roll = fract(out_ / 5.5 + uTime * 0.09), foam = smoothstep(0.62, 0.98, roll) * smoothstep(9.0, 0.0, out_) * smoothstep(0.3, 0.6, b.g) + smoothstep(1.0, 0.0, out_ - sin(uTime * 0.6) * 0.5) * (0.5 + 0.5 * b.g);
        foam += smoothstep(0.76, 0.86, a.g * 0.6 + b.g * 0.4) * 0.35; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.97, 0.98), clamp(foam, 0.0, 1.0));`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.8, clamp(foam, 0.0, 1.0));')
      .replace('#include <normal_fragment_maps>', 'vec2 tilt = ((a.ba - 0.5) * 0.5 + (b.ba - 0.5) * 0.4) * smoothstep(320.0, 40.0, vViewPosition.z); normal = normalize(normal + (viewMatrix * vec4(tilt.x, 0.0, tilt.y, 0.0)).xyz);');
  };
  m.customProgramCacheKey = () => 'sea';
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(700, 400), m); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -1.7, -212); sea.receiveShadow = true; return sea;
}

/* ----- Sky with drifting clouds, and hills beyond the hills ----- */
export function buildSky() {
  const u = { uNoise: { value: noise }, uTime: U.time, uTop: { value: C('#fff') }, uLow: { value: C('#fff') }, uSun: { value: C('#fff') }, uCloud: { value: C('#fff') }, uShade: { value: C('#fff') }, uCover: { value: 0.5 }, uNight: { value: 0 }, uGlow: { value: 0 } };
  const m = new THREE.ShaderMaterial({ uniforms: u, depthWrite: false, fog: false, vertexShader: 'varying vec2 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */`varying vec2 vP; uniform sampler2D uNoise; uniform float uTime, uCover, uNight, uGlow; uniform vec3 uTop, uLow, uSun, uCloud, uShade;
      float puff(vec2 p) { vec2 q = p / vec2(300.0, 130.0) + vec2(uTime * 0.0016, 0.0); return texture2D(uNoise, q).r * 0.62 + texture2D(uNoise, q * 2.7 + uTime * 0.0012).r * 0.26 + texture2D(uNoise, q * 7.3).g * 0.12; }
      void main() { float h = clamp((vP.y - 2.0) / 95.0, 0.0, 1.0); vec3 c = mix(uLow, uTop, pow(h, 0.62));
        c += uSun * uGlow * exp(-length((vP - vec2(-95.0, 12.0)) / vec2(120.0, 42.0)));
        if (uNight > 0.5) { vec2 g = vP / 3.1, i = floor(g); float r = fract(sin(dot(i, vec2(12.9, 78.2))) * 43758.5); vec2 o = fract(g) - 0.5 - (vec2(r, fract(r * 57.0)) - 0.5) * 0.7; c += step(0.72, r) * smoothstep(0.09, 0.0, length(o)) * (0.6 + 0.4 * sin(uTime * 2.0 + r * 90.0)) * h * 3.0;
          vec2 mo = vP - vec2(38.0, 58.0); float d = length(mo); c += vec3(1.0, 0.96, 0.84) * (smoothstep(6.2, 5.8, d) * (1.5 - 0.7 * texture2D(uNoise, mo * 0.03).r) + 0.16 * exp(-d / 13.0)); }
        float d = puff(vP), k = smoothstep(uCover, uCover + 0.2, d) * smoothstep(0.02, 0.2, h), lit = clamp((d - puff(vP + vec2(-9.0, 11.0))) * 4.5 + 0.55, 0.0, 1.0);
        c = mix(c, mix(uShade, uCloud, lit), k * 0.92); gl_FragColor = vec4(c, 1.0); }` });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2400, 1400), m); mesh.position.set(0, 60, -330); mesh.renderOrder = -10; mesh.frustumCulled = false;
  return { mesh, set(p) { u.uTop.value.set(p.sky[0]); u.uLow.value.set(p.fog); u.uSun.value.set(p.sun); u.uCloud.value.set(p.cloud?.[0] || '#ffffff').multiplyScalar(p.night ? 0.6 : 1.12); u.uShade.value.set(p.cloud?.[1] || '#b9cbdc'); u.uCover.value = p.cover ?? 0.5; u.uNight.value = p.night ? 1 : 0; u.uGlow.value = p.glow || 0; } };
}
export function buildRidges(p) { // two rows of far hills that slide past slowly
  const g = new THREE.Group(); if (!p.ridge) return g;
  p.ridge.forEach(([z, base, size, sharp, mist], n) => {
    const pos = [], idx = [], N = 400, W = 2 * LEN * (n + 1.5), f = (x) => { let y = 0, a = 1; for (let i = 0; i < 6; i++) { const k = (i * 2 + 2 + n) * (1 << (i >> 1)), s = Math.sin((x * k * 6.2832) / (W / 2) + i * 1.7 + n * 2); y += (sharp ? 1 - Math.abs(s) * 1.6 : s) * a; a *= sharp ? 0.52 : 0.36; } return base + y * size; };
    for (let i = 0; i <= N; i++) { const x = (i / N - 0.5) * W * 1.5, y = f(x); pos.push(x, -12, 0, x, y, 0); if (i < N) { const o = i * 2; idx.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); } }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx);
    const m = new THREE.ShaderMaterial({ uniforms: { uNoise: { value: noise }, uC: { value: C(p.ridgeColour) }, uF: { value: C(p.fog) }, uMist: { value: mist }, uTop: { value: base + size * 1.7 }, uSnow: { value: sharp ? 1 : 0 } }, side: THREE.DoubleSide,
      vertexShader: 'varying vec3 v; void main() { v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */`varying vec3 v; uniform sampler2D uNoise; uniform vec3 uC, uF; uniform float uMist, uTop, uSnow; void main() { vec4 n = texture2D(uNoise, v.xy * vec2(0.012, 0.02)), k = texture2D(uNoise, v.xy * vec2(0.03, 0.045) + v.y * 0.008);
        vec3 c = uC * (0.7 + 0.6 * n.r + (k.b - 0.5) * 1.1); c = mix(c, vec3(0.95, 0.93, 1.0) * (0.75 + (k.b - 0.5) * 1.6 + 0.3 * n.g), uSnow * smoothstep(0.42, 0.62, v.y / uTop + (n.g - 0.5) * 0.5)); gl_FragColor = vec4(mix(c, uF, uMist + (1.0 - uMist) * smoothstep(uTop * 0.55, 0.0, v.y)), 1.0); }` });
    const mesh = new THREE.Mesh(geo, m); mesh.position.z = z; mesh.userData = { slide: 0.28 - n * 0.14, turn: W / 2 }; mesh.frustumCulled = false; g.add(mesh);
  });
  return g;
}

/* ----- Steam and smoke: soft puffs lit by the sun ----- */
export function buildSmoke(count) {
  const g = new THREE.InstancedBufferGeometry(), p = new THREE.PlaneGeometry(2, 2); g.index = p.index; g.setAttribute('position', p.attributes.position);
  const spot = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4), life = new THREE.InstancedBufferAttribute(new Float32Array(count * 2), 2); g.setAttribute('spot', spot); g.setAttribute('life', life); g.instanceCount = count;
  const u = { uNoise: { value: noise }, uLit: { value: C('#fff') }, uDark: { value: C('#9fb0c4') }, uSun: { value: new THREE.Vector3(-0.5, 0.7, 0.4) } };
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false,
    vertexShader: 'attribute vec4 spot; attribute vec2 life; varying vec2 vP, vL; void main() { vP = position.xy; vL = life; vec4 v = viewMatrix * vec4(spot.xyz, 1.0); v.xy += position.xy * spot.w; v.z += spot.w * 0.35; gl_Position = projectionMatrix * v; }',
    fragmentShader: /* glsl */`varying vec2 vP, vL; uniform sampler2D uNoise; uniform vec3 uLit, uDark, uSun; void main() {
      float s = sin(vL.y * 40.0), c = cos(vL.y * 40.0); vec2 r = mat2(c, s, -s, c) * vP; vec4 n = texture2D(uNoise, r * 0.17 + vL.y), f = texture2D(uNoise, r * 0.42 - vL.y);
      float d = length(vP) + (n.r - 0.5) * 0.75 + (f.g - 0.5) * 0.3, a = smoothstep(0.86, 0.2, d) * smoothstep(1.0, 0.8, length(vP)) * vL.x; if (a < 0.004) discard;
      vec3 o = normalize(vec3(vP + (n.ba - 0.5) * 1.5 + (f.ba - 0.5) * 0.7, 0.75)); float l = smoothstep(-0.35, 0.85, dot(o, uSun)); gl_FragColor = vec4(mix(uDark, uLit, l), a); }` }));
  mesh.frustumCulled = false; mesh.renderOrder = 5;
  return { mesh, spot, life, set(pl) { u.uSun.value.set(...pl.from).normalize(); u.uLit.value.set(pl.sun).lerp(C('#ffffff'), 0.55).multiplyScalar(pl.night ? 0.5 : 1.05); u.uDark.value.set(pl.sky[0]).lerp(C(pl.night ? '#6b7596' : '#c9d2dc'), 0.62).multiplyScalar(pl.night ? 0.5 : 0.8); } };
}

/* ----- Things in the air: pollen, falling leaves, snow ----- */
export function buildMotes() {
  const N = 260, a = new Float32Array(N * 3); for (let i = 0; i < a.length; i++) a[i] = hash(i * 1.13);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  const u = { uTime: U.time, uScroll: U.scroll, uC: { value: C('#fff') }, uFall: { value: 0 }, uSize: { value: 1 }, uA: { value: 0.5 } };
  const mesh = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false,
    vertexShader: /* glsl */`uniform float uTime, uScroll, uFall, uSize; varying float vK; void main() { vec3 p = position; float t = uTime * (0.6 + p.z * 0.8);
      p.x = (fract(p.x - uScroll / 60.0 - t * 0.012) - 0.5) * 60.0 + sin(t + p.y * 40.0) * 0.6; p.y = fract(p.y - t * uFall) * 16.0 + 0.3 + sin(t * 0.7 + p.x) * 0.3; p.z = p.z * 34.0 - 22.0; vK = 0.45 + 0.55 * sin(t * 2.0 + position.y * 90.0);
      vec4 v = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * v; gl_PointSize = uSize * projectionMatrix[1][1] * 38.0 / -v.z * (0.6 + position.x); }`,
    fragmentShader: 'uniform vec3 uC; uniform float uA; varying float vK; void main() { float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(uC, smoothstep(0.5, 0.1, d) * uA * vK); }' }));
  mesh.frustumCulled = false; mesh.renderOrder = 6;
  return { mesh, set(p) { const k = p.motes; mesh.visible = !!k; if (k) { u.uC.value.set(k[0]); u.uFall.value = k[1]; u.uSize.value = k[2]; u.uA.value = k[3]; } } };
}
