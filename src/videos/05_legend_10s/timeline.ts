// LEGEND v1 (first 10 s): real ElevenLabs voice (Adam) with the Roblox trick; word times ESTIMATED from pauses (redo with Whisper on your computer).
export const FPS = 30;
export const OLD_TOTAL = 300;
export const WORDS: [string, number, number][] = [["In", 0.78, 0.96], ["this", 0.96, 1.25], ["town", 1.25, 1.54], ["everyone", 1.54, 2.03], ["was", 2.03, 2.27], ["born", 2.27, 2.56], ["with", 2.56, 2.84], ["an", 2.84, 3.03], ["awakened", 3.03, 3.52], ["power", 3.52, 3.86], ["Some", 3.97, 4.25], ["controlled", 4.25, 4.82], ["fire", 4.82, 5.1], ["Others", 5.22, 5.38], ["controlled", 5.38, 5.64], ["lightning", 5.64, 5.87], ["ice", 5.87, 5.97], ["and", 5.97, 6.07], ["darkness", 6.07, 6.27], ["The", 6.44, 6.65], ["strongest", 6.65, 7.15], ["could", 7.15, 7.46], ["destroy", 7.46, 7.87], ["entire", 7.87, 8.22], ["cities", 8.22, 8.58], ["Everyone", 8.75, 9.17], ["had", 9.17, 9.38], ["a", 9.38, 9.49], ["power", 9.49, 9.78]];
export const CAPS: [number, number][] = [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 6], [7, 7], [8, 8], [9, 9], [10, 10], [11, 11], [12, 12], [13, 13], [14, 14], [15, 15], [16, 16], [17, 17], [18, 18], [19, 19], [20, 20], [21, 21], [22, 22], [23, 23], [24, 24], [25, 25], [26, 26], [27, 27], [28, 28]];
export const SHOT_START: Record<string, number> = {street: 0};
export const SHOT_REAL: Record<string, number> = {street: 0};
export const WORDS_REAL = WORDS;
export const END_REAL = 10.0;
export const VOICE_END = 10.0;
export const WARP: [number, number][] = [[0, 0], [10, 10]];
export const warp = (t: number) => t;
