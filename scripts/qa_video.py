#!/usr/bin/env python3
"""QA a rendered short: finds black rectangles (camera clipping into a wall), colour domes that fill the frame (an effect on the lens),
dead-dark / blown-out frames, and measures average shot length. Usage: python3 scripts/qa_video.py out/video.mp4 [--sheet out/sheet.jpg]"""
import subprocess, sys, json, os, re, tempfile, glob
import numpy as np
from PIL import Image
def run(a): return subprocess.run(a, capture_output=True, text=True)
def main():
    if len(sys.argv) < 2: sys.exit(__doc__)
    v = sys.argv[1]; sheet = sys.argv[sys.argv.index('--sheet') + 1] if '--sheet' in sys.argv else None
    dur = float(run(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',v]).stdout.strip())
    d = tempfile.mkdtemp(); step = 0.25
    run(['ffmpeg','-v','error','-y','-i',v,'-vf',f'fps={1/step},scale=180:-1',f'{d}/f_%04d.png'])
    files = sorted(glob.glob(f'{d}/f_*.png')); issues = []; lum = []
    for i, f in enumerate(files):
        t = i * step; a = np.asarray(Image.open(f).convert('RGB')).astype(int); h, w, _ = a.shape
        mx = a.max(2); black = mx <= 2; fb = black.mean(); lum.append(a.mean())
        if fb > 0.04:
            ys, xs = np.where(black); bb = (xs.max()-xs.min()+1)*(ys.max()-ys.min()+1)
            if black.sum()/bb > 0.9 and bb > 0.04*h*w: issues.append((t, 'BLACK RECTANGLE', f'{fb*100:.0f}% of the frame is pure black and rectangular (camera inside a wall / missing mesh)'))
        hsv = np.asarray(Image.open(f).convert('HSV')).astype(int); H, S, V = hsv[...,0]*360/255, hsv[...,1]/255, hsv[...,2]/255
        for name, lo, hi in (('ORANGE', 10, 40), ('PURPLE', 260, 300)):
            m = (H >= lo) & (H <= hi) & (S > 0.45) & (V > 0.55)
            if m.mean() > 0.45: issues.append((t, f'{name} DOME', f'{m.mean()*100:.0f}% of the frame is one saturated colour (an effect is covering the lens)'))
        if a.mean() < 12: issues.append((t, 'TOO DARK', f'mean brightness {a.mean():.0f}/255'))
        if a.mean() > 225: issues.append((t, 'BLOWN OUT', f'mean brightness {a.mean():.0f}/255'))
    out = run(['ffmpeg','-i',v,'-vf','select=gt(scene\\,0.25),metadata=print:file=-','-an','-f','null','-']).stdout
    cuts = len(re.findall(r'pts_time', out)) + 1; avg = dur / cuts
    # merge consecutive issues of the same kind
    merged = []
    for t, k, m in issues:
        if merged and merged[-1][1] == k and t - merged[-1][3] <= step * 1.5: merged[-1][3] = t
        else: merged.append([t, k, m, t])
    print(f'video {v}: {dur:.1f}s, ~{cuts} shots, avg shot {avg:.1f}s (reference style 3-4.5 s), mean brightness {np.mean(lum):.0f}/255')
    for t0, k, m, t1 in merged: print(f'  FLAG {t0:5.2f}-{t1+step:5.2f}s  {k}: {m}')
    if not merged: print('  no frame flags')
    if avg < 2.0: print('  NOTE: shots are shorter than the reference style (cuts every <2 s feel frantic)')
    if sheet:
        sel = files[::max(1, len(files)//30)][:30]; ims = [Image.open(f) for f in sel]; w, h = ims[0].size
        S = Image.new('RGB', (w*6, h*((len(ims)+5)//6)))
        for i, im in enumerate(ims): S.paste(im, ((i%6)*w, (i//6)*h))
        S.save(sheet, quality=80); print('contact sheet', sheet)
    sys.exit(1 if merged else 0)
main()
