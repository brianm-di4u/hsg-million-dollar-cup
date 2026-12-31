// Quality levels, and the governor that moves between them when frames run slow.
export const TIERS = {
  low: { label: 'Low', scale: 0.8, maxPx: 0.75e6, msaa: 0, grid: [48, 24, 48], dye: [64, 32, 64], sweeps: 12, flow: 128, film: 512, surface: 192, waves: 44, shadow: 1024, taps: 8, steps: 9, air: 12, slices: 2, bokeh: 24, mirror: 0, tableMirror: 0, post: { ao: false, dof: false, fog: true, bloom: true } },
  medium: { label: 'Medium', scale: 1, maxPx: 1.4e6, msaa: 4, grid: [64, 32, 64], dye: [96, 48, 96], sweeps: 16, flow: 192, film: 768, surface: 256, waves: 60, shadow: 1536, taps: 12, steps: 14, air: 18, slices: 2, bokeh: 36, mirror: 0.4, tableMirror: 0, post: { ao: true, dof: true, fog: true, bloom: true } },
  high: { label: 'High', scale: 1, maxPx: 2.4e6, msaa: 4, grid: [96, 48, 96], dye: [128, 64, 128], sweeps: 24, flow: 256, film: 1024, surface: 384, waves: 72, shadow: 2048, taps: 28, steps: 20, air: 26, slices: 3, bokeh: 56, mirror: 0.5, tableMirror: 0.5, post: { ao: true, dof: true, fog: true, bloom: true } },
  ultra: { label: 'Ultra', scale: 2, maxPx: 8.3e6, msaa: 4, grid: [96, 48, 96], dye: [160, 80, 160], sweeps: 32, flow: 256, film: 1024, surface: 512, waves: 72, shadow: 4096, taps: 32, steps: 30, air: 40, slices: 4, bokeh: 90, mirror: 0.75, tableMirror: 0.6, post: { ao: true, dof: true, fog: true, bloom: true } }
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
