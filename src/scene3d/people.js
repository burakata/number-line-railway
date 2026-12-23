/* One small person, facing the viewer with feet at 0. Used on platforms and on the hand truck. */
import * as THREE from 'three';
import { Kit, hash } from './kit.js';
import { surfaced } from './look.js';

const cloth = surfaced({ roughness: 0.7, envMapIntensity: 0.7 });
const HAIR = ['#3a2a20', '#7a4a26', '#1f1c1e', '#b98a4a', '#8c8a88'];

export function buildPerson(seed, coat, hat, skin, reach = false) {
  const b = new Kit(), dark = '#' + new THREE.Color(coat).multiplyScalar(0.62).getHexString(), hair = HAIR[Math.floor(hash(seed * 1.9) * HAIR.length)], scarf = ['#c8463a', '#2f78a5', '#e6ab3c', '#f0eadc'][Math.floor(hash(seed * 5.1) * 4)];
  for (const a of [-1, 1]) b.tube('#2c3040', 0.1, 0.1, 0.4, a * 0.13, 0.22, 0, null, 12).ball('#2a211d', 0.13, a * 0.13, 0.07, 0.06, { sy: 0.6, sz: 1.5 }, 2);
  b.add(new THREE.LatheGeometry([[0.36, 0.28], [0.37, 0.32], [0.33, 0.62], [0.29, 0.86], [0.3, 1.05], [0.24, 1.22], [0.1, 1.31]].map(([x, y]) => new THREE.Vector2(x, y)), 24), coat);
  b.tube(dark, 0.305, 0.315, 0.07, 0, 0.8, 0, null, 24).box('#e2b04a', 0.09, 0.075, 0.03, 0, 0.8, 0.31);
  for (const y of [0.55, 0.95, 1.1]) b.ball('#f2e3b8', 0.026, 0, y, y > 1 ? 0.285 : 0.315 + (y < 0.6 ? 0.03 : 0), {}, 1);
  b.add(new THREE.TorusGeometry(0.17, 0.065, 10, 22), scarf, 0, 1.3, 0, { rx: Math.PI / 2 }).box(scarf, 0.12, 0.3, 0.05, 0.12, 1.13, 0.25, { rz: 0.12, rx: -0.15 });
  b.ball(skin, 0.31, 0, 1.62, 0, { sy: 1.05 }, 4).ball(skin, 0.05, 0, 1.6, 0.31, {}, 2);
  b.ball(hair, 0.325, 0, 1.68, -0.05, { sy: 0.98 }, 3);
  for (const a of [-1, 1]) b.ball('#231f24', 0.036, a * 0.115, 1.67, 0.285, { sy: 1.25 }, 2).ball('#e88f7a', 0.05, a * 0.19, 1.56, 0.235, { sz: 0.4 }, 2).ball(skin, 0.06, a * 0.31, 1.6, 0, {}, 2);
  b.add(new THREE.TorusGeometry(0.075, 0.013, 6, 12, Math.PI), '#7d3b33', 0, 1.535, 0.283, { rz: Math.PI });
  b.tube(hat, 0.29, 0.33, 0.2, 0, 1.93, -0.02, null, 26).ball(hat, 0.29, 0, 2.02, -0.02, { sy: 0.28 }, 3).tube(dark, 0.336, 0.336, 0.05, 0, 1.86, -0.02, null, 26).tube(hat, 0.44, 0.46, 0.035, 0, 1.83, 0.04, null, 28);
  for (const a of [-1, 1]) {
    if (reach) b.tube(coat, 0.085, 0.1, 0.52, a * 0.33, 1.06, 0.2, null, 12); // bent forward below
    else b.add(new THREE.CapsuleGeometry(0.085, 0.42, 4, 12), coat, a * 0.36, 0.95, 0.03, { rz: a * 0.2 }).ball(skin, 0.085, a * 0.42, 0.66, 0.05, {}, 2);
    if (reach) b.add(new THREE.CapsuleGeometry(0.08, 0.34, 4, 12), coat, a * 0.33, 1.06, 0.4, { rx: Math.PI / 2 }).ball(skin, 0.09, a * 0.33, 1.06, 0.66, {}, 2);
  }
  return b.mesh(cloth);
}
