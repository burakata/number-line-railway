/* The coal run: Wren on a hand truck, lumps of coal and logs to jump.
   The rules live in ../coal.js. This only draws where everything is. */
import * as THREE from 'three';
import { Kit, hash } from './kit.js';
import { surfaced, PLAIN, BOARDS, BARK } from './look.js';
import { stone } from './nature.js';
import { buildPerson } from './people.js';

const matte = surfaced({ roughness: 0.6 });
const smooth = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.8, envMapIntensity: 1.1 });
const RAIL = 0.46, LUMPS = 24, LOGS = 5;

export function buildTruck() {
  const group = new THREE.Group(), truck = new THREE.Group(), wheels = [];
  group.visible = false; group.add(truck);

  const deck = new Kit(); // a flat truck with a see-saw handle and a coal box
  deck.soft('#b83a31', 3.4, 0.3, 1.9, 0.08, 0, 0.72, 0).box('#e2b04a', 3.42, 0.08, 1.92, 0, 0.74, 0).as(BOARDS).box('#8a6244', 3.1, 0.06, 1.7, 0, 0.9, 0).as(PLAIN);
  deck.box('#20242e', 0.16, 1.1, 0.5, 0.35, 1.4, 0);
  for (const [x, w, z] of [[1.05, 0.08, 0], [1.6, 0.08, 0]]) deck.as(BOARDS).box('#8d6038', w, 0.6, 1.5, x, 1.2, z);
  for (const z of [-0.72, 0.72]) deck.box('#a8713f', 0.62, 0.6, 0.08, 1.32, 1.2, z);
  for (let i = 0; i < 7; i++) deck.as(PLAIN).add(stone(i + 20, 1), '#2b2e38', 1.2 + hash(i + 3) * 0.26, 1.5, -0.5 + i * 0.17, { s: 0.2 + hash(i) * 0.09, ry: i });
  truck.add(deck.mesh(matte));
  for (const x of [-1.05, 1.05]) for (const z of [-0.8, 0.8]) {
    const k = new Kit().tube('#20242e', 0.42, 0.42, 0.16, 0, 0, 0, 'z', 18).tube('#e2b04a', 0.3, 0.3, 0.18, 0, 0, 0, 'z', 18);
    for (let i = 0; i < 3; i++) k.box('#20242e', 0.6, 0.08, 0.2, 0, 0, 0, { rz: (i * Math.PI) / 3 });
    const m = k.mesh(matte); m.position.set(x, 0.42, z); truck.add(m); wheels.push(m);
  }
  const handle = new Kit().tube('#8d96a6', 0.07, 0.07, 2.2, 0, 0, 0, 'x', 8).tube('#8d96a6', 0.07, 0.07, 1, -1.1, 0, 0, 'z', 8).tube('#8d96a6', 0.07, 0.07, 1, 1.1, 0, 0, 'z', 8).mesh(smooth);
  handle.position.set(0.35, 1.95, 0); truck.add(handle);

  const driver = buildPerson(3, '#e0a92e', '#17244f', '#c98e66', true); driver.position.set(-0.95, 0.92, 0); driver.rotation.y = 1.0; truck.add(driver);

  // Dark lumps with a pale edge, so they show up by day and by night
  const lumps = new THREE.InstancedMesh(stone(8, 1).scale(0.56, 0.56, 0.56), new THREE.MeshStandardMaterial({ color: '#2a2d38', roughness: 0.22, metalness: 0.35, flatShading: true, envMapIntensity: 1.6 }), LUMPS);
  const edges = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.58, 2), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc93c').multiplyScalar(1.5), side: THREE.BackSide }), LUMPS);
  lumps.frustumCulled = edges.frustumCulled = false; lumps.castShadow = true; group.add(lumps, edges);

  const logs = Array.from({ length: LOGS }, () => {
    const k = new Kit().as(BARK).tube('#8a6749', 0.52, 0.52, 3, 0, 0, 0, 'z', 24).as(PLAIN).tube('#f0d3a3', 0.42, 0.42, 3.04, 0, 0, 0, 'z', 24).tube('#b98d5c', 0.24, 0.24, 3.07, 0, 0, 0, 'z', 12).tube('#f0d3a3', 0.13, 0.13, 3.1, 0, 0, 0, 'z', 12).tube('#7a5a40', 0.1, 0.14, 0.5, 0.2, 0.6, -0.6, null, 6);
    const m = k.mesh(matte); group.add(m); return m;
  });

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(), none = new THREE.Matrix4().makeScale(0, 0, 0);
  return {
    group,
    draw(run, time, calm) {
      const air = run.y > 0, wobble = calm ? 0 : Math.sin(run.bump * 40) * run.bump * 0.35;
      truck.position.y = RAIL - 0.02 + run.y; truck.rotation.z = (air ? run.vy * 0.018 : 0) + wobble;
      for (const w of wheels) w.rotation.z = -run.x / 0.42;
      const pump = Math.sin(run.x * 0.7); handle.rotation.z = pump * 0.2; driver.scale.y = 1 - Math.max(0, pump) * 0.06;
      let c = 0, l = 0;
      for (const it of run.items) {
        const x = it.x - run.x;
        if (it.gone || x < -30 || x > 45) continue;
        if (it.what === 'coal') {
          if (c >= LUMPS) continue;
          m4.compose(p.set(x, RAIL + it.y - 0.1 + (calm ? 0 : Math.sin(time * 4 + it.x) * 0.08), 0), q.setFromEuler(e.set(0.4, time * 1.6 + it.x, 0)), s.setScalar(1));
          lumps.setMatrixAt(c, m4); edges.setMatrixAt(c++, m4);
        } else if (l < LOGS) {
          const m = logs[l++], t = it.hit; // a log that was hit tumbles off towards the viewer
          m.visible = t < 1; m.position.set(x + t * 9, RAIL + 0.5 + Math.max(-0.3, t * 6 - t * t * 13), t * 7); m.rotation.set(0, 0, -t * 9);
        }
      }
      for (; c < LUMPS; c++) { lumps.setMatrixAt(c, none); edges.setMatrixAt(c, none); }
      for (; l < LOGS; l++) logs[l].visible = false;
      lumps.instanceMatrix.needsUpdate = edges.instanceMatrix.needsUpdate = true;
    },
  };
}
