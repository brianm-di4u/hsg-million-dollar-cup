"""How long does Windows' shader compiler take for a shader, and what in it costs the time? Needs no graphics card.
fxc.py <file.hlsl from tests/bench/slow.mjs> [time | parts [name,name]]. parts: each function in turn gives back nothing, and what that saves is shown. Seconds are processor time."""
import ctypes, re, sys, time
D = ctypes.WinDLL('d3dcompiler_47.dll').D3DCompile; D.argtypes = [ctypes.c_char_p, ctypes.c_size_t, ctypes.c_char_p, ctypes.c_void_p, ctypes.c_void_p, ctypes.c_char_p, ctypes.c_char_p, ctypes.c_uint, ctypes.c_uint, ctypes.POINTER(ctypes.c_void_p), ctypes.POINTER(ctypes.c_void_p)]; D.restype = ctypes.c_long
def blob(p):
    if not p: return b''
    t = ctypes.cast(ctypes.cast(p, ctypes.POINTER(ctypes.c_void_p))[0], ctypes.POINTER(ctypes.c_void_p)); f = lambda i, r: ctypes.WINFUNCTYPE(r, ctypes.c_void_p)(t[i])(p); return ctypes.string_at(f(3, ctypes.c_void_p), f(4, ctypes.c_size_t))
def build(src, kind='ps_5_0', flags=0xC000):  # level 2, as the browser asks for
    s = src.encode(); code, err = ctypes.c_void_p(), ctypes.c_void_p(); t = time.thread_time(); r = D(s, len(s), None, None, None, b'main', kind.encode(), flags, 0, ctypes.byref(code), ctypes.byref(err)); return time.thread_time() - t, r == 0, len(blob(code.value)), blob(err.value)[:1500].decode('latin1')
def text(path):
    s = open(path, encoding='utf8').read(); a = s.rfind('// COMPILER INPUT HLSL BEGIN'); return s[s.index('\n', a) + 1:s.index('// COMPILER INPUT HLSL END', a)] if a >= 0 else s
def functions(s):
    for m in re.finditer(r'^(void|bool|int|uint|float[1-4x]*|int[234]|struct \w+|_\w+)\s+(f_\w+)\(([^;{]*)\)\s*\{', s, re.M):
        i, n = m.end(), 1
        while n: n += {'{': 1, '}': -1}.get(s[i], 0); i += 1
        yield m.group(1), m.group(2), m.group(3), m.end(), i - 1
if __name__ == '__main__':
    s = text(sys.argv[1]); what = sys.argv[2] if len(sys.argv) > 2 else 'time'; t, ok, n, e = build(s); print(f'whole: {t:.2f} s, {n} bytes, {"fine" if ok else "refused " + e}')
    if what == 'parts':
        rows = []
        for r, name, args, a, b in list(functions(s)):
            if name.endswith('_ctor') or (len(sys.argv) > 3 and not any(k in name for k in sys.argv[3].split(','))): continue
            outs = [q.split()[-1] for q in args.split(',') if re.match(r'\s*(in)?out ', q)]; body = ' '.join(f'{o} = ({re.findall(r"out (\w+)", args)[i]})0;' for i, o in enumerate(outs)) + ('' if r == 'void' else f' return ({r})0;'); k, ok, n2, e = build(s[:a] + body + s[b:]); rows.append((t - k, n - n2, name, ok))
        for d, m, name, ok in sorted(rows, reverse=True)[:30]: print(f'{d:6.2f} s  {m:7d} bytes  {name}{"" if ok else "  (refused)"}')
