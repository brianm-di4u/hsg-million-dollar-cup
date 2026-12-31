// Every solid surface in the scene. Shapes and light maps come from Blender; fine detail is added here.
import * as THREE from 'three';
import { lit } from './lit.js';
import { RIM_Y, LIQUID_Y, CUP } from '../physics/cup.js';

const FRAME = /* glsl */`
mat3 cotangent(vec3 n, vec3 p, vec2 uv) { vec3 a = dFdx(p), b = dFdy(p); vec2 c = dFdx(uv), d = dFdy(uv); vec3 x = cross(b, n), y = cross(n, a), T = x * c.x + y * d.x, B = x * c.y + y * d.y; float s = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-20); return mat3(T * s, B * s, n); }`;
// light that came through glass: baked photon maps, x parked jug, y glass cup of a clear drink, z glass cup of a dark one
const GLASSLIGHT = /* glsl */`
uniform sampler2D uPhotons; uniform vec4 uPhotonOn; uniform vec2 uJugAt; uniform vec3 uPhotonTint;
vec3 glassTint(vec3 p) { // light that crossed the drink in the glass cup takes on its colour
  if (uPhotonOn.y <= 0.0) return vec3(1.0); vec3 c = vec3(0.0, 0.045, 0.0) - p; float s = dot(c, SUN_DIR); return mix(vec3(1.0), uPhotonTint, step(0.0, s) * smoothstep(0.057, 0.045, length(c - SUN_DIR * s)) * uCaustics);
}
float glassLight(vec3 p) {
  float k = 1.0; vec2 a = (p.xz - uJugAt) / 0.32 + 0.5, b = p.xz / 0.32 + 0.5; vec2 e = min(a, 1.0 - a), f = min(b, 1.0 - b);
  if (uPhotonOn.x > 0.0 && min(e.x, e.y) > 0.0) { float v = texture2D(uPhotons, a).r; k *= mix(1.0, v * v * 6.0, uPhotonOn.x * smoothstep(0.0, 0.03, min(e.x, e.y))); }
  if (uPhotonOn.y + uPhotonOn.z > 0.0 && min(f.x, f.y) > 0.0) { vec2 v = texture2D(uPhotons, b).gb; v *= v * 6.0; k *= mix(1.0, dot(v, uPhotonOn.yz), clamp(uPhotonOn.y + uPhotonOn.z, 0.0, 1.0) * smoothstep(0.0, 0.03, min(f.x, f.y))); }
  return mix(1.0, k, uCaustics);
}`;
const THROUGH = 'sunV *= glassLight(vWP); sunTint = glassTint(vWP);';

export function makeMaterials(shared, tex) {
  const M = {}, phys = (o) => new THREE.MeshPhysicalMaterial(o);
  const photons = { uPhotons: { value: tex.photons }, uPhotonOn: { value: new THREE.Vector4(1, 0, 0, 0) }, uJugAt: { value: new THREE.Vector2() }, uPhotonTint: { value: new THREE.Vector3(1, 1, 1) } }; M.photons = photons;
  const wet = M.wet = { uWet: { value: 0 }, uWetColor: { value: new THREE.Vector3(0.30, 0.14, 0.05) } };
  const mark = { uMark: { value: tex.mark } };
  const GLAZE = /* glsl */`
    { vec3 q = vLP; vec2 c = cells(q * 760.0), c2 = cells(q * 330.0 + 5.0); float speck = smoothstep(0.30, 0.16, c.x) * step(0.80, c.y) * 0.75 + smoothstep(0.26, 0.12, c2.x) * step(0.90, c2.y);
      float pool = fbm(q * 95.0); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.965, 0.955, 0.93), pool * uProc); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.135, 0.075), clamp(speck, 0.0, 1.0) * 0.62 * uProc);
      roughnessFactor = mix(roughnessFactor, 0.10 + 0.09 * pool, uProc); wN = wavy(wN, q, 150.0, 0.000085 * uProc * uNormals); wN = wavy(wN, q, 420.0, 0.000014 * uProc * uNormals); }`;
  M.cup = lit(phys({ name: 'cup', color: new THREE.Color(0.80, 0.775, 0.73), roughness: 0.13 }), shared, { lm: 'objects', uniforms: { ...wet, ...mark },
    pars: 'uniform float uWet; uniform vec3 uWetColor; uniform sampler2D uMark; float edge;',
    detail: /* glsl */`${GLAZE}
      float y = vWP.y, rr = length(vWP.xz); edge = smoothstep(${(RIM_Y - 0.0022).toFixed(4)}, ${(RIM_Y + 0.0012).toFixed(4)}, y + 0.0009 * (fbm(vLP * 160.0) - 0.5));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.215, 0.115), edge * 0.80 * uProc); // iron-rich glaze breaks brown where it runs thin
      float raw = 1.0 - smoothstep(0.0098, 0.0106, y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.50, 0.385, 0.27), raw); roughnessFactor = mix(roughnessFactor, 0.82, raw);
      if (rr > ${(CUP.RIM_R - 0.004).toFixed(4)} * smoothstep(0.012, 0.05, y) && dot(wN.xz, vWP.xz) > 0.0) { // the equation, printed under the glaze on the outside
        float a = atan(vWP.x, vWP.z) - 0.02; vec2 m = vec2(a * 0.056 / 0.082 + 0.5, (y - 0.0425) / 0.0205 + 0.5); if (min(m.x, m.y) > 0.0 && max(m.x, m.y) < 1.0) { float ink = texture2D(uMark, m).r; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.045, 0.085, 0.20), ink * 0.90 * uDecals); } }
      if (rr < ${(CUP.RIM_R + 0.0002).toFixed(4)} && y > ${(LIQUID_Y - 0.004).toFixed(4)} && y < ${(RIM_Y).toFixed(4)}) { float up = y - ${LIQUID_Y.toFixed(4)}, th = atan(vWP.z, vWP.x); float line = uWet * (0.55 + 0.9 * vnoise(vec3(th * 7.0, 0.0, 3.0))) , w = 1.0 - smoothstep(line * 0.7, line + 0.0006, up); diffuseColor.rgb *= mix(vec3(1.0), uWetColor * 0.6 + 0.55, w * 0.85); roughnessFactor = mix(roughnessFactor, 0.035, w); }`,
    after: /* glsl */`{ float thin = exp(-max(0.0, ${RIM_Y.toFixed(4)} - vWP.y) / 0.0055); float back = max(0.0, dot(-wN, SUN_DIR)); float through = uSun * windowLight(vWP) * uSSS; // sunlight glowing through the thin lip
      reflectedLight.directDiffuse += SUN_E * through * vec3(0.95, 0.66, 0.42) * diffuseColor.rgb * 0.31830989 * (0.16 * thin * back + 0.012 * back); }`, key: 'cup' });
  M.saucer = lit(phys({ name: 'saucer', color: new THREE.Color(0.80, 0.775, 0.73), roughness: 0.13 }), shared, { lm: 'objects', uniforms: photons, pars: GLASSLIGHT, light: THROUGH,
    detail: /* glsl */`${GLAZE} { float r = length(vLP.xz), e = smoothstep(0.0786, 0.0806, r + 0.0008 * (fbm(vLP * 160.0) - 0.5)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.215, 0.115), e * 0.8 * uProc); }`, key: 'saucer' });

  M.drops = { uDrops: { value: Array.from({ length: 12 }, () => new THREE.Vector4()) }, uDropTint: { value: Array.from({ length: 12 }, () => new THREE.Vector4()) } };
  M.tableMirror = { uTableMirror: { value: null }, uTableMirrorOn: { value: 0 } };
  M.table = lit(phys({ name: 'table', color: 0xffffff, roughness: 0.5, clearcoat: 0.38, clearcoatRoughness: 0.17 }), shared, { lm: 'table', uniforms: { uC: { value: tex.walnutColor }, uD: { value: tex.walnutDetail }, ...photons, ...M.drops, ...M.tableMirror },
    pars: GLASSLIGHT + /* glsl */`uniform sampler2D uC, uD, uTableMirror; uniform float uTableMirrorOn; uniform vec4 uDrops[12], uDropTint[12]; float coatR;`, light: THROUGH,
    detail: /* glsl */`{ vec3 c = texture2D(uC, vUv0).rgb, d = texture2D(uD, vUv0).rgb; diffuseColor.rgb = c * vec3(0.34, 0.25, 0.19); vec2 n = (d.xy * 2.0 - 1.0) * 0.7 * uNormals; if (vWN.y > 0.7) wN = normalize(vec3(n.x, 1.0, -n.y)); roughnessFactor = d.z; coatR = 0.17 + 0.10 * fbm(vec3(vWP.xz * 26.0, 2.0)) * uProc;
      // old coffee ring, a second faint one, and fresh drops
      if (vWN.y > 0.7) {
        vec2 p = vWP.xz; float st = 0.0; for (int i = 0; i < 2; i++) { vec2 o = i == 0 ? vec2(0.170, 0.232) : vec2(0.205, 0.214); float R = i == 0 ? 0.0310 : 0.0302, a = atan(p.y - o.y, p.x - o.x), r = length(p - o) + 0.0006 * (vnoise(vec3(p * 900.0, 1.0)) - 0.5) + 0.0010 * sin(a * 2.0 + float(i)); float gap = smoothstep(0.25, 0.55, vnoise(vec3(cos(a) * 1.7, sin(a) * 1.7, float(i) * 5.0 + 2.0)));
          float ring = exp(-pow((r - R) / 0.00085, 2.0)) + 0.35 * exp(-pow((r - R + 0.0022) / 0.0022, 2.0)) + 0.55 * exp(-pow((r - R - 0.0010) / 0.00035, 2.0)); st += ring * gap * (i == 0 ? 0.80 : 0.45); }
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.40, 0.25, 0.15), clamp(st, 0.0, 1.0) * uDecals); coatR += 0.18 * clamp(st, 0.0, 1.0) * uDecals;
        for (int i = 0; i < 12; i++) { vec4 q = uDrops[i]; if (q.w <= 0.0) continue; vec2 e = p - q.xy; float a = atan(e.y, e.x), r = length(e) * (1.0 + 0.07 * sin(a * 3.0 + q.x * 900.0) + 0.04 * sin(a * 5.0 + q.y * 700.0)) / q.z; if (r > 1.3) continue; float in_ = (1.0 - smoothstep(0.94, 1.0, r)) * q.w * uDecals; float th = 1.0 - exp(-2.2 * uDropTint[i].w * sqrt(max(0.0, 1.0 - r * r)) - 0.6 * smoothstep(0.75, 0.98, r));
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * 0.55, uDropTint[i].rgb, th), in_); roughnessFactor = mix(roughnessFactor, 0.05, in_); coatR = mix(coatR, 0.03, in_); vec2 dn = e / q.z * pow(clamp(r, 0.0, 1.0), 3.0) * 0.75; wN = normalize(mix(wN, normalize(vec3(dn.x, 1.0, dn.y)), in_)); occl *= 1.0 - 0.35 * smoothstep(1.25, 1.0, r) * smoothstep(0.93, 1.0, r) * q.w; }
      } }`,
    specular: /* glsl */`material.clearcoatRoughness = clamp(coatR, 0.03, 0.6); if (uTableMirrorOn > 0.5 && vWN.y > 0.7) { vec2 su = gl_FragCoord.xy * uTexel; vec3 vn = wN; vec4 mr = textureLod(uTableMirror, vec2(1.0 - su.x, su.y) + vec2(-vn.x, vn.z) * 0.10, coatR * 13.0); clearcoatRadiance = mix(clearcoatRadiance, mr.rgb / max(mr.a, 1e-3), clamp(mr.a, 0.0, 1.0)); vec2 mu = vec2(1.0 - su.x, su.y); vec4 wide = vec4(0.0); for (int i = -1; i <= 1; i++) wide += textureLod(uTableMirror, mu + vec2(0.0, float(i) * 0.055), 4.6) / 3.0; radiance = mix(radiance, wide.rgb / max(wide.a, 1e-3), clamp(wide.a * 1.25, 0.0, 1.0)); radiance *= mix(0.42, 1.0, smoothstep(0.52, 0.26, dot(wN, wV))); }
      else if (vWN.y > 0.7) { vec3 r = reflect(-wV, vec3(0.0, 1.0, 0.0)); float open_ = 1.0; for (int i = 0; i < 3; i++) { vec4 b = i == 0 ? vec4(0.0, 0.048, 0.0, 0.056) : i == 1 ? vec4(uJugAt.x, 0.040, uJugAt.y, 0.036) : vec4(-0.150, 0.130, -0.200, 0.075); vec3 d = b.xyz - vWP; float l = length(d); open_ *= 1.0 - smoothstep(-0.30, 0.30, b.w / l - sqrt(max(0.0, 1.0 - pow(max(0.0, dot(d / l, r)), 2.0)))) * 0.92; } radiance *= open_; clearcoatRadiance *= open_; }`, key: 'table' });

  M.napkin = lit(phys({ name: 'napkin', color: 0xffffff, roughness: 0.9, side: THREE.DoubleSide, sheen: 0.35, sheenRoughness: 0.6, sheenColor: new THREE.Color(0.9, 0.86, 0.78) }), shared, { lm: 'objects', uniforms: { uC: { value: tex.linenColor }, uD: { value: tex.linenDetail }, ...photons }, light: THROUGH,
    pars: GLASSLIGHT + FRAME + 'uniform sampler2D uC, uD;',
    detail: /* glsl */`{ vec2 uv = vUv0 * 1.55; vec3 c = texture2D(uC, uv).rgb, d = texture2D(uD, uv).rgb; diffuseColor.rgb = c * vec3(2.12, 1.32, 0.73); vec2 e = min(vUv0, vec2(0.6383, 1.5089) - vUv0); float m = min(e.x, e.y); float stitch = smoothstep(0.004, 0.0, abs(m - 0.045)) * smoothstep(0.35, 0.55, abs(fract((e.x < e.y ? vUv0.y : vUv0.x) * 74.0) - 0.5)); // hem and its stitches
        diffuseColor.rgb *= 1.0 - 0.10 * smoothstep(0.047, 0.043, m) * uProc; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.25, 0.20), stitch * 0.5 * uProc); vec2 n = (d.xy * 2.0 - 1.0) * uNormals; mat3 F = cotangent(wN, vWP, uv); wN = normalize(F * vec3(n, 1.0)); roughnessFactor = d.z; }`,
    after: '{ float b = max(0.0, dot(-wN, SUN_DIR)); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.88, 0.70) * SUN_E * uSun * windowLight(vWP) * softShadow(vWP, SUN_DIR, 0.0) * b * 0.20 * uSSS * 0.31830989; }', key: 'napkin' });

  M.rodState = { uDip: { value: 0 }, uFilmTint: { value: new THREE.Vector3(0.25, 0.10, 0.03) } };
  M.rod = lit(phys({ name: 'rod', color: new THREE.Color(0.86, 0.63, 0.30), metalness: 1, roughness: 0.2 }), shared, { lift: ' + SUN_DIR * 0.0045', uniforms: M.rodState, pars: 'uniform float uDip; uniform vec3 uFilmTint;',
    detail: /* glsl */`{ float a = fbm(vLP * vec3(240.0, 60.0, 240.0)), b = fbm(vLP * 900.0); float pat = smoothstep(0.42, 0.72, a) * uProc; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.50, 0.31, 0.14), pat * 0.55); roughnessFactor = 0.16 + 0.22 * pat + 0.08 * b * uProc; float w = 1.0 - smoothstep(uDip - 0.002, uDip + 0.001, vLP.y + 0.002 * vnoise(vLP * 700.0)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * uFilmTint * 2.2, w * 0.7); roughnessFactor = mix(roughnessFactor, 0.06, w); roughnessFactor = max(roughnessFactor, min(0.45, 0.45 * length(fwidth(wN)))); }`, // a thin rod turns a long way within one pixel
    specular: /* glsl */`{ vec3 r = reflect(-wV, wN); float turn = 2.0 * length(fwidth(wN)); if (r.y < -0.005) { // brass mirrors what lies below it: the sunlit table, the saucer, the drink
        float t = vWP.y / -r.y; vec3 h = vWP + r * min(t, 1.5), a = vec3(0.115, 0.062, 0.034); vec2 c = (vWP + r * max(0.0, (vWP.y - ${LIQUID_Y.toFixed(4)}) / -r.y)).xz; float fw = min(t, 0.5) * turn; a = mix(vec3(0.72, 0.69, 0.64), a, smoothstep(0.0805 - fw, 0.0806 + fw, length(h.xz))); h.xz = mix(vWP.xz, h.xz, smoothstep(0.030, 0.060, vWP.y)); // lying down, one pixel of the thin rod mirrors a wide patch: use the light just below it, not at one far point
        vec3 g = a * 0.31830989 * (tableLight(h) + SUN_E * SUN_DIR.y * uSun * windowLight(h) * softShadow(h + vec3(0.0, 0.026, 0.0), vec3(0.0, 1.0, 0.0), 0.0));
        float fc = min(max(0.0, (vWP.y - ${LIQUID_Y.toFixed(4)}) / -r.y), 0.5) * turn, lc = length(c); if (vWP.y > ${LIQUID_Y.toFixed(4)} && lc < ${(CUP.RIM_R).toFixed(4)} + fc) { // the cup below, blended over the width that one pixel mirrors
          vec3 q = vec3(c.x, ${LIQUID_Y.toFixed(4)}, c.y), k = mix(uBounce.rgb / 3.4 + 0.02, vec3(0.72, 0.69, 0.64), smoothstep(${(CUP.R - 0.0005).toFixed(4)} - fc, ${(CUP.R).toFixed(4)} + fc, lc)); g = mix(k * 0.31830989 * (tableLight(q) + SUN_E * SUN_DIR.y * uSun * windowLight(q) * 0.7), g, smoothstep(${(CUP.RIM_R).toFixed(4)} - fc, ${(CUP.RIM_R).toFixed(4)} + fc, lc)); }
        radiance = mix(radiance, g, smoothstep(0.005, 0.10, -r.y)); } }`, key: 'rod' });
  const soft = (k, tint, clear = '0.006') => /* glsl */`{ float nl = dot(wN, SUN_DIR), wrap = max(0.0, (nl + 0.55) / 1.55); vec3 bleed = mix(vec3(max(0.0, nl)), vec3(wrap), vec3(${tint})); reflectedLight.directDiffuse += diffuseColor.rgb * SUN_E * uSun * windowLight(vWP) * softShadow(vWP + SUN_DIR * ${clear}, SUN_DIR, 0.0) * max(vec3(0.0), bleed - max(0.0, nl)) * ${k} * uSSS * 0.31830989; }`;
  M.creamLevel = { uLevel: { value: 1 } }; // the jug's contents: cut level however the jug leans, with the back wall standing in for the flat top
  M.cream = lit(phys({ name: 'cream', color: new THREE.Color(0.95, 0.915, 0.85), roughness: 0.30, side: THREE.DoubleSide }), shared, { self: 1, lift: ' + SUN_DIR * 0.060', uniforms: M.creamLevel, pars: 'uniform float uLevel;', detail: 'if (vWP.y > uLevel) discard; if (!gl_FrontFacing) { wN = vec3(0.0, 1.0, 0.0); roughnessFactor = 0.45; diffuseColor.rgb *= vec3(1.0, 0.955, 0.88); }', after: soft('0.60', '1.0, 0.92, 0.80', '0.060') + 'reflectedLight.directDiffuse += diffuseColor.rgb * SUN_E * uSun * windowLight(vWP + SUN_DIR * 0.03) * vec3(0.170, 0.172, 0.170) * uSSS * 0.31830989;' /* light that entered on the sunny side and wandered through */, key: 'cream' });
  M.wax = lit(phys({ name: 'wax', color: new THREE.Color(0.90, 0.82, 0.66), roughness: 0.42, side: THREE.DoubleSide }), shared, { lm: 'objects', uniforms: {}, detail: 'if (length(vLP.xz - vec2(0.235, -0.215)) < 0.0013 && vLP.y > 0.0182) { diffuseColor.rgb = vec3(0.02); roughnessFactor = 1.0; }',
    after: soft('0.9', '1.0, 0.60, 0.32') + '{ vec3 q = vWP - vec3(0.235, 0.0215, -0.215); totalEmissiveRadiance += vec3(1.0, 0.42, 0.10) * uCandle.w * 170.0 * exp(-length(q) / 0.0085) * step(0.0014, length(q.xz)); }', key: 'wax' });
  M.bean = lit(phys({ name: 'bean', color: new THREE.Color(0.072, 0.031, 0.0135), roughness: 0.42, clearcoat: 0.34, clearcoatRoughness: 0.24 }), shared, { spec: 0.80, after: 'reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(1.0, 0.84, 0.62) * up * 0.55 * occl * uGI * 0.31830989;', uniforms: photons, pars: GLASSLIGHT, light: THROUGH,
    detail: /* glsl */`{ float n = fbm(vLP * 1900.0), w = fbm(vLP * 620.0); diffuseColor.rgb *= 0.65 + 0.9 * w * uProc; float crease = vLP.y < 0.0 ? exp(-pow((vLP.z - 0.00066 * sin(vLP.x * 550.0)) / 0.00042, 2.0)) : 0.0; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.115, 0.055), crease * 0.55); roughnessFactor = 0.36 + 0.30 * n; wN = bump(wN, n * 0.00016, uProc); occl = mix(0.72, 1.0, smoothstep(-0.0005, 0.0060, vWP.y + wN.y * 0.0018)) * (1.0 - 0.5 * crease); }`, key: 'bean' });
  M.pot = lit(phys({ name: 'pot', color: new THREE.Color(0.36, 0.165, 0.095), roughness: 0.85 }), shared, { lm: 'objects', detail: /* glsl */`{ vec3 q = vWP; float a = fbm(q * vec3(38.0, 24.0, 38.0)), b = fbm(q * 420.0); diffuseColor.rgb *= mix(1.0, 0.72 + 0.55 * a, uProc); float salt = smoothstep(0.50, 0.78, fbm(q * vec3(55.0, 90.0, 55.0) + 9.0)) * smoothstep(0.10, 0.02, q.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.52, 0.44), salt * 0.45 * uProc); wN = bump(wN, b * 0.00030 + 0.00012 * sin(q.y * 2600.0), uProc); }`, key: 'pot' });
  M.soil = lit(phys({ name: 'soil', color: new THREE.Color(0.040, 0.025, 0.016), roughness: 0.95, specularIntensity: 0.12 }), shared, { lm: 'objects', detail: '{ vec2 c = cells(vWP * 420.0); diffuseColor.rgb *= 0.6 + 1.4 * c.y; wN = bump(wN, (1.0 - c.x) * 0.0016, 1.0); }', key: 'soil' });
  M.stems = lit(phys({ name: 'stems', color: new THREE.Color(0.12, 0.19, 0.05), roughness: 0.6 }), shared, { detail: 'diffuseColor.rgb = mix(vec3(0.15, 0.115, 0.055), diffuseColor.rgb, smoothstep(0.08, 0.13, vWP.y)); occl = smoothstep(0.070, 0.115, vWP.y) * 0.7 + 0.3;', key: 'stems' });
  M.leaf = lit(phys({ name: 'leaf', color: new THREE.Color(0.075, 0.19, 0.030), roughness: 0.40, side: THREE.DoubleSide }), shared, { pars: 'float leafThin;',
    detail: /* glsl */`{ vec2 u = vec2(vUv0.x, abs(vUv0.y * 2.0 - 1.0)); float mid = exp(-pow(u.y / 0.045, 2.0)), rib = pow(0.5 + 0.5 * cos((u.x * 11.0 - u.y * 2.6) * 6.2832 * 0.55), 14.0) * (1.0 - mid) * smoothstep(1.0, 0.6, u.y); float vein = max(mid, rib * 0.65); diffuseColor.rgb = mix(diffuseColor.rgb * (0.75 + 0.6 * fbm(vec3(vUv0 * 14.0, 1.0))), vec3(0.19, 0.29, 0.075), vein * 0.55); if (!gl_FrontFacing) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.21, 0.07), 0.5); diffuseColor.rgb *= 0.72; leafThin = 1.0 - 0.6 * vein; roughnessFactor = 0.36 + 0.2 * vein; wN = bump(wN, -vein * 0.00028 + 0.00010 * fbm(vec3(vUv0 * 70.0, 3.0)), 1.0); occl = 0.45 + 0.55 * smoothstep(0.085, 0.17, vWP.y); }`,
    after: '{ float b = max(0.0, -dot(wN, SUN_DIR)); float lit_ = uSun * windowLight(vWP) * softShadow(vWP, SUN_DIR, 0.0); reflectedLight.directDiffuse += vec3(0.26, 0.50, 0.040) * leafThin * SUN_E * lit_ * b * 0.32 * uSSS * 0.31830989; reflectedLight.indirectDiffuse += vec3(0.20, 0.36, 0.04) * skyIrradiance(-wN) * occl * 0.22 * uSSS * 0.31830989; }', key: 'leaf' });
  for (const k of Object.keys(M)) if (M[k].isMaterial) M[k].defaultAttributeValues = { aBend: [0], color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] };
  return M;
}
