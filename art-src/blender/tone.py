"""Samples Blender's own AgX view (grey ramp, then random colours) so tools/fit-tone.py can fit the shader's tone curve to it."""
import PyOpenColorIO as O, bpy, os, sys, json, random
c = O.Config.CreateFromFile(os.path.join(bpy.utils.resource_path('LOCAL'), 'datafiles', 'colormanagement', 'config.ocio')); p = c.getProcessor(O.DisplayViewTransform(src='Linear Rec.709', display='sRGB', view='AgX')).getDefaultCPUProcessor()
random.seed(4); grey = [[2 ** (-12 + 20 * i / 240)] * 3 for i in range(241)]; cols = []
for _ in range(6000): e = random.uniform(-8, 4); s = random.uniform(0, 1) ** 1.5; cols.append([2 ** e * (1 - s * random.random()) for _ in range(3)])
json.dump([[v, list(p.applyRGB(v))] for v in grey + cols], open(sys.argv[sys.argv.index('--') + 1], 'w'))
