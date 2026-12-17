// TEMPLATE light story: [start seconds, 'day' | 'golden' | 'workshop'] and an optional practical-lit interior.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, "rbxday"], [1.6, "rbxday"], [3.2, "rbxday"], [5.65, "rbxday"], [8.1, "rbxsoft"], [10.7, "rbxday"], [13.25, "rbxsoft"], [15.6, "rbxsoft"], [18.5, "rbxday"], [22.5, "rbxsoft"], [25.1, "rbxsoft"], [26.85, "rbxday"], [30.4, "rbxday"], [32.3, "rbxday"], [34.85, "rbxday"], [36.9, "rbxday"], [39.3, "rbxday"], [40.05, "rbxday"], [43.8, "rbxsoft"], [48.1, "rbxsoft"], [49.2, "rbxsoft"], [53.9, "rbxsoft"], [58.6, "rbxnight"], [61.65, "rbxnight"], [63.15, "rbxsoft"], [65.2, "rbxsoft"]];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
