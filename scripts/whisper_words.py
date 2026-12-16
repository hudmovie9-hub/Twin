#!/usr/bin/env python3
"""Real word timings from the narration (replaces the estimated ones). Usage: python3 scripts/whisper_words.py public/legend/voice.wav out/words_whisper.json
Needs: pip install faster-whisper (downloads a small model; works on GitHub Actions and on your computer)."""
import sys, json
from faster_whisper import WhisperModel
src, dst = sys.argv[1], sys.argv[2]
segs, _ = WhisperModel('base.en', compute_type='int8').transcribe(src, word_timestamps=True, language='en')
words = [{'w': w.word.strip(), 's': round(w.start, 2), 'e': round(w.end, 2)} for s in segs for w in s.words]
json.dump(words, open(dst, 'w'), indent=1); print(len(words), 'words ->', dst)
