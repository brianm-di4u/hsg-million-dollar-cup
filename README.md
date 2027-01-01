# Million-Dollar Cup

A cup of coffee you can stir, pour into and look at from any side, simulated live in the browser. By Hot Springs Games.

The name refers to the Navier-Stokes equations, which describe how fluids move and are the subject of a well-known million-dollar mathematics prize. This demo solves them **numerically and approximately**. It proves nothing about the prize problem.

## Run it

```
npm run setup     # packages, test harness, Chromium
npm run build     # writes index.html, assets/ and vendor/
npm test          # build, physics tests, browser tests
```

`npm start` serves it at http://127.0.0.1:8765/. It makes no requests to other sites. It needs WebGL 2 with float render targets, which nearly every phone and computer that runs WebGL 2 has.

Edit `src/` and `art/`, never the built files.

## What is simulated

| Part | Method | Where |
|---|---|---|
| Flow and surface | One 3D incompressible Navier-Stokes solve with a free surface: staggered grid in the true shape of the cup, one height per column, gravity, surface tension and contact line inside the pressure solve, geometric multigrid; honey's friction is solved together with its pressure, over coarser grids that still feel rod and wall, and what it keeps from the last step travels with the rod | `src/liquid/solver.js` |
| Waves the grid cannot carry exactly | A filter, fitted per liquid, that corrects the speed and fading of short ripples to the exact dispersion relation | `src/liquid/waves.js` |
| Drops | Every drop is solved afresh, in a background thread, with a program written in Rust (`tools/drop/`) and compiled to WebAssembly: crater, collar, jet, and the beads and bubbles that break off. It pushes on the flow with its true volume | `src/liquid/drops.js` |
| Cream in coffee, espresso in milk | A finer 3D dye grid carried by the flow with a sharpening step; cream has weight, heat has buoyancy | `src/liquid/drink.js` |
| Whatever floats | Bubbles pull the surface up around them, drift together and merge | `src/liquid/drink.js`, `src/physics/pour.js` |
| Pouring | A falling jet that thins, necks and breaks into drops by the Rayleigh-Plateau rule; it carries its momentum and volume into the drink, so the level rises | `src/physics/pour.js` |
| The jug | What is left in it stands level at any tilt, measured from the shape of the jug, so an emptier jug has to lean further | `src/physics/jug.js` |
| Cooling | Lumped heat loss, which drives the steam and the cream's buoyancy | `src/physics/heat.js` |

Approximations worth knowing: the top is one height per column, so it cannot fold over. Where a wave gets steeper than water can hold, it slides down and its motion turns into turbulence that dies away, as a breaking wave does. The liquid never moves faster than 1.6 m/s. The stream, flying drops and bubbles are shapes of their own that trade volume and momentum with the flow. The cup is about 100 cells wide, so the finest eddies are missing.

`tests-node/` checks the wave filter on every grid, the drop table, the colours and the pour. `tests/lab/run.mjs` measures the solver on a GPU against theory: slosh frequency, ripple speed and fading, the dish of a spinning drink, the bulge behind the rod, a drop, honey and the light inside a cloudy drink. `tests/lab/relax.mjs` times how a ripple in honey closes, `trough.mjs` and `rough.mjs` look at the groove behind the rod, `groove.mjs` and `vessel.mjs` print its depth in the form of a reference simulation made with Basilisk, and `ice.mjs` follows floating cubes. `tests/lab/film.mjs` films the built page, as sheets of stills or, with `video=1`, as a film at true speed with its sound. `tests/bench/endurance.mjs` stirs hard for ten simulated minutes and then times every quality level. `tests/bench/pairs.mjs` draws each effect on and off.

Phones and laptops run the lighter levels, at uneven speed, on chips whose shader maths may be slightly less exact. `tests/bench/weak.mjs` imitates that on a desktop: slow frames, no smoothing of 32-bit textures and inexact division. `tests/bench/android.mjs <avd name>` plays the demo by touch in Chrome on an Android emulator and prints what one step and one picture cost. The emulator's own frame rate wanders whatever the page does, so compare costs, not frame rates. Neither replaces trying a real device.

## Rendering

three.js on WebGL 2. Light in the drink is worked out in four bands of colour from measured absorption and scattering (`src/render/optics.js`), marched through the dye grid, and spread by a small diffusion solve whose result is corrected to match the closed formula for deep, even mixtures. The room is one CC0 photograph used for light, reflections and background. Behind the window's panes, a tree, a hedge and a brighter patch of sky are painted by a formula (`src/render/room.js`), because the photograph is blown out there and every ripple mirrors it. Reflections in the drink are blurred the way the camera's lens would blur them. The glass cup stands in front of a white card that only its near side sees, as in a product photograph. Indirect light is baked in Blender Cycles; sun, shadows, liquid and glass are live. The Effects panel switches each technique on and off.

Quality levels are in `src/render/quality.js`. Auto starts from a guess and steps down if frames run slow. The drink carries over when the level changes, and it keeps time down to about 7 frames a second on the lighter levels and 10 on the heavier ones (`src/pace.js`). On screens faster than 60 Hz the demo still draws about 60 pictures a second, because the liquid moves 60 times a second.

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
