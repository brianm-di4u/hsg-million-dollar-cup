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

- Boussinesq approximation, Chebyshev semi-iteration, MacCormack advection
- Rayleigh-Plateau breakup of a jet; Minnaert's pitch of a bubble (1933)
- Kubelka-Munk mixing for the colour of cream in coffee
- Ground-truth ambient occlusion and interleaved gradient noise (Jimenez and others)
- Percentage-closer soft shadows (Fernando)
- AgX tone mapping (Troy Sobotka): `art-src/blender/tone.py` samples the view in Blender and `tools/fit-tone.py` fits our own curve to those samples

## Made for this demo

All 3D shapes (`art-src/blender/build_scene.py`), baked light, glass caustics (`tools/photons.mjs`), the printed mark, sounds (synthesised in `src/audio.js`) and interface icons.
