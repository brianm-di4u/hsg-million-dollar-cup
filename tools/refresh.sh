#!/usr/bin/env bash
# Rebuilds model, chosen bakes and references, packs them into art/, then draws the live views next to them.
# tools/refresh.sh "<blender modes>" [look arguments...]
here="$(cd "$(dirname "$0")/.." && (pwd -W 2>/dev/null || pwd))"; set -e; cd "$here"
[ -n "$1" ] && { bash tools/blender.sh $1; python -I tools/prep-assets.py "${CUP_SOURCES:-$here/../../reference/million-dollar-cup}" art-src/blender/cache art lm; cp art-src/blender/cache/scene.bin art/scene.bin; }
shift; [ $# -gt 0 ] && node tests/bench/look.mjs "$@"; exit 0
