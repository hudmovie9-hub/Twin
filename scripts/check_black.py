#!/usr/bin/env python3
"""Find 'black box' render glitches: a big, pure-black, rectangular area in a single frame.
usage: check_black.py video.mp4   -> prints bad frame numbers; exit code 1 if any."""
import subprocess, sys, numpy as np
W, H = 108, 192
p = subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-vf', f'scale={W}:{H}:flags=area,format=gray', '-f', 'rawvideo', '-'], capture_output=True)
d = np.frombuffer(p.stdout, dtype=np.uint8).reshape(-1, H, W)
def erode(m):
    e = m.copy(); e[1:] &= m[:-1]; e[:-1] &= m[1:]; e[:, 1:] &= m[:, :-1]; e[:, :-1] &= m[:, 1:]; return e
bad = []
for i, f in enumerate(d):
    m = f <= 3
    if m.mean() < 0.05: continue
    e = erode(erode(m))                      # thin black text outlines disappear, a solid box stays
    if e.sum() < 0.04 * W * H: continue
    ys, xs = np.where(e)
    box = (ys.max() - ys.min() + 1) * (xs.max() - xs.min() + 1)
    if e.sum() / box > 0.9: bad.append(i)
print('BAD_FRAMES', bad)
sys.exit(1 if bad else 0)
