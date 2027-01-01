// Interface: buttons, panels, keys, saved choices and the hooks the tests use.
import { App, EFFECTS } from './app.js';
import { Sound } from './audio.js';
import { ACTIONS } from './sim.js';
/* global ASSETS */
const $ = (id) => document.getElementById(id), KEY = 'hsg-million-dollar-cup', params = new URLSearchParams(location.search);
const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
const state = { q: 'auto', sound: true, liquid: 'coffee', heat: 'hot', cup: 'ceramic', off: [], ...saved }; const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ v: 1, ...state })); } catch { /* private mode: play on without saving */ } };
const sound = new Sound(ASSETS.taps); sound.on = state.sound !== false; let started = false, ready = false;
const say = (t) => { $('say').textContent = ''; requestAnimationFrame(() => { $('say').textContent = t; }); }, hint = (t) => { const h = $('hint'); h.textContent = t || ''; h.style.opacity = t ? 1 : 0; };
const HINTS = { stir: 'Drag across the drink to stir.', dip: 'Press on the honey to dip the rod in. Let go to lift it out.', pour: 'Press and hold over the drink to pour.', tap: 'Tap the drink to let a drop fall.' }, hintFor = (t) => HINTS[t === 'stir' && state.liquid === 'honey' ? 'dip' : t];
const app = window.app = new App($('view'), ASSETS, { onTier: (t, auto) => { for (const b of $('s-q').children) b.setAttribute('aria-pressed', b.dataset.v === (auto ? 'auto' : t)); $('s-q').title = auto ? `Auto is using ${t}` : ''; }, onState: (k) => {
  if (k === 'lost') return fail('The graphics card stopped this page.', true); if (k === 'touch') sound.start(); if (k === 'full') return hint('The cup is full. Press Fresh cup to start again.'); if (k === 'use' && !state.used?.includes(app.tool)) { state.used = [...(state.used || []), app.tool]; setTimeout(() => hint(''), 1600); save(); } } });
const press = (id, v) => { for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.v === v); };
function tool(t, quiet) { app.tool = t; document.querySelectorAll('[data-tool]').forEach((b) => { const on = b.dataset.tool === t; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; }); hint(hintFor(t)); if (!quiet) say(hintFor(t)); }
const usable = () => [...document.querySelectorAll('[data-tool]')].filter((b) => !b.hidden);
/** Another cup is served: the picture melts from the old one into the new one. */
function serve(change) {
  const w = $('was'), v = $('view'), soft = started && app.running && !app.still && !document.hidden; if (soft) { app.stage.frame(0, false); /* the page may only be read right after it is drawn */ const k = Math.min(1, 1600 / v.width); w.width = Math.round(v.width * k); w.height = Math.round(v.height * k); w.getContext('2d').drawImage(v, 0, 0, w.width, w.height); w.style.transition = 'none'; w.style.opacity = 1; w.hidden = false; clearTimeout(serve.end); }
  change(); if (!started) return; app.sim.events.push(['served', 1]); if (soft) { requestAnimationFrame(() => requestAnimationFrame(() => { w.style.transition = ''; w.style.opacity = 0; })); serve.end = setTimeout(() => { w.hidden = true; w.width = w.height = 1; }, 750); }
}
function liquid(v) { state.liquid = v; serve(() => { app.stage.setLiquid(v); app.sim.setLiquid(v); }); press('s-liquid', v); $('t-pour').textContent = { cream: 'Espresso', honey: 'Honey' }[v] || 'Cream'; $('t-stir').textContent = v === 'honey' ? 'Dip' : 'Stir'; $('f-heat').hidden = v !== 'coffee'; document.querySelectorAll('[data-tool]').forEach((b) => { b.hidden = !ACTIONS[v].includes(b.dataset.tool); }); tool(ACTIONS[v].includes(app.tool) ? app.tool : 'stir', true); save(); }
/** Ice and the glass cup may still be on their way in the first seconds of a first visit. */
function once(wait, f) { if (!wait || app.stage.whole) return f(); hint('Getting it ready…'); app.stage.all.then(() => { hint(''); f(); }); }
function heat(v) { const other = started && v !== state.heat; state.heat = v; if (other) once(v !== 'hot', () => { if (state.heat === v) serve(() => app.sim.setHeat(v)); }); else app.sim.setHeat(v); press('s-heat', v); if (other) say(v === 'hot' ? 'A fresh hot cup.' : 'A fresh chilled cup.'); save(); }
function cup(v) { state.cup = v; once(v === 'glass', () => { if (state.cup === v) serve(() => app.stage.setCup(v)); }); press('s-cup', v); save(); }
function effect(k, on) { app.setEffect(k, on); const c = $('fx-' + k); if (c) c.checked = on; state.off = EFFECTS.map((e) => e[0]).filter((q) => !app.stage.on[q] && !(q === 'wind' && app.still)); save(); }
function fresh() { serve(() => app.sim.reset()); say('Fresh cup.'); }
function open(id, on = !!id && $(id).hidden) { for (const [p, b] of [['set', 'b-set'], ['fx', 'b-fx']]) { const v = p === id && on; $(p).hidden = !v; $(b).setAttribute('aria-expanded', v); } }
function photo(on) { document.body.classList.toggle('photo', on); $('photo').hidden = !on; if (on) $('p-save').focus(); else $('b-photo').focus(); }
function shot() { app.stage.frame(0, false); return new Promise((ok) => $('view').toBlob(ok, 'image/png')); }
function fail(text, retry) { const l = $('load'); l.hidden = false; l.classList.remove('gone'); $('msg').textContent = text; $('bar').hidden = true; const g = $('go'); g.hidden = !retry; g.textContent = 'Reload'; g.onclick = () => location.reload(); }

$('b-fx').onclick = () => open('fx'); $('b-set').onclick = () => open('set'); $('b-photo').onclick = () => { open(''); photo(true); }; $('p-hide').onclick = () => photo(false); $('p-save').onclick = async () => { const b = await shot(), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'million-dollar-cup.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); say('Picture saved.'); };
$('b-fresh').onclick = fresh; document.querySelector('.tools').onclick = (e) => { const b = e.target.closest('[data-tool]'); if (b) tool(b.dataset.tool); };
document.querySelector('.tools').onkeydown = (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); const l = usable(), n = l[(l.findIndex((b) => b.dataset.tool === app.tool) + d + l.length) % l.length]; tool(n.dataset.tool); n.focus(); };
for (const [id, f] of [['s-liquid', liquid], ['s-heat', heat], ['s-cup', cup], ['s-view', (v) => app.orbit.to(v, app.still)], ['s-q', (v) => { state.q = v; app.setTier(v); save(); }]]) $(id).onclick = (e) => { const b = e.target.closest('button'); if (b) f(b.dataset.v); };
$('c-sound').onchange = (e) => { state.sound = e.target.checked; sound.set(state.sound); save(); }; $('c-flow').onchange = (e) => { app.stage.flowView = e.target.checked; };
const GROUPS = { light: 'Light and shadow', surface: 'Surfaces', motion: 'Movement', camera: 'Camera and film' }; $('fxlist').innerHTML = Object.entries(GROUPS).map(([g, t]) => `<h3>${t}</h3>` + EFFECTS.filter((e) => e[2] === g).map(([k, n]) => `<label class="sw"><input type="checkbox" id="fx-${k}" checked><span>${n}</span></label>`).join('')).join('');
$('fxlist').onchange = (e) => effect(e.target.id.slice(3), e.target.checked); $('fx-all').onclick = () => EFFECTS.forEach(([k]) => effect(k, true)); $('fx-none').onclick = () => EFFECTS.forEach(([k]) => effect(k, false));
addEventListener('keydown', (e) => {
  if (!started || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'Escape') { if (document.body.classList.contains('photo')) photo(false); else { const b = !$('fx').hidden ? 'b-fx' : !$('set').hidden ? 'b-set' : ''; open(''); if (b) $(b).focus(); } return; } const t = e.target; if (t !== document.body && t !== $('view')) return;
  const turn = { ArrowLeft: [0.09, 0], ArrowRight: [-0.09, 0], ArrowUp: [0, 0.07], ArrowDown: [0, -0.07] }[e.key]; if (turn) app.orbit.turn(...turn); else if (e.key === '+' || e.key === '=') app.orbit.zoom(0.9); else if (e.key === '-') app.orbit.zoom(1.11); else if (/^[1-3]$/.test(e.key)) { const b = usable()[e.key - 1]; if (b) tool(b.dataset.tool); } else if (e.key === ' ') { if (!e.repeat) { sound.start(); app.auto_(app.tool, app.tool === 'pour' ? 2.2 : 2.6); } } else return; e.preventDefault();
});
document.addEventListener('visibilitychange', () => { if (!started) return; if (document.hidden) { app.stop(); sound.ctx?.suspend(); } else { app.start(); if (sound.on) sound.ctx?.resume(); } });
let tick = 0; app.after = (dt) => { sound.update(app.sim, dt, state.cup === 'glass'); if ((tick += dt) > 0.5 && !$('set').hidden) { tick = 0; $('fps').textContent = `${Math.round(app.fps)} fps`; $('temp').textContent = `${Math.round(app.sim.heat.T)} °C`; } };

function begin() { if (started || !ready) return; started = true; sound.start(); $('load').classList.add('gone'); setTimeout(() => { $('load').hidden = true; }, app.still ? 0 : 950); $('view').focus({ preventScroll: true }); app.start(); save(); }
$('go').onclick = begin;
let since = 0; app.load(params.get('q') || state.q, (p, built) => { $('bar').value = Math.max($('bar').value, p); if (built) { since ||= performance.now(); if (performance.now() - since > 2500 && !ready) $('msg').textContent = 'Setting up your graphics card. Only the first visit takes this long.'; } }, params.has('whole') || state.cup === 'glass' || state.heat !== 'hot').then(() => {
  liquid(state.liquid); heat(state.heat); cup(state.cup); for (const k of state.off || []) effect(k, false); if (app.still) { const c = $('fx-wind'); if (c) c.checked = false; } $('c-sound').checked = sound.on; tool('stir', true); press('s-view', 'hero'); const v = app.orbit.to.bind(app.orbit); app.orbit.to = (n, j) => { v(n, j); press('s-view', n); };
  app.stage.frame(1 / 60); ready = true; $('bar').hidden = true; $('msg').textContent = 'A cup of coffee you can stir, simulated live.'; const g = $('go'); g.hidden = false; g.focus(); if (params.has('autostart')) begin();
}).catch((e) => { if (e.code === 'float') fail('This device\'s graphics chip is missing a feature that the liquid needs (rendering to 32-bit textures).'); else if (e.code === 'webgl2') fail('This demo needs WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari.'); else { console.error(e); fail('The scene did not load. Check your connection.', true); } });

/** Hooks for automated tests. */
window.__game = { isIdle: () => ready && app.stage.whole, newGame: () => { begin(); return true; }, getState: () => ({ ready, started, tool: app.tool, tier: app.stage?.tier, liquid: state.liquid, heat: state.heat, cup: state.cup, creamMl: app.sim?.creamMl, time: app.sim?.clock, tempC: app.sim?.heat.T, activity: app.sim?.activity, effects: { ...app.stage?.on }, shaderError: app.stage?.shaderError || null, settings: { ...state } }),
  setState: (s) => { if (s.settings) { if ('sound' in s.settings) { state.sound = s.settings.sound; sound.set(state.sound); $('c-sound').checked = state.sound; } if (s.settings.quality) app.setTier(s.settings.quality); save(); } if (s.liquid) liquid(s.liquid); if (s.heat) heat(s.heat); if (s.cup) cup(s.cup); },
  act: (n, ...a) => ({ tool, liquid, heat, cup, effect, fresh, photo, view: (v) => app.orbit.to(v, true), use: (t, s) => app.auto_(t, s ?? 2), stir: (x, z) => app.sim.stirTo(x, z), rest: () => app.sim.stirEnd(), pour: (x, z, on) => app.sim.pourAt(x, z, on), lose: () => app.stage.renderer.getContext().getExtension('WEBGL_lose_context').loseContext() })[n](...a),
  pause: () => { app.paused = true; }, resume: () => { app.paused = false; }, step: (n = 60) => { for (let i = 0; i < n; i++) { app.sim.each = app.keyStir; app.sim.step(); app.stage.time += 1 / 60; } app.stage.frame(0, false); }, shot };
