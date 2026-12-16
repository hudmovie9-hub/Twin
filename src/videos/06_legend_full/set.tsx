// LEGEND v3 (multi-place) set: the Roblox suburb (street, market shops, houses) + the kids-room house far north + a crowd, 3 story characters, the powers, the attack, the awakening.
// Effects are simple glowing shapes (toneMapped off -> bloom); crowd effects have no lights.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb} from '../../engine/kits/suburb/suburb';
import {House} from '../../engine/kits/suburb/house';
import {Roblox, robloxPoint, type RobloxP} from '../../engine/chars/roblox';
import {ENTRIES, BEAT, ENEMY0, YARD, ROAD, type Stage} from './stage';
import {ROOM_P} from './solids';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'legend/mix.wav', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];
const POWER_T = {blast: BEAT.blast, off: BEAT.off};
const sm = (a: number, b: number, t: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const glow = (hex: string, k = 2.2) => new THREE.Color(hex).multiplyScalar(k);
const Glow: React.FC<{c: string; k?: number; o?: number; add?: boolean}> = ({c, k = 2.2, o = 1, add = false}) => <meshBasicMaterial color={glow(c, k)} toneMapped={false} transparent={o < 1 || add} opacity={o} depthWrite={o >= 1 && !add} blending={add ? THREE.AdditiveBlending : THREE.NormalBlending} />;
const Seg: React.FC<{a: V3; b: V3; r: number; c: string}> = ({a, b, r, c}) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), mid = A.clone().add(B).multiplyScalar(0.5), len = Math.max(0.001, A.distanceTo(B));
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
  return <mesh position={mid} quaternion={q}><cylinderGeometry args={[r, r, len, 5]} /><Glow c={c} k={3} /></mesh>;
};
// ---------------- the four powers (first 10 s) ----------------
const Fire: React.FC<{p: V3; s: number; f: number; lit?: boolean}> = ({p, s, f, lit = true}) => { if (s < 0.02) return null;
  return (<group position={p} scale={s}>
    {[0, 1, 2, 3, 4].map((i) => { const fl = 0.8 + 0.35 * Math.sin(f * 0.9 + i * 2.1) + 0.15 * rnd(f + i), a = i * 1.26;
      return <mesh key={i} position={[Math.cos(a) * 0.05, 0.1 + 0.03 * i, Math.sin(a) * 0.05]} scale={[1, fl * (1.4 - i * 0.14), 1]}><coneGeometry args={[0.11 - i * 0.012, 0.38, 8]} /><Glow c={i < 2 ? '#ff5a10' : i < 4 ? '#ff9a1a' : '#ffe27a'} k={2.4} /></mesh>; })}
    {lit && <pointLight color="#ff8a2a" intensity={5 * s} distance={5} decay={1.6} position={[0, 0.2, 0.2]} />}</group>); };
const Lightning: React.FC<{p: V3; s: number; f: number; lit?: boolean}> = ({p, s, f, lit = true}) => { if (s < 0.02) return null;
  const k = Math.floor(f / 2), pts: V3[] = [[0, 0, 0]]; for (let i = 1; i <= 6; i++) pts.push([(rnd(k * 7 + i) - 0.5) * 0.45, i * 0.24, (rnd(k * 3 + i) - 0.5) * 0.3]);
  const arcs: V3[][] = [pts, [[0, 0, 0], [0.3, 0.2, 0.1], [0.55, 0.45 + 0.2 * rnd(k), 0.1], [0.8, 0.55, 0.2]]];
  return (<group position={p} scale={s}>
    {arcs.map((a, j) => a.slice(1).map((q, i) => <Seg key={j + '-' + i} a={a[i]} b={q} r={0.016} c={j ? '#fff3a0' : '#bfe0ff'} />))}
    <mesh><sphereGeometry args={[0.09, 12, 10]} /><Glow c="#e8f4ff" k={3} /></mesh>
    {lit && <pointLight color="#b7d6ff" intensity={(4 + 6 * rnd(k)) * s} distance={6} decay={1.5} position={[0, 0.5, 0.3]} />}</group>); };
const Ice: React.FC<{p: V3; s: number; f: number; lit?: boolean}> = ({p, s, f, lit = true}) => { if (s < 0.02) return null;
  return (<group position={p} scale={s} rotation={[0, f * 0.01, 0]}>
    {[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = (i / 7) * Math.PI * 2, h = 0.3 + 0.22 * rnd(i), tilt = 0.35 + 0.25 * rnd(i + 9);
      return <mesh key={i} position={[Math.cos(a) * 0.1, h / 2, Math.sin(a) * 0.1]} rotation={[Math.sin(a) * tilt, 0, -Math.cos(a) * tilt]}><coneGeometry args={[0.055, h, 5]} /><meshStandardMaterial color="#aeeaff" emissive="#4fc3ff" emissiveIntensity={1.2} roughness={0.15} transparent opacity={0.88} /></mesh>; })}
    {lit && <pointLight color="#8fdcff" intensity={3.5 * s} distance={4.5} decay={1.6} position={[0, 0.3, 0.2]} />}</group>); };
const Darkness: React.FC<{p: V3; s: number; f: number; lit?: boolean}> = ({p, s, f, lit = true}) => { if (s < 0.02) return null;
  return (<group position={p} scale={s}>
    {[0, 1, 2, 3, 4].map((i) => { const a = f * 0.05 * (1 + i * 0.15) + i * 1.3, r = 0.12 + 0.06 * i, pul = 1 + 0.18 * Math.sin(f * 0.2 + i);
      return <mesh key={i} position={[Math.cos(a) * r, 0.12 + i * 0.07 + 0.03 * Math.sin(f * 0.15 + i), Math.sin(a) * r]} scale={pul * (0.8 + 0.1 * i)}><icosahedronGeometry args={[0.1, 1]} /><meshBasicMaterial color="#120820" transparent opacity={0.92} /></mesh>; })}
    {[0, 1, 2].map((i) => <mesh key={'g' + i} position={[Math.cos(f * 0.07 + i * 2.1) * 0.3, 0.25, Math.sin(f * 0.07 + i * 2.1) * 0.3]}><sphereGeometry args={[0.03, 8, 6]} /><Glow c="#9a4dff" k={3} /></mesh>)}
    {lit && <pointLight color="#8a3dff" intensity={3 * s} distance={4} decay={1.6} position={[0, 0.3, 0.3]} />}</group>); };
const Blast: React.FC<{t: number; f: number}> = ({t, f}) => {
  const g = sm(POWER_T.blast - 0.4, 7.9, t) * (1 - sm(POWER_T.off, POWER_T.off + 0.5, t)); if (g < 0.01) return null;
  const R = 0.9 + 5.0 * g, pul = 1 + 0.04 * Math.sin(f * 0.7);
  return (<group position={[0, 7.8 + 1.0 * g, 14]}>
    <mesh scale={R * pul}><sphereGeometry args={[1, 28, 20]} /><Glow c="#ffd27a" k={2.6} /></mesh>
    <mesh scale={R * 1.35 * pul}><sphereGeometry args={[1, 24, 18]} /><Glow c="#ff6a1a" k={1.6} o={0.35} /></mesh>
    {[0, 1].map((i) => <mesh key={i} rotation={[Math.PI / 2 + i * 0.5, 0, i]} scale={R * (1.7 + 0.5 * i)}><torusGeometry args={[1, 0.02 + 0.01 * g, 6, 48]} /><Glow c="#fff0c0" k={2.5} o={0.8} /></mesh>)}
    {[0, 1, 2, 3, 4, 5].map((i) => { const k = Math.floor(f / 2), a = i * 1.047 + rnd(k + i) * 0.5, L = R * (1.5 + rnd(k * 2 + i));
      return <Seg key={i} a={[Math.cos(a) * R, Math.sin(a) * R, 0]} b={[Math.cos(a) * L, Math.sin(a) * L + (rnd(k + i * 5) - 0.5), 0.2]} r={0.03} c="#fff3a0" />; })}
    <pointLight color="#ff9a3a" intensity={60 * g} distance={40} decay={1.4} /></group>); };

// ---------------- the attack and the destroyed town ----------------
/** the enemy's dark beam from his hand to a target */
const Beam: React.FC<{from: V3; to: V3; t: number; t0: number; t1: number; f: number}> = ({from, to, t, t0, t1, f}) => {
  const a = sm(t0, t0 + 0.12, t) * (1 - sm(t1 - 0.2, t1, t)); if (a < 0.02) return null;
  const w = 0.12 + 0.05 * Math.sin(f * 1.7);
  return (<group>
    <Seg a={from} b={to} r={w * a} c="#c04dff" /><Seg a={from} b={to} r={w * 0.4 * a} c="#ffffff" />
    <mesh position={to} scale={0.3 + 0.6 * a}><sphereGeometry args={[1, 16, 12]} /><Glow c="#ff7a3a" k={2.2} o={0.55} /></mesh>
    <pointLight position={to} color="#ff6a3a" intensity={30 * a} distance={14} decay={1.5} /></group>); };
/** a fireball that blooms and fades */
const Boom: React.FC<{p: V3; t: number; t0: number; R?: number}> = ({p, t, t0, R = 1.2}) => {
  const u = (t - t0) / 1.0; if (u < 0 || u > 1) return null; const g = Math.sin(Math.min(1, u * 1.6) * Math.PI / 2), fade = 1 - sm(0.5, 1, u);
  return (<group position={p}>
    <mesh scale={R * g}><sphereGeometry args={[1, 22, 16]} /><Glow c={u < 0.3 ? '#fff0b0' : '#ff7a1a'} k={2.0} o={0.5 * fade + 0.05} add /></mesh>
    <mesh scale={R * g * 1.5}><sphereGeometry args={[1, 18, 14]} /><Glow c="#ff4a10" k={1.2} o={0.12 * fade} add /></mesh>
    <pointLight color="#ff8a3a" intensity={50 * fade} distance={22} decay={1.4} position={[0, 1, 0]} /></group>); };
/** a column of dark smoke (stacked spheres rising and swelling) with a fire base */
const Smoke: React.FC<{p: V3; t: number; t0: number; h?: number}> = ({p, t, t0, h = 5}) => {
  const u = sm(t0, t0 + 2.5, t); if (u < 0.01) return null; const T = t * 0.6;
  return (<group position={p}>
    {[0, 1, 2, 3, 4, 5, 6].map((i) => { const y = ((i / 7 + T * 0.15) % 1) * h * u, r = 0.4 + y * 0.2;
      return <mesh key={i} position={[Math.sin(i * 2.3 + T) * 0.4 * (y * 0.25), y, Math.cos(i * 1.7 + T) * 0.3]} scale={r}><icosahedronGeometry args={[1, 1]} /><meshBasicMaterial color={y < 1.5 ? '#3a2a24' : '#1f1b22'} transparent opacity={0.42 * (1 - y / (h * u + 0.01) * 0.6)} depthWrite={false} /></mesh>; })}
    {[0, 1, 2].map((i) => <mesh key={'f' + i} position={[(i - 1) * 0.25, 0.35, 0]} scale={[1, 0.8 + 0.4 * Math.sin(t * 9 + i * 2), 1]}><coneGeometry args={[0.4 - i * 0.04, 1.2 * u, 7]} /><Glow c={i === 1 ? '#ffb02a' : '#ff5a10'} k={2.2} /></mesh>)}
    <pointLight color="#ff7a2a" intensity={14 * u} distance={14} decay={1.6} position={[0, 1.2, 0]} /></group>); };
const FIRES: [V3, number][] = [[[-9, 0, 8], 16.9], [[-4, 0, 21], 17.2], [[2, 0, 5.5], 17.5], [[8, 0, 19], 17.8], [[12, 0, 12], 18.2], [[-14, 0, 14], 18.6], [[5, 0, 23], 19.3], [[-1.5, 0, 12.5], 19.8], [[-33, 0, 9], 19.6], [[-22, 0, 3.5], 20.0], [[-3, 0, 7.5], 24.0], [[6, 0, 15], 24.3]];
const BOOMS: [V3, number][] = [[[-8, 2, 7], 16.9], [[1, 2.5, 20], 17.3], [[9, 2, 8], 17.7], [[-5, 2, 18], 18.0], [[12, 2.5, 19], 18.8], [[4, 2, 12.5], 19.2]];
/** rubble that falls and settles (19.78 "the town was destroyed") */
const Rubble: React.FC<{t: number}> = ({t}) => { if (t < 17.5) return null;
  return (<group>{Array.from({length: 26}).map((_, i) => { const t0 = 17.5 + rnd(i) * 2.4, u = sm(t0, t0 + 0.9, t); if (u <= 0) return null;
    const x = -14 + rnd(i * 3) * 28, z = 5 + rnd(i * 5) * 17, s = 0.18 + rnd(i * 7) * 0.45, y = (1 - u) * (5 + 4 * rnd(i)) + s * 0.5;
    return <mesh key={i} position={[x, y, z]} rotation={[rnd(i) * 3 + u, rnd(i * 2) * 3, rnd(i * 4) * 3]}><boxGeometry args={[s, s * (0.6 + rnd(i + 1)), s * 1.2]} /><meshStandardMaterial color={['#8a6a55', '#6d5a4c', '#9b8a7a', '#5a4638'][i % 4]} roughness={0.9} /></mesh>; })}</group>); };
/** embers drifting up after the attack */
const Embers: React.FC<{t: number; f: number}> = ({t, f}) => { if (t < 17 || t > 26) return null;
  return (<group>{Array.from({length: 40}).map((_, i) => { const x = -14 + rnd(i * 2) * 28, z = 4 + rnd(i * 6) * 18, y = (rnd(i) * 6 + t * (0.6 + rnd(i * 3))) % 7;
    return <mesh key={i} position={[x + Math.sin(t + i) * 0.4, y, z]} scale={0.04 + rnd(i * 9) * 0.04}><sphereGeometry args={[1, 5, 4]} /><Glow c={i % 3 ? '#ff8a2a' : '#ffd27a'} k={3} /></mesh>; })}</group>); };

// ---------------- the awakening ----------------
const Spark: React.FC<{p: V3; s: number; f: number}> = ({p, s, f}) => { if (s < 0.02) return null;
  return (<group position={p}><mesh scale={s * (0.05 + 0.012 * Math.sin(f * 0.5))}><sphereGeometry args={[1, 12, 10]} /><Glow c="#ffd84a" k={3.2} /></mesh><pointLight color="#ffc830" intensity={2.4 * s} distance={2.4} decay={1.6} /></group>); };
/** golden aura: flame-like cones around the body, rising sparks, a beam of light into the sky, rocks lifting off the ground */
const Aura: React.FC<{p: V3; a: number; f: number; t: number}> = ({p, a, f, t}) => { if (a < 0.02) return null;
  return (<group position={p}>
    {Array.from({length: 11}).map((_, i) => { const ang = (i / 11) * Math.PI * 2, r = 0.62 + 0.06 * Math.sin(f * 0.3 + i), h = (0.7 + 0.5 * rnd(i) + 0.2 * Math.sin(f * 0.6 + i * 1.7)) * a;
      return <mesh key={i} position={[Math.cos(ang) * r, h / 2, Math.sin(ang) * r]} rotation={[Math.sin(ang) * 0.12, 0, -Math.cos(ang) * 0.12]}><coneGeometry args={[0.15, h * 1.8, 6]} /><Glow c="#ffcf2a" k={1.3} o={0.30} add /></mesh>; })}
    {Array.from({length: 18}).map((_, i) => { const y = ((rnd(i) * 3 + t * (0.9 + rnd(i * 3))) % 3.2), ang = rnd(i * 5) * 6.3 + t * 0.4, r = 0.3 + rnd(i * 2) * 0.6;
      return <mesh key={'s' + i} position={[Math.cos(ang) * r, y, Math.sin(ang) * r]} scale={0.03 * a}><sphereGeometry args={[1, 5, 4]} /><Glow c="#fff0a0" k={3.4} /></mesh>; })}
    <mesh position={[0, 7, 0]} scale={[1, 1, 1]}><cylinderGeometry args={[0.22 * a, 0.45 * a, 14, 16, 1, true]} /><Glow c="#ffd84a" k={1.2} o={0.10 * a} add /></mesh>
    <pointLight color="#ffc830" intensity={4.5 * a} distance={16} decay={1.6} position={[0, 1.3, 1.6]} /></group>); };
const Eyes: React.FC<{p: V3; ry: number; a: number}> = ({p, ry, a}) => { if (a < 0.02) return null;
  return (<group position={p} rotation={[0, ry, 0]}>{[-1, 1].map((s) => <mesh key={s} position={[s * 0.075, 0.015, 0.2]}><boxGeometry args={[0.055, 0.022, 0.02]} /><Glow c="#ffe45a" k={2.2} /></mesh>)}
    <pointLight color="#ffd04a" intensity={1.6 * a} distance={2.5} decay={1.8} position={[0, 0, 0.5]} /></group>); };
/** rocks lifting off the ground around the hero while his energy rises */
const Rocks: React.FC<{t: number; c: V3}> = ({t, c}) => { const u = sm(26.2, 28.5, t); if (u <= 0 || t > 34) return null;
  return (<group>{Array.from({length: 14}).map((_, i) => { const ang = rnd(i) * 6.3, r = 0.9 + rnd(i * 3) * 2.2, y = u * (0.4 + rnd(i * 5) * 2.2) + 0.1 * Math.sin(t * 2 + i), s = 0.07 + rnd(i * 7) * 0.14;
    return <mesh key={i} position={[c[0] + Math.cos(ang + t * 0.15) * r, y + 0.05, c[2] + Math.sin(ang + t * 0.15) * r]} rotation={[t * 0.6 + i, t * 0.4, i]}><boxGeometry args={[s, s * 0.7, s]} /><meshStandardMaterial color="#6d5a4c" roughness={0.9} /></mesh>; })}</group>); };


/** NEW: a golden shockwave ring runs out over the ground and bolts strike around the hero when his hair turns gold (29.26 s) */
const Shock: React.FC<{c: V3; t: number; f: number}> = ({c, t, f}) => {
  const u = (t - BEAT.gold) / 1.3; if (u < 0 || u > 1) return null; const R = 0.5 + 9 * (1 - Math.pow(1 - u, 2)), a = 1 - u;
  return (<group position={[c[0], 0.08, c[2]]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} scale={R}><torusGeometry args={[1, 0.035 * (1 + a), 6, 64]} /><Glow c="#ffe27a" k={2.6} o={0.9 * a} add /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} scale={R * 0.7}><torusGeometry args={[1, 0.02, 6, 64]} /><Glow c="#fff4c0" k={2.4} o={0.7 * a} add /></mesh>
    {[0, 1, 2, 3, 4].map((i) => { const k = Math.floor(f / 2), ang = i * 1.26 + rnd(i) * 0.6, x = Math.cos(ang) * (2.5 + 2 * rnd(i + 4)), z = Math.sin(ang) * (2.5 + 2 * rnd(i + 4)); if (rnd(k + i * 3) < 0.35) return null;
      const pts: V3[] = [[x, 14, z]]; for (let j = 1; j <= 7; j++) pts.push([x + (rnd(k * 5 + i * 11 + j) - 0.5) * 1.4, 14 - j * 2, z + (rnd(k * 3 + i * 7 + j) - 0.5) * 1.0]);
      return <group key={i}>{pts.slice(1).map((q, j) => <Seg key={j} a={pts[j]} b={q} r={0.05} c="#fff3a0" />)}</group>; })}
  </group>); };

export const SetBefore: React.FC<P> = ({f}) => (<>
  <Suburb shops night={f / 30 >= BEAT.dark} />
  <House h={{p: ROOM_P, night: false}} />
</>);

export const SetAfter: React.FC<P> = ({f}) => {
  const t = f / 30, es = ENTRIES(f);
  const E = (id: string) => es.find((e) => e.id === id);
  const hero = E('hero'), enemy = E('enemy'), mom = E('mom');
  const hp = (e: any, n: any): V3 => { const h = robloxPoint(e.c, n); return [h[0], h[1] + 0.12, h[2]]; };
  const heroHead = hero ? robloxPoint(hero.c, 'head') : [0, 0, 0] as V3;
  const aura = sm(BEAT.rise, BEAT.gold + 0.6, t) * (t > 28.0 ? 1 : 0);
  const spark = hero && t > 14.2 && t < BEAT.enemy ? sm(14.2, 14.9, t) : 0;
  const eh: V3 = enemy ? robloxPoint(enemy.c, 'handR') : ENEMY0;
  const mp = mom ? mom.c.p : YARD;
  return (<>
    {es.map((e) => {
      const c = e.c;
      return e.fall <= 0.001 ? <Roblox key={e.id} c={c} /> : (<group key={e.id} position={[c.p[0], 0.18 * e.fall, c.p[2]]} rotation={[0, c.ry, 0]}><group rotation={[-e.fall * Math.PI / 2, 0, 0]}>
        <Roblox c={{...c, p: [0, 0, 0], ry: 0, hands: undefined, expr: 'sad', stride: 0}} /></group></group>);
    })}
    {es.filter((e) => e.pw > 0.02 && e.fall < 0.01).map((e) => { const p = hp(e, 'handR'), lit = !e.crowd;
      const sz = e.pw * (e.crowd ? (t < 4.5 ? 3.2 : 2.2) : 1); return e.kind === 0 ? <Fire key={'p' + e.id} p={p} s={sz} f={f} lit={lit} /> : e.kind === 1 ? <Lightning key={'p' + e.id} p={p} s={sz} f={f} lit={lit} /> : e.kind === 2 ? <Ice key={'p' + e.id} p={p} s={sz} f={f} lit={lit} /> : <Darkness key={'p' + e.id} p={p} s={sz} f={f} lit={lit} />; })}
    {(() => { const n = E('nina'); return n && n.pw > 0.02 && n.fall < 0.01 ? <Darkness p={hp(n, 'handL')} s={sm(5.95, 6.45, t) * (1 - sm(BEAT.off, BEAT.off + 0.6, t))} f={f} /> : null; })()}
    <Blast t={t} f={f} />
    {hero && <Spark p={robloxPoint(hero.c, 'palmR')} s={spark} f={f} />}
    <Beam from={eh} to={[0, 1.4, 19]} t={t} t0={BEAT.beam} t1={BEAT.beam + 1.4} f={f} />
    <Beam from={eh} to={[-6, 1.4, 6.5]} t={t} t0={BEAT.beam + 1.4} t1={BEAT.beam + 2.8} f={f} />
    <Beam from={[mp[0] + 16, 3.6, mp[2] + 5]} to={[mp[0], 1.0, mp[2]]} t={t} t0={BEAT.mom - 0.25} t1={BEAT.mom + 0.35} f={f} />
    {BOOMS.map(([p, t0], i) => <Boom key={i} p={p} t={t} t0={t0} />)}
    {FIRES.map(([p, t0], i) => <Smoke key={i} p={p} t={t} t0={t0} />)}
    <Rubble t={t} /><Embers t={t} f={f} />
    {hero && t >= BEAT.gold && <Shock c={[ROAD[0], 0, ROAD[2]]} t={t} f={f} />}
    {hero && t >= BEAT.dark && <><Rocks t={t} c={[ROAD[0], 0, ROAD[2]]} />
      <Aura p={[hero.c.p[0], hero.c.p[1], hero.c.p[2]]} a={aura} f={f} t={t} />
      <Eyes p={[heroHead[0], heroHead[1] + 0.02, heroHead[2]]} ry={hero.c.ry} a={sm(BEAT.eyes, BEAT.eyes + 0.4, t)} /></>}
  </>);
};
