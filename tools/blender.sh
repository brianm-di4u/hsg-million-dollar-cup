#!/usr/bin/env bash
# Runs the scene builder once per mode: tools/blender.sh <model|bake|ref[view_view]>... Needs BLENDER_BIN and the source folder (SAMPLES.md).
here="$(cd "$(dirname "$0")/.." && (pwd -W 2>/dev/null || pwd))"; src="${CUP_SOURCES:-$here/../../reference/million-dollar-cup}"
for mode in "$@"; do
  "$BLENDER_BIN" -b --factory-startup --python-exit-code 3 --python "$here/art-src/blender/build_scene.py" -- "$mode" "$src" "$here/art-src/blender/cache" 2>&1 | grep --line-buffered -vE "^(Info|Blender|Saved|Fra:|<string>|$)|DeprecationWarning"
  [ "${PIPESTATUS[0]}" = 0 ] || exit 1
done
