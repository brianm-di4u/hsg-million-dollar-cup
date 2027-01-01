"""Builds the coffee table scene, bakes its indirect light and packs the meshes for the web page.

  blender -b --factory-startup --python art-src/blender/build_scene.py -- <mode> <source dir> <output dir>

mode: model   build, save scene.blend and pack meshes (no rendering)
      bake    light maps (indirect light only: the page adds the sun and its soft shadow live)
      ref     Cycles reference pictures, one for each camera view
      drink:<case>[:<samples>]   an exact picture of a drink in its cup (drinks.py), as linear light
      meter:<cup>:<light>        how much light falls on the drink (drinks.py): ceramic or glass; room, sun or card
Blender is Z-up; the page is Y-up with (x, y, z) = (X, Z, -Y). All shapes below are original.
"""
import bpy, bmesh, sys, os, math, json, struct, random, time
import numpy as np
from mathutils import Vector, Matrix, noise

mode, SRC, OUT = sys.argv[sys.argv.index('--') + 1:][:3]
os.makedirs(OUT, exist_ok=True)
# must match src/physics/cup.js
R, RIM_R, DEPTH, INNER_H, FLOOR_Y, N_, M_ = 0.052, 0.0532, 0.050, 0.062, 0.0185, 3.0, 2.4
LIQ = FLOOR_Y + DEPTH; RIM_Y = FLOOR_Y + INNER_H


random.seed(5); rng = np.random.default_rng(5)
P = lambda x, y, z: (x, -z, y)                           # page to Blender

def inner(y):
    t = min(1, max(0, y / INNER_H)); return RIM_R * max(0, 1 - (1 - t) ** N_) ** (1 / M_)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; col = sc.collection

def obj(name, verts, faces, uvs=None, smooth=True):
    me = bpy.data.meshes.new(name); me.from_pydata([P(*v) for v in verts], [], faces); me.validate(); me.update()
    if smooth: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    uv = me.uv_layers.new(name='uv')
    if uvs is not None:
        for l in me.loops: uv.data[l.index].uv = uvs[l.vertex_index]
    o = bpy.data.objects.new(name, me); col.objects.link(o); return o

def lathe(name, prof, seg, closed=False):
    """prof: list of (r, y). u runs around, v along the profile in metres."""
    vs, uv, fs = [], [], []; n = len(prof); L = [0]
    for a, b in zip(prof, prof[1:]): L.append(L[-1] + math.dist(a, b))
    for j in range(seg + 1):
        a = 2 * math.pi * j / seg
        for (r, y), l in zip(prof, L): vs.append((r * math.cos(a), y, r * math.sin(a))); uv.append((j / seg, l / L[-1]))
    for j in range(seg):
        for i in range(n - 1):
            a, b, c, d = j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i
            f = [a, b, c, d]
            if prof[i][0] < 1e-7: f = [a, b, c]
            elif prof[i + 1][0] < 1e-7: f = [a, b, d]
            fs.append(f)
    o = obj(name, vs, fs, uv); fix(o); return o

def fix(o, merge=1e-6):
    """Joins the seam in space (UVs stay split per corner) and turns all faces outward."""
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=merge); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); o.data.update()

def arc(cx, cy, r, a0, a1, n): return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + r * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
def smooth_path(pts, n):
    """Catmull-Rom through points (any dimension)."""
    p = [np.array(q, float) for q in pts]; p = [2 * p[0] - p[1]] + p + [2 * p[-1] - p[-2]]; out = []
    for i in range(1, len(p) - 2):
        for k in range(n):
            t = k / n; a, b, c, d = p[i - 1:i + 3]; out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    out.append(p[-2]); return out

def sweep(name, path, sect, seg, up=(0, 1, 0), caps=True):
    """path: 3D points; sect(t) gives (half width, half thickness)."""
    vs, fs, uv = [], [], []; n = len(path)
    for i, q in enumerate(path):
        t = path[min(n - 1, i + 1)] - path[max(0, i - 1)]; t = t / np.linalg.norm(t); side = np.cross(t, up); side /= np.linalg.norm(side); nrm = np.cross(side, t); w, h = sect(i / (n - 1))
        for k in range(seg):
            a = 2 * math.pi * k / seg; c, s = math.cos(a), math.sin(a); vs.append(tuple(q + side * w * math.copysign(abs(c) ** 0.85, c) + nrm * h * math.copysign(abs(s) ** 0.85, s))); uv.append((k / seg, i / (n - 1)))
    for i in range(n - 1):
        for k in range(seg): k2 = (k + 1) % seg; fs.append([i * seg + k, (i + 1) * seg + k, (i + 1) * seg + k2, i * seg + k2])
    if caps: fs += [list(range(seg)), list(range((n - 1) * seg, n * seg))[::-1]]
    o = obj(name, vs, fs, uv); fix(o); return o
def join(name, objs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); objs[0].name = name; objs[0].data.name = name; return objs[0]

# ---------------------------------------------------------------- cup and saucer
def cup(name, rim_t, base_t, foot=True, seg=128):
    ys = [INNER_H * (1 - math.cos(math.pi / 2 * i / 40)) for i in range(41)]; ys = [y for y in ys if y < INNER_H - 0.0006]
    ins = [(inner(y), FLOOR_Y + y) for y in ys]; ins[0] = (0, FLOOR_Y)
    out = []
    for i in range(3, len(ins)):
        a, b = ins[max(0, i - 1)], ins[min(len(ins) - 1, i + 1)]; tx, ty = b[0] - a[0], b[1] - a[1]; L = math.hypot(tx, ty); k = i / (len(ins) - 1); th = base_t + (rim_t - base_t) * k ** 0.8
        out.append((ins[i][0] + ty / L * th, ins[i][1] - tx / L * th))
    rim = arc(ins[-1][0] + rim_t / 2, ins[-1][1], rim_t / 2, 180, 0, 8)[1:-1]
    foot_r = 0.029; fy = 0.0082
    out = [p for p in out if p[1] > FLOOR_Y - 0.001 and p[0] > foot_r + 0.003]
    low = [(foot_r + 0.0016, out[0][1] - 0.0022), (foot_r + 0.0006, fy + 0.0028), (foot_r + 0.0002, fy + 0.0008), (foot_r - 0.0008, fy), (foot_r - 0.0024, fy), (foot_r - 0.0034, fy + 0.0009), (foot_r - 0.0044, fy + 0.0032), (foot_r - 0.008, fy + 0.0044), (0, fy + 0.0047)]
    low = [tuple(q) for q in smooth_path([out[1], out[0]] + low, 3)[3:]]; low[-1] = (0, low[-1][1])
    return lathe(name, ins + rim + out[::-1][:-1] + low, seg)
def outside(rim_t, base_t):
    """Outer profile of the cup as (radius, height) points with outward normals."""
    out = []
    for i in range(3, 121):
        y = (INNER_H - 0.0006) * i / 120; r = inner(y); s_ = (inner(y + 1e-5) - inner(y - 1e-5)) / 2e-5; n = np.array([1, -s_]) / math.hypot(1, s_); th = base_t + (rim_t - base_t) * (math.acos(1 - y / INNER_H) / (math.pi / 2)) ** 0.8
        out.append((np.array([r, FLOOR_Y + y]) + n * th, n))
    return np.array([p for p, _ in out]), np.array([n for _, n in out])
def handle(name, w, h, inset, rim_t, base_t):
    a = math.radians(28); d = np.array([math.cos(a), 0, math.sin(a)])
    r_at = lambda y: inner(y - FLOOR_Y) + inset
    pts = [(r_at(0.0690), 0.0690), (0.0665, 0.0715), (0.0800, 0.0672), (0.0838, 0.0560), (0.0775, 0.0440), (0.0665, 0.0368), (0.0560, 0.0352), (r_at(0.0385), 0.0385)]
    path = [d * q[0] + np.array([0, q[1], 0]) for q in smooth_path(pts, 13)]
    flare = lambda t: 1 + 0.45 * math.exp(-(t / 0.055) ** 2) + 0.45 * math.exp(-((1 - t) / 0.055) ** 2)
    o = sweep(name, path, lambda t: (w * flare(t), h * flare(t)), 20, up=np.cross(d, (0, 1, 0)), caps=False)
    # slide the end rings along the handle until every point sits inside the cup wall, so the joint closes, and keep
    # the rings next to them out of the drink
    last = len(path) - 1; a, b = path[1] - path[0], path[-2] - path[-1]; a /= np.linalg.norm(a); b /= np.linalg.norm(b)
    for v in o.data.vertices:
        i = v.index // 20; tan = a if i < last / 2 else b; q = np.array([v.co.x, v.co.z, -v.co.y]); depth = lambda: math.hypot(q[0], q[2]) - inner(q[1] - FLOOR_Y) - inset + 0.0004
        if i in (0, last): q = q + tan * 0.014
        elif depth() >= 0: continue
        for _ in range(200):
            if i in (0, last) and depth() > 0: q = q - tan * 0.00025
            elif i not in (0, last) and depth() < 0: q = q + tan * 0.00025
            else: break
        v.co.x, v.co.z, v.co.y = q[0], q[1], -q[2]
    # a potter smooths clay into the joint: the handle swells where it meets the wall, and its shading runs into the wall's
    P_, N_ = outside(rim_t, base_t); o.data.update(); soft = {}
    for v in o.data.vertices:
        i = v.index // 20; q = np.array([v.co.x, v.co.z, -v.co.y]); r = math.hypot(q[0], q[2]); dd = np.array([r, q[1]]) - P_; k = int(np.argmin((dd ** 2).sum(1))); D = float(dd[k] @ N_[k]); axis = path[i]; away = q - axis; L = np.linalg.norm(away)
        near = math.exp(-max(0.0, D) / 0.0024)
        if i not in (0, last): q = q + away / L * 0.0030 * near
        v.co.x, v.co.z, v.co.y = q[0], q[1], -q[2]; n = np.array([q[0] / r * N_[k][0], N_[k][1], q[2] / r * N_[k][0]]); soft[tuple(round(c, 6) for c in v.co)] = (n, min(1.0, 1.15 * math.exp(-max(0.0, D) / 0.0019)))
    o.data.update(); SOFT[name] = soft; return o
def grown_handle(name, w, h, rim_t, base_t, cell=0.00115, k=0.0062):
    """A pulled strap handle that grows out of the wall, as clay does when a potter smooths the joint: one distance field for wall and handle,
    blended where they meet, and only its outside is kept. w: half width across the strap, h: half its thickness."""
    a = math.radians(28); d = np.array([math.cos(a), 0, math.sin(a)]); side = np.array([-math.sin(a), 0, math.cos(a)]); at = lambda y, o: inner(y - FLOOR_Y) + o
    pts = [(at(0.0690, 0.0010) - 0.010, 0.0672), (at(0.0690, 0.0010), 0.0694), (0.0660, 0.0709), (0.0755, 0.0692), (0.0822, 0.0632), (0.0842, 0.0548), (0.0813, 0.0466), (0.0742, 0.0402), (0.0655, 0.0366), (0.0565, 0.0354), (at(0.0385, 0.0010), 0.0372), (at(0.0385, 0.0010) - 0.010, 0.0410)]
    path = np.array(smooth_path(pts, 40)); tan = np.gradient(path, axis=0); tan /= np.linalg.norm(tan, axis=1)[:, None]; run = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(path, axis=0), axis=1))]); run /= run[-1]
    P_, _ = outside(rim_t, base_t); P_ = np.array(smooth_path([tuple(q) for q in P_], 2)); inn_ = np.array([(inner(y), FLOOR_Y + y) for y in np.linspace(0.0005, INNER_H - 0.0005, 240)])
    def wall(q):  # distance to the cup's outer face, positive outside
        r = np.hypot(q[:, 0], q[:, 2]); y = q[:, 1]; out = np.empty(len(q))
        for s in range(0, len(q), 4000):
            dr = r[s:s + 4000, None] - P_[None, :-1, 0]; dy = y[s:s + 4000, None] - P_[None, :-1, 1]; e = P_[1:] - P_[:-1]; L = (e ** 2).sum(1); t = np.clip((dr * e[:, 0] + dy * e[:, 1]) / L, 0, 1); X, Y = dr - t * e[:, 0], dy - t * e[:, 1]; D = X * X + Y * Y; i = D.argmin(1); j = np.arange(len(i)); sg = e[i, 1] * dr[j, i] - e[i, 0] * dy[j, i]; out[s:s + 4000] = np.sqrt(D[j, i]) * np.where(sg > 0, 1, -1)
        return out
    def strap(q):  # distance to the handle alone
        u, v = q @ d, q[:, 1]; z = q @ side; out = np.empty(len(q))
        for s in range(0, len(q), 4000):
            du = u[s:s + 4000, None] - path[None, :, 0]; dv = v[s:s + 4000, None] - path[None, :, 1]; i = (du * du + dv * dv).argmin(1); j = np.arange(len(i)); n = du[j, i] * -tan[i, 1] + dv[j, i] * tan[i, 0]
            t = run[i]; W = w * (1.10 - 0.22 * t) * (1 - 0.10 * np.sin(np.pi * t)); T_ = h * (1.08 - 0.12 * t); zz = z[s:s + 4000]; T_ = T_ * (1 - 0.10 * np.exp(-(zz / 0.0016) ** 2) * np.sin(np.pi * t) ** 0.5)  # a thumb's shallow groove runs down the strap
            f = (np.abs(n / T_) ** 2.5 + np.abs(zz / W) ** 2.5) ** 0.4 + 1e-6; g = f ** -1.5 * np.hypot(np.abs(n) ** 1.5 / T_ ** 2.5, np.abs(zz) ** 1.5 / W ** 2.5); out[s:s + 4000] = np.maximum((f - 1) / np.maximum(g, 1 / W), -T_)
        return out
    def field(q): A, B = wall(q), strap(q); m = np.maximum(k - np.abs(A - B), 0) / k; return np.minimum(A, B) - m * m * k * 0.25
    lo = np.array([0.036, 0.0235, -0.0120]); hi = np.array([0.0905, 0.0800, 0.0120]); n = np.ceil((hi - lo) / cell).astype(int) + 1; g = np.stack(np.meshgrid(*[lo[i] + cell * np.arange(n[i]) for i in range(3)], indexing='ij'), -1).reshape(-1, 3)
    page = lambda q: q[:, :1] * d + q[:, 1:2] * np.array([0, 1, 0]) + q[:, 2:] * side
    F = field(page(g)).reshape(n); ins = F < 0; c = np.zeros(n - 1, int)
    for i in range(8): c += ins[(i & 1):n[0] - 1 + (i & 1), (i >> 1 & 1):n[1] - 1 + (i >> 1 & 1), (i >> 2):n[2] - 1 + (i >> 2)]
    cells = np.argwhere((c > 0) & (c < 8)); idx = -np.ones(n - 1, int); idx[tuple(cells.T)] = np.arange(len(cells)); v = page(lo + cell * (cells + 0.5)); G = lambda q: np.stack([field(q + e) - field(q - e) for e in np.eye(3) * 2e-5], 1) / 4e-5
    def onto(v, times):
        for _ in range(times): N__ = G(v); N__ /= np.maximum(np.linalg.norm(N__, axis=1), 1e-6)[:, None]; v = v - N__ * np.clip(field(v), -cell, cell)[:, None]
        return v
    v = onto(v, 3); faces = []
    for ax in range(3):
        b_, c_ = (ax + 1) % 3, (ax + 2) % 3; s0 = [slice(None)] * 3; s1 = [slice(None)] * 3; s0[ax] = slice(0, -1); s1[ax] = slice(1, None); e = np.argwhere(ins[tuple(s0)] != ins[tuple(s1)])
        for q in e:
            if min(q[b_], q[c_]) < 1 or q[b_] >= n[b_] - 1 or q[c_] >= n[c_] - 1: continue
            o = np.zeros(3, int); B, C = o.copy(), o.copy(); B[b_] = 1; C[c_] = 1; f = [idx[tuple(q - B - C)], idx[tuple(q - C)], idx[tuple(q)], idx[tuple(q - B)]]
            if min(f) < 0: continue
            faces.append(f if ins[tuple(q)] else f[::-1])
    f_ = np.array(faces); hits = np.bincount(f_.ravel(), minlength=len(v))[:, None]
    for _ in range(3): mid = v[f_].mean(1); s_ = np.zeros_like(v); np.add.at(s_, f_.ravel(), np.repeat(mid, 4, 0)); v = onto(0.4 * v + 0.6 * s_ / np.maximum(hits, 1), 3)  # evens out the net
    out_ = wall(v) > 0.000002; faces = [f for f in faces if all(out_[i] for i in f)]; g_ = G(v); faces = [f if np.cross(v[f[2]] - v[f[0]], v[f[3]] - v[f[1]]) @ g_[f].sum(0) > 0 else f[::-1] for f in faces]; used = sorted({i for f in faces for i in f}); re = {i: j for j, i in enumerate(used)}; v = v[used]; o = obj(name, [tuple(q) for q in v], [[re[i] for i in f] for f in faces]); N__ = G(v); N__ /= np.linalg.norm(N__, axis=1)[:, None]; near = np.stack([wall(v + e) - wall(v - e) for e in np.eye(3) * 2e-5], 1); near /= np.linalg.norm(near, axis=1)[:, None]; t = np.clip(wall(v) / 0.00025, 0, 1)[:, None]; t = t * t * (3 - 2 * t); N__ = near * (1 - t) + N__ * t; N__ /= np.linalg.norm(N__, axis=1)[:, None]  # at its edge the patch shades exactly like the wall it lies on
    SOFT[name] = {tuple(round(x, 6) for x in o.data.vertices[i].co): (N__[i], 1.0) for i in range(len(v))}; print('handle: %d corners, %d faces' % (len(v), len(faces))); return o
def blend(o, soft):
    """Turns the handle's normals towards the wall's near the joint."""
    me = o.data; me.update(); out = [None] * len(me.vertices); acc = np.zeros((len(me.vertices), 3))
    for l, c in zip(me.loops, me.corner_normals): acc[l.vertex_index] += c.vector
    for v in me.vertices:
        n = acc[v.index] / max(1e-9, np.linalg.norm(acc[v.index])); s_ = soft.get(tuple(round(c, 6) for c in v.co))
        if s_: m = n * (1 - s_[1]) + np.array([s_[0][0], -s_[0][2], s_[0][1]]) * s_[1]; n = m / max(1e-9, np.linalg.norm(m))
        out[v.index] = tuple(n)
    me.normals_split_custom_set_from_vertices(out); return o
SOFT = {}
ceramic = blend(join('cup', [cup('cup', 0.0036, 0.0052), grown_handle('h', 0.0052, 0.0033, 0.0036, 0.0052)]), SOFT['h'])
glass = blend(join('glasscup', [cup('glasscup', 0.0024, 0.0040), handle('h2', 0.0038, 0.0032, 0.0021, 0.0024, 0.0040)]), SOFT['h2'])
sp = smooth_path([(0, 0.0072), (0.022, 0.0072), (0.0275, 0.0071), (0.0318, 0.0076), (0.0345, 0.0092), (0.040, 0.0094), (0.055, 0.0112), (0.070, 0.0150), (0.0795, 0.0182)], 6)
sb = smooth_path([(0.0795, 0.0145), (0.068, 0.0108), (0.054, 0.0068), (0.0452, 0.0044), (0.0436, 0.0012), (0.0425, 0.0002), (0.0405, 0.0002), (0.0392, 0.0014), (0.0385, 0.0034), (0.030, 0.0036), (0, 0.0036)], 4)
edge = arc(0.0795, 0.01635, 0.00185, 85, -85, 7)
saucer = lathe('saucer', [tuple(q) for q in sp[:-1]] + edge + [tuple(q) for q in sb[1:]], 128)
for q in saucer.data.vertices:
    if q.co.xy.length < 1e-6: q.co.xy = (0, 0)

# ---------------------------------------------------------------- brass rod (points up along +y from its tip)
rod = lathe('rod', [(0, 0)] + arc(0, 0.0036, 0.0036, -80, 50, 10) + [(0.0021, 0.0072), (0.0019, 0.010), (0.0018, 0.05), (0.0018, 0.118), (0.0024, 0.1195), (0.0024, 0.121), (0.0017, 0.1225)] + arc(0, 0.1272, 0.0040, -60, 80, 10) + [(0, 0.1312)], 32)

# ---------------------------------------------------------------- cream jug: lip on +x, base at the origin
JH = 0.082
jp = [(0.0255, 0.0), (0.0290, 0.0012), (0.0312, 0.006), (0.0322, 0.018), (0.0312, 0.032), (0.0272, 0.047), (0.0232, 0.058), (0.0222, 0.066), (0.0240, 0.075), (0.0262, JH)]
def jug(name, off, y0, top, close_top):
    prof = [tuple(q) for q in smooth_path(jp, 5)]; o_ = []
    for i, (r, y) in enumerate(prof):
        a, b = prof[max(0, i - 1)], prof[min(len(prof) - 1, i + 1)]; tx, ty = b[0] - a[0], b[1] - a[1]; L = math.hypot(tx, ty); o_.append((r - ty / L * off, y + tx / L * off))
    return [(max(0.001, r), max(y, y0)) for r, y in o_ if y <= top]
outer = jug('o', 0, 0, JH, False); inn = jug('i', 0.0022, 0.0045, JH, False)
prof = [(0, 0.0014), (0.018, 0.0012), (0.0235, 0.0)] + outer + arc(outer[-1][0] - 0.0011, JH, 0.0011, 0, 180, 6)[1:-1] + inn[::-1] + [(0.012, 0.0045), (0, 0.0045)]
def lip(o):
    for v in o.data.vertices:
        x, z, y = v.co.x, -v.co.y, v.co.z
        k = max(0, (y - 0.052) / (JH - 0.052)) ** 2; r = math.hypot(x, z)
        if r < 1e-6 or k == 0: continue
        th = math.atan2(z, x); b = math.exp(-(th / 0.42) ** 2); r2 = r * (1 - 0.05 * k * (1 - math.cos(2 * th)) / 2) + 0.0105 * k * b
        v.co.x, v.co.y, v.co.z = r2 * math.cos(th), -r2 * math.sin(th), y + 0.0026 * k * b
jugo = lathe('jug', prof, 96); lip(jugo)
hp = [np.array([-q[0], q[1], 0.0]) for q in smooth_path([(0.0225, 0.0715), (0.0360, 0.0730), (0.0475, 0.0630), (0.0480, 0.0470), (0.0400, 0.0330), (0.0305, 0.0290)], 9)]
def jug_handle():
    """The handle, pressed on while the glass was soft: it spreads where it meets the wall, ends on it, and its shading runs into the wall's."""
    out = lambda t: 1 + 0.55 * math.exp(-(t / 0.06) ** 2) + 0.55 * math.exp(-((1 - t) / 0.06) ** 2); o = sweep('jh', hp, lambda t: (0.0036 * out(t), 0.0028 * out(t)), 20, up=(0, 0, 1), caps=False)
    P_ = np.array(smooth_path([tuple(q) for q in outer], 4)); T_ = np.gradient(P_, axis=0); N_ = np.stack([T_[:, 1], -T_[:, 0]], 1); N_ /= np.linalg.norm(N_, axis=1)[:, None]; soft = {}
    for v in o.data.vertices:
        q = np.array([v.co.x, v.co.z, -v.co.y]); r = math.hypot(q[0], q[2]); dd = np.array([r, q[1]]) - P_; k = int((dd ** 2).sum(1).argmin()); D = float(dd[k] @ N_[k]); n = np.array([q[0] / r * N_[k][0], N_[k][1], q[2] / r * N_[k][0]])
        if D < 0.0002 or v.index // 20 in (0, len(hp) - 1): q = q - n * (D + 0.0002)  # never into the glass: a stub inside the wall would glitter
        v.co.x, v.co.z, v.co.y = q[0], q[1], -q[2]; soft[tuple(round(c, 6) for c in v.co)] = (n, min(1.0, 1.15 * math.exp(-max(0.0, D) / 0.0016)))
    o.data.update(); SOFT['jh'] = soft; return o
jugo = blend(join('jug', [jugo, jug_handle()]), SOFT['jh'])
JUG_LEVEL = 0.0239  # how high the 54 ml in it stand (src/physics/jug.js)
cr = [(r - 0.0002, y) for r, y in jug('c', 0.0022, 0.0045, JUG_LEVEL, False)]; cr.append((cr[-1][0], JUG_LEVEL))
cream = lathe('cream', [(0, 0.0047)] + [(0.012, 0.0047)] + cr + [(0, cr[-1][1])], 64); lip(cream)
cf = [(r - 0.0002, y) for r, y in jug('cf', 0.0022, 0.0045, JH - 0.0002, False)]; creamfull = lathe('creamfull', [(0, 0.0047)] + [(0.012, 0.0047)] + cf + [(0, cf[-1][1])], 64); lip(creamfull); creamfull.hide_render = True

# ---------------------------------------------------------------- bean (flat side down, long axis x)
def bean():
    vs, fs, uv = [], [], []; nu, nv = 40, 22
    for j in range(nv + 1):
        for i in range(nu):
            a, b = 2 * math.pi * i / nu, math.pi * j / nv; x, y, z = math.sin(b) * math.cos(a), math.cos(b), math.sin(b) * math.sin(a)
            X, Z = x * 0.0056 * (1 + 0.05 * x), z * 0.0041; Y = y * (0.0030 if y > 0 else 0.0016)
            if y < 0:
                s = z - 0.16 * math.sin(x * 3.1); g = math.exp(-(s / 0.13) ** 2) * (1 - abs(x) ** 6); Y += 0.0019 * g; Y += -0.0004 * math.exp(-(s / 0.35) ** 2) * (1 - g)
            n = noise.fractal(Vector((X, Y, Z)) * 700, 0.6, 2.0, 3) * 0.00012; vs.append((X, Y + n, Z)); uv.append((0.5 + 0.48 * x, 0.25 + 0.24 * z + (0.5 if y < 0 else 0)))
    for j in range(nv):
        for i in range(nu): i2 = (i + 1) % nu; fs.append([j * nu + i, j * nu + i2, (j + 1) * nu + i2, (j + 1) * nu + i])
    o = obj('bean', vs, fs, uv); fix(o, 2e-6); return o
beanm = bean(); beans = []
def free(x, z, r, layer=None):
    if math.hypot(x, z) < 0.088: return False
    if math.hypot(x + 0.150, z + 0.092) < 0.050: return False
    qx, qz = x + 0.158, z - 0.128; a = math.radians(24)          # keep off the napkin
    if abs(qx * math.cos(a) - qz * math.sin(a)) < 0.088 and abs(qx * math.sin(a) + qz * math.cos(a)) < 0.103: return False
    return all(math.hypot(x - b[0], z - b[2]) > (0.0135 if layer is not None and i % 4 == layer else r) for i, b in enumerate(beans))  # a bean is 12.5 mm long: two that start inside each other would be thrown apart
BEANS = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'beans.json')
def strew():
    """Where the beans start to fall. It always draws the same random numbers, so what is made after it (the leaves) stays the same too."""
    tries = 0
    while len(beans) < 51 and tries < 20000:
        tries += 1; near = len(beans) < 38; c = (0.137, 0.062) if near else (-0.03, 0.137); s = 0.027 if near else 0.045; x, z = rng.normal(c[0], s), rng.normal(c[1], s * 0.62)
        if free(x, z, 0.0066, len(beans) % 4): beans.append((x, 0.009 + 0.0135 * (len(beans) % 4), z, *rng.uniform(-3.14, 3.14, 3), rng.uniform(0.9, 1.12), rng.random()))
def spill():
    """Drops the beans on the table and lets them come to rest against each other (Bullet, at twenty times the size, which suits it better)."""
    from mathutils.bvhtree import BVHTree
    big = 20.0; objs = [inst(beanm, *b[:7]) for b in beans]; size = Matrix.Scale(big, 4)
    for o in objs: o.matrix_world = size @ o.matrix_world
    ground = obj('ground', [(x, y, z) for y in (0.5, -0.5) for x, z in ((-12, -12), (12, -12), (12, 12), (-12, 12))], [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]], smooth=False); ground.location = (0, 0, -0.5)  # Bullet centres a box on the object's origin
    dish = bpy.data.objects.new('dish', saucer.data); col.objects.link(dish); dish.matrix_world = size @ saucer.matrix_world; still = (ground, dish)
    bpy.context.view_layer.update(); bpy.ops.rigidbody.world_add(); w = sc.rigidbody_world; w.substeps_per_frame = 20; w.solver_iterations = 40; w.point_cache.frame_end = 260; sc.frame_end = 260
    for o in [*still] + objs:
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.rigidbody.object_add(type='PASSIVE' if o in still else 'ACTIVE'); q = o.rigid_body; q.collision_shape = 'BOX' if o is ground else 'CONVEX_HULL'; q.friction = 0.62; q.restitution = 0.12; q.use_margin = True; q.collision_margin = 0.0
        if o not in still: q.mass = 0.15; q.linear_damping = 0.10; q.angular_damping = 0.25
    for f in range(1, 261): sc.frame_set(f)
    dg = bpy.context.evaluated_depsgraph_get(); C = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1))); out, trees, worst = [], [], 0.0
    for o, b in zip(objs, beans):
        M = size.inverted() @ o.evaluated_get(dg).matrix_world; pts = [M @ v.co for v in beanm.data.vertices]; low = min(p.z for p in pts); drop = low if low < 0.0004 else 0.0; pts = [p - Vector((0, 0, drop)) for p in pts]  # those that lie on the table touch it exactly
        page = C.inverted() @ M @ C; R3 = page.to_3x3().normalized(); t = page.translation; out.append([t.x, t.y - drop, t.z, math.atan2(R3[0][2], R3[2][2]), math.asin(max(-1, min(1, -R3[1][2]))), math.atan2(R3[1][0], R3[1][1]), b[6], b[7]]); trees.append((min(p.z for p in pts), pts, BVHTree.FromPolygons(pts, [tuple(q.vertices) for q in beanm.data.polygons])))
    # whatever rolled off, slid under the saucer or hangs in the air is taken out, and then whatever it carried
    gap = lambda i, keep: 0.0 if trees[i][0] <= 0.0004 else min((trees[j][2].find_nearest(p)[3] for j in keep if j != i for p in trees[i][1][::3]), default=9.0)
    keep = [i for i, b in enumerate(out) if b[1] < 0.014 and math.hypot(b[0], b[2]) > 0.087 and math.hypot(b[0] - beans[i][0], b[2] - beans[i][2]) < 0.04]
    while True:
        rest = [i for i in keep if gap(i, keep) < 0.0008]
        if len(rest) == len(keep): break
        keep = rest
    print('beans: %d taken out' % (len(out) - len(keep))); worst = max(gap(i, keep) for i in keep); out, trees = [out[i] for i in keep], [trees[i] for i in keep]
    print('beans: highest point underneath one %.2f mm' % (max(l for l, _, _ in trees) * 1000)); print('beans: %d at rest, %d of them on others, widest gap there %.2f mm, out of place %d' % (len(out), sum(l > 0.0004 for l, _, _ in trees), worst * 1000, sum(math.hypot(b[0], b[2]) < 0.086 for b in out)))
    bpy.ops.rigidbody.world_remove(); sc.frame_set(1)
    for o in [*still] + objs: bpy.data.objects.remove(o)
    json.dump([[round(x, 6) for x in b] for b in out], open(BEANS, 'w', newline='\n'), indent=0); return [tuple(b) for b in out]
def inst(m, x, y, z, yaw, rx, rz, k):
    o = bpy.data.objects.new(m.name + '_i', m.data); col.objects.link(o)
    page = Matrix.Translation((x, y, z)) @ Matrix.Rotation(yaw, 4, 'Y') @ Matrix.Rotation(rx, 4, 'X') @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Scale(k, 4)
    C = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1))); o.matrix_world = C @ page @ C.inverted(); return o
strew(); beans = [tuple(b) for b in json.load(open(BEANS))] if os.path.exists(BEANS) else spill()
bean_objs = [inst(beanm, *b[:7]) for b in beans]; beanm.hide_render = True

# ---------------------------------------------------------------- herb: pot, stems, leaves
PX, PZ = -0.205, -0.235
pot = lathe('pot', [(0, 0.004), (0.030, 0.004), (0.0315, 0.0)] + [tuple(q) for q in smooth_path([(0.0345, 0.0005), (0.0375, 0.010), (0.0435, 0.045), (0.0470, 0.072)], 5)] + [(0.0490, 0.0725), (0.0505, 0.0745), (0.0512, 0.086), (0.0505, 0.0885), (0.0485, 0.0890), (0.0465, 0.0880), (0.0455, 0.078), (0.0440, 0.074)], 72)
soil = obj('soil', *(lambda n: ([(0, 0.0765, 0)] + [(r * 0.045 * math.cos(a), 0.0755 + 0.0025 * noise.noise(Vector((r * 9 * math.cos(a), r * 9 * math.sin(a), 0))), r * 0.045 * math.sin(a)) for r in (0.33, 0.66, 1) for a in [2 * math.pi * k / n for k in range(n)]],
    [[0, 1 + (k + 1) % n, 1 + k] for k in range(n)] + [[1 + q * n + k, 1 + q * n + (k + 1) % n, 1 + (q + 1) * n + (k + 1) % n, 1 + (q + 1) * n + k] for q in range(2) for k in range(n)]))(40)); fix(soil)
def leaf():
    vs, fs, uv = [], [], []; nx, nz = 18, 9; L = 0.040
    for i in range(nx + 1):
        t = i / nx; w = 0.0115 * (math.sin(math.pi * t ** 0.72) ** 0.80) * (1 - 0.25 * t) + 0.0004
        for j in range(nz + 1):
            s = 2 * j / nz - 1; e = 1 + 0.045 * math.sin(t * 58) * abs(s) ** 6; v_ = -0.0016 * (1 - abs(s) ** 0.7) + 0.0009 * math.sin(t * 34 - abs(s) * 5) * (1 - abs(s)) * abs(s) ** 0.5
            vs.append((L * t, v_ + 0.0050 * abs(s) ** 1.6 - 0.013 * t * t + 0.004 * t, s * w * e)); uv.append((t, j / nz))
    for i in range(nx):
        for j in range(nz): a = i * (nz + 1) + j; fs.append([a, a + 1, a + nz + 2, a + nz + 1])
    o = obj('leaf', vs, fs, uv); return o
leafm = leaf(); leaves, stems = [], []
for s in range(11):
    a0 = s * 2.39996; lean = 0.10 + 0.42 * (s / 11); H = 0.125 - 0.040 * (s / 11) + rng.uniform(-0.01, 0.01); br = 0.006 + 0.022 * (s / 11) ** 0.5
    base = np.array([PX + br * math.cos(a0), 0.075, PZ + br * math.sin(a0)]); d = np.array([math.cos(a0) * lean, 1, math.sin(a0) * lean])
    path = [base + d * H * t + np.array([math.cos(a0 + 2), 0, math.sin(a0 + 2)]) * 0.006 * math.sin(t * 3) for t in np.linspace(0, 1, 9)]
    stems.append(sweep('stem', path, lambda t: (0.0016 * (1 - 0.55 * t), 0.0016 * (1 - 0.55 * t)), 7, up=(1, 0, 0.01)))
    for k in range(5):
        t = 0.34 + 0.165 * k; q = path[min(8, round(t * 8))]
        for side in range(2):
            yaw = a0 + k * math.pi / 2 + side * math.pi + rng.normal(0, 0.2); size = (1.0 - 0.13 * abs(k - 1.5)) * rng.uniform(0.82, 1.12); leaves.append((q[0], q[1], q[2], -yaw, rng.normal(0, 0.16), 0.50 - 0.30 * (1 - t) + rng.normal(0, 0.12), size, rng.random(), t))
    for side in range(4): leaves.append((*path[-1], -(a0 + side * math.pi / 2 + 0.4), 0, 0.95 + rng.normal(0, 0.1), 0.42 + 0.1 * (side % 2), rng.random(), 1.0))
stem = join('stems', stems)
leaf_objs = [inst(leafm, *l[:7]) for l in leaves]; leafm.hide_render = True
for o in (pot, soil): o.location = P(PX, 0, PZ)

# ---------------------------------------------------------------- tea light in a small glass, back right
CX, CZ = 0.235, -0.215
tl = lathe('tealight', [(0, 0.0015), (0.024, 0.0015), (0.027, 0), (0.0285, 0.0015)] + [tuple(q) for q in smooth_path([(0.0290, 0.006), (0.0305, 0.03), (0.0325, 0.055)], 5)] + arc(0.0314, 0.055, 0.0011, 0, 180, 6)[1:] + [tuple(q) for q in smooth_path([(0.0290, 0.05), (0.0275, 0.03), (0.0262, 0.010)], 5)] + [(0.024, 0.006), (0, 0.006)], 64)
wax = lathe('wax', [(0, 0.0062), (0.0195, 0.0062), (0.0200, 0.008), (0.0200, 0.0190), (0.0190, 0.0200), (0.014, 0.0186), (0.004, 0.0178), (0.0012, 0.0180), (0.0008, 0.0186), (0.0007, 0.0255), (0, 0.0260)], 40)
for o in (tl, wax): o.location = P(CX, 0, CZ)

# ---------------------------------------------------------------- table
def table():
    X, Z0, Z1, T, b = 0.85, -0.62, 0.55, 0.034, 0.004; bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts: v.co = Vector((v.co.x * 2 * X, -((v.co.y + 0.5) * (Z1 - Z0) + Z0), (v.co.z - 0.5) * T))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)   # the mapping above mirrors the cube; without this the bevel turns outward
    bmesh.ops.bevel(bm, geom=bm.edges[:], offset=b, segments=4, profile=0.5, affect='EDGES'); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('table'); bm.to_mesh(me); bm.free(); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); uv = me.uv_layers.new(name='uv')
    for p in me.polygons:
        big = p.area > 0.5; p.use_smooth = not big
        for l in p.loop_indices: c = me.vertices[me.loops[l].vertex_index].co; uv.data[l].uv = (c.x / 0.75 + 0.31, (c.y + (c.z if abs(p.normal.y) > 0.5 else 0)) / 0.75 + 0.17)
    o = bpy.data.objects.new('table', me); col.objects.link(o); return o
tab = table()

# ---------------------------------------------------------------- napkin: a hemmed linen sheet folded once; napkin.py let it fall on the table and saved how it came to lie
NX, NZ, NYAW = -0.158, 0.128, math.radians(-24)                          # page position and turn
def napkin():
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True; import napkin as linen
    g, u, v = linen.sheet(np.load(os.path.join(sys.path[0], 'napkin.npy')).astype(np.float64)); m, n = g.shape[:2]; c, s = math.cos(-NYAW), math.sin(-NYAW); x, y, z = g[..., 0], g[..., 1], g[..., 2]
    at = np.stack([NX + x * c + z * s, y, NZ - x * s + z * c], -1).reshape(-1, 3)
    return obj('napkin', at.tolist(), [[a, a + n, a + n + 1, a + 1] for j in range(m - 1) for a in range(j * n, j * n + n - 1)], np.stack([u, v], -1).reshape(-1, 2).tolist())  # front face outward on the folded-over layer, which is the one that is seen and baked
nap = napkin()

# ---------------------------------------------------------------- liquid stand-in, for bounce light and references
liq = obj('liquid', [(0, LIQ, 0)] + [(inner(DEPTH) * math.cos(a), LIQ, inner(DEPTH) * math.sin(a)) for a in [2 * math.pi * k / 96 for k in range(96)]], [[0, 1 + (k + 1) % 96, 1 + k] for k in range(96)])

# ================================================================ packing for the page
def pack(objs, path):
    head, blob = [], bytearray()
    for o in objs:
        me = o.data; me.calc_loop_triangles(); nl = len(me.loops); co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
        vi = np.empty(nl, np.int32); me.loops.foreach_get('vertex_index', vi); nr = np.array([c.vector for c in me.corner_normals], np.float32)
        if o.name in WORLD: M3 = np.array(o.matrix_world); co = co @ M3[:3, :3].T + M3[:3, 3]; nr = nr @ M3[:3, :3].T
        pos = co[vi][:, [0, 2, 1]] * [1, 1, -1]; nr = nr[:, [0, 2, 1]] * [1, 1, -1]; cols = [pos, nr]; layers = [l.name for l in me.uv_layers][:2]
        for l in layers: a = np.empty(nl * 2, np.float32); me.uv_layers[l].data.foreach_get('uv', a); cols.append(a.reshape(-1, 2))
        lo, hi = pos.min(0), pos.max(0); span = np.maximum(hi - lo, 1e-9); q = [np.round((pos - lo) / span * 65535).astype(np.uint16), np.round(np.clip(nr, -1, 1) * 32767).astype(np.int16)]; rng_ = []
        for a in cols[2:]: l0, l1 = a.min(0), np.maximum(a.max(0), a.min(0) + 1e-9); rng_.append([l0.tolist(), l1.tolist()]); q.append(np.round((a - l0) / (l1 - l0) * 65535).astype(np.uint16))
        rec = np.concatenate([x.view(np.uint16) for x in q], 1); uniq, inv = np.unique(rec, axis=0, return_inverse=True); inv = inv.reshape(-1); tri = np.empty(len(me.loop_triangles) * 3, np.int32); me.loop_triangles.foreach_get('loops', tri); idx = inv[tri]
        # order vertices by first use: friendlier to the GPU cache
        first = np.full(len(uniq), len(idx)); np.minimum.at(first, idx, np.arange(len(idx))); order = np.argsort(first); rank = np.empty_like(order); rank[order] = np.arange(len(order)); uniq = uniq[order]; idx = rank[idx]
        wide = len(uniq) > 65535; vb = uniq.tobytes(); ib = idx.astype(np.uint32 if wide else np.uint16).tobytes()
        while len(blob) % 4: blob.append(0)
        e = dict(name=o.name, v=len(uniq), i=len(idx), at=len(blob), stride=uniq.shape[1] * 2, lo=lo.tolist(), hi=hi.tolist(), uv=rng_, wide=wide); blob += vb
        while len(blob) % 4: blob.append(0)
        e['iat'] = len(blob); blob += ib; head.append(e); print('%-10s %6d verts %6d tris' % (o.name, len(uniq), len(idx) // 3))
    j = json.dumps(dict(meshes=head, beans=[[round(float(x), 5) for x in b] for b in beans], leaves=[[round(float(x), 5) for x in l] for l in leaves], pot=[PX, PZ], candle=[CX, CZ])).encode(); j += b' ' * (-len(j) % 4)
    open(path, 'wb').write(struct.pack('<4sI', b'CUP1', len(j)) + j + bytes(blob)); print('packed', path, os.path.getsize(path) // 1024, 'KB')
WORLD = {'napkin', 'pot', 'soil', 'stems', 'tealight', 'wax'}

BAKED = [ceramic, saucer, nap, pot, soil, wax]
def atlas_uvs():
    for o in BAKED: o.data.uv_layers.new(name='lm'); o.data.uv_layers.active = o.data.uv_layers['lm']
    def pick(objs):
        bpy.ops.object.select_all(action='DESELECT')
        for o in objs: o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    pick([o for o in BAKED if o is not nap]); bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=0.006, area_weight=0.6, correct_aspect=True, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
    q = np.empty(len(nap.data.loops) * 2, np.float32); nap.data.uv_layers['uv'].data.foreach_get('uv', q); nap.data.uv_layers['lm'].data.foreach_set('uv', q)  # the cloth is already one flat sheet
    pick(BAKED); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin=0.004, rotate=True); bpy.ops.object.mode_set(mode='OBJECT')
atlas_uvs()
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'light.py')).read())
if mode == 'model':
    pack([tab, saucer, ceramic, glass, rod, jugo, cream, creamfull, beanm, pot, soil, stem, leafm, tl, wax, nap], os.path.join(OUT, 'scene.bin')); bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'scene.blend'))
elif mode.startswith('bake'): bake(mode[4:])
elif mode.startswith('ref'): refs(mode[3:])
elif mode.startswith('drink'): exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'drinks.py')).read()); drinks(mode[5:])
elif mode.startswith('meter'): exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'drinks.py')).read()); meter(mode)
