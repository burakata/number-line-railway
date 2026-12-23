/* The model railway. Same controls as the flat scene in ../scene.js, which takes
   over on devices that cannot run this one. */
import * as THREE from 'three';
import { buildTrain, glass } from './train.js';
import { buildPlace, buildStation, PLACES, LEN } from './world.js';
import { buildSky, buildSmoke, buildMotes } from './nature.js';
import { createFinish } from './finish.js';
import { U, surroundings } from './look.js';
import { buildBlock, FOUND } from './blocks.js';
import { buildTruck } from './truck.js';
import { hash } from './kit.js';
import { buildGem, setBounces } from './gem.js';
import { buildMine, CAVERN } from './mine.js';

const MINE = PLACES.push(CAVERN) - 1, UNDER = ['mine', 'cart', 'gems']; // the mine is lit like a landscape, and these ways to play happen there

const LOOK = { // extra colours the flat scene does not need
  pip: { roof: '#d9d2c0', wheel: '#2c6b4a', body: '#2f7d55', dark: '#1d4a35', trim: '#e2b04a' },
  buttercup: { roof: '#3c4354', wheel: '#c9a227', body: '#e6ae2b', dark: '#2a3350', trim: '#f7f3e8' },
  bluebell: { roof: '#e4ddcb', wheel: '#b8483c', body: '#2c5fa8', dark: '#1a3563', trim: '#d9a640' },
  poppy: { roof: '#59606e', wheel: '#5c6473', body: '#b83a31', dark: '#5e1f1c', trim: '#f0e3c4' },
  comet: { roof: '#3f5563', wheel: '#5c6473', body: '#1f7f8f', dark: '#123f55', trim: '#f0e3c4' },
  nightowl: { roof: '#2a2540', wheel: '#a63a3a', body: '#453a7a', dark: '#231d45', trim: '#e2a94a' },
  arrow: { roof: '#c3cad8', wheel: '#5c6473', body: '#e6eaf1', dark: '#5b6d95', trim: '#c23a6b' },
  zero: { roof: '#27335c', wheel: '#5c6473', body: '#22305f', dark: '#121a38', trim: '#4fe0c6' },
};
const styled = (t) => ({ ...t, ...LOOK[t.id] });

function create(canvas, TRAINS) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.16;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(20, 2, 4, 900);
  scene.fog = new THREE.Fog('#fff', 60, 160); renderer.info.autoReset = false;
  const finish = createFinish(renderer), sky = buildSky(), motes = buildMotes(), airs = []; scene.add(sky.mesh, motes.mesh);

  const sun = new THREE.DirectionalLight('#fff', 3), fill = new THREE.HemisphereLight('#dfeaff', '#8a7a62', 1), lampGlow = new THREE.PointLight('#ffc766', 0, 26, 1.6);
  sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); sun.shadow.normalBias = 0.04; sun.shadow.bias = -0.0005; sun.shadow.radius = 2.2;
  Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 30, bottom: -22, near: 1, far: 110 });
  sun.target.position.set(0, 0, -8);
  scene.add(sun, sun.target, fill, lampGlow);

  // The rails never move: worn bright on top, rusty at the sides
  for (const z of [-0.78, 0.78]) for (const [h, w, y, look] of [[0.05, 0.13, 0.435, { color: '#dfe5ee', roughness: 0.16, metalness: 1, envMapIntensity: 1.4 }], [0.1, 0.05, 0.37, { color: '#6b4a3a', roughness: 0.7, metalness: 0.4 }], [0.03, 0.2, 0.315, { color: '#6b4a3a', roughness: 0.7, metalness: 0.4 }]]) {
    const r = new THREE.Mesh(new THREE.BoxGeometry(400, h, w), new THREE.MeshStandardMaterial(look)); r.position.set(0, y, z); r.receiveShadow = true; scene.add(r);
  }

  const PUFFS = 150, puffs = Array.from({ length: PUFFS }, () => ({ life: 0, x: 0, y: 0, z: 0, s: 1, vx: 0, vy: 0, vz: 0 }));
  const smoke = buildSmoke(PUFFS); scene.add(smoke.mesh);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(3.4, 22, 24, 12, true), new THREE.MeshBasicMaterial({ color: '#ffe9ae', vertexColors: true, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  { // bright at the lamp, gone by the far end
    const y = beam.geometry.attributes.position, c = new Float32Array(y.count * 3);
    for (let i = 0; i < y.count; i++) c.fill(Math.max(0, y.getY(i) / 22 + 0.5) ** 2, i * 3, i * 3 + 3);
    beam.geometry.setAttribute('color', new THREE.BufferAttribute(c, 3));
  }
  beam.rotation.z = Math.PI / 2; beam.visible = false; scene.add(beam);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(1, 60, 1), new THREE.MeshBasicMaterial({ color: '#161b2c', fog: false })); wall.visible = false; scene.add(wall);

  const places = [], stations = [buildStation(), buildStation()];
  stations.forEach((s) => { s.group.visible = false; scene.add(s.group); });
  document.fonts?.ready.then(() => stations.forEach((s) => s.name && s.redraw()));

  const S = { mph: 0, shown: 0, x: 0, time: 0, place: -1, next: null, shake: 0, puff: 0, mode: 'home', power: 0, forward: 0, drawn: false };
  const cam = { x: 0, y: 7, z: 40, tx: 0, ty: 3, fov: 18, part: 1, set: false };
  let train = null, trainId = '', W = 0, H = 0, slow = 0, frames = 0;
  // Integrated and phone graphics start one step down. Any device drops further by itself if it cannot keep up.
  let tier = (() => { const gl = renderer.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info'), name = e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; return /nvidia|geforce|rtx|radeon (rx|pro)|apple m\d|arc\(tm\)/i.test(name) ? 0 : /swiftshader|llvmpipe|basic render/i.test(name) ? 3 : 1; })();
  const FRONT = 2;

  function show(i) {
    if (S.place === i) return;
    if (places[S.place]) { places[S.place].visible = false; places[S.place].userData.still.visible = false; }
    S.place = i;
    if (!places[i]) { places[i] = i === MINE ? cavern() : buildPlace(i); scene.add(places[i], places[i].userData.still); airs[i] = surroundings(renderer, PLACES[i]); thin(places[i]); }
    places[i].visible = places[i].userData.still.visible = true;
    const p = PLACES[i];
    sky.set(p); smoke.set(p); motes.set(p); scene.environment = airs[i]; finish.warm.set(p.night ? '#f2f5ff' : '#fffaf0'); finish.glow.value = p.glare ?? (p.night ? 0.85 : 0.42); finish.cut.value = p.cut ?? (p.night ? 0.75 : 1.05); stations.forEach((s) => { s.night = !!p.night; });
    scene.fog.color.set(p.fog); scene.fog.near = p.near; scene.fog.far = p.far;
    sun.color.set(p.sun); sun.intensity = p.power; sun.position.set(p.from[0], p.from[1], p.from[2] - 8);
    fill.intensity = p.fill; U.high.value.set(p.sky[0]).lerp(new THREE.Color(p.sky[1]), 0.6).lerp(new THREE.Color(p.sun), 0.25).multiplyScalar(p.night ? 0.42 : 0.5); U.low.value.set(p.ground[0]).multiplyScalar(0.3); scene.environmentIntensity = p.night ? 0.75 : 0.62;
    glass.emissiveIntensity = p.night ? 1.5 : i === 4 ? 0.9 : i === 3 ? 0.35 : 0;
    beam.visible = !!p.night;
    power();
  }
  let mine = null;
  function cavern() {
    mine = buildMine(puff, lampGlow);
    Object.assign(mine.group.userData, { still: new THREE.Group(), ridges: new THREE.Group() });
    return mine.group;
  }
  function power() { const w = places[S.place]?.userData.windows; if (w) w.emissiveIntensity = S.power * (PLACES[S.place].night ? 1.7 : S.place > 2 ? 1.1 : 0.55); }
  // Slower devices get thinner grass
  function thin(place) { place.traverse((o) => { if (o.userData.full) o.geometry.instanceCount = Math.round(o.userData.full * [1, 0.8, 0.5, 0.25][tier]); }); }

  /* ----- Clearing the line ----- */
  const thrown = [];
  // tall: how many units of height to show. The right-hand edge decides where the next block appears.
  const clearView = (a) => ({ x: 9, tx: Math.min(6.5, 3 + a * 1.2), y: 6.6, ty: 3.4, tall: Math.max(9.4, 17 / a) });
  const edge = () => { const a = W / (H * S.part) || 2, v = clearView(a); return v.tx + (v.tall * a) / 2; };
  let block = null, shot = null, count = 0;
  const ball = new THREE.Vector3();
  function spawn(ahead) {
    const kinds = FOUND[S.place]; block = buildBlock(kinds[count % kinds.length], ++count);
    block.group.position.x = edge() + ahead; scene.add(block.group);
  }
  function scatter(force, more) {
    if (!block) return;
    const x = block.group.position.x;
    block.burst(force); thrown.push(block); block = null; S.shake = force > 0.8 ? 0.7 : 0.3;
    for (let i = 0; i < (calm.matches ? 6 : 22); i++) puff(x + hash(S.time + i) - 0.5, 1 + hash(i) * 1.6, hash(i + 4) * 3 - 1.5, 1.3 * force, hash(i + S.time) * 14 - 3, hash(i + 2) * 9, hash(i + 8) * 14 - 7);
    if (more) { S.mph = 0; S.shown = calm.matches ? 40 : 105; spawn(2.5); } else S.mph = 80;
  }
  function clearLine() { for (const b of [block, ...thrown]) if (b) { scene.remove(b.group); b.dispose(); } block = shot = null; thrown.length = 0; }
  function puff(x, y, z, s, vx = 0, vy = 0, vz = 0) { Object.assign(puffs.reduce((a, b) => (a.life < b.life ? a : b)), { life: 1, x, y, z, s, vx, vy, vz }); }

  /* ----- The coal run ----- */
  let truck = null, coal = null, coalX = 0; // coal: the game being played, from ../coal.js
  // The truck sits near the left edge, so there is time to see what is coming.
  const coalView = (a) => { const tall = Math.max(9.6, 15.5 / a); return { x: tall * a * 0.3 + 2, tx: tall * a * 0.3, y: 6.4, ty: 3.5, tall }; };

  /* ----- The gem mine ----- */
  const mineView = (a) => { const f = mine.focus, tall = f ? Math.max(6.4, 9.5 / a) : Math.max(8.4, 15 / a); return { x: f ? f.x * 0.8 : 2, tx: f ? f.x + (a > 1.6 ? 0.5 : 0) : 0, y: 6.2, ty: f ? 2.75 : 3.1, tall }; };
  const gemView = (a) => { const tall = Math.max(4.9, 4.2 / a); return { x: 1.5, tx: 0, y: 5.4, ty: 3.05 + tall * Math.min(0.17, 30 / (H * S.part)), tall }; }; // clear of the buttons at the top
  const cartView = (a) => ({ x: 0, tx: 0, y: 7.6, ty: 5.5, tall: Math.max(11.4, 16.6 / a) });

  function resize() {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return false;
    const w = Math.round(box.width), h = Math.round(box.height);
    // The canvas fills the window, but the train has to be seen in the part the page leaves clear.
    S.part = Math.max(0.15, Math.min(1, canvas.parentElement.offsetHeight / h));
    if (w !== W || h !== H) { W = w; H = h; quality(); camera.aspect = w / h; cam.set = false; }
    return true;
  }
  function quality() {
    const ratio = Math.min(devicePixelRatio || 1, [1.5, 1.25, 1, 1][tier]);
    setBounces(tier); renderer.setPixelRatio(ratio); renderer.setSize(W, H, false); finish.size(Math.round(W * ratio), Math.round(H * ratio), tier); places.forEach((p) => p && thin(p));
    sun.castShadow = tier < 3; const map = tier < 1 ? 2048 : tier < 2 ? 1536 : 1024; if (sun.shadow.mapSize.x !== map) { sun.shadow.mapSize.set(map, map); sun.shadow.map?.dispose(); sun.shadow.map = null; }
  }

  function aim(dt) {
    // tall: how many units of height to show. Wide screens still need the train to read well.
    const a = camera.aspect / S.part, wide = Math.min(1, Math.max(0, (a - 1.4) / 2.6));
    const view = S.mode === 'landing' ? { x: 8, tx: a < 1 ? 0 : -3.5, y: 5, ty: a < 1 ? 6 : 6.4, tall: Math.max(16, 15 / a) }
      : S.mode === 'clear' ? clearView(a)
      : S.mode === 'coal' ? coalView(a)
      : S.mode === 'mine' ? mineView(a)
      : S.mode === 'cart' ? cartView(a)
      : S.mode === 'gems' ? gemView(a)
      : S.mode === 'story' ? { x: 7.5, tx: 6.2 - wide * 0.4, y: 6.2, ty: 3.5, tall: Math.max(7.6, 13 / a) }
      : S.mode === 'run' ? { x: 2 + wide * 3, tx: -3.5 + wide * 1.5, y: 7.6, ty: 3.6, tall: Math.max(9.5, 19 / a) }
      : { x: 3 + wide * 2, tx: 1.8 - wide * 4, y: 7.2, ty: 3.9, tall: Math.max(10.2, 21 / a) };
    const fov = (2 * Math.atan(view.tall / S.part / 2 / 40) * 180) / Math.PI, t = cam.set ? 1 - Math.exp(-dt * 2.6) : 1;
    for (const key of ['x', 'y', 'tx', 'ty']) cam[key] += (view[key] - cam[key]) * t;
    cam.fov += (fov - cam.fov) * t; cam.part += (S.part - cam.part) * t; cam.set = true;
    const sway = calm.matches ? 0 : Math.sin(S.time * 0.35) * 0.35, rattle = calm.matches ? 0 : (S.shown / 186) ** 2 * 0.035 * Math.sin(S.time * 41) + S.shake * 0.16 * Math.sin(S.time * 60);
    camera.position.set(cam.x + sway, cam.y + rattle, 38);
    camera.lookAt(cam.tx, cam.ty + rattle, 0);
    camera.fov = cam.fov; camera.setViewOffset(W, H, 0, (H * (1 - cam.part)) / 2, W, H);
  }

  function frame(dt) {
    if (!resize()) return;
    if (S.place < 0) show(0);
    S.time += dt; U.time.value = calm.matches ? S.time * 0.25 : S.time;
    const pace = calm.matches ? 0.25 : 1;
    S.shown += (S.mph - S.shown) * Math.min(1, dt * (S.mph < S.shown ? 4 : 1.6));
    if (S.shown < 0.3 && !S.mph) S.shown = 0;
    let step = S.shown * 0.24 * dt * pace;
    if (block && block.u !== null) { // time left decides how close it is, and the whole world moves to match
      const near = train.position.x + 2.6, now = block.group.position.x;
      block.from ??= now;
      step = Math.max(0, now - (near + (block.from - near) * (1 - block.u) ** 1.2));
      if (dt) S.shown = step / dt / 0.24;
    }
    if (coal) { step = coal.x - coalX; coalX = coal.x; S.shown = 45; }
    S.x += step;
    S.shake = Math.max(0, S.shake - dt * 2.2);

    if (wall.visible) { // passing behind a wall hides the change of scenery
      wall.position.x -= Math.max(150, 260) * dt;
      if (S.next !== null && wall.position.x < 6) { show(S.next); S.next = null; stations.forEach((s) => { s.group.visible = false; }); }
      if (wall.position.x < -170) wall.visible = false;
    }
    if (block) { block.group.position.x -= step; block.tick(dt, S.time); }
    for (let i = thrown.length - 1; i >= 0; i--) { const b = thrown[i]; b.group.position.x -= step; if (!b.tick(dt, S.time)) { scene.remove(b.group); b.dispose(); thrown.splice(i, 1); } }
    if (shot) {
      shot.t += dt / 0.2; const to = block ? block.group.position.x : 12, u = Math.min(1, shot.t);
      ball.set(train.position.x + 0.6 + (to - train.position.x - 0.6) * u, 2.3 + Math.sin(u * Math.PI) * 0.7, 0);
      for (let i = 0; i < 4; i++) puff(ball.x - i * 0.7, ball.y + hash(i + S.time) * 0.6 - 0.3, 0, 1.1, 4, 0, hash(S.time * 3 + i) * 3 - 1.5);
      if (u >= 1) { const more = shot.more; shot = null; scatter(1, more); }
    }
    const land = places[S.place];
    if (S.place !== MINE) land.position.x = -LEN - (S.x % LEN) + LEN * 0.42;
    U.scroll.value = S.x % LEN;
    for (const r of land.userData.ridges.children) r.position.x = -((S.x * r.userData.slide) % r.userData.turn) + r.userData.turn / 2;
    for (const s of stations) if (s.group.visible) {
      s.group.position.x -= step; s.tick(dt, S.time);
      if (s.group.position.x < -110) s.group.visible = false;
      if (s.waiting && s.group.position.x < 16) { s.open(); s.waiting = false; }
    }
    const near = stations.filter((s) => s.group.visible).sort((a, b) => Math.abs(a.group.position.x) - Math.abs(b.group.position.x))[0];
    if (S.place === MINE) { const a = W / (H * S.part); mine.tick(dt, S.time, calm.matches, a * (UNDER.includes(S.mode) ? Math.max(8.4, 15 / a) : 10)); }
    else lampGlow.intensity = near ? near.light * (PLACES[S.place].night ? 26 : 12) : 0;
    if (near && S.place !== MINE) lampGlow.color.set('#ffc766'), lampGlow.position.set(near.group.position.x + 9.5, 4.6, -1.6);

    const want = S.mode === 'run' && !calm.matches ? Math.min(3.5, S.shown * 0.022) : 0;
    S.forward += (want - S.forward) * Math.min(1, dt * 2);
    train.position.x = FRONT + S.forward;
    train.position.y = 0.46 + (calm.matches ? 0 : Math.sin(S.time * 34) * 0.012 * Math.min(1, S.shown / 60)) + (trainId === 'zero' ? Math.sin(S.time * 2.4) * 0.06 : 0);
    train.userData.roll(S.x);
    beam.position.set(train.position.x + 11, 2.9, 0);
    if (coal) truck.draw(coal, S.time, calm.matches);

    const stack = train.userData.chimney;
    S.puff -= dt * (3.4 + S.shown / 6);
    if (stack && S.puff < 0 && !coal && S.place !== MINE) {
      S.puff = 1; puff(train.position.x + stack[0], 0.46 + stack[1] + 0.1, 0, 0.62 + hash(S.time) * 0.45, 0, 1.6);
    }
    puffs.forEach((p, i) => {
      if (p.life > 0) { p.life -= dt * 0.7; p.x += p.vx * dt - step * 0.82 - dt * 0.25; p.y += dt * (0.9 + p.life + p.vy); p.z += dt * (p.vz - 0.35); const drag = Math.exp(-dt * 4); p.vx *= drag; p.vy *= drag; p.vz *= drag; }
      const s = p.life > 0 ? p.s * (0.55 + (1 - p.life) * 1.7) * Math.min(1, p.life * 2.4) : 0;
      smoke.spot.setXYZW(i, p.x, p.y, p.z, s * 0.95); smoke.life.setXY(i, Math.max(0, Math.min(0.92, p.life * 1.5)), (i * 0.137) % 1);
    });
    smoke.spot.needsUpdate = smoke.life.needsUpdate = true;
    aim(dt);
    renderer.info.reset(); finish.render(scene, camera);
  }

  // Drops detail on slow devices, one step at a time.
  function pacing(ms) {
    if (ms > 120) return; // loading a landscape, or the page was in the background
    slow += ms; frames++;
    if (frames < 100) return;
    if (slow / frames > 21 && tier < 3) { tier++; quality(); }
    slow = frames = 0;
  }

  const put = (s, x, name, open, who) => { s.group.position.x = x; s.group.visible = true; s.waiting = false; s.set(name, open, who); };
  return {
    frame, pacing, setDetail(n) { tier = n; quality(); }, // for testing: 0 best to 3 plainest
    get speed() { return S.shown; },
    get detail() { return { tier, calls: renderer.info.render.calls, triangles: renderer.info.render.triangles }; },
    setSpeed(mph) { S.mph = mph; },
    setMode(mode) { const under = UNDER.includes(mode); if (under || UNDER.includes(S.mode)) { cam.set = false; puffs.forEach((p) => { p.life = 0; }); }
      if (under) { show(MINE); stations.forEach((s) => { s.group.visible = false; }); wall.visible = false; S.next = null; S.mph = S.shown = 0; mine.enter({ mine: 'wall', cart: 'cart', gems: 'show' }[mode]); }
      if (mode !== 'clear') clearLine(); if (mode !== 'coal') coal = null; if ([mode, S.mode].some((m) => m === 'landing' || m === 'coal')) cam.set = false; S.mode = mode;
      train.visible = !coal && !under; if (truck) truck.group.visible = !!coal; beam.visible = !coal && !under && !!PLACES[S.place]?.night; },
    coal(game) {
      if (!truck) { truck = buildTruck(); scene.add(truck.group); }
      coal = game; coalX = game.x; puffs.forEach((p) => { p.life = 0; }); this.setMode('coal');
    },
    // The gem mine: rocks(list) fills the wall, choose(i) goes up to one, strike(bright) swings the pick.
    rocks(list) { mine.wall(list); }, choose(i) { mine.choose(i); }, strike(bright) { mine.strike(bright); if (bright !== null) S.shake = calm.matches ? 0 : 0.35; },
    cart(game, gems) { mine.colours(gems); mine.run(game); }, bump() { S.shake = calm.matches ? 0 : 0.6; },
    aimX(px) { const a = W / (H * S.part); return cam.tx + (px / W - 0.5) * cartView(a).tall * a * 0.95; },
    exhibit(gem, bright) { mine.show(gem, bright); }, turnGem(dx, dy, held) { mine.drag(dx, dy, held); },
    spill() { S.shake = calm.matches ? 0 : 0.6; for (let i = 0; i < 6; i++) puff(hash(i) * 2 - 0.5, 1 + hash(i + 3), hash(i + 5) * 2 - 1, 0.7, hash(i + 7) * 8 - 6, 3, hash(i + 9) * 8 - 4); },
    // Clear the line: something is ahead, comes closer (0 far, 1 here), then is blasted or pushed aside.
    block() { if (!block) { resize(); spawn(-1.5); } },
    approach(u) { if (block) block.u = Math.min(1, u); },
    blast(more) { shot = { t: 0, more }; },
    shove(more) { scatter(0.55, more); },
    setPower(v) { S.power = v; power(); },
    setTrain(id) {
      if (id === trainId) return;
      if (train) { scene.remove(train); train.userData.dispose(); }
      const t = TRAINS.find((x) => x.id === id) || TRAINS[0];
      trainId = t.id; train = buildTrain(styled(t), Math.min(5, t.cars + 1)); scene.add(train);
    },
    setPlace(i) { show(i); S.next = null; wall.visible = false; },
    goTo(i) {
      if (i === S.place) return;
      S.next = i; wall.visible = true; wall.scale.set(130, 1, 1); wall.position.set(110, 10, 14);
    },
    brake() { S.shake = 1; },
    atPlatform(name, open = false, who) { S.mph = S.shown = 0; stations[1].group.visible = false; put(stations[0], 0, name, open, who); },
    passStation(name, open = false) {
      const s = stations.find((v) => !v.group.visible) || stations.sort((a, b) => a.group.position.x - b.group.position.x)[0];
      put(s, 62, name, false); s.waiting = open;
    },
    setTalking(on) { stations.forEach((s) => { s.talking = on; }); },
    openStation() { stations.filter((s) => s.group.visible).forEach((s) => s.open()); },
  };
}

/* Still pictures for the engine shed and the gem cabinet, all drawn by one spare renderer. */
let studio;
function openStudio() {
  if (!studio) {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.toneMapping = THREE.NeutralToneMapping;
    const scene = new THREE.Scene(); scene.environment = surroundings(renderer, PLACES[0]); scene.environmentIntensity = 0.8;
    const key = new THREE.DirectionalLight('#fff3df', 2.6); key.position.set(6, 12, 14); scene.add(key);
    studio = { renderer, scene, camera: new THREE.PerspectiveCamera(14, 3, 1, 200) };
  }
  return studio;
}
// The first picture can take a second to get ready. This does most of that ahead of time, without holding the page up as long.
function warm(t) {
  const { renderer, scene, camera } = openStudio(), model = buildTrain(styled(t), 1);
  return renderer.compileAsync(model, camera, scene).then(() => model.userData.dispose());
}
function snap(canvas, model, aim) {
  const { renderer, scene, camera } = openStudio(), dpr = Math.min(2, devicePixelRatio || 1);
  const w = Math.round(Math.max(40, canvas.clientWidth) * dpr), h = Math.round(Math.max(40, canvas.clientHeight) * dpr);
  renderer.setSize(w, h, false); scene.add(model); camera.aspect = w / h; aim(camera); camera.updateProjectionMatrix();
  renderer.render(scene, camera); scene.remove(model);
  canvas.width = w; canvas.height = h; canvas.getContext('2d').drawImage(renderer.domElement, 0, 0);
}
function portrait(canvas, t, cars = 2) {
  const model = buildTrain(styled(t), cars), lit = glass.emissiveIntensity; glass.emissiveIntensity = 0;
  snap(canvas, model, (camera) => {
    const tall = Math.max(6.4, 20 / camera.aspect), cx = 2.6 - (tall * camera.aspect) / 2;
    camera.fov = (2 * Math.atan(tall / 2 / 60) * 180) / Math.PI; camera.position.set(cx + 16, 9, 57); camera.lookAt(cx, 1.7, 0);
  });
  glass.emissiveIntensity = lit; model.userData.dispose();
}
function gem(canvas, { id }, bright) {
  const model = buildGem(id, bright); model.userData.turn(0.42);
  snap(canvas, model, (camera) => { camera.fov = (2 * Math.atan(1.22 / 30 / Math.min(1, camera.aspect)) * 180) / Math.PI; camera.position.set(0, 0, 30); camera.lookAt(0, -0.03, 0); });
}

window.Scene3D = { create, portrait, warm, gem };
