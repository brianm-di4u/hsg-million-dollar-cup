# Sources and licenses

## Pictures and textures (CC0, polyhaven.com)

| Asset | Used for |
|---|---|
| Photo Studio Loft Hall (`photo_studio_loft_hall`) | Room light, reflections, background |
| Black Walnut Veneer 01 (`black_walnut_veneer_01`) | Table color, roughness and normals |
| Rough Linen (`rough_linen`) | Napkin color, roughness and normals |

Resized, recoloured and recompressed by `tools/prep-assets.py`.

## Code

| Source | License | Use |
|---|---|---|
| three.js 0.186.1 | MIT | Rendering library, bundled in `vendor/` |
| esbuild | MIT | Build only |
| Playwright | Apache-2.0 | Tests only |
| "Hash without Sine" by David Hoskins | MIT | Noise hash in `src/render/lit.js` |

## Methods from published work (formulas only, own code)

- Ghost-fluid pressure at a free surface (Gibou, Fedkiw and others), geometric multigrid with Chebyshev smoothing, Boussinesq buoyancy, MacCormack advection
- Gravity-capillary waves and their damping (Lamb, Hydrodynamics)
- Flux-limited diffusion (Levermore and Pomraning 1981) for light in cloudy drinks
- Rayleigh-Plateau breakup of a jet; Minnaert's pitch of a bubble (1933)
- Floating grains that pull together through the dents they make (Vella and Mahadevan 2005)
- Coffee absorption: Yeager and others 2022. Cream: scattering by fat content after Aernouts and others 2015 and Frisvad and others 2007, absorption after Jensen and others 2001. Cocoa: Narasimhan and others 2006, darkened. Tea and honey: our estimates, tied to published absorbances
- Ground-truth ambient occlusion and interleaved gradient noise (Jimenez and others)
- Percentage-closer soft shadows (Fernando)
- AgX tone mapping (Troy Sobotka): `art-src/blender/tone.py` samples the view in Blender and `tools/fit-tone.py` fits our own curve to those samples

## Made for this demo

All 3D shapes (`art-src/blender/build_scene.py`), baked light, the light that reaches the drink in the cup (a formula fitted to our own Cycles render), glass caustics (`tools/photons.mjs`), the trees and sky outside the window (a formula in `src/render/room.js`), the printed mark, the table of drop impacts (`tools/drop/`), sounds (synthesised in `src/audio.js`) and interface icons.
