"""python tools/fit-tone.py : fits the shader's tone curve (mix, one shared curve, unmix) to samples of Blender's AgX from art-src/blender/tone.py."""
import json, sys, numpy as np
D = json.load(open('art-src/blender/cache/agx.json')); X = np.array([d[0] for d in D]); Y = np.array([d[1] for d in D]); K = 17
def mat(p): # rows sum to one, so greys stay grey
    m = np.zeros((3, 3)); m[0, 1], m[0, 2], m[1, 0], m[1, 2], m[2, 0], m[2, 1] = p; m[np.arange(3), np.arange(3)] = 1 - m.sum(1); return m
L = lambda v: np.clip((np.log2(np.maximum(v, 1e-9)) + 12) / 18, 0, 1) # curve input: 18 stops up from 2^-12
g = L(X[:241, 0]); w = lambda q: q[12:]
def curve(k, x): # smooth curve through K evenly spaced values
    t = x * (K - 1); i = np.clip(t.astype(int), 0, K - 2); f = t - i; e = np.concatenate([[2 * k[0] - k[1]], k, [2 * k[-1] - k[-2]]]); a, b, c, d = e[i], e[i + 1], e[i + 2], e[i + 3]; return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)))
def f(q, x): return np.clip(curve(w(q), L(x @ mat(q[:6]).T)) @ mat(q[6:12]).T, 0, 1)
q = np.concatenate([[.08] * 6, [-.08] * 6, np.interp(np.linspace(0, 1, K), g, Y[:241, 0])]); W = np.ones(len(X)); W[:241] = 5; mu = 1e-3
err = lambda q: ((f(q, X) - Y) * W[:, None]).ravel(); e = err(q); best = (e ** 2).sum()
for it in range(60):
    J = np.stack([(err(q + d) - e) / 1e-5 for d in np.eye(len(q)) * 1e-5], 1); A = J.T @ J; s = np.linalg.solve(A + mu * np.diag(np.diag(A) + 1e-9), -J.T @ e); n = err(q + s); b = (n ** 2).sum()
    if b < best: q, e, gain, best, mu = q + s, n, best - b, b, mu / 3
    else: mu *= 5; gain = 1
    if gain < 1e-9 or mu > 1e8: break
r = np.abs(f(q, X) - Y) * 255; print('steps', it, 'grey max %.2f' % r[:241].max(), 'colour mean %.2f p95 %.2f max %.2f of 255' % (r[241:].mean(), np.percentile(r[241:], 95), r[241:].max()))
glm = lambda m: ', '.join('%.6f' % v for v in m.T.ravel()); print('A', glm(mat(q[:6]))); print('B', glm(mat(q[6:12]))); print('K', ', '.join('%.5f' % v for v in w(q)))
