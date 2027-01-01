"""python tests/lab/truth.py <exact folder> <page folder> <out.jpg> [quality]
Holds the page's drinks against the exact renders of art-src/blender/drinks.py: a table of light in fixed spots, and both pictures side by side through the page's tone curve."""
import sys, os, glob, numpy as np
from PIL import Image, ImageDraw
exact, page, out = sys.argv[1:4]; q = sys.argv[4] if len(sys.argv) > 4 else 'high'
K = np.array([0.00001, 0.00083, 0.00447, 0.01379, 0.03910, 0.08479, 0.15003, 0.24525, 0.38260, 0.55054, 0.69443, 0.80376, 0.88491, 0.94508, 0.99011, 1.02099, 1.02192])
A = np.array([0.735930, 0.081514, 0.069946, 0.209031, 0.810121, 0.126262, 0.055039, 0.108365, 0.803792]).reshape(3, 3).T; B = np.array([1.326814, -0.095331, -0.104852, -0.251724, 1.120458, -0.166260, -0.075091, -0.025127, 1.271112]).reshape(3, 3).T
def show(v): return (np.clip(np.interp((np.log2(np.maximum(v @ A.T, 1e-9)) + 12) / 18 * 16, np.arange(17), K) @ B.T, 0, 1) * 255).astype(np.uint8)
# spots in the picture, as share of width and height: x, y, half width, half height
SPOTS = {'side': {'under the rim': (0.50, 0.335, 0.06, 0.008), 'upper': (0.50, 0.40, 0.06, 0.012), 'middle': (0.50, 0.50, 0.06, 0.02), 'low': (0.50, 0.62, 0.05, 0.02), 'left edge': (0.315, 0.45, 0.010, 0.03), 'right edge': (0.655, 0.47, 0.010, 0.03)}, 'close': {'near wall': (0.50, 0.86, 0.05, 0.008), 'middle': (0.52, 0.55, 0.04, 0.03), 'far wall': (0.52, 0.215, 0.05, 0.006), 'left': (0.235, 0.48, 0.006, 0.02), 'right': (0.80, 0.48, 0.006, 0.02)}}
rows = []
for f in sorted(glob.glob(exact + '/*.npy')):
    n = os.path.basename(f)[:-4]; g = f'{page}/{n}.{q}.f32'
    if not os.path.exists(g): continue
    a = np.load(f).astype(float); d = np.fromfile(g, np.float32); w, h = int(d[0]), int(d[1]); b = d[2:].reshape(h, w, 3).astype(float); H, W = a.shape[:2]; print(f'\n{n}   exact {W}x{H}   page {w}x{h}'); view = 'side' if n.startswith('glass') else 'close'; pic = []
    for name, (x, y, dx, dy) in SPOTS[view].items():
        cut = lambda m: m[int((y - dy) * m.shape[0]):max(int((y - dy) * m.shape[0]) + 1, int((y + dy) * m.shape[0])), int((x - dx) * m.shape[1]):int((x + dx) * m.shape[1])].reshape(-1, 3).mean(0); s, t = cut(a), cut(b); print('  %-14s exact %6.3f %6.3f %6.3f   page %6.3f %6.3f %6.3f   page/exact %5.2f %5.2f %5.2f' % (name, *s, *t, *(t / np.maximum(s, 1e-4))))
    for m, l in ((a, n + ': exact'), (b, n + ': page')): im = Image.fromarray(show(m)).resize((960, 540), Image.LANCZOS); ImageDraw.Draw(im).text((10, 8), l, fill=(255, 255, 255), stroke_width=2, stroke_fill=(0, 0, 0)); pic.append(im)
    r = Image.new('RGB', (1920, 540)); r.paste(pic[0], (0, 0)); r.paste(pic[1], (960, 0)); rows.append(r)
s = Image.new('RGB', (1920, 540 * max(1, len(rows))))
for i, r in enumerate(rows): s.paste(r, (0, 540 * i))
s.save(out, quality=90)
