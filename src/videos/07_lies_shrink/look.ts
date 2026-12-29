import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';
const NIGHT = ['dance', 'ask', 'hid', 'saw', 'glueing', 'climb', 'normal', 'scare', 'yes', 'shirt', 'big'];
const SOFT = ['rule', 'rule2', 'mayor', 'teapot'];
export const TOD: [number, Tod][] = Object.entries(SHOT_REAL).map(([n, t]) => [t, NIGHT.includes(n) ? 'rbxnight' : SOFT.includes(n) ? 'rbxsoft' : 'rbxdayin']);
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
