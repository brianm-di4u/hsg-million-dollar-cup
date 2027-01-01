"""Cuts single taps and drops out of two recordings (BigSoundBank by Joseph Sardin, CC0: no. 0410 "Spoon into a mug of coffee", no. 1384 "Drops of water") for src/audio.js.
python cut.py <folder with 0410.wav and 1384.wav> <out: art/taps.bin>
File: 16-bit numbers. First how many clips; for each its length and its kind (0 tap, 1 drop) with its loudness in thousandths; then the clips one after the other, 32000 numbers a second, each as loud as fits."""
import sys, wave, numpy as np
RATE = 32000
TAPS = [(28.036, .30), (14.733, .23), (5.655, .30), (16.421, .19), (38.331, .28), (36.794, .30), (36.022, .30), (10.303, .20), (7.828, .30), (17.718, .30), (11.687, .24)]
DROPS = [(0.304, .22), (14.668, .11), (7.458, .20), (1.734, .20)]
def read(f):
    w = wave.open(f); n, r = w.getsampwidth(), w.getframerate(); d = w.readframes(w.getnframes())
    if n == 3: a = np.frombuffer(d, np.uint8).reshape(-1, 3).astype(np.int32); x = a[:, 0] | a[:, 1] << 8 | a[:, 2] << 16; return np.where(x >= 1 << 23, x - (1 << 24), x) / 2 ** 23, r
    return np.frombuffer(d, np.int16) / 32768, r
def clip(x, r, at, dur):
    a = int((at - 0.004) * r); y = x[a:a + int((dur + 0.004) * r)].copy(); y -= y.mean(); n = len(y); m = int(n * RATE / r); F = np.fft.rfft(y); y = np.fft.irfft(F[:m // 2 + 1], m) * m / n # to 32000 a second
    f = np.ones(m); k = int(0.0015 * RATE); f[:k] = np.linspace(0, 1, k); k = int(0.35 * m); f[-k:] = np.cos(np.linspace(0, np.pi / 2, k)) ** 2; return y * f
src, out = sys.argv[1:3]; clips = []
for name, kind, cuts in (('0410', 0, TAPS), ('1384', 1, DROPS)):
    x, r = read(f'{src}/{name}.wav'); got = [clip(x, r, *c) for c in cuts]; top = max(abs(c).max() for c in got); clips += [(kind, abs(c).max() / top, c) for c in got]
head = [len(clips)]; body = []
for kind, loud, c in clips: head += [len(c), kind * 2000 + int(round(loud * 1000))]; body.append(np.round(c / abs(c).max() * 32000).astype('<i2'))
b = np.array(head, '<i2').tobytes() + b''.join(q.tobytes() for q in body); open(out, 'wb').write(b); print(len(clips), 'clips', len(b) // 1024, 'KB', [round(l, 2) for _, l, _ in clips])
