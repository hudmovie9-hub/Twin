// 06 THE BLACK BUS: every shot gets a SLOW ZOOM (push > 1 = push in, push < 1 = pull out; reveals pull out). Each key is its own take (hard cut).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, WORDS} from './timeline';
import {BUS_Z, SIDEWALK_Z, QX} from './layout';
export const PROPS: Props = {};
const cl = (x: string) => x.toLowerCase().replace(/[^a-z0-9']/g, '');
/** start time (s) of the n-th occurrence of a word (optionally only after time `after`) */
export const TW = (w: string, n = 1, after = 0) => { let k = 0; for (const x of WORDS) if (x[1] >= after - 1e-6 && cl(x[0]) === cl(w) && ++k === n) return x[1]; throw new Error('word ' + w + '#' + n); };
type S = Parameters<typeof K>;
const T1 = (name: string, sub: string, size: S[2], az: number, el: number, fov: number, o: S[6] = {}, why = ''): Take =>
  ({name, why, keys: [K(R[name], [sub], size, az, el, fov, {track: 2, smooth: 2, ...o})]});
const SZ = SIDEWALK_Z, BZ = BUS_Z;
export const TAKES: Take[] = [
  T1('town', `pos:0,1.5,${SZ},1.0`, 'WS', 8, 3, 52, {push: 0.94}, 'HOOK: numbers over every head (pulls out)'),
  T1('town_2', `pos:-2.0,1.95,${SZ},0.5`, 'CU', 0, -16, 38, {push: 1.1}, 'one number, close'),
  T1('bus', `pos:2,1.2,${BZ},2.8`, 'WS', 90, 3, 40, {push: 1.05}, 'the black bus rolls in'),
  T1('bus_2', `pos:5.6,1.2,${BZ},1.4`, 'MS', 110, 2, 40, {push: 1.08}, 'headlights'),
  T1('nonum', `pos:0.2,1.55,${SZ},0.4`, 'CU', 6, -10, 36, {push: 1.08}, 'Milo looks up: no number'),
  T1('greene', `pos:7.2,1.85,${BZ},0.5`, 'CU', 100, -6, 36, {push: 1.08}, 'the daughter: 0'),
  T1('greene_2', `pos:6.3,1.2,${BZ},0.9`, 'MS', 90, 2, 40, {push: 1.07}, 'Mr. Greene stands in the headlights'),
  T1('greene_3', `pos:6.3,1.65,${BZ},0.5`, 'CU', 75, 0, 36, {push: 1.1}, 'his face'),
  T1('took', `pos:5.9,1.2,${BZ},1.2`, 'MS', 90, 2, 40, {push: 1.05}, 'the bus takes him'),
  T1('took_2', `pos:7.3,1.9,${BZ},0.7`, 'CU', 100, -6, 36, {push: 1.1}, 'her number disappears'),
  T1('lily', `pos:-0.6,1.3,${SZ},0.5`, 'CU', 10, 2, 36, {push: 1.08}, 'Milo'),
  T1('lily_2', `pos:0.4,1.75,${SZ},0.45`, 'CU', -6, -8, 36, {push: 0.92}, "Lily's number: 3"),
  T1('clock', 'pos:0.15,1.3,8.9,0.75', 'MS', 0, 3, 50, {push: 1.06}, 'the two of them in the bedroom'),
  T1('clock_2', 'pos:0.5,1.8,8.9,0.4', 'CU', 0, -8, 40, {push: 1.1}, 'the number drops to 2'),
  T1('zero', `pos:6.4,1.35,${BZ},1.2`, 'MS', 92, 2, 40, {push: 1.07}, 'Milo in the headlights'),
  T1('zero_2', `pos:6.4,1.5,${BZ},0.4`, 'CU', -50, 2, 36, {push: 1.1}, 'his face'),
  T1('riders', `pos:0,1.5,${BZ},1.9`, 'WS', 0, 3, 62, {push: 0.9}, 'REVEAL: the bus is full (pulls out)'),
  T1('riders_2', `pos:-1.2,1.9,${BZ + 0.1},0.7`, 'MS', 8, 2, 40, {push: 1.08}, 'rows of faces'),
  T1('riders_3', `pos:0.4,1.85,${BZ + 0.1},0.35`, 'CU', -6, 0, 36, {push: 1.1}, 'red eyes turned to us'),
  T1('riders_4', `pos:-1.6,1.85,${BZ + 0.1},0.35`, 'CU', 14, 0, 36, {push: 1.12}, 'another face turns to us'),
  T1('vanish', `pos:7.5,1.2,${BZ},0.55`, 'CU', -35, 2, 36, {push: 1.08}, "Lily's number blinks out"),
  T1('mine', `pos:${QX},1.5,-1.3,0.9`, 'MS', 10, 3, 44, {push: 0.93}, 'REVEAL: the reflection has a number (pulls out)'),
  T1('mine_2', `pos:${QX},1.95,-1.3,0.75`, 'CU', 10, -4, 40, {push: 1.12}, 'the glowing 0'),
  T1('mine_3', `pos:${QX},1.8,-1.3,0.85`, 'MS', 4, 2, 44, {push: 1.12}, 'the 0 above his head, closer'),
  T1('wants', `pos:0,1.4,${BZ},2.0`, 'WS', 30, 5, 62, {push: 1.05}, 'riders reach out'),
  T1('wants_3', `pos:1.2,1.5,${BZ + 0.1},0.5`, 'CU', 20, 0, 38, {push: 1.12}, 'a hand reaches'),
  T1('wants_2', `pos:-0.8,1.5,${BZ + 0.1},0.6`, 'MS', -15, 0, 40, {push: 1.1}, 'hands and red eyes'),
  T1('wants_4', `pos:0,1.3,${BZ},1.0`, 'MS', -35, 3, 44, {push: 1.12}, 'steps in'),
  T1('gone', `pos:4.15,1.5,${BZ},0.9`, 'MS', 25, 3, 40, {push: 1.07}, 'Mr. Greene lets go of the wheel'),
  T1('gone_2', `pos:3.75,1.85,${BZ + 0.1},0.5`, 'CU', -10, 0, 36, {push: 1.1}, '"Thank you"'),
  T1('gone_3', `pos:4.2,1.2,${BZ + 0.1},0.7`, 'MS', 25, 3, 40, {push: 0.93}, 'the empty seat, the wheel turns'),
  T1('glass', `pos:3.2,1.3,11.9,0.55`, 'MS', 25, 2, 40, {push: 1.07}, 'Lily at the glass'),
  T1('glass_2', `pos:3.2,1.1,11.7,0.6`, 'MS', 70, 0, 38, {push: 1.1}, 'her hands on the glass'),
  T1('drive', `pos:3.6,1.45,${BZ + 0.1},0.7`, 'MS', 35, 2, 40, {push: 1.08}, 'Milo drives'),
  T1('drive_2', `pos:3.6,1.62,${BZ + 0.1},0.5`, 'CU', 60, 3, 38, {push: 1.12}, 'his eyes'),
  T1('ahead', `pos:12,1.3,${BZ},1.4`, 'MS', 90, 2, 40, {push: 1.05}, 'the next kid, tag: 1'),
  T1('ahead_2', `pos:12,1.9,${BZ},0.5`, 'CU', 100, -8, 36, {push: 0.94}, 'the number 1'),
  T1('step', `pos:11,1.3,${BZ},2.0`, 'WS', 90, 3, 40, {push: 1.05}, 'the sibling steps in'),
  T1('step_2', `pos:9.7,1.35,${BZ},0.55`, 'CU', -60, 0, 36, {push: 1.1}, 'hands out in the headlights'),
  T1('step_3', `pos:11,1.3,${BZ},2.4`, 'WS', 90, 6, 40, {push: 0.9}, 'it starts again (pulls out)'),
];
export const KICKS: Kick[] = [{t: R.riders, a: 0.5, z: 0.1}, {t: R.riders_4, a: 0.3, z: 0.08}, {t: R.mine_2, a: 0.35, z: 0.08}, {t: R.wants_4, a: 0.35, z: 0.08}, {t: R.step_2, a: 0.4, z: 0.1}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.riders, a: 0.6}, {t: R.mine_2, a: 0.6}, {t: R.mine_3, a: 0.45}, {t: R.wants_4, a: 0.4}];
