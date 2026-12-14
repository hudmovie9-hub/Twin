// 05 DON'T BEAT YOUR TWIN: every key is its own take (a hard cut). The sub-shots (name_2, name_3) are listed in timeline.ts.
// Reference (R6Rants) cuts about every 0.8-2 s; ours are 1.5-3 s because each cut also changes what the picture proves.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, WORDS} from './timeline';
import {PL, PL2, CAGE_X, CAGE_Z, MIRROR, CAKE_TABLE, MILO_AT, TWIN_END, TWIN_OUT} from './layout';
export const PROPS: Props = {};
const cl = (x: string) => x.toLowerCase().replace(/[^a-z0-9']/g, '');
/** start time (s) of the n-th occurrence of a word */
export const TW = (w: string, n = 1) => { let k = 0; for (const x of WORDS) if (cl(x[0]) === cl(w) && ++k === n) return x[1]; throw new Error('word ' + w + '#' + n); };
const [px] = PL, [qx] = PL2;
const cx = (i: number) => px + CAGE_X[i];
type S = Parameters<typeof K>;
const T1 = (name: string, sub: string, size: S[2], az: number, el: number, fov: number, o: S[6] = {}, why = ''): Take =>
  ({name, why, keys: [K(R[name], [sub], size, az, el, fov, {track: 2, smooth: 2, ...o})]});
export const TAKES: Take[] = [
  T1('birthday', `pos:${CAKE_TABLE[0]},0.92,${CAKE_TABLE[2]},0.3`, 'CU', -18, 14, 38, {push: 1.08}, 'HOOK: the cake with 13 candles'),
  T1('birthday_2', `pos:${MIRROR[0]},1.15,${MIRROR[2]},0.6`, 'MS', 8, -2, 46, {push: 1.07}, 'the mirror starts to ripple red'),
  T1('price', 'pos:0.2,1.25,8.9,0.55', 'MS', 14, 6, 38, {push: 1.06}, 'the prize: a glowing fist'),
  T1('price_2', `pos:${cx(1)},2.05,${CAGE_Z + 0.15},0.45`, 'CU', 6, -4, 36, {push: 1.1}, 'the price: a caged monster'),
  T1('powers', 'pos:0,1.7,8.9,2.5', 'FS', 14, 4, 42, {push: 1.05}, 'Jax lifts a car'),
  T1('powers_2', 'pos:0.2,1.0,8.9,0.8', 'MS', -20, 2, 36, {push: 1.08}, 'Jax, closer'),
  T1('powers_3', 'pos:1.0,0.9,7.4,2.0', 'FS', 6, 2, 42, {}, 'Priya outruns the bus'),
  T1('knock', `pos:${cx(1)},1.7,${CAGE_Z + 0.2},3.4`, 'WS', 22, 6, 40, {push: 1.04}, 'night: the caged kids rattle the bars'),
  T1('knock_2', `pos:${cx(1)},2.0,${CAGE_Z + 0.2},0.6`, 'CU', -12, -2, 36, {push: 1.1}, 'Knock x3 close'),
  T1('knock_3', `pos:${cx(2)},2.0,${CAGE_Z + 0.2},0.6`, 'CU', 12, -2, 36, {push: 1.14}, 'beat: red eyes in the dark'),
  T1('rule', `pos:${px},5.2,1.7,2.8`, 'WS', 0, -10, 44, {push: 1.12}, 'the rule is a sign'),
  T1('rule_2', `pos:${px},1.6,0.5,1.6`, 'MS', 0, -4, 46, {push: 1.05}, 'the door under the sign'),
  T1('milo', 'pos:0,1.15,9.2,0.42', 'MS', -10, 4, 46, {push: 1.06}, 'Milo, the weakest kid'),
  T1('milo_2', 'pos:0,0.95,9.7,0.25', 'CU', 12, 22, 40, {push: 1.08}, 'the jar will not open'),
  T1('grandpa', 'pos:0.3,1.15,9.2,0.42', 'MS', -14, 2, 50, {push: 1.05}, 'Grandpa plants the line'),
  T1('grandpa_2', 'pos:0.27,1.15,9.2,0.3', 'CU', -28, 4, 46, {push: 1.1}, 'his hand on my shoulder'),
  T1('midnight', 'pos:-2.0,0.8,8.28,0.22', 'CU', 40, 8, 38, {push: 1.05}, 'midnight on the clock'),
  T1('midnight_2', `pos:${MIRROR[0]},1.15,${MIRROR[2]},0.5`, 'MS', -12, 0, 50, {push: 1.12}, 'the mirror cracks'),
  T1('twin', `pos:${MIRROR[0]},1.0,${MIRROR[2] + 0.5},0.5`, 'MS', -14, -2, 48, {push: 1.04}, 'the glass explodes, the twin steps out'),
  T1('twin_2', `pos:${TWIN_OUT[0]},0.95,${TWIN_OUT[2]},0.5`, 'MS', 8, 1, 42, {push: 1.1}, 'same face, no fear'),
  T1('twin_3', 'pos:0.5,1.0,8.6,0.5', 'MS', -10, 1, 46, {push: 1.14}, 'he charged'),
  T1('sorry', 'pos:-0.45,1.0,9.3,0.5', 'MS', 0, 3, 56, {push: 1.04}, 'two-shot in profile'),
  T1('sorry_2', `pos:${MILO_AT[0]},1.3,${MILO_AT[2]},0.22`, 'CU', 60, 4, 36, {push: 1.08}, 'I covered my face'),
  T1('fists', `pos:${TWIN_END[0]},1.35,${TWIN_END[2]},0.24`, 'CU', 0, 2, 36, {push: 1.06}, 'the twin says sorry; the red eyes go out'),
  T1('fists_2', `pos:${TWIN_END[0]},0.8,${TWIN_END[2]},0.4`, 'MS', 0, 8, 50, {push: 1.04}, 'his fists drop'),
  T1('copy', `pos:${px},1.0,9.0,1.0`, 'MS', 24, 4, 42, {push: 1.05}, 'flashback: Jax hit first'),
  T1('copy_2', `pos:${px + 0.4},1.1,9.0,0.8`, 'MS', -20, 0, 40, {push: 1.1}, 'his twin hit back harder'),
  T1('dawn', `pos:${px},1.0,1.6,2.2`, 'WS', 4, 4, 42, {push: 1.06}, 'dawn: the doors open'),
  T1('dawn_2', `pos:${px},1.1,5.0,3.0`, 'WS', 8, 6, 44, {push: 1.04}, 'the whole town waiting, kids from behind'),
  T1('reflect', `pos:${qx + 0.7},1.1,0.2,1.2`, 'MS', 20, 3, 40, {push: 1.04}, 'Mom waves; her reflection waves'),
  T1('reflect_2', `pos:${qx + 0.7},1.35,-1.3,0.35`, 'CU', 28, 1, 36, {push: 1.08}, 'the reflection'),
  T1('reflect_3', `pos:${qx + 0.7},1.1,0.2,1.2`, 'MS', 14, 3, 40, {push: 1.1}, 'it moved late'),
  T1('cage', `pos:${cx(1)},1.8,${CAGE_Z + 0.1},1.5`, 'MS', 14, 0, 38, {push: 1.06}, 'Mom never won'),
  T1('cage_2', `pos:${cx(1)},2.15,${CAGE_Z + 0.1},0.38`, 'CU', 4, -3, 34, {push: 1.12}, "Mom's eyes"),
  T1('noreflect', `pos:${qx - 2.4},1.1,1.6,1.2`, 'MS', 6, 2, 40, {move: 'arc', dur: 1.8, push: 1.02}, 'adults with no reflection'),
  T1('noreflect_2', `pos:${qx + 2.4},1.1,1.6,1.2`, 'MS', -8, 2, 40, {}, 'adults with no reflection'),
  T1('end', `pos:${px},0.75,6.2,1.5`, 'MS', -8, 6, 38, {push: 1.06}, 'two kids against the town'),
  T1('end_2', `pos:${px},0.7,6.3,0.6`, 'CU', 14, 10, 40, {push: 1.08}, 'their joined hands'),
];
export const KICKS: Kick[] = [{t: 31.58, a: 0.5, z: 0.12}, {t: 33.85, a: 0.4, z: 0.1}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: 31.58, a: 0.9}, {t: 41.69, a: 0.7}, {t: 42.45, a: 0.5}, {t: 42.75, a: 0.7}];
