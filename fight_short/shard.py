"""Render one share of the film: python fight_short/shard.py <index> <count>. Frames are dealt out in turn."""
import os, subprocess, sys
idx, count = int(sys.argv[1]), int(sys.argv[2])
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
env = dict(os.environ, KIT=root + "/kit/kit/one_tap_aura")
shots = [("f01", 51), ("f02", 42), ("f03", 36), ("f04", 42), ("f05", 39), ("f06", 42),
         ("f07", 48), ("f08", 54), ("f09", 36), ("f10", 30), ("f11", 45), ("f12", 72)]
base = 0
for name, n in shots:
    first = (idx - base) % count + 1
    base += n
    if first > n:
        continue
    subprocess.run([sys.executable, here + "/fight.py", name, "75", "16", str(first), str(n), str(count), here + "/out"],
                   env=env, check=True, cwd=here)
    for f in range(first, n + 1, count):
        assert os.path.exists("%s/out/%s_%04d.png" % (here, name, f)), (name, f)
