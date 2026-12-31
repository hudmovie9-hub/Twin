"""Small changes to town-story-engine: people can shrink/grow, stand on furniture, and new story props."""
import sys, os
R = sys.argv[1]

def sub(path, old, new):
    p = os.path.join(R, path)
    s = open(p, encoding="utf8").read()
    assert s.count(old) == 1, (path, old, s.count(old))
    open(p, "w", encoding="utf8").write(s.replace(old, new))

A = "bounce/core/anim.py"
sub(A, '''        return dict(loc=(x, y, z), yaw=math.radians(p["root.yaw"]), eul=eul, pose=p)''',
'''        s = self.size_at(t)
        if s != 1.0:                       # shrink toward the floor he stands on, not toward his middle
            z = p["root.z"] + s * (z - p["root.z"])
        return dict(loc=(x, y, z), yaw=math.radians(p["root.yaw"]), eul=eul, pose=p, scale=s)

    def size_at(self, t):
        """Body size (1 = normal) from size_keys [(t, value, dur)]."""
        v = 1.0
        for t0, val, dur in sorted(getattr(self, "size_keys", [])):
            if t >= t0 + dur:
                v = val
            elif t > t0:
                u = (t - t0) / dur
                return v + (val - v) * u * u * (3 - 2 * u)
            else:
                break
        return v''')
sub(A, '''        yw = w["yaw"]
        c, s_ = math.cos(yw), math.sin(yw)''', '''        k = w["scale"]
        pts = [(a * k, b * k, c_ * k) for a, b, c_ in pts]
        head = tuple(v * k for v in head)
        yw = w["yaw"]
        c, s_ = math.cos(yw), math.sin(yw)''')
sub(A, '''top=max(mx[2], hw[2] + 0.6 + hair))''', '''top=max(mx[2], hw[2] + (0.6 + hair) * k), scale=k)''')
sub(A, '''                    face=a.face_at(t), vis=a.visible_at(t))''', '''                    face=a.face_at(t), vis=a.visible_at(t))
                if w["scale"] != 1.0 or getattr(a, "size_keys", None):
                    fr["actors"][a.name]["scale"] = round(w["scale"], 4)''')

C = "bounce/camera/shots.py"
sub(C, '''        z1 = max(z1, 0.1)
        z0 = min(max(z0, 0.0), z1 - 3.2)''', '''        z1 = max(z1, 0.1)
        z0 = min(max(z0, 0.0), z1 - 3.2 * b.get("scale", 1.0))''')
sub(C, '''(h[0], h[1], h[2] + 1.2), up) for h in heads)''', '''(h[0], h[1], h[2] + 1.2 * small), up) for h in heads)''')
sub(C, '''    top_u = max(''', '''    small = min(getattr(s, "size_at", lambda _t: 1.0)(t) for s in subs)
    top_u = max(''')

sub("bounce/render/blender_render.py", '''        r.keyframe_insert("rotation_euler", frame=f)
        r.hide_render = not st.get("vis", True)''', '''        r.keyframe_insert("rotation_euler", frame=f)
        if "scale" in st:
            r.scale = (st["scale"],) * 3
            r.keyframe_insert("scale", frame=f)
        r.hide_render = not st.get("vis", True)''')

P = "bounce/tools/plan_story.py"
sub(P, '''    at = lambda v: _at(b, v, T0)  # noqa: E731
    dur = S.duration''', '''    at = lambda v: _at(b, v, T0)  # noqa: E731
    dur = S.duration
    for name, size in (b.get("sizes") or {}).items():    # "sizes": {"mia": 0.4} = that size for the whole beat
        if name in actors:
            actors[name].size_keys = [(-1.0, size, 0.001)]
    for name, h in (b.get("z") or {}).items():           # "z": {"mia": 3.05} = standing on a table
        if name in actors:
            actors[name].layers.append(lambda _a, _t, h=h: {"root.z": h})''')
sub(P, '''        a = actors[d["who"]]
        busy.add(d["who"])''', '''        a = actors[d["who"]]
        busy.add(d["who"])
        if verb == "size":                               # shrink or grow: {"do": "size", "to": 0.3, "dur": 0.4}
            if not hasattr(a, "size_keys"):
                a.size_keys = []
            a.size_keys.append((t, d["to"], d.get("dur", 0.4)))
            grow = d["to"] > a.size_at(t - 0.01)
            S.effect(t, "sparkle", pos=(a.value("root.x", t), a.value("root.y", t), 2.5 * d["to"] + d.get("fz", 0.3)),
                     n=6 if grow else 3, area=1.8 if grow else 0.8)
            S.effect(t, "sfx", name="rise" if grow else "fall", gain=0.6)
            continue''')

# story props
PI = "core/propinfo.py"
sizes = {"teapot": (6.0, 5.0, 5.0), "backpack": (3.0, 1.8, 3.0), "shoe": (2.4, 4.2, 1.6), "music_box": (2.2, 1.6, 1.8),
         "music_box_broken": (3.4, 2.4, 0.9), "magnifier": (1.4, 0.2, 2.4), "door_marks": (4.6, 0.3, 8.2),
         "pencil": (0.3, 2.2, 0.3), "glue": (0.6, 0.6, 1.3)}
sub("bounce/" + PI, '''    "finish_ribbon": dict(size=(8.4, 0.6, 4.8)),''', '''    "finish_ribbon": dict(size=(8.4, 0.6, 4.8)),
''' + "".join('    "%s": dict(size=%r%s),\n' % (k, v, ", hand=True" if k in ("magnifier", "pencil", "glue", "music_box") else "")
              for k, v in sizes.items()))
sub("bounce/render/proplib.py", '''BUILDERS = {name: fn''', '''def teapot(k):
    k.sphere(2.2, (0, 0, 2.2), "#e76f8a", scale=(1.0, 0.9, 0.85), rough=0.2)
    k.cyl(1.2, 0.35, (0, 0, 4.05), "#f4a9b8", rough=0.2)
    k.sphere(0.45, (0, 0, 4.5), "#ffd34d", rough=0.25)
    k.cyl(0.45, 2.4, (2.5, 0, 2.7), "#e76f8a", rot=(0, 52, 0), r2=0.22, rough=0.2)
    k.torus(1.1, 0.25, (-2.3, 0, 2.3), "#e76f8a", rot=(90, 0, 0), rough=0.2)


def backpack(k):
    k.box((2.8, 0.45, 2.7), (0, -0.65, 1.35), "#1f6f8b", bevel=0.2)
    k.box((0.45, 1.4, 2.0), (-1.3, 0, 1.0), "#1f6f8b", bevel=0.15)
    k.box((0.45, 1.4, 2.0), (1.3, 0, 1.0), "#1f6f8b", bevel=0.15)
    k.box((3.0, 0.4, 1.35), (0, 0.65, 0.68), "#2a93b5", bevel=0.18)
    k.box((1.8, 0.12, 0.12), (0, 0.9, 0.95), "#ffd34d")
    k.torus(0.5, 0.14, (0, -0.65, 2.85), "#14485a", rot=(90, 0, 0))


def shoe(k):
    k.box((2.4, 4.2, 0.4), (0, 0, 0.2), "#f4f4f5", bevel=0.18)
    k.box((0.4, 3.6, 0.9), (-0.95, -0.1, 0.8), "#d93a3a", bevel=0.18)
    k.box((0.4, 3.6, 0.9), (0.95, -0.1, 0.8), "#d93a3a", bevel=0.18)
    k.box((2.2, 0.45, 1.25), (0, -1.85, 1.0), "#d93a3a", bevel=0.2)
    k.box((2.2, 1.0, 0.55), (0, 1.55, 0.65), "#d93a3a", bevel=0.25)
    for i in range(3):
        k.box((1.7, 0.14, 0.12), (0, 0.45 + i * 0.3, 1.2), "#ffffff")


def music_box(k):
    k.box((2.0, 1.4, 0.9), (0, 0, 0.45), "#7a3f22", rough=0.35, bevel=0.12)
    k.box((2.1, 1.5, 0.18), (0, 0, 0.99), "#d9a441", rough=0.25, bevel=0.05)
    k.cyl(0.08, 0.6, (0, 0, 1.35), "#d9a441")
    k.sphere(0.24, (0, 0, 1.7), "#f4a9b8")


def music_box_broken(k):
    k.box((1.3, 1.3, 0.6), (-0.8, 0, 0.3), "#7a3f22", rot=(0, 0, 18), rough=0.35)
    k.box((0.9, 1.1, 0.2), (0.6, 0.3, 0.1), "#d9a441", rot=(0, 12, -35), rough=0.25)
    k.box((0.8, 0.5, 0.5), (1.1, -0.5, 0.25), "#7a3f22", rot=(0, 0, 40))
    k.sphere(0.24, (0.2, -0.8, 0.24), "#f4a9b8")
    k.cyl(0.08, 0.6, (-0.1, 0.8, 0.1), "#d9a441", rot=(90, 0, 60))


def magnifier(k):
    k.torus(0.65, 0.1, (0, 0, 1.7), "#c0c4cc", rot=(90, 0, 0), rough=0.2)
    k.cyl(0.14, 1.1, (0, 0, 0.55), "#3a2416")


def door_marks(k):
    k.box((4.6, 0.18, 8.2), (0, -0.05, 4.1), "#e8a15a", rough=0.45)
    for x in (-2.45, 2.45):
        k.box((0.3, 0.3, 8.5), (x, 0, 4.25), "#f7f2e8")
    for i, z in enumerate((2.6, 3.0, 3.35, 3.7, 4.05, 4.4)):
        k.box((1.5 if i % 2 else 1.1, 0.05, 0.08), (-1.1, 0.09, z), "#33241b", bevel=0.0)
    k.sphere(0.2, (1.75, 0.15, 3.6), "#d9a441", rough=0.25)


def pencil(k):
    k.cyl(0.14, 1.8, (0, 0, 0.15), "#ffcf33", rot=(90, 0, 0), sides=6)
    k.cyl(0.14, 0.35, (0, 1.07, 0.15), "#e7c59a", rot=(-90, 0, 0), r2=0.02)
    k.cyl(0.15, 0.25, (0, -1.02, 0.15), "#f27b9b", rot=(90, 0, 0))


def glue(k):
    k.cyl(0.3, 0.9, (0, 0, 0.45), "#f8fafc")
    k.cyl(0.31, 0.3, (0, 0, 0.45), "#f97316", bevel=0.0)
    k.cyl(0.16, 0.35, (0, 0, 1.07), "#f97316", r2=0.04)


BUILDERS = {name: fn''')
p = os.path.join(R, "bounce/render/proplib.py")
s = open(p).read()
i = s.index("BUILDERS = {name: fn")
j = s.index(" in (", i) + len(" in (")
s = s[:j] + '"%s "' % ' '.join(sizes) + s[j:]
open(p, "w").write(s)
print("patched")

# dining room: no ham (it towered over tiny Mia) and softer lights so the table is not blown out
p = os.path.join(R, "bounce/render/setlib/dining_room.py")
s = open(p).read()
i = s.index("    T.cone((0, -6.0, 3.06), 1.4"); j = s.index("    for x, c in ((-5.0", i)
s = s[:i] + s[j:]
for a, b in (('600.0, 1.0)', '260.0, 1.0)'), ('1200.0, "#ffe8cc"', '600.0, "#ffe8cc"'), ('500.0, "#ffd9a0"', '280.0, "#ffd9a0"'), ('"#ffd9a0", 1.6)', '"#ffd9a0", 1.0)')):
    assert s.count(a) == 1, a
    s = s.replace(a, b)
open(p, "w").write(s)
print("dining patched")
s = open(p).read().replace('mat("plate", "#fbfbf8"', 'mat("plate", "#d9d6cc"')
open(p, "w").write(s)

# softer colours (the default grade blew the warm rooms out) and captions below the faces
G = os.path.join(R, "bounce/tools/grade.py")
s = open(G).read()
a = '''    "vivid": dict(clarity=0.35, clarity_sigma=0.022, contrast=0.30, black=0.012, gamma=0.93, vibrance=0.55,
                  sat=1.05, warm=0.04, shadow_cool=0.0, green_damp=0.3, green_warm=0.10),'''
assert s.count(a) == 1
open(G, "w").write(s.replace(a, '''    "vivid": dict(clarity=0.25, clarity_sigma=0.022, contrast=0.18, black=0.008, gamma=1.06, vibrance=0.15,
                  sat=0.93, warm=0.0, shadow_cool=0.0, green_damp=0.3, green_warm=0.05),'''))
P = os.path.join(R, "bounce/tools/post.py")
s = open(P).read()
a = 'cap=34.0 / 540, base=0.61,'
assert s.count(a) == 1
open(P, "w").write(s.replace(a, 'cap=34.0 / 540, base=0.76,'))
print("grade and captions patched")

# tiny-Mia shots: caption above her, not on top of her
s = open(P).read()
a = "            _draw_caps(img, live, t, fps)\n"
assert s.count(a) == 1
open(P, "w").write(s.replace(a, """            STYLES["word"]["base"] = 0.33 if any(a <= t < b for a, b in [[43.371, 44.939], [64.241, 66.561], [75.528, 77.071], [77.071, 78.759]]) else 0.76
""" + a))
print("tiny captions patched")
