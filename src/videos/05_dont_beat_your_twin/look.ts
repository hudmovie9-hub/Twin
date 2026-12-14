// Light per time (seconds). Reference (R6Rants) is bright daylight; the twin scenes are night so the red eyes are the one danger colour.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [
  [0, 'rbxnight'],          // birthday: night bedroom
  [4.135, 'rbxsoft'],       // price: day street (Jax)
  [6.115, 'rbxnight'],      // "Lose... monster": cage
  [8.145, 'rbxsoft'],       // powers: day street
  [14.515, 'rbxnight'],     // knock: cages at night
  [19.08, 'rbxnight'],      // rule: the sign
  [22.18, 'rbxdayin'],      // milo + grandpa: daylight kitchen
  [28.855, 'rbxnight'],     // midnight .. copy: bedroom + flashback
  [44.995, 'rbxsoft'],      // dawn
  [54.84, 'rbxnight'],      // cage: Mom's monster
  [57.51, 'rbxsoft'],       // noreflect + end
];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
