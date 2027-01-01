# Sources and licenses

## Pictures and textures (CC0, polyhaven.com)

| Asset | Used for |
|---|---|
| Photo Studio Loft Hall (`photo_studio_loft_hall`) | Room light, reflections, background |
| Black Walnut Veneer 01 (`black_walnut_veneer_01`) | Table color, roughness and normals |
| Rough Linen (`rough_linen`) | Napkin color, roughness and normals |

Resized, recoloured and recompressed by `tools/prep-assets.py`.

## Sounds (CC0, bigsoundbank.com, recorded by Joseph Sardin)

| Recording | Used for |
|---|---|
| "Spoon into a mug of coffee" (no. 0410) | Eleven single taps: the rod on the cup, the cup on its saucer, the rod laid down |
| "Drops of water #1" (no. 1384) | Four single drops: a drop that falls into the drink |

Cut and resampled by `art-src/sound/cut.py`. All other sound is made in `src/audio.js`.

## Code

| Source | License | Use |
|---|---|---|
| three.js 0.186.1 | MIT | Rendering library, bundled in `vendor/` |
| Rust standard library, with its allocator `dlmalloc-rs` | MIT or Apache-2.0 | Compiled into `art/drops.wasm` |
| esbuild | MIT | Build only |
| Playwright | Apache-2.0 | Tests only |
| "Hash without Sine" by David Hoskins | MIT | Noise hash in `src/render/lit.js` |

## Methods from published work (formulas only, own code)

- Ghost-fluid pressure at a free surface (Gibou, Fedkiw and others), geometric multigrid with Chebyshev smoothing, incremental pressure correction for honey (Goda 1979), with the whole stress at its free surface, Boussinesq buoyancy, MacCormack advection
- Gravity-capillary waves and their damping (Lamb, Hydrodynamics)
- Surface tension of coffee on new and on rested surfaces: our estimate between published bubble-pressure measurements of cold brew (65-70 mN/m at 0.1 s, about 60 at 1 s) and values near 50 for rested brewed coffee; milk and cream 42-53 mN/m at 20 C
- How weight, thickness and surface tension change with warmth: water after Kell 1975 and Vogel; milk and cream after Bakshi and Smith 1984; honey: our fit to published viscosities between 5 and 80 C
- The groove a rod leaves in honey: compared with our own runs of Basilisk (basilisk.fr, GPL). Only numbers from those runs were used; none of its code is in this repository
- Coiling of a honey rope (Ribe 2004); films left on a rod that is pulled out (Landau, Levich and Derjaguin; White and Tallmadge for the thick ones)
- Steam: fog from mixing damp and dry air with the heat it releases (Magnus' formula), vorticity confinement (Fedkiw, Stam and Jensen 2001), speeds checked against Cai and others 2021
- Trembling of a hand (Elble and Koller 1990)
- Flux-limited diffusion (Levermore and Pomraning 1981) for light in cloudy drinks
- Rayleigh-Plateau breakup of a jet; Minnaert's pitch of a bubble (1933)
- Floating bubbles that pull together through the dents they make (Vella and Mahadevan 2005)
- Coffee absorption: Yeager and others 2022. Whole milk (the Milk drink) and half-and-half (what the jug pours): scattering by fat content after Aernouts and others 2015 and Frisvad and others 2007, absorption after Jensen and others 2001. Honey: our estimate of an amber one, tied to published absorbances
- Ground-truth ambient occlusion and interleaved gradient noise (Jimenez and others)
- Percentage-closer soft shadows (Fernando)
- AgX tone mapping (Troy Sobotka): `art-src/blender/tone.py` samples the view in Blender and `tools/fit-tone.py` fits our own curve to those samples

## Made for this demo

All 3D shapes (`art-src/blender/build_scene.py`), baked light, the light that reaches the drink in the cup (a formula fitted to our own Cycles render), glass caustics (`tools/photons.mjs`), the trees and sky outside the window (a formula in `src/render/room.js`), the printed mark, the program that solves each drop (`tools/drop/`) and the nine drops it solved beforehand (`tools/films.mjs`, `art/jets.bin`), sounds (synthesised in `src/audio.js`) and interface icons.
