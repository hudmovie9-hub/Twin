"""STONEFALL: a short wordless fight, built on the SoovWrld kit (code MIT, world and faces CC BY 4.0, by SoovWrld).
Both fighters are new. python fight.py SHOT[,SHOT]|all|list [size%] [samples] [first] [last] [every] [folder]"""
import sys, os, math
sys.path.insert(0, os.environ.get('KIT', os.path.dirname(os.path.abspath(__file__))))
import numpy as np, bpy
import reel
from reel import *
SHOTS.clear()

# ------------------------------------------------------------------ the fighters
class Hero(Body):
    def __init__(s, name='Kai'):
        super().__init__(name)
        J_ = paint(name+'Jacket', '1753b8', .45, cloth=.9, weave=.35, coat=.15); W = paint(name+'White', 'f2f4fa', .5, cloth=.3)
        K = paint(name+'Skin', 'e0ac86', .5, grime=.05); P = paint(name+'Pants', '1a1c28', .7, cloth=.8, weave=.4)
        R = paint(name+'Red', 'd3121f', .6, cloth=.7, weave=.4); B = paint(name+'Boot', '23140f', .45, grime=.2)
        X = paint(name+'Hair', 'e9f0ff', .35, coat=.3, grime=.04)
        s.add('chest', rbox((.60, .33, .44), .065, (0, 0, 1.045), 4, top=.98), J_, 'Chest'); s.add('waist', rbox((.55, .30, .28), .05, (0, 0, .78), 4), J_, 'Hips')
        s.add('belt', rbox((.57, .32, .08), .02, (0, 0, .67)), R, 'Hips'); s.add('zip', rbox((.06, .03, .46), .01, (0, -.168, 1.02)), W, 'Chest')
        for x in (1, -1): s.add('stripe', rbox((.04, .345, .30), .01, (x*.285, 0, 1.09)), W, 'Chest')
        s.add('scarf', tube(np.stack([.22*np.cos(np.linspace(0, 6.4, 30)), .02+.19*np.sin(np.linspace(0, 6.4, 30)), np.full(30, 1.27)], -1), np.full(30, .06), 12), R, 'Chest')
        s.limbs(J_, P, K, B, W, cuff=W); s.head(K)
        h = np.array(J['Head']) + HC; s.joint('Hair', 'Head', (0, 0, 1.60))
        s.add('cap', blob(HR*1.08, HE, 16, 44, lat=(30, 90), c=h), X, 'Hair')
        rng = np.random.default_rng(4)
        for el, n, ln in ((38, 12, .22), (58, 9, .27), (78, 5, .30)):
            for az in np.linspace(0, 360, n, endpoint=False):
                a, e = math.radians(az + rng.uniform(-12, 12)), math.radians(el); d = np.array([math.cos(e)*math.sin(a), -math.cos(e)*math.cos(a), math.sin(e)])
                p0 = h + d*HR*1.0; front = d[1] < -.25
                p1 = p0 + d*ln*.55 + [0, .05, .05]; p2 = p0 + d*ln*(.8 if front else 1.15) + [0, .16, .06]
                s.add('spike', tube(np.array([p0, p1, p2]), [.075, .05, .004], 8), X, 'Hair')
        s.add('band', tube(np.stack([HR[0]*1.09*spow(np.cos(np.linspace(0, 2*np.pi, 60)), HE[1]), HR[1]*1.09*spow(np.sin(np.linspace(0, 2*np.pi, 60)), HE[1]), np.full(60, .135)], -1) + np.array(J['Head']) + HC, np.full(60, .028), 8, cap=False), R, 'Head')
        for x, dz in ((.07, 0), (-.07, -.05)):
            s.add('tail', tube(np.array([h+[x*.5, .25, .135], h+[x*1.5, .45, .11+dz], h+[x*2.6, .66, .15+dz]]), [.035, .04, .012], 8, flat=.35), R, 'Hair')
        # glowing fists and aura, switched on by glow()
        s.glowm = shell_mat(name+'Aura', '36d6ff', 3.2, 1.8); s.fx = []
        for d, x in (('L', 1), ('R', -1)):
            W_ = np.array(J[f'{d}_Wrist']); o = s.add('aura'+d, blob((.17, .17, .20), (1, 1), 20, 28, c=W_+[0, -.01, -.11]), s.glowm, f'{d}_Wrist'); glowing(o); s.fx.append(o)
    def glow(s, sh, t0=0.):
        sh.tick(lambda t: [setattr(o, 'hide_render', t < t0) for o in s.fx])
    def off(s):
        for o in s.fx: o.hide_render = True

class Brute(Body):
    """A walking pile of dark rock with green light inside."""
    def __init__(s, name='Brute'):
        super().__init__(name)
        A = paint(name+'Rock', '3b3a40', .85, bump=.9, bscale=5, grime=.55); B = paint(name+'Rock2', '56505a', .9, bump=.9, bscale=7, grime=.5)
        G = light_mat(name+'Glow', '7dff4a', 9.); s.eye = G
        def R(n, size, c, m, b, **k): s.add(n, rbox(size, k.pop('r', .05), c, 2, **k), m, b)
        R('chest', (.86, .52, .52), (0, 0, 1.08), A, 'Chest', top=1.14, r=.10); R('core', (.18, .06, .20), (0, -.27, 1.08), G, 'Chest', ry=45)
        R('crack', (.30, .03, .028), (.17, -.275, .97), G, 'Chest', ry=-28, r=.008); R('crack2', (.26, .03, .025), (-.17, -.275, 1.19), G, 'Chest', ry=-35, r=.008)
        R('waist', (.62, .38, .30), (0, 0, .76), B, 'Hips'); R('hump', (.66, .30, .30), (0, .22, 1.26), B, 'Chest', r=.10)
        for d, x in (('L', 1), ('R', -1)):
            Sh, E, Wr = (np.array(J[f'{d}_{b}']) for b in ('Shoulder', 'Elbow', 'Wrist'))
            R('boulder', (.46, .46, .38), Sh+[x*.11, 0, .05], B, f'{d}_Shoulder', r=.13, ry=x*18); R('up', (.26, .28, .34), Sh+[x*.06, 0, -.16], A, f'{d}_Shoulder')
            R('fore', (.36, .38, .34), E+[x*.07, 0, -.10], B, f'{d}_Elbow', r=.08); R('fist', (.44, .44, .38), Wr+[x*.08, 0, -.12], A, f'{d}_Wrist', r=.11)
            R('fglow', (.28, .03, .03), Wr+[x*.08, -.225, -.10], G, f'{d}_Wrist', r=.008)
            H, K, An = (np.array(J[f'{d}_{b}']) for b in ('Hip', 'Knee', 'Ankle'))
            R('thigh', (.30, .34, .36), H+[x*.04, 0, -.12], A, f'{d}_Hip'); R('shin', (.34, .38, .34), K+[x*.04, 0, -.12], B, f'{d}_Knee'); R('foot', (.38, .50, .18), An+[x*.04, -.07, .01], A, f'{d}_Ankle')
        h = np.array(J['Head']) + np.array([0, -.08, .13])
        R('head', (.42, .40, .34), h, A, 'Head', r=.09); R('brow', (.48, .14, .09), h+[0, -.18, .09], B, 'Head', r=.03)
        for x in (1, -1):
            R('eye', (.11, .03, .045), h+[x*.10, -.205, .015], G, 'Head', r=.01, ry=x*-16)
            s.add('horn', tube(np.array([h+[x*.17, 0, .12], h+[x*.33, -.02, .24], h+[x*.34, -.10, .42]]), [.07, .045, .004], 8), B, 'Head')
        R('jaw', (.34, .12, .10), h+[0, -.15, -.13], B, 'Head'); R('mouth', (.22, .03, .03), h+[0, -.21, -.09], G, 'Head', r=.008)

# ------------------------------------------------------------------ poses
def P(**k):
    d = dict(k); return d
def guard(t):
    b = math.sin(t*5); return P(drop=(0, 0, -.09+.012*b), Chest=(12, 0, -14), Head=(4, 0, 10), L_Hip=(34, -6, 0), L_Knee=(-38, 0, 0), R_Hip=(-16, 8, 0), R_Knee=(-26, 0, 0),
                                L_Shoulder=(52, -14, 0), L_Elbow=(96, 0, 0), R_Shoulder=(20, 22, 0), R_Elbow=(112, 0, 0), **FIST('L'), **FIST('R'))
def windup(): return P(drop=(0, 0, -.12), Chest=(6, 0, -40), Head=(6, 0, 30), L_Hip=(42, -6, 0), L_Knee=(-48, 0, 0), R_Hip=(-30, 8, 0), R_Knee=(-22, 0, 0), L_Shoulder=(78, -10, 0), L_Elbow=(40, 0, 0), R_Shoulder=(-55, 28, 0), R_Elbow=(105, 0, 0), **FIST('L'), **FIST('R'))
def punch(): return P(drop=(0, 0, -.13), Chest=(20, 0, 34), Head=(-4, 0, -24), L_Hip=(52, -6, 0), L_Knee=(-50, 0, 0), R_Hip=(-42, 8, 0), R_Knee=(-12, 0, 0), L_Shoulder=(-30, -34, 0), L_Elbow=(80, 0, 0), R_Shoulder=(98, 4, 0), R_Elbow=(2, 0, 0), **FIST('L'), **FIST('R'))
def duck(): return P(drop=(0, 0, -.34), Chest=(42, 0, -10), Head=(-34, 0, 6), L_Hip=(82, -10, 0), L_Knee=(-100, 0, 0), R_Hip=(-6, 12, 0), R_Knee=(-88, 0, 0), L_Shoulder=(30, -40, 0), L_Elbow=(60, 0, 0), R_Shoulder=(-40, 36, 0), R_Elbow=(70, 0, 0), **FIST('L'), **FIST('R'))
def hurt(): return P(Chest=(-26, 0, 8), Head=(-24, 0, 0), L_Hip=(58, -14, 0), R_Hip=(30, 14, 0), L_Knee=(-40, 0, 0), R_Knee=(-70, 0, 0), L_Shoulder=(70, -62, 0), R_Shoulder=(56, 66, 0), L_Elbow=(30, 0, 0), R_Elbow=(24, 0, 0))
def run_(t, lean=30):
    a = 6.2832*3.1*t; q = math.sin(a); c = math.cos(a)
    return P(drop=(0, 0, -.08+.06*abs(c)), Chest=(lean, 0, -10*q), Head=(-lean*.7, 0, 0), L_Hip=(62*q+14, 0, 0), R_Hip=(-62*q+14, 0, 0), L_Knee=(-85*max(0, c)-10, 0, 0), R_Knee=(-85*max(0, -c)-10, 0, 0),
             L_Shoulder=(-70*q-10, -14, 0), R_Shoulder=(70*q-10, 14, 0), L_Elbow=(85, 0, 0), R_Elbow=(85, 0, 0), **FIST('L'), **FIST('R'))
def mix(a, b, u):
    out_ = {}
    for k in set(a) | set(b):
        x = a.get(k, (0, 0, 0)); y = b.get(k, (0, 0, 0)); out_[k] = tuple(lerp(float(p), float(q), u) for p, q in zip(x, y))
    return out_
def big(d, at, turn, scale=1.45): d['_at'] = at; d['_turn'] = turn; d['scale'] = scale; return d
def put(d, at, turn): d['_at'] = at; d['_turn'] = turn; return d

# ------------------------------------------------------------------ effects
def debris(sh, name, c, t0, n=140, speed=(3, 9), up=(2, 8), size=(.04, .15), color='8a7260', seed=3, glow=0.):
    r = np.random.default_rng(seed); a = r.uniform(0, 6.283, n); v = r.uniform(*speed, n); V_ = np.stack([v*np.cos(a), v*np.sin(a)*.7, r.uniform(*up, n)], -1); z = r.uniform(*size, n)
    m = light_mat(name+'M', color, glow) if glow else paint(name+'M', color, .8, grime=.4)
    sw = Swarm(name, n, CUBE, m); ax = r.normal(size=(n, 3)); w = r.uniform(3, 14, n); C = np.array(c, float)
    def go(t):
        u = t - t0
        if u < 0: sw.at(np.tile(C, (n, 1)), z*0, quats(ax, w*0)); return
        p = C + V_*u*.8 + np.array([0, 0, -9.8])*.5*u*u*.75; low = p[:, 2] < .05; p[low, 2] = .05
        vel = V_ + np.array([0, 0, -7.4])*u; vel[low] = 0; sw.at(p, z*(1 if not glow else max(0, 1-u*1.1)), quats(ax, w*np.minimum(u, .8)), vel=vel)
    sh.tick(go)
def flashlamp(sh, at, t0, color='bfeaff', power=900., fall=6.):
    L = lamp('flash', at, color, 0., .4); sh.tick(lambda t: setattr(L.data, 'energy', 0. if t < t0 else power*math.exp(-fall*(t-t0))))
def shock(sh, at, t0, color='36d6ff', speed=13., fade=2.6):
    S_ = Shock(at, color)
    for f in sh.frames():
        u = sh.t(f) - t0; on = u >= 0 and u < .55
        S_.put(sh.R, f, .15 + speed*.7*u if on else 0., 1. if on else 0.); S_.power(f, .55*math.exp(-fade*2.2*u) if on else 0.)
def shaker(path, hits, amt=.22):
    def q(t, k):
        r = path(t, k); at, to = V(r[0]), V(r[1]); j = sum(jolt(t-h, 5.5, 11)*amt for h in hits if t >= h)
        d = V((j*.6, 0, j)); return (at+d, to+d*.6) + tuple(r[2:])
    return q
def town(mood='doom', az=140, el=22):
    if mood == 'doom': doom((0, 1, .4), az=az, el=el, pw=3.4)
    elif mood == 'storm': storm((0, 1, .45), .0, az=az, el=el, pw=3.0)
    else: gold(az, el)
    return Town(desk=False, grass=True)
def embers(sh, n=130, color=('ff9a3c', 'ffd27a', 'ff5a24'), box=((-6, 6), (-5, 6), (0, 6))):
    petals(sh, n, box, (.5, -.2, .55), size=(.018, .045), color=color)
def fill(cx, power=120., color='ffd9c0'): area('Fill', (cx-1.5, -5.5, 3.2), (cx, 0, 1.2), 2.4, color, power)

# ------------------------------------------------------------------ the shots
@shot(1.7)
def f01(sh):                                                    # the brute drops out of the sky
    town('doom'); sky(sh, 2.); B = Brute(); land = .55
    def bp(t, k):
        if t < land: u = t/land; return big(hurt(), (0, 0, lerp(9, 0, u*u)), 0)
        u = ss(t, land+.15, 1.45); d = mix(duck(), P(Chest=(6, 0, 0), L_Shoulder=(8, -22, 0), R_Shoulder=(8, 22, 0), L_Elbow=(26, 0, 0), R_Elbow=(26, 0, 0)), u); return big(d, (0, 0, 0), 0)
    sh.play(B, bp); ringdust(sh, 'rd', 120, (0, 0), 9., land, 1.0, 1.4, (.5, 1.4)); debris(sh, 'db', (0, 0, .2), land, 180); shock(sh, (0, 0, .3), land, '7dff4a', 11.); embers(sh); fill(0, 160, 'ffc0a0')
    sh.shot(shaker(lambda t, k: ((.8-.4*k, -6.0+.8*ss(k), .6), (0, 0, lerp(2.1, 1.7, ss(k)))), [land], .34), 30, .008)
@shot(1.4)
def f02(sh):                                                    # the hero answers
    town('storm', 130, 30); h = Hero()
    sh.play(h, lambda t, k: put(mix(P(Head=(18, 0, 0), L_Shoulder=(0, -12, 0), R_Shoulder=(0, 12, 0), L_Elbow=(20, 0, 0), R_Elbow=(20, 0, 0), **FIST('L', .3), **FIST('R', .3)), guard(t), ss(t, .45, .8)), (0, 0, 0), 12))
    h.face(0, 'shut', 'line'); h.face(18, 'mad', 'grit'); h.glow(sh, .65); flashlamp(sh, (0, -.8, 1.0), .65, '60d8ff', 120, 1.2); embers(sh, 70, ('36d6ff', 'bff4ff', '2a7bff'), ((-2, 2), (-2, 2), (0, 3))); fill(0, 60, 'cfe0ff')
    sh.shot(lambda t, k: ((lerp(-.55, -.25, k), lerp(-3.0, -2.25, ss(k)), lerp(1.15, 1.35, k)), (0, 0, 1.28)), 48, .006, lambda t: (0, -.2, 1.4), 2.2)
@shot(1.2)
def f03(sh):                                                    # the brute roars
    town('doom', 210, 18); B = Brute()
    def bp(t, k):
        u = out(t, .1, .45); s_ = math.sin(t*46)*2.5*ss(t, .3, .45)
        return big(P(Chest=(lerp(20, -14, u)+s_*.4, 0, 0), Head=(lerp(18, -18, u)+s_, 0, 0), drop=(0, 0, -.08), L_Hip=(8, -14, 0), R_Hip=(8, 14, 0), L_Knee=(-18, 0, 0), R_Knee=(-18, 0, 0),
                     L_Shoulder=(lerp(20, 30, u), lerp(-14, -78, u), 0), R_Shoulder=(lerp(20, 30, u), lerp(14, 78, u), 0), L_Elbow=(lerp(30, 70, u), 0, 0), R_Elbow=(lerp(30, 70, u), 0, 0)), (0, 0, 0), 0)
    sh.play(B, bp); sh.value(B.eye.node_tree.nodes['POWER'].outputs[0], lambda t: 9 + 14*ss(t, .25, .45)); shock(sh, (0, 0, .2), .32, '7dff4a', 9.); debris(sh, 'db', (0, -.3, .05), .32, 80, (2, 5), (1, 4)); embers(sh); fill(0, 130, 'ffc0a0')
    sh.shot(shaker(lambda t, k: ((-1.1+.4*k, -4.6+.5*k, .55), (0, 0, 2.05), -4), [.32], .2), 32, .012)
@shot(1.4)
def f04(sh):                                                    # the charge
    town('gold', 120, 20); h = Hero(); B = Brute(); hx = lambda t: -4.4 + 2.9*t; bx = lambda t: 4.8 - 2.5*t
    sh.play(h, lambda t, k: put(run_(t, 36), (hx(t), 0, 0), 90)); sh.play(B, lambda t, k: big(run_(t*.62, 22), (bx(t), .1, 0), -90)); h.face(0, 'mad', 'scream'); h.glow(sh)
    for nm, fx_, v_ in (('a', hx, -1), ('b', bx, 1)):
        tt = np.linspace(0, 1.4, 60); p = np.stack([fx_(tt) + v_*.2, np.zeros(60), np.full(60, .12)], -1); D = Dust(nm, p, np.random.default_rng(2).uniform(-.5, .5, (60, 3)) + [v_*.8, 0, .5], tt, .8, .35, mat=puff_mat(nm+'M', 'f2d2a4', .4, .15)); sh.tick(lambda t, D=D: D.at(t, sh.cam))
    fill(0, 170); embers(sh, 60)
    sh.shot(lambda t, k: ((hx(t)-2.7, lerp(-1.7, -1.4, k), lerp(2.2, 1.9, k)), (lerp(hx(t), bx(t), .55), 0, 1.5)), 32, .009)
@shot(1.3)
def f05(sh):                                                    # fist meets fist
    town('storm', 150, 25); h = Hero(); B = Brute(); hit = .3
    def hp(t, k):
        u = out(t, .08, hit, 2); push = .07*math.sin(t*40)*ss(t, hit, hit+.1); return put(mix(windup(), punch(), u), (lerp(-1.75, -1.02, u)+push*.2, 0, 0), 90)
    def bp(t, k):
        u = out(t, .08, hit, 2); push = .07*math.sin(t*40)*ss(t, hit, hit+.1); return big(mix(windup(), punch(), u), (lerp(2.25, 1.45, u)+push*.2, -.05, 0), -90)
    sh.play(h, hp); sh.play(B, bp); h.face(0, 'mad', 'grit'); h.glow(sh)
    c = (.08, -.25, 1.38); shock(sh, c, hit, 'bff4ff', 10., 2.2); debris(sh, 'sp', c, hit, 130, (3, 8), (-2, 6), (.008, .028), 'ffe6a0', 5, 30.); debris(sh, 'db', (0, 0, .1), hit, 90, (2, 6), (1, 5)); flashlamp(sh, (0, -1.0, 1.5), hit, 'cfefff', 1500, 3.5); ringdust(sh, 'rd', 60, (0, 0), 8., hit, .8, 1.2, (.4, 1.0)); fill(0, 90)
    sh.shot(shaker(lambda t, k: ((lerp(-1.5, .8, ss(k)), lerp(-8.4, -4.6, ss(t, .02, .34)), 1.0), (.05, 0, 1.45), lerp(-5, 3, k)), [hit], .22), 40, .006)
@shot(1.4)
def f06(sh):                                                    # the big swing misses
    town('doom', 160, 24); h = Hero(); B = Brute()
    def hp(t, k):
        u = ss(t, .25, .5); v = ss(t, .95, 1.2); d = mix(mix(guard(t), duck(), u), windup(), v); return put(d, (lerp(-.95, -.35, ss(t, .25, .9)), 0, 0), 90)
    def bp(t, k):
        a = windup(); a['R_Shoulder'] = (10, 100, 0); a['R_Elbow'] = (25, 0, 0); b = punch(); b['R_Shoulder'] = (80, 70, 0); b['Chest'] = (24, 0, 62)
        return big(mix(a, b, out(t, .35, .62, 2)), (1.35, 0, 0), -90)
    sh.play(h, hp); sh.play(B, bp); h.face(0, 'mad', 'line'); h.face(30, 'lock', 'grit'); h.glow(sh)
    debris(sh, 'db', (.2, -.4, 1.9), .52, 70, (2, 6), (0, 3), (.02, .07)); flashlamp(sh, (0, -1, 2.2), .5, 'a8ff80', 300, 7); embers(sh); fill(0, 150)
    sh.shot(lambda t, k: ((lerp(.5, -.6, ss(k)), lerp(-5.6, -5.0, k), lerp(1.0, .75, k)), (.15, 0, 1.3), 2), 38, .008)
@shot(1.6)
def f07(sh):                                                    # a hit that sends him flying
    town('doom', 120, 22); h = Hero(); B = Brute(); hit = .32; land = .95
    def bp(t, k): return big(mix(windup(), punch(), out(t, .06, hit, 2)), (lerp(2.6, 1.15, out(t, .06, hit)), 0, 0), -90)
    def hp(t, k):
        if t < hit: return put(guard(t), (-.7, 0, 0), 90)
        if t < land:
            u = (t-hit)/(land-hit); d = put(hurt(), (lerp(-.7, -4.6, u), 0, 1.5*math.sin(u*math.pi*.85)+.1), 90); d['_tilt'] = Q((0, 1, 0), math.radians(-70*ss(u, 0, .8))); return d
        u = out(t, land, 1.5); d = put(duck(), (lerp(-4.6, -5.5, u), 0, 0), 90); return d
    sh.play(h, hp); sh.play(B, bp); h.face(0, 'mad', 'line'); h.face(10, 'squeeze', 'scream')
    h.glow(sh); sh.tick(lambda t: [setattr(o, 'hide_render', t > hit) for o in h.fx])
    shock(sh, (-.5, -.3, 1.3), hit, '7dff4a', 9.); debris(sh, 'db', (-.5, 0, 1.2), hit, 130, (3, 8), (0, 6)); ringdust(sh, 'rd', 70, (-4.7, 0), 5., land, .3, 1.1, (.4, 1.1)); debris(sh, 'db2', (-4.7, 0, .1), land, 80, (1, 4), (1, 4)); flashlamp(sh, (-.5, -1, 1.5), hit, 'a8ff80', 900, 6); fill(-2, 220)
    def fx_at(t):                                                # where the hero is, a beat behind
        t = max(0, t-.03); u = min(max((t-hit)/(land-hit), 0), 1); w = out(t, land, 1.5)
        x = lerp(-.7, -4.6, u) - .9*w*(u >= 1); z = 1.15 + (1.5*math.sin(u*math.pi*.85)*.8 if t < land else 0)
        return x, z
    sh.shot(shaker(lambda t, k: ((lerp(.4, fx_at(t)[0]+.9, ss(t, hit, hit+.25)), lerp(-6.0, -5.4, k), 1.2), (lerp(.1, fx_at(t)[0], ss(t, hit, hit+.18)), 0, fx_at(t)[1])), [hit, land], .22), 36, .006)
@shot(1.8)
def f08(sh):                                                    # he gets up, burning blue
    town('storm', 130, 20); h = Hero()
    def hp(t, k):
        u = ss(t, .3, 1.0); v = ss(t, 1.0, 1.25); tall = P(Chest=(-10, 0, 0), Head=(-2, 0, 0), L_Hip=(6, -12, 0), R_Hip=(6, 12, 0), L_Knee=(-14, 0, 0), R_Knee=(-14, 0, 0), L_Shoulder=(8, -36, 0), R_Shoulder=(8, 36, 0), L_Elbow=(48, 0, 0), R_Elbow=(48, 0, 0), **FIST('L'), **FIST('R'))
        d = mix(mix(duck(), guard(t), u), tall, v)
        if v > .5: d['Chest'] = (-10 + math.sin(t*44)*1.2, 0, 0)
        return put(d, (0, 0, 0), 8)
    sh.play(h, hp); h.face(0, 'tired', 'wobble'); h.face(22, 'mad', 'grit'); h.face(33, 'mad', 'scream'); h.glow(sh, .55)
    shock(sh, (0, 0, .15), 1.08, '36d6ff', 10., 2.0); debris(sh, 'db', (0, 0, .05), 1.08, 120, (2, 6), (2, 7)); petals(sh, 220, ((-1.6, 1.6), (-1.4, 1.4), (0, 4)), (0, 0, 2.6), size=(.02, .06), color=('36d6ff', 'd6f8ff', '2a7bff')); flashlamp(sh, (0, -1, .6), 1.08, '60d8ff', 700, 1.4); fill(0, 70, 'cfe0ff')
    sh.shot(shaker(lambda t, k: ((lerp(.6, -.2, ss(k)), lerp(-3.6, -4.4, ss(t, .9, 1.2)), lerp(.55, .75, k)), (0, 0, lerp(.9, 1.4, ss(t, .3, 1.1)))), [1.08], .14), 34, .01)
@shot(1.2)
def f09(sh):                                                    # the leap
    town('storm', 170, 35); h = Hero()
    def hp(t, k):
        if t < .22: return put(mix(guard(t), duck(), ss(t, 0, .2)), (0, 0, 0), 20)
        u = out(t, .22, 1.2, 2); return put(mix(duck(), mix(windup(), hurt(), .15), ss(t, .22, .5)), (0, 0, 5.6*u), 20)
    sh.play(h, hp); h.face(0, 'mad', 'scream'); h.glow(sh); ringdust(sh, 'rd', 70, (0, 0), 7., .22, .4, 1.0, (.4, 1.1)); debris(sh, 'db', (0, 0, .05), .22, 110, (2, 6), (1, 5)); shock(sh, (0, 0, .1), .22, '36d6ff', 8.); embers(sh, 90, ('36d6ff', 'bff4ff', '2a7bff')); fill(0, 110, 'cfe0ff')
    sh.shot(lambda t, k: ((.7, -3.9, .3+4.2*out(t, .22, 1.2, 2)*.75), (0, 0, 1.0+5.6*out(t, .22, 1.2, 2)), -6), 30, .01)
@shot(1.0)
def f10(sh):                                                    # the dive
    town('storm', 150, 30); h = Hero(); B = Brute()
    def hp(t, k):
        u = inn(t, .12, 1.0, 2); d = punch(); d['R_Shoulder'] = (150, 6, 0); d['Chest'] = (10, 0, 20); d['Head'] = (-20, 0, -14)
        e = put(d, (lerp(-3.4, .35, u), 0, lerp(5.6, 1.9, u)), 90); e['_tilt'] = Q((0, 1, 0), math.radians(48)); return e
    sh.play(h, hp); sh.play(B, lambda t, k: big(mix(guard(t), hurt(), ss(t, .55, .95)*.6), (1.5, 0, 0), -90)); h.face(0, 'mad', 'scream'); h.glow(sh)
    tt = np.linspace(.12, 1.0, 70); u = ((tt-.12)/.88)**2; p = np.stack([lerp(-3.4, .35, u)-.2, np.zeros(70), lerp(5.6, 1.9, u)+1.1], -1); D = Dust('trail', p, np.random.default_rng(6).uniform(-.4, .4, (70, 3)), tt, .45, .22, mat=puff_mat('trailM', '6fe0ff', .7, 2.5)); sh.tick(lambda t: D.at(t, sh.cam))
    fill(0, 130, 'cfe0ff'); embers(sh, 90, ('36d6ff', 'bff4ff', '2a7bff'))
    sh.shot(lambda t, k: ((lerp(-3.4, .35, inn(t, .12, 1.0, 2))+lerp(1.6, -.4, k), -5.4, lerp(4.4, 1.5, ss(k))), (lerp(-3.4, .35, inn(t, .12, 1.0, 2))+.5, 0, lerp(5.9, 2.2, inn(t, .12, 1.0, 2))), -8), 34, .01)
@shot(1.5)
def f11(sh):                                                    # impact
    town('doom', 140, 30); h = Hero(); B = Brute(); hit = .12
    def hp(t, k):
        u = out(t, 0, hit); v = out(t, .5, 1.1); d = punch(); d['R_Shoulder'] = (lerp(140, 70, u), 4, 0)
        return put(mix(d, duck(), v), (lerp(.0, .5, u)-1.6*v, 0, lerp(1.5, .35, u)*(1-v)), 90)
    def bp(t, k):
        u = out(t, hit, .75, 2); d = big(mix(guard(t), hurt(), out(t, hit, .3)), (1.5+1.5*u, 0, 1.1*math.sin(min(u, 1)*math.pi)), -90); d['_tilt'] = Q((0, 1, 0), math.radians(82*ss(t, .2, .75))); return d
    sh.play(h, hp); sh.play(B, bp); h.face(0, 'mad', 'scream'); h.glow(sh)
    c = (1.0, -.2, 1.5); shock(sh, c, hit, '36d6ff', 16., 1.8); debris(sh, 'sp', c, hit, 170, (4, 11), (-1, 9), (.01, .035), 'bff4ff', 8, 32.); debris(sh, 'db', (1.2, 0, .1), hit, 260, (3, 11), (3, 11), (.06, .22)); ringdust(sh, 'rd', 130, (1.2, 0), 10., hit, .6, 1.5, (.6, 1.6)); flashlamp(sh, (.6, -1.2, 1.8), hit, 'cfefff', 2600, 3.0); fill(1, 120)
    sh.shot(shaker(lambda t, k: ((1.0+1.0*ss(k), lerp(-5.6, -6.8, ss(k)), .9), (lerp(.9, 2.2, ss(t, .1, .9)), 0, 1.35), lerp(4, -2, k)), [hit], .36), 34, .006)
@shot(2.4)
def f12(sh):                                                    # the rock falls apart, one stays standing
    town('gold', 125, 16); h = Hero(); B = Brute()
    def bp(t, k):
        d = big(P(Chest=(lerp(10, 44, ss(t, 0, .6)), 0, 0), Head=(lerp(8, 36, ss(t, 0, .6)), 0, 0), drop=(0, 0, -.3), L_Hip=(76, -8, 0), R_Hip=(-4, 10, 0), L_Knee=(-96, 0, 0), R_Knee=(-90, 0, 0), L_Shoulder=(20, -20, 0), R_Shoulder=(20, 20, 0)), (1.35, .5, 0), -60)
        if t > .75: d['_at'] = (1.35, .5, -40)                       # gone: only rubble is left
        return d
    sh.play(B, bp); sh.value(B.eye.node_tree.nodes['POWER'].outputs[0], lambda t: 9*(1-ss(t, .1, .7)))
    sh.play(h, lambda t, k: put(mix(guard(t), P(Chest=(2+1.5*math.sin(t*3), 0, -8), Head=(-2, 0, 10), L_Shoulder=(2, -12, 0), R_Shoulder=(2, 12, 0), L_Elbow=(16, 0, 0), R_Elbow=(16, 0, 0), L_Hip=(6, -8, 0), R_Hip=(-6, 8, 0), **FIST('L', .5), **FIST('R', .5)), ss(t, .6, 1.3)), (-1.0, -.6, 0), 35))
    h.face(0, 'tired', 'line'); h.face(45, 'cool', 'smirk'); h.off()
    debris(sh, 'rub', (1.35, .5, 1.5), .75, 260, (.4, 3.2), (-1, 3.5), (.07, .30), '4a474f', 11); ringdust(sh, 'rd', 24, (1.9, .8), 1.4, .85, .6, 1.1, (.25, .6)); debris(sh, 'soul', (1.35, .5, 1.3), .75, 90, (.5, 3), (2, 6), (.02, .05), '7dff4a', 12, 14.); embers(sh, 90); fill(-.5, 120)
    sh.shot(lambda t, k: ((lerp(-1.5, -1.1, k), lerp(-4.3, -5.8, ss(k)), lerp(.9, 1.6, ss(k))), (lerp(.1, -.35, ss(t, 1.2, 2.2)), 0, 1.25)), 36, .006)

def main():
    a = sys.argv[1:]
    if not a: print(__doc__); return
    if a[0] == 'list': print(sum(v[0] for v in SHOTS.values()), {k: v[0] for k, v in SHOTS.items()}); return
    for nm in (list(SHOTS) if a[0] == 'all' else a[0].split(',')): reel.run(nm, *(int(x) for x in a[1:6]), *(a[6:7]))
if __name__ == '__main__': main()
