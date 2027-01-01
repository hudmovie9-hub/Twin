"""Extra engine changes for "Never Say Goodbye" (run after blender_short/patch.py)."""
import sys, os, json
R = sys.argv[1]

def sub(path, old, new):
    p = os.path.join(R, path)
    s = open(p, encoding="utf8").read()
    assert s.count(old) == 1, (path, old, s.count(old))
    open(p, "w", encoding="utf8").write(s.replace(old, new))

# captions: one height below the faces (drop the shrink video's tiny-shot ranges)
p = os.path.join(R, "bounce/tools/post.py")
s = open(p).read()
s = "".join(l for l in s.splitlines(True) if 'STYLES["word"]["base"] =' not in l)
s = s.replace('_font_cache = {}\n', '''STYLES["card"] = dict(fonts=WORD_FONTS, cap=27.0 / 540, base=0.17, pitch=48 / 960, stroke=5.0 / 540, track=0.0,
                      wrap=0.86, color=(255, 221, 64))
STYLES["end"] = dict(fonts=WORD_FONTS, cap=40.0 / 540, base=0.27, pitch=60 / 960, stroke=6.0 / 540, track=0.0,
                     wrap=0.86, color=(232, 48, 58))
_font_cache = {}
''', 1)
open(p, "w").write(s)
sub("bounce/tools/story_render.py", "data = dict(fps=FPS, captions=caps, effects=[])",
    '''cards = os.path.join(clip, "cards.json")
if os.path.exists(cards):
    caps += json.load(open(cards, encoding="utf8"))
data = dict(fps=FPS, captions=caps, effects=[])''')

# "vanish": gone in a puff of sparkles
sub("bounce/tools/plan_story.py", '''        if verb == "size":                               #''', '''        if verb == "vanish":
            pos = (a.value("root.x", t), a.value("root.y", t))
            for z, n, area in ((1.2, 8, 1.4), (2.8, 10, 1.8), (4.4, 7, 1.4)):
                S.effect(t, "sparkle", pos=(pos[0], pos[1], z), n=n, area=area)
            S.effect(t, "sfx", name="rise", gain=0.8)
            if not hasattr(a, "size_keys"):
                a.size_keys = []
            a.size_keys.append((t, 0.002, 0.22))
            continue
        if verb == "size":                               #''')

# a bedroom with no bed in it
sub("bounce/render/sets_school.py", '''        bb = Batch("bed")
''', '''        bb = Batch("bed")
        if lk.get("nobed"):
            mark = mat("bed_mark", "#8a6a4c", 0.9)
            for k in range(9):
                for x in (-X + 0.4, -X + 6.6):
                    bb.box((x, -7.9 + k * 1.2, 0.04), (0.18, 0.7, 0.05), mark)
            for k in range(6):
                for y in (-8.3, 2.3):
                    bb.box((-X + 0.8 + k * 1.1, y, 0.04), (0.7, 0.18, 0.05), mark)
            return bb.build()
''')
open(os.path.join(R, "bounce/render/setlib/bedroom_empty.py"), "w").write('''def build(rng, lk):
    import sets_school
    sets_school.bedroom(rng, dict(lk, nobed=True))
''')
open(os.path.join(R, "bounce/render/setlib/bedroom_empty.json"), "w").write(json.dumps(dict(
    use="the bedroom after someone vanished: no bed", look="room", surface="wood", ambience=["amb_house", 34],
    stage=[-9, -8, 6, 6], lanes=[], spots=[])))
sub("bounce/render/sets.py", '"bedroom": "room",', '"bedroom": "room", "bedroom_empty": "room",')

# story props
sizes = {"thread": (1.2, 1.2, 0.3), "radio": (3.0, 1.2, 2.4), "family_photo": (6.4, 0.5, 5.0), "watcher": (3.2, 1.2, 9.0)}
extra = {"thread": ', hand=True, grip=(0.0, 0.0, -1.32), hold_rot=(0.0, 0.0, 0.0)'}
sub("bounce/core/propinfo.py", '''    "finish_ribbon": dict(size=(8.4, 0.6, 4.8)),''', '''    "finish_ribbon": dict(size=(8.4, 0.6, 4.8)),
''' + "".join('    "%s": dict(size=%r%s),\n' % (k, v, extra.get(k, "")) for k, v in sizes.items()))
p = os.path.join(R, "bounce/render/proplib.py")
s = open(p).read()
s = s.replace("BUILDERS = {name: fn", '''def thread(k):
    for y in (-0.56, 0.56):
        k.box((1.2, 0.12, 0.22), (0, y, 0), "#e11d2e", bevel=0.03, rough=0.4)
    for x in (-0.56, 0.56):
        k.box((0.12, 1.2, 0.22), (x, 0, 0), "#e11d2e", bevel=0.03, rough=0.4)
    k.box((0.09, 0.09, 0.7), (0.15, 0.66, -0.35), "#e11d2e", rot=(0, 18, 0))
    k.box((0.09, 0.09, 0.55), (-0.1, 0.66, -0.28), "#e11d2e", rot=(0, -22, 0))
    k.sphere(0.13, (0, 0.65, 0), "#e11d2e")


def radio(k):
    k.box((3.0, 1.1, 1.7), (0, 0, 0.85), "#b8543a", bevel=0.18, rough=0.35)
    k.cyl(0.55, 0.12, (-0.7, 0.58, 0.85), "#2b2b30", rot=(90, 0, 0))
    k.box((1.1, 0.1, 0.4), (0.7, 0.58, 1.15), "#f5e6b8")
    k.box((0.08, 0.05, 0.4), (0.9, 0.65, 1.15), "#d93a3a")
    for x in (0.4, 1.0):
        k.cyl(0.18, 0.2, (x, 0.6, 0.55), "#e8e2d0", rot=(90, 0, 0))
    k.box((0.08, 0.08, 1.6), (1.2, -0.3, 2.2), "#c0c4cc", rot=(0, 28, 0))


def family_photo(k):
    k.box((6.4, 0.3, 5.0), (0, 0, 2.5), "#7a4a2a", bevel=0.12, rough=0.4)
    k.box((5.8, 0.1, 4.4), (0, 0.18, 2.5), "#bfe3f5", bevel=0.0)
    k.box((5.8, 0.12, 1.0), (0, 0.19, 0.8), "#79b866", bevel=0.0)
    def person(x, h, shirt, hair, arm=0):
        k.box((0.8, 0.14, h), (x, 0.28, 0.9 + h / 2), shirt, bevel=0.04)
        k.box((0.62, 0.16, 0.62), (x, 0.3, 0.9 + h + 0.34), "#f2c9a0", bevel=0.12)
        k.box((0.72, 0.18, 0.24), (x, 0.31, 0.9 + h + 0.68), hair, bevel=0.06)
        for dx in (-0.13, 0.13):
            k.box((0.08, 0.04, 0.1), (x + dx, 0.4, 0.9 + h + 0.38), "#222222", bevel=0.0)
        k.box((0.18, 0.08, 0.05), (x, 0.4, 0.9 + h + 0.18), "#7a2e2e", bevel=0.0)
        if arm:
            k.box((0.9, 0.12, 0.22), (x + arm * 0.75, 0.3, 0.9 + h * 0.55), shirt, rot=(0, arm * 18, 0))
    person(-1.9, 1.9, "#2f7f72", "#6b4226")
    person(-0.7, 2.0, "#9aa0a8", "#a0622d")
    person(0.5, 1.4, "#2a6fdb", "#f0d060", arm=1)


def watcher(k):
    dark = "#050508"
    k.box((2.0, 1.0, 3.6), (0, 0, 4.9), dark, rough=0.95)
    for x in (-0.55, 0.55):
        k.box((0.85, 0.9, 3.2), (x, 0, 1.6), dark, rough=0.95)
    for x in (-1.45, 1.45):
        k.box((0.7, 0.8, 4.4), (x, 0, 4.4), dark, rough=0.95)
    k.box((1.5, 1.2, 1.5), (0, 0, 7.5), dark, bevel=0.35, rough=0.95)
    for x in (-0.32, 0.32):
        k.sphere(0.14, (x, 0.64, 7.6), "#ffffff", emit=6.0)


BUILDERS = {name: fn''')
i = s.index("BUILDERS = {name: fn", s.index("def watcher"))
j = s.index(" in (", i) + len(" in (")
s = s[:j] + '"%s "' % " ".join(sizes) + s[j:]
open(p, "w").write(s)
print("goodbye patch done")

# the red thread: a band measured from the arm, just above the hand
sub("bounce/render/blender_render.py", '''    if kind not in ("phone", "camera"):           # prop library item''', '''    if kind == "thread":
        c = [tuple(v) for v in arm.bound_box]
        lo = [min(p[i] for p in c) for i in range(3)]
        hi = [max(p[i] for p in c) for i in range(3)]
        cx, cy, z = (lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, lo[2] + 0.42
        w, d = hi[0] - lo[0] + 0.07, hi[1] - lo[1] + 0.07
        red = "#e11d2e"
        return [bx("thread_f", (w, 0.05, 0.12), (cx, cy + d / 2, z), red, 0.6),
                bx("thread_b", (w, 0.05, 0.12), (cx, cy - d / 2, z), red, 0.6),
                bx("thread_l", (0.05, d, 0.12), (cx - w / 2, cy, z), red, 0.6),
                bx("thread_r", (0.05, d, 0.12), (cx + w / 2, cy, z), red, 0.6),
                bx("thread_knot", (0.18, 0.12, 0.18), (cx, cy + d / 2 + 0.05, z), red, 0.6),
                bx("thread_end", (0.08, 0.07, 0.5), (cx + 0.14, cy + d / 2 + 0.05, z - 0.3), red, 0.6)]
    if kind not in ("phone", "camera"):           # prop library item''')

# a dark bedroom at night
sub("bounce/render/sets_school.py", '''    area_light((0.0, 0.0, H - 0.4), (5.0, 5.0), 900.0, "#fff1e0", shadow=True, square=True)
    area_light((7.0, -Y + 1.0, 5.6), (5.0, 4.4), 500.0, "#d9efff", shadow=False, rot=(math.radians(90), 0, 0))''',
'''    dim = lk.get("name") == "night"
    area_light((0.0, 0.0, H - 0.4), (5.0, 5.0), 230.0 if dim else 900.0, "#9db4ff" if dim else "#fff1e0", shadow=True,
               square=True)
    area_light((7.0, -Y + 1.0, 5.6), (5.0, 4.4), 260.0 if dim else 500.0, "#7f9cff" if dim else "#d9efff",
               shadow=False, rot=(math.radians(90), 0, 0))
    if dim:
        for m in bpy.data.materials:                     # the window and ceiling lamp stop glowing like noon
            if m.name.startswith(("bedroom_sky", "ceil_lamp")) and m.use_nodes:
                for n in m.node_tree.nodes:
                    if "Emission Strength" in n.inputs:
                        n.inputs["Emission Strength"].default_value *= 0.22
                    elif n.type == "EMISSION":
                        n.inputs["Strength"].default_value *= 0.22''')
