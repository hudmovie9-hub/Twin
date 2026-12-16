// LEGEND v1 (first 10 s): the Roblox street + five people with powers (fire, lightning, ice, darkness, a city-sized blast).
// Effects are simple glowing shapes (toneMapped off so the bloom picks them up); all driven by the frame number.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, RCar} from '../../engine/kits/suburb/suburb';
import {Roblox, robloxPoint, type RobloxP} from '../../engine/chars/roblox';
import {ROBLOX, POWER_T, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'legend/voice.wav', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];
const sm = (a: number, b: number, t: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const glow = (hex: string, k = 2.2) => new THREE.Color(hex).multiplyScalar(k);
const Glow: React.FC<{c: string; k?: number; o?: number}> = ({c, k = 2.2, o = 1}) => <meshBasicMaterial color={glow(c, k)} toneMapped={false} transparent={o < 1} opacity={o} />;

/** a thin glowing bar between two points (a lightning segment) */
const Seg: React.FC<{a: V3; b: V3; r: number; c: string}> = ({a, b, r, c}) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), mid = A.clone().add(B).multiplyScalar(0.5), len = A.distanceTo(B);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
  return <mesh position={mid} quaternion={q}><cylinderGeometry args={[r, r, len, 5]} /><Glow c={c} k={3} /></mesh>;
};

const Fire: React.FC<{p: V3; s: number; f: number}> = ({p, s, f}) => {
  if (s < 0.02) return null;
  return (<group position={p} scale={s}>
    {[0, 1, 2, 3, 4].map((i) => { const fl = 0.8 + 0.35 * Math.sin(f * 0.9 + i * 2.1) + 0.15 * rnd(f + i), a = i * 1.26;
      return <mesh key={i} position={[Math.cos(a) * 0.05, 0.1 + 0.03 * i, Math.sin(a) * 0.05]} scale={[1, fl * (1.4 - i * 0.14), 1]}><coneGeometry args={[0.11 - i * 0.012, 0.38, 8]} /><Glow c={i < 2 ? '#ff5a10' : i < 4 ? '#ff9a1a' : '#ffe27a'} k={2.4} /></mesh>; })}
    <pointLight color="#ff8a2a" intensity={5 * s} distance={5} decay={1.6} position={[0, 0.2, 0.2]} />
  </group>);
};

const Lightning: React.FC<{p: V3; s: number; f: number}> = ({p, s, f}) => {
  if (s < 0.02) return null;
  const k = Math.floor(f / 2), pts: V3[] = [[0, 0, 0]];
  for (let i = 1; i <= 6; i++) pts.push([(rnd(k * 7 + i) - 0.5) * 0.45, i * 0.24, (rnd(k * 3 + i) - 0.5) * 0.3]);
  const arcs: V3[][] = [pts, [[0, 0, 0], [0.3, 0.2, 0.1], [0.55, 0.45 + 0.2 * rnd(k), 0.1], [0.8, 0.55, 0.2]]];
  return (<group position={p} scale={s}>
    {arcs.map((a, j) => a.slice(1).map((q, i) => <Seg key={j + '-' + i} a={a[i]} b={q} r={0.016} c={j ? '#fff3a0' : '#bfe0ff'} />))}
    <mesh><sphereGeometry args={[0.09, 12, 10]} /><Glow c="#e8f4ff" k={3} /></mesh>
    <pointLight color="#b7d6ff" intensity={(4 + 6 * rnd(k)) * s} distance={6} decay={1.5} position={[0, 0.5, 0.3]} />
  </group>);
};

const Ice: React.FC<{p: V3; s: number; f: number}> = ({p, s, f}) => {
  if (s < 0.02) return null;
  return (<group position={p} scale={s} rotation={[0, f * 0.01, 0]}>
    {[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = (i / 7) * Math.PI * 2, h = 0.3 + 0.22 * rnd(i), tilt = 0.35 + 0.25 * rnd(i + 9);
      return <mesh key={i} position={[Math.cos(a) * 0.1, h / 2, Math.sin(a) * 0.1]} rotation={[Math.sin(a) * tilt, 0, -Math.cos(a) * tilt]}><coneGeometry args={[0.055, h, 5]} /><meshStandardMaterial color="#aeeaff" emissive="#4fc3ff" emissiveIntensity={1.2} roughness={0.15} metalness={0.1} transparent opacity={0.88} /></mesh>; })}
    <pointLight color="#8fdcff" intensity={3.5 * s} distance={4.5} decay={1.6} position={[0, 0.3, 0.2]} />
  </group>);
};

const Darkness: React.FC<{p: V3; s: number; f: number}> = ({p, s, f}) => {
  if (s < 0.02) return null;
  return (<group position={p} scale={s}>
    {[0, 1, 2, 3, 4].map((i) => { const a = f * 0.05 * (1 + i * 0.15) + i * 1.3, r = 0.12 + 0.06 * i; const pul = 1 + 0.18 * Math.sin(f * 0.2 + i);
      return <mesh key={i} position={[Math.cos(a) * r, 0.12 + i * 0.07 + 0.03 * Math.sin(f * 0.15 + i), Math.sin(a) * r]} scale={pul * (0.8 + 0.1 * i)}><icosahedronGeometry args={[0.1, 1]} /><meshBasicMaterial color="#120820" transparent opacity={0.92} /></mesh>; })}
    {[0, 1, 2].map((i) => <mesh key={'g' + i} position={[Math.cos(f * 0.07 + i * 2.1) * 0.3, 0.25, Math.sin(f * 0.07 + i * 2.1) * 0.3]}><sphereGeometry args={[0.03, 8, 6]} /><Glow c="#9a4dff" k={3} /></mesh>)}
    <pointLight color="#8a3dff" intensity={3 * s} distance={4} decay={1.6} position={[0, 0.3, 0.3]} />
  </group>);
};

/** "the strongest could destroy entire cities": a huge fire / lightning sphere over the street, growing with the words */
const Blast: React.FC<{t: number; f: number}> = ({t, f}) => {
  const g = sm(POWER_T.blast, 8.5, t); if (g < 0.01) return null;
  const R = 0.3 + 3.0 * g, pul = 1 + 0.04 * Math.sin(f * 0.7);
  return (<group position={[0.6, 5.2 + 0.8 * g, 3.4]}>
    <mesh scale={R * pul}><sphereGeometry args={[1, 28, 20]} /><Glow c="#ffd27a" k={2.6} /></mesh>
    <mesh scale={R * 1.35 * pul}><sphereGeometry args={[1, 24, 18]} /><Glow c="#ff6a1a" k={1.6} o={0.35} /></mesh>
    {[0, 1].map((i) => <mesh key={i} rotation={[Math.PI / 2 + i * 0.5, 0, i]} scale={R * (1.7 + 0.5 * i)}><torusGeometry args={[1, 0.02 + 0.01 * g, 6, 48]} /><Glow c="#fff0c0" k={2.5} o={0.8} /></mesh>)}
    {[0, 1, 2, 3, 4, 5].map((i) => { const k = Math.floor(f / 2), a = i * 1.047 + rnd(k + i) * 0.5, L = R * (1.5 + rnd(k * 2 + i));
      return <Seg key={i} a={[Math.cos(a) * R, Math.sin(a) * R, 0]} b={[Math.cos(a) * L, Math.sin(a) * L + (rnd(k + i * 5) - 0.5), 0.2]} r={0.03} c="#fff3a0" />; })}
    <pointLight color="#ff9a3a" intensity={60 * g} distance={40} decay={1.4} />
  </group>);
};

export const SetBefore: React.FC<P> = () => (<>
  <Suburb />
  <RCar p={[13.5, 0, 9.45]} ry={Math.PI} col="#d23b32" /><RCar p={[-14.5, 0, 9.45]} ry={Math.PI} col="#2f6fc0" /><RCar p={[-2, 0, 15.55]} ry={0} col="#f1f1ee" />
</>);

export const SetAfter: React.FC<P> = ({f}) => {
  const t = f / 30, cs = ROBLOX(f), by = (w: string) => cs.find((c) => c.who === w) as RobloxP;
  const hand = (w: string): V3 => { const h = robloxPoint(by(w), 'handR'); return [h[0], h[1] + 0.12, h[2]]; };
  const on = (a: number) => sm(a, a + 0.5, t);
  return (<>
    {cs.map((c) => <Roblox key={c.who} c={c} />)}
    <Fire p={hand('maya')} s={on(POWER_T.fire)} f={f} />
    <Lightning p={hand('sam')} s={on(POWER_T.lightning)} f={f} />
    <Ice p={hand('nina')} s={on(POWER_T.ice)} f={f} />
    <Darkness p={hand('dad')} s={on(POWER_T.dark)} f={f} />
    <Blast t={t} f={f} />
  </>);
};
