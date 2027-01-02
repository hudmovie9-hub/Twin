"""Join the frames: upscale, flash on the big hits, fade in and out."""
import subprocess
from PIL import Image, ImageFilter
import os
here = os.path.dirname(os.path.abspath(__file__))
SHOTS = [("f01", 51), ("f02", 42), ("f03", 36), ("f04", 42), ("f05", 39), ("f06", 42),
         ("f07", 48), ("f08", 54), ("f09", 36), ("f10", 30), ("f11", 45), ("f12", 72)]
HITS = {("f01", .55): .45, ("f03", .32): .2, ("f05", .30): .8, ("f07", .32): .7, ("f07", .95): .25,
        ("f08", 1.08): .6, ("f09", .22): .3, ("f11", .12): .95}
FPS = 30
total = sum(n for _, n in SHOTS)
start, s = {}, 0
for name, n in SHOTS:
    start[name] = s
    s += n
hits = [(start[name] + round(t * FPS), a) for (name, t), a in HITS.items()]
enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1080x1920",
                        "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "slow", "-crf", "17",
                        "-pix_fmt", "yuv420p", here + "/fight_silent.mp4"], stdin=subprocess.PIPE)
white, black = Image.new("RGB", (1080, 1920), (255, 248, 238)), Image.new("RGB", (1080, 1920))
g = 0
for name, n in SHOTS:
    for f in range(1, n + 1):
        im = Image.open("%s/out/%s_%04d.png" % (here, name, f)).convert("RGB")
        im = im.resize((1080, 1920), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.4, 60, 2))
        flash = max([a * .55 ** (g - h) for h, a in hits if 0 <= g - h < 7] or [0])
        if flash:
            im = Image.blend(im, white, flash * .75)
        dim = max(1 - g / 6, (g - (total - 14)) / 13, 0)
        if dim:
            im = Image.blend(im, black, min(dim, 1))
        enc.stdin.write(im.tobytes())
        g += 1
enc.stdin.close()
assert enc.wait() == 0
