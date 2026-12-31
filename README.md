# Million-Dollar Cup

A cup of coffee you can stir, pour into and look at from any side, simulated live in the browser. By Hot Springs Games.

The name refers to the Navier-Stokes equations, which describe how fluids move and are the subject of a well-known million-dollar mathematics prize. This demo solves them **numerically and approximately**. It proves nothing about the prize problem.

## Run it

```
npm run setup     # packages, test harness, Chromium
npm run build     # writes index.html, assets/ and vendor/
npm test          # build, physics tests, browser tests
```

`npm start` serves it at http://127.0.0.1:8765/. It makes no requests to other sites. It needs WebGL 2.

Edit `src/` and `art/`, never the built files.

## What is simulated

| Part | Method | Where |
|---|---|---|
| Drink in depth | 3D incompressible Navier-Stokes with buoyancy (Boussinesq) on a staggered grid: MacCormack advection, Chebyshev-accelerated pressure solve, implicit viscosity for honey | `src/physics/volume3d.js` |
| Surface currents | 2D flow at higher resolution, tied to the top of the 3D volume; carries the cream film, foam and cocoa | `src/physics/surface2d.js` |
| Waves and sloshing | Exact modes of a round basin (Bessel functions) with gravity, surface tension and damping | `src/physics/surface-modes.js`, `surface-gpu.js` |
| Pouring | A falling jet that thins, necks and breaks into drops by the Rayleigh-Plateau rule | `src/physics/pour.js` |
| Cooling | Lumped heat loss, which drives the steam and the cream's buoyancy | `src/physics/heat.js` |

Approximations worth knowing: the surface and the volume are linked models, not one free-surface solver. The liquid level stays put when you pour cream. Splash droplets are ballistic particles.

`tests-node/` checks slosh frequency, ripple speed, vortex dip and the pour against theory. `tests/bench/volume.mjs` measures the 3D solver on a GPU. `tests/bench/endurance.mjs` stirs hard for ten simulated minutes and then times every quality level. `tests/bench/pairs.mjs` draws each effect on and off.

Phones and laptops run the lighter levels, at uneven speed, on chips whose shader maths may be slightly less exact. `tests/bench/weak.mjs` imitates that on a desktop: slow frames, missing float targets and inexact division. `tests/bench/android.mjs <avd name>` plays the demo by touch in Chrome on an Android emulator. Neither replaces trying a real device.

## Rendering

three.js on WebGL 2. The room is one CC0 photograph used for light, reflections and background. Indirect light is baked in Blender Cycles; sun, shadows, liquid and glass are live. The Effects panel switches each technique on and off.

Quality levels are in `src/render/quality.js`. Auto starts from a guess and steps down if frames run slow. The drink carries over when the level changes, and it keeps time down to about 7 frames a second.

## Art pipeline

Only needed to change the model, the bakes or the textures.

```
tools/blender.sh model bake ref          # Blender 5.3 through BLENDER_BIN
node tools/photons.mjs                   # light focused by the glass
python -I tools/prep-assets.py <sources> art-src/blender/cache art
"$BLENDER_BIN" -b --python art-src/blender/tone.py -- art-src/blender/cache/agx.json
python tools/fit-tone.py                 # fits the tone curve to those samples
```

## Paths outside this repo

The art tools read the CC0 sources listed in `SAMPLES.md` from `CUP_SOURCES`, or from `../../reference/million-dollar-cup` when it is unset. Building and testing need nothing outside this repo.

## Origin

This grew out of commit `b38c412` of an unpublished Hot Springs Games prototype. The solvers were rewritten for a cup of true size, and the scene, renderer and interface are new.

MIT license. See `LICENSE` and `SAMPLES.md`.
