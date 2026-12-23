/* Builds one mesh out of many small painted shapes, so a whole landscape or
   carriage costs a single draw call. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const tint = new THREE.Color();
const place = new THREE.Matrix4(), spin = new THREE.Euler(), turn = new THREE.Quaternion(), at = new THREE.Vector3(), size = new THREE.Vector3();

export class Kit {
  parts = [];
  surf = 0; // what the next pieces are made of, see look.js

  as(surf) { this.surf = surf; return this; }

  add(geometry, colour, x = 0, y = 0, z = 0, { s = 1, sx = s, sy = s, sz = s, rx = 0, ry = 0, rz = 0 } = {}) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(name)) g.deleteAttribute(name);
    if (!g.attributes.color) {
      tint.set(colour);
      const n = g.attributes.position.count, c = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) c.set([tint.r, tint.g, tint.b], i * 3);
      g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    }
    g.setAttribute('surf', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(this.surf), 1));
    g.applyMatrix4(place.compose(at.set(x, y, z), turn.setFromEuler(spin.set(rx, ry, rz)), size.set(sx, sy, sz)));
    this.parts.push(g);
    return this;
  }

  box(colour, w, h, d, x, y, z, o) { return this.add(new THREE.BoxGeometry(w, h, d), colour, x, y, z, o); }
  soft(colour, w, h, d, r, x, y, z, o) { return this.add(new RoundedBoxGeometry(w, h, d, 3, r), colour, x, y, z, o); }
  // Tubes stand upright unless turned: along 'x' or 'z'.
  tube(colour, r1, r2, h, x, y, z, along, sides = 20) {
    return this.add(new THREE.CylinderGeometry(r1, r2, h, sides), colour, x, y, z, along === 'x' ? { rz: -Math.PI / 2 } : along === 'z' ? { rx: Math.PI / 2 } : {});
  }
  ball(colour, r, x, y, z, o, detail = 1) { return this.add(new THREE.IcosahedronGeometry(r, detail), colour, x, y, z, o); }
  roof(colour, w, h, d, x, y, z) { // a ridge running along x
    const shape = new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(0, h)]);
    const g = new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: false });
    g.translate(0, 0, -w / 2);
    return this.add(g, colour, x, y, z, { ry: Math.PI / 2 });
  }

  mesh(material, shadow = true) {
    if (!this.parts.length) return new THREE.Object3D();
    const m = new THREE.Mesh(mergeGeometries(this.parts), material);
    this.parts.forEach((g) => g.dispose());
    this.parts = [];
    m.castShadow = m.receiveShadow = shadow;
    return m;
  }
}
