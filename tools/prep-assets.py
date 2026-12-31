"""Turns the bakes and CC0 sources into the files the page loads. Usage: python tools/prep-assets.py <source dir> <cache dir> <art dir> [what...]"""
import sys, os, json
import numpy as np
from PIL import Image, ImageFilter
src, cache, out = sys.argv[1:4]; what = sys.argv[4:] or ['room', 'lm', 'tex']; os.makedirs(out, exist_ok=True)
V = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../src/render/views.json')))
def rd(p):
    b = open(p, 'rb').read(); i = b.index(b'\n\n') + 2; j = b.index(b'\n', i); a = b[i:j].split(); H, W = int(a[1]), int(a[3]); p = j + 1; d = np.frombuffer(b, np.uint8); o = np.zeros((H, W, 4), np.uint8)
    for y in range(H):
        p += 4
        for c in range(4):
            x = 0
            while x < W:
                n = int(d[p]); p += 1
                if n > 128: o[y, x:x + n - 128, c] = d[p]; p += 1; x += n - 128
                else: o[y, x:x + n, c] = d[p:p + n]; p += n; x += n
    e = o[..., 3].astype(np.int32); return o[..., :3] * np.where(e > 0, np.ldexp(1.0, e - 136), 0)[..., None].astype(np.float32)
def save(a, name, q, **k): p = os.path.join(out, name); Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8)).save(p, quality=q, method=6, **k); print(name, os.path.getsize(p) // 1024, 'KB')
rng = np.random.default_rng(1)
if 'room' in what:
    h = rd(src + '/hdri/photo_studio_loft_hall_4k.hdr'); H, W = h.shape[:2]; h = np.roll(h, round(V['roomTurn'] * W), 1)
    for w, name, q in ((2048, 'room', 88), (1024, 'room-small', 86)):
        k = W // w; a = h.reshape(H // k, k, w, k, 3).mean((1, 3)); m = a.max(-1, keepdims=True); a = a / (1 + m)  # hue-preserving x / (1 + x) curve; the page undoes it
        save(np.sqrt(a) + (rng.random(a.shape) - 0.5) / 255, name + '.webp', q)
    print('up irradiance', (h * np.sin(np.pi * (np.arange(H) + 0.5) / H)[:, None, None] * np.clip(np.cos(np.pi * (np.arange(H) + 0.5) / H), 0, 1)[:, None, None]).sum((0, 1)) * (np.pi / H) * (2 * np.pi / W))
if 'lm' in what:
    meta = {}
    def blur(a, r):  # small edge-aware blur: removes path-tracing grain, keeps contact shadows
        L = np.log(a.mean(-1) + 0.02); acc = np.zeros_like(a); wt = np.zeros(L.shape, np.float32)
        for dy in range(-r, r + 1):
            for dx in range(-r, r + 1): b = np.roll(a, (dy, dx), (0, 1)); w = np.exp(-(dx * dx + dy * dy) / (r * r * 0.8) - ((np.roll(L, (dy, dx), (0, 1)) - L) / 0.10) ** 2); acc += b * w[..., None]; wt += w
        return acc / wt[..., None]
    def heal(a, steps=8):  # texels shut inside a joint (cup wall under the handle) are black and would bleed out as a dark line
        bad = a.max(-1) < 0.012
        for s, x in ((1, 0), (-1, 0), (1, 1), (-1, 1)): bad = bad | np.roll(a.max(-1) < 0.012, s, x)
        a = a.copy(); a[bad] = 0; ok = ~bad
        for _ in range(steps):
            acc = np.zeros_like(a); wt = np.zeros(ok.shape, np.float32)
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1): k = np.roll(ok, (dy, dx), (0, 1)); acc += np.roll(a, (dy, dx), (0, 1)) * k[..., None]; wt += k
            new = ~ok & (wt > 0); a[new] = acc[new] / wt[new][:, None]; ok |= new
        return a
    for n in ('lm_table', 'lm_table_jug', 'lm_objects'):
        a = np.load(f'{cache}/{n}.npy').astype(np.float32); a = heal(a) if n == 'lm_objects' else a; empty = a.max(-1) <= 0; a = blur(a, 3); a[empty] = 0; top = float(np.percentile(a.max(-1)[~empty], 99.95)); a = a[::-1] ; meta[n] = round(top, 4)
        if n != 'lm_objects': a = np.asarray([np.asarray(Image.fromarray(a[..., c]).resize((1024, 1024), Image.LANCZOS)) for c in range(3)]).transpose(1, 2, 0)
        save(np.sqrt(np.clip(a / top, 0, 1)) + (rng.random(a.shape) - 0.5) / 255, n.replace('_', '-') + '.webp', 90)
    json.dump(meta, open(out + '/lm.json', 'w')); print(meta)
if 'tex' in what:
    for f, s in (('walnut', 2048), ('linen', 1024)):
        d = Image.open(f'{src}/{f}/diff.jpg').convert('RGB').resize((s, s), Image.LANCZOS); d.save(f'{out}/{f}-color.webp', quality=82, method=6)
        n = np.asarray(Image.open(f'{src}/{f}/nor_gl.jpg').convert('RGB').resize((s, s), Image.LANCZOS)); a = np.asarray(Image.open(f'{src}/{f}/arm.jpg').convert('RGB').resize((s, s), Image.LANCZOS))
        Image.fromarray(np.dstack([n[..., 0], n[..., 1], a[..., 1]])).save(f'{out}/{f}-detail.webp', quality=84, method=6)  # normal x and y, roughness
        print(f, [os.path.getsize(f'{out}/{f}-{k}.webp') // 1024 for k in ('color', 'detail')], 'KB')
if 'photons' in what:
    a = np.fromfile(cache + '/photons.bin', np.float32).reshape(384, 384, 3); k = [0.2, 0.6, 0.2]; a = sum(w * np.roll(a, i - 1, 0) for i, w in enumerate(k)); a = sum(w * np.roll(a, i - 1, 1) for i, w in enumerate(k))
    save(np.sqrt(np.clip(a / 6, 0, 1))[::-1], 'photons.webp', 90)
if 'mark' in what:  # the Navier-Stokes equation, set in type and printed on the cup
    from PIL import ImageDraw, ImageFont
    W, H, k = 1024, 256, 2; im = Image.new('L', (W * k, H * k)); d = ImageDraw.Draw(im); F = 'C:/Windows/Fonts/'; it = lambda s: ImageFont.truetype(F + 'cambriai.ttf', s * k); bi = lambda s: ImageFont.truetype(F + 'cambriaz.ttf', s * k); up = lambda s: ImageFont.truetype(F + 'cambria.ttc', s * k, index=1)
    def line(parts, y, x=None):
        w = sum(f.getlength(t) for t, f, _ in parts); x = (W * k - w) / 2 if x is None else x
        for t, f, dy in parts: d.text((x, (y + dy) * k), t, font=f, fill=255, anchor='ls'); x += f.getlength(t)
    s = 70; line([('\u2202', up(s), 0), ('u', bi(s), 0), ('/', up(s), 0), ('\u2202', up(s), 0), ('t', it(s), 0), (' + (', up(s), 0), ('u', bi(s), 0), ('\u00b7\u2207)', up(s), 0), ('u', bi(s), 0), (' = \u2212\u2207', up(s), 0), ('p', it(s), 0), (' + \u03bd\u2207', up(s), 0), ('2', up(40), -29), ('u', bi(s), 0)], 116)
    s = 52; line([('\u2207\u00b7', up(s), 0), ('u', bi(s), 0), (' = 0', up(s), 0)], 212); d.line([(300 * k, 192 * k), (395 * k, 192 * k)], fill=200, width=2 * k); d.line([(629 * k, 192 * k), (724 * k, 192 * k)], fill=200, width=2 * k)
    im = im.resize((W, H), Image.LANCZOS); im.convert('RGB').save(out + '/mark.webp', quality=88, method=6); print('mark.webp', os.path.getsize(out + '/mark.webp') // 1024, 'KB', im.getbbox())
