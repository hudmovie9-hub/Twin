// Solids for the checkers: only the street kit has them (the room, plaza and window sets are built for this story and checked by stills).
import {suburbSolids} from '../../engine/kits/suburb/suburb';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...suburbSolids()];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
