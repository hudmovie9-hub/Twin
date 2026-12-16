// LEGEND v1 (first 10 s): five townspeople stand on the sidewalk and show their powers; the hero (kid) stands apart, hands down.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const K: CarP[] = [{p: [12.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-13.5, 0, 9.45], ry: Math.PI, col: '#a8443a'}, {p: [-3, 0, 16.95], ry: 0, col: '#d8b45a'}];
  return {people: [], carts: [], extra: [], cars: K, meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
const sm = (a: number, b: number, t: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
export const Z = 7.0;
/** when each power starts (seconds) = the narrator's words: fire 3.97, lightning/ice/darkness 5.22-5.9, the big blast 6.44 */
export const POWER_T = {fire: 3.97, lightning: 5.3, ice: 5.62, dark: 5.95, blast: 6.44};
// character-local hand targets (right hand is -x): raised forward-up
const up = (k: number, y = 1.32): RobloxP['hands'] => ({r: {at: [-0.3, y, 0.42]}, k});
export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30, e = (a: number) => sm(a, a + 0.45, t);
  const idle = {stride: 0, blink: true, t};
  return [
    {who: 'maya', p: [-3.3, 0, Z], ry: 0.25, expr: t > POWER_T.fire ? 'grin' : 'smile', hands: up(e(POWER_T.fire)), ...idle},
    {who: 'sam', p: [-1.3, 0, Z + 0.15], ry: 0.1, expr: t > POWER_T.lightning ? 'angry' : 'smile', hands: up(e(POWER_T.lightning), 1.5), ...idle},
    {who: 'nina', p: [0.7, 0, Z], ry: -0.1, expr: t > POWER_T.ice ? 'wow' : 'smile', hands: up(e(POWER_T.ice)), ...idle},
    {who: 'dad', p: [2.8, 0, Z + 0.1], ry: -0.3, expr: t > POWER_T.dark ? 'angry' : 'neutral', hands: up(e(POWER_T.dark), 1.4), ...idle},
    {who: 'kid', p: [5.0, 0, Z + 0.2], ry: -0.55, expr: t > 8.7 ? 'sad' : 'neutral', look: -0.35 * sm(7, 8.5, t), ...idle},
  ];
}
export const GAP = (f: number) => 3;
