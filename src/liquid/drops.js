// Every drop that falls into the drink is worked out on its own. A small program (tools/drop, compiled to WebAssembly) follows its surface from first contact to the last ring:
// crater, collar, jet, and the beads and bubbles that break off. It runs in a background thread and keeps a few drops ahead, each a little different in size and speed, so no two that fall are the same.
export const FILM = Object.freeze({ points: 96, frames: 128, reach: 0.014, jet: 0.028, end: 110, hits: 4 }); // one picture per millisecond; the liquid's own motion takes over by `end`
const SIZE = FILM.points * FILM.frames * 4;
const WORK = `let up; onmessage = ({ data: q }) => { if (q.wasm) { up = WebAssembly.instantiate(q.wasm, {}).then((r) => r.instance.exports); up.catch((e) => postMessage({ error: String(e) })); return; } up.then((x) => { const p = x.run(...q.args), m = new Float32Array(x.memory.buffer, p), n = ${SIZE}, data = m.slice(0, n), events = m.slice(n + 2, n + 2 + 5 * m[n + 1]); postMessage({ id: q.id, ok: m[n] > 0, data, events }, [data.buffer]); }).catch((e) => postMessage({ id: q.id, error: String(e) })); };`;
/** The drops that fall in the demo: radius (m), speed when they touch the drink (m/s), and how many to keep ready. */
export const KINDS = Object.freeze({ tap: { r: 0.0021, v: 1.40, many: 2 }, jug: { r: 0.0016, v: 1.12, many: 1 }, drip: { r: 0.00142, v: 0.75, many: 1 }, last: { r: 0.0025, v: 1.32, many: 1 } }); // last: the fat drop a stream gathers into when it ends
/** How differently drops behave in two liquids: a few degrees do not matter, coffee against water does. */
const apart = (a, b) => 2 * Math.abs(Math.log(a.sigma / a.rho / (b.sigma / b.rho))) + 0.25 * Math.abs(Math.log(a.nu / b.nu)), SAME = 0.09;
/** What a real drop loses to the ring-shaped eddy under it, per second. Measured craters and jets (Engel 1961, Phillips 2018, Liu) set the value; less surface tension leaves more to lose. */
export const lossOf = (st) => Math.min(8, Math.max(1.5, 2 + (7.3e-5 - st) * 1e5));
/** The thin skin of natural surfactants on a drink stops fine ripples several times sooner than its viscosity alone would (m2/s on top of it). */
const SKIN = 1.7e-6;
/** Numbers for the program: radius, speed, surface tension over density, viscosity, finest and coarsest spacing on the surface, loss. */
export const argsFor = (kind, l, rnd = Math.random) => { const k = KINDS[kind], j = (a) => 1 + a * (2 * rnd() - 1), st = l.sigma / l.rho; return [k.r * j(0.02), k.v * j(0.015), st, l.nu + SKIN, Math.min(0.00025, k.r * 0.12), 0.0012, lossOf(st) * j(0.12)]; };
/** How far out (m) the liquid of the drop itself reaches, f ms after it touched: it lines the crater up to its rim and only slowly draws back when the crater closes. */
export function rimOf(film, f) {
  if (!film.rim) { const d = film.data, R = film.rim = new Float32Array(FILM.frames), P = FILM.points, at = (k) => (k / (P - 1)) ** 1.5 * FILM.reach; let was = film.r, J = 0; const mid = (j) => d[(j * P + 0) * 4 + 2]; for (let j = 1; j < 45; j++) if (mid(j) < mid(J)) J = j; // the crater is deepest here; what goes on outward after that is only the wave
    for (let j = 0; j < FILM.frames; j++) { const z = (k) => d[(j * P + k) * 4 + 2]; let low = 0; for (let k = 1; k < P && at(k) < 0.009; k++) if (z(k) < z(low)) low = k; let now = 0; if (j <= J && z(low) < -0.0003) { let k = low; while (k < P - 1 && z(k) < 0.05 * z(low)) k++; now = Math.min(at(k), 0.0085); } was = R[j] = Math.max(now, was * (j > J ? 0.99 : 1)); } }
  const j = Math.min(FILM.frames - 2, Math.floor(Math.max(0, f))), u = Math.min(1, f - j); return film.rim[j] + (film.rim[j + 1] - film.rim[j]) * u;
}
/** What broke off, in order: { t (ms), what: 'bead' | 'bubble', z, r, v }. */
export const readEvents = (e) => { const o = []; for (let i = 0; i + 4 < e.length; i += 5) { const t = e[i] * 1000, r = e[i + 3]; if (t < 92 && r > 0.0003 && r < 0.0035) o.push({ t, what: e[i + 1] === 1 ? 'bead' : 'bubble', z: e[i + 2], r, v: e[i + 4] }); } return o; };

const SCALE = 0.028 / 32767; // less than a thousandth of a millimetre
/** Ready-made films (tools/films.mjs) for the way over the network: each number as the difference from the point before, low and high bytes apart. */
export function packFilms(list) {
  const head = new TextEncoder().encode(JSON.stringify(list.map(({ kind, l, r, v, events }) => ({ kind, l, r, v, events })))), o = new Uint8Array(4 + head.length + list.length * SIZE * 2); new DataView(o.buffer).setUint32(0, head.length, true); o.set(head, 4); let p = 4 + head.length;
  for (const f of list) { for (let c = 0, n = 0; c < 4; c++) for (let j = 0; j < FILM.frames; j++) { let was = 0; for (let i = 0; i < FILM.points; i++, n++) { const x = Math.round(f.data[(j * FILM.points + i) * 4 + c] / SCALE), d = (x - was) << 16 >> 16, z = ((d << 1) ^ (d >> 15)) & 65535; was = x; o[p + n] = z; o[p + SIZE + n] = z >> 8; } } p += 2 * SIZE; } return o;
}
/** @param {ArrayBuffer} buf what packFilms() made */
export function readFilms(buf) {
  const b = new Uint8Array(buf), n = new DataView(buf).getUint32(0, true), list = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + n))); let p = 4 + n;
  return list.map((f) => { const data = new Float32Array(SIZE); for (let c = 0, k = 0; c < 4; c++) for (let j = 0; j < FILM.frames; j++) { let x = 0; for (let i = 0; i < FILM.points; i++, k++) { const z = b[p + k] | b[p + SIZE + k] << 8; x = (x + ((z >> 1) ^ -(z & 1))) << 16 >> 16; data[(j * FILM.points + i) * 4 + c] = x * SCALE; } } p += 2 * SIZE; return { ...f, data, used: 0 }; });
}

export class DropFilms {
  /** shown: can they be drawn yet? Until then the liquid's own grid digs the craters. */
  constructor(rnd = Math.random) { this.shown = true; this.films = []; this.wants = []; this.job = null; this.count = 0; this.rnd = rnd; this.waiting = []; this.off = false; }
  /** bytes: the compiled program. Without threads or WebAssembly the ready-made films have to do. */
  start(bytes) { try { this.worker = new Worker(URL.createObjectURL(new Blob([WORK], { type: 'text/javascript' }))); this.worker.onmessage = ({ data }) => this._done(data); this.worker.onerror = () => this.stop(); this.worker.postMessage({ wasm: bytes }, [bytes]); } catch { this.stop(); } this._next(); }
  /** Ready-made ones, so that the very first drop is exact. */
  add(list) { this.films.push(...list.map((f) => ({ id: ++this.count, ...f }))); }
  stop() { this.off = true; this.worker?.terminate(); this.worker = null; for (const f of this.waiting.splice(0)) f(); }
  /** list of [liquid, kind], most urgent first. */
  want(list) { this.wants = list.map(([l, kind]) => ({ kind, l })); this._next(); }
  _need() { for (const spare of [0, 1]) for (const w of this.wants) { const have = this.films.filter((f) => f.kind === w.kind && apart(f.l, w.l) < SAME), fresh = have.filter((f) => !f.used).length; if (spare ? fresh < KINDS[w.kind].many : !have.length) return w; } return null; }
  _next() { if (this.job || !this.worker) return; const w = this._need(); if (!w) { for (const f of this.waiting.splice(0)) f(); return; } this.job = { ...w, id: ++this.count, args: argsFor(w.kind, w.l, this.rnd) }; this.worker.postMessage({ id: this.job.id, args: this.job.args }); }
  _done(m) {
    const j = this.job; if (!j) { if (m.error) this.stop(); return; } this.job = null; if (m.error) { this.stop(); return; }
    if (m.ok) { const same = this.films.filter((f) => f.kind === j.kind && apart(f.l, j.l) < SAME), old = same.length >= KINDS[j.kind].many ? same.filter((f) => f.used).sort((a, b) => a.used - b.used)[0] : null; if (old) this.films.splice(this.films.indexOf(old), 1); this.films.push({ id: j.id, l: j.l, kind: j.kind, r: j.args[0], v: j.args[1], data: m.data, events: readEvents(m.events), used: 0 }); while (this.films.length > 16) this.films.splice(Math.max(0, this.films.findIndex((f) => f.used)), 1); this.failed = 0; }
    else if ((this.failed = (this.failed || 0) + 1) > 5) { this.stop(); return; } this._next();
  }
  /** The film that fits a drop of radius r and speed v best, or null. One that has not been seen yet comes first. */
  pick(r, v, l) { if (!this.shown) return null; let best = null, cost = 0.24; for (const f of this.films) { const c = apart(f.l, l) + Math.abs(Math.log(r / f.r)) + Math.abs(Math.log(v / f.v)) + Math.min(0.1, 0.03 * f.used); if (c < cost) { cost = c; best = f; } } if (best) { best.used++; this._next(); } return best; }
  /** Settles once every wanted film is there. */
  ready() { return this.off || (this.worker && !this.job && !this._need()) ? Promise.resolve() : new Promise((ok) => this.waiting.push(ok)); }
}
/** One supply for the whole page: it outlives a change of quality. */
export const films = new DropFilms();
