"""Materials, light, bakes and references. Runs inside build_scene.py."""
V = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../src/render/views.json')))
az, el = math.radians(V['sun']['azimuth']), math.radians(V['sun']['elevation'])
TO_SUN = np.array([math.cos(el) * math.cos(az), math.sin(el), math.cos(el) * math.sin(az)])          # page axes
SX = np.array([-math.sin(az), 0, math.cos(az)]); SY = np.cross(SX, TO_SUN); SY = SY if SY[1] > 0 else -SY  # across and up, seen from the sun

def mat(name, build):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); out = nt.nodes.new('ShaderNodeOutputMaterial'); s = build(nt); nt.links.new(s, out.inputs[0]); return m
def node(nt, kind, **kw):
    n = nt.nodes.new(kind)
    for k, v in kw.items():
        if k in n.inputs: n.inputs[k].default_value = v
        else: setattr(n, k, v)
    return n
def bsdf(nt, color, rough, **kw):
    n = node(nt, 'ShaderNodeBsdfPrincipled'); n.inputs['Base Color'].default_value = (*color, 1); n.inputs['Roughness'].default_value = rough
    for k, v in kw.items(): n.inputs[k.replace('_', ' ')].default_value = v
    return n
def tex(nt, path, scale, data=False):
    n = nt.nodes.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(path, check_existing=True)
    if data: n.image.colorspace_settings.name = 'Non-Color'
    uv = node(nt, 'ShaderNodeUVMap'); uv.uv_map = 'uv'; mp = node(nt, 'ShaderNodeMapping'); mp.inputs['Scale'].default_value = (scale, scale, 1); nt.links.new(uv.outputs[0], mp.inputs[0]); nt.links.new(mp.outputs[0], n.inputs[0]); return n
def scanned(folder, scale, tint=(1, 1, 1), nstr=1.0, **kw):
    def b(nt):
        s = bsdf(nt, (1, 1, 1), 0.5, **kw); L = nt.links; d = tex(nt, f'{SRC}/{folder}/diff.jpg', scale); a = tex(nt, f'{SRC}/{folder}/arm.jpg', scale, True); n = tex(nt, f'{SRC}/{folder}/nor_gl.jpg', scale, True)
        mx = node(nt, 'ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1; L.new(d.outputs[0], mx.inputs[6]); mx.inputs[7].default_value = (*tint, 1); L.new(mx.outputs[2], s.inputs['Base Color'])
        sp = node(nt, 'ShaderNodeSeparateColor'); L.new(a.outputs[0], sp.inputs[0]); L.new(sp.outputs[1], s.inputs['Roughness']); nm = node(nt, 'ShaderNodeNormalMap'); nm.uv_map = 'uv'; nm.inputs[0].default_value = nstr; L.new(n.outputs[0], nm.inputs[1]); L.new(nm.outputs[0], s.inputs['Normal']); return s.outputs[0]
    return b
def clear(nt, ior=1.5, tint=(1, 1, 1)):  # glass that lets shadow rays through, since caustics are off
    g = bsdf(nt, tint, 0.0, IOR=ior, Transmission_Weight=1.0); t = node(nt, 'ShaderNodeBsdfTransparent'); t.inputs[0].default_value = (0.90 * tint[0], 0.90 * tint[1], 0.90 * tint[2], 1); lp = node(nt, 'ShaderNodeLightPath'); mx = node(nt, 'ShaderNodeMixShader'); ma = node(nt, 'ShaderNodeMath'); ma.operation = 'MAXIMUM'
    nt.links.new(lp.outputs['Is Shadow Ray'], ma.inputs[0]); nt.links.new(lp.outputs['Is Diffuse Ray'], ma.inputs[1]); nt.links.new(ma.outputs[0], mx.inputs[0]); nt.links.new(g.outputs[0], mx.inputs[1]); nt.links.new(t.outputs[0], mx.inputs[2]); return mx.outputs[0]
def leafy(nt):
    a = bsdf(nt, (0.075, 0.190, 0.030), 0.42); t = node(nt, 'ShaderNodeBsdfTranslucent'); t.inputs[0].default_value = (0.20, 0.42, 0.045, 1); mx = node(nt, 'ShaderNodeMixShader'); mx.inputs[0].default_value = 0.42; nt.links.new(a.outputs[0], mx.inputs[1]); nt.links.new(t.outputs[0], mx.inputs[2]); return mx.outputs[0]
def solid(color, rough, **kw): return lambda nt: bsdf(nt, color, rough, **kw).outputs[0]
MATS = dict(table=mat('walnut', scanned('walnut', 1.0, (0.34, 0.25, 0.19), 0.7, Coat_Weight=0.35, Coat_Roughness=0.16)), saucer=mat('glaze', solid((0.80, 0.775, 0.73), 0.13, Subsurface_Weight=0.15, Subsurface_Radius=(0.004, 0.003, 0.002), Subsurface_Scale=1.0)),
    rod=mat('brass', solid((0.86, 0.63, 0.30), 0.22, Metallic=1.0)), jug=mat('jugglass', lambda nt: clear(nt)), cream=mat('cream', solid((0.95, 0.915, 0.85), 0.35, Subsurface_Weight=0.6, Subsurface_Radius=(0.006, 0.004, 0.002), Subsurface_Scale=1.0)),
    bean=mat('roast', solid((0.055, 0.022, 0.010), 0.38, Coat_Weight=0.3, Coat_Roughness=0.3)), pot=mat('terracotta', solid((0.36, 0.165, 0.095), 0.85)), soil=mat('soil', solid((0.040, 0.025, 0.016), 0.95, Specular_IOR_Level=0.06)), stems=mat('stem', solid((0.12, 0.19, 0.05), 0.6)), leaf=mat('leaf', leafy),
    tealight=mat('tl', lambda nt: clear(nt, 1.48, (1.0, 0.93, 0.82))), wax=mat('wax', solid((0.90, 0.82, 0.66), 0.5, Subsurface_Weight=0.8, Subsurface_Radius=(0.012, 0.006, 0.003), Subsurface_Scale=1.0)), napkin=mat('linen', scanned('linen', 1.55, (2.12, 1.32, 0.73), 1.0, Sheen_Weight=0.25)),
    liquid=mat('coffee', solid((0.020, 0.0075, 0.0025), 0.03, IOR=1.34)))
MATS['cup'] = MATS['saucer']; MATS['glasscup'] = MATS['jug']
for o in bpy.data.objects:
    if o.type == 'MESH' and o.data.name in MATS: o.data.materials.clear(); o.data.materials.append(MATS[o.data.name])
jx, _, jz = V['jug']['park']; jang = math.atan2(-jz, -jx)
for o in (jugo, cream): o.location = P(jx, 0, jz); o.rotation_euler = (0, 0, -jang)
glass.hide_render = True

def world(strength):
    w = bpy.data.worlds.new('room'); sc.world = w; w.use_nodes = True; nt = w.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputWorld'); b = nt.nodes.new('ShaderNodeBackground'); e = nt.nodes.new('ShaderNodeTexEnvironment'); tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping')
    e.image = bpy.data.images.load(SRC + '/hdri/photo_studio_loft_hall_4k.hdr'); mp.inputs['Rotation'].default_value = (0, 0, V['roomTurn'] * 2 * math.pi * ROOM_SIGN)
    for a, c in ((tc.outputs['Generated'], mp.inputs[0]), (mp.outputs[0], e.inputs[0]), (e.outputs[0], b.inputs[0]), (b.outputs[0], o.inputs[0])): nt.links.new(a, c)
    b.inputs[1].default_value = strength; return b
ROOM_SIGN = 1
bg = world(1.0)
ld = bpy.data.lights.new('sun', 'SUN'); ld.energy = V['sun']['irradiance']; ld.color = V['sun']['color']; ld.angle = math.radians(V['sun']['angle']); sun = bpy.data.objects.new('sun', ld); col.objects.link(sun)
sun.rotation_euler = Vector(P(*TO_SUN)).to_track_quat('Z', 'Y').to_euler()
def window():
    W = V['window']; vs, fs = [], []
    def quad(s0, s1, t0, t1):
        n = len(vs)
        for s, t in ((s0, t0), (s1, t0), (s1, t1), (s0, t1)): vs.append(tuple(TO_SUN * 1.7 + SX * s + SY * t))
        fs.append([n, n + 1, n + 2, n + 3])
    h = W['half']; s0, s1 = W['s']; t0, t1 = W['t']
    for b in W['bars']: quad(b - h, b + h, t0, t1)
    for r in W['rails']: quad(s0, s1, r - h, r + h)
    quad(s0 - 2, s0, -2, 2); quad(s1, s1 + 2, -2, 2); quad(s0, s1, t0 - 2, t0); quad(s0, s1, t1, t1 + 2)
    o = obj('window', vs, fs, smooth=False); o.data.materials.append(mat('frame', solid((0, 0, 0), 1))); o.visible_camera = o.visible_glossy = o.visible_diffuse = o.visible_transmission = False; return o
win = window()

def engine(samples):
    sc.render.engine = 'CYCLES'; pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'OPTIX'; pr.get_devices()
    for d in pr.devices: d.use = d.type == 'OPTIX'
    c = sc.cycles; c.device = 'GPU'; c.samples = samples; c.caustics_reflective = c.caustics_refractive = False; c.max_bounces = 10; c.diffuse_bounces = 6; c.sample_clamp_indirect = 8

def bake(what):
    engine(300); X, Z = V['lightmap']['x'], V['lightmap']['z']
    top = obj('tabletop', [(X[0], 0, Z[0]), (X[1], 0, Z[0]), (X[1], 0, Z[1]), (X[0], 0, Z[1])], [[0, 3, 2, 1]], [(0, 0), (1, 0), (1, 1), (0, 1)], False); top.data.materials.append(MATS['table']); top.location.z = 0.00002
    def go(objs, size, label, layer):
        im = bpy.data.images.new(label, size, size, float_buffer=True, alpha=False); im.colorspace_settings.name = 'Non-Color'
        for m in {o.data.materials[0] for o in objs}: n = m.node_tree.nodes.new('ShaderNodeTexImage'); n.image = im; n.name = 'BAKE'; m.node_tree.nodes.active = n
        bpy.ops.object.select_all(action='DESELECT')
        for o in objs: o.select_set(True); o.data.uv_layers.active = o.data.uv_layers[layer]
        bpy.context.view_layer.objects.active = objs[0]; total = None
        for env, s, flt in ((1.0, True, {'DIRECT', 'INDIRECT'}), (0.0, False, {'INDIRECT'})):
            bg.inputs[1].default_value = env; sun.hide_render = s; win.hide_render = s; t = time.time()
            bpy.ops.object.bake(type='DIFFUSE', pass_filter=flt, margin=6, use_clear=True); a = np.empty(size * size * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(size, size, 4)[..., :3].copy(); print('bake %s env=%g: %.1f s, mean %s max %.2f' % (label, env, time.time() - t, a.mean((0, 1)).round(3), a.max()), flush=True); total = a if total is None else total + a
        for m in {o.data.materials[0] for o in objs}: m.node_tree.nodes.remove(m.node_tree.nodes['BAKE'])
        np.save(f'{OUT}/{label}.npy', total.astype(np.float16))
    for o in (jugo, cream, rod): o.hide_render = True
    # the movable jug and rod are left out; a second table map holds the parked jug's soft shadow
    if what in ('', 'table'): go([top], 1024, 'lm_table', 'uv')
    jugo.hide_render = cream.hide_render = False
    if what in ('', 'table'): go([top], 1024, 'lm_table_jug', 'uv')
    if what in ('', 'objects'): go(BAKED, 2048, 'lm_objects', 'lm')

def refs(which):
    engine(220); c = sc.cycles; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; sc.render.resolution_x, sc.render.resolution_y = 1280, 720; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'None'; sc.view_settings.exposure = 0.0
    rod.location = P(-0.030, 0.0296, 0.065); d = Vector(P(0.9432, -0.2016, 0.2641)); rod.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
    cd = bpy.data.cameras.new('cam'); cam = bpy.data.objects.new('cam', cd); col.objects.link(cam); sc.camera = cam; cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 24; cd.lens = 12 / math.tan(math.radians(V['fov'] / 2)); cd.clip_start = 0.01
    for k, v in V['views'].items():
        if which and k not in which.split('_'): continue
        e, a = Vector(P(*v['eye'])), Vector(P(*v['at'])); cam.location = e; cam.rotation_euler = (e - a).to_track_quat('Z', 'Y').to_euler(); cd.dof.use_dof = True; cd.dof.focus_distance = (e - a).length * 0.97; cd.dof.aperture_fstop = v['fstop']
        t = time.time(); sc.render.filepath = f'{OUT}/ref-{k}.png'; bpy.ops.render.render(write_still=True); print('ref', k, '%.1f s' % (time.time() - t), flush=True)
