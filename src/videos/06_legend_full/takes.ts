// LEGEND v4 camera: 26 shots, a NEW place / angle / subject every ~1.4 s (SensBlox energy), always moving.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'aerial', why: "HOOK: top-down dive over the whole town crowd, sparks everywhere", keys: [
    K(R.aerial, ['pos:0,1.0,13,12'], 'WS', 15, 55, 60, {push: 1.1}),
    K(1.0, ['pos:0,1.4,13,8'], 'WS', 20, 35, 54, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.05})]},
  {name: 'sidewalk', why: "track along the sidewalk crowd, then stop on the ONE boy with no power", keys: [
    K(R.sidewalk, ['pos:-12,1.2,6.2,1.6'], 'FS', 12, 3, 48, {}),
    K(2.5, ['pos:-4,1.2,5.9,1.1'], 'MS', 12, 3, 44, {move: 'dolly', lead: 0.1, dur: 0.7, push: 1.06})]},
  {name: 'fire', why: "CU: fire in her hand (market)", keys: [
    K(R.fire, ['pos:-2.95,1.42,19.3,0.45'], 'CU', 175, 3, 58, {push: 1.1})]},
  {name: 'powers', why: "CU: lightning in his fingers, pan to ice + darkness", keys: [
    K(R.powers, ['pos:-0.4,1.5,19.5,0.5'], 'CU', 150, 2, 58, {push: 1.08}),
    K(5.8, ['pos:2.4,1.35,19.4,0.6'], 'CU', 215, 3, 58, {move: 'dolly', lead: 0.1, dur: 0.5, push: 1.08})]},
  {name: 'blastlow', why: "in the road: a giant blast grows over the street", keys: [
    K(R.blastlow, ['pos:0,8,14,3.2'], 'WS', 180, -4, 66, {push: 1.08})]},
  {name: 'blastwide', why: "far side view: the blast dwarfs the whole town", keys: [
    K(R.blastwide, ['pos:0,8,14,6'], 'WS', 250, 12, 50, {push: 1.08})]},
  {name: 'crowdpow', why: "the whole crowd shows a power - and the boy stands among them with none", keys: [
    K(R.crowdpow, ['pos:-6,1.3,6.2,2.4'], 'WS', 8, 4, 56, {}),
    K(9.3, ['pos:6,1.3,6.2,2.4'], 'WS', -8, 4, 56, {move: 'dolly', lead: 0.1, dur: 0.6})]},
  {name: 'roomwide', why: "his ROOM: alone at the window", keys: [
    K(R.roomwide, ['pos:-4.6,1.2,68.2,1.0'], 'MS', 25, 5, 56, {push: 1.05})]},
  {name: 'roomhands', why: "high angle on his empty hands", keys: [
    K(R.roomhands, ['pos:-4.6,1.0,68.4,0.4'], 'CU', 10, 35, 58, {push: 1.08})]},
  {name: 'roomface', why: "ECU: his sad face", keys: [
    K(R.roomface, ['pos:-4.6,1.6,68.2,0.3'], 'ECU', -20, 2, 56, {push: 1.1})]},
  {name: 'roomspark', why: "ECU: a gold spark in his palm (hiding)", keys: [
    K(R.roomspark, ['pos:-4.6,1.02,68.45,0.2'], 'ECU', 0, 12, 56, {push: 1.12})]},
  {name: 'crossroad', why: "the CROSSROADS: the enemy, close and big", keys: [
    K(R.crossroad, ['pos:60,1.9,12.5,1.5'], 'MS', 270, 2, 40, {push: 1.06})]},
  {name: 'enemyhand', why: "low-angle CU: his hand fires", keys: [
    K(R.enemyhand, ['pos:55.4,1.45,12.2,0.5'], 'CU', 285, -4, 58, {push: 1.1})]},
  {name: 'fallhigh', why: "high angle: the strongest fall", keys: [
    K(R.fallhigh, ['pos:0,0.6,13,2.0'], 'FS', 20, 25, 50, {push: 1.05})]},
  {name: 'burntown', why: "aerial: the town is destroyed", keys: [
    K(R.burntown, ['pos:0,1.5,14,10'], 'WS', 195, 50, 58, {push: 1.08})]},
  {name: 'yardwide', why: "a front YARD: his mother is killed", keys: [
    K(R.yardwide, ['pos:-27.5,1.2,6.2,2.2'], 'FS', 12, 6, 44, {push: 1.05})]},
  {name: 'yardbow', why: "he bows over her", keys: [
    K(R.yardbow, ['pos:-28.2,1.0,6.2,1.3'], 'MS', 28, 14, 38, {move: 'arc', lead: 0.2, dur: 1.2, push: 1.06})]},
  {name: 'yardface', why: "CU: his face, then his clenched hand (but then...)", keys: [
    K(R.yardface, ['pos:-29.3,1.25,6.2,0.7'], 'CU', -22, 3, 58, {push: 1.08}),
    K(24.74, ['pos:-29.3,1.3,6.2,0.35'], 'ECU', 10, 3, 56, {move: 'dolly', lead: 0.1, dur: 0.4, push: 1.1})]},
  {name: 'night', why: "BURNING ROAD: low angle up at the dark sky", keys: [
    K(R.night, ['pos:0,3.5,14.5,1.8'], 'WS', 190, -6, 62, {push: 1.06})]},
  {name: 'shake', why: "ground level: rocks rise, the ground shakes", keys: [
    K(R.shake, ['pos:0,0.3,14.5,1.4'], 'FS', 160, 1, 60, {push: 1.15})]},
  {name: 'rise', why: "energy rising: dolly toward the hero", keys: [
    K(R.rise, ['pos:0,1.0,14.5,1.3'], 'MS', 195, 1, 42, {push: 1.1})]},
  {name: 'hair', why: "CU: his hair turns gold, shockwave and sky bolts", keys: [
    K(R.hair, ['pos:0,1.4,14.5,0.62'], 'CU', 180, 4, 58, {push: 1.1})]},
  {name: 'eyes', why: "ECU: his eyes glow", keys: [
    K(R.eyes, ['pos:0,1.42,14.5,0.45'], 'ECU', 180, 2, 56, {push: 1.1})]},
  {name: 'moment', why: "orbit around the floating hero", keys: [
    K(R.moment, ['pos:0,1.5,14.5,1.8'], 'FS', 120, -4, 46, {}),
    K(33.1, ['pos:0,1.5,14.5,1.8'], 'FS', 220, -4, 46, {move: 'arc', lead: 0.1, dur: 0.5})]},
  {name: 'title', why: "LEGEND: hero shot, then a low rising shot of the floating hero", keys: [
    K(R.title, ['pos:0,1.8,14.5,1.6'], 'FS', 175, -8, 48, {}),
    K(34.4, ['pos:0,3.2,14.5,2.2'], 'WS', 180, -14, 56, {move: 'dolly', lead: 0.2, dur: 1.6, push: 1.1})]},
];
export const KICKS: Kick[] = [{t: 6.44, a: 2, z: 0.02}, {t: 16.75, a: 4, z: 0.03}, {t: 17.45, a: 4, z: 0.03}, {t: 18.0, a: 3, z: 0.03}, {t: 18.6, a: 3, z: 0.02}, {t: 21.2, a: 5, z: 0.04},
  ...Array.from({length: 6}, (_, i) => ({t: 26.5 + i * 0.25, a: 3 + i * 0.4, z: 0.02})), {t: 29.3, a: 4, z: 0.04}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: 16.7, a: 0.5}, {t: 21.2, a: 0.8}, {t: 25.2, a: 0.5}, {t: 29.3, a: 0.9}, {t: 33.62, a: 0.5}];
