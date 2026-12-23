/* The camera: soft contact shadows, depth of field, glow round bright lights, and a final
   colour grade. Slow devices drop these one by one (level 0 full, 1 rougher edges,
   2 no soft shadows or blur and edges smoothed afterwards, 3 straight to the screen). */
import * as THREE from 'three';

const VERT = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const DEPTH = /* glsl */`uniform sampler2D tDepth; uniform mat4 uInv; varying vec2 vUv;
  vec3 at(vec2 uv) { vec4 p = uInv * vec4(uv * 2.0 - 1.0, textureLod(tDepth, uv, 0.0).x * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
  float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }`;

export function createFinish(renderer) {
  const quad = new THREE.Mesh(new THREE.BufferGeometry(), null), stage = new THREE.Scene(), eye = new THREE.Camera();
  quad.geometry.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  quad.geometry.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
  quad.frustumCulled = false; stage.add(quad);
  const make = (uniforms, fragmentShader) => new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader, depthTest: false, depthWrite: false });
  const v = (value) => ({ value });

  const shade = make({ tDepth: v(null), uInv: v(new THREE.Matrix4()), uSize: v(new THREE.Vector2()), uScale: v(1) }, DEPTH + /* glsl */`
    uniform vec2 uSize; uniform float uScale;
    void main() {
      if (texture2D(tDepth, vUv).x > 0.99999) { gl_FragColor = vec4(1.0); return; }
      vec3 p = at(vUv), dx = dFdx(p), dy = dFdy(p), n = normalize(cross(dx, dy)); float sum = 0.0, a = dither(gl_FragCoord.xy) * 6.2831, reach = min(1.5 * uScale / -p.z, 0.09);
      for (int i = 0; i < 12; i++) {
        float r = (float(i) + 0.5) / 12.0; a += 2.39996;
        vec3 w = at(vUv + vec2(cos(a) * uSize.y / uSize.x, sin(a)) * r * reach) - p;
        sum += max(0.0, dot(w, n) - 0.03 + p.z * 0.0004) / (dot(w, w) + 0.06) * step(dot(w, w), 9.0);
      }
      gl_FragColor = vec4(vec3(clamp(1.0 - sum / 12.0 * 1.25, 0.0, 1.0)), 1.0);
    }`);
  const bright = make({ t: v(null), uPx: v(new THREE.Vector2()), uCut: v(1) }, /* glsl */`uniform sampler2D t; uniform vec2 uPx; uniform float uCut; varying vec2 vUv;
    void main() { vec3 c = vec3(0.0); for (int i = 0; i < 4; i++) c += min(texture2D(t, vUv + uPx * vec2(i < 2 ? -1.0 : 1.0, i == 0 || i == 2 ? -1.0 : 1.0)).rgb, 6.0);
      c *= 0.25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(uCut, uCut + 0.7, l), 1.0); }`);
  const blur = make({ t: v(null), uDir: v(new THREE.Vector2()) }, /* glsl */`uniform sampler2D t; uniform vec2 uDir; varying vec2 vUv;
    void main() { vec3 c = texture2D(t, vUv).rgb * 0.2; float w[4]; w[0] = 0.17; w[1] = 0.12; w[2] = 0.075; w[3] = 0.035;
      for (int i = 0; i < 4; i++) { vec2 o = uDir * (float(i) * 1.6 + 1.3); c += (texture2D(t, vUv + o).rgb + texture2D(t, vUv - o).rgb) * w[i]; } gl_FragColor = vec4(c, 1.0); }`);
  const last = make({ tDepth: v(null), uInv: shade.uniforms.uInv, tScene: v(null), tShade: v(null), tGlow: v(null), tHaze: v(null), uPx: v(new THREE.Vector2()), uHalf: v(new THREE.Vector2()), uFull: v(1), uGlow: v(0.5), uWarm: v(new THREE.Color('#fff')), uH: v(800) }, DEPTH + /* glsl */`
    uniform sampler2D tScene, tShade, tGlow, tHaze; uniform vec2 uPx, uHalf; uniform float uFull, uGlow, uH; uniform vec3 uWarm;
    float soft(float z) { float d = -z - 38.0; return clamp(d > 0.0 ? (d - 14.0) / 60.0 : (-d - 7.0) / 16.0, 0.0, 1.0); }
    float tone(vec3 c) { float l = dot(c, vec3(0.299, 0.587, 0.114)); return l / (1.0 + l); }
    vec3 near(vec2 o) { return textureLod(tScene, vUv + o, 0.0).rgb; }
    // Smooth jagged edges by blending along them (the FXAA method)
    vec3 smoothed(vec3 c) {
      float m = tone(c), a = tone(near(uPx * vec2(-1.0, -1.0))), b = tone(near(uPx * vec2(1.0, -1.0))), d = tone(near(uPx * vec2(-1.0, 1.0))), e = tone(near(uPx));
      float lo = min(m, min(min(a, b), min(d, e))), hi = max(m, max(max(a, b), max(d, e)));
      if (hi - lo < max(0.02, hi * 0.1)) return c;
      vec2 dir = vec2(-((a + b) - (d + e)), (a + d) - (b + e));
      dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + max((a + b + d + e) * 0.03, 0.008)), -6.0, 6.0) * uPx;
      vec3 p = 0.5 * (near(dir * -0.1667) + near(dir * 0.1667)), q = p * 0.5 + 0.25 * (near(dir * -0.5) + near(dir * 0.5)); float t = tone(q);
      return t < lo || t > hi ? p : q;
    }
    void main() {
      vec3 c = texture2D(tScene, vUv).rgb; float ao = 1.0;
      if (uFull > 0.5) {
        float z = at(vUv).z, r = soft(z) * uH * 0.0042;
        if (r > 0.6) { // blur from things at the same distance only, so nothing smears off the train
          vec3 sum = c; float n = 1.0, a = dither(gl_FragCoord.xy) * 6.2831;
          for (int i = 0; i < 14; i++) { a += 2.39996; vec2 o = vUv + vec2(cos(a), sin(a)) * sqrt((float(i) + 0.5) / 14.0) * r * uPx; float w = smoothstep(-9.0, -3.0, z - at(o).z + (z > -31.0 ? 9.0 : 0.0)); sum += min(textureLod(tScene, o, 0.0).rgb, 8.0) * w; n += w; }
          c = sum / n;
        }
        ao = 0.0; for (int i = 0; i < 9; i++) ao += textureLod(tShade, vUv + uHalf * vec2(mod(float(i), 3.0) - 1.0, floor(float(i) / 3.0) - 1.0) * 1.3, 0.0).r;
        ao = mix(ao / 9.0, 1.0, smoothstep(55.0, 110.0, -z));
      } else c = smoothed(c);
      c *= mix(vec3(0.42, 0.46, 0.62), vec3(1.0), ao);
      c += (texture2D(tGlow, vUv).rgb * 0.6 + texture2D(tHaze, vUv).rgb) * uGlow;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, 1.1) * uWarm;
      vec2 e = vUv - 0.5; c *= 1.0 - dot(e, e) * 0.34;
      gl_FragColor = vec4(max(c, 0.0), 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb += (dither(gl_FragCoord.xy + 7.0) - 0.5) / 255.0;
    }`);

  const half = (o = {}) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, ...o });
  let main = null; const ao = half({ type: THREE.UnsignedByteType }), g1 = half(), g2 = half(), h1 = half(), h2 = half();
  const pass = (material, target) => { quad.material = material; renderer.setRenderTarget(target); renderer.render(stage, eye); };
  let level = 0, W = 0, H = 0;
  return {
    warm: last.uniforms.uWarm.value, glow: last.uniforms.uGlow, cut: bright.uniforms.uCut,
    size(w, h, l) {
      level = l; W = w; H = h; if (l === 3) return; const samples = [4, 2, 0, 0][l];
      if (!main || main.samples !== samples) { main?.depthTexture.dispose(); main?.dispose(); main = half({ depthBuffer: true, samples, type: THREE.UnsignedInt101111Type, format: THREE.RGBFormat, depthTexture: new THREE.DepthTexture(4, 4) }); }
      main.setSize(w, h); const s = (t, d) => t.setSize(Math.max(1, Math.round(w / d)), Math.max(1, Math.round(h / d)));
      s(ao, 2); s(g1, 4); s(g2, 4); s(h1, 12); s(h2, 12);
    },
    render(scene, camera) {
      if (level === 3) { renderer.setRenderTarget(null); renderer.render(scene, camera); return; }
      renderer.setRenderTarget(main); renderer.render(scene, camera);
      shade.uniforms.uInv.value.copy(camera.projectionMatrixInverse);
      if (level < 2) { const s = shade.uniforms; s.tDepth.value = main.depthTexture; s.uSize.value.set(W, H); s.uScale.value = camera.projectionMatrix.elements[5] * 0.5; pass(shade, ao); }
      const b = (from, to, x, y) => { blur.uniforms.t.value = from.texture; blur.uniforms.uDir.value.set(x / from.width, y / from.height); pass(blur, to); };
      bright.uniforms.t.value = main.texture; bright.uniforms.uPx.value.set(1 / W, 1 / H); pass(bright, g1);
      b(g1, g2, 1, 0); b(g2, g1, 0, 1); b(g1, h1, 2, 0); b(h1, h2, 0, 1); b(h2, h1, 1, 0); b(h1, h2, 0, 1);
      const l = last.uniforms; l.tScene.value = main.texture; l.tDepth.value = main.depthTexture; l.tShade.value = ao.texture; l.tGlow.value = g1.texture; l.tHaze.value = h2.texture;
      l.uPx.value.set(1 / W, 1 / H); l.uHalf.value.set(2 / W, 2 / H); l.uFull.value = level < 2 ? 1 : 0; l.uH.value = H; pass(last, null);
    },
  };
}
