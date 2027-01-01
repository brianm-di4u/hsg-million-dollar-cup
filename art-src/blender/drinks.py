"""Exact pictures of a drink in its cup, to hold the page's own light against. Runs inside build_scene.py.

The liquid is a real volume: every ray is followed through the glass, into the drink, from one scattering to the next and out again.
Each picture is rendered once per band of light (450, 530, 580, 640 nm) and put together as the page does it. The sun is a wide disc
in the sky, because light that is bent by glass can only be found by chance. Writes <name>.npy: linear light, rows from the top.
"""
BANDS = 4
B2R = np.array([[0.0372, -0.6312, 1.0243, 0.5697], [-0.0488, 0.8098, 0.2734, -0.0344], [1.0570, 0.0166, -0.0668, -0.0068]])
HALF_AND_HALF = ([0.0180, 0.0030, 0.0016, 0.0010], [6.874, 5.859, 5.436, 5.067]); ESPRESSO = ([5.77, 1.94, 0.98, 0.51], [0.9, 0.8, 0.75, 0.7])
LIQUIDS = dict(coffee=([0.866, 0.290, 0.147, 0.0763], [0.0038, 0.0035, 0.0034, 0.0031], 1.335), water=([0, 0, 0.0001, 0.0003], [0, 0, 0, 0], 1.333), honey=([0.1100, 0.0330, 0.0145, 0.0062], [0.010] * 4, 1.49), milk=([0.0235, 0.0105, 0.0074, 0.0055], [4.103, 3.231, 2.879, 2.576], 1.348))  # must match src/render/optics.js
VIEWS_ = dict(side=((0.024, 0.074, 0.222), (0, 0.047, 0)), close=((-0.055, 0.175, 0.205), (0.004, 0.064, -0.004)), above=((0.05, 0.27, 0.19), (0, 0.066, 0.002)), rod=((0.045, 0.185, 0.150), (0.012, 0.070, 0.006)), jug=((-0.105, 0.105, 0.085), (-0.148, 0.034, -0.092)), rodup=((0.055, 0.143, 0.111), (0.014, 0.110, 0.006)), juglift=((0.065, 0.227, 0.210), (-0.105, 0.100, -0.055)))
CASES = dict(glass10=('glass', 'coffee', 0.10, 'side'), glass3=('glass', 'coffee', 0.03, 'side'), glasshoney=('glass', 'honey', 0, 'side'), glasswater=('glass', 'water', 0, 'side'), glassblack=('glass', 'coffee', 0, 'side'), glassmilk=('glass', 'milk', 0, 'side'), glassswirl=('glass', 'coffee', 0, 'side'),
             black=('ceramic', 'coffee', 0, 'close'), milky3=('ceramic', 'coffee', 0.03, 'close'), milky10=('ceramic', 'coffee', 0.10, 'close'), rodblack=('ceramic', 'coffee', 0, 'rod'), rodmilky=('ceramic', 'coffee', 0.03, 'rod'), rodhoney=('ceramic', 'honey', 0, 'rod'), jug=('ceramic', 'jug', 0, 'jug'), rodup=('ceramic', 'coffee', 0, 'rodup'), juglift=('ceramic', 'jugblack', 0, 'juglift'), water=('ceramic', 'water', 0, 'close'), cream=('ceramic', 'cream', 0, 'close'), milkcup=('ceramic', 'milk', 0, 'close'), latte=('ceramic', 'milk', 0.125, 'close'))
RAISED = (0.010, 0.098, 0.006)
ROD_R = 0.0019
DIPPED = ((-0.00348, 0.0255, -0.00978), (0.310853, 0.863482, 0.397202))  # tip and direction of the rod when it stands in the drink: rodPose of x 0.012, z 0.010

def sky(card, only=''):
    """Adds the sun as a disc 6 degrees wide and, for the glass cup, the photographer's white card."""
    nt = sc.world.node_tree; L = nt.links; tc = node(nt, 'ShaderNodeTexCoord'); base = nt.nodes['World Output'].inputs[0].links[0].from_socket if 'World Output' in nt.nodes else [n for n in nt.nodes if n.type == 'OUTPUT_WORLD'][0].inputs[0].links[0].from_socket
    out = [n for n in nt.nodes if n.type == 'OUTPUT_WORLD'][0]
    def dot(v): n = nt.nodes.new('ShaderNodeVectorMath'); n.operation = 'DOT_PRODUCT'; L.new(tc.outputs['Generated'], n.inputs[0]); n.inputs[1].default_value = v; return n.outputs['Value']
    def m(op, a, b):
        n = nt.nodes.new('ShaderNodeMath'); n.operation = op
        for i, x in enumerate((a, b)):
            if hasattr(x, 'links') or isinstance(x, bpy.types.NodeSocket): L.new(x, n.inputs[i])
            else: n.inputs[i].default_value = x
        return n.outputs[0]
    def light(mask, color, strength):
        b = nt.nodes.new('ShaderNodeBackground'); b.inputs[0].default_value = (*color, 1); L.new(m('MULTIPLY', mask, strength), b.inputs[1]); a = nt.nodes.new('ShaderNodeAddShader'); return b, a
    on = lambda k: 1.0 if only in ('', k) else 0.0  # one source at a time: sun, card or room
    if not on('room'): dim = nt.nodes.new('ShaderNodeBackground'); dim.inputs[1].default_value = 0; base = dim.outputs[0]
    r = math.radians(3.0); solid_angle = 2 * math.pi * (1 - math.cos(r)); parts = [light(m('GREATER_THAN', dot(P(*TO_SUN)), math.cos(r)), V['sun']['color'], V['sun']['irradiance'] / solid_angle * on('sun'))]
    if card:
        C = np.array([0.330, 0.270, 0.905]); a = np.array([C[2], 0, -C[0]]); a /= np.linalg.norm(a); b = np.cross(C, a); k = dot(P(*C)); far = m('MAXIMUM', k, 1e-3)
        q = [m('ABSOLUTE', m('DIVIDE', dot(P(*v)), far), 0) for v in (a, b)]; mask = m('MULTIPLY', m('MULTIPLY', m('LESS_THAN', q[0], 0.39), m('LESS_THAN', q[1], 0.29)), m('GREATER_THAN', k, 0.3)); parts.append(light(mask, (1.0, 0.975, 0.93), 3.3 * on('card')))
    for b, a in parts: L.new(base, a.inputs[0]); L.new(b.outputs[0], a.inputs[1]); base = a.outputs[0]
    L.new(base, out.inputs[0]); sc.world.cycles.sampling_method = 'MANUAL'; sc.world.cycles.sample_map_resolution = 4096

def body(kind, ior, pin=None):
    """The liquid as one closed shape. In glass the wetted part of the inner wall is taken out of the cup, so that light crosses from glass to liquid once, as it does."""
    rise = lambda r: 0.0016 * math.exp(-(RIM_R - r) / 0.0019); top = DEPTH + rise(inner(DEPTH)); ys = [top * (1 - math.cos(math.pi / 2 * i / 60)) for i in range(61)]; over = 0.0001 if kind == 'ceramic' else 0.0
    side = [(0, FLOOR_Y - over)] + [(inner(y) + over, FLOOR_Y + y) for y in ys[1:]]; rr = [inner(top) * (1 - i / 40) ** 0.6 if i < 40 else 0 for i in range(1, 41)]
    o = lathe('drinkbody', side + [(r, LIQ + rise(r)) for r in rr], 192)
    if pin:  # the liquid climbs the rod a little: a finer patch of surface there, raised as src/liquid/drink.js raises it
        bm = bmesh.new(); bm.from_mesh(o.data); px, pz = pin; far = lambda c: math.hypot(c.x - px, -c.y - pz)
        for reach, cuts in ((0.013, 3), (0.010, 3), (0.008, 2)):
            bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if all(f.normal.z > 0.5 for f in e.link_faces) and far((e.verts[0].co + e.verts[1].co) / 2) < reach and max(abs(v.co.z - LIQ) for v in e.verts) < 0.0004], cuts=cuts, use_grid_fill=True); bm.normal_update()
        for v in bm.verts:
            if abs(v.co.z - LIQ) < 0.0004: v.co.z += 0.75 * 0.0019 * math.exp(-max(0.0, far(v.co) - ROD_R) / 0.0014)
        print('raised round the rod:', len(bm.verts), 'corners'); bm.to_mesh(o.data); bm.free(); o.data.shade_smooth()
    if kind == 'glass':
        bm = bmesh.new(); bm.from_mesh(glass.data); gone = [f for f in bm.faces if (lambda c: math.hypot(c.x, c.y) < inner(max(0, c.z - FLOOR_Y)) + 0.0006 and FLOOR_Y - 0.0003 < c.z < FLOOR_Y + top)(f.calc_center_median())]; print('wetted faces taken out of the glass', len(gone)); bmesh.ops.delete(bm, geom=gone, context='FACES'); bm.to_mesh(glass.data); bm.free()
    nt_ = {}
    def build(nt):
        g = nt.nodes.new('ShaderNodeBsdfGlass'); g.inputs['Roughness'].default_value = 0; nt_['g'] = g
        if kind == 'glass':  # the side meets glass, the top meets air
            geo = nt.nodes.new('ShaderNodeNewGeometry'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); up = nt.nodes.new('ShaderNodeMath'); up.operation = 'GREATER_THAN'; up.inputs[1].default_value = 0.0; mr = nt.nodes.new('ShaderNodeMapRange'); at = nt.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'open'
            mr.inputs['To Min'].default_value = ior / 1.5; mr.inputs['To Max'].default_value = ior; nt.links.new(at.outputs['Fac'], mr.inputs['Value']); nt.links.new(mr.outputs[0], g.inputs['IOR'])
        else: g.inputs['IOR'].default_value = ior
        v = nt.nodes.new('ShaderNodeVolumeCoefficients'); v.phase = 'HENYEY_GREENSTEIN'; v.inputs['Anisotropy'].default_value = 0; v.inputs['Emission Coefficients'].default_value = (0, 0, 0); nt_['v'] = v
        out = [n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'][0]; nt.links.new(v.outputs[0], out.inputs['Volume']); return g.outputs[0]
    a = o.data.attributes.new('open', 'FLOAT', 'FACE'); a.data.foreach_set('value', [1.0 if (p.normal.z > 0.35 and p.center.z > LIQ - 0.0004) else 0.0 for p in o.data.polygons])
    o.data.materials.append(mat('drink', build)); return o, nt_['v']

def swirls(path, n, layers, spread, per, half):
    """Cream as it lies in the page's own drink at one moment (tests/lab/creamvol.mjs): a volume of voxels inside the liquid's clear body, each with its own share of cream."""
    import openvdb; raw = np.fromfile(path, '<u2').reshape(-1, 8 * n) / 32768.0; v = np.stack([raw[(j // 8) * n:(j // 8 + 1) * n, (j % 8) * n:(j % 8 + 1) * n] for j in range(layers)]); s = 2 * half / 256  # layers from the top down, rows along z, columns along x
    ny = int(math.ceil((DEPTH + 0.002) / s)); k = np.arange(256); pick = np.clip(((k + 0.5) * s / (2 * half) * n).astype(int), 0, n - 1); grid = np.zeros((256, 256, ny), np.float32); inside = np.zeros_like(grid); x = (k + 0.5) * s - half; rr = np.hypot(*np.meshgrid(x, x, indexing='ij'))
    for q in range(ny):
        y = (q + 0.5) * s; d = max(0.0, DEPTH - y); l = min(layers - 1, max(0, int(layers * math.log(1 + d * per) / spread))); m = (rr < inner(min(y, INNER_H)) + 0.5 * s) & (y < DEPTH + 0.0016 * np.exp(-np.maximum(0, RIM_R - rr) / 0.0019)); grid[:, :, q] = np.where(m, v[l][pick][:, pick].T, 0); inside[:, :, q] = m  # x, z, up
    grid, inside = grid[:, ::-1].copy(), inside[:, ::-1].copy(); f = f'{OUT}/_swirl.vdb'; gs = []  # Blender's y is the page's -z
    for name, a in (('cream', grid), ('inside', inside)): g = openvdb.FloatGrid(); g.copyFromArray(a); g.name = name; g.transform = openvdb.createLinearTransform(voxelSize=s); gs.append(g)
    openvdb.write(f, grids=gs); d = bpy.data.volumes.new('swirl'); d.filepath = f; o = bpy.data.objects.new('swirl', d); col.objects.link(o); o.location = (-half + s / 2, -half + s / 2, FLOOR_Y + s / 2); print('swirl', inside.sum() * s ** 3 * 1e6, 'ml of drink,', (grid * inside).sum() * s ** 3 * 1e6, 'ml of cream', flush=True); coefs = {}
    def build(nt):
        v = nt.nodes.new('ShaderNodeVolumeCoefficients'); v.phase = 'HENYEY_GREENSTEIN'; v.inputs['Anisotropy'].default_value = 0; v.inputs['Emission Coefficients'].default_value = (0, 0, 0); at = {}
        for name in ('cream', 'inside'): a = nt.nodes.new('ShaderNodeAttribute'); a.attribute_name = name; at[name] = a
        for sock in ('Absorption Coefficients', 'Scatter Coefficients'):  # base * inside + (cream - base) * share
            p, q, r = (nt.nodes.new('ShaderNodeMath') for _ in range(3)); p.operation = 'MULTIPLY'; q.operation = 'MULTIPLY_ADD'; r.operation = 'MAXIMUM'; r.inputs[1].default_value = 0.0; nt.links.new(at['inside'].outputs['Fac'], p.inputs[0]); nt.links.new(at['cream'].outputs['Fac'], q.inputs[0]); nt.links.new(p.outputs[0], q.inputs[2]); nt.links.new(q.outputs[0], r.inputs[0]); nt.links.new(r.outputs[0], v.inputs[sock]); coefs[sock] = (p.inputs[1], q.inputs[1])
        out = [n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'][0]
        nt.links.new(v.outputs[0], out.inputs['Volume']); return v.outputs[0]
    k = mat('swirl', build); [k.node_tree.links.remove(l) for l in list(k.node_tree.links) if l.to_socket.name == 'Surface']; d.materials.append(k); return coefs

def drinks(which):
    name, *more = which.strip(':').split(':'); kind, liquid, cream_, view = CASES[name]; spp = int(more[0]) if more else 768; only = more[1] if len(more) > 1 else ''
    engine(max(spp, 1)); c = sc.cycles; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.caustics_reflective = c.caustics_refractive = True; c.sample_clamp_indirect = 0; c.max_bounces = 400; c.volume_bounces = 400; c.transmission_bounces = 40; c.glossy_bounces = 12; c.diffuse_bounces = 5; c.transparent_max_bounces = 16
    A, S, ior = LIQUIDS['coffee' if liquid in ('jug', 'jugblack', 'cream') else liquid]; poured = ESPRESSO if liquid == 'milk' else HALF_AND_HALF; A = [a * (1 - cream_) + b * cream_ for a, b in zip(A, poured[0])]; S = [a * (1 - cream_) + b * cream_ for a, b in zip(S, poured[1])]
    sun.hide_render = win.hide_render = True; sky(kind == 'glass', only); glass.hide_render = kind != 'glass'; ceramic.hide_render = kind == 'glass'; _, vol = body(kind, ior, (0.012, 0.010) if view == 'rod' else None)
    for o in bpy.data.objects:
        if o.data and o.data.name.startswith(('liquid', 'coffee')): o.hide_render = True
    if liquid == 'jug':  # cream turns light back within a fraction of a millimetre, so a matt body of its measured colour stands for it
        jugo.hide_render = cream.hide_render = False; cream.data.materials.clear(); cream.data.materials.append(mat('halfandhalf', solid((0.830, 0.818, 0.732), 0.9, Specular_IOR_Level=0.0)))
    if liquid == 'jugblack':  # an espresso in the jug on its way to the cup: what its surface mirrors
        jugo.hide_render = cream.hide_render = False; cream.data.materials.clear(); cream.data.materials.append(mat('espresso', solid((0.012, 0.005, 0.002), 0.0, IOR=1.34)))
        for o in (jugo, cream): o.location = o.location + Vector(P(0.045, 0.075, 0.037))
    if liquid == 'cream': bpy.data.objects['drinkbody'].data.materials.clear(); bpy.data.objects['drinkbody'].data.materials.append(mat('creamdrink', solid((0.830, 0.818, 0.732), 0.0, IOR=1.35)))
    swirl = None
    if name == 'glassswirl':
        p = os.environ['SWIRL'].split('|'); swirl = swirls(p[0], int(p[1]), int(p[2]), float(p[3]), float(p[4]), float(p[5])); m = bpy.data.objects['drinkbody'].data.materials[0].node_tree
        for l in [l for l in m.links if l.to_socket.name == 'Volume']: m.links.remove(l)
    at_, dir_ = (RAISED, DIPPED[1]) if view == 'rodup' else DIPPED if view == 'rod' else ((-0.030, 0.0296, 0.065), (0.9432, -0.2016, 0.2641)); rod.location = P(*at_); d = Vector(P(*dir_)); rod.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
    cd = bpy.data.cameras.new('cam'); cam = bpy.data.objects.new('cam', cd); col.objects.link(cam); sc.camera = cam; cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 24; cd.lens = 12 / math.tan(math.radians(V['fov'] / 2)); cd.clip_start = 0.01
    e, a = Vector(P(*VIEWS_[view][0])), Vector(P(*VIEWS_[view][1])); cam.location = e; cam.rotation_euler = (e - a).to_track_quat('Z', 'Y').to_euler(); W, H = 640, 360; sc.render.resolution_x, sc.render.resolution_y = W, H
    sc.render.image_settings.file_format = 'OPEN_EXR'; sc.render.image_settings.color_depth = '32'; total = np.zeros((H, W, 3)); bands = []; t = time.time()
    if not spp: print('dry run', name, len(bpy.data.objects), 'objects', kind, [round(x, 4) for x in A], [round(x, 4) for x in S]); return
    for b in range(BANDS):
        if swirl:
            for sock, base, milk in (('Absorption Coefficients', A, HALF_AND_HALF[0]), ('Scatter Coefficients', S, HALF_AND_HALF[1])): swirl[sock][0].default_value = base[b] * 1000; swirl[sock][1].default_value = (milk[b] - base[b]) * 1000
        vol.inputs['Absorption Coefficients'].default_value = (A[b] * 1000,) * 3; vol.inputs['Scatter Coefficients'].default_value = (S[b] * 1000,) * 3
        if b and (liquid in ('jug', 'jugblack', 'cream') or A[b] == A[b - 1] and S[b] == S[b - 1]): pass
        else:
            f = f'{OUT}/_band.exr'; sc.render.filepath = f; bpy.ops.render.render(write_still=True); im = bpy.data.images.load(f); im.colorspace_settings.name = 'Non-Color'; px = np.empty(W * H * 4, np.float32); im.pixels.foreach_get(px); bpy.data.images.remove(im); one = px.reshape(H, W, 4)[::-1, :, :3].copy()
        total += one * B2R[:, b]; bands.append(one.astype(np.float16))
    if only: name += '.' + only; np.save(f'{OUT}/{name}.bands.npy', np.stack(bands))
    np.save(f'{OUT}/{name}.npy', total.astype(np.float32)); print('drink', name, '%.0f s, middle' % (time.time() - t), total[H // 2 - 8:H // 2 + 8, W // 2 - 8:W // 2 + 8].mean((0, 1)).round(4), flush=True)

def meter(which):
    """A light meter: how much light falls on the level surface of the drink, seen from above as a square picture. meter:<ceramic|glass>:<room|sun|card>. The page's cupSky() is a fit to these."""
    _, kind, only = which.split(':'); engine(1500); c = sc.cycles; c.caustics_reflective = c.caustics_refractive = True; c.sample_clamp_indirect = 0; c.diffuse_bounces = 12; c.max_bounces = 24
    sun.hide_render = win.hide_render = True; sky(kind == 'glass', only); glass.hide_render = kind != 'glass'; ceramic.hide_render = kind == 'glass'; N, B = 48, 0.0535; vs, fs, uv = [], [], []
    for o in bpy.data.objects:
        if o.data and o.data.name.startswith(('liquid', 'coffee')): o.hide_render = True
    for j in range(N + 1):
        for i in range(N + 1): x, z = (2 * i / N - 1) * B, (2 * j / N - 1) * B; k = min(1.0, (inner(DEPTH) - 0.0002) / max(math.hypot(x, z), 1e-9)); vs.append((x * k, 0, z * k)); uv.append((i / N, j / N))
    for j in range(N):
        for i in range(N): a = j * (N + 1) + i; fs.append([a, a + N + 1, a + N + 2, a + 1])
    o = obj('meter', vs, fs, uv, False); o.location.z = LIQ + 0.0002; o.data.materials.append(mat('meter', solid((0.01, 0.01, 0.01), 1.0, Specular_IOR_Level=0.0))); im = bpy.data.images.new('meter', 64, 64, float_buffer=True, alpha=False); im.colorspace_settings.name = 'Non-Color'
    n = o.data.materials[0].node_tree.nodes.new('ShaderNodeTexImage'); n.image = im; o.data.materials[0].node_tree.nodes.active = n; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; t = time.time()
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, margin=2, use_clear=True); a = np.empty(64 * 64 * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(64, 64, 4)[..., :3] * math.pi  # irradiance; row 0 is z = -B
    np.save(f'{OUT}/meter.{kind}.{only}.npy', a); print('drink meter', kind, only, '%.0f s, middle' % (time.time() - t), a[28:36, 28:36].mean((0, 1)).round(4), 'normal', o.data.polygons[N * N // 2].normal[:], flush=True)
