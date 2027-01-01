// Makes the scene file small for the way over the network. Corners and triangles are stored as the difference from the one before, low bytes and high bytes apart, which deflate then packs to a fifth.
// unsqueeze() gives back the very bytes build_scene.py wrote.
const u32 = (b, at) => new DataView(b.buffer, b.byteOffset).getUint32(at, true);
const plan = (b) => { const n = u32(b, 4); return { base: 8 + n, meshes: JSON.parse(new TextDecoder().decode(b.subarray(8, 8 + n))).meshes }; };
const MARK = 0x5a505543; // 'CUPZ'

/** @param {Uint8Array} b scene.bin @returns {Uint8Array} the same content, ready for deflate */
export function squeeze(b) {
  const { base, meshes } = plan(b), dv = new DataView(b.buffer, b.byteOffset), size = meshes.reduce((s, m) => s + m.v * m.stride + m.i * 4, base + 8), o = new Uint8Array(size), od = new DataView(o.buffer); od.setUint32(0, MARK, true); od.setUint32(4, b.length, true); o.set(b.subarray(0, base), 8); let p = 8 + base;
  for (const m of meshes) {
    const s = m.stride / 2; for (let c = 0; c < s; c++) { let was = 0; for (let i = 0; i < m.v; i++) { const x = dv.getUint16(base + m.at + i * m.stride + c * 2, true), d = (x - was) << 16 >> 16, z = ((d << 1) ^ (d >> 15)) & 65535; was = x; o[p + i] = z; o[p + m.v + i] = z >> 8; } p += 2 * m.v; }
    let was = 0; for (let i = 0; i < m.i; i++) { const x = m.wide ? dv.getUint32(base + m.iat + i * 4, true) : dv.getUint16(base + m.iat + i * 2, true), d = x - was, z = ((d << 1) ^ (d >> 31)) >>> 0; was = x; for (let k = 0; k < 4; k++) o[p + k * m.i + i] = z >>> (8 * k); } p += 4 * m.i;
  }
  return o;
}

/** @param {ArrayBuffer} buf what squeeze() made @returns {ArrayBuffer} scene.bin */
export function unsqueeze(buf) {
  const q = new Uint8Array(buf); if (u32(q, 0) !== MARK) throw new Error('scene: wrong header');
  const o = new Uint8Array(u32(q, 4)), od = new DataView(o.buffer), { base, meshes } = plan(q.subarray(8)); o.set(q.subarray(8, 8 + base)); let p = 8 + base;
  for (const m of meshes) {
    const s = m.stride / 2; for (let c = 0; c < s; c++) { let x = 0, at = base + m.at + c * 2; for (let i = 0; i < m.v; i++, at += m.stride) { const z = q[p + i] | q[p + m.v + i] << 8; x = (x + ((z >> 1) ^ -(z & 1))) & 65535; od.setUint16(at, x, true); } p += 2 * m.v; }
    let x = 0; for (let i = 0; i < m.i; i++) { const z = (q[p + i] | q[p + m.i + i] << 8 | q[p + 2 * m.i + i] << 16 | q[p + 3 * m.i + i] << 24) >>> 0; x += (z >>> 1) ^ -(z & 1); if (m.wide) od.setUint32(base + m.iat + i * 4, x, true); else od.setUint16(base + m.iat + i * 2, x, true); } p += 4 * m.i;
  }
  return o.buffer;
}

/** Unpacks deflate (with its two-byte zlib head) where the browser has no DecompressionStream: Safari before 16.4, Firefox before 113. */
export function inflate(b) {
  let o = new Uint8Array(1 << 22), n = 0, p = 2, hold = 0, have = 0; const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
  const bits = (k) => { while (have < k) { hold |= b[p++] << have; have += 8; } const v = hold & ((1 << k) - 1); hold >>>= k; have -= k; return v; };
  const room = (k) => { if (n + k > o.length) { const w = new Uint8Array(Math.max(o.length * 2, n + k)); w.set(o); o = w; } };
  const tree = (len) => { const count = new Uint16Array(16), at = new Uint16Array(16), sym = new Uint16Array(len.length); for (const l of len) count[l]++; count[0] = 0; for (let i = 1; i < 16; i++) at[i] = at[i - 1] + count[i - 1]; len.forEach((l, i) => { if (l) sym[at[l]++] = i; }); return { count, sym }; };
  const read = (t) => { let code = 0, first = 0, i = 0; for (let l = 1; l < 16; l++) { code |= bits(1); const c = t.count[l]; if (code - first < c) return t.sym[i + code - first]; i += c; first = (first + c) << 1; code <<= 1; } throw new Error('scene: damaged file'); };
  for (let last = 0; !last;) { last = bits(1); const kind = bits(2); let L, D;
    if (kind === 0) { hold = have = 0; const k = b[p] | b[p + 1] << 8; p += 4; room(k); o.set(b.subarray(p, p + k), n); n += k; p += k; continue; }
    if (kind === 1) { L = tree(Array.from({ length: 288 }, (_, i) => i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8)); D = tree(new Array(30).fill(5)); }
    else { const nl = bits(5) + 257, nd = bits(5) + 1, nc = bits(4) + 4, cl = new Array(19).fill(0); [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15].slice(0, nc).forEach((i) => { cl[i] = bits(3); }); const C = tree(cl), len = []; while (len.length < nl + nd) { const s = read(C); if (s < 16) len.push(s); else { const v = s === 16 ? len.at(-1) : 0; for (let k = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); k--;) len.push(v); } } L = tree(len.slice(0, nl)); D = tree(len.slice(nl)); }
    for (;;) { const s = read(L); if (s === 256) break; if (s < 256) { room(1); o[n++] = s; continue; } const k = LB[s - 257] + bits(LX[s - 257]), d = read(D), back = DB[d] + bits(d < 4 ? 0 : (d >> 1) - 1); room(k); for (let i = 0; i < k; i++, n++) o[n] = o[n - back]; }
  }
  return o.slice(0, n).buffer;
}

/** @param {Response} r @returns {Promise<ArrayBuffer>} */
export const unpacked = async (r) => typeof DecompressionStream === 'function' ? new Response(r.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer() : inflate(new Uint8Array(await r.arrayBuffer()));
