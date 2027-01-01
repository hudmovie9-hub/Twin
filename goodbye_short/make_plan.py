"""Writes plan.json, timings.json, cards.json and script.txt for "Never Say Goodbye" Part 1.
python make_plan.py <words.json> <script.txt> <clip dir>"""
import json, re, sys
norm = lambda w: re.sub(r"[^a-z0-9']", "", w.lower())
al = json.load(open(sys.argv[1]))
script = open(sys.argv[2], encoding="utf8").read().split()
words, times, k = [], [], 0
for w in script:
    n = 3 if w.startswith("11:59") else 1          # aligned as "eleven fifty nine"
    words.append(w); times.append([al[k]["s"], al[k + n - 1]["e"]]); k += n
assert k == len(al), (k, len(al))
VOICE_END = times[-1][1]
DUR = round(VOICE_END + 1.4, 2)

def do(who, verb, at=0, **kw): return dict(who=who, do=verb, at=at, **kw)
def face(who, f, at=0): return do(who, "face", at, face=f)
def shot(on, sz="medium", h="chest", az=0, at=0, amt=0.25, **kw):
    return dict(on=on, size=sz, height=h, az=az, at=at, amount=amt, **kw)
B = []
def beat(first, st, place, acts=(), shots=None, **kw):
    b = dict(first=first, set=st, place=place, do=list(acts), shots=shots, life=kw.pop("life", [0, 0]))
    b.update(kw); B.append(b)
NIA = 0.74                                          # the little sister
def nia(**kw):
    kw.setdefault("sizes", {"nia": NIA}); return kw
def thread(who="leo"): return do(who, "hold", 0, item="thread", arm="down")
def arm_out(who="leo"): return do(who, "pose", 0, pose={"rarm.swing": 88, "rarm.raise": -32}, keep=True)

beat("In this town,", "school_front", {"nora": [-2.2, 0.6, 20], "red": [2.0, 0.6, -20]},
     [face("red", "happy"), do("red", "wave", 0), face("nora", "happy"), do("red", "vanish", "w5"), face("nora", "shock", "w6")],
     [shot(["nora", "red"], "medium", "chest", 0, amt=0.35), shot(["nora", "red"], "close", "chest", -8, at="w5-0.3", amt=0.3)], life=[2, 1])
beat("At midnight,", "bedroom", {"red": [0.4, -1.5, 0]}, [face("red", "worried"), do("red", "look", "w1", turn=30), do("red", "vanish", "w4-0.1")],
     [shot("red", "medium", "chest", 0, amt=0.3)], look="night")
beat("And everyone forgets", "school_front", {"nora": [-2.2, 0.6, 20]}, [face("nora", "neutral"), do("nora", "look", "w2", turn=35), do("nora", "pose", "w5", pose="shrug")],
     [shot("nora", "medium", "chest", -15, amt=0.35)], life=[2, 1])
beat("So nobody here", "school_front", {"nora": [-4.0, 0.4, 20], "ben": [0, 0.9, 0], "milo": [4.0, 0.4, -20]},
     [face("nora", "worried"), face("ben", "worried"), face("milo", "worried")], [shot(["nora", "ben", "milo"], "wide", "chest", 0)], life=[3, 1])
beat("Our bus driver", "school_front", {"bus": [0, 0.8, 0]}, [face("bus", "happy"), do("bus", "wave", "w4")],
     [shot("bus", "medium", "chest", 12, amt=0.4)], bus="w0", life=[1, 0])
beat("My teacher just", "school_hall", {"teacher": [0, 0.5, 0]}, [face("teacher", "neutral"), do("teacher", "walk", "w3", to=[5, 4.5])],
     [shot("teacher", "wide", "chest", 0, amt=0.3)])
beat("The radio cuts", "dining_room", {"dad": [3.4, -9.6, -10]}, [face("dad", "happy"), face("dad", "worried", "w4")],
     [shot("prop:radio", "medium", "high", 0, amt=0.45), shot("dad", "medium", "chest", -10, at="w4")],
     props=[dict(prop="radio", pos=[0, -5.4, 3.05])])
beat("I'm the kid", "bedroom", {"leo": [0, 0, 0]}, [face("leo", "neutral"), do("leo", "pose", "w3", pose="shrug")],
     [shot("leo", "medium", "chest", 0, amt=0.4)])
beat("My little sister", "bedroom", {"leo": [-2.0, 0, -22], "nia": [1.9, 0.4, 22]}, [face("leo", "happy"), face("nia", "smug"), do("nia", "hop", "w3")],
     [shot(["leo", "nia"], "medium", "chest", 0), shot("nia", "close", "chest", -10, at="w4")], **nia())
beat("Every night,", "bedroom", {"leo": [-2.1, -0.5, -32], "nia": [1.9, -0.3, 32]},
     [face("leo", "happy"), face("nia", "happy"), thread(), arm_out(), do("nia", "pose", 0, pose="hold_forward", keep=True), do("nia", "nod", "w5")],
     [shot(["leo", "nia"], "medium", "chest", 0, amt=0.35), shot("leo", "close", "chest", 25, at="w5", amt=0.4)], look="night", **nia())
beat("\"So you don't", "bedroom", {"nia": [0.4, -0.5, 0]}, [face("nia", "happy")], [shot("nia", "close", "chest", 0, amt=0.4)], look="night", **nia())
beat("Until one morning,", "bedroom_empty", {"leo": [-4.6, -1.0, 25]}, [face("leo", "neutral"), face("leo", "shock", "w5"), do("leo", "look", "w4", turn=-60, nod=15)],
     [shot("leo", "wide", "high", -25, amt=0.3)])
beat("Not empty.", "bedroom_empty", {"leo": [-8.6, -2.5, 0]}, [face("leo", "shock")], [shot("leo", "wide", "high", 0, amt=0.15), shot("leo", "close", "chest", 10, at="w2", amt=0.4)])
beat("Her shoes", "bedroom_empty", {"leo": [-2.0, -1.0, 10]}, [face("leo", "worried"), do("leo", "look", "w1", turn=25, nod=25)],
     [shot("leo", "medium", "chest", -20)])
beat("Her cup", "dining_room", {"leo": [-2.2, -1.2, 25]}, [face("leo", "worried"), do("leo", "look", "w0", turn=-25, nod=20)],
     [shot("leo", "close", "chest", 10)])
BRK = {"leo": [-3.6, -0.6, -25], "mom": [0.4, -1.4, 0], "dad": [4.8, -0.8, 10]}
beat("At breakfast,", "dining_room", BRK, [face("leo", "worried"), face("mom", "happy"), face("dad", "happy"), do("leo", "point", "w3", xy=[0.6, -1.4])],
     [shot(["leo", "mom", "dad"], "wide", "chest", 0), shot("leo", "close", "chest", 10, at="w4")])
beat("Mom smiled", "dining_room", BRK, [face("mom", "happy"), face("leo", "shock")], [shot("mom", "close", "chest", -8, amt=0.5)])
beat("Dad didn't", "dining_room", BRK, [face("dad", "neutral"), do("dad", "pose", "w1", pose="shrug")], [shot("dad", "medium", "chest", 8)])
PHOTO = [dict(prop="family_photo", name="photo", pos=[0, -3.0, 0])]
beat("In our family", "dining_room", {"leo": [-5.2, -0.5, 60]}, [face("leo", "sad")],
     [shot("prop:photo", "wide", "chest", 0, amt=0.2)], props=PHOTO)
beat("holding nobody's", "dining_room", {"leo": [-5.2, -0.5, 60]}, [face("leo", "sad")],
     [shot("prop:photo", "medium", "chest", 0, amt=0.4)], props=PHOTO)
beat("But the red", "dining_room", {"leo": [0, -0.6, 0]}, [face("leo", "sad"), thread(), arm_out(), face("leo", "shock", "w5")],
     [shot("leo", "medium", "chest", 35, amt=0.35), shot("leo", "close", "chest", 20, at="w5", amt=0.4)])
beat("I remembered", "dining_room", {"leo": [0, -0.6, 0]}, [face("leo", "cry"), thread()], [shot("leo", "close", "chest", -8, amt=0.45)])
beat("And that meant", "bedroom", {"leo": [0, -1.0, 0]}, [face("leo", "worried"), thread(), face("leo", "shock", "w4")],
     [shot("leo", "medium", "chest", 0, amt=0.45, punch="w5")], look="night")
def night(first, acts, shots, **kw):
    beat(first, "bedroom", {"leo": [0.3, -1.0, 0]}, [thread()] + list(acts), shots, look="night", **kw)
def phone(): return [do("leo", "hold", 0, item="phone"), do("leo", "pose", 0, pose={"rarm.swing": 82, "rarm.raise": -10, "head.nod": 14}, keep=True)]
night("Then I saw", phone() + [face("leo", "neutral")], [shot("leo", "medium", "chest", 20)])
night("One voice message,", phone() + [face("leo", "worried")], [shot("leo", "close", "high", 20, amt=0.35), shot("leo", "medium", "chest", -15, at="w3")])
night("I pressed play.", phone() + [face("leo", "worried"), do("leo", "nod", "w1")], [shot("leo", "close", "chest", 0)])
night("Someone was crying.", phone() + [face("leo", "sad")], [shot("leo", "medium", "chest", -20)])
night("Then they whispered,", phone() + [face("leo", "worried"), face("leo", "shock", "w3")], [shot("leo", "close", "chest", -6, amt=0.5)])
night("It was my", phone() + [face("leo", "shock")], [shot("leo", "xclose", "chest", 0, amt=0.4, punch="w3")])
night("I don't remember", [face("leo", "cry"), do("leo", "pose", 0, pose="hands_on_head", keep=True)], [shot("leo", "medium", "high", 0, amt=0.35)])
night("My phone buzzed", phone() + [face("leo", "worried"), face("leo", "shock", "w8")],
      [shot("leo", "medium", "chest", 15), shot("leo", "close", "chest", -10, at="w4")])
night("\"Stop remembering", phone() + [face("leo", "cry")], [shot("leo", "close", "chest", 8, amt=0.45)])
beat("\"He can hear", "bedroom", {"leo": [1.6, 0.5, 0]}, [thread(), face("leo", "shock")] + phone(),
     [shot(["leo", "prop:him"], "medium", "chest", 0, amt=0.35)], look="night", props=[dict(prop="watcher", name="him", pos=[-2.4, -5.5, 0])])

starts, k = [], 0
for b in B:
    f = [norm(x) for x in b.pop("first").split()]
    while [norm(x) for x in words[k:k + len(f)]] != f: k += 1
    starts.append(k); k += 1
assert starts[0] == 0
for i, b in enumerate(B):
    b["text"] = " ".join(words[starts[i]:(starts[i + 1] if i + 1 < len(B) else len(words))])
    if not b.get("shots"): b.pop("shots", None)
cast = dict(leo="jax", nia="zoe", mom="mom", dad="dad", teacher="teacher", bus="fogg", nora="nora", red="red", ben="ben", milo="milo")

def when(phrase):
    f = [norm(x) for x in phrase.split()]
    for i in range(len(words)):
        if [norm(x) for x in words[i:i + len(f)]] == f: return times[i][0]
    raise KeyError(phrase)
cards = [[when("In this town,"), when("At midnight,"), "NEVER SAY GOODBYE\nPART 1", "card"],
         [when("sent at"), when("I pressed"), "11:59 PM\nVOICE MESSAGE", "card"],
         [when("\"Goodbye, Nia.\""), when("It was my"), "\"GOODBYE, NIA.\"", "card"],
         [when("From Nia."), when("\"Stop remembering"), "NEW MESSAGE: NIA", "card"],
         [when("\"Stop remembering"), when("\"He can"), "NIA: STOP\nREMEMBERING ME.", "card"],
         [when("\"He can"), VOICE_END + 0.25, "NIA: HE CAN\nHEAR YOU.", "card"],
         [VOICE_END + 0.25, DUR, "PART 2?", "end"]]
out = sys.argv[3]
json.dump(dict(cast=cast, beats=B), open(out + "/plan.json", "w"), indent=1)
json.dump(dict(words=words, times=times, duration=DUR), open(out + "/timings.json", "w"))
json.dump(cards, open(out + "/cards.json", "w"))
open(out + "/script.txt", "w").write(" ".join(words))
print(len(B), "beats,", DUR, "s")
