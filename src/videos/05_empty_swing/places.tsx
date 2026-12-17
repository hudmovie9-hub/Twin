import React from 'react';
import * as THREE from 'three';
import {Roblox, type RobloxP} from '../../engine/chars/roblox';
import {SHOT_START} from './timeline';
export type Kit = Record<string, any>;
const names = Object.keys(SHOT_START);
const who = (w: string, x: number, z: number, ry = 0, more: any = {}, key?: string) => ({c: {who: w, p: [x, 0, z], ry, ...more} as RobloxP, key: key ?? w + x + z});

export const PLACES: React.FC<{f: number; k: Kit}> = ({f, k}) => {
  const n = [...names].reverse().find((s) => f >= SHOT_START[s]) ?? names[0];
  const l = f - SHOT_START[n], t = l / 30, T = f / 30;
  const {Box, House, Tree} = k;
  const night = n === 'shadows' || n === 'eyes' || n === 'after';
  const sky = React.useMemo(() => [false, true].map((dark) => k.canvas(1024, 512, (g: CanvasRenderingContext2D) => {
    const gr = g.createLinearGradient(0, 0, 0, 270); gr.addColorStop(0, dark ? '#070a1f' : '#2a78d6'); gr.addColorStop(1, dark ? '#3a2560' : '#ffe0b0'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 260; i++) { const x = k.rand(i) * 1024, y = k.rand(i + 300) * 240;
      if (dark) { g.fillStyle = '#e8ecff'; g.fillRect(x, y, 2, 2); } else if (i < 45) { g.fillStyle = 'rgba(255,250,240,0.8)'; g.beginPath(); g.ellipse(x, 130 + k.rand(i + 9) * 100, 28, 10, 0, 0, 7); g.fill(); } } })), []);
  const Sky = <mesh><sphereGeometry args={[90, 32, 24]} /><meshBasicMaterial map={sky[night ? 1 : 0]} side={THREE.BackSide} fog={false} toneMapped={false} /></mesh>;
  const Floor = (c: string) => <Box p={[0, -0.1, 0]} s={[60, 0.2, 50]} c={c} />;
  const Sign = ({p, w, text}: {p: [number, number, number]; w: number; text: string}) => <mesh position={p}><planeGeometry args={[w, w * 0.16]} /><meshStandardMaterial map={k.signOf(text)} /></mesh>;
  const Ball = ({p, r, c}: {p: [number, number, number]; r: number; c: string}) => <mesh position={p} castShadow><sphereGeometry args={[r, 20, 14]} /><meshStandardMaterial color={c} /></mesh>;
  const Street = () => <>{Floor('#b7a08a')}{['#e8b04b', '#d96f52', '#e9dcc0', '#8fae7a', '#b9c7d8', '#c9604a'].map((c, i) => <House key={i} i={i} c={c} x={-9 + i * 3.5} z={-4} w={3.3} h={4.3 + k.rand(i) * 1.4} />)}</>;
  const Room = (wall: string, floor: string) => <>{Floor(floor)}<Box p={[0, 3, -3]} s={[14, 6, 0.3]} c={wall} /><Box p={[-6, 3, 0]} s={[0.3, 6, 8]} c={wall} /></>;
  const Bowl = ({x, z = 0.75}: {x: number; z?: number}) => <group position={[x, 0.82, z]}><mesh castShadow><cylinderGeometry args={[0.2, 0.11, 0.14, 24]} /><meshStandardMaterial color="#c0342b" /></mesh><mesh position={[0, 0.072, 0]}><cylinderGeometry args={[0.18, 0.18, 0.01, 24]} /><meshStandardMaterial color="#f2d27a" /></mesh>
    {[0, 1, 2].map((i) => <mesh key={i} position={[0, 0.09, 0]} rotation={[Math.PI / 2, 0, i]}><torusGeometry args={[0.07 + i * 0.03, 0.012, 6, 20, 4.5]} /><meshStandardMaterial color="#ffe9a8" /></mesh>)}
    {[-0.04, 0.04].map((s) => <Box key={s} p={[0.24 + s, -0.04, 0]} s={[0.022, 0.022, 0.46]} c="#8a5a34" />)}</group>;
  const Shop = () => <>{Room('#7a4a34', '#6b4a36')}<Box p={[0, 0.36, 0.75]} s={[3.4, 0.72, 0.7]} c="#8a5a34" /><Box p={[0, 0.74, 0.75]} s={[3.6, 0.06, 0.85]} c="#9a6236" />
    <Sign p={[0, 2.5, -2.82]} w={3.4} text="NOODLES" />{[-2.2, -1.1, 0, 1.1, 2.2].map((x) => <group key={x}><Box p={[x, 2.0, -2.7]} s={[0.9, 0.5, 0.05]} c="#c0342b" /><Ball p={[x, 2.9 - (x * x) * 0.03, -1]} r={0.22} c="#ff8a3c" /></group>)}
    {[1.0, 1.5].map((y) => <group key={y}><Box p={[0, y, -2.7]} s={[5, 0.06, 0.35]} c="#5a3524" />{Array.from({length: 14}, (_, i) => <Ball key={i} p={[-2.3 + i * 0.35, y + 0.13, -2.7]} r={0.1} c={i % 2 ? '#e8ddc8' : '#3f7a8c'} />)}</group>)}</>;
  const Blocky = ({p, body, ry = 0, rz = 0}: {p: [number, number, number]; body: string; ry?: number; rz?: number}) => <group position={p} rotation={[0, ry, rz]}>
    {[-0.12, 0.12].map((x, i) => <group key={x} position={[x, 0.55, 0]} rotation={[Math.sin(T * 9 + i * 3.14 + p[0]) * 0.5, 0, 0]}><Box p={[0, -0.27, 0]} s={[0.2, 0.55, 0.24]} c="#1c1c24" /></group>)}
    <Box p={[0, 0.85, 0]} s={[0.55, 0.6, 0.3]} c={body} /><Box p={[0, 1.35, 0]} s={[0.36, 0.36, 0.34]} c="#2a2a32" /><Box p={[0, 1.37, 0.18]} s={[0.3, 0.07, 0.02]} c="#e8c39a" />{[-0.37, 0.37].map((x) => <Box key={x} p={[x, 0.85, 0]} s={[0.17, 0.6, 0.22]} c={body} />)}</group>;

  let set: React.ReactNode = null, people: {c: RobloxP; key: string}[] = [];
  const swing = (red = false) => { const a = Math.sin(T * 2.6) * 0.14; return <group position={[0, 2.52, -0.1]} rotation={[a, 0, 0]}>{[-0.45, 0.45].map((x) => <k.Chain key={x} x={x} />)}<Box p={[0, -2.05, 0.05]} s={[1.05, 0.08, 0.42]} c="#8a5a34" /><Roblox c={{who: red ? 'kidred' : 'kid', p: [0, -1.84, 0.1], ry: 0.1, sit: 1, expr: 'sad'} as any} /></group>; };

  if (n === 'open' || n === 'face' || n === 'alone') { set = <><k.School />{swing()}</>;
    if (n === 'open') people = [who('maya', -1.9 - t * 0.5, 0.5, -1.45, {walk: t * 1.2, expr: 'scared'}, 'a'), who('sam', -2.8 - t * 0.5, 1, -1.3, {walk: t * 1.2 + 0.7}, 'b')]; }
  if (n === 'drag') { set = <Street />; const d = t * 0.9; people = [who('mom', -d, 0, -1.3, {walk: d / 0.45, expr: 'angry'}, 'm'), who('maya', 0.8 - d, 0.1, -1.3, {walk: d / 0.4, look: 1.3, expr: 'worried'}, 'c')]; }
  if (n === 'market') { set = <><Street />{[-2.6, 2.6].map((x, j) => <group key={x} position={[x, 0, -1.3]}><Box p={[0, 0.45, 0]} s={[2, 0.9, 0.8]} c="#9a6236" />{[-0.95, 0.95].map((px) => <Box key={px} p={[px, 1.2, -0.35]} s={[0.08, 2.4, 0.08]} c="#5a3524" />)}
      {Array.from({length: 8}, (_, i) => <Box key={i} p={[-0.88 + i * 0.25, 2.4, 0]} s={[0.25, 0.1, 1.2]} c={i % 2 ? '#f6efe0' : j ? '#2f7f86' : '#d8463c'} />)}{Array.from({length: 18}, (_, i) => <Ball key={i} p={[-0.8 + (i % 9) * 0.2, 0.98, -0.2 + Math.floor(i / 9) * 0.3]} r={0.1} c={j ? '#e8892a' : '#c9342c'} />)}</group>)}</>;
    people = [who('mom', -0.55, 0.2, 1.15, {wave: 0.45, waveT: T * 1.2, expr: 'worried'}), who('dad', 0.55, 0.2, -1.15, {look: -0.4, expr: 'scared'}), who('nina', 2.2, 0.8, -0.7, {expr: 'scared'})]; }
  if (n === 'shadows') { set = <>{Floor('#3b3348')}<group position={[0, 0.3, -0.75]}><k.Shadows f={l} /></group>{swing()}{[-5, -3.6, 3.8, 5.4].map((x) => <Tree key={x} x={x} z={-3} />)}</>; }
  if (n === 'noodle' || n === 'bowls' || n === 'next' || n === 'end') { const two = n === 'next' || n === 'end'; set = <><Shop /><Bowl x={two ? -0.55 : 0} />{two && <Bowl x={0.55} />}{n === 'bowls' && [0.42, 0.56].map((x) => <Box key={x} p={[x, 0.79, 0.85]} s={[0.025, 0.025, 0.5]} c="#8a5a34" />)}</>;
    people = two ? [who('kid', -0.55, 0, 0, {expr: n === 'end' ? 'smile' : 'sad'}), who('leo', 0.55 + Math.max(0, 1 - t) * (n === 'next' ? 2 : 0), 0, 0, {expr: 'smile'}, 'me')] : [who('kid', 0, 0, 0, {expr: 'sad'})]; }
  if (n === 'rule') { set = <><Street /><Box p={[0, 1.6, -0.2]} s={[2.8, 1.5, 0.12]} c="#8a5a34" />{[-1.2, 1.2].map((x) => <Box key={x} p={[x, 0.5, -0.2]} s={[0.14, 1.2, 0.14]} c="#5a3524" />)}<Sign p={[0, 2.0, -0.12]} w={2.5} text="ONE RULE" /><Sign p={[0, 1.55, -0.12]} w={2.5} text="NEVER LOOK" /><Sign p={[0, 1.12, -0.12]} w={2.5} text="IN HIS EYES" /></>; people = [who('mrsgreen', -1.9, 0.3, 0.7, {expr: 'worried'})]; }
  if (n === 'class' || n === 'nopick') { set = <>{Room('#dfd3b4', '#a9855c')}<Box p={[0, 2.2, -2.82]} s={[4.4, 1.9, 0.05]} c="#27493a" /><Sign p={[0, 2.6, -2.78]} w={2.6} text="TEAM PICKS" />{[-2.4, 0, 2.4].map((x) => <group key={x}><Box p={[x, 0.55, -1.3]} s={[1.2, 0.08, 0.6]} c="#9a6236" />{[-0.5, 0.5].map((d) => <Box key={d} p={[x + d, 0.27, -1.3]} s={[0.08, 0.55, 0.5]} c="#55555f" />)}</group>)}</>;
    people = [who('leo', 0, 0.2, 0, {expr: 'sad'}, 'me'), ...(n === 'nopick' ? [who('maya', 2.1, 0, -0.3, {expr: 'smile'}), who('sam', 2.9, 0.3, -0.5), who('nina', 3.6, -0.1, -0.6)] : [])]; }
  if (n === 'mountain') { const boom = f >= Math.round(29.38 * 30), b = (f - 29.38 * 30) / 30; set = <>{Floor('#7da35a')}{[[0, -14, 7, 9], [-9, -16, 6, 6], [9, -17, 6, 7]].map(([x, z, r, h]) => <group key={x} position={[x + (boom ? Math.sin(f * 2.7) * 0.15 : 0), 0, z]}><mesh position={[0, h / 2, 0]}><coneGeometry args={[r, h, 7]} /><meshStandardMaterial color="#6d6370" flatShading /></mesh><mesh position={[0, h * 0.87, 0]}><coneGeometry args={[r * 0.27, h * 0.27, 7]} /><meshStandardMaterial color="#f2f4ff" flatShading /></mesh></group>)}
      {Array.from({length: 14}, (_, i) => <Tree key={i} x={-13 + i * 2} z={-5 - k.rand(i) * 3} />)}{boom && Array.from({length: 40}, (_, i) => <Ball key={i} p={[Math.sin(i * 2.4) * b * 4 * k.rand(i + 1), 8.5 + Math.cos(i * 1.7) * b * 2 + b * 2 * k.rand(i), -13]} r={0.4 + b * 0.9} c={i % 3 ? '#ff7a2a' : '#4a4048'} />)}</>; }
  if (n === 'wall') { set = <>{Floor('#a8957c')}<Box p={[0, 1.4, -4]} s={[20, 2.8, 0.8]} c="#a8443a" />{Array.from({length: 17}, (_, i) => <Box key={i} p={[-9.6 + i * 1.2, 3.05, -4]} s={[0.6, 0.5, 0.8]} c="#a8443a" />)}
      {Array.from({length: 11}, (_, i) => { const u = Math.min(1, Math.max(0, t * 0.9 - k.rand(i) * 0.6)); return <Blocky key={i} p={[-6 + i * 1.2, (1 - u) * 2.9 + Math.sin(u * Math.PI) * 0.8, -4 + u * (3 + k.rand(i + 5) * 2)]} body="#33223f" />; })}</>; }
  if (n === 'fall' || n === 'slow') { set = <><Street />{Array.from({length: 60}, (_, i) => <Box key={i} p={[(k.rand(i) - 0.5) * 9, 0.08, (k.rand(i + 70) - 0.5) * 5]} s={[0.16 + k.rand(i + 2) * 0.3, 0.14, 0.2]} c="#8b8078" r={k.rand(i + 4)} />)}
      {Array.from({length: 18}, (_, i) => <Ball key={'s' + i} p={[(i % 2 ? -3.2 : 3.2) + k.rand(i) - 0.5, 0.4 + ((T * 0.7 + k.rand(i + 8)) % 1) * 3, -2]} r={0.2 + k.rand(i + 3) * 0.3} c="#5c5560" />)}</>;
    if (n === 'fall') { set = <>{set}{[-1.2, 0.2, 1.5].map((x, i) => <Blocky key={x} p={[x, Math.min(1, t) * 0.15, i * 0.3 - 0.3]} body="#2f6fa8" rz={-Math.min(1.5, Math.max(0, t - i * 0.25) * 2.4)} />)}</>;
      if (f > 33.6 * 30) { const d = (T - 33.6) * 2.4; people = [who('mom', -1 - d, 1.2, -1.5, {walk: d, run: 1, expr: 'scared'}), who('sam', 1 - d, 1.6, -1.5, {walk: d + 0.4, run: 1, expr: 'scared'}), who('nina', 2.6 - d, 0.9, -1.5, {walk: d + 0.8, run: 1, expr: 'scared'})]; } }
    else people = [who('leo', 0, 0, 0.2, {walk: t * 0.5, expr: 'scared'}, 'me')]; }
  if (n === 'blade') { const u = Math.min(1, t / 1.4); set = <><Street /><Blocky p={[-0.85, 0, -0.2]} body="#33223f" ry={1.2} /><group position={[-0.55, 1.5, 0]} rotation={[0, 0, 0.7 - u * 1.9]}><Box p={[0, 0.55, 0]} s={[0.09, 1.0, 0.03]} c="#dfe6f0" /><Box p={[0, 0.03, 0]} s={[0.26, 0.07, 0.1]} c="#2b2b33" /></group>
      {t > 1.35 && Array.from({length: 12}, (_, i) => <Ball key={i} p={[0.35 + Math.cos(i) * (t - 1.35), 1.5 + Math.sin(i * 2) * (t - 1.35), 0.2]} r={0.03} c="#ffd24a" />)}</>;
    people = [who('leo', 0.55, 0, -0.7, {expr: 'scared'}, 'me'), ...(t > 1.2 ? [who('kid', 0.05, 0.15, -1.1, {expr: 'angry'})] : [])]; }
  if (n === 'him') { set = <Street />; people = [who('kid', 0, 0, 0, {expr: 'angry'})]; }
  if (n === 'clones') { const num = f < 41.33 * 30 ? 2 : f < 42.17 * 30 ? 10 : 24; set = <><Street />{num === 24 && Array.from({length: 76}, (_, i) => <Blocky key={i} p={[-8.5 + (i % 19) * 0.95, 0, -3.4 - Math.floor(i / 19) * 0.1]} body="#27324f" />)}</>;
    people = Array.from({length: num}, (_, i) => who('kid', ((i % 6) - 2.5) * 0.95 + (Math.floor(i / 6) % 2) * 0.3, 0.6 - Math.floor(i / 6) * 1.05, 0, {expr: 'angry'}, 'k' + i)); }
  if (n === 'ask') { set = <>{Floor('#7da35a')}<Box p={[0, 0.02, -4]} s={[40, 0.05, 4]} c="#4f86b8" />{[-6, -4, 4, 6.5].map((x) => <Tree key={x} x={x} z={-7} />)}{[-3, -1.5, 0, 1.5, 3].map((x) => <Box key={x} p={[x, 0.5, -1.7]} s={[0.12, 1, 0.12]} c="#8a5a34" />)}<Box p={[0, 0.9, -1.7]} s={[6.4, 0.1, 0.1]} c="#8a5a34" /></>;
    people = [who('leo', -0.6, 0, 1.0, {expr: 'worried'}, 'me'), who('kid', 0.6, 0, -1.0, {expr: 'sad'})]; }
  if (n === 'grin' || n === 'oath' || n === 'stay') { set = <>{Floor('#8f7868')}<Box p={[0, 0.4, -2.2]} s={[10, 0.8, 0.3]} c="#a8443a" />{Array.from({length: 16}, (_, i) => <group key={i} position={[-15 + i * 2, -3 + k.rand(i) * 2, -10]}><Box p={[0, 2, 0]} s={[1.8, 4, 1]} c={['#d96f52', '#e8b04b', '#8fae7a', '#b9c7d8'][i % 4]} /><mesh position={[0, 4.4, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[1.4, 0.9, 4]} /><meshStandardMaterial color="#8e3b32" /></mesh></group>)}</>;
    people = [who('leo', -0.6, 0, n === 'stay' ? 0.3 : 1.0, {expr: 'worried'}, 'me'), who('kid', 0.5, 0, n === 'stay' ? -0.3 : -0.4, {expr: n === 'stay' ? 'sad' : 'smile', wave: n === 'oath' ? 0.8 : 0, waveT: T * 1.5})]; }
  if (n === 'eyes') { set = <>{Floor('#2b2438')}</>; people = [who('kidred', 0, 0, 0, {expr: 'angry'})]; }
  if (n === 'after') { set = <>{Floor('#2b2438')}</>; people = [who('leo', -0.6, 0, 0.5, {expr: 'scared'}, 'me'), who('kidred', 0.6, -0.2, -0.6, {expr: 'sad'})]; }
  return <>{Sky}{set}{people.map((q) => <Roblox key={n + q.key} c={q.c} />)}</>;
};
