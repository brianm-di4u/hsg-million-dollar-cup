// A very thin layer over WebGL2 for the liquid solver. It runs a few hundred small passes per frame, so each must cost
// the processor as little as possible. It shares the renderer's context: onEnd runs whenever a batch
// of passes is over, so that the renderer can forget what it knew about the context.
const VERT = `#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0); }`;
const SHARED = new WeakMap(); // programs that outlive a change of quality, for each context
export class Gpu {
  constructor(gl) {
    this.gl = gl; this.vao = gl.createVertexArray(); this.fbos = new Map(); this.programs = []; this.textures = new Set(); this.passes = 0;
    if (!gl.getExtension('EXT_color_buffer_float')) throw new Error('This device cannot render to float textures.');
    this.linear32 = !!gl.getExtension('OES_texture_float_linear'); this.F = { r32: [gl.R32F, gl.RED, gl.FLOAT, 4], rg32: [gl.RG32F, gl.RG, gl.FLOAT, 8], rgba32: [gl.RGBA32F, gl.RGBA, gl.FLOAT, 16], r16: [gl.R16F, gl.RED, gl.HALF_FLOAT, 2], rg16: [gl.RG16F, gl.RG, gl.HALF_FLOAT, 4], rgba16: [gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT, 8], rgba8: [gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, 4] };
  }
  tex(w, h, format, linear = false, data = null) {
    const gl = this.gl, f = this.F[format], t = gl.createTexture(), m = linear && (this.linear32 || !format.endsWith('32')) ? gl.LINEAR : gl.NEAREST; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, f[0], w, h);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, m], [gl.TEXTURE_MAG_FILTER, m], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    if (data) { gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, w, h, f[1], f[2], data); } const o = { id: t, w, h, format, n: this.count = (this.count || 0) + 1, bytes: w * h * f[3] }; this.textures.add(o); return o;
  }
  pair(w, h, format, linear) { return { r: this.tex(w, h, format, linear), w: this.tex(w, h, format, linear), swap() { const t = this.r; this.r = this.w; this.w = t; } }; }
  get bytes() { let b = 0; for (const t of this.textures) b += t.bytes; return b; }
  /** frag declares its own outputs; uniforms are set by name, textures by passing a texture. */
  program(name, src, vert) {
    // shaders write to plain variables o, o0, o1 by index; real outputs only allow fixed indexes, so they are copied at the end
    const outs = []; let frag = src.replace(/(layout\(location = \d\) )?out vec4 (o\d?);/g, (_, l, v) => { outs.push(v); return `${l || ''}out vec4 ${v}_; vec4 ${v};`; }); frag = frag.replace('void main()', 'void body()') + `\nvoid main() { body(); ${outs.map((v) => `${v}_ = ${v};`).join(' ')} }`; const p = { name, frag, vert }; this.programs.push(p); this._start(p); return p; }
  /** The same, but kept for as long as the page runs: whoever asks for the same text again gets the same program, already compiled. */
  shared(name, src) { const all = SHARED.get(this.gl) || new Map(), had = all.get(src); SHARED.set(this.gl, all); if (had) { this.programs.push(had); return had; } const p = this.program(name, src); p.shared = true; all.set(src, p); return p; }
  _start(p) { const gl = this.gl, s = (type, src) => { const q = gl.createShader(type); gl.shaderSource(q, src); gl.compileShader(q); return q; }; this.vs ||= s(gl.VERTEX_SHADER, VERT); const vs = p.vert ? s(gl.VERTEX_SHADER, '#version 300 es\nprecision highp float; precision highp int; precision highp sampler2D;\n' + p.vert) : this.vs; p.fs = s(gl.FRAGMENT_SHADER, '#version 300 es\nprecision highp float; precision highp int; precision highp sampler2D;\n' + p.frag); p.id = gl.createProgram(); gl.attachShader(p.id, vs); gl.attachShader(p.id, p.fs); gl.linkProgram(p.id); }
  _finish(p) {
    const gl = this.gl; if (!gl.getProgramParameter(p.id, gl.LINK_STATUS)) throw new Error(p.name + ': ' + (gl.getShaderInfoLog(p.fs) || gl.getProgramInfoLog(p.id))); gl.useProgram(p.id); p.u = {}; let unit = 0; const n = gl.getProgramParameter(p.id, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p.id, i), key = a.name.replace(/\[0\]$/, ''), loc = gl.getUniformLocation(p.id, a.name), u = { loc, type: a.type, size: a.size, unit: -1, last: null }; if (a.type === gl.SAMPLER_2D) { u.unit = unit; gl.uniform1i(loc, unit++); } p.u[key] = u; } p.ready = true;
  }
  begin() { const gl = this.gl; gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.STENCIL_TEST); gl.colorMask(true, true, true, true); gl.bindVertexArray(this.vao); this.bound = []; this.cur = null; this.live = true; }
  end() { const gl = this.gl; gl.bindVertexArray(null); gl.bindFramebuffer(gl.FRAMEBUFFER, null); this.live = false; this.onEnd?.(); }
  _fbo(targets) {
    const gl = this.gl; let key = ''; for (const t of targets) key += t.n + ','; let f = this.fbos.get(key); if (f) { gl.bindFramebuffer(gl.FRAMEBUFFER, f); return; }
    f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); targets.forEach((t, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t.id, 0)); gl.drawBuffers(targets.map((_, i) => gl.COLOR_ATTACHMENT0 + i)); const s = gl.checkFramebufferStatus(gl.FRAMEBUFFER); if (s !== gl.FRAMEBUFFER_COMPLETE) throw new Error('Incomplete framebuffer ' + targets.map((t) => t.format).join()); this.fbos.set(key, f);
  }
  /** Runs one pass into a texture or a list of textures. `area` = [x, y, w, h] limits it to a part. */
  run(p, out, values, area) { const gl = this.gl; this._use(p, values); const list = Array.isArray(out) ? out : [out], t = list[0]; this._fbo(list); if (area) gl.viewport(...area); else gl.viewport(0, 0, t.w, t.h); if (area) { gl.enable(gl.SCISSOR_TEST); gl.scissor(...area); } gl.drawArrays(gl.TRIANGLES, 0, 3); if (area) gl.disable(gl.SCISSOR_TEST); this.passes++; }
  /** Draws n small squares into a 16-bit texture, each added to what is there. The program brings its own vertex shader. */
  splat(p, t, values, n) { const gl = this.gl; this._use(p, values); this._fbo([t]); gl.viewport(0, 0, t.w, t.h); gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD); gl.blendFunc(gl.ONE, gl.ONE); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); gl.disable(gl.BLEND); this.passes++; }
  /** Writes rows of a texture from the processor. */
  fill(t, data, rows, from = 0) { const gl = this.gl, f = this.F[t.format]; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t.id); this.bound[0] = t; gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, from, t.w, rows, f[1], f[2], data, 0); }
  _use(p, values) {
    const gl = this.gl; if (!p.ready) { this._finish(p); this.cur = p; } else if (this.cur !== p) { gl.useProgram(p.id); this.cur = p; }
    for (const k in values) {
      const u = p.u[k], v = values[k]; if (!u) continue;
      if (u.unit >= 0) { if (this.bound[u.unit] !== v) { gl.activeTexture(gl.TEXTURE0 + u.unit); gl.bindTexture(gl.TEXTURE_2D, v.id); this.bound[u.unit] = v; } continue; }
      if (typeof v === 'number' || typeof v === 'boolean') { if (u.last === v) continue; u.last = v; if (u.type === gl.FLOAT) gl.uniform1f(u.loc, v); else gl.uniform1i(u.loc, v); continue; }
      switch (u.type) { case gl.FLOAT: gl.uniform1fv(u.loc, v); break; case gl.FLOAT_VEC2: gl.uniform2fv(u.loc, v); break; case gl.FLOAT_VEC3: gl.uniform3fv(u.loc, v); break; case gl.FLOAT_VEC4: gl.uniform4fv(u.loc, v); break; case gl.INT_VEC2: gl.uniform2iv(u.loc, v); break; case gl.INT_VEC3: gl.uniform3iv(u.loc, v); break; default: throw new Error(p.name + ': uniform type of ' + k); }
    }
  }
  clear(...list) { const gl = this.gl; for (const t of list) { this._fbo([t]); gl.viewport(0, 0, t.w, t.h); gl.clearBufferfv(gl.COLOR, 0, [0, 0, 0, 0]); } }
  /** Slow: for tests. Always returns four floats per texel. */
  read(t, x = 0, y = 0, w = t.w, h = t.h) { const gl = this.gl, d = new Float32Array(w * h * 4); this._fbo([t]); gl.readPixels(x, y, w, h, gl.RGBA, gl.FLOAT, d); return d; }
  dispose() { const gl = this.gl; for (const t of this.textures) gl.deleteTexture(t.id); for (const f of this.fbos.values()) gl.deleteFramebuffer(f); for (const p of this.programs) if (!p.shared) { gl.deleteProgram(p.id); gl.deleteShader(p.fs); } gl.deleteShader(this.vs); gl.deleteVertexArray(this.vao); this.textures.clear(); this.fbos.clear(); }
}
