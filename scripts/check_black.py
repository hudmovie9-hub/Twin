#!/usr/bin/env python3
"""Find 'black box' render glitches: a big, pure-black, rectangular area in a single frame.
usage: check_black.py video.mp4   -> prints bad frame numbers; exit code 1 if any."""
import subprocess, sys, numpy as np
W, H = 108, 192
p = subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-vf', f'scale={W}:{H}:flags=area,format=gray', '-f', 'rawvideo', '-'], capture_output=True)
d = np.frombuffer(p.stdout, dtype=np.uint8).reshape(-1, H, W)
bad = []
for i, f in enumerate(d):
    m = f <= 3
    if m.mean() < 0.05: continue
    ys, xs = np.where(m)
    box = (ys.max() - ys.min() + 1) * (xs.max() - xs.min() + 1)
    # the biggest black block must fill its bounding box (a rectangle, not a dark scene)
    cols = m.sum(0); rows = m.sum(1)
    bw = (cols > 0.8 * H * 0.1).sum(); bh = (rows > 0.8 * W * 0.1).sum()
    fill = m.sum() / box
    if fill > 0.93 and m.sum() > 0.05 * W * H: bad.append(i)
print('BAD_FRAMES', bad)
sys.exit(1 if bad else 0)
