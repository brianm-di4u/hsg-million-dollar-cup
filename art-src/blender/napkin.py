"""The linen napkin: a hemmed sheet, folded once, let fall on the table with Blender's cloth solver.

  blender -b --factory-startup --python art-src/blender/napkin.py -- <output .npy> [key=value ...]

The sheet is simulated at ten times its size, which suits the solver's collision distances. Its stiffness is set by a strip test first
(how far a strip bends over an edge), not by eye. The result is saved as points on an even grid; build_scene.py calls sheet() to get the mesh.
"""
import math, os, sys
import numpy as np

W, FOLDED, RF = 0.150, 0.180, 0.0021                        # width, folded length, radius of the pressed fold (m)
LONG = 2 * FOLDED - 0.012 + math.pi * RF                    # length of the open sheet
HEM = 0.0106                                                # where the stitches run (materials.js draws the thread there)

def cubic(a, t, axis):
    """Catmull-Rom along one axis of a grid of points, at positions t in cells."""
    a = np.moveaxis(a, axis, 0); n = len(a); i = np.clip(np.floor(t).astype(int), 0, n - 2); f = (t - i).reshape(-1, *[1] * (a.ndim - 1))
    p = np.concatenate([2 * a[:1] - a[1:2], a, 2 * a[-1:] - a[-2:-1]]); p0, p1, p2, p3 = p[i], p[i + 1], p[i + 2], p[i + 3]
    return np.moveaxis(p1 + 0.5 * f * (p2 - p0 + f * (2 * p0 - 5 * p1 + 4 * p2 - p3 + f * (3 * (p1 - p2) + p3 - p0))), 0, axis)

def marks(length, step):
    """Places across the sheet: close together at the hem, even in between."""
    e = np.array([0, 0.25, 0.7, 1.5, 3.2, 5.6, 7.8, 9.4, 10.1, 10.6, 11.1, 11.9, 13.2]) / 1000; k = max(2, round((length - 2 * e[-1]) / step))
    return np.concatenate([e, np.linspace(e[-1], length - e[-1], k + 1)[1:-1], length - e[::-1]])

def sheet(points, step=0.0019):
    """Points (x across, y up, z towards the viewer) and uv of the finished napkin, with a turned and stitched hem."""
    u, v = marks(W, step), marks(LONG, step); g = cubic(cubic(points, u / W * (points.shape[1] - 1), 1), v / LONG * (points.shape[0] - 1), 0)
    nr = np.cross(np.gradient(g, axis=0), np.gradient(g, axis=1)); nr /= np.linalg.norm(nr, axis=2, keepdims=True) + 1e-12  # out of the folded-over layer: up
    side = np.tanh((v - LONG / 2) / 0.004)[:, None]; U, V = np.meshgrid(u, v)
    ex, ez = np.minimum(U, W - U), np.minimum(V, LONG - V); e = np.minimum(ex, ez); along = np.where(ex < ez, V, U) + np.where(ex < ez, np.sign(U - W / 2) * 0.31, np.sign(V - LONG / 2) * 0.57)
    thick = np.interp(e * 1000, [0, 0.25, 0.7, 1.5, 7.8, 9.4, 10.1, 10.6, 11.1, 11.9, 13.2], [-0.10, 0.30, 0.56, 0.66, 0.70, 0.62, 0.34, 0.12, 0.10, 0.06, 0.0])
    w = lambda l, p: np.sin(along * 1000 / l * 2 * math.pi + p + 1.7 * np.sin(along * 1000 / 31 + p * 2)); pucker = (0.16 * w(7.3, 0.4) + 0.11 * w(4.6, 2.1)) * np.exp(-((e * 1000 - 9.0) / 4.5) ** 2)  # the thread draws the cloth in
    g = g + nr * (side * (thick + pucker) / 1000)[..., None]; g[..., 1] = np.maximum(g[..., 1], 0.00012)
    return g, U / 0.235, V / 0.235

def simulate(path, **o):
    import bpy, time
    from mathutils import noise, Vector
    from mathutils.bvhtree import BVHTree
    o = {**dict(bend=20.0, loose=0.045, wave=0.004, turn=0.5, seed=8, frames=130, quality=40, cell=4.0), **o}; S = 10.0; N, M = round(W / o['cell'] * 1000), round(LONG / o['cell'] * 1000); big = (o['cell'] / 2) ** 2; t0 = time.time()
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.frame_end = int(o['frames']); col = sc.collection
    def mesh(name, pts, n, m):
        me = bpy.data.meshes.new(name); me.from_pydata([tuple(p) for p in pts.reshape(-1, 3)], [], [[j * (n + 1) + i, (j + 1) * (n + 1) + i, (j + 1) * (n + 1) + i + 1, j * (n + 1) + i + 1] for j in range(m) for i in range(n)]); ob = bpy.data.objects.new(name, me); col.objects.link(ob); return ob
    def cloth(ob, stiff, frames):
        c = ob.modifiers.new('cloth', 'CLOTH'); s, k = c.settings, c.collision_settings; s.quality = int(o['quality']); s.mass = 0.15 * big; s.tension_stiffness = s.compression_stiffness = 40; s.shear_stiffness = 12; s.bending_model = 'ANGULAR'; s.bending_stiffness = s.bending_stiffness_max = stiff
        s.tension_damping = s.compression_damping = 5; s.shear_damping = 5; s.bending_damping = 5; s.air_damping = 1.0; k.use_collision = True; k.collision_quality = 5; k.distance_min = 0.004; k.friction = 22; c.point_cache.frame_start = 1; c.point_cache.frame_end = frames; return c
    spot = lambda ob: np.array([v.co for v in ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).data.vertices])
    # ---- strip test (Peirce): a strip of twice the bending length, held at one end, sags until its tip lies 41.5 degrees below the edge
    span = 2 * o['bend'] / 1000 * S; trial = [80, 320, 900, 1800, 3600, 7200]; strips = []; n = round(span / (o['cell'] * S / 1000)); cell = span / n
    for q, stiff in enumerate(trial):
        ob = mesh(f's{q}', np.array([[(q * 0.5 + i * cell, j * cell, 0) for i in range(5)] for j in range(n + 2)]), 4, n + 1); g = ob.vertex_groups.new(name='pin'); g.add(list(range(10)), 1.0, 'REPLACE'); c = cloth(ob, stiff, 120); c.settings.vertex_group_mass = 'pin'; c.settings.mass = 0.15 * (cell / 0.02) ** 2; c.collision_settings.use_collision = False; c.settings.air_damping = 4; strips.append(ob)
    for f in range(1, 121): sc.frame_set(f)
    sag = []
    for ob in strips: p = spot(ob); a, b = p[5:10].mean(0), p[-5:].mean(0); sag.append(math.degrees(math.atan2(a[2] - b[2], b[1] - a[1])))
    over = next(i for i in range(1, len(sag)) if 0 < sag[i] < 41.5 or i == len(sag) - 1); stiff = float(np.exp(np.interp(-41.5, [-sag[over - 1], -sag[over]], np.log(trial[over - 1:over + 1])))); print('strip test: sag', [round(x, 1) for x in sag], 'for stiffness', trial, '-> %.3f for a bending length of %g mm' % (stiff, o['bend']), flush=True)
    for ob in strips: bpy.data.objects.remove(ob)
    sc.frame_set(1)
    # ---- the sheet as pressed: lower layer, fold, upper layer
    rest = np.zeros((M + 1, N + 1, 3)); s = np.linspace(0, LONG, M + 1); b0 = FOLDED; x = (np.arange(N + 1) / N - 0.5) * W; rest[..., 0] = x
    a = np.clip((s - b0) / RF, 0, math.pi); up = s > b0 + math.pi * RF; z = np.where(s < b0, FOLDED / 2 - s, np.where(up, -FOLDED / 2 + (s - b0 - math.pi * RF), -FOLDED / 2 - RF * np.sin(a))); y = RF * (1 - np.cos(a)); rest[..., 2] = z[:, None]; rest[..., 1] = y[:, None]
    # ---- as it leaves the hand: bent into soft waves without stretching, a little askew, one corner low.
    start = rest.copy(); d = np.array([math.cos(o['turn']), math.sin(o['turn'])]); q = rest[..., 0] * d[0] + rest[..., 2] * d[1]; qq = np.linspace(-0.16, 0.16, 4001); A = o['wave']; ph = o['seed'] * 1.37
    h = A * np.sin(qq / 0.071 * 2 * math.pi + ph) + 0.55 * A * np.sin(qq / 0.043 * 2 * math.pi + 2.1 * ph) + 0.5 * A * np.sin(qq / 0.12 * 2 * math.pi + 0.7 * ph); dh = np.gradient(h, qq); go = np.cumsum(np.sqrt(np.maximum(0.1, 1 - dh ** 2))) * (qq[1] - qq[0]); go -= go[2000]
    move = np.interp(q, qq, go) - q; start[..., 0] += move * d[0]; start[..., 2] += move * d[1]; start[..., 1] += np.interp(q, qq, h)
    skew = 0.012 * y / (2 * RF); cx, cz = start[..., 0].copy(), start[..., 2] + FOLDED / 2; start[..., 0] = cx * np.cos(skew)[:, None] + cz * np.sin(skew)[:, None]; start[..., 2] = cz * np.cos(skew)[:, None] - cx * np.sin(skew)[:, None] - FOLDED / 2
    start[..., 1] += (rest[..., 0] / W + 0.5) * 0.006 + (0.5 - rest[..., 2] / FOLDED) * 0.004; start[..., 1] -= start[..., 1].min() - 0.002
    to = lambda p: np.stack([p[..., 0], -p[..., 2], p[..., 1]], -1) * S
    ob = mesh('cloth', to(start), N, M); ob.shape_key_add(name='Basis'); key = ob.shape_key_add(name='rest'); key.data.foreach_set('co', to(rest).astype(np.float32).ravel()); key.value = 0
    c = cloth(ob, stiff, sc.frame_end); st, k = c.settings, c.collision_settings; st.rest_shape_key = key; k.use_self_collision = True; k.self_distance_min = 0.006; k.self_friction = 18
    # washed linen is never quite flat: some patches are a little longer than others, and the hem is stiffer
    U, V = np.meshgrid(x, s); nz = np.array([noise.noise(Vector((p * 44, r * 44, o['seed'] * 3.1))) + 0.6 * noise.noise(Vector((p * 95, r * 95, 9 + o['seed']))) for p, r in zip(U.ravel(), V.ravel())]); g = ob.vertex_groups.new(name='loose'); w = np.clip(0.5 + 0.75 * nz, 0, 1)
    edge = np.minimum(np.minimum(U + W / 2, W / 2 - U), np.minimum(V, LONG - V)).ravel(); hem = np.clip((HEM + 0.001 - edge) / 0.002, 0, 1); w = w * (1 - 0.6 * hem) + 0.3 * hem; b = ob.vertex_groups.new(name='bend'); crease = np.exp(-((V.ravel() - LONG / 2) / 0.004) ** 2); stf = np.clip(0.22 * (1 - crease) + 0.30 * hem, 0, 1)
    for i in range(len(w)): g.add([i], float(w[i]), 'REPLACE'); b.add([i], float(stf[i]), 'REPLACE')
    st.vertex_group_shrink = 'loose'; st.shrink_min = 0.0; st.shrink_max = -o['loose']; st.vertex_group_bending = 'bend'; st.bending_stiffness = stiff * 0.15; st.bending_stiffness_max = stiff * 4.0  # at 0.22 about the strip's own stiffness
    table = mesh('table', np.array([[(-4, -4, 0), (4, -4, 0)], [(-4, 4, 0), (4, 4, 0)]], float), 1, 1); table.modifiers.new('hit', 'COLLISION'); t = table.collision; t.thickness_outer = 0.004; t.cloth_friction = 22; t.damping = 0.6; t.use_culling = False
    for f, a in ((1, 1.0), (45, 1.0), (80, 9.0)): st.air_damping = a; st.keyframe_insert('air_damping', frame=f)   # once it has landed the air is thick, so that it comes to rest
    last = None
    for f in range(1, sc.frame_end + 1):
        sc.frame_set(f)
        if f % 10 == 0 or f >= sc.frame_end - 1: p = spot(ob); print('frame', f, 'height %.1f mm' % (p[:, 2].max() / S * 1000), 'moved %.3f mm' % (0 if last is None else np.abs(p - last).max() / S * 1000), '%.0f s' % (time.time() - t0), flush=True); last = p
    p = last.reshape(M + 1, N + 1, 3) / S; out = np.stack([p[..., 0], p[..., 2], -p[..., 1]], -1); np.save(path, out.astype(np.float32))
    tris = [q for j in range(M) for i in range(N) for a in [j * (N + 1) + i] for q in ((a, a + N + 1, a + N + 2), (a, a + N + 2, a + 1))]; tree = BVHTree.FromPolygons([tuple(v) for v in last], tris); far = [(i, j) for i, j in tree.overlap(tree) if i < j and not set(tris[i]) & set(tris[j])]
    print('crossings', len(far), 'x %.1f..%.1f z %.1f..%.1f y %.2f..%.2f mm' % tuple(v * 1000 for v in (out[..., 0].min(), out[..., 0].max(), out[..., 2].min(), out[..., 2].max(), out[..., 1].min(), out[..., 1].max())), flush=True)
    return out

if __name__ == '__main__' and '--' in sys.argv:
    a = sys.argv[sys.argv.index('--') + 1:]; simulate(a[0], **{k: float(v) for k, v in (q.split('=') for q in a[1:])})
