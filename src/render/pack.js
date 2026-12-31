// Reads assets/scene.bin (written by art-src/blender/build_scene.py).
import * as THREE from 'three';
export function readPack(buf) {
  const dv = new DataView(buf); if (dv.getUint32(0, false) !== 0x43555031) throw new Error('scene.bin: wrong header');
  const n = dv.getUint32(4, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, n))), base = 8 + n, geo = {};
  for (const m of head.meshes) {
    const s = m.stride / 2, u = new Uint16Array(buf, base + m.at, m.v * s), i16 = new Int16Array(buf, base + m.at, m.v * s), pos = new Float32Array(m.v * 3), nor = new Int16Array(m.v * 4), uvs = m.uv.map(() => new Float32Array(m.v * 2));
    for (let i = 0; i < m.v; i++) {
      const o = i * s; for (let c = 0; c < 3; c++) { pos[i * 3 + c] = m.lo[c] + u[o + c] / 65535 * (m.hi[c] - m.lo[c]); nor[i * 4 + c] = i16[o + 3 + c]; }
      m.uv.forEach(([lo, hi], q) => { for (let c = 0; c < 2; c++) uvs[q][i * 2 + c] = lo[c] + u[o + 6 + q * 2 + c] / 65535 * (hi[c] - lo[c]); });
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(uvs[0], 2)); if (uvs[1]) g.setAttribute('uv1', new THREE.BufferAttribute(uvs[1], 2));
    g.setIndex(new THREE.BufferAttribute(m.wide ? new Uint32Array(buf, base + m.iat, m.i) : new Uint16Array(buf, base + m.iat, m.i), 1)); g.computeBoundingSphere(); geo[m.name] = g;
  }
  return { geo, beans: head.beans, leaves: head.leaves, pot: head.pot, candle: head.candle };
}
