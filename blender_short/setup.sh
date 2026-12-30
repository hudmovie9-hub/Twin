#!/bin/bash
# Fetch the engine, patch it and lay out the clip in ./engine
set -euo pipefail
sudo apt-get update -qq
sudo apt-get install -y -qq xvfb ffmpeg libegl1 libegl-mesa0 libgl1 libgl1-mesa-dri libxi6 libxxf86vm1 libxfixes3 libxrender1 libsm6 libxkbcommon0 >/dev/null
pip install -q bpy==5.1.2 numpy opencv-python-headless pillow scipy soundfile
git init -q engine
git -C engine fetch -q --depth 1 https://github.com/CocajolaOffical/town-story-engine.git 709befbdfc002d8065014fffa1e86fe174f5b930
git -C engine checkout -q FETCH_HEAD
python -I blender_short/patch.py "$PWD/engine"
cat > engine/blender_shim <<'PY'
#!/usr/bin/env python
import os, sys, runpy, bpy
a = sys.argv
if "--factory-startup" in a: bpy.ops.wm.read_factory_settings()
for i, x in enumerate(a):
    if x == "--": break
    if x in ("-P", "--python"):
        sys.path.insert(0, os.path.dirname(a[i + 1])); runpy.run_path(a[i + 1], run_name="__main__"); break
    if x == "--python-expr":
        exec(a[i + 1]); break
PY
chmod +x engine/blender_shim
printf '{"blender": "%s", "render_jobs": 1}\n' "$PWD/engine/blender_shim" > engine/settings.json
C=engine/bounce/clips/shrink
mkdir -p $C/audio
cp blender_short/{plan.json,timings.json,script.txt,story.py} $C/
ffmpeg -v error -y -i public/shrink/voice.mp3 -ar 48000 -ac 1 $C/audio/vo.wav
cp public/twin/bed.mp3 $C/audio/music.mp3
