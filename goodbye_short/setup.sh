#!/bin/bash
# The shrink video's engine setup, plus this story's changes and files
set -euo pipefail
bash blender_short/setup.sh
python -I goodbye_short/patch_goodbye.py "$PWD/engine"
C=engine/bounce/clips/goodbye
mkdir -p $C/audio
cp goodbye_short/{plan.json,timings.json,cards.json,script.txt,story.py} $C/
ffmpeg -v error -y -i goodbye_short/voice.mp3 -af apad=pad_dur=1.6 -t 78.6 -ar 48000 -ac 1 $C/audio/vo.wav
cp public/twin/bed.mp3 $C/audio/music.mp3
