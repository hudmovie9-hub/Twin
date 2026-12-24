// 07 SHRINK: "In this town, lies make you shrink." One set per shot, all near the origin. Camera = CAM() below.
// Hero = 'sam' (cap), Mia = 'maya' (little sister), shrinking = the character's `big` scale.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb} from '../../engine/kits/suburb/suburb';
import {Bedroom} from '../../engine/kits/suburb/bedroom';
import {Roblox, type RobloxP} from '../../engine/chars/roblox';
import {Tag} from '../../engine/kits/twin/props';
import type {Cam} from '../../engine/camera/camera';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {WORDS, SHOT_REAL, END_REAL} from './timeline';
import {MOUTH} from './mouth';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'shrink/voice.mp3', bed: 'shrink/bed.mp3'};
export const useSetData = () => useMats();
type Props = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];

const cl = (x: number) => Math.min(1, Math.max(0, x));
const sm = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const L3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
/** voice time of the n-th `word` at or after the start of `shot` */
const at = (shot: string, word: string, n = 1) => {
  const nm = (s: string) => s.toLowerCase().replace(/[^a-z']/g, ''); let k = 0;
  for (const w of WORDS) if (w[1] >= SHOT_REAL[shot] - 0.02 && nm(w[0]) === word && ++k === n) return w[1];
  return SHOT_REAL[shot];
};
const talk = (t: number, a: number, b: number) => (t < a || t > b ? 0 : (MOUTH[Math.round(t * 30)] ?? 0));
const STARTS = Object.entries(SHOT_REAL).sort((a, b) => a[1] - b[1]);
const span = (n: string): [number, number] => { const i = STARTS.findIndex((s) => s[0] === n); return [STARTS[i][1], i + 1 < STARTS.length ? STARTS[i + 1][1] : END_REAL]; };

// ---------------------------------------------------------------- places
const STREET: V3 = [0, 0.1, 7];           // hero mark on the pavement (faces +z = camera)
const P = (x: number, y = 0, z = 0): V3 => [STREET[0] + x, STREET[1] + y, STREET[2] + z];

// ---------------------------------------------------------------- camera: [look at, camera offset from it, push in 0..1]
type Shot = (t: number, u: number) => [V3, V3, number?];
const full: Shot = () => [P(0, 0.85), [0, 0.35, 4.0]];
const med: Shot = () => [P(0, 1.05), [0, 0.15, 2.5]];
const face: Shot = () => [P(0, 1.12), [0.15, 0.08, 1.7]];
const low = (h: number, dist: number): Shot => () => [P(0, h), [0, dist * 0.25, dist]];
const SEWER = ['found', 'rice', 'why', 'surprise', 'open', 'phones', 'note', 'note_2', 'sold', 'guy', 'rise', 'truth', 'confess', 'confess_2', 'grow'];
const waterAt = (t: number) => lerp(0.02, 0.62, sm((t - SHOT_REAL.rise) / 6));
const CAMS: Record<string, Shot> = {
  rule: () => [P(0, 0.75), [0, 0.45, 3.6]],
  pizza: () => [P(0, 1.05), [0.4, 0.2, 3.9]], pizza_2: () => [P(0, 0.22), [0, 0.35, 1.25]],
  homework: () => [P(0.05, 0.75), [-0.3, 0.3, 3.8]], homework_2: () => [P(0.15, 0.3), [0, 0.9, 3.8]],
  sweater: () => [P(0, 0.95), [0.3, 0.45, 3.9]], sweater_2: () => [P(0.1, 0.55), [0, 0.9, 3.4]],
  me: face, me_2: low(0.55, 2.4),
  mia: () => [P(0.2, 0.8), [0, 0.3, 3.4]], mia_2: () => [P(0.45, 1.0), [0, 0.2, 2.2]],
  jealous: face, jealous_2: low(0.6, 2.2),
  walk: () => [P(0, 0.85), [1.2, 0.5, 4.4]], where: () => [P(-0.5, 1.05), [0.5, 0.15, 2.2]],
  garage: () => [P(0.45, 0.8), [-0.3, 0.2, 2.5]], lost: () => [P(0.45, 0.6), [-0.2, 0.3, 2.5]],
  ok: () => [P(-0.45, 1.0), [0.4, 0.15, 2.3]], fine: () => [P(0.45, 0.5), [-0.2, 0.3, 2.2]],
  knees: () => [P(0.1, 0.55), [0, 0.45, 3.0]], notfine: () => [P(-0.3, 0.9), [0.3, 0.2, 2.7]],
  yell: () => [P(0.45, 0.3), [0, 0.2, 1.3], 0.2], tiny: () => [P(0.15, 0.25), [0, 0.6, 2.0]], box: () => [P(0.45, 0.18), [0.1, 0.25, 1.1]],
  dog: () => [P(0.1, 0.4), [0, 0.45, 3.0]], grab: (t) => [P(lerp(0.4, 2.4, cl((t - SHOT_REAL.grab - 0.5) / 1.6)), 0.4), [0.2, 0.6, 3.6], 0], rain: () => [P(0, 1.1), [0, 0.3, 4.6]],
  drop: () => [P(0, 0.4), [0.3, 0.9, 3.4]], drain: () => [P(0, 0.05), [0, 1.3, 1.7], 0.25],
  fish: () => [P(-0.2, 0.55), [1.2, 0.8, 3.0]], fish_2: () => [P(0, 0.55), [0.5, 0.8, 3.0]],
  reach: () => [P(-0.1, 0.35), [1.0, 0.7, 2.6]], reach_2: () => [P(0, 0.45), [0.6, 0.8, 2.8]],
  only: face, sky: () => [P(0, 1.2), [0, -0.55, 2.1]], shrink: () => [P(0, 0.55), [0, 0.6, 3.2]],
  never: () => [P(0, 0.35), [0.2, 0.3, 1.7]], jump: () => [P(0, 0.25), [0.6, 1.0, 2.2], 0.3],
  found: () => [[0, 0.9, 0], [0, 0.9, 5.0]], rice: () => [[0.6, 0.9, 0], [0, 2.2, 7.5], -0.2], why: () => [[-0.7, 1.15, 0], [0.5, 0.2, 2.3]],
  surprise: () => [[0.7, 1.1, 0], [-0.4, 0.2, 2.3]], open: () => [[0, 0.7, 0.2], [0, 1.0, 3.4]], phones: () => [[0, 0.75, 0.3], [0, 0.8, 2.0], 0.15],
  note: () => [[0, 0.9, 0.6], [0, 0.25, 3.3]], note_2: () => [[0, 0.9, 0.6], [0, 0.1, 2.9]],
  sold: () => [[0.7, 1.45, 0], [-0.2, 0.15, 3.3]], guy: () => [[-0.7, 1.15, 0], [0.2, 0.1, 2.0]],
  rise: () => [[0, 1.0, 0], [0, 0.8, 5.0]], truth: () => [[0, 1.6, 0], [0, -0.8, 4.0]],
  confess: () => [[-0.7, 1.15, 0], [0.4, 0.1, 2.0]], confess_2: () => [[-0.6, 1.15, 0], [0.3, 0.05, 1.7]],
  grow: (t) => [[0, lerp(1.0, 2.1, sm((t - at('grow', 'tree')) / 0.8)), 0], [0, 0.4, 7.4]],
  grow_2: () => [P(0, 0.7), [0.6, 0.9, 3.6]],
  miagrow: () => [P(0.05, 0.75), [-0.2, 0.5, 3.5]], scared: () => [P(0.1, 0.75), [-0.3, 0.3, 3.1]], sized: () => [P(0, 0.85), [0, 0.3, 3.6]],
  night: () => [[0, 0.8, 9.3], [0, 0.45, 3.2]], ask: () => [[0.5, 0.95, 9.3], [-0.2, 0.15, 2.0]],
  win: () => [[-0.45, 1.05, 9.3], [0.3, 0.1, 1.9]], nah: () => [[-0.45, 1.12, 9.3], [0.1, 0.02, 1.35], 0.15],
  phone: (t) => [[0, 0.95, 9.3], [0, 0.05, lerp(3.0, 1.35, sm((t - SHOT_REAL.phone - 0.6) / 1.5))]],
};
export const CAM = (rt: number): Cam => {
  const name = shotAt(rt * 30).name, [a, b] = span(name), u = cl((rt - a) / Math.max(0.1, b - a));
  const [look, off, push = 0.1] = (CAMS[name] ?? full)(rt, u);
  const k = 1 - push * u, l = new THREE.Vector3(...look); if (SEWER.includes(name)) l.y += waterAt(rt) - 0.02; const p = l.clone().add(new THREE.Vector3(...off).multiplyScalar(k));
  return {p, l, fov: 38, roll: 0, yaw: 0, pitch: 0, blur: 0, key: name, focus: p.distanceTo(l), cInf: 6, setup: {} as any, shot: name, anchor: l};
};

// ---------------------------------------------------------------- small props
const Box: React.FC<{p: V3; s: V3; c: string; r?: V3; e?: number; rough?: number}> = ({p, s, c, r = [0, 0, 0], e = 0, rough = 0.65}) => (
  <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={s} /><meshStandardMaterial color={c} roughness={rough} emissive={c} emissiveIntensity={e} /></mesh>);
const Cyl: React.FC<{p: V3; rad: number; h: number; c: string; r?: V3}> = ({p, rad, h, c, r = [0, 0, 0]}) => (
  <mesh position={p} rotation={r} castShadow receiveShadow><cylinderGeometry args={[rad, rad, h, 24]} /><meshStandardMaterial color={c} roughness={0.6} /></mesh>);
const Ring: React.FC<{p: V3; R: number; r: number; c: string; rot?: V3; arc?: number}> = ({p, R, r, c, rot = [0, 0, 0], arc = Math.PI * 2}) => (
  <mesh position={p} rotation={rot} castShadow><torusGeometry args={[R, r, 10, 36, arc]} /><meshStandardMaterial color={c} roughness={0.45} /></mesh>);
const textTex = new Map<string, THREE.Texture>();
const Sign: React.FC<{p: V3; w: number; h: number; lines: string[]; bg?: string; fg?: string; r?: V3}> = ({p, w, h, lines, bg = '#fffdf2', fg = '#222', r = [0, 0, 0]}) => {
  const key = lines.join('|') + bg + w + h;
  if (!textTex.has(key)) { const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * h / w); const g = c.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const fs = Math.min(c.height / (lines.length + 0.7), 1600 / Math.max(...lines.map((l) => l.length))); g.font = `900 ${fs}px "Archivo Black", sans-serif`;
    lines.forEach((l, i) => g.fillText(l, 512, c.height / 2 + (i - (lines.length - 1) / 2) * fs * 1.2));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; textTex.set(key, t); }
  return <mesh position={p} rotation={r}><planeGeometry args={[w, h]} /><meshBasicMaterial map={textTex.get(key)!} toneMapped={false} /></mesh>;
};
const Bike: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => (<group position={p} scale={s}>
  {[-0.45, 0.45].map((x) => <Ring key={x} p={[x, 0.32, 0]} R={0.3} r={0.035} c="#1c1c22" />)}
  <Box p={[0, 0.46, 0]} s={[0.66, 0.05, 0.05]} c="#e8447a" /><Box p={[-0.23, 0.45, 0]} s={[0.05, 0.42, 0.05]} c="#e8447a" r={[0, 0, -0.6]} />
  <Box p={[0.32, 0.55, 0]} s={[0.05, 0.55, 0.05]} c="#e8447a" r={[0, 0, 0.4]} /><Box p={[-0.14, 0.68, 0]} s={[0.22, 0.06, 0.1]} c="#222228" />
  <Box p={[0.2, 0.84, 0]} s={[0.05, 0.05, 0.34]} c="#c9ccd4" /></group>);
const GiftBox: React.FC<{p: V3; s?: number; open?: number}> = ({p, s = 1, open = 0}) => (<group position={p} scale={s}>
  <Box p={[0, 0.2, 0]} s={[0.55, 0.4, 0.45]} c="#2f7fe0" /><Box p={[0, 0.2, 0]} s={[0.1, 0.41, 0.46]} c="#ffd23a" />
  <group position={[0, 0.42, -0.23]} rotation={[-2.0 * open, 0, 0]}><Box p={[0, 0.04, 0.23]} s={[0.6, 0.09, 0.5]} c="#2f7fe0" /><Box p={[0, 0.045, 0.23]} s={[0.11, 0.095, 0.51]} c="#ffd23a" />
    <Ring p={[-0.07, 0.14, 0.23]} R={0.07} r={0.022} c="#ffd23a" /><Ring p={[0.07, 0.14, 0.23]} R={0.07} r={0.022} c="#ffd23a" /></group></group>);
const Headphones: React.FC<{p: V3; s?: number; r?: V3}> = ({p, s = 1, r = [0, 0, 0]}) => (<group position={p} scale={s} rotation={r}>
  <Ring p={[0, 0, 0]} R={0.22} r={0.035} c="#e9e9ef" arc={Math.PI} />{[-0.22, 0.22].map((x) => <group key={x}><Cyl p={[x, -0.03, 0]} rad={0.11} h={0.1} c="#d8283c" r={[0, 0, Math.PI / 2]} /></group>)}</group>);
const Dog: React.FC<{p: V3; ry: number; run?: number}> = ({p, ry, run = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <Box p={[0, 0.34, 0]} s={[0.3, 0.28, 0.6]} c="#c98a45" /><Box p={[0, 0.58, 0.36]} s={[0.3, 0.28, 0.28]} c="#d69a55" />
  <Box p={[0, 0.53, 0.55]} s={[0.17, 0.13, 0.14]} c="#e8c290" /><Box p={[0, 0.57, 0.63]} s={[0.07, 0.05, 0.03]} c="#201510" />
  {[-0.08, 0.08].map((x) => <Box key={x} p={[x, 0.63, 0.505]} s={[0.045, 0.06, 0.015]} c="#201510" />)}
  {[-0.17, 0.17].map((x) => <Box key={x} p={[x, 0.68, 0.34]} s={[0.07, 0.2, 0.12]} c="#8a5528" />)}
  <Box p={[0, 0.5, -0.36]} s={[0.07, 0.24, 0.07]} c="#c98a45" r={[-0.7, 0, Math.sin(run * 14) * 0.5]} />
  {[[-0.1, 0.22], [0.1, 0.22], [-0.1, -0.22], [0.1, -0.22]].map(([x, z], i) => <Box key={i} p={[x, 0.12, z + Math.sin(run * 16 + i * 1.7) * 0.07 * (run ? 1 : 0)]} s={[0.09, 0.24, 0.09]} c="#b87c3c" />)}</group>);
const Drain: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <Box p={[0, 0.004, 0]} s={[0.9, 0.006, 0.7]} c="#08090c" rough={1} />
  {[-0.3, -0.15, 0, 0.15, 0.3].map((x) => <Box key={x} p={[x, 0.02, 0]} s={[0.045, 0.02, 0.72]} c="#6d717a" />)}
  {[-0.36, 0.36].map((z) => <Box key={z} p={[0, 0.02, z]} s={[0.96, 0.025, 0.05]} c="#6d717a" />)}</group>);
const Rain: React.FC<{t: number; c: V3}> = ({t, c}) => (<group position={c}>{Array.from({length: 170}, (_, i) => {
  const h = (k: number) => { const v = Math.sin(i * k) * 43758.5453; return v - Math.floor(v); };
  return <mesh key={i} position={[(h(12.9) - 0.5) * 7, 3.6 - ((h(3.7) * 3.6 + t * 6) % 3.6), (h(78.2) - 0.5) * 5]}><boxGeometry args={[0.008, 0.2, 0.008]} /><meshBasicMaterial color="#bcd4ff" transparent opacity={0.55} /></mesh>; })}</group>);
/** the world inside the drain: brick tunnel, water, giant litter (so they read as tiny) */
const Sewer: React.FC<{t: number; water: number}> = ({t, water}) => (<group>
  <Box p={[0, -0.2, 0]} s={[14, 0.2, 10]} c="#1a2228" /><Box p={[0, 3, -3.2]} s={[14, 7, 0.3]} c="#3a302c" />
  {Array.from({length: 66}, (_, i) => <Box key={i} p={[-6 + (i % 11) * 1.2 + (Math.floor(i / 11) % 2) * 0.55, 0.3 + Math.floor(i / 11) * 0.6, -3.0]} s={[1.08, 0.5, 0.12]} c={i % 3 ? '#6a4438' : '#5a3a32'} />)}
  <mesh position={[0, water, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[14, 8]} /><meshStandardMaterial color="#2b8a9a" transparent opacity={0.72} roughness={0.12} metalness={0.3} /></mesh>
  {[0, 1, 2, 3, 4].map((i) => <Ring key={i} p={[((i * 2.7 + t * 0.6) % 8) - 4, water + 0.02, -1.8 + i * 0.75]} R={0.3 + (i % 3) * 0.15} r={0.012} c="#bfe9ee" rot={[Math.PI / 2, 0, 0]} />)}
  <group position={[2.3, water + 0.12, -1.5]} rotation={[0, t * 0.15, 0.08]}><Cyl p={[0, 0, 0]} rad={0.75} h={0.28} c="#d8283c" /><Cyl p={[0, 0.16, 0]} rad={0.6} h={0.05} c="#eeeeee" /></group>
  <Cyl p={[-2.6, water + 0.15, -1.7]} rad={0.13} h={4} c="#f2c94c" r={[0, 0.5, Math.PI / 2]} />
  <pointLight position={[0, 4.2, 0.8]} intensity={40} distance={11} decay={1.5} color="#d7ecff" /><pointLight position={[-3, 1.8, 2.5]} intensity={9} distance={8} decay={1.5} color="#ffd9a0" /></group>);

const Street = () => <Suburb />;
const Fill: React.FC<{cam: THREE.Vector3; at: V3; i?: number; c?: string}> = ({cam, at: a, i = 1.6, c = '#fff0dc'}) => {
  const d = new THREE.Vector3(cam.x - a[0], 0, cam.z - a[2]).normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.7);
  return <pointLight position={[a[0] + d.x * 1.1, a[1] + 1.1, a[2] + d.z * 1.1]} intensity={i} distance={4} decay={1.7} color={c} />;
};

export const SetBefore: React.FC<Props> = ({f, cam}) => {
  const n = shotAt(f).name, t = f / 30, [a] = span(n), lt = t - a;
  const out: React.ReactNode[] = [];
  const add = (node: React.ReactNode) => out.push(<React.Fragment key={'n' + out.length}>{node}</React.Fragment>);
  const R = (c: RobloxP, key: string) => out.push(<Roblox key={key} c={{t, blink: true, ...c}} />);
  const hero = (p: V3, o: Partial<RobloxP> = {}) => R({who: 'sam', p, ry: 0, expr: 'neutral', ...o}, 'hero');
  const mia = (p: V3, size: number, o: Partial<RobloxP> = {}) => R({who: 'maya', p, ry: 0, expr: 'smile', big: 0.85 * size, ...o}, 'mia');
  const tag = (p: V3, text: string, badge = '', col = '#d8283c', s = 0.75) => add(<Tag p={p} cam={cam} text={text} badge={badge} col={col} s={s} />);
  const say = (a0: number, dur = 1.6) => talk(t, a0 - 0.05, a0 + dur);
  const shrinkTo = (from: number, to: number, t0: number, d = 0.5) => lerp(from, to, sm((t - t0) / d)) * (t > t0 && t < t0 + d ? 1 + 0.06 * Math.sin(t * 45) : 1);
  const faceEach = (x: number, dir: number) => ({p: P(x), ry: dir});

  // ================================================================ the rule + three jokes
  if (n === 'rule') { add(<Street />); hero(P(0), {big: shrinkTo(1, 0.35, at('rule', 'shrink'), 0.6), expr: t > at('rule', 'shrink') ? 'wow' : 'grin', talk: say(0, 1.0)});
    tag(P(0, 1.65), 'THE RULE', '', '#d8283c', 0.85); }
  if (n === 'pizza' || n === 'pizza_2') { add(<Street />);
    const s = n === 'pizza' ? 1 : shrinkTo(1, 0.22, at('pizza_2', 'size') - 0.3);
    R({who: 'ollie', p: P(0), ry: 0, expr: s < 0.6 ? 'scared' : 'grin', big: s, talk: n === 'pizza' ? say(at('pizza', 'five'), 0.8) : 0,
      hands: s > 0.6 ? {l: {at: [0.17, 0.92, 0.36], palm: [0, 1, 0]}, r: {at: [-0.17, 0.92, 0.36], palm: [0, 1, 0]}, k: 1} : undefined}, 'pz');
    add(n === 'pizza' ? <group position={P(0, 0.98, 0.42)}><Box p={[0, 0, 0]} s={[0.52, 0.07, 0.48]} c="#e8ddc4" /><Sign p={[0, 0.037, 0]} w={0.44} h={0.4} lines={['PIZZA']} bg="#c8342c" fg="#fff" r={[-Math.PI / 2, 0, 0]} /></group>
      : <group position={P(0.32, 0.03, 0.05)}><Cyl p={[0, 0, 0]} rad={0.15} h={0.03} c="#b4301f" /><Cyl p={[0, 0.018, 0]} rad={0.12} h={0.012} c="#c84a32" /></group>);
    if (n === 'pizza') tag(P(0, 2.0), 'PIZZA', '5 MIN', '#e08a1e', 0.9); }
  if (n === 'homework') { add(<Street />);
    const s = shrinkTo(1, 0.4, at('homework', 'ate'));
    R({who: 'nina', p: P(-0.35), ry: 0.35, expr: s < 0.7 ? 'scared' : 'smile', big: s, talk: say(a, 1.8)}, 'cm');
    add(<Dog p={P(0.55, 0, 0.1)} ry={-0.7} />); tag(P(-0.15, 1.6), 'CLASSMATE', '', '#2a7be0', 0.7); }
  if (n === 'homework_2') { add(<Street />);
    const x = lerp(1.2, -0.3, sm(lt / 1.0));
    R({who: 'nina', p: P(0.25, 0, 0.25), ry: 0.2, expr: 'scared', big: 0.14, t: t}, 'cm');
    add(<Dog p={P(x, 0, -0.15)} ry={-1.2 + Math.sin(lt * 5) * 0.7} run={t} />);
    add(<Sign p={P(x - 0.3, 0.5, 0.1)} w={0.22} h={0.28} lines={['HOME', 'WORK', '?']} r={[0, 0, 0.2]} />); }
  if (n === 'sweater' || n === 'sweater_2') {
    add(<Street />);
    const sleeve = <group position={P(0.55, 0.16, 0.3)} rotation={[0, 0.25, 0]}><Cyl p={[0, 0, 0]} rad={0.16} h={0.85} c="#8a2f8f" r={[0, 0, Math.PI / 2]} />
      {[-0.28, -0.12, 0.04, 0.2].map((x) => <Ring key={x} p={[x, 0, 0]} R={0.163} r={0.022} c="#f0c23a" rot={[0, Math.PI / 2, 0]} />)}<Ring p={[0.43, 0, 0]} R={0.12} r={0.045} c="#f0c23a" rot={[0, Math.PI / 2, 0]} /></group>;
    if (n === 'sweater') { const s = shrinkTo(1, 0.18, at('sweater', 'loved'), 0.8);
      R({who: 'dad', p: P(-0.2), ry: 0.1, expr: s < 0.6 ? 'scared' : 'grin', big: s, talk: say(a, 2.0)}, 'dad'); tag(P(0.05, 1.7), 'DAD', '', '#2aa84a', 0.8); }
    else { mia(P(-0.55), 1, {ry: 0.6, expr: 'worried'}); hero(P(0.55, 0, -0.3), {ry: -0.4, nod: 0.35, lean: 0.25, expr: 'worried'}); R({who: 'dad', p: P(0.8, 0.02, 0.5), ry: -0.5, expr: 'scared', big: 0.16}, 'dad'); }
    add(sleeve); add(<Fill cam={cam} at={P(0, 0.6)} i={1.0} />);
  }
  // ================================================================ me + Mia
  if (n === 'me') { add(<Street />); hero(P(0), {expr: 'grin', talk: say(a, 2.2), nod: -0.06}); tag(P(0, 1.85), 'ME', 'HONEST?', '#2aa84a'); }
  if (n === 'me_2') { add(<Street />); const s = shrinkTo(1, 0.7, a + 0.05); hero(P(0), {expr: 'worried', big: s, talk: say(a, 2.0)}); tag(P(0, 1.45), 'ME', 'LIAR', '#d8283c', 0.65); }
  if (n === 'mia' || n === 'mia_2') { add(<Street />); hero(P(-0.45), {ry: 0.25, expr: n === 'mia' ? 'neutral' : 'sad'}); mia(P(0.45), 1, {ry: -0.15, expr: 'grin'});
    tag(P(0.35, 1.55), 'MIA', 'PERFECT', '#2aa84a', 0.55); add(<group position={P(0.45, 1.3)}><Ring p={[0, 0.02, 0]} R={0.16} r={0.018} c="#ffd23a" rot={[Math.PI / 2.2, 0, 0]} /></group>); }
  if (n === 'jealous' || n === 'jealous_2') { add(<Street />); const s = n === 'jealous' ? 1 : shrinkTo(1, 0.65, a + 0.2);
    hero(P(0), {expr: n === 'jealous' ? 'smile' : 'sad', big: s, talk: say(a, 1.2)}); }
  // ================================================================ the bike
  if (n === 'walk') { add(<Street />); const k = sm(lt / 2.0), x = lerp(2.4, 0.5, k);
    hero(P(-0.55), {ry: 0.9, expr: t > at('walk', 'noticed') - 0.3 ? 'wow' : 'neutral'});
    mia(P(x), 1, {ry: k < 0.95 ? -Math.PI / 2 : -0.9, walk: (2.4 - x) / 0.42, stepLen: 0.42, stride: k < 0.97 ? 1 : 0, expr: 'worried'});
    tag(P(-0.1, 1.9), 'BIRTHDAY', '', '#e08a1e', 0.75); }
  if (['where', 'garage', 'lost', 'ok', 'fine', 'knees', 'notfine'].includes(n)) { add(<Street />);
    let s = shrinkTo(1, 0.74, at('lost', 'foot'), 0.45); if (t >= SHOT_REAL.fine) s = shrinkTo(0.74, 0.62, at('fine', 'fine'), 0.3); if (t >= SHOT_REAL.knees) s = shrinkTo(0.62, 0.4, at('knees', 'shrank'), 0.5);
    hero(P(-0.5), {ry: 0.75, expr: n === 'where' ? 'neutral' : 'worried', nod: s < 0.6 ? 0.3 : 0.05,
      talk: n === 'where' ? say(a, 1.1) : n === 'ok' ? say(a, 1.4) : n === 'notfine' ? say(a, 0.9) : 0});
    mia(P(0.45), s, {ry: -0.65, expr: n === 'garage' || n === 'fine' ? 'smile' : 'worried', nod: -0.1,
      talk: n === 'garage' ? say(at('garage', 'in'), 0.9) : n === 'fine' ? say(a, 0.9) : 0}); }
  if (n === 'yell') { add(<Street />); mia(P(0.45), 0.4 * (1 + 0.1 * Math.abs(Math.sin(lt * 20))), {expr: 'angry', talk: say(a, 1.0)}); }
  if (n === 'tiny' || n === 'box') { add(<Street />);
    const s = n === 'tiny' ? shrinkTo(0.4, 0.16, a + 0.2, 0.7) : 0.16;
    mia(n === 'box' ? P(0.43, 0, 0.22) : P(0.3, 0, 0.1), s, {expr: 'worried', hands: n === 'box' ? {l: {at: [0.3, 0.9, 0.35]}, r: {at: [-0.3, 0.9, 0.35]}, k: 1} : undefined});
    add(<GiftBox p={n === 'box' ? P(0.55, 0, -0.08) : P(0.62, 0, 0.1)} s={0.45} />);
    if (n === 'tiny') { add(<Box p={P(-0.05, 0.07, 0.05)} s={[0.22, 0.13, 0.42]} c="#e9e9ee" />); add(<Box p={P(-0.05, 0.02, 0.05)} s={[0.24, 0.04, 0.44]} c="#d8283c" />); tag(P(0.3, 0.45), 'MIA', '', '#2aa84a', 0.35); } }
  // ================================================================ the dog, rain, drain
  if (n === 'dog') { add(<Street />); mia(P(0.3, 0, 0.2), 0.16, {expr: 'scared'}); add(<GiftBox p={P(0.6, 0, 0.1)} s={0.45} />);
    add(<Dog p={P(lerp(-1.8, -0.15, sm(lt / 1.2)), 0, 0.1)} ry={Math.PI / 2} run={lt < 1.2 ? t : 0} />); tag(P(lerp(-1.8, -0.15, sm(lt / 1.2)) + 0.25, 1.0), 'THE DOG', '', '#e08a1e', 0.6); }
  if (n === 'grab') { add(<Street />); const x = lerp(0.1, 2.3, cl((lt - 0.5) / 1.6));
    add(<Dog p={P(x)} ry={Math.PI / 2} run={t} />); add(<GiftBox p={P(x + 0.64, 0.38)} s={0.4} />); mia(P(x + 0.64, 0.57), 0.16, {expr: 'scared', ry: 0.3});
    hero(P(-0.9, 0, -0.3), {ry: 1.3, expr: 'wow', walk: t * 3, stride: 1.4, run: 1}); }
  if (n === 'rain') { add(<Street />); hero(P(0), {expr: 'scared', nod: -0.2}); add(<Rain t={t} c={P(0)} />); }
  if (n === 'drop') { add(<Street />); add(<Drain p={P(0.9)} />); const k = sm((t - at('drop', 'street')) / 0.3);
    add(<Dog p={P(-0.5)} ry={Math.PI / 2} />); add(<GiftBox p={P(lerp(0.14, 0.35, k), lerp(0.38, 0, k))} s={0.4} />); mia(P(lerp(0.14, 0.35, k), lerp(0.57, 0.19, k)), 0.16, {expr: 'scared'}); add(<Rain t={t} c={P(0)} />); }
  if (n === 'drain') { add(<Street />); add(<Drain p={P(0)} />); const k = sm((t - at('drain', 'swept')) / 1.6), x = lerp(-1.3, 0, k), y = -0.35 * sm((t - at('drain', 'drain')) / 0.4);
    add(<Box p={P(-0.6, 0.012, 0)} s={[1.6, 0.012, 0.45]} c="#4aa6c8" rough={0.15} />);
    add(<GiftBox p={P(x, y + 0.02)} s={0.4} />); mia(P(x, y + 0.21), 0.16, {expr: 'scared', ry: k * 5}); add(<Rain t={t} c={P(0)} />); }
  // ================================================================ rescue
  if (['fish', 'fish_2', 'reach', 'reach_2'].includes(n)) { add(<Street />); add(<Drain p={P(0.45)} />);
    const reach = n.startsWith('reach');
    hero(P(-0.45), {ry: Math.PI / 2, expr: n.endsWith('2') ? 'angry' : 'worried', lean: reach ? 0.75 : 0.2, nod: 0.25,
      hands: {r: {at: reach ? [-0.1, 0.35, 0.65] : [-0.12, 0.95, 0.42]}, kr: 1}});
    if (!reach) { add(<Cyl p={P(0.05, 0.98, 0.1)} rad={0.014} h={0.9} c="#8a6238" r={[0, 0, -1.15]} />); const hy = n === 'fish' ? lerp(1.1, 0.16, sm(lt / 1.2)) : 0.16;
      add(<Cyl p={P(0.46, (1.16 + hy) / 2, 0.1)} rad={0.004} h={Math.max(0.02, 1.16 - hy)} c="#ffffff" />); add(<Ring p={P(0.46, hy - 0.02, 0.1)} R={0.03} r={0.007} c="#c9ccd4" arc={4.4} />); }
    if (n === 'fish_2') tag(P(0.15, 1.2, 0.1), 'TOO SHORT', '', '#d8283c', 0.55);
    if (n === 'reach_2') tag(P(0.05, 1.1, 0.2), 'TOO BIG', '', '#d8283c', 0.5); }
  if (n === 'only') { add(<Street />); hero(P(0), {expr: 'sad', nod: 0.3}); }
  if (n === 'sky') { add(<Street />); hero(P(0), {expr: 'sad', nod: -0.35, talk: say(at('sky', 'i', 2), 1.5)}); }
  if (n === 'shrink' || n === 'never') { add(<Street />); add(<Drain p={P(0.45)} />);
    const s = n === 'shrink' ? shrinkTo(1, 0.5, at('shrink', 'shrank'), 0.9) : shrinkTo(0.5, 0.16, at('never', 'never'), 0.6);
    hero(P(n === 'shrink' ? 0 : 0.05, 0, 0), {big: s, expr: n === 'never' ? 'sad' : 'wow', ry: n === 'never' ? 0.4 : 0, talk: n === 'never' ? say(a, 1.5) : 0}); }
  if (n === 'jump') { add(<Street />); add(<Drain p={P(0.45)} />); const k = sm((t - at('jump', 'jumped')) / 0.7);
    hero(P(lerp(0.0, 0.45, k), Math.sin(k * Math.PI) * 0.55 - 0.3 * sm((k - 0.8) / 0.2)), {big: 0.16, ry: Math.PI / 2, expr: 'angry'}); }
  // ================================================================ inside the drain
  if (SEWER.includes(n)) {
    const water = waterAt(t), lift = water - 0.02, bob = Math.sin(t * 2.2) * 0.025;
    add(<Sewer t={t} water={water} />);
    const fl = lift + bob;                                  // the box lid they stand on
    add(<Box p={[0, fl + 0.02, 0.1]} s={[2.7, 0.14, 1.7]} c="#2f7fe0" />); add(<Box p={[0, fl + 0.025, 0.1]} s={[0.2, 0.145, 1.71]} c="#ffd23a" />);
    const gy = fl + 0.09, s = n === 'grow' ? shrinkTo(1, 2.3, at('grow', 'tree') - 0.3, 1.0) : 1;
    const heroIn = n !== 'found' || lt > 0;
    if (heroIn) hero([-0.75, gy, 0], {big: s, ry: n === 'guy' || n.startsWith('confess') ? 0.35 : 0.9,
      expr: n === 'why' ? 'angry' : n === 'grow' ? 'grin' : ['sold', 'guy', 'note_2', 'confess', 'confess_2'].includes(n) ? 'sad' : 'worried',
      talk: n === 'why' ? say(a, 1.5) : n === 'confess' ? say(a, 1.2) : n === 'confess_2' ? say(a, 3.0) : 0, nod: n === 'guy' ? 0.3 : 0});
    mia([0.75, gy, 0], 1, {ry: -0.9, expr: ['why', 'note_2'].includes(n) ? 'worried' : n === 'sold' || n === 'guy' || n === 'rise' ? 'sad' : 'smile', talk: n === 'surprise' ? say(a, 1.4) : 0});
    if (n === 'found' || n === 'rice') tag([0, 2.1 + fl, 0], n === 'rice' ? 'RICE SIZE' : 'FOUND HER', '', '#2aa84a', 1.1);
    const open = n === 'found' || n === 'rice' || n === 'why' || n === 'surprise' ? 0 : n === 'open' ? sm(lt / 0.4) : 1;
    if (!['note', 'note_2'].includes(n)) add(<GiftBox p={[0, gy, 0.3]} s={1} open={open} />);
    if (n === 'phones') add(<Headphones p={[0, gy + 0.72 + 0.1 * sm(lt / 0.6), 0.34]} s={1.25} r={[0, Math.sin(lt * 1.6) * 0.5, 0]} />);
    else if (open > 0.5 && !n.startsWith('note')) add(<Headphones p={[0, gy + 0.5, 0.3]} s={0.85} />);
    if (n === 'note' || n === 'note_2') add(<Sign p={[0, 0.92 + fl, 0.62]} w={0.9} h={0.72} lines={['So my brother', 'has something', 'better than me', 'to listen to.']} />);
    if (n === 'sold') add(<group><Box p={[0.75, 2.05 + fl, -0.2]} s={[1.1, 0.72, 0.03]} c="#ffffff" e={0.25} /><Bike p={[0.75, 1.76 + fl, -0.14]} s={0.65} /></group>);
    add(<Fill cam={cam} at={[0, 1.0 + fl, 0]} i={2.6} />);
  }
  // ================================================================ out of the drain
  if (['grow_2', 'miagrow', 'scared', 'sized'].includes(n)) { add(<Street />); add(<Drain p={P(0.1, 0, -0.5)} />);
    if (n === 'grow_2') { const k = sm(lt / 0.8); hero(P(0.05, -0.8 + 0.8 * k, -0.45), {big: lerp(0.6, 1, k), expr: 'wow'});
      add(<group position={P(0.05 - k * 0.9, 1.4 * Math.sin(k * 2.4) + 0.05, -0.4)} rotation={[k * 5, 0, k * 3]}><Cyl p={[0, 0, 0]} rad={0.36} h={0.05} c="#6d717a" /></group>); }
    else { const s = n === 'miagrow' ? shrinkTo(0.16, 0.45, a + 0.2, 0.7) : n === 'scared' ? 0.45 : shrinkTo(0.45, 1, at('sized', 'mia'), 0.6);
      hero(P(-0.45), {ry: 0.7, expr: 'smile', nod: s < 0.7 ? 0.3 : 0}); mia(P(0.45), s, {ry: -0.6, expr: n === 'scared' ? 'worried' : 'smile', talk: n === 'scared' ? say(a, 1.6) : 0});
      add(<GiftBox p={P(-0.05, 0, 0.45)} s={0.55} open={1} />); add(<Headphones p={P(-0.05, 0.3, 0.45)} s={0.6} />); } }
  // ================================================================ night: "Nah" and into the phone
  if (['night', 'ask', 'win', 'nah', 'phone'].includes(n)) {
    add(<Bedroom r={{kind: 'kids', p: [0, 0, 9], time: '9:00', lamp: 0.5, wind: 0.05, windT: t, night: true, noBell: true, fillC: '#b9b4d0', fillI: 12, nightI: 3.2, coldK: 0.7}} />);
    if (n !== 'phone') { hero([-0.45, 0, 9.3], {ry: n === 'nah' || n === 'win' ? 0.25 : 0.7, expr: n === 'nah' ? 'grin' : 'smile', talk: n === 'nah' ? say(at('nah', 'nah'), 0.6) : 0, nod: n === 'nah' ? -0.1 : 0});
      mia([0.5, 0, 9.3], 1, {ry: -0.7, expr: n === 'win' || n === 'nah' ? 'worried' : 'smile', talk: n === 'ask' ? say(at('ask', 'so'), 1.3) : 0});
      add(<Headphones p={[-0.45, 1.02, 9.3]} s={0.72} />); add(<Fill cam={cam} at={[0, 0.9, 9.3]} i={2.2} />); }
    else { const k = sm((lt - 0.35) / 1.0);
      add(<group position={[0, 0.95, 9.3]}><Box p={[0, 0, -0.03]} s={[0.62, 1.16, 0.05]} c="#15151c" /><Box p={[0, 0, 0.0]} s={[0.55, 1.06, 0.012]} c="#7a5cff" e={0.45 + 0.15 * Math.sin(t * 9)} />
        {[0.12, 0.2, 0.28].map((r, i) => <Ring key={r} p={[0, 0, 0.012 + i * 0.002]} R={r} r={0.008} c="#ffffff" rot={[0, 0, t * (4 - i)]} arc={4.6} />)}</group>);
      if (k < 0.98) hero([lerp(-0.55, 0, k), lerp(0, 0.95, k), lerp(9.75, 9.33, k)], {big: lerp(0.8, 0.04, k), ry: Math.PI + k * 9, expr: 'wow', tilt: k * 2, t});
      add(<pointLight position={[0, 1.0, 9.6]} intensity={5} distance={3} color="#9a7cff" />); }
  }
  return <>{out}</>;
};
export const SetAfter: React.FC<Props> = () => null;
