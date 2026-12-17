// LEGEND v3 (multi-place): a town crowd + 3 story characters (the hero, his mom, the enemy), moved through different places of the suburb:
// aerial town, the market forecourt, the road under a giant blast, the hero's room, the crossroads, the attacked town, a front yard, the burning road.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP, RWho, RExpr} from '../../engine/chars/roblox';
import {ROOM_P} from './solids';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage { return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0}; }
const sm = (a: number, b: number, t: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** story beats (s) */
export const BEAT = {fire: 3.97, blast: 6.44, off: 9.9, enemy: 15.99, beam: 16.75, destroyed: 19.78, mom: 21.1, kneel: 22.45, butThen: 24.74, dark: 25.2, shake: 26.48, rise: 27.97, gold: 29.26, eyes: 31.13, moment: 32.66, title: 33.62};
/** where things are */
export const YARD: V3 = [-28, 0, 6.2], ROAD: V3 = [0, 0, 14.5], MARKET_Z = 19.5;
export const ENEMY0: V3 = [62, 0, 12.5];
export type Entry = {id: string; c: RobloxP; fall: number; kind: number; pw: number; crowd: boolean};
// ---------------- the crowd (fixed home places, deterministic) ----------------
type Def = {id: string; who: RWho; x: number; z: number; ry: number; kind: number; ts: number; fallT: number; expr: RExpr};
const WHO: RWho[] = ['maya', 'sam', 'nina', 'dad', 'leo', 'ollie', 'mrsgreen', 'icecream'];
const EXPR: RExpr[] = ['smile', 'grin', 'laugh', 'wow'];
const CROWD: Def[] = [];
const add = (zone: string, i: number, x: number, z: number, ry: number, ts: number) => CROWD.push({id: zone + i, who: WHO[Math.floor(rnd(CROWD.length * 3 + 1) * WHO.length)], x, z, ry, kind: CROWD.length % 4, ts,
  fallT: rnd(CROWD.length * 5 + 2) > 0.3 ? 17.1 + rnd(CROWD.length * 7) * 2.6 : 99, expr: EXPR[Math.floor(rnd(CROWD.length * 11) * 4)]});
for (let i = 0; i < 9; i++) add('n', i, -17 + i * 4.2 + (rnd(i) - 0.5) * 1.6, 4.9 + rnd(i + 20) * 2.5, (rnd(i + 40) - 0.5) * 1.0, 0.4 + rnd(i + 60) * 3.2);
for (let i = 0; i < 8; i++) add('f', i, -15 + i * 4.4 + (rnd(i + 80) - 0.5) * 1.4, 17.7 + rnd(i + 100) * 2.2, Math.PI + (rnd(i + 120) - 0.5) * 1.0, 0.5 + rnd(i + 140) * 3.2);
for (let i = 0; i < 5; i++) add('r', i, -9 + i * 5 + (rnd(i + 160) - 0.5) * 2, 9.6 + rnd(i + 180) * 5, rnd(i + 200) * 6.28, 0.7 + rnd(i + 220) * 3.0);
for (let i = 0; i < 8; i++) add('m', i, -10 + i * 2.8 + (rnd(i + 240) - 0.5) * 1.0, 21.7 + rnd(i + 260) * 1.9, Math.PI + (rnd(i + 280) - 0.5) * 0.9, BEAT.fire + rnd(i + 300) * 1.6);
const up = (k: number, y = 1.32): RobloxP['hands'] => ({r: {at: [-0.3, y, 0.42]}, k});
const both = (k: number): RobloxP['hands'] => ({r: {at: [-0.3, 1.62, 0.3]}, l: {at: [0.3, 1.62, 0.3]}, k});
const LOOKHANDS: RobloxP['hands'] = {l: {at: [0.21, 1.02, 0.22], palm: [-0.25, -0.2, -1], fingers: [-0.1, 1, 0.25], elbow: [0.4, -1, -0.1]},
  r: {at: [-0.21, 1.02, 0.22], palm: [0.25, -0.2, -1], fingers: [0.1, 1, 0.25], elbow: [-0.4, -1, -0.1]}};
export const fallOf = (t0: number, t: number) => sm(t0, t0 + 0.35, t);
export function ENTRIES(f: number): Entry[] {
  const t = f / 30, idle = {stride: 0, blink: true, t}, out: Entry[] = [];
  // ---- the crowd: shows its power until 9.9, panics at the beam, falls ----
  for (const d of CROWD) {
    const pw = sm(d.ts, d.ts + 0.45, t) * (1 - sm(BEAT.off, BEAT.off + 0.6, t)), pan = sm(BEAT.beam, BEAT.beam + 0.35, t);
    const hands = t < BEAT.off + 0.7 ? up(pw, 1.2 + 0.25 * rnd(d.kind + d.ts)) : both(pan);
    out.push({id: d.id, crowd: true, kind: d.kind, pw, fall: fallOf(d.fallT, t),
      c: {who: d.who, p: [d.x, 0, d.z], ry: d.ry, expr: pan > 0.5 ? 'scared' : d.expr, hands, ...idle}});
  }
  // ---- the three featured power users in the market (close-ups), they start at the words ----
  const fe = (a: number) => sm(a, a + 0.45, t) * (1 - sm(BEAT.off, BEAT.off + 0.6, t));
  const sc = sm(BEAT.beam, BEAT.beam + 0.35, t);
  out.push({id: 'maya', crowd: false, kind: 0, pw: fe(BEAT.fire), fall: fallOf(18.3, t), c: {who: 'maya', p: [-3.2, 0, MARKET_Z], ry: Math.PI - 0.2, expr: sc > 0.5 ? 'scared' : t > BEAT.fire ? 'grin' : 'smile', hands: t < BEAT.off + 0.7 ? up(fe(BEAT.fire)) : both(sc), ...idle}});
  out.push({id: 'sam', crowd: false, kind: 1, pw: fe(5.3), fall: fallOf(18.5, t), c: {who: 'sam', p: [-0.4, 0, MARKET_Z + 0.15], ry: Math.PI, expr: sc > 0.5 ? 'scared' : t > 5.3 ? 'angry' : 'smile', hands: t < BEAT.off + 0.7 ? up(fe(5.3), 1.5) : both(sc), ...idle}});
  out.push({id: 'nina', crowd: false, kind: 2, pw: fe(5.62), fall: fallOf(18.7, t), c: {who: 'nina', p: [2.4, 0, MARKET_Z], ry: Math.PI + 0.2, expr: sc > 0.5 ? 'scared' : t > 5.62 ? 'wow' : 'smile',
    hands: t < BEAT.off + 0.7 ? {r: {at: [-0.3, 1.32, 0.42]}, l: {at: [0.3, 1.32, 0.42]}, k: fe(5.62)} : both(sc), ...idle}});
  // ---- the hero ----
  const rx = ROOM_P[0], rz = ROOM_P[2];
  const gold = t >= BEAT.gold;
  if (t < BEAT.off) {   // NEW: planted in the hook: the one boy with no power, standing still among the crowd that sparks around him
    out.push({id: 'hero', crowd: false, kind: 0, pw: 0, fall: 0, c: {who: 'kid', p: [-4, 0, 5.9], ry: 0.15, expr: t < 2 ? 'neutral' : t < 5 ? 'sad' : t < 8.5 ? 'worried' : 'sad', ...idle}});
  } else if (t >= BEAT.off && t < BEAT.enemy) {   // in his room: looks out, then at his empty hands, a gold spark
    const hands = (t > 10.4 && t < BEAT.enemy) ? {...LOOKHANDS, k: sm(10.4, 11.1, t) * (1 - sm(BEAT.enemy - 0.4, BEAT.enemy, t))} : undefined;
    out.push({id: 'hero', crowd: false, kind: 0, pw: 0, fall: 0, c: {who: 'kid', p: [rx - 4.6, 0, rz - 1.8], ry: 0, expr: t < 10.4 ? 'neutral' : t < 12.6 ? 'sad' : t < 14.2 ? 'worried' : t < 15.0 ? 'wow' : t < 15.55 ? 'smile' : 'scared', nod: 0.55 * sm(10.4, 11.1, t) * (1 - sm(13.6, 14.4, t)), hands, ...idle}});
  } else if (t >= BEAT.destroyed && t < BEAT.dark) {   // the yard: beside his mother, then bowed over her
    const bow = sm(22.3, 22.8, t) * (1 - sm(BEAT.butThen, 26.0, t));
    out.push({id: 'hero', crowd: false, kind: 0, pw: 0, fall: 0, c: {who: 'kid', p: [YARD[0] - 1.3, 0, YARD[2]], ry: Math.PI / 2 - 0.4 * (1 - sm(22.3, 22.9, t)), expr: t < BEAT.mom ? 'scared' : t < BEAT.mom + 0.9 ? 'wow' : t < BEAT.butThen ? 'sad' : 'sleep', nod: 0.7 * bow, lean: 0.55 * bow, armBend: 0.5 * bow, ...idle}});
  } else if (t >= BEAT.dark) {   // the burning road: he rises, turns gold, floats
    const lift = t >= BEAT.moment ? 0.35 * sm(BEAT.moment, BEAT.title + 0.4, t) : 0;
    out.push({id: 'hero', crowd: false, kind: 0, pw: 0, fall: 0, c: {who: gold ? 'kidgold' : 'kid', p: [ROAD[0], lift, ROAD[2]], ry: Math.PI, expr: t < BEAT.shake ? 'sleep' : t < BEAT.rise ? 'worried' : t < BEAT.moment ? 'angry' : t < BEAT.title ? 'wow' : 'grin', ...idle}});
  }
  // ---- his mom: the yard, killed at 21.1 ----
  if (t >= BEAT.destroyed && t < BEAT.dark) out.push({id: 'mom', crowd: false, kind: 0, pw: 0, fall: fallOf(BEAT.mom + 0.15, t), c: {who: 'mom', p: YARD, ry: Math.PI / 2, expr: t < BEAT.mom ? 'worried' : 'sad', ...idle}});
  // ---- the enemy: at the far crossroads, walks toward the town, fires ----
  if (t > 15.4) { const ex = ENEMY0[0] - 6 * sm(15.6, 17.6, t) - 10 * sm(18.4, 20.5, t); const wk = (ENEMY0[0] - ex) / 0.7;
    out.push({id: 'enemy', crowd: false, kind: 0, pw: 0, fall: 0, c: {who: 'enemy', p: [ex, 0, ENEMY0[2]], ry: -Math.PI / 2, walk: wk, stepLen: 0.7, stride: (t < 17.6 || (t > 18.4 && t < 20.5)) ? 1.1 : 0, expr: 'angry', blink: true, t,
      hands: t > BEAT.beam - 0.3 ? {r: {at: [-0.3, 1.45, 0.6]}, k: sm(BEAT.beam - 0.3, BEAT.beam + 0.2, t)} : undefined}}); }
  return out;
}
export const GAP = (f: number) => 3;
