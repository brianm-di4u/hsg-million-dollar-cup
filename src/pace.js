// How many steps of a sixtieth of a second the drink takes for each picture.
const DT = 1 / 60;
export class Pace {
  constructor() { this.acc = 0; this.reset(); }
  reset() { this.room = undefined; this.n = this.sum = this.before = this.free = 0; }
  /** real: seconds since the last picture, at most 0.15. took: the same without that limit. top: most steps for one picture. */
  steps(real, took, top) {
    this.room = this._room(real, took, top); this.acc = Math.min(this.acc + real, (Math.floor(this.room) + 0.01) * DT); const due = this.acc / DT, n = Math.abs(due - 1) < 0.75 ? 1 : Math.max(0, Math.round(due)); /* one step per picture on a 60 Hz screen, although its timing wavers a little: none and then two would show as a stutter */ this.acc -= n * DT; return n;
  }
  /**
   * When pictures take longer than 0.15 s, fewer steps may help. If they take almost as long with three steps as with all, something else holds them up,
   * and cutting steps would only turn the drink into slow motion: then it gets them all back for a while.
   */
  _room(real, took, top) {
    const was = this.room ?? top; if (this.free > 0) { this.free--; return top; } if (was >= top - 0.5) this.before = this.before ? this.before + (took - this.before) * 0.2 : took;
    if (was > 3.6) this.n = this.sum = 0; else { this.sum += took; if (++this.n === 12) { const now = this.sum / 12; this.n = this.sum = 0; if (now > 0.14 && now > 0.75 * this.before) { this.free = 600; return top; } } }
    return real > 0.149 ? Math.max(3, was - 2) : Math.min(top, was + 0.1);
  }
}
