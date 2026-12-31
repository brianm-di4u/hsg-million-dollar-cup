// A camera on a damped orbit. Drag turns it, wheel or pinch moves it closer, and set views glide into place.
import * as THREE from 'three';
import { VIEWS } from './render/light.js';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const polar = (v) => { const d = [0, 1, 2].map((i) => v.eye[i] - v.at[i]), r = Math.hypot(...d); return { r, yaw: Math.atan2(d[0], d[2]), pitch: Math.asin(d[1] / r), at: [...v.at], fstop: v.fstop }; };
export class Orbit {
  constructor(camera) { this.camera = camera; this.goal = polar(VIEWS.views.hero); this.now = structuredClone(this.goal); this.damped = true; this.view = 'hero'; this.portrait = 1; this.drift = 0; this.apply(); }
  to(name, jump = false) { this.view = name; this.goal = polar(VIEWS.views[name]); const y = this.goal.yaw - this.now.yaw; this.goal.yaw -= Math.round(y / (2 * Math.PI)) * 2 * Math.PI; if (jump) { this.now = structuredClone(this.goal); this.apply(); } }
  turn(dx, dy) { this.view = ''; this.goal.yaw -= dx; this.goal.pitch = clamp(this.goal.pitch + dy, 0.045, 1.50); }
  zoom(k) { this.view = ''; this.goal.r = clamp(this.goal.r * k, 0.15, 0.95); }
  /** Narrow screens step back so the whole cup stays in view. */
  fit(aspect) { this.portrait = aspect < 1.2 ? clamp(1.2 / aspect, 1, 1.9) ** 0.85 : 1; }
  update(dt, time = 0) {
    const k = this.damped ? 1 - Math.exp(-dt * 5.2) : 1, n = this.now, g = this.goal; for (const q of ['r', 'yaw', 'pitch', 'fstop']) n[q] += (g[q] - n[q]) * k; for (let i = 0; i < 3; i++) n.at[i] += (g.at[i] - n.at[i]) * k; this.sway = this.drift ? [0.006 * Math.sin(time * 0.31), 0.004 * Math.sin(time * 0.23 + 1)] : [0, 0]; this.apply();
  }
  apply() { const n = this.now, r = n.r * this.portrait, [sy, sp] = this.sway || [0, 0], y = n.yaw + sy, p = clamp(n.pitch + sp, 0.04, 1.51), c = this.camera; c.position.set(n.at[0] + r * Math.sin(y) * Math.cos(p), Math.max(0.012, n.at[1] + r * Math.sin(p)), n.at[2] + r * Math.cos(y) * Math.cos(p)); c.up.set(0, 1, 0); c.lookAt(n.at[0], n.at[1], n.at[2]); c.updateMatrixWorld(); }
}
