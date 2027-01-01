// Quality levels, and the governor that moves between them when frames run slow.
export const TIERS = {
  low: { label: 'Low', scale: 1.3 /* a phone has two or three pixels for each one that the page counts */, least: 0.6, maxPx: 0.75e6, msaa: 0, liquid: 'low', shadow: 1024, taps: 8, steps: 12, air: 12, slices: 2, bokeh: 24, mirror: 0, tableMirror: 0, back: 0.5, above: 256, post: { keep: true /* not on the coarsest grid, see Stage.keeps */, ao: false, dof: false, fog: true, bloom: true } },
  medium: { label: 'Medium', scale: 1, maxPx: 1.4e6, msaa: 4, liquid: 'medium', shadow: 1536, taps: 9, steps: 14, air: 12, slices: 1, bokeh: 36, mirror: 0.4, tableMirror: 0, back: 0.5, above: 512, post: { keep: true, ao: true, dof: true, fog: true, bloom: true } },
  high: { label: 'High', scale: 1, maxPx: 2.4e6, msaa: 4, liquid: 'high', shadow: 2048, taps: 16, steps: 18, air: 20, slices: 2, bokeh: 56, mirror: 0.5, tableMirror: 0.5, back: 1, above: 1024, post: { keep: true, ao: true, dof: true, fog: true, bloom: true } },
  ultra: { label: 'Ultra', scale: 2, maxPx: 8.3e6, msaa: 4, liquid: 'ultra', shadow: 4096, taps: 32, steps: 30, air: 40, slices: 4, bokeh: 90, mirror: 0.75, tableMirror: 0.6, back: 1, above: 1024, post: { keep: true, ao: true, dof: true, fog: true, bloom: true } }
};
export const ORDER = ['low', 'medium', 'high', 'ultra'];
export function guess(gl, touch) {
  const e = gl.getExtension('WEBGL_debug_renderer_info'), n = String(e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''); if (/swiftshader|llvmpipe|software|basic render/i.test(n)) return 'low'; if (touch || Math.min(screen.width, screen.height) < 700) return /apple/i.test(n) && Math.min(screen.width, screen.height) >= 700 ? 'medium' : 'low'; if (/intel|uhd|iris|mali|adreno|powervr/i.test(n)) return 'medium'; return 'high';
}
/** Watches frame times. Returns -1 when the picture should get cheaper, -2 when it is less than half as fast as it should be, else 0. */
export class Governor {
  constructor() { this.reset(); }
  reset() { this.t = []; this.sum = 0; this.cool = 1; }
  /** Judges by the middle frame of 90, or of a second and a half when frames are slow, so that a slow device does not wait long for help. */
  tick(dt) { if (this.off) return 0; if (dt > 1.5) { this.reset(); return 0; } if ((this.cool -= dt) > 0) return 0; this.t.push(dt); this.sum += dt; if (this.t.length < 90 && (this.sum < 1.5 || this.t.length < 9)) return 0; const s = [...this.t].sort((a, b) => a - b), mid = s[s.length >> 1]; this.t.length = this.sum = 0; this.mid = mid; if (mid > 1 / 44) { this.cool = 1; return mid > 1 / 22 ? -2 : -1; } return 0; }
}
