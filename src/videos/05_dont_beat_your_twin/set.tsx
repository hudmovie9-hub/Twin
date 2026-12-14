// 05 DON'T BEAT YOUR TWIN (v1, 2026-12-12). Roblox-style lore short. One set per shot; Milo (kid) narrates in the first person.
// Sets: kids room (night) / kitchen (day) from engine/kits/suburb, day street, Plaza + TownHall + cages (engine/kits/twin), shop window.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, RCar, SkyDome} from '../../engine/kits/suburb/suburb';
import {Bedroom} from '../../engine/kits/suburb/bedroom';
import {Roblox, robloxPoint, type RobloxP, type RWho, type RExpr} from '../../engine/chars/roblox';
import {Plaza, TownHall, Cage, Mirror, Cake, Jar, Pane, Tag, Glow, Streaks} from '../../engine/kits/twin/props';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {TW} from './takes';
import {MOUTH} from './mouth';
import {ROOM_P, MIRROR, CAKE_TABLE, MILO_AT, TWIN_OUT, TWIN_END, PL, PL2, CAGE_X, CAGE_Z, CAGE_Y, P, type V3} from './layout';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'twin/voice.mp3', bed: 'twin/bed.mp3'};
export const useSetData = () => useMats();
type Props = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const sm = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lerp3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const yawTo = (from: V3, to: V3) => Math.atan2(to[0] - from[0], to[2] - from[2]);
const [PX] = PL, [QX] = PL2;

// ---------------------------------------------------------------- lip sync: mouth follows the voice, only during the words Milo / the twin speak on screen
const talk = (t: number, ranges: [number, number][]) => {
  if (!ranges.some(([a, b]) => t >= a - 0.03 && t <= b + 0.03)) return 0;
  const v = MOUTH[Math.round(t * 30)] ?? 0; return v * (0.75 + 0.25 * Math.sin(t * 31));
};
// ---------------------------------------------------------------- key times (from the voice timeline)
const T_SHATTER = 31.58;
const T_CHARGE = TW('charged') - 0.35, T_CHARGE_END = 35.85;
const T_COVER = TW('covered') - 0.05;
const T_SORRY2 = TW('sorry', 2);
const T_DROP = TW('sorry', 2) - 0.1;
const KNOCKS = [TW('knock', 1), TW('knock', 2), TW('knock', 3)];
const T_JAX = TW('jax'), T_PRIYA = TW('priya');
const T_DOOR = 45.4;

/** a soft key light that follows the subject: 45 deg to the side of the camera, a little above the face (faces keep their shape at night) */
const FaceKey: React.FC<{at: V3; cam: THREE.Vector3; i?: number; c?: string; side?: number}> = ({at, cam, i = 2.4, c = '#ffe2c4', side = 1}) => {
  const d = new THREE.Vector3(cam.x - at[0], 0, cam.z - at[2]); if (d.lengthSq() < 1e-6) d.set(0, 0, 1); d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), side * 0.8);
  return <pointLight position={[at[0] + d.x * 1.1, at[1] + 0.55, at[2] + d.z * 1.1]} intensity={i} distance={3.4} decay={1.8} color={c} />;
};
const RedLight: React.FC<{at: V3; i?: number}> = ({at, i = 3.5}) => <pointLight position={at} intensity={i} distance={4.2} decay={1.7} color="#ff2a1a" />;

// ---------------------------------------------------------------- characters
const MILO: Partial<RobloxP> = {who: 'kid'};
const faceHands = (k: number): RobloxP['hands'] => ({
  l: {at: [0.1, 1.27, 0.21], palm: [0, 0, -1], fingers: [0.15, 1, 0], elbow: [0.25, -1, 0.5]},
  r: {at: [-0.1, 1.27, 0.21], palm: [0, 0, -1], fingers: [-0.15, 1, 0], elbow: [-0.25, -1, 0.5]}, k});
const fistsUp = (k: number): RobloxP['hands'] => ({
  l: {at: [0.2, 1.05, 0.36], palm: [0, 0, 1], fingers: [0, 1, 0.3], elbow: [0.6, -1, -0.1]},
  r: {at: [-0.2, 1.05, 0.36], palm: [0, 0, 1], fingers: [0, 1, 0.3], elbow: [-0.6, -1, -0.1]}, k});
const monster = (who: RWho, p: V3, ry: number, t: number, o: Partial<RobloxP> = {}): RobloxP =>
  ({who, p, ry, tint: 'monster', big: 1.22, expr: 'angry', lean: 0.42, nod: 0.2, t, sway: 1, ...o});

// ---------------------------------------------------------------- shared set pieces
const Room: React.FC<{t: number; kind: 'kids' | 'kitchen'; time?: string}> = ({t, kind, time = '11:59'}) => kind === 'kids'
  ? <Bedroom r={{kind: 'kids', p: ROOM_P, time, lamp: 0, wind: 0.08, windT: t, night: true, noBell: true, fillC: '#9aa3c0', fillI: 11, nightI: 3.2, coldK: 0.85}} />
  : <Bedroom r={{kind: 'kitchen', p: ROOM_P, lamp: 0.2, lampShadow: false, wind: 0.05, windT: t, night: false, day: true}} />;
const Pavilion: React.FC<{t: number; night: boolean; door?: number; lit?: number}> = ({t, night, door = 0, lit = 0}) => (<>
  <SkyDome night={night} /><Plaza at={PL} /><TownHall at={PL} door={door} lit={lit} />
  {night && [-11, 11].map((x) => <pointLight key={x} position={[PX + x, 4.2, 7]} intensity={22} distance={16} decay={1.6} color="#ffcf88" />)}
  {night && <pointLight position={[PX, 5.2, 4.5]} intensity={14} distance={11} decay={1.6} color="#ff8a70" />}
  {!night && <pointLight position={[PX, 3, 8]} intensity={3} distance={14} decay={1.6} color="#ffe0b0" />}
  {void t}</>);

export const SetBefore: React.FC<Props> = ({f, cam}) => {
  const sh = shotAt(f), t = f / 30, n = sh.name.replace(/_\d$/, '');   // name_2 / name_3 = hard-cut sub-shots of the same set
  const out: React.ReactNode[] = [];
  const add = (k: string, node: React.ReactNode) => out.push(<React.Fragment key={k}>{node}</React.Fragment>);
  const R = (c: RobloxP, key?: string) => add(key ?? (c.who + out.length), <Roblox c={c} />);

  // ================================================================ 1 BIRTHDAY (night room, 13 candles, the mirror starts to ripple)
  if (n === 'birthday') {
    const rip = sm((t - 1.4) / 0.9), glow = sm((t - 2.6) / 1.3);
    add('room', <Room t={t} kind="kids" />);
    add('mirror', <Mirror p={MIRROR} ripple={rip} glow={glow} t={t} />);
    add('table', <group position={CAKE_TABLE}><mesh position={[0, 0.72, 0]} castShadow receiveShadow><cylinderGeometry args={[0.42, 0.42, 0.04, 28]} /><meshStandardMaterial color="#c79a62" roughness={0.5} /></mesh>
      <mesh position={[0, 0.36, 0]} castShadow><cylinderGeometry args={[0.05, 0.08, 0.72, 12]} /><meshStandardMaterial color="#8a6238" roughness={0.6} /></mesh></group>);
    add('cake', <Cake p={[CAKE_TABLE[0], 0.74, CAKE_TABLE[2]]} t={t} lit={1} />);
    R({who: 'kid', p: [-0.35, 0, 8.7], ry: 2.3, expr: t < 2.4 ? 'smile' : 'worried', nod: 0.12, t, blink: true});
    add('rl', <RedLight at={[MIRROR[0] - 0.2, 1.3, MIRROR[2] + 0.5]} i={4 * glow} />);
    add('fk', <FaceKey at={[CAKE_TABLE[0], 1.0, CAKE_TABLE[2]]} cam={cam} i={1.4} c="#ffb86a" />);
  }
  // ================================================================ 2 PRICE (a glowing fist in the day street; then the cage)
  if (n === 'price') {
    if (t < TW('lose')) {
      add('st', <><Suburb /><RCar p={[13.5, 0, 9.45]} ry={Math.PI} col="#d23b32" /><RCar p={[-14.5, 0, 9.45]} ry={Math.PI} col="#2f6fc0" /></>);
      const c: RobloxP = {who: 'sam', p: [0.2, 0, 8.9], ry: 0.25, expr: 'grin', hands: fistsUp(sm((t - 4.5) / 0.4)), t, blink: true};
      R(c);
      const k = sm((t - 4.7) / 0.5), hl = robloxPoint({...c, hands: fistsUp(1)}, 'handL'), hr = robloxPoint({...c, hands: fistsUp(1)}, 'handR');
      add('gl', <><Glow p={hl} s={k} c="#ffb020" /><Glow p={hr} s={k} c="#ffb020" /></>);
      add('tag', <Tag p={[0.2, 1.95, 8.9]} cam={cam} text="JAX" badge="WINNER" col="#2aa84a" s={0.8} on={sm((t - 4.4) / 0.3)} />);
    } else {
      add('pv', <Pavilion t={t} night />);
      for (let i = 0; i < 4; i++) { const sx = PX + CAGE_X[i]; add('cg' + i, <Cage p={[sx, CAGE_Y, CAGE_Z]} />); }
      const mons: RWho[] = ['sam', 'maya', 'leo', 'nina'];
      mons.forEach((w, i) => R(monster(w, [PX + CAGE_X[i], CAGE_Y, CAGE_Z], 0.0, t, {expr: i === 1 ? 'angry' : 'angry', eyeGlow: sm((t - TW('lose')) / 0.35)}), 'mo' + i));
      add('rl', <RedLight at={[PX + CAGE_X[1], 2.0, CAGE_Z + 0.9]} i={7} />);
      add('cf', <pointLight position={[PX + CAGE_X[1], 1.5, CAGE_Z + 1.3]} intensity={7} distance={5} decay={1.5} color="#ff9a8a" />);
      add('fk', <FaceKey at={[PX + CAGE_X[1], 2.0, CAGE_Z]} cam={cam} i={1.6} c="#ff9a80" />);
      add('tag', <Tag p={[PX + CAGE_X[1], 3.6, CAGE_Z]} cam={cam} text="LOST" badge="MONSTER" col="#d8283c" s={1.2} on={sm((t - TW('monster') + 0.5) / 0.3)} />);
    }
  }
  // ================================================================ 3 POWERS (Jax lifts a car, Priya outruns it)
  if (n === 'powers') {
    add('st', <><Suburb /><RCar p={[13.5, 0, 9.45]} ry={Math.PI} col="#d23b32" /><RCar p={[-14.5, 0, 9.45]} ry={Math.PI} col="#2f6fc0" /></>);
    const lift = sm((t - 8.5) / 0.9), jx: RobloxP = {who: 'sam', p: [0, 0, 8.9], ry: 0.2, expr: lift > 0.2 ? 'angry' : 'grin', t, blink: true,
      hands: {l: {at: [0.3, lerp(1.0, 1.95, lift), 0.1], palm: [0, 1, 0], fingers: [0, 0, 1], elbow: [0.6, -1, 0]}, r: {at: [-0.3, lerp(1.0, 1.95, lift), 0.1], palm: [0, 1, 0], fingers: [0, 0, 1], elbow: [-0.6, -1, 0]}, k: lift}};
    R(jx);
    add('car', <RCar p={[0, lerp(0, 1.82, lift), 8.9]} ry={Math.PI / 2} col="#f1c232" />);
    add('tagj', <Tag p={[0, 2.95, 8.9]} cam={cam} text="JAX" badge="STRONG" col="#2aa84a" s={1.1} on={sm((t - T_JAX) / 0.3)} />);
    if (t >= T_PRIYA - 0.1) {
      const u = Math.max(0, t - (T_PRIYA + 0.2)), x = -6 + 9 * u, d = x + 6;
      R({who: 'nina', p: [x, 0.1, 7.4], ry: Math.PI / 2, run: 1, stride: 1.5, walk: d / 2.4, stepLen: 2.4, expr: 'grin', sway: 1.2, t}, 'pr');
      add('sk', <Streaks p={[x, 0, 7.4]} dir={1} len={3.4} />);
      add('tagp', <Tag p={[x, 1.95, 7.4]} cam={cam} text="PRIYA" badge="FAST" col="#2a7be0" s={0.9} on={1} />);
      add('bus', <RCar p={[7.5, 0, 9.45]} ry={Math.PI} col="#e8e8e8" />);
    }
    add('fk', <FaceKey at={[0, 1.2, 8.9]} cam={cam} i={0.8} />);
  }
  // ================================================================ 4 KNOCK (night cages rattle; then red eyes in the dark)
  if (n === 'knock') {
    add('pv', <Pavilion t={t} night />);
    const pulse = (i: number) => KNOCKS.reduce((s, k) => s + (t >= k ? Math.exp(-(t - k) * 11) : 0), 0) * (i % 2 === 0 ? 1 : 0.7) + (i === 3 ? 0.3 : 0) * (0.5 + 0.5 * Math.sin(t * 7));
    const mons: RWho[] = ['sam', 'maya', 'leo', 'nina'];
    for (let i = 0; i < 4; i++) { const sx = PX + CAGE_X[i]; add('cg' + i, <Cage p={[sx, CAGE_Y, CAGE_Z]} shake={pulse(i)} t={t} />);
      R(monster(mons[i], [sx, CAGE_Y, CAGE_Z + 0.1], i < 2 ? -0.1 : 0.1, t, {lean: 0.42 + 0.35 * pulse(i), nod: 0.2 + 0.1 * pulse(i)}), 'mo' + i); }
    add('cf', <pointLight position={[PX + CAGE_X[1], 1.5, CAGE_Z + 1.3]} intensity={7} distance={5} decay={1.5} color="#ff9a8a" />);
    add('rl', <><RedLight at={[PX + CAGE_X[1], 2.2, CAGE_Z + 1.0]} i={3} /><RedLight at={[PX + CAGE_X[2], 2.2, CAGE_Z + 1.0]} i={3} /></>);
    const beat = t > KNOCKS[2] + 0.5;
    add('dark', beat ? <pointLight position={[PX, 3, 6]} intensity={-6} distance={14} decay={1.2} color="#000000" /> : null);
  }
  // ================================================================ 5 RULE (the sign is the rule)
  if (n === 'rule') {
    add('pv', <Pavilion t={t} night door={0} lit={sm((t - 19.5) / 0.8) * 0.4} />);
    for (let i = 0; i < 4; i++) add('cg' + i, <Cage p={[PX + CAGE_X[i], CAGE_Y, CAGE_Z]} />);
  }
  // ================================================================ 6 MILO (the weakest kid cannot open a jar) + 7 GRANDPA (the planted line)
  if (n === 'milo' || n === 'grandpa') {
    add('room', <Room t={t} kind="kitchen" />);
    const jarShake = n === 'milo' ? Math.sin(t * 38) * sm((t - 23.1) / 0.3) : 0;
    add('jar', <Jar p={[0, 0.78, 9.72]} shake={jarShake} />);
    const mouth = talk(t, [[TW('me'), TW('weakest') + 0.6]]);
    if (n === 'milo') {
      const strain = sm((t - 23.1) / 0.4);
      R({who: 'kid', p: [0, 0, 9.2], ry: 0, expr: t < 23.0 ? 'smile' : 'angry', hands: {l: {at: [0.075, 0.86, 0.52], palm: [-1, 0, 0], fingers: [0, 0.1, 1]}, r: {at: [-0.075, 0.86, 0.52], palm: [1, 0, 0], fingers: [0, 0.1, 1]}, k: strain},
        lean: 0.15 * strain, nod: 0.18 * strain, t, talk: mouth, blink: true}, 'milo');
      R({who: 'sam', p: [-1.5, 0, 9.9], ry: 2.0, expr: 'laugh', t, blink: true, nod: 0.1}, 'sam');
      R({who: 'nina', p: [1.5, 0, 9.9], ry: -2.0, expr: 'laugh', t: t + 0.4, blink: true, nod: 0.1}, 'nina');
      add('tag', <Tag p={[0, 1.8, 9.2]} cam={cam} text="MILO" badge="WEAKEST" col="#d8283c" s={0.62} on={sm((t - 22.5) / 0.3)} />);
    } else {
      R({who: 'kid', p: [0, 0, 9.2], ry: 0, expr: 'worried', t, blink: true, nod: 0.08}, 'milo');
      const k = sm((t - 25.9) / 0.4);
      R({who: 'ollie', p: [0.62, 0, 9.12], ry: -1.35, expr: 'smile', t, blink: true, nod: 0.05,
        hands: {l: {at: [0.26, 1.14, 9.2], space: 'world', palm: [0, -1, 0], fingers: [-1, 0, 0]}, k}}, 'ollie');
      add('tagg', <Tag p={[0.62, 2.0, 9.12]} cam={cam} text="GRANDPA" badge="" s={0.9} on={sm((t - 25.4) / 0.3)} />);
    }
    add('fk', <FaceKey at={[0, 1.2, 9.2]} cam={cam} i={1.4} c="#fff0d8" />);
  }
  // ================================================================ 8 MIDNIGHT .. 11 FISTS (the twin, in the room)
  if (['midnight', 'twin', 'sorry', 'fists'].includes(n)) {
    const ts = t - T_SHATTER, crack = sm((t - 29.5) / 1.9);
    add('room', <Room t={t} kind="kids" time={t > 29.4 ? '12:00' : '11:59'} />);
    add('mirror', <Mirror p={MIRROR} crack={crack} ts={ts} t={t} glow={ts > 0 ? 1 : 0.3 * crack} />);
    // ---- Milo
    const cover = sm((t - T_COVER) / 0.35), mouthM = talk(t, [[TW('sorry', 1) - 0.05, TW('sorry', 1) + 0.5]]);
    const milo: RobloxP = {who: 'kid', p: MILO_AT, ry: n === 'midnight' ? Math.PI - 0.25 : yawTo(MILO_AT, TWIN_END), t, blink: cover < 0.1,
      expr: cover > 0.5 ? 'scared' : n === 'twin' ? 'scared' : 'worried', hands: cover > 0.01 ? faceHands(cover) : undefined, lean: 0.1 * cover, nod: 0.12 * cover, talk: mouthM, sway: 1};
    R(milo, 'milo');
    if (t > T_COVER - 0.5 && n !== 'midnight') add('tagm', <Tag p={[MILO_AT[0], 1.9, MILO_AT[2]]} cam={cam} text="MILO" badge="" s={0.8} on={sm((t - 33.0) / 0.3) * (1 - sm((t - 38.0) / 0.3))} />);
    // ---- the twin
    if (ts >= 0) {
      const out1 = sm(ts / 1.5), pos0: V3 = lerp3([MIRROR[0] - 0.15, 0, MIRROR[2] + 0.12], TWIN_OUT, out1);
      const u = sm((t - T_CHARGE) / (T_CHARGE_END - T_CHARGE)), uu = Math.pow(Math.max(0, Math.min(1, (t - T_CHARGE) / (T_CHARGE_END - T_CHARGE))), 1.5);
      const charging = t >= T_CHARGE;
      const pos: V3 = charging ? lerp3(TWIN_OUT, TWIN_END, uu) : pos0;
      const walkD = charging ? Math.hypot(pos[0] - TWIN_OUT[0], pos[2] - TWIN_OUT[2]) : ts < 1.5 ? Math.hypot(pos[0] - MIRROR[0], pos[2] - MIRROR[2]) : 0;
      const frozen = t >= T_CHARGE_END;
      const copy = sm((t - (T_COVER + 0.55)) / 0.3), drop = sm((t - T_DROP) / 0.35);
      const hands: RobloxP['hands'] = !frozen ? undefined : t < T_COVER + 0.5 ? fistsUp(1) : drop > 0.01 ? faceHands(copy * (1 - drop)) : faceHands(copy);
      const ry0 = charging || frozen ? yawTo(pos, MILO_AT) : lerp(0, yawTo(TWIN_OUT, MILO_AT), sm((ts - 1.5) / 0.8)), ry = lerp(ry0, 0.12, sm((t - (T_SORRY2 - 0.4)) / 0.5));   // he turns to the camera when he says sorry
      const glow = 1 - sm((t - T_SORRY2) / 0.9), mouthT = talk(t, [[T_SORRY2 - 0.05, T_SORRY2 + 0.5]]);
      const mood: RExpr = glow < 0.3 ? 'sad' : copy > 0.5 && drop < 0.5 ? 'scared' : charging ? 'angry' : 'neutral';
      R({who: 'kid', tint: 'twin', p: pos, ry, expr: mood, eyeGlow: glow, t, blink: false, sway: 1,
        ...(charging && !frozen ? {run: 1, stride: 1.5, walk: walkD / 1.3, stepLen: 1.3, lean: 0.28} : frozen ? {stride: 0, lean: 0.12 * (1 - drop)} : {walk: walkD / 0.5, stepLen: 0.5, stride: 1}),
        hands, talk: mouthT}, 'twin');
      void u;
      if (n === 'twin' || n === 'sorry') add('tagt', <Tag p={[pos[0], 1.95, pos[2]]} cam={cam} text="TWIN" badge="EVIL" col="#d8283c" s={0.8} on={sm((t - 32.4) / 0.3) * (1 - sm((t - 36.2) / 0.3))} />);
      add('rl', <RedLight at={[pos[0], 1.5, pos[2] + 0.7]} i={5.5 * glow + 0.5} />);
      add('fk2', <FaceKey at={[pos[0], 1.1, pos[2]]} cam={cam} i={0.9} c="#ffcfb0" side={-1} />);
    }
    add('fk', <FaceKey at={[MILO_AT[0], 1.15, MILO_AT[2]]} cam={cam} i={1.6} />);
    if (n === 'midnight') add('rl0', <RedLight at={[MIRROR[0] - 0.3, 1.4, MIRROR[2] + 0.6]} i={3 * crack} />);
  }
  // ================================================================ 12 COPY (flashback: Jax hits first, his twin hits back harder)
  if (n === 'copy') {
    add('pv', <Pavilion t={t} night />);
    const hit = (t0: number, big: number) => ({r: sm((t - t0) / 0.1) * (1 - sm((t - t0 - 0.16) / 0.2)), big});
    const j = hit(42.2, 0.6), w = hit(42.7, 1.0), j2 = hit(43.2, 0.6), w2 = hit(43.7, 1.0);
    const jax = Math.max(j.r, j2.r), twn = Math.max(w.r, w2.r);
    const knock = sm((t - 42.75) / 0.25) * 0.9 + sm((t - 43.75) / 0.25) * 0.9;
    const jaxP: V3 = [PX - 0.75 - knock * 0.7, 0, 9.0], twP: V3 = [PX + 0.75 + knock * 0.12, 0, 9.0];
    R({who: 'sam', p: jaxP, ry: Math.PI / 2, expr: knock > 0.3 ? 'scared' : 'angry', t, hands: {r: {at: [-0.15, 1.15, lerp(0.2, 0.78, jax)], palm: [0, 0, 1], fingers: [0, 1, 0.2]}, l: {at: [0.22, 1.05, 0.3]}, k: 1}, lean: 0.1 + 0.2 * jax, nod: 0.1}, 'jax');
    R({who: 'sam', tint: 'twin', p: twP, ry: -Math.PI / 2, expr: 'angry', t, hands: {l: {at: [0.15, 1.15, lerp(0.2, 0.95, twn)], palm: [0, 0, 1], fingers: [0, 1, 0.2]}, r: {at: [-0.22, 1.05, 0.3]}, k: 1}, lean: 0.12 + 0.3 * twn, nod: 0.1}, 'jt');
    add('tag1', <Tag p={[jaxP[0], 2.0, 9.0]} cam={cam} text="JAX" badge="HIT FIRST" col="#e08a1e" s={1.0} on={1} />);
    add('tag2', <Tag p={[twP[0], 2.0, 9.0]} cam={cam} text="TWIN" badge="HARDER" col="#d8283c" s={1.0} on={sm((t - 42.5) / 0.3)} />);
    add('rl', <RedLight at={[twP[0], 1.4, 9.8]} i={4} />);
  }
  // ================================================================ 13 DAWN (doors open, two kids walk out hand in hand) + 17 END
  if (n === 'dawn' || n === 'end') {
    const door = n === 'dawn' ? sm((t - T_DOOR) / 1.2) : 1;
    add('pv', <Pavilion t={t} night={false} door={door} lit={door} />);
    const ADULTS: [RWho, number, RExpr][] = [['dad', -4.2, 'wow'], ['mom', -1.8, 'wow'], ['mrsgreen', 1.8, 'wow'], ['ollie', 4.2, 'wow']];
    if (n === 'dawn') {
      ADULTS.forEach(([w, x, e], i) => R({who: w, p: [PX + x, 0, 8.0 + (i % 2) * 0.7], ry: Math.PI + (x > 0 ? -0.12 : 0.12), expr: t > 47.4 ? e : 'neutral', t: t + i, blink: true, nod: 0.03}, 'ad' + i));
      const u = sm((t - 46.0) / 3.6), z = lerp(-0.4, 4.4, u), walk = (z + 0.4) / 0.5;
      const hand: V3 = [PX, 0.62, z + 0.1];
      R({who: 'kid', p: [PX - 0.34, lerp(0.4, 0.4, 0), z], ry: 0, walk, stepLen: 0.5, stride: u > 0 && u < 1 ? 1 : 0, expr: 'worried', t, hands: {l: {at: hand, space: 'world', palm: [1, 0, 0]}, r: {at: [-0.26, 0.75, 0.1]}, k: 1}, blink: true}, 'milo');
      R({who: 'kid', tint: 'twin', p: [PX + 0.34, lerp(0.4, 0.4, 0), z], ry: 0, walk, stepLen: 0.5, stride: u > 0 && u < 1 ? 1 : 0, expr: 'neutral', eyeGlow: 0, t: t + 0.2, hands: {r: {at: hand, space: 'world', palm: [-1, 0, 0]}, l: {at: [0.26, 0.75, 0.1]}, k: 1}, blink: true}, 'twin');
    } else {
      ADULTS.forEach(([w, x, e], i) => R({who: w, p: [PX + x, 0.4, 3.6 + (i % 2) * 0.5], ry: 0, expr: e === 'wow' && t > 61.0 ? 'sad' : 'neutral', t: t + i, blink: true}, 'ad' + i));
      const hand: V3 = [PX, 0.62, 6.3];
      R({who: 'kid', p: [PX - 0.34, 0, 6.2], ry: 0.05, expr: 'smile', t, hands: {l: {at: hand, space: 'world', palm: [1, 0, 0]}, r: {at: [-0.26, 0.75, 0.1]}, k: 1}, blink: true, talk: talk(t, [[TW('asked') - 1.0, TW('asked') + 1.0]])}, 'milo');
      R({who: 'kid', tint: 'twin', p: [PX + 0.34, 0, 6.2], ry: -0.05, expr: 'smile', eyeGlow: 0, t: t + 0.2, hands: {r: {at: hand, space: 'world', palm: [-1, 0, 0]}, l: {at: [0.26, 0.75, 0.1]}, k: 1}, blink: true}, 'twin');
      add('tm', <Tag p={[PX - 0.34, 2.05, 6.2]} cam={cam} text="MILO" badge="" s={0.8} on={sm((t - 60.0) / 0.3)} />);
      add('tt', <Tag p={[PX + 0.34, 2.45, 6.2]} cam={cam} text="TWIN" badge="FRIEND" col="#2aa84a" s={0.8} on={sm((t - 60.2) / 0.3)} />);
    }
    add('fk', <FaceKey at={[PX, 1.1, n === 'dawn' ? lerp(-0.4, 4.4, sm((t - 46.0) / 3.6)) : 6.2]} cam={cam} i={1.4} c="#fff0d8" />);
  }
  // ================================================================ 14 REFLECT + 16 NOREFLECT (shop window)
  if (n === 'reflect' || n === 'noreflect') {
    const wide = n === 'noreflect';
    add('sky', <SkyDome night={false} />);
    add('gr', <Plaza at={PL2} />);
    // shop front: wall left / right of the pane, dark shop interior behind it
    const pw = wide ? 7.4 : 2.6, px0 = wide ? QX : QX + 1.0;
    add('wl', <><mesh position={[px0 - pw / 2 - 4, 2.1, -0.1]} castShadow receiveShadow><boxGeometry args={[8, 4.2, 0.3]} /><meshStandardMaterial color="#c9854a" roughness={0.8} /></mesh>
      <mesh position={[px0 + pw / 2 + 4, 2.1, -0.1]} castShadow receiveShadow><boxGeometry args={[8, 4.2, 0.3]} /><meshStandardMaterial color="#c9854a" roughness={0.8} /></mesh>
      <mesh position={[px0, 3.5, -0.1]} castShadow><boxGeometry args={[pw + 0.2, 1.4, 0.3]} /><meshStandardMaterial color="#c9854a" roughness={0.8} /></mesh>
      <mesh position={[px0, 0.15, -0.1]} castShadow><boxGeometry args={[pw + 0.2, 0.3, 0.3]} /><meshStandardMaterial color="#9a6236" roughness={0.8} /></mesh>
      <mesh position={[px0, 1.9, -3.8]}><boxGeometry args={[pw + 10, 4, 0.2]} /><meshStandardMaterial color="#1e2230" roughness={0.9} /></mesh>
      <mesh position={[px0, 0.01, -2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[pw + 10, 4]} /><meshStandardMaterial color="#2b2f3d" roughness={0.9} /></mesh></>);
    add('pane', <Pane p={[px0, 0.3, 0]} w={pw} h={2.6} sky={wide ? '#9fb4cc' : '#b9cde4'} op={wide ? 0.9 : 0.55} />);
    if (n === 'reflect') {
      const MOM: V3 = [QX + 0.7, 0, 1.3], ws = 49.7, we = 52.55, wave = sm((t - ws) / 0.4) * (1 - sm((t - we) / 0.4)), wl = sm((t - 1.0 - ws) / 0.4) * (1 - sm((t - 1.0 - we) / 0.4));
      R({who: 'mom', p: MOM, ry: Math.PI + 0.12, expr: 'smile', wave: wave * 0.9, waveT: t, t, blink: true}, 'mom');
      const swing = Math.sin((t - 1.0) * 9);
      R({who: 'mom', p: [MOM[0], 0, -MOM[2]], ry: 0.12, expr: 'smile', t: t - 1.0, blink: true,
        hands: wl > 0.01 ? {l: {at: [0.32, 1.55 + 0.07 * swing, 0.12], palm: [0, 0, 1], fingers: [0.4 * swing, 1, 0], elbow: [0.7, -1, 0]}, k: wl} : undefined}, 'refl');
      add('tag', <Tag p={[MOM[0], 1.95, MOM[2]]} cam={cam} text="MOM" badge="" s={0.9} on={sm((t - 49.8) / 0.3)} />);
      add('fk', <FaceKey at={[MOM[0], 1.2, MOM[2]]} cam={cam} i={1.2} />);
      add('fk2', <pointLight position={[MOM[0], 1.5, -0.7]} intensity={5} distance={4} decay={1.6} color="#cfe0ff" />);
    } else {
      [['dad', -2.7], ['mrsgreen', -0.9], ['ollie', 0.9], ['mom', 2.7]].forEach(([w, dx], i) => {
        R({who: w as RWho, p: [QX + (dx as number), 0, 1.3], ry: 0, expr: 'smile', t: t + i, blink: true}, 'ad' + i);
        add('tag' + i, <Tag p={[QX + (dx as number), 1.95, 1.3]} cam={cam} text="ADULT" badge="TWIN" col="#d8283c" s={0.8} on={sm((t - 57.9 - i * 0.18) / 0.3)} />); });
      add('fk', <FaceKey at={[QX, 1.2, 1.3]} cam={cam} i={1.4} />);
    }
  }
  // ================================================================ 15 CAGE (Mom's monster)
  if (n === 'cage') {
    add('pv', <Pavilion t={t} night />);
    for (let i = 0; i < 4; i++) add('cg' + i, <Cage p={[PX + CAGE_X[i], CAGE_Y, CAGE_Z]} />);
    R(monster('mom', [PX + CAGE_X[1], CAGE_Y, CAGE_Z + 0.1], 0.1, t, {lean: 0.3, nod: 0.12, expr: 'sad', t}), 'mm');
    (['sam', 'leo', 'maya'] as RWho[]).forEach((w, i) => R(monster(w, [PX + [CAGE_X[0], CAGE_X[2], CAGE_X[3]][i], CAGE_Y, CAGE_Z + 0.1], 0, t, {t: t + i}), 'mo' + i));
    add('rl', <RedLight at={[PX + CAGE_X[1], 2.2, CAGE_Z + 1.0]} i={4} />);
    add('cf', <pointLight position={[PX + CAGE_X[1], 1.5, CAGE_Z + 1.3]} intensity={7} distance={5} decay={1.5} color="#ff9a8a" />);
    add('tag', <Tag p={[PX + CAGE_X[1], 3.7, CAGE_Z]} cam={cam} text="MOM" badge="LOST" col="#d8283c" s={1.2} on={sm((t - 55.2) / 0.3)} />);
  }
  return <>{out}</>;
};
export const SetAfter: React.FC<Props> = () => null;
