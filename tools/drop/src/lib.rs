// One drop falling into a deep drink, from first contact to the last ring: potential flow with gravity, surface tension and weak viscosity, solved
// on the surface curve alone (axisymmetric boundary integrals). Fast enough to run in the visitor's browser while the drop is still falling.
// The curve runs from the axis outwards with the liquid on its right hand; r and z are metres, f is the velocity potential.
use std::f64::consts::PI;
const G: f64 = 9.81;
const GX: [f64; 8] = [0.019855071751231884, 0.10166676129318663, 0.2372337950418355, 0.4082826787521751, 0.5917173212478249, 0.7627662049581645, 0.8983332387068134, 0.9801449282487681];
const GW: [f64; 8] = [0.05061426814518815, 0.11119051722668725, 0.1568533229389437, 0.181341891689181, 0.181341891689181, 0.1568533229389437, 0.11119051722668725, 0.05061426814518815];
const FX: [f64; 3] = [0.1127016653792583, 0.5, 0.8872983346207417]; const FW: [f64; 3] = [0.2777777777777778, 0.4444444444444444, 0.2777777777777778];
type V = Vec<f64>;

#[inline(always)] fn ln(x: f64) -> f64 { let b = x.to_bits(); let e = ((b >> 52) as i64) - 1023; let mut m = f64::from_bits((b & 0x000f_ffff_ffff_ffff) | 0x3ff0_0000_0000_0000); let up = m > 1.4142135623730951; if up { m *= 0.5; } let e = e as f64 + if up { 1.0 } else { 0.0 }; let s = (m - 1.0) / (m + 1.0); let q = s * s; e * 0.6931471805599453 + 2.0 * s * (1.0 + q * (0.3333333333333333 + q * (0.2 + q * (0.14285714285714285 + q * (0.1111111111111111 + q * 0.09090909090909091))))) }
/// Ring integrals of 1 / (4 pi d) and of its derivative along (nr, nz) at the source ring (r, z), seen from (rr, zz). Elliptic integrals by polynomial, good to 2e-8.
#[inline(always)] fn ring(rr: f64, zz: f64, r: f64, z: f64, nr: f64, nz: f64) -> (f64, f64) {
    let dz = z - zz; let a = (r + rr) * (r + rr) + dz * dz; let b = (r - rr) * (r - rr) + dz * dz; let ia = 1.0 / a; let isa = ia.sqrt(); let m = b * ia; let l = -ln(m);
    let k = 1.38629436112 + m * (0.09666344259 + m * (0.03590092383 + m * (0.03742563713 + m * 0.01451196212))) + l * (0.5 + m * (0.12498593597 + m * (0.06880248576 + m * (0.03328355346 + m * 0.00441787012))));
    let e = 1.0 + m * (0.44325141463 + m * (0.06260601220 + m * (0.04757383546 + m * 0.01736506451))) + l * m * (0.24998368310 + m * (0.09200180037 + m * (0.04069697526 + m * 0.00526449639)));
    let c = isa / PI; let ib = e / b; let dr = ((rr * rr - r * r + dz * dz) * ib - k) * 0.5; (k * c * r, (dr * nr - dz * ib * r * nz) * c)
}
fn spline(s: &V, y: &V, d0: Option<f64>) -> V {
    let n = s.len(); let (mut b, mut c, mut u) = (vec![1.0; n], vec![0.0; n], vec![0.0; n]); if let Some(d) = d0 { let h = s[1] - s[0]; b[0] = h / 3.0; c[0] = h / 6.0; u[0] = (y[1] - y[0]) / h - d; }
    for i in 1..n { let h = s[i] - s[i - 1]; let (a, bb, cc, uu) = if i < n - 1 { let k = s[i + 1] - s[i]; (h / 6.0, (h + k) / 3.0, k / 6.0, (y[i + 1] - y[i]) / k - (y[i] - y[i - 1]) / h) } else { (0.0, 1.0, 0.0, 0.0) }; let w = a / b[i - 1]; b[i] = bb - w * c[i - 1]; c[i] = cc; u[i] = uu - w * u[i - 1]; }
    let mut m = vec![0.0; n]; m[n - 1] = u[n - 1] / b[n - 1]; for i in (0..n - 1).rev() { m[i] = (u[i] - c[i] * m[i + 1]) / b[i]; } m
}
#[inline(always)] fn at(s: &V, y: &V, m: &V, i: usize, t: f64) -> (f64, f64, f64) { let h = s[i + 1] - s[i]; let (a, b) = (1.0 - t, t); (a * y[i] + b * y[i + 1] + ((a * a * a - a) * m[i] + (b * b * b - b) * m[i + 1]) * h * h / 6.0, (y[i + 1] - y[i]) / h + ((1.0 - 3.0 * a * a) * m[i] + (3.0 * b * b - 1.0) * m[i + 1]) * h / 6.0, a * m[i] + b * m[i + 1]) }
fn arc(r: &V, z: &V) -> V { let mut s = vec![0.0; r.len()]; for i in 1..r.len() { s[i] = s[i - 1] + (r[i] - r[i - 1]).hypot(z[i] - z[i - 1]); } s }
/// Takes out waves shorter than about four nodes and leaves the rest alone (nine points, eighth order).
fn smooth(y: &V, odd: bool) -> V { let n = y.len() as i64; let g = |i: i64| -> f64 { if i < 0 { if odd { -y[(-i) as usize] } else { y[(-i) as usize] } } else if i < n { y[i as usize] } else { 2.0 * y[(n - 1) as usize] - y[(2 * (n - 1) - i) as usize] } }; (0..n).map(|i| if i == n - 1 { y[i as usize] } else { (186.0 * g(i) + 56.0 * (g(i - 1) + g(i + 1)) - 28.0 * (g(i - 2) + g(i + 2)) + 8.0 * (g(i - 3) + g(i + 3)) - g(i - 4) - g(i + 4)) / 256.0 }).collect() }
fn dot(a: &[f64], b: &[f64]) -> f64 { let (mut x, mut y) = (0.0, 0.0); let mut p = a.chunks_exact(2); let mut q = b.chunks_exact(2); for (u, v) in (&mut p).zip(&mut q) { x += u[0] * v[0]; y += u[1] * v[1]; } let mut s = x + y; for (u, v) in p.remainder().iter().zip(q.remainder()) { s += u * v; } s }

/// What broke off: when, kind (1 a bead thrown up, 2 a bubble under the crater, 3 a fold closed), height, size, speed.
pub struct Event { pub t: f64, pub kind: u32, pub z: f64, pub size: f64, pub v: f64 }
pub struct Drop { pub r: V, pub z: V, pub f: V, pub t: f64, st: f64, nu: f64, least: f64, most: f64, pub steps: usize, pub solves: usize, pub factors: usize, pub inner: usize, lu: V, piv: Vec<usize>, ln: usize, a: V, b: V, pub q: V, pub events: Vec<Event>, pub cap: f64, pub loss: f64, pub until: f64 }

impl Drop {
    /// size: radius (m); v: speed (m/s); st: surface tension over density; nu: kinematic viscosity; least and most: finest and coarsest spacing of the nodes (m)
    pub fn new(size: f64, v: f64, st: f64, nu: f64, least: f64, most: f64) -> Drop {
        // the drop has just touched: a small neck joins it to the still pool, and everything above the pool still moves at the drop's speed
        let (mut r, mut z, mut f) = (vec![], vec![], vec![]); let dip = 0.03 * size; let c = size - dip; let edge = (c / size).acos(); let n = 60; let open = 1.35 * edge;
        for i in 0..=n { let a = (PI - open) * i as f64 / n as f64; r.push(size * a.sin()); z.push(c + size * a.cos()); }
        let (r1, z1) = (r[n], z[n]); let r2 = r1 + 0.6 * z1.max(1e-5); let base = r2 * 1.0; r.push(0.985 * r1 + 0.1 * z1); z.push(0.55 * z1); r.push(r1 + 0.1 * z1); z.push(0.22 * z1); r.push(base); z.push(0.03 * z1);
        let mut x = base; let mut h = 0.35 * z1; while x < 0.2 { x += h; h *= 1.12; r.push(x); z.push(0.0); } for i in 0..r.len() { f.push(-v * z[i].max(0.0)); }
        let mut d = Drop { r, z, f, t: dip / v, st, nu, least, most, steps: 0, solves: 0, factors: 0, inner: 0, lu: vec![], piv: vec![], ln: 0, a: vec![], b: vec![], q: vec![], events: vec![], cap: 1.0, loss: 0.0, until: 0.0 }; for _ in 0..3 { d.remesh(); d.filter(); } d
    }
    fn filter(&mut self) { self.r = smooth(&self.r, true); self.z = smooth(&self.z, false); self.f = smooth(&self.f, false); self.r[0] = 0.0; }
    fn wanted(&self, s: &V, mr: &V, mz: &V) -> V {
        let (r, z) = (&self.r, &self.z); let n = r.len(); let fine = self.least * (0.35 + 0.65 * (self.t / 0.004).min(1.0)); // the first moments of contact are finer than all that follows
        let mut w: V = (0..n).map(|i| { let e = i.min(n - 2); let t = if i == e { 0.0 } else { 1.0 }; let (_, dr, a) = at(s, r, mr, e, t); let (_, dz, b) = at(s, z, mz, e, t); let k = (dr * b - dz * a).abs(); let k2 = if i > 0 { dz.abs() / r[i].max(1e-6) } else { k }; fine.max((0.22 / k.max(k2).max(1e-9)).min(self.most + 0.13 * (r[i] - 0.013).max(0.0))) }).collect();
        for i in 1..n { w[i] = w[i].min(w[i - 1] + 0.25 * (s[i] - s[i - 1])); } for i in (0..n - 1).rev() { w[i] = w[i].min(w[i + 1] + 0.25 * (s[i + 1] - s[i])); } w
    }
    fn remesh(&mut self) {
        let s = arc(&self.r, &self.z); let n = s.len(); let (mr, mz, mf) = (spline(&s, &self.r, Some(1.0)), spline(&s, &self.z, Some(0.0)), spline(&s, &self.f, Some(0.0))); let w = self.wanted(&s, &mr, &mz);
        let mut c = vec![0.0; n]; for i in 1..n { c[i] = c[i - 1] + (s[i] - s[i - 1]) * 0.5 * (1.0 / w[i] + 1.0 / w[i - 1]); } let m = (c[n - 1].ceil() as usize).clamp(40, 260); let m = if self.ln > m && self.ln < m + 6 { self.ln - 1 } else { m }; // a steady number of nodes lets the last factors serve again
        let q0 = if self.q.len() == n { self.q.clone() } else { vec![0.0; n] }; let (mut a, mut b, mut g, mut q) = (vec![0.0], vec![self.z[0]], vec![self.f[0]], vec![q0[0]]); let mut e = 0;
        for j in 1..m { let x = c[n - 1] * j as f64 / m as f64; while c[e + 1] < x { e += 1; } let t = (x - c[e]) / (c[e + 1] - c[e]); a.push(at(&s, &self.r, &mr, e, t).0.max(1e-7)); b.push(at(&s, &self.z, &mz, e, t).0); g.push(at(&s, &self.f, &mf, e, t).0); q.push(q0[e] * (1.0 - t) + q0[e + 1] * t); }
        a.push(self.r[n - 1]); b.push(self.z[n - 1]); g.push(self.f[n - 1]); q.push(q0[n - 1]); self.r = a; self.z = b; self.f = g; self.q = q;
    }
    /// Outward speed q on every node from the potential there.
    fn solve(&mut self, r: &V, z: &V, f: &V, s: &V, mr: &V, mz: &V) {
        let n = r.len(); self.a.clear(); self.a.resize(n * n, 0.0); self.b.clear(); self.b.resize(n, 0.0); self.solves += 1; let np = 3 * (n - 1);
        let point = |e: usize, t: f64, w: f64| -> [f64; 6] { let h = s[e + 1] - s[e]; let (rr, dr, _) = at(s, r, mr, e, t); let (zz, dz, _) = at(s, z, mz, e, t); [t, w * h, rr, zz, -dz, dr] };
        let (mut pr, mut pz, mut pn, mut pm, mut wa, mut wb, mut fp) = (vec![0.0; np], vec![0.0; np], vec![0.0; np], vec![0.0; np], vec![0.0; np], vec![0.0; np], vec![0.0; np]);
        for e in 0..n - 1 { for g in 0..3 { let p = point(e, FX[g], FW[g]); let k = 3 * e + g; pr[k] = p[2]; pz[k] = p[3]; pn[k] = p[4]; pm[k] = p[5]; wa[k] = p[1] * (1.0 - p[0]); wb[k] = p[1] * p[0]; fp[k] = f[e] * (1.0 - p[0]) + f[e + 1] * p[0]; } }
        let mut fine: Vec<[[f64; 6]; 24]> = Vec::with_capacity(n); for e in 0..n - 1 { let mut l = [[0.0; 6]; 24]; for g in 0..8 { let (x, w) = (GX[g], GW[g]); l[g] = point(e, x, w); l[8 + g] = point(e, x * x * x, w * 3.0 * x * x); l[16 + g] = point(e, 1.0 - x * x * x, w * 3.0 * x * x); } fine.push(l); }
        let (mut gg, mut hh) = (vec![0.0; np], vec![0.0; np]);
        for i in 0..n {
            let (ri, zi, fi) = (r[i], z[i], f[i]);
            for ((((g, h), p), q), (u, v)) in gg.iter_mut().zip(hh.iter_mut()).zip(&pr).zip(&pz).zip(pn.iter().zip(&pm)) { let (x, y) = ring(ri, zi, *p, *q, *u, *v); *g = x; *h = y; }
            let row = &mut self.a[i * n..(i + 1) * n]; let mut d = 0.5 * fi * (1.0 - zi / r[n - 1].hypot(zi)); // the last term is the flat pool from the last node to infinity, as seen from a point above or below it: without it a tall jet gains speed out of nothing
            for e in 0..n - 1 {
                let h = s[e + 1] - s[e]; let near = if e == i { 8 } else if e + 1 == i { 16 } else { let (x, y) = (r[e] - ri, z[e] - zi); if x * x + y * y > 16.0 * h * h { 99 } else { 0 } };
                if near == 99 { let k = 3 * e; for j in k..k + 3 { row[e] += wa[j] * gg[j]; row[e + 1] += wb[j] * gg[j]; d += (wa[j] + wb[j]) * hh[j] * (fp[j] - fi); } }
                else { for p in &fine[e][near..near + 8] { let (g, q) = ring(ri, zi, p[2], p[3], p[4], p[5]); row[e] += p[1] * (1.0 - p[0]) * g; row[e + 1] += p[1] * p[0] * g; d += p[1] * q * ((1.0 - p[0]) * f[e] + p[0] * f[e + 1] - fi); } }
            }
            self.b[i] = d;
        }
        if self.q.len() != n { self.q = vec![0.0; n]; } if self.ln == n && self.gmres(n) { return; } self.factor(n); let mut b = self.b.clone(); self.back(&mut b); self.q = b;
    }
    fn factor(&mut self, n: usize) {
        self.factors += 1; self.lu = self.a.clone(); self.ln = n; self.piv = (0..n).collect(); let a = &mut self.lu;
        for c in 0..n { let mut p = c; for i in c + 1..n { if a[i * n + c].abs() > a[p * n + c].abs() { p = i; } } if p != c { for k in 0..n { a.swap(c * n + k, p * n + k); } self.piv.swap(c, p); } let (up, low) = a.split_at_mut((c + 1) * n); let pr = &up[c * n + c + 1..]; let d = 1.0 / up[c * n + c]; for row in low.chunks_exact_mut(n) { let m = row[c] * d; row[c] = m; if m != 0.0 { for (x, y) in row[c + 1..].iter_mut().zip(pr) { *x -= m * y; } } } }
    }
    fn back(&self, b: &mut V) { let n = self.ln; let mut x: V = self.piv.iter().map(|&p| b[p]).collect(); for i in 0..n { let v = dot(&self.lu[i * n..i * n + i], &x[..i]); x[i] -= v; } for i in (0..n).rev() { let v = dot(&self.lu[i * n + i + 1..(i + 1) * n], &x[i + 1..]); x[i] = (x[i] - v) / self.lu[i * n + i]; } *b = x; }
    /// The surface moves little from one step to the next, so an old factorisation makes a few rounds of GMRES enough.
    fn gmres(&mut self, n: usize) -> bool {
        const M: usize = 7; let mul = |a: &V, x: &V| -> V { a.chunks_exact(n).map(|r| dot(r, x)).collect() }; let mut w = mul(&self.a, &self.q); for i in 0..n { w[i] = self.b[i] - w[i]; } self.back(&mut w); let mut nb = self.b.clone(); self.back(&mut nb); let goal = 2e-6 * dot(&nb, &nb).sqrt(); let beta = dot(&w, &w).sqrt(); if !beta.is_finite() { return false; } if beta < goal { return true; }
        let mut v: Vec<V> = vec![w.iter().map(|x| x / beta).collect()]; let mut h = [[0.0f64; M]; M + 1]; let (mut cs, mut sn, mut g) = ([0.0; M], [0.0; M], [0.0; M + 1]); g[0] = beta; let mut m = 0;
        for j in 0..M { let mut w = mul(&self.a, &v[j]); self.back(&mut w); self.inner += 1; for i in 0..=j { h[i][j] = dot(&w, &v[i]); for k in 0..n { w[k] -= h[i][j] * v[i][k]; } } let l = dot(&w, &w).sqrt(); h[j + 1][j] = l; for i in 0..j { let t = cs[i] * h[i][j] + sn[i] * h[i + 1][j]; h[i + 1][j] = -sn[i] * h[i][j] + cs[i] * h[i + 1][j]; h[i][j] = t; } let d = h[j][j].hypot(l); cs[j] = h[j][j] / d; sn[j] = l / d; h[j][j] = d; g[j + 1] = -sn[j] * g[j]; g[j] *= cs[j]; m = j + 1; if g[j + 1].abs() < goal { break; } v.push(w.iter().map(|x| x / l).collect()); }
        if g[m].abs() > 20.0 * goal { return false; } let mut y = [0.0; M]; for i in (0..m).rev() { let mut t = g[i]; for k in i + 1..m { t -= h[i][k] * y[k]; } y[i] = t / h[i][i]; } for i in 0..m { for k in 0..n { self.q[k] += y[i] * v[i][k]; } } if m >= 6 { self.ln = 0; } true
    }
    fn rates(&mut self, r: &V, z: &V, f: &V) -> (V, V, V) {
        let s = arc(r, z); let n = r.len(); let (mr, mz, mf) = (spline(&s, r, Some(1.0)), spline(&s, z, Some(0.0)), spline(&s, f, Some(0.0))); self.solve(r, z, f, &s, &mr, &mz); let q = &self.q; let (mut vr, mut vz, mut vf) = (vec![0.0; n], vec![0.0; n], vec![0.0; n]);
        for i in 0..n { let e = i.min(n - 2); let t = if i == e { 0.0 } else { 1.0 }; let (_, mut dr, d2r) = at(&s, r, &mr, e, t); let (_, mut dz, d2z) = at(&s, z, &mz, e, t); let (_, mut df, d2f) = at(&s, f, &mf, e, t); let l = dr.hypot(dz); dr /= l; dz /= l; df /= l; let k1 = (dr * d2z - dz * d2r) / (l * l); let k2 = if i == 0 { k1 } else { dz / r[i] }; if i == 0 { df = 0.0; }
            vr[i] = if i == 0 { 0.0 } else { -dz * q[i] + dr * df }; vz[i] = dr * q[i] + dz * df;
            // weak viscosity: the push of 2 nu d2phi/dn2 = -2 nu (surface Laplacian of phi + curvature terms)
            let lap = d2f / (l * l) + if i == 0 { d2f / (l * l) } else { df * dr / r[i] } - (k1 + k2) * q[i]; vf[i] = 0.5 * (q[i] * q[i] + df * df) + self.st * (k1 + k2) - G * z[i] + 2.0 * self.nu * lap - if self.t < self.until { self.loss * f[i] } else { 0.0 }; }
        (vr, vz, vf)
    }
    /// Where two parts of the curve meet, the curve is cut and joined: a bead leaves the jet, a bubble closes under the crater, or a fold shuts.
    fn cut(&mut self) -> bool {
        let n = self.r.len(); let (r, z) = (&self.r, &self.z);
        // a needle on the axis, thinner than the curve can follow: surface tension pulls it in within a fraction of a millisecond
        if self.t > 0.004 { if let Some(k) = (1..n - 6).find(|&k| r[k] > 1.35 * self.least) { let up = z[0] - z[k]; if up.abs() > 1.45 * r[k] { let (z1, f1) = (z[k] + up.signum() * 0.7 * r[k], self.f[k]); self.r.drain(1..k); self.z.drain(1..k); self.f.drain(1..k); self.r[0] = 0.0; self.z[0] = z1; self.f[0] = f1; return self.mend(); } } }
        for i in 3..n - 6 { if r[i] < 0.012 && r[i] <= r[i - 1] && r[i] <= r[i + 1] { let gap = (0.55 * (r[i + 1] - r[i]).hypot(z[i + 1] - z[i])).clamp(0.5 * self.least, 1.2 * self.least); if r[i] < gap {
            let mut vol = 0.0; let mut mid = 0.0; for k in 1..=i { let d = PI * (r[k].powi(2) + r[k - 1].powi(2)) / 2.0 * (z[k - 1] - z[k]); vol += d; mid += d * 0.5 * (z[k] + z[k - 1]); } let size = (3.0 * vol.abs() / 4.0 / PI).cbrt(); let up = vol > 0.0; let v = if self.q.len() == n { self.q[..i].iter().sum::<f64>() / i as f64 } else { 0.0 }; let v = if up { self.speed(i, vol) } else { v }; let z0 = if vol != 0.0 { mid / vol } else { z[i] }; self.events.push(Event { t: self.t, kind: if up { 1 } else { 2 }, z: z0, size, v });
            let mut k = i; while k < n - 6 && self.r[k] < 2.5 * gap && (self.z[k] - self.z[i]).abs() < 8.0 * gap { k += 1; } let dir = if up { 1.0 } else { -1.0 }; let (z1, f1) = (self.z[k] + dir * 0.5 * self.r[k], self.f[k]); self.r.drain(1..k); self.z.drain(1..k); self.f.drain(1..k); self.r[0] = 0.0; self.z[0] = z1; self.f[0] = f1; return self.mend(); } } }
        // folds: two stretches facing each other closer than half a node apart
        for i in 1..n - 8 { if r[i] > 0.013 { break; } let hi = (r[i + 1] - r[i]).hypot(z[i + 1] - z[i]); let gap = (0.5 * hi).max(0.45 * self.least * (0.35 + 0.65 * (self.t / 0.004).min(1.0))); for j in i + 5..n - 2 { let (dx, dy) = (r[j] - r[i], z[j] - z[i]); if dx * dx + dy * dy < gap * gap { let a = (r[i + 1] - r[i - 1], z[i + 1] - z[i - 1]); let b = (r[j + 1] - r[j - 1], z[j + 1] - z[j - 1]); if a.0 * b.0 + a.1 * b.1 < 0.0 {
            let (x, y, g) = (0.5 * (r[i] + r[j]), 0.5 * (z[i] + z[j]), 0.5 * (self.f[i] + self.f[j])); self.events.push(Event { t: self.t, kind: 3, z: y, size: x, v: (j - i) as f64 }); self.r.drain(i..j); self.z.drain(i..j); self.f.drain(i..j); self.r[i] = x; self.z[i] = y; self.f[i] = g; return self.mend(); } } } }
        false
    }
    /// Mean speed upward of what lies above node i: the potential summed over its skin (Gauss), closed by a disc across the neck.
    fn speed(&self, i: usize, vol: f64) -> f64 { let (r, f) = (&self.r, &self.f); let p: f64 = (1..=i).map(|k| PI * 0.5 * (f[k] + f[k - 1]) * (r[k] * r[k] - r[k - 1] * r[k - 1])).sum(); (p - PI * r[i] * r[i] * f[i]) / vol }
    /// Motion, height and skin together, over the density. It can only fall while a drop runs its course.
    pub fn energy(&self) -> Option<f64> { let (r, z, f, q) = (&self.r, &self.z, &self.f, &self.q); if q.len() != r.len() { return None; } Some((1..r.len()).map(|i| { let (w, m) = (r[i] - r[i - 1], 0.5 * (r[i] + r[i - 1])); let l = w.hypot(z[i] - z[i - 1]); PI * m * (0.5 * l * (f[i] * q[i] + f[i - 1] * q[i - 1]) + G * w * (z[i - 1] * z[i - 1] + z[i - 1] * z[i] + z[i] * z[i]) / 3.0 + 2.0 * self.st * (l - w)) }).sum()) }
    fn mend(&mut self) -> bool { self.q.clear(); self.ln = 0; for _ in 0..3 { self.remesh(); self.filter(); } true }
    /// One step. False when the motion can no longer be followed.
    pub fn step(&mut self) -> bool {
        for _ in 0..4 { if !self.cut() { break; } }
        { let s = arc(&self.r, &self.z); let (mr, mz) = (spline(&s, &self.r, Some(1.0)), spline(&s, &self.z, Some(0.0))); let w = self.wanted(&s, &mr, &mz); let n = s.len(); let off = (1..n).any(|i| { let h = s[i] - s[i - 1]; let a = 0.5 * (w[i] + w[i - 1]); h > 1.3 * a || h < 0.6 * a }); if off || self.steps % 8 == 0 { self.remesh(); } } self.filter();
        let (r, z, f) = (self.r.clone(), self.z.clone(), self.f.clone()); let k1 = self.rates(&r, &z, &f); let n = r.len(); let mut dt = 3e-4f64; for i in 1..n { let h = (r[i] - r[i - 1]).hypot(z[i] - z[i - 1]); dt = dt.min(0.55 * self.cap * (h * h * h / (2.0 * PI * self.st)).sqrt()).min(0.35 * h / k1.0[i].hypot(k1.1[i]).max(1e-9)); }
        let add = |a: &V, b: &V, k: f64| -> V { a.iter().zip(b).map(|(x, y)| x + k * y).collect() }; let (rm, zm, fm) = (add(&r, &k1.0, dt / 2.0), add(&z, &k1.1, dt / 2.0), add(&f, &k1.2, dt / 2.0)); let k2 = self.rates(&rm, &zm, &fm); self.r = add(&r, &k2.0, dt); self.z = add(&z, &k2.1, dt); self.f = add(&f, &k2.2, dt); self.r[0] = 0.0; self.t += dt; self.steps += 1; self.z.iter().all(|x| x.is_finite() && x.abs() < 0.06)
    }
}

/// The whole event as pictures one millisecond apart, ready to be a texture. Each has P points along the curve from the axis out to REACH: r and z. The third number is the height of the surface
/// at P fixed distances, REACH * (k / (P - 1))^1.5. The fourth is the radius of the column of liquid that stands on the axis, at P even heights from 0 to JET.
pub const P: usize = 96; pub const FRAMES: usize = 128; pub const REACH: f64 = 0.014; pub const JET: f64 = 0.028;
pub struct Film { pub data: Vec<f32>, pub events: Vec<f32>, pub ok: bool }
pub fn film(size: f64, v: f64, st: f64, nu: f64, least: f64, most: f64, loss: f64) -> Film {
    let mut d = Drop::new(size, v, st, nu, least, most); d.loss = loss; d.until = 0.070; let mut data = vec![0.0f32; P * FRAMES * 4]; let mut ok = true; let mut j = 0; let begin = d.t; let mut least_sum = f64::MAX; let mut first = 0.0; let mut sound = true;
    while j < FRAMES { while d.t - begin < j as f64 * 1e-3 { if d.steps > 9000 || !d.step() { ok = false; break; } } if !ok { break; } picture(&d, &mut data[j * P * 4..(j + 1) * P * 4]); j += 1; if j > 4 { if let Some(e) = d.energy() { if first == 0.0 { first = e; } least_sum = least_sum.min(e); if e - least_sum > 0.14 * first { sound = false; break; } } } } // one that gains energy has gone wrong and is not shown
    let whole = j; while j > 0 && j < FRAMES { let (a, b) = data.split_at_mut(j * P * 4); for (k, y) in b[..P * 4].iter_mut().enumerate() { *y = a[(j - 1) * P * 4 + k] * if k % 4 == 0 { 1.0 } else { 0.9 }; } j += 1; } // should it ever stop early, what is left dies away
    let events = d.events.iter().filter(|e| e.kind < 3 && e.v.abs() < 6.0 && e.z.abs() < 0.05).flat_map(|e| [(e.t - begin) as f32, e.kind as f32, e.z as f32, e.size as f32, e.v as f32]).collect(); Film { data, events, ok: whole > 60 && sound }
}
fn picture(d: &Drop, o: &mut [f32]) {
    let (r, z) = (&d.r, &d.z); let s = arc(r, z); let n = s.len(); let (mr, mz) = (spline(&s, r, Some(1.0)), spline(&s, z, Some(0.0))); let e = (0..n - 1).rev().find(|&i| r[i] < REACH).unwrap_or(0).min(n - 2); let t = ((REACH - r[e]) / (r[e + 1] - r[e])).clamp(0.0, 1.0); let end = s[e] + t * (s[e + 1] - s[e]);
    let w = d.wanted(&s, &mr, &mz); let mut c = vec![0.0; n]; for i in 1..n { let g = |i: usize| 1.0 / w[i].max(0.0003); c[i] = c[i - 1] + (s[i] - s[i - 1]) * 0.5 * (g(i) + g(i - 1)); } let ce = c[e] + (end - s[e]) / (s[e + 1] - s[e]) * (c[e + 1] - c[e]); let mut i = 0;
    for k in 0..P { let x = ce * k as f64 / (P - 1) as f64; while i < n - 2 && c[i + 1] < x { i += 1; } let t = ((x - c[i]) / (c[i + 1] - c[i])).clamp(0.0, 1.0); o[k * 4] = if k == 0 { 0.0 } else { at(&s, r, &mr, i, t).0 as f32 }; o[k * 4 + 1] = at(&s, z, &mz, i, t).0 as f32; }
    let mut top = [f64::MIN; P]; for k in 0..P - 1 { let (r0, z0, r1, z1) = (o[k * 4] as f64, o[k * 4 + 1] as f64, o[k * 4 + 4] as f64, o[k * 4 + 5] as f64); let (a, b) = (r0.min(r1), r0.max(r1)); for g in 0..P { let x = REACH * (g as f64 / (P - 1) as f64).powf(1.5); if x >= a - 1e-9 && x <= b + 1e-9 { let u = if b - a > 1e-9 { (x - r0) / (r1 - r0) } else { 0.0 }; top[g] = top[g].max(z0 + (z1 - z0) * u); } } }
    let mut was = o[1] as f64; for g in 0..P { if top[g] == f64::MIN { top[g] = was; } was = top[g]; o[g * 4 + 2] = top[g] as f32; }
    for g in 0..P { let y = (JET * g as f64 / (P - 1) as f64) as f32; let mut x = 0.0; if o[1] > y { for k in 1..P { let (a, b) = (o[k * 4 - 3], o[k * 4 + 1]); if b <= y { x = o[k * 4 - 4] + (o[k * 4] - o[k * 4 - 4]) * (a - y) / (a - b).max(1e-9); break; } } } o[g * 4 + 3] = x; }
}
static mut OUT: Vec<f32> = Vec::new();
/// For the browser: runs the film and returns where it lies in memory. FRAMES * P * 4 numbers, then 1 if all went well, then how many things broke off and five numbers for each: when, what (1 a bead, 2 a bubble under the surface), height, radius, speed.
#[no_mangle] pub extern "C" fn run(size: f64, v: f64, st: f64, nu: f64, least: f64, most: f64, loss: f64) -> *const f32 { let f = film(size, v, st, nu, least, most, loss); let mut d = f.data; d.push(if f.ok { 1.0 } else { 0.0 }); d.push((f.events.len() / 5) as f32); d.extend(f.events); unsafe { let o = &mut *std::ptr::addr_of_mut!(OUT); *o = d; o.as_ptr() } }
