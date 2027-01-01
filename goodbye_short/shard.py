"""Render one share of the beats: python blender_short/shard.py <index> <count>"""
import glob, importlib.util, os, subprocess, sys
from PIL import Image
idx, count = int(sys.argv[1]), int(sys.argv[2])
E = os.path.abspath("engine"); clip = E + "/bounce/clips/goodbye"
spec = importlib.util.spec_from_file_location("story", clip + "/story.py")
story = importlib.util.module_from_spec(spec); spec.loader.exec_module(story)
size = {i: (lambda f: f[1] - f[0])(story.frames_of(s[1], s[2])) for i, s in enumerate(story.SEGMENTS)}
bins = [[0, []] for _ in range(count)]
for i in sorted(size, key=lambda i: -size[i]):           # longest first into the lightest share
    b = min(bins); b[0] += size[i]; b[1].append(i)
total, segs = bins[idx]
if os.environ.get("BEATS"):
    segs = [int(x) for x in os.environ["BEATS"].split(",")]; total = sum(size[i] for i in segs)
print("share", idx, "beats", sorted(segs), "frames", total, flush=True)
for i in sorted(segs):
    out = "%s/segs/%d" % (clip, i)
    r = subprocess.run([sys.executable, E + "/bounce/run.py", clip + "/story.py", "--fps", str(story.FPS),
                        "--res", os.environ.get("RES", "1080x1920"), "--samples", os.environ.get("SAMPLES", "12"),
                        "--quality", "preview", "--sheet-only", "--out", out],
                       env=dict(os.environ, SEG=str(i)), capture_output=True, text=True)
    frames = glob.glob(out + "/frames/*.png")
    if "done ->" not in r.stdout or len(frames) != size[i]:
        print(r.stdout[-3000:], r.stderr[-3000:]); sys.exit("beat %d failed (%d of %d frames)" % (i, len(frames), size[i]))
    for f in frames:                                     # JPEG inside the same name: a tenth of the upload
        Image.open(f).convert("RGB").save(f, "JPEG", quality=95)
    print("beat", i, "done", flush=True)
