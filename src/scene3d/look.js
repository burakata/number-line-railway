/* Shared surfaces. Every texture is made here in code, so the game stays one folder
   with nothing to download. Patterns tile every LEN units, like the land does. */
import * as THREE from 'three';
import { hash } from './kit.js';

export const GEMLIGHT = { uGemAt: { value: new THREE.Vector3() }, uGemTurn: { value: 0 }, uGemC: { value: new THREE.Color(0, 0, 0) } }; // the stone on show throws broken light on the cave walls
export const U = { time: { value: 0 }, scroll: { value: 0 }, high: { value: new THREE.Color() }, low: { value: new THREE.Color() } }; // seconds, and how far the land has moved

/* One tiling picture: R broad cloudiness, G fine grain, B and A the slope of G. */
function noiseTexture() {
  const N = 256, grid = (px, seed) => { const g = new Float32Array(px * px); for (let i = 0; i < g.length; i++) g[i] = hash(i * 1.37 + seed * 91.7); return g; };
  const layer = (px, seed) => {
    const g = grid(px, seed), out = new Float32Array(N * N), s = px / N, soft = (t) => t * t * (3 - 2 * t);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const fx = x * s, fy = y * s, x0 = fx | 0, y0 = fy | 0, u = soft(fx - x0), v = soft(fy - y0), x1 = (x0 + 1) % px, y1 = (y0 + 1) % px;
      const a = g[y0 * px + x0], b = g[y0 * px + x1], c = g[y1 * px + x0], d = g[y1 * px + x1];
      out[y * N + x] = a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    }
    return out;
  };
  const mix = (sizes, seed) => {
    const out = new Float32Array(N * N); let amp = 0.5, sum = 0;
    sizes.forEach((px, i) => { const l = layer(px, seed + i); for (let j = 0; j < out.length; j++) out[j] += l[j] * amp; sum += amp; amp *= 0.55; });
    let lo = 1e9, hi = -1e9; for (const v of out) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    return out.map((v) => (v - lo) / (hi - lo));
  };
  const broad = mix([4, 8, 16, 32, 64], 1), fine = mix([16, 32, 64, 128], 11), data = new Uint8Array(N * N * 4);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x, dx = fine[y * N + ((x + 1) % N)] - fine[y * N + ((x + N - 1) % N)], dy = fine[((y + 1) % N) * N + x] - fine[((y + N - 1) % N) * N + x];
    data[i * 4] = broad[i] * 255; data[i * 4 + 1] = fine[i] * 255;
    data[i * 4 + 2] = Math.max(0, Math.min(255, 127.5 + dx * 500)); data[i * 4 + 3] = Math.max(0, Math.min(255, 127.5 + dy * 500));
  }
  const t = new THREE.DataTexture(data, N, N);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  return t;
}
export const noise = noiseTexture();

/* A painted picture with a see-through background. Clear pixels keep the leaf colour, so edges do not go dark. */
function cutout(draw, w = 256, h = 256) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true }); draw(g, w, h);
  const d = g.getImageData(0, 0, w, h).data, out = new Uint8Array(d.length);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4, o = ((h - 1 - y) * w + x) * 4, clear = d[i + 3] < 20;
    for (let j = 0; j < 3; j++) out[o + j] = clear ? 175 : d[i + j];
    out[o + 3] = d[i + 3];
  }
  const t = new THREE.DataTexture(out, w, h);
  t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  return t;
}
const grey = (v) => { const n = Math.round(v * 255); return `rgb(${n},${n},${n})`; };
// Bottom left corner is solid, for trunks that share the same material.
export const leaves = cutout((c, w, h) => {
  for (let i = 0; i < 120; i++) {
    const a = hash(i) * 6.28, r = Math.sqrt(hash(i + 50)) * 88, x = w * 0.54 + Math.cos(a) * r, y = h * 0.46 + Math.sin(a) * r, s = 11 + hash(i + 9) * 11;
    c.save(); c.translate(x, y); c.rotate(hash(i + 31) * 6.28); c.fillStyle = grey(0.62 + (i / 120) * 0.3 + hash(i + 4) * 0.08);
    c.beginPath(); c.moveTo(-s, 0); c.quadraticCurveTo(0, -s * 0.72, s, 0); c.quadraticCurveTo(0, s * 0.72, -s, 0); c.fill(); c.restore();
  }
  c.fillStyle = '#fff'; c.fillRect(0, h - 24, 24, 24);
});
export const needles = cutout((c, w, h) => { // a fir branch pointing up the picture
  c.lineCap = 'round';
  const twig = (x, y, a, len, shade) => {
    for (let i = 0; i < len; i += 2.6) {
      const px = x + Math.sin(a) * i, py = y - Math.cos(a) * i, n = (1 - i / len) * 15 + 6;
      for (const s of [-1, 1]) { c.strokeStyle = grey(shade + hash(i + x + s) * 0.2); c.lineWidth = 2.6; c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.sin(a + s * 0.85) * n, py - Math.cos(a + s * 0.85) * n); c.stroke(); }
    }
  };
  for (let i = 0; i < 9; i++) { const y = h * 0.9 - i * 21, l = (1 - i / 10) * 100 + 18; for (const s of [-1, 1]) twig(w / 2, y, s * 1.02, l, 0.52 + i * 0.02); }
  twig(w / 2, h * 0.96, 0, h * 0.9, 0.68);
  c.fillStyle = '#fff'; c.fillRect(0, h - 24, 24, 24);
});

/* Brick, tiles, boards, stone, bark and rock, drawn in the shader from the position on the
   model. The Kit writes which one each piece is made of (kit.as). */
export const PLAIN = 0, BRICK = 1, TILES = 2, BOARDS = 3, STONE = 4, PLANKS = 5, BARK = 6, ROCK = 7, PAVING = 8, CAVE = 9;
const SURFACE = /* glsl */`
  vec3 an = abs(vLN); vec2 q = an.y > 0.86 ? vLP.xz : an.x > an.z ? vLP.zy : vLP.xy;
  vec4 nA = texture2D(uNoise, q * 0.07 + vLP.z * 0.013), nB = texture2D(uNoise, q * 0.43);
  float bump = 0.0, k = floor(vSurf + 0.5); vec3 c0 = diffuseColor.rgb;
  c0 *= 0.9 + 0.2 * nA.r;
  if (k == 1.0 || k == 4.0 || k == 8.0) {
    vec2 size = k == 1.0 ? vec2(0.34, 0.125) : k == 4.0 ? vec2(0.72, 0.36) : vec2(1.0, 0.75);
    vec2 b = q / size; float row = floor(b.y); b.x += 0.5 * mod(row, 2.0);
    float fade = 1.0 - smoothstep(0.25, 0.8, max(fwidth(b.x), fwidth(b.y)));
    vec2 f = fract(b), e = (0.5 - abs(f - 0.5)) * size; float gap = k == 1.0 ? 0.014 : 0.018;
    float solid = smoothstep(gap * 0.4, gap * 1.6, min(e.x, e.y));
    float r = fract(sin(dot(floor(b), vec2(12.98, 78.2))) * 43758.5);
    vec3 tone = c0 * (0.8 + 0.36 * r + 0.14 * (nB.g - 0.5));
    c0 = mix(c0, mix(k == 1.0 ? mix(c0, vec3(0.62, 0.57, 0.5), 0.6) : c0 * 0.55, tone, solid), fade);
    bump = (solid * 0.016 + nB.g * 0.008) * fade;
  } else if (k == 2.0) {
    vec2 b = vec2(q.x / 0.3, q.y / 0.2); float row = floor(b.y); b.x += 0.5 * mod(row, 2.0);
    float fade = 1.0 - smoothstep(0.25, 0.8, max(fwidth(b.x), fwidth(b.y)));
    vec2 f = fract(b); float lip = smoothstep(0.0, 0.22, f.y - 0.18 * pow(abs(f.x - 0.5) * 2.0, 3.0)), r = fract(sin(dot(floor(b), vec2(41.3, 17.1))) * 9871.3);
    c0 = mix(c0, c0 * (0.72 + 0.42 * r) * (0.55 + 0.45 * lip) * (1.0 - 0.3 * smoothstep(0.42, 0.5, abs(f.x - 0.5))), fade);
    bump = (1.0 - f.y) * 0.03 * lip * fade;
  } else if (k == 3.0 || k == 5.0) {
    vec2 w = k == 3.0 ? q : q.yx; float b = w.x / 0.3, f = fract(b), fade = 1.0 - smoothstep(0.3, 0.9, fwidth(b));
    float r = fract(sin(floor(b) * 91.7) * 4371.1), grain = texture2D(uNoise, vec2(w.x * 1.7, w.y * 0.12 + r)).g, groove = smoothstep(0.0, 0.09, min(f, 1.0 - f));
    c0 *= mix(1.0, (0.78 + 0.3 * r) * (0.8 + 0.4 * grain) * (0.45 + 0.55 * groove), fade); bump = (groove * 0.018 + grain * 0.012) * fade;
  } else if (k == 6.0) {
    float g = texture2D(uNoise, vec2(q.x * 0.9, q.y * 0.2)).g * 0.6 + texture2D(uNoise, vLP.xz * 0.5 + vLP.y * 0.1).g * 0.4;
    c0 *= 0.55 + 0.9 * g; bump = g * 0.07;
  } else if (k == 7.0) {
    float g = nB.g * 0.6 + texture2D(uNoise, q * 0.19).r * 0.7; c0 *= 0.62 + 0.62 * g;
    c0 = mix(c0, vec3(0.2, 0.27, 0.09), smoothstep(0.45, 0.95, vLN.y) * smoothstep(0.5, 0.75, nA.r) * 0.45); bump = g * 0.12;
  } else if (k == 9.0) { // cave rock: layered, with veins and specks that catch the light
    float g = nB.g * 0.6 + texture2D(uNoise, q * 0.19).r * 0.7, l = texture2D(uNoise, vec2(q.x * 0.05, q.y * 0.5 + nA.r * 0.8)).g; c0 *= (0.55 + 0.65 * g) * (0.8 + 0.4 * l);
    c0 += vec3(0.5, 0.52, 0.62) * smoothstep(0.03, 0.0, abs(nA.r - 0.5)) * smoothstep(0.35, 0.8, nB.g) * 0.35 + vec3(0.9, 0.85, 1.0) * smoothstep(0.86, 0.93, texture2D(uNoise, q * 1.9).g) * 0.35; bump = g * 0.13 + l * 0.05;
  } else { c0 *= 0.94 + 0.12 * nB.g; bump = nB.g * 0.004; }
  diffuseColor.rgb = c0;`;
const BUMP = /* glsl */`
  { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx);
    float det = dot(sx, r1) * faceDirection; vec3 gr = sign(det) * (dFdx(bump) * r1 + dFdy(bump) * r2);
    normal = normalize(abs(det) * normal - gr); }`;

const DAPPLE = /* glsl */`
  if (k == 9.0 && uGemC.r + uGemC.g + uGemC.b > 0.01) {
    vec3 w = vWP - uGemAt; float far = length(w); w /= far; float c = cos(uGemTurn), s = sin(uGemTurn); w.xz = mat2(c, s, -s, c) * w.xz;
    vec2 g = w.xy / (0.55 + abs(w.z)) * 1.9; vec3 l;
    for (int i = 0; i < 3; i++) { vec2 o = g * (1.0 + float(i) * 0.012); float a = texture2D(uNoise, o * 0.23 + 0.1).r, b = texture2D(uNoise, o * 0.31 + vec2(0.6, uGemTurn * 0.02)).r, v = pow(1.0 - min(1.0, abs(a - b) * 4.5), 6.0); if (i == 0) l.r = v; else if (i == 1) l.g = v; else l.b = v; }
    totalEmissiveRadiance += (uGemC * 0.75 + 0.25 * dot(uGemC, vec3(0.33))) * l * (0.35 + diffuseColor.rgb) * smoothstep(17.0, 3.0, far) * max(0.15, dot(normalize(vLN), -normalize(vWP - uGemAt)));
  }`;

export function surfaced(options = {}, Type = THREE.MeshStandardMaterial) {
  const m = new Type({ vertexColors: true, roughness: 0.85, metalness: 0, envMapIntensity: 0.8, ...options });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, GEMLIGHT); s.uniforms.uNoise = { value: noise };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float surf; varying float vSurf; varying vec3 vLP, vLN, vWP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = (modelMatrix * vec4(position, 1.0)).xyz; vSurf = surf; vLP = position; vLN = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uNoise; uniform vec3 uGemAt, uGemC; uniform float uGemTurn; varying float vSurf; varying vec3 vLP, vLN, vWP;')
      .replace('#include <emissivemap_fragment>', DAPPLE)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + SURFACE)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + BUMP);
  };
  m.customProgramCacheKey = () => 'surfaced';
  return m;
}

/* What shiny things reflect: this landscape's sky, a bright sun patch and a dark treeline. */
export function surroundings(renderer, p) {
  const world = new THREE.Scene(), up = new THREE.Vector3(...p.from).normalize();
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { a: { value: new THREE.Color(p.sky[0]) }, b: { value: new THREE.Color(p.sky[1]) }, g: { value: new THREE.Color(p.ground[0]) }, s: { value: new THREE.Color(p.sun) }, d: { value: up }, k: { value: p.night ? 0.35 : 1 } },
    vertexShader: 'varying vec3 v; void main() { v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */`varying vec3 v; uniform vec3 a, b, g, s, d; uniform float k;
      void main() { vec3 n = normalize(v); float hill = 0.05 + 0.04 * sin(n.x * 9.0) + 0.03 * sin(n.z * 14.0);
        vec3 c = mix(b * 1.25, a, smoothstep(0.0, 0.7, n.y)); c = mix(g * 0.35, c, smoothstep(hill - 0.02, hill + 0.02, n.y)); c = mix(c, g * 0.55, smoothstep(0.0, -0.3, n.y));
        c += s * k * (smoothstep(0.955, 0.985, dot(n, d)) * 9.0 + pow(max(0.0, dot(n, d)), 6.0) * 0.5) + vec3(1.0) * k * 0.9 * smoothstep(0.12, 0.0, abs(n.y - 0.62)) * smoothstep(0.1, 0.6, n.z);
        gl_FragColor = vec4(c, 1.0); }` });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), m); world.add(ball);
  const pm = new THREE.PMREMGenerator(renderer), out = pm.fromScene(world, 0.01).texture;
  pm.dispose(); ball.geometry.dispose(); m.dispose();
  return out;
}
