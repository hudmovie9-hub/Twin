// 06 THE BLACK BUS (v1, 2026-12-15). Roblox-style horror short. Milo narrates in the first person.
// Sets: night street (engine/kits/suburb), kids room, the black bus (engine/kits/twin Bus), shop window for the reflection.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, SkyDome} from '../../engine/kits/suburb/suburb';
import {Bedroom} from '../../engine/kits/suburb/bedroom';
import {Roblox, type RobloxP, type RWho} from '../../engine/chars/roblox';
import {Plaza, Pane, Tag, Glow, Bus, BUS_L, BUS_FLOOR} from '../../engine/kits/twin/props';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {TW} from './takes';
import {SHOT_REAL as SR, END_REAL} from './timeline';
import {MOUTH} from './mouth';
import {BUS_Z, SIDEWALK_Z, ROOM_P, QX, type V3} from './layout';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'bus/voice.mp3', bed: 'bus/bed.mp3'};
export const useSetData = () => useMats();
type Props = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const sm = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const talk = (t: number, ranges: [number, number][]) => {
  if (!ranges.some(([a, b]) => t >= a - 0.03 && t <= b + 0.03)) return 0;
  const v = MOUTH[Math.round(t * 30)] ?? 0; return v * (0.75 + 0.25 * Math.sin(t * 31));
};
// ---------------------------------------------------------------- key times (from the voice)
const T_CLOSED = TW('closed');            // "The doors closed."
const T_TWO = TW('two');                  // "Her number said two."
const T_DISAPPEARED = TW('disappeared');
const T_VANISHED = TW('vanished');
const T_GONE_A = TW('let'), T_GONE_B = TW('then', 1, SR.gone);
const SW = SIDEWALK_Z, BZ = BUS_Z;

/** a soft key light that follows the subject: 45 deg to the side of the camera, a little above the face */
const FaceKey: React.FC<{at: V3; cam: THREE.Vector3; i?: number; c?: string; side?: number}> = ({at, cam, i = 2.2, c = '#cfd8ff', side = 1}) => {
  const d = new THREE.Vector3(cam.x - at[0], 0, cam.z - at[2]); if (d.lengthSq() < 1e-6) d.set(0, 0, 1); d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), side * 0.8);
  return <pointLight position={[at[0] + d.x * 1.1, at[1] + 0.55, at[2] + d.z * 1.1]} intensity={i} distance={3.4} decay={1.8} color={c} />;
};
/** the number over a head. col = tag colour (red for the low numbers) */
const Num: React.FC<{p: V3; cam: THREE.Vector3; text: string; low?: boolean; on?: number; s?: number}> = ({p, cam, text, low, on = 1, s = 0.8}) =>
  <Tag p={p} cam={cam} text={text} badge="" col={low ? '#d8283c' : '#3d4452'} s={s} on={on} />;

// ---------------------------------------------------------------- where the bus is
const BUS_ARRIVE_A = SR.bus, BUS_ARRIVE_B = SR.bus_2 + 0.45;
const busX = (t: number) => {
  if (t < BUS_ARRIVE_A) return -34;
  if (t < SR.greene) { const u = Math.min(1, (t - BUS_ARRIVE_A) / (BUS_ARRIVE_B - BUS_ARRIVE_A)); return lerp(-26, 0, 1 - Math.pow(1 - u, 2.2)); }
  if (t >= SR.ahead) return 3.0 * sm((t - SR.ahead) / 6.0);
  return 0;
};
/** the cut-away glass: opens on "The doors opened", closes on "The doors closed", opens again when Milo drives */
const busOpen = (t: number) => {
  const a = sm((t - SR.riders) / 0.7) * (1 - sm((t - T_CLOSED) / 0.6));
  return Math.max(a, sm((t - SR.drive) / 0.6));
};
const RIDERS: RWho[] = ['sam', 'nina', 'leo', 'maya', 'dad', 'mom', 'mrsgreen', 'ollie', 'sam', 'leo'];
const RIDER_X = [-4.0, -3.4, -2.8, -2.2, -1.6, -1.0, -0.4, 0.2, 0.8, 1.4];

export const SetBefore: React.FC<Props> = ({f, cam}) => {
  const sh = shotAt(f), t = f / 30, n = sh.name.replace(/_\d$/, '');
  const out: React.ReactNode[] = [];
  const add = (k: string, node: React.ReactNode) => out.push(<React.Fragment key={k}>{node}</React.Fragment>);
  const R = (c: RobloxP, key?: string) => add(key ?? (c.who + out.length), <Roblox c={c} />);
  const BX = busX(t);
  const street = () => add('st', <Suburb night />);
  const theBus = (open: number, lit = 1, wheel = 0) => add('bus', <group position={[BX, 0, BZ]}><Bus p={[0, 0, 0]} open={open} lit={lit} wheel={wheel} /></group>);
  const bf = BUS_FLOOR + 0.06;

  // ================================================================ 1 TOWN: numbers over every head (sidewalk, night)
  if (n === 'town' || n === 'nonum') {
    street();
    const crowd: [RWho, number, string, boolean][] = [['sam', -2.0, '412', false], ['nina', 2.4, '87', false], ['ollie', 4.6, '2000', false], ['mrsgreen', -4.2, '9', true]];
    crowd.forEach(([w, x, tx, low], i) => { R({who: w, p: [x, 0, SW + (i % 2) * 0.5], ry: 0.2 - 0.12 * i, expr: 'neutral', t: t + i, blink: true}, 'c' + i);
      add('n' + i, <Num p={[x, 2.15, SW + (i % 2) * 0.5]} cam={cam} text={tx} low={low} on={sm((t - 0.25 - 0.18 * i) / 0.3)} s={1.3} />);
      add('k' + i, <FaceKey at={[x, 1.1, SW + (i % 2) * 0.5]} cam={cam} i={1.3} />); });
    R({who: 'kid', p: [0.2, 0, SW], ry: 0.05, expr: 'worried', nod: n === 'nonum' && sh.name === 'nonum' ? -0.5 : 0, t, blink: true}, 'milo');
    add('km', <FaceKey at={[0.2, 1.2, SW]} cam={cam} i={1.6} />);
  }
  // ================================================================ 2 BUS arrives
  if (n === 'bus') {
    street(); theBus(0, 0.4);
    add('st2', <pointLight position={[BX + 8, 2, BZ]} intensity={6} distance={10} decay={1.6} color="#dfe8ff" />);
  }
  // ================================================================ 4-5 GREENE saves his daughter
  if (n === 'greene' || n === 'took') {
    street(); theBus(0, 0.3);
    const p = sm((t - SR.took) / 1.6), vanish = sm((t - (SR.took + 0.9)) / 0.7);
    const gx = n === 'took' ? lerp(6.1, 5.0, p) : 6.1;
    if (!(n === 'took' && vanish >= 0.999)) R({who: 'dad', p: [gx, 0, BZ], ry: -Math.PI / 2, expr: n === 'took' ? 'scared' : 'worried', big: 1 - vanish, t, blink: true, look: sh.name === 'greene_3' ? 2.3 * sm((t - SR.greene_3) / 0.35) : 0,
      hands: n === 'took' && p > 0.9 ? undefined : {l: {at: [0.85, 1.35, 0.05]}, r: {at: [-0.85, 1.35, 0.05]}, k: 1}}, 'greene');
    R({who: 'maya', p: [7.3, 0, BZ], ry: -Math.PI / 2, big: 0.85, expr: 'scared', t: t + 0.4, blink: true}, 'girl');
    add('tg', <Num p={[7.3, 1.95, BZ]} cam={cam} text="0" low on={sm((t - SR.greene - 0.2) / 0.3) * (1 - sm((t - T_DISAPPEARED) / 0.25))} s={0.9} />);
    if (n === 'took') add('gl', <Glow p={[gx, 1.1, BZ]} c="#fff4d0" s={5 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - (SR.took + 0.6)) / 1.0)))} />);
    add('kg', <FaceKey at={[7.3, 1.0, BZ]} cam={cam} i={1.5} c="#fff0d0" />);
    add('kd', <FaceKey at={[gx, 1.2, BZ]} cam={cam} i={1.3} c="#fff0d0" />);
  }
  // ================================================================ 6 LILY (sidewalk)
  if (n === 'lily') {
    street();
    R({who: 'kid', p: [-0.6, 0, SW], ry: 0.15, expr: 'worried', t, blink: true}, 'milo');
    R({who: 'maya', p: [0.4, 0, SW], ry: -0.1, big: 0.82, expr: 'sad', t: t + 0.3, blink: true}, 'lily');
    add('tl', <Num p={[0.4, 1.9, SW]} cam={cam} text="3" low on={sm((t - SR.lily - 0.1) / 0.3)} s={0.9} />);
    add('k1', <FaceKey at={[-0.6, 1.2, SW]} cam={cam} i={1.6} />); add('k2', <FaceKey at={[0.4, 1.0, SW]} cam={cam} i={1.4} />);
  }
  // ================================================================ 7 CLOCK (bedroom): the number drops to 2
  if (n === 'clock') {
    add('room', <Bedroom r={{kind: 'kids', p: ROOM_P, time: '11:59', lamp: 0, wind: 0.08, windT: t, night: true, noBell: true, fillC: '#9aa3c0', fillI: 11, nightI: 3.2, coldK: 0.85}} />);
    R({who: 'kid', p: [-0.2, 0, 8.9], ry: 0.1, expr: 'worried', hands: {l: {at: [0.28, 0.75, 0.25]}, k: 1}, t, blink: true}, 'milo');
    R({who: 'maya', p: [0.5, 0, 8.9], ry: -0.1, big: 0.82, expr: 'sad', t: t + 0.3, blink: true}, 'lily');
    const two = t >= T_TWO;
    add('tl', <Num p={[0.5, 1.9, 8.9]} cam={cam} text={two ? '2' : '3'} low on={1} s={0.9 * (two ? 1 + 0.25 * Math.max(0, 1 - (t - T_TWO) * 5) : 1)} />);
    add('k1', <FaceKey at={[-0.2, 1.2, 8.9]} cam={cam} i={1.4} />); add('k2', <FaceKey at={[0.5, 1.0, 8.9]} cam={cam} i={1.2} />);
  }
  // ================================================================ 8 ZERO: Milo steps in front of the bus
  if (n === 'zero') {
    street(); theBus(0, 0.3);
    R({who: 'kid', p: [6.4, 0, BZ], ry: -Math.PI / 2, expr: 'scared', t, blink: true, hands: {l: {at: [0.85, 1.3, 0.05]}, r: {at: [-0.85, 1.3, 0.05]}, k: 1}}, 'milo');
    R({who: 'maya', p: [7.5, 0, BZ], ry: -Math.PI / 2, big: 0.82, expr: 'scared', t: t + 0.3, blink: true}, 'lily');
    add('tl', <Num p={[7.5, 1.9, BZ]} cam={cam} text="0" low on={sm((t - SR.zero - 0.2) / 0.3)} s={0.9} />);
    add('km', <FaceKey at={[6.4, 1.2, BZ]} cam={cam} i={1.5} c="#fff0d0" />);
  }
  // ================================================================ 9 RIDERS (doors open) + 12 WANTS (reach) + 13 GONE + 15 DRIVE
  if (n === 'riders' || n === 'wants' || n === 'gone' || n === 'drive') {
    street();
    const op = busOpen(t);
    const reach = n === 'wants' ? sm((t - SR.wants) / 0.8) : 0;
    theBus(op, 1, n === 'gone' && t > T_GONE_B ? (t - T_GONE_B) * 1.3 : 0);
    RIDER_X.forEach((x, i) => R({who: RIDERS[i], p: [BX + x, bf, BZ + 0.05 + 0.06 * (i % 2)], ry: 0.05 * ((i % 3) - 1), tint: 'monster', eyeGlow: 1, expr: 'smile', t: t + i * 0.37, blink: false,
      hands: reach > 0.01 ? {l: {at: [0.3, 1.25, 0.5]}, r: {at: [-0.3, 1.25, 0.5]}, k: reach} : undefined}, 'rd' + i));
    if (n === 'gone') {
      const fade = sm((t - T_GONE_B) / 0.9), letGo = sm((t - T_GONE_A) / 0.5);
      if (fade < 0.999) R({who: 'dad', p: [BX + 3.55, bf, BZ + 0.1], ry: Math.PI / 2, tint: 'monster', eyeGlow: 0, big: 1 - fade, expr: t > TW('thank') - 0.1 ? 'smile' : 'neutral', t,
        hands: {l: {at: [BX + 4.1, 1.25, BZ + 0.0], space: 'world'}, r: {at: [BX + 4.1, 1.25, BZ + 0.4], space: 'world'}, k: 1 - letGo}}, 'greene');
      add('kg', <FaceKey at={[BX + 3.55, 1.5, BZ + 0.1]} cam={cam} i={1.8} c="#d8ecff" />);
    }
    if (n === 'drive') {
      R({who: 'kid', p: [BX + 3.55, bf, BZ + 0.1], ry: Math.PI / 2, tint: 'monster', eyeGlow: 1, expr: 'neutral', t, talk: talk(t, [[SR.drive, SR.ahead - 0.1]]),
        hands: {l: {at: [BX + 4.1, 1.25, BZ + 0.0], space: 'world'}, r: {at: [BX + 4.1, 1.25, BZ + 0.4], space: 'world'}, k: 1}}, 'milo');
      add('km', <FaceKey at={[BX + 3.55, 1.5, BZ + 0.1]} cam={cam} i={1.8} c="#d8ecff" />);
    }
    add('kr', <pointLight position={[BX - 0.5, 2.0, BZ + 2.2]} intensity={8} distance={7} decay={1.6} color="#cfe8d8" />);
  }
  // ================================================================ 10 VANISH: Lily's number blinks out
  if (n === 'vanish') {
    street(); theBus(1, 1);
    RIDER_X.forEach((x, i) => R({who: RIDERS[i], p: [BX + x, bf, BZ + 0.05], ry: 0, tint: 'monster', eyeGlow: 1, expr: 'smile', t: t + i * 0.3}, 'rd' + i));
    R({who: 'maya', p: [7.5, 0, BZ], ry: -Math.PI / 2, big: 0.82, expr: 'sad', t, blink: true}, 'lily');
    add('tl', <Num p={[7.5, 1.9, BZ]} cam={cam} text="0" low on={1 - sm((t - T_VANISHED) / 0.25)} s={0.9} />);
    add('k1', <FaceKey at={[7.5, 1.0, BZ]} cam={cam} i={1.7} c="#fff0d0" />);
  }
  // ================================================================ 11 MINE: the reflection has a number
  if (n === 'mine') {
    add('sky', <SkyDome night />); add('gr', <Plaza at={[QX, 0, 0]} />);
    const pw = 3.2, px0 = QX + 0.5;
    add('wl', <><mesh position={[px0 - pw / 2 - 4, 2.1, -0.1]} castShadow receiveShadow><boxGeometry args={[8, 4.2, 0.3]} /><meshStandardMaterial color="#3a3f4d" roughness={0.8} /></mesh>
      <mesh position={[px0 + pw / 2 + 4, 2.1, -0.1]} castShadow receiveShadow><boxGeometry args={[8, 4.2, 0.3]} /><meshStandardMaterial color="#3a3f4d" roughness={0.8} /></mesh>
      <mesh position={[px0, 3.5, -0.1]} castShadow><boxGeometry args={[pw + 0.2, 1.4, 0.3]} /><meshStandardMaterial color="#3a3f4d" roughness={0.8} /></mesh>
      <mesh position={[px0, 0.15, -0.1]} castShadow><boxGeometry args={[pw + 0.2, 0.3, 0.3]} /><meshStandardMaterial color="#2a2e3a" roughness={0.8} /></mesh>
      <mesh position={[px0, 1.9, -3.8]}><boxGeometry args={[pw + 10, 4, 0.2]} /><meshStandardMaterial color="#10131c" roughness={0.9} /></mesh>
      <mesh position={[px0, 0.01, -2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[pw + 10, 4]} /><meshStandardMaterial color="#171a24" roughness={0.9} /></mesh></>);
    add('pane', <Pane p={[px0, 0.3, 0]} w={pw} h={2.6} sky="#1b2233" op={0.5} />);
    R({who: 'kid', p: [QX, 0, 1.3], ry: Math.PI + 0.05, expr: 'worried', t, blink: true}, 'milo');
    R({who: 'kid', p: [QX, 0, -1.3], ry: 0.05, expr: 'scared', t, blink: true}, 'refl');
    add('tn', <Num p={[QX, 2.05, -1.3]} cam={cam} text="0" low on={sm((t - TW('window') - 0.2) / 0.35)} s={1.2} />);
    add('rl', <pointLight position={[QX, 1.8, -0.7]} intensity={4 * sm((t - TW('window')) / 0.5)} distance={4} decay={1.6} color="#ff3a2a" />);
    add('fk', <FaceKey at={[QX, 1.2, -1.3]} cam={cam} i={4.5} />);
    add('fk2', <pointLight position={[QX + 1.5, 2.4, 1.6]} intensity={9} distance={9} decay={1.5} color="#9fb4ff" />);
  }
  // ================================================================ 14 GLASS: Lily presses her hands on the dark glass
  if (n === 'glass') {
    street(); theBus(busOpen(t), 1);
    RIDER_X.forEach((x, i) => R({who: RIDERS[i], p: [BX + x, bf, BZ + 0.05], ry: 0, tint: 'monster', eyeGlow: 1, expr: 'smile', t: t + i * 0.3}, 'rd' + i));
    R({who: 'maya', p: [3.2, 0, 11.9], ry: Math.PI, big: 0.82, expr: 'sad', t, blink: true, hands: {l: {at: [0.17, 1.1, 0.4]}, r: {at: [-0.17, 1.1, 0.4]}, k: sm((t - SR.glass) / 0.6)}}, 'lily');
    add('k1', <FaceKey at={[3.2, 1.1, 11.9]} cam={cam} i={1.5} c="#fff0d0" />);
  }
  // ================================================================ 16-17 AHEAD / STEP: the cycle starts again
  if (n === 'ahead' || n === 'step') {
    street(); theBus(1, 1);
    RIDER_X.forEach((x, i) => R({who: RIDERS[i], p: [BX + x, bf, BZ + 0.05], ry: 0, tint: 'monster', eyeGlow: 1, expr: 'smile', t: t + i * 0.3}, 'rd' + i));
    R({who: 'kid', p: [BX + 3.55, bf, BZ + 0.1], ry: Math.PI / 2, tint: 'monster', eyeGlow: 1, expr: 'neutral', t, hands: {l: {at: [BX + 4.1, 1.25, BZ], space: 'world'}, r: {at: [BX + 4.1, 1.25, BZ + 0.4], space: 'world'}, k: 1}}, 'driver');
    const st = sm((t - SR.step) / 2.0);
    R({who: 'leo', p: [12, 0, BZ], ry: -Math.PI / 2, expr: 'scared', t, blink: true}, 'kid1');
    R({who: 'maya', p: [lerp(13.3, 9.7, st), 0, BZ], ry: -Math.PI / 2, big: 0.85, expr: 'scared', t: t + 0.3, blink: true, stride: st > 0.02 && st < 0.98 ? 1 : 0,
      hands: st > 0.85 ? {l: {at: [0.85, 1.3, 0.05]}, r: {at: [-0.85, 1.3, 0.05]}, k: sm((st - 0.85) / 0.15)} : undefined}, 'sib');
    add('t1', <Num p={[12, 2.15, BZ]} cam={cam} text="1" low on={sm((t - SR.ahead - 0.1) / 0.3)} s={0.95} />);
    add('k1', <FaceKey at={[12, 1.2, BZ]} cam={cam} i={1.6} c="#fff0d0" />); add('k2', <FaceKey at={[lerp(13.3, 9.7, st), 1.0, BZ]} cam={cam} i={1.4} c="#fff0d0" />);
  }
  void END_REAL;
  return <>{out}</>;
};
export const SetAfter: React.FC<Props> = () => null;
