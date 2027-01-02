#!/bin/bash
# Blender as a Python module plus the SoovWrld kit (CC BY 4.0) at a fixed commit
set -euo pipefail
sudo apt-get update -qq
sudo apt-get install -y -qq xvfb ffmpeg libegl1 libegl-mesa0 libgl1 libgl1-mesa-dri libxi6 libxxf86vm1 libxfixes3 libxrender1 libsm6 libxkbcommon0 >/dev/null
pip install -q bpy==5.3.1 numpy pillow opencv-python-headless scipy
git init -q kit
git -C kit fetch -q --depth 1 https://github.com/Soovier/soovwrld-ultimate-animation-kit.git ad86f81f7edd3380a3e131b1a94b8dac3e378c9a
git -C kit checkout -q FETCH_HEAD
