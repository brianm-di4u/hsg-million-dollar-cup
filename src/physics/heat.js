// Newton cooling of the whole cup. It sets how strongly the liquid steams and how hard the cooling surface stirs it.
export class Heat {
  constructor() { this.room = 21; this.set('hot'); }
  set(state) { this.state = state; this.T = state === 'hot' ? 78 : 5; }
  /** About 320 ml in an open cup loses heat with a time constant near 25 minutes; `fast` speeds the clock for viewers. */
  step(dt, fast = 1) { this.T += (this.room - this.T) * (1 - Math.exp(-dt * fast / 1500)); }
  addCream(ml, total = 320) { this.T += (6 - this.T) * ml / (total + ml); }
  /** Steam follows the vapour pressure above room level (Magnus formula), scaled to 1 at 78 C. */
  get steam() { const e = (t) => 6.112 * Math.exp(17.62 * t / (243.12 + t)); return Math.max(0, (e(this.T) - e(this.room)) / (e(78) - e(21))); }
  /** Surface cooling that feeds the thin cold plumes, 0..1. */
  get skin() { return Math.max(0, (this.T - this.room) / 57); }
}
