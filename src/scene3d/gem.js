/* The gemstones. A cut stone is a list of flat planes. The shader follows each ray of light
   into the stone, bounces it from plane to plane and splits it into colours on the way out,
   so the sparkle is the real thing and changes as the stone turns. */
import * as THREE from 'three';
import { noise, CAVE, surfaced } from './look.js';
import { stone } from './nature.js';
import { Kit, hash } from './kit.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), TAU = Math.PI * 2;

/* ----- Solids from planes. A plane is [x, y, z, d]: everything with n.p <= d is inside. ----- */
export function faces(planes) { // one polygon for each plane that touches the solid
  return planes.map(([a, b, c, d], i) => {
    const n = V(a, b, c), u = Math.abs(b) < 0.9 ? V(0, 1, 0).cross(n).normalize() : V(1, 0, 0).cross(n).normalize(), v = n.clone().cross(u), o = n.clone().multiplyScalar(d);
    let poly = [[-9, -9], [9, -9], [9, 9], [-9, 9]].map(([s, t]) => o.clone().addScaledVector(u, s).addScaledVector(v, t));
    for (let j = 0; j < planes.length && poly.length; j++) {
      if (j === i) continue;
      const [p, q, r, e] = planes[j], out = [], side = (w) => w.x * p + w.y * q + w.z * r - e;
      for (let k = 0; k < poly.length; k++) {
        const A = poly[k], B = poly[(k + 1) % poly.length], sa = side(A), sb = side(B);
        if (sa <= 1e-7) out.push(A);
        if ((sa < -1e-7 && sb > 1e-7) || (sa > 1e-7 && sb < -1e-7)) out.push(A.clone().lerp(B, sa / (sa - sb)));
      }
      poly = out;
    }
    return { n, poly };
  }).filter((f) => f.poly.length > 2);
}
export function solid(planes) {
  const pos = [], nor = [];
  for (const { n, poly } of faces(planes)) for (let i = 1; i < poly.length - 1; i++) for (const p of [poly[0], poly[i], poly[i + 1]]) { pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  return g;
}
// A plane facing outwards at an angle round the stone, through a point r out and y up. out and up give its slope.
const slant = (az, out, up, r, y) => { const l = Math.hypot(out, up); return [(Math.cos(az) * out) / l, up / l, (Math.sin(az) * out) / l, (out * r + up * y) / l]; };

/* ----- Cuts. shape(angle) says how far out the edge of the stone is. ----- */
function brilliant(shape, { crown = 0.32, table = 0.56, depth = 0.86 } = {}) { // 57 facets, like a real one
  const out = [[0, 1, 0, crown]], inset = 1 - table;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU + TAU / 32, h = shape(a);
    out.push(slant(a, crown * 1.42, h * inset, h, 0), slant(a, depth * 1.1, -h, h, 0));
    if (i % 2) continue;
    const b = (i / 16) * TAU, s = shape(b), c = b + TAU / 16, t = shape(c);
    out.push(slant(b, crown, s * inset, s, 0), slant(b, depth, -s, s, 0), slant(c, crown * 0.62, t * inset, t * (table + 0.045), crown * 0.885));
  }
  return out;
}
function steps(w, l, corner) { // the emerald cut: long flat steps
  const out = [[0, 1, 0, 0.34]];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU, d = i % 2 ? corner : i % 4 ? l : w;
    let r = d, y = 0; for (const [slope, h] of [[1.5, 0.12], [0.95, 0.12], [0.6, 0.12]]) { out.push(slant(a, slope, 1, r, y)); r -= h / slope; y += h; }
    r = d; y = 0; for (const [slope, h] of [[1.7, 0.26], [1.12, 0.24], [0.78, 0.3]]) { out.push(slant(a, slope, -1, r, y)); r -= h / slope; y -= h; }
  }
  return out;
}
export const crystal = (r, long, seed) => { // a six-sided crystal with a point at each end
  const out = [];
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU, k = (n) => 1 + (hash(seed + i * 1.7 + n) - 0.5) * 0.22; out.push([Math.cos(a), 0, Math.sin(a), r * k(0)]); for (const e of [1, -1]) { const n = V(Math.cos(a) * 0.79, e * 0.61, Math.sin(a) * 0.79).normalize(); out.push([n.x, n.y, n.z, (0.61 * long) * (1 + (hash(seed + i * 3.1 + e) - 0.5) * 0.16)]); } }
  return out;
};
const boxy = (s, bevel) => { const out = []; for (const i of [-1, 1]) { out.push([i, 0, 0, s], [0, i, 0, s], [0, 0, i, s]); for (const j of [-1, 1]) for (const k of [-1, 1]) out.push([i, j, k].map((v) => v / Math.sqrt(3)).concat((3 * s - bevel) / Math.sqrt(3))); } return out; };
const twelve = (d) => { const out = [], q = Math.SQRT1_2; for (const a of [-q, q]) for (const b of [-q, q]) out.push([a, b, 0, d], [a, 0, b, d], [0, a, b, d]); return out; };
const oval = (a, b) => (t) => Math.hypot(a * Math.cos(t), b * Math.sin(t)), cushion = (s, r) => (t) => s * (Math.abs(Math.cos(t)) + Math.abs(Math.sin(t))) + r, pear = (r, l) => (t) => Math.max(r, l * Math.cos(t));

/* clear: how much of each colour survives one unit of stone. split: how strongly it makes rainbows.
   lean: tips the top towards the viewer. parts: [turn x, turn z, size, x, y, z] for clusters. */
const CUTS = {
  quartz: { planes: crystal(0.42, 1.2, 1), ior: 1.55, split: 0.03, clear: [0.95, 0.975, 1], edge: 0.35, body: 0.1, lean: 0.12, parts: [[0, 0.1, 0.92, 0, 0.15, 0], [0.15, -0.55, 0.6, 0.5, -0.12, 0.12], [-0.2, 0.75, 0.48, -0.5, -0.22, 0.18]], base: '#a79f98' },
  amethyst: { planes: crystal(0.4, 1.05, 7), ior: 1.55, split: 0.03, clear: [0.68, 0.34, 0.95], edge: 0.25, body: 0.16, lean: 0.12, parts: [[0, 0.04, 0.88, 0, 0.16, -0.05], [0.25, -0.62, 0.66, 0.5, -0.05, 0.1], [0.2, 0.6, 0.7, -0.48, -0.03, 0.05], [0.85, 0.12, 0.55, -0.1, -0.16, 0.48], [-0.6, -0.3, 0.6, 0.2, 0, -0.42], [0.55, -1.05, 0.42, 0.66, -0.32, 0.32], [0.5, 1.1, 0.42, -0.66, -0.3, 0.3]], base: '#6d6078' },
  fluorite: { planes: boxy(0.62, 0.09), ior: 1.43, split: 0.02, clear: [0.5, 0.98, 0.84], zone: [0.8, 0.55, 1], edge: 0.4, body: 0.3, lean: 0.45, parts: [[0, 0, 0.98, 0, 0, 0], [0.5, 0.6, 0.62, 0.55, 0.35, 0.3], [0.9, -0.3, 0.52, -0.58, -0.32, 0.4]] },
  garnet: { planes: twelve(0.88), ior: 1.8, split: 0.03, clear: [0.93, 0.2, 0.2], edge: 0.35, body: 0.16, lean: 0.62 },
  peridot: { planes: brilliant(pear(0.74, 1.12), { depth: 0.72 }), ior: 1.67, split: 0.03, clear: [0.72, 0.93, 0.16], lean: 1.0, turn: Math.PI / 2 },
  emerald: { planes: steps(0.78, 1.04, 1.06), ior: 1.6, split: 0.02, clear: [0.07, 0.82, 0.42], garden: 1, lean: 1.0 },
  sapphire: { planes: brilliant(oval(1.06, 0.84), { depth: 0.8 }), ior: 1.77, split: 0.03, clear: [0.1, 0.27, 0.93], lean: 1.0 },
  ruby: { planes: brilliant(cushion(0.46, 0.4), { depth: 0.82 }), ior: 1.77, split: 0.03, clear: [0.96, 0.08, 0.22], lean: 1.0 },
  diamond: { planes: brilliant(() => 1), ior: 2.42, split: 0.045, clear: [0.97, 0.985, 1], lean: 1.12 },
  amber: { round: 1, size: [0.98, 0.76, 0.52], ior: 1.54, clear: [0.98, 0.6, 0.1], lean: 0 },
  opal: { round: 2, size: [1, 0.8, 0.5], ior: 1.45, clear: [0.9, 0.95, 1], lean: 0 },
  agate: { round: 3, size: [1, 0.86, 0.17], ior: 1.54, clear: [1, 1, 1], lean: 0 },
};

/* ----- Light ----- */
const VERT = /* glsl */`varying vec3 vP, vN, vEye; varying mat3 vTurn;
  void main() { vP = position; vN = normal; vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; mat3 m = mat3(modelMatrix); vTurn = mat3(normalize(m[0]), normalize(m[1]), normalize(m[2])); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
// What the stone sees round it: a dark cave, lanterns, and lamps set out to bring up the facets.
const ROOM = /* glsl */`varying vec3 vP, vN, vEye; varying mat3 vTurn; uniform vec3 uClear; uniform float uIor, uSplit, uBright; uniform sampler2D uNoise;
  float lamp(vec3 w, vec3 at, float size, float soft) { return smoothstep(1.0 - size - soft, 1.0 - size, dot(w, at)); }
  vec3 room(vec3 w) {
    vec3 c = mix(vec3(0.035, 0.04, 0.085), vec3(0.2, 0.22, 0.34), smoothstep(-0.6, 1.0, w.y)) + vec3(0.2, 0.11, 0.05) * smoothstep(0.2, 1.0, -w.x) * 0.8;
    c += vec3(1.0, 0.97, 0.92) * 5.2 * lamp(w, vec3(-0.424, 0.707, 0.566), 0.035, 0.03);
    c += vec3(1.0, 0.8, 0.52) * 4.2 * lamp(w, vec3(-0.86, 0.12, 0.496), 0.02, 0.03);
    c += vec3(0.72, 0.86, 1.0) * 4.6 * lamp(w, vec3(0.743, 0.446, 0.499), 0.02, 0.03);
    c += vec3(1.0) * 2.6 * lamp(w, vec3(0.1, 0.24, 0.9656), 0.007, 0.01);
    c += vec3(0.9, 0.95, 1.0) * 2.4 * lamp(w, vec3(0.2, 0.96, -0.196), 0.06, 0.08) + vec3(0.8, 0.85, 1.0) * 1.5 * lamp(w, vec3(0.36, -0.64, 0.6788), 0.03, 0.05) + vec3(1.0, 0.9, 0.8) * 1.2 * lamp(w, vec3(-0.5, -0.5, 0.7071), 0.02, 0.04);
    return c;
  }
  float mirror(float c) { float f = (uIor - 1.0) / (uIor + 1.0); f *= f; return f + (1.0 - f) * pow(1.0 - clamp(c, 0.0, 1.0), 5.0); }
  vec3 shine(vec3 d, vec3 n) { return min(vec3(1.7), 0.7 * room(normalize(vTurn * reflect(d, n)))) * mirror(dot(-d, n)); }
  float rnd(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }`;
const END = `gl_FragColor = vec4(max(c, 0.0), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`;

const MOST = 57; // planes in the busiest cut. One program draws them all, so it is only prepared once.
const facetShader = ROOM + /* glsl */`uniform vec4 uPlanes[${MOST}]; uniform int uBounces, uCount; uniform float uEdge, uBody; uniform vec3 uZone; uniform float uGarden;
  // Light leaving through a facet, for one colour. x: how much goes out, y: how much is thrown back inside.
  vec2 leave(vec3 d, vec3 m, float ior, int k) {
    vec3 o = refract(d, -m, ior); if (dot(o, o) < 0.5) return vec2(0.0, 1.0);
    float f = mirror(dot(o, m)); vec3 l = room(normalize(vTurn * o)); return vec2((1.0 - f) * (k == 0 ? l.r : k == 1 ? l.g : l.b), f);
  }
  void main() {
    vec3 d = normalize(vP - vEye), n = normalize(vN), p = vP - n * 1e-4, c = shine(d, n), keep = vec3(1.0 - mirror(dot(-d, n)));
    float edge = 9.0; for (int j = 0; j < uCount; j++) { float s = uPlanes[j].w - dot(uPlanes[j].xyz, vP); if (dot(uPlanes[j].xyz, n) < 0.9999) edge = min(edge, s); }
    d = refract(d, n, 1.0 / uIor);
    for (int i = 0; i < 7; i++) {
      if (i >= uBounces) break;
      float t = 1e5; vec3 m = vec3(0.0, 1.0, 0.0);
      for (int j = 0; j < uCount; j++) { float a = dot(uPlanes[j].xyz, d); if (a > 1e-4) { float s = (uPlanes[j].w - dot(uPlanes[j].xyz, p)) / a; if (s < t) { t = s; m = uPlanes[j].xyz; } } }
      t = max(t, 0.0); vec3 hit = p + d * t, tint = uClear;
      if (uZone.x > 0.0) { vec3 q = abs(p + d * t * 0.5); float r = max(q.x, max(q.y, q.z)); tint = mix(uClear, uZone, smoothstep(0.1, 0.4, r) * (0.55 + 0.45 * sin(r * 34.0))); }
      if (uGarden > 0.0) { vec4 g = texture2D(uNoise, (p.xy + p.z * 0.6 + d.xy * t * 0.4) * 0.55); keep *= 1.0 - 0.3 * smoothstep(0.62, 0.8, g.g); }
      keep *= pow(tint, vec3(t));
      vec2 r = leave(d, m, uIor - uSplit, 0), g = leave(d, m, uIor, 1), b = leave(d, m, uIor + uSplit, 2); // each colour bends a little differently
      c += keep * vec3(r.x, g.x, b.x); vec3 left = vec3(r.y, g.y, b.y);
      keep *= left; d = reflect(d, m); p = hit - m * 1e-4;
      if (max(keep.r, max(keep.g, keep.b)) < 0.02) break;
    }
    c += keep * room(normalize(vTurn * d)) * 0.6;
    c += (uClear * 0.7 + 0.3) * smoothstep(0.02, 0.0, edge) * uEdge;
    c = c * (0.92 + 0.12 * uBright) + uClear * uClear * uBody * (0.7 + 0.6 * dot(normalize(vTurn * n), vec3(-0.42, 0.7, 0.57)));
    ${END}`;

const roundShader = (kind) => ROOM + /* glsl */`uniform vec3 uSize; uniform float uTime;
  ${kind === 1 ? /* glsl */`
  float dot2(vec2 q, vec2 at, vec2 r) { q = (q - at) / r; return dot(q, q); }
  float leg(vec2 q, vec2 a, vec2 b) { q -= a; b -= a; return length(q - b * clamp(dot(q, b) / dot(b, b), 0.0, 1.0)); }
  float ant(vec2 q) { // caught in the resin long ago
    float s = smoothstep(1.15, 0.85, min(dot2(q, vec2(-0.155, 0.0), vec2(0.115, 0.075)), min(dot2(q, vec2(0.0, 0.005), vec2(0.066, 0.04)), dot2(q, vec2(0.12, 0.012), vec2(0.062, 0.055))))), l = 1.0;
    for (int i = 0; i < 3; i++) for (int j = 0; j < 2; j++) { float x = float(i) - 1.0, y = j == 0 ? 1.0 : -1.0; vec2 k = vec2(x * 0.09 + 0.01, y * 0.12); l = min(l, min(leg(q, vec2(x * 0.03, y * 0.02), k), leg(q, k, k + vec2(x * 0.07 - 0.02, y * 0.07)))); }
    l = min(l, min(min(leg(q, vec2(0.16, 0.03), vec2(0.23, 0.09)), leg(q, vec2(0.23, 0.09), vec2(0.3, 0.07))), min(leg(q, vec2(0.16, -0.01), vec2(0.24, -0.05)), leg(q, vec2(0.24, -0.05), vec2(0.31, -0.03)))));
    return max(s, smoothstep(0.013, 0.006, l));
  }` : ''}
  ${kind === 2 ? /* glsl */`
  vec3 rainbow(float h) { return clamp(abs(fract(h + vec3(0.0, 0.667, 0.333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); }
  vec3 play(vec3 p, vec3 look, float size) { // patches of tiny balls: each patch flashes one colour, from one side
    p *= size; vec3 cell = floor(p), best = vec3(0.0); float near = 9.0, next = 9.0;
    for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) for (int z = -1; z < 2; z++) { vec3 o = cell + vec3(x, y, z), q = o + vec3(rnd(o), rnd(o + 7.1), rnd(o + 3.7)) - p; float d = dot(q, q); if (d < near) { next = near; near = d; best = o; } else next = min(next, d); }
    vec3 tilt = normalize(vec3(rnd(best + 1.3), rnd(best + 5.9), rnd(best + 9.2)) - 0.5); float a = dot(tilt, look);
    return rainbow(rnd(best) * 0.55 + a * 0.85) * pow(0.5 + 0.5 * sin(a * 9.0 + rnd(best + 2.0) * 6.28), 2.0) * smoothstep(0.0, 0.12, sqrt(next) - sqrt(near));
  }` : ''}
  void main() {
    vec3 d = normalize(vP - vEye), n = normalize(vN), c = shine(d, n) * 1.2, i = refract(d, n, 1.0 / uIor); float open = 1.0 - mirror(dot(-d, n));
    ${kind === 1 ? /* glsl */`
    vec3 a = vP / uSize, b = i / uSize; float t = max(0.0, -2.0 * dot(a, b) / dot(b, b)); vec3 far = vP + i * t, m = normalize(far / (uSize * uSize)), o = refract(i, -m, uIor); if (dot(o, o) == 0.0) o = reflect(i, m);
    vec3 glow = room(normalize(vTurn * o)) * 0.8 + vec3(0.5, 0.42, 0.3) * (0.5 + 0.5 * dot(normalize(vTurn * n), vec3(-0.4, 0.8, 0.4)));
    float cloud = texture2D(uNoise, (vP.xy + i.xy * t * 0.5) * 0.35).r, s = abs(i.z) > 0.05 ? -vP.z / i.z : -1.0; vec3 q = vP + i * s;
    glow *= pow(uClear, vec3(t * (1.0 + cloud * 0.9)));
    if (s > 0.0 && s < t) { glow *= 1.0 - 0.93 * ant(mat2(0.94, 0.34, -0.34, 0.94) * (q.xy - vec2(0.05, -0.02)) * 0.72); }
    for (int k = 0; k < 7; k++) { vec3 g = vec3(rnd(vec3(k, 1, 2)) - 0.5, rnd(vec3(k, 5, 3)) - 0.5, (rnd(vec3(k, 9, 4)) - 0.5) * 0.4) * vec3(1.4, 1.0, 1.0), w = g - vP; float r = 0.018 + 0.03 * rnd(vec3(k, 2, 8)), e = length(w - i * dot(w, i)) / r; glow += vec3(1.0, 0.75, 0.35) * (smoothstep(1.0, 0.8, e) * smoothstep(0.3, 0.95, e) * 0.7); }
    c += glow * open;` : kind === 2 ? /* glsl */`
    vec3 w = normalize(vTurn * n); float lit = 0.35 + 0.65 * clamp(dot(w, vec3(-0.42, 0.7, 0.57)), 0.0, 1.0);
    vec3 look = normalize(vTurn * i) + vTurn[0] * 0.8, milk = mix(vec3(0.5, 0.62, 0.78), vec3(0.95, 0.93, 0.98), texture2D(uNoise, vP.xy * 0.3 + i.xy * 0.1).r) * lit * 0.62;
    vec3 fire = play(vP + i * 0.1, look, 4.2) + play(vP + i * 0.28 + 3.0, look, 6.5) * 0.7 + play(vP + i * 0.5 + 8.0, look, 3.0) * 0.55;
    c += (milk + fire * (0.85 + 0.5 * uBright) * (0.55 + 0.6 * lit)) * open;` : /* glsl */`
    vec2 q = vP.xy; vec4 k = texture2D(uNoise, q * 0.21 + 0.3); float r = length(q / uSize.xy) + (k.r - 0.5) * 0.42 + (texture2D(uNoise, q * 0.6).g - 0.5) * 0.07, b = r * 15.0, f = fract(b), id = floor(b), h = rnd(vec3(id, 3.0, 1.0));
    vec3 one = mix(mix(vec3(0.78, 0.27, 0.12), vec3(0.96, 0.78, 0.6), h), mix(vec3(0.36, 0.13, 0.12), vec3(0.98, 0.93, 0.86), rnd(vec3(id, 8.0, 2.0))), step(0.55, rnd(vec3(id, 1.0, 5.0)))), two = one * 0.72;
    vec3 body = mix(two, one, smoothstep(0.0, 0.25, f) * (0.86 + 0.14 * sin(b * 25.0)));
    float heart = smoothstep(0.3, 0.24, r); vec3 cell; { vec2 g = q * 15.0, o = floor(g); float near = 9.0; for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) { vec2 w = o + vec2(x, y); vec2 e = w + vec2(rnd(vec3(w, 1.0)), rnd(vec3(w, 2.0))) - g; float l = dot(e, e); if (l < near) { near = l; cell = vec3(w, 1.0); } } } // small crystals in the hollow middle
    body = mix(body, vec3(0.6, 0.62, 0.74) * (0.45 + 0.8 * rnd(cell)) + 2.5 * pow(0.5 + 0.5 * sin(rnd(cell + 4.0) * 40.0 + dot(vTurn[2], vec3(30.0, 22.0, 5.0))), 24.0), heart);
    if (abs(n.z) < 0.5) body = vec3(0.33, 0.25, 0.2) * (0.6 + 0.8 * texture2D(uNoise, vP.xz * 0.8 + vP.y).g);
    c += body * (0.3 + 0.75 * clamp(dot(normalize(vTurn * n), vec3(-0.42, 0.6, 0.68)), 0.0, 1.0)) * open;`}
    c *= 1.0 + 0.25 * uBright;
    ${END}`;

let bounces = { value: 5 };
export const warm = () => { const g = new THREE.Group(); for (const id of ['ruby', 'amber', 'opal', 'agate']) g.add(buildGem(id)); return g; }; // one of each kind, to prepare in advance
export const setBounces = (tier) => { bounces.value = [6, 5, 4, 3][tier]; };
const cache = {};
function made(id) { // geometry and material are shared by every copy of a stone
  if (cache[id]) return cache[id];
  const k = CUTS[id], u = { uNoise: { value: noise }, uClear: { value: V(...k.clear) }, uIor: { value: k.ior }, uSplit: { value: k.split || 0 } };
  let geometry, fragmentShader;
  if (k.round) {
    u.uSize = { value: V(...k.size) }; fragmentShader = roundShader(k.round);
    if (k.round === 3) { // a polished slice with a wavy edge
      const s = new THREE.Shape(Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * TAU, r = 1 + 0.05 * Math.sin(a * 3 + 1) + 0.03 * Math.sin(a * 7) + 0.02 * Math.sin(a * 13); return new THREE.Vector2(Math.cos(a) * r * k.size[0], Math.sin(a) * r * k.size[1]); }));
      geometry = new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 4 }); geometry.translate(0, 0, -0.1);
    } else {
      geometry = new THREE.SphereGeometry(1, 64, 40); const p = geometry.attributes.position, n = geometry.attributes.normal, w = V();
      for (let i = 0; i < p.count; i++) { w.fromBufferAttribute(p, i); n.setXYZ(i, ...w.clone().divide(u.uSize.value).normalize().toArray()); w.multiply(u.uSize.value); p.setXYZ(i, w.x, w.y, w.z); }
    }
  } else {
    geometry = solid(k.planes); fragmentShader = facetShader;
    Object.assign(u, { uPlanes: { value: Array.from({ length: MOST }, (_, i) => new THREE.Vector4(...(k.planes[i] || [0, 0, 0, 9]))) }, uCount: { value: k.planes.length }, uEdge: { value: k.edge || 0 }, uBody: { value: k.body ?? 0.05 }, uBounces: bounces, uZone: { value: k.zone ? V(...k.zone) : V(0, 0, 0) }, uGarden: { value: k.garden || 0 } });
  }
  const mat = (bright) => new THREE.ShaderMaterial({ uniforms: { ...u, uBright: { value: bright } }, vertexShader: VERT, fragmentShader });
  return (cache[id] = { geometry, plain: mat(0), bright: mat(1), base: k.base && baseRock(k.base) });
}
const rocky = surfaced({ roughness: 0.75 });
function baseRock(colour) { const k = new Kit().as(CAVE); for (const [x, y, z, s] of [[0, -0.66, 0, 0.62], [0.42, -0.62, 0.2, 0.42], [-0.45, -0.62, 0.14, 0.42], [0, -0.6, 0.42, 0.36]]) k.add(stone(s * 40, 2), colour, x, y, z, { s, sy: s * 0.62 }); return k.mesh(rocky); }

/* One stone, about 2 units across. turn(angle) spins it the way that shows it off. */
export function buildGem(id, bright = false) {
  const k = CUTS[id], m = made(id), group = new THREE.Group(), lean = new THREE.Group(), body = new THREE.Group();
  for (const [rx, rz, s, x, y, z] of k.parts || [[0, 0, 1, 0, 0, 0]]) { const o = new THREE.Mesh(m.geometry, bright ? m.bright : m.plain); o.position.set(x, y, z); o.rotation.set(rx, 0, rz); o.scale.setScalar(s); o.castShadow = true; body.add(o); }
  if (m.base) body.add(m.base.clone());
  body.rotation.y = k.turn || 0; lean.rotation.x = k.lean; lean.add(body); group.add(lean);
  const flat = k.round || k.lean > 0.9; // these have a face, so they rock from side to side instead of showing their back
  group.userData = { id, body, lean, flat, turn(a, tip = 0) { body.rotation.y = (k.turn || 0) + (k.round ? 0 : a); lean.rotation.x = k.lean + tip; group.rotation.y = flat ? Math.sin(a) * 0.55 : 0; } };
  return group;
}
