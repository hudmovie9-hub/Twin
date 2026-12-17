// LEGEND v3 light: bright day; the kids room = rbxhouse; the smoke darkens the day (MOOD); the sky turns to night at 25.2 s.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'rbxgold'], [9.9, 'rbxgoldin'], [15.9, 'rbxgold'], [25.2, 'rbxnightink']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
const sm = (a: number, b: number, t: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
/** night mood 0..1: smoke over the town from the attack (16.7 s) until the sky turns dark */
export const MOOD = (f: number) => 0.3 * sm(16.7, 24.5, f / 30);
