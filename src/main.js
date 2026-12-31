// Interface: buttons, panels, keys, saved choices and the hooks the tests use.
import { App, EFFECTS } from './app.js';
import { Sound } from './audio.js';
/* global ASSETS */
const $ = (id) => document.getElementById(id), KEY = 'hsg-million-dollar-cup', params = new URLSearchParams(location.search);
const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
const state = { q: 'auto', sound: true, liquid: 'coffee', heat: 'hot', cup: 'ceramic', off: [], ...saved }; const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ v: 1, ...state })); } catch { /* private mode: play on without saving */ } };
const sound = new Sound(); sound.on = state.sound !== false; let sift = 0, started = false, ready = false;
const say = (t) => { $('say').textContent = ''; requestAnimationFrame(() => { $('say').textContent = t; }); }, hint = (t) => { const h = $('hint'); h.textContent = t || ''; h.style.opacity = t ? 1 : 0; };
const HINTS = { stir: 'Drag across the drink to stir.', pour: 'Press and hold over the drink to pour.', cocoa: 'Hold and move to dust the surface.', tea: 'Tap the drink to drop in loose leaves.', tap: 'Tap the drink to let a drop fall.' };
const app = window.app = new App($('view'), ASSETS, { onTier: (t, auto) => { for (const b of $('s-q').children) b.setAttribute('aria-pressed', b.dataset.v === (auto ? 'auto' : t)); $('s-q').title = auto ? `Auto is using ${t}` : ''; }, onState: (k) => {
  if (k === 'lost') return fail('The graphics card stopped this page.', true); if (k === 'touch') sound.start(); if (k === 'cocoa') sift = 0.15; if (k === 'full') return hint('The cup is full. Press Fresh cup to start again.'); if (k === 'use' && !state.used?.includes(app.tool)) { state.used = [...(state.used || []), app.tool]; setTimeout(() => hint(''), 1600); save(); } } });
const press = (id, v) => { for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.v === v); };
function tool(t, quiet) { app.tool = t; document.querySelectorAll('[data-tool]').forEach((b) => { const on = b.dataset.tool === t; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; }); hint(HINTS[t]); if (!quiet) say(HINTS[t]); }
function liquid(v) { state.liquid = v; app.stage.setLiquid(v); app.sim.setLiquid(v); press('s-liquid', v); $('t-pour').textContent = v === 'cream' ? 'Espresso' : 'Cream'; save(); }
function heat(v) { state.heat = v; app.sim.setHeat(v); press('s-heat', v); save(); }
function cup(v) { state.cup = v; app.stage.setCup(v); press('s-cup', v); save(); }
function effect(k, on) { app.setEffect(k, on); const c = $('fx-' + k); if (c) c.checked = on; state.off = EFFECTS.map((e) => e[0]).filter((q) => !app.stage.on[q] && !(q === 'wind' && app.still)); save(); }
function fresh() { app.sim.reset(); say('Fresh cup.'); }
function open(id, on = !!id && $(id).hidden) { for (const [p, b] of [['set', 'b-set'], ['fx', 'b-fx']]) { const v = p === id && on; $(p).hidden = !v; $(b).setAttribute('aria-expanded', v); } }
function photo(on) { document.body.classList.toggle('photo', on); $('photo').hidden = !on; if (on) $('p-save').focus(); else $('b-photo').focus(); }
function shot() { app.stage.frame(0, false); return new Promise((ok) => $('view').toBlob(ok, 'image/png')); }
function fail(text, retry) { const l = $('load'); l.hidden = false; l.classList.remove('gone'); $('msg').textContent = text; $('bar').hidden = true; const g = $('go'); g.hidden = !retry; g.textContent = 'Reload'; g.onclick = () => location.reload(); }

$('b-fx').onclick = () => open('fx'); $('b-set').onclick = () => open('set'); $('b-photo').onclick = () => { open(''); photo(true); }; $('p-hide').onclick = () => photo(false); $('p-save').onclick = async () => { const b = await shot(), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'million-dollar-cup.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); say('Picture saved.'); };
$('b-fresh').onclick = fresh; $('b-nudge').onclick = () => { const a = Math.random() * 6.28; app.sim.bump(0.10 * Math.cos(a), 0.10 * Math.sin(a)); sound.start(); }; document.querySelector('.tools').onclick = (e) => { const b = e.target.closest('[data-tool]'); if (b) tool(b.dataset.tool); };
document.querySelector('.tools').onkeydown = (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); const l = [...document.querySelectorAll('[data-tool]')], n = l[(l.findIndex((b) => b.dataset.tool === app.tool) + d + l.length) % l.length]; tool(n.dataset.tool); n.focus(); };
for (const [id, f] of [['s-liquid', liquid], ['s-heat', heat], ['s-cup', cup], ['s-view', (v) => app.orbit.to(v, app.still)], ['s-q', (v) => { state.q = v; app.setTier(v); save(); }]]) $(id).onclick = (e) => { const b = e.target.closest('button'); if (b) f(b.dataset.v); };
$('c-sound').onchange = (e) => { state.sound = e.target.checked; sound.set(state.sound); save(); }; $('c-flow').onchange = (e) => { app.stage.flowView = e.target.checked; };
const GROUPS = { light: 'Light and shadow', surface: 'Surfaces', motion: 'Movement', camera: 'Camera and film' }; $('fxlist').innerHTML = Object.entries(GROUPS).map(([g, t]) => `<h3>${t}</h3>` + EFFECTS.filter((e) => e[2] === g).map(([k, n]) => `<label class="sw"><input type="checkbox" id="fx-${k}" checked><span>${n}</span></label>`).join('')).join('');
$('fxlist').onchange = (e) => effect(e.target.id.slice(3), e.target.checked); $('fx-all').onclick = () => EFFECTS.forEach(([k]) => effect(k, true)); $('fx-none').onclick = () => EFFECTS.forEach(([k]) => effect(k, false));
addEventListener('keydown', (e) => {
  if (!started || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'Escape') { if (document.body.classList.contains('photo')) photo(false); else { const b = !$('fx').hidden ? 'b-fx' : !$('set').hidden ? 'b-set' : ''; open(''); if (b) $(b).focus(); } return; } const t = e.target; if (t !== document.body && t !== $('view')) return;
  const turn = { ArrowLeft: [0.09, 0], ArrowRight: [-0.09, 0], ArrowUp: [0, 0.07], ArrowDown: [0, -0.07] }[e.key]; if (turn) app.orbit.turn(...turn); else if (e.key === '+' || e.key === '=') app.orbit.zoom(0.9); else if (e.key === '-') app.orbit.zoom(1.11); else if (/^[1-5]$/.test(e.key)) tool(['stir', 'pour', 'cocoa', 'tea', 'tap'][e.key - 1]); else if (e.key === ' ') { if (!e.repeat) { sound.start(); app.auto_(app.tool, app.tool === 'pour' ? 2.2 : 2.6); } } else return; e.preventDefault();
});
document.addEventListener('visibilitychange', () => { if (!started) return; if (document.hidden) { app.stop(); sound.ctx?.suspend(); } else { app.start(); if (sound.on) sound.ctx?.resume(); } });
let tick = 0; app.after = (dt) => { sift = Math.max(0, sift - dt); sound.update(app.sim, dt, sift > 0, state.cup === 'glass'); if ((tick += dt) > 0.5 && !$('set').hidden) { tick = 0; $('fps').textContent = `${Math.round(app.fps)} fps`; $('temp').textContent = `${Math.round(app.sim.heat.T)} °C`; } };

function begin() { if (started || !ready) return; started = true; sound.start(); $('load').classList.add('gone'); setTimeout(() => { $('load').hidden = true; }, app.still ? 0 : 950); $('view').focus({ preventScroll: true }); app.start(); save(); }
$('go').onclick = begin;
app.load(params.get('q') || state.q, (p) => { $('bar').value = p; }).then(() => {
  liquid(state.liquid); heat(state.heat); cup(state.cup); for (const k of state.off || []) effect(k, false); if (app.still) { const c = $('fx-wind'); if (c) c.checked = false; } $('c-sound').checked = sound.on; tool('stir', true); press('s-view', 'hero'); const v = app.orbit.to.bind(app.orbit); app.orbit.to = (n, j) => { v(n, j); press('s-view', n); };
  app.stage.frame(1 / 60); ready = true; $('bar').hidden = true; $('msg').textContent = 'A cup of coffee you can stir, simulated live.'; const g = $('go'); g.hidden = false; g.focus(); if (params.has('autostart')) begin();
}).catch((e) => { if (e.code === 'float') fail('This device\'s graphics chip is missing a feature that the liquid needs (rendering to 32-bit textures).'); else if (e.code === 'webgl2') fail('This demo needs WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari.'); else { console.error(e); fail('The scene did not load. Check your connection.', true); } });

/** Hooks for automated tests. */
window.__game = { isIdle: () => ready, newGame: () => { begin(); return true; }, getState: () => ({ ready, started, tool: app.tool, tier: app.stage?.tier, liquid: state.liquid, heat: state.heat, cup: state.cup, creamMl: app.sim?.creamMl, time: app.sim?.clock, tempC: app.sim?.heat.T, activity: app.sim?.activity, effects: { ...app.stage?.on }, shaderError: app.stage?.shaderError || null, settings: { ...state } }),
  setState: (s) => { if (s.settings) { if ('sound' in s.settings) { state.sound = s.settings.sound; sound.set(state.sound); $('c-sound').checked = state.sound; } if (s.settings.quality) app.setTier(s.settings.quality); save(); } if (s.liquid) liquid(s.liquid); if (s.heat) heat(s.heat); if (s.cup) cup(s.cup); },
  act: (n, ...a) => ({ tool, liquid, heat, cup, effect, fresh, photo, view: (v) => app.orbit.to(v, true), use: (t, s) => app.auto_(t, s ?? 2), nudge: (x = 0.10, z = 0) => app.sim.bump(x, z), stir: (x, z) => app.sim.stirTo(x, z), rest: () => app.sim.stirEnd(), pour: (x, z, on) => app.sim.pourAt(x, z, on), lose: () => app.stage.renderer.getContext().getExtension('WEBGL_lose_context').loseContext() })[n](...a),
  pause: () => { app.paused = true; }, resume: () => { app.paused = false; }, step: (n = 60) => { for (let i = 0; i < n; i++) { app.sim.each = app.keyStir; app.sim.step(); app.stage.time += 1 / 60; } app.stage.frame(0, false); }, shot };
