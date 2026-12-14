// Shared coordinates for the story (world metres). Every set lives in its own area so nothing collides.
export type V3 = [number, number, number];
export const ROOM_P: V3 = [0, 0, 9];                 // kids room + kitchen (engine/kits/suburb/bedroom)
export const MIRROR: V3 = [1.45, 0, 7.3];           // bottom centre of the mirror (back wall, faces +z)
export const CAKE_TABLE: V3 = [0.55, 0, 8.3];
export const MILO_AT: V3 = [-0.9, 0, 9.3];           // Milo stands here for the twin scenes
export const TWIN_OUT: V3 = [1.2, 0, 7.9];           // where the twin stands after stepping out of the mirror
export const TWIN_END: V3 = [0.0, 0, 9.3];         // where the charge ends (about 0.85 m from Milo)
export const PL: V3 = [1000, 0, 0];                  // plaza with the town hall (front face z = 0, faces +z)
export const PL2: V3 = [2000, 0, 0];                 // shop window (reflection shots)
export const CAGE_X = [-7.4, -4.6, 4.6, 7.4];        // cage centres on the platform (x relative to PL)
export const CAGE_Z = 2.3, CAGE_Y = 0.4;
export const P = (x: number, y: number, z: number, o: V3 = PL): V3 => [o[0] + x, o[1] + y, o[2] + z];
