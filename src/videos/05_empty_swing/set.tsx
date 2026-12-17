import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Roblox} from '../../engine/chars/roblox';
import {type Stage} from './stage';
import {PLACES, type Kit} from './places';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
let FRAME = 0;   // current frame, set once per frame in SetAfter (drives the ambient micro-motion)
const cache: Record<string, THREE.Texture> = {};
/** painted micro texture per base colour: brick, wood grain or speckled plaster */
const skin = (c: string, sx: number, sy: number) => { const key = c + sx.toFixed(1) + '_' + sy.toFixed(1); if (cache[key]) return cache[key];
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d')!; g.fillStyle = c; g.fillRect(0, 0, 256, 256);
  let n = 7; const r = () => (n = (n * 16807) % 2147483647) / 2147483647;
  const brick = c === '#a8443a', wood = c === '#8a5a34' || c === '#9a6236' || c === '#5a3524';
  if (brick) for (let y = 0; y < 16; y++) for (let x = -1; x < 9; x++) { const px = x * 32 + (y % 2) * 16; g.fillStyle = `rgba(${r() > 0.5 ? '255,215,190' : '50,10,5'},${r() * 0.24})`; g.fillRect(px, y * 16, 30, 14); g.fillStyle = 'rgba(240,215,190,0.55)'; g.fillRect(px, y * 16 + 14, 32, 2); g.fillRect(px + 30, y * 16, 2, 14); }
  else if (wood) for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(40,18,5,${0.1 + r() * 0.25})`; g.lineWidth = 0.5 + r() * 2; const y = r() * 256; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(80, y + r() * 9 - 4, 170, y + r() * 9 - 4, 256, y); g.stroke(); }
  else for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() > 0.5 ? '255,255,255' : '40,25,20'},${r() * 0.13})`; const d = 1 + r() * 2.5; g.fillRect(r() * 256, r() * 256, d, d); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(Math.max(1, sx / 2), Math.max(1, sy / 2)); return cache[key] = t; };
const Box = ({p, s, c, r = 0}: {p: [number, number, number]; s: [number, number, number]; c: string; r?: number}) => (
  <mesh position={p} rotation={[0, 0, r]} castShadow receiveShadow><boxGeometry args={s} /><meshStandardMaterial map={skin(c, s[0], s[1])} roughness={0.82} /></mesh>);
const sign = () => { const c = document.createElement('canvas'); c.width = 1024; c.height = 160; const g = c.getContext('2d')!;
  g.fillStyle = '#f4efe2'; g.fillRect(0, 0, 1024, 160); g.fillStyle = '#7a2320'; g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.fillText('HILLSIDE SCHOOL', 512, 112);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const Tree = ({x, z}: {x: number; z: number}) => (<group position={[x, 0, z]} rotation={[Math.sin(FRAME / 53 + x) * 0.006, 0, Math.sin(FRAME / 41 + x * 1.7) * 0.012]}><Box p={[0, 1, 0]} s={[0.3, 2, 0.3]} c="#6b4429" />
  {Array.from({length: 190}, (_, k) => { const u = Math.sin(k * 12.9) * 43758.5, v = Math.sin(k * 78.2) * 24634.6, q = u - Math.floor(u), e = Math.acos(1 - 2 * (v - Math.floor(v))), az = q * 6.283, r = 0.75 + 0.3 * ((k * 7) % 10) / 10;
    return <mesh key={k} position={[r * Math.sin(e) * Math.cos(az), 2.55 + r * 0.8 * Math.cos(e), r * Math.sin(e) * Math.sin(az)]} rotation={[q, az, e]} castShadow><icosahedronGeometry args={[0.24, 0]} /><meshStandardMaterial color={['#3f8a35', '#55a23c', '#76b844'][k % 3]} flatShading /></mesh>; })}</group>);

const canvas = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const rand = (i: number) => { const x = Math.sin(i * 91.7) * 43758.5; return x - Math.floor(x); };
const skyTex = () => canvas(2048, 1024, (g) => { const gr = g.createLinearGradient(0, 0, 0, 520); gr.addColorStop(0, '#1f6fd1'); gr.addColorStop(0.65, '#68b2ee'); gr.addColorStop(1, '#ffe3b8'); g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
  for (let n = 0; n < 70; n++) { const x = rand(n) * 2048, y = 250 + rand(n + 99) * 210; g.fillStyle = 'rgba(255,250,240,0.85)'; for (let k = 0; k < 9; k++) { g.beginPath(); g.ellipse(x + (k - 4) * 14, y - rand(n * 10 + k) * 20, 22, 14, 0, 0, 7); g.fill(); } } });
const cobbleTex = () => { const t = canvas(512, 512, (g) => { g.fillStyle = '#5d5560'; g.fillRect(0, 0, 512, 512); for (let r = 0; r < 12; r++) for (let c = 0; c < 9; c++) { const v = rand(r * 13 + c) * 34; g.fillStyle = `rgb(${128 + v},${112 + v},${108 + v})`; g.beginPath(); g.roundRect(c * 57 + (r % 2) * 28, r * 43, 52, 38, 11); g.fill(); } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(14, 11); return t; };
const signs: Record<string, THREE.Texture> = {};
const signOf = (t: string) => signs[t] ??= canvas(512, 80, (g) => { g.fillStyle = '#2b2420'; g.fillRect(0, 0, 512, 80); g.fillStyle = '#ffe7b0'; g.font = 'bold 52px serif'; g.textAlign = 'center'; g.fillText(t, 256, 58); });
const House = ({x, z, w, h, c, i}: {x: number; z: number; w: number; h: number; c: string; i: number}) => (<group position={[x, 0, z]}>
  <Box p={[0, h / 2, 0]} s={[w, h, 1.6]} c={c} />
  <mesh position={[0, h + 0.55, 0]} rotation={[0, Math.PI / 4, 0]} scale={[w * 0.74, 1.1, 1.5]} castShadow><coneGeometry args={[1, 1, 4]} /><meshStandardMaterial color={i % 2 ? '#b4492f' : '#8e3b32'} flatShading /></mesh>
  {[2.1, 3.6].filter((y) => y < h - 0.6).map((y) => [-w / 4, w / 4].map((wx) => <group key={y + '_' + wx} position={[wx, y, 0.82]}><Box p={[0, 0, 0]} s={[0.72, 0.95, 0.06]} c="#f3ead8" /><Box p={[0, 0, 0.04]} s={[0.56, 0.79, 0.04]} c="#35597a" /><Box p={[0, 0, 0.07]} s={[0.05, 0.79, 0.02]} c="#f3ead8" />
    {[-0.54, 0.54].map((sx) => <Box key={sx} p={[sx, 0, 0.02]} s={[0.26, 0.95, 0.06]} c={i % 2 ? '#3f7a5c' : '#9b4034'} />)}<Box p={[0, -0.58, 0.1]} s={[0.85, 0.16, 0.22]} c="#7a4a2c" />
    {[-0.3, -0.1, 0.1, 0.3].map((fx, k) => <mesh key={fx} position={[fx, -0.46, 0.14]}><icosahedronGeometry args={[0.1, 0]} /><meshStandardMaterial color={k % 2 ? '#d93b4a' : '#4f9a3f'} /></mesh>)}</group>))}
  {[0.04, 1.62, 2.85, h].filter((y) => y <= h).map((y) => <Box key={'t' + y} p={[0, y, 0.84]} s={[w + 0.12, 0.1, 0.14]} c="#f0e2c4" />)}
  {[-w / 2, w / 2].map((qx) => Array.from({length: 9}, (_, k) => <Box key={qx + 'q' + k} p={[qx, 0.25 + k * 0.45, 0.82]} s={[k % 2 ? 0.24 : 0.36, 0.34, 0.1]} c="#d9c7a4" />))}
  <Box p={[w / 4, h + 0.85, 0]} s={[0.34, 0.9, 0.34]} c="#9a5a44" /><Box p={[w / 4, h + 1.34, 0]} s={[0.46, 0.12, 0.46]} c="#5c4238" />
  {Array.from({length: 70}, (_, k) => <mesh key={'v' + k} position={[(i % 2 ? 1 : -1) * (w / 2 - 0.08 - rand(k + i) * 0.45), rand(k * 3 + i) * h * 0.85, 0.9]} rotation={[rand(k), rand(k + 5), rand(k + 9)]}><icosahedronGeometry args={[0.11, 0]} /><meshStandardMaterial color={k % 3 ? '#3f8a35' : '#6fae3c'} flatShading /></mesh>)}
  {Array.from({length: 8}, (_, k) => <Box key={'a' + k} p={[-w * 0.35 + k * w * 0.1, 1.3, 1.28]} s={[w * 0.1, 0.22, 0.05]} c={k % 2 ? '#f6efe0' : (i % 2 ? '#d8463c' : '#2f7f86')} />)}
  <mesh position={[0, 1.76, 0.93]}><planeGeometry args={[1.9, 0.3]} /><meshStandardMaterial map={signOf(['BAKERY', 'PHARMACY', 'BOOKS', 'TOY SHOP'][i % 4])} /></mesh>
  <Box p={[0, 0.65, 0.82]} s={[0.75, 1.3, 0.08]} c="#5a3524" />
  <Box p={[0, 1.45, 1.05]} s={[w * 0.8, 0.1, 0.55]} c={i % 2 ? '#d8463c' : '#2f7f86'} />
</group>);
const Town = () => { const sky = React.useMemo(skyTex, []), cob = React.useMemo(cobbleTex, []); return (<>
  <mesh rotation={[0, FRAME * 0.00035, 0]}><sphereGeometry args={[120, 48, 32]} /><meshBasicMaterial map={sky} side={THREE.BackSide} fog={false} toneMapped={false} /></mesh>
  <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 30]} /><meshStandardMaterial map={cob} roughness={0.8} /></mesh>
  {['#e8b04b', '#d96f52', '#e9dcc0', '#8fae7a'].map((c, i) => <House key={'l' + i} i={i} c={c} x={-17 + i * 3.5} z={-7.5} w={3.3} h={4.4 + rand(i) * 1.4} />)}
  {['#d98f6a', '#efd58a', '#b9c7d8', '#c9604a'].map((c, i) => <House key={'r' + i} i={i + 1} c={c} x={7 + i * 3.5} z={-7.5} w={3.3} h={4.4 + rand(i + 7) * 1.4} />)}
  {[-4.6, 3.1].map((x) => <group key={x} position={[x, 0, -1.6]}><Box p={[0, 1.3, 0]} s={[0.1, 2.6, 0.1]} c="#2b2b33" /><mesh position={[0, 2.7, 0]}><boxGeometry args={[0.3, 0.36, 0.3]} /><meshBasicMaterial color="#ffd78a" /></mesh></group>)}
</>); };
const glowTex = () => canvas(256, 256, (g) => { const r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, 'rgba(255,246,214,1)'); r.addColorStop(0.18, 'rgba(255,214,140,0.7)'); r.addColorStop(1, 'rgba(255,180,90,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); });
const Glow = ({p, s, o, tex}: {p: [number, number, number]; s: number; o: number; tex: THREE.Texture}) => (<sprite position={p} scale={[s, s, 1]}><spriteMaterial map={tex} transparent opacity={o} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} /></sprite>);
const Details = () => { const tex = React.useMemo(glowTex, []); return (<>
  <Glow p={[9, 8.5, -12]} s={14} o={0.95} tex={tex} /><Glow p={[5.5, 5.5, -6]} s={7} o={0.28} tex={tex} />
  {[-4.6, 3.1].map((x) => <Glow key={x} p={[x, 2.7, -1.6]} s={1.1 + Math.sin(FRAME * 0.9 + x) * 0.04} o={0.5 + Math.sin(FRAME * 0.37 + x * 3) * 0.07 + Math.sin(FRAME * 1.9 + x) * 0.03} tex={tex} />)}
  {[[-6.5, 4.6, -5.5, 6.5, 4.9, -5.5], [-9, 4.2, -3, -3, 3.9, -7]].map(([x0, y0, z0, x1, y1, z1], j) => Array.from({length: 26}, (_, k) => { const u = k / 25; return <mesh key={j + '_' + k} position={[x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 0.6, z0 + (z1 - z0) * u]} rotation={[Math.PI, 0.6, 0]}><coneGeometry args={[0.13, 0.3, 3]} /><meshStandardMaterial color={['#e2463c', '#ffd24a', '#2f86c0', '#f6efe0'][k % 4]} /></mesh>; }))}
  {[[-5.2, -3.4], [5.3, -2.6]].map(([x, z]) => <group key={x} position={[x, 0, z]}>{[0.45, 0.55].map((y, i) => <Box key={y} p={[0, y, i * 0.2]} s={[1.7, 0.07, 0.17]} c="#9a6236" />)}<Box p={[0, 0.85, -0.14]} s={[1.7, 0.2, 0.06]} c="#9a6236" />{[-0.7, 0.7].map((l) => <Box key={l} p={[l, 0.27, 0.08]} s={[0.1, 0.55, 0.42]} c="#33333b" />)}</group>)}
  {Array.from({length: 240}, (_, k) => <mesh key={'f' + k} position={[(rand(k) - 0.5) * 13, 0.03, (rand(k + 500) - 0.45) * 8]} rotation={[-Math.PI / 2, 0, rand(k + 9) * 6]}><circleGeometry args={[0.035 + rand(k + 3) * 0.05, 5]} /><meshStandardMaterial color={['#e0a52e', '#c8642a', '#7da338'][k % 3]} side={THREE.DoubleSide} /></mesh>)}
  {Array.from({length: 130}, (_, k) => { const x = (k % 2 ? -6.5 : 4.2) + (rand(k + 20) - 0.5) * 2.4, z = (k % 2 ? -5 : -4.5) + (rand(k + 80) - 0.5) * 2; return <mesh key={'g' + k} position={[x, 0.12, z]} rotation={[(rand(k) - 0.5) * 0.5, 0, (rand(k + 1) - 0.5) * 0.7]}><coneGeometry args={[0.035, 0.26 + rand(k) * 0.14, 4]} /><meshStandardMaterial color={k % 3 ? '#4f9a3f' : '#86bb45'} /></mesh>; })}
  <mesh position={[1.7, 0.2, 0.7]} castShadow><sphereGeometry args={[0.2, 24, 16]} /><meshStandardMaterial color="#d8342c" roughness={0.35} /></mesh>
  {[0, 1].map((r) => <mesh key={r} position={[0, 0.02 + r * 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><ringGeometry args={[2.3 + r * 0.7, 2.45 + r * 0.7, 64]} /><meshStandardMaterial color={r ? '#8e3b32' : '#e8ddc8'} /></mesh>)}
  {[1.4, 3.4, 5.4].map((y) => [-7.5, -5.5, -3.5, -1.5, 1.5, 3.5, 5.5, 7.5].map((x) => <group key={x + '_' + y}><Box p={[x, y, -8.38]} s={[0.06, 1.05, 0.02]} c="#f0e2c4" /><Box p={[x, y + 0.1, -8.38]} s={[0.95, 0.06, 0.02]} c="#f0e2c4" /><Box p={[x, y - 0.68, -8.36]} s={[1.3, 0.12, 0.2]} c="#e8ddc8" /></group>))}
</>); };
const Micro = () => (<>
  {Array.from({length: 320}, (_, k) => <mesh key={'pb' + k} position={[(rand(k + 1000) - 0.5) * 12, 0.022, (rand(k + 2000) - 0.4) * 8]} scale={[1, 0.5, 1]} castShadow><dodecahedronGeometry args={[0.018 + rand(k + 3000) * 0.028, 0]} /><meshStandardMaterial color={k % 2 ? '#8b8078' : '#c9b9a4'} flatShading /></mesh>)}
  {Array.from({length: 9}, (_, c) => Array.from({length: 7}, (_, k) => <mesh key={'cr' + c + '_' + k} position={[(rand(c) - 0.5) * 9 + k * 0.11, 0.021, (rand(c + 40) - 0.3) * 5 + (rand(c * 7 + k) - 0.5) * 0.1]} rotation={[0, (rand(c * 11 + k) - 0.5) * 1.3, 0]}><boxGeometry args={[0.13, 0.004, 0.012]} /><meshBasicMaterial color="#4a3b3a" /></mesh>))}
  {[-1.15, 1.15].map((x) => [0.35, -0.55].map((z) => <group key={x + '_' + z}>{[2.3, 2.42].map((y) => <mesh key={y} position={[x * 0.93, y, z + 0.08]}><sphereGeometry args={[0.032, 10, 8]} /><meshStandardMaterial color="#d9d6d0" metalness={0.7} roughness={0.35} /></mesh>)}<Box p={[x * 1.09, 0.05, z]} s={[0.34, 0.1, 0.34]} c="#7d7a78" /></group>))}
</>);
const Chain = ({x}: {x: number}) => (<>{Array.from({length: 30}, (_, k) => <mesh key={k} position={[x, -0.06 - k * 0.067, 0]} rotation={[0, k % 2 ? Math.PI / 2 : 0, 0]} scale={[1, 1.55, 1]} castShadow><torusGeometry args={[0.027, 0.008, 6, 12]} /><meshStandardMaterial color="#aeb0b8" metalness={0.75} roughness={0.35} /></mesh>)}</>);
const School: React.FC = () => { const tex = React.useMemo(sign, []); return (<>
  <Town /><Details /><Micro />
  <Box p={[0, -0.1, 0]} s={[80, 0.2, 60]} c="#b9a58a" />
  <Box p={[0, 3.2, -9]} s={[18, 6.4, 1]} c="#a8443a" /><Box p={[0, 6.55, -8.9]} s={[18.6, 0.35, 1.4]} c="#e8ddc8" />
  {[1.4, 3.4, 5.4].map((y) => [-7.5, -5.5, -3.5, -1.5, 1.5, 3.5, 5.5, 7.5].map((x) => <group key={x + '_' + y}><Box p={[x, y, -8.47]} s={[1.15, 1.25, 0.06]} c="#e8ddc8" /><Box p={[x, y, -8.43]} s={[0.95, 1.05, 0.06]} c="#5f88a8" /></group>))}
  {[0.1, 2.4, 4.0].map((y) => <Box key={'s' + y} p={[0, y, -8.45]} s={[18.2, 0.14, 0.14]} c="#e8ddc8" />)}
  {[-9, -6.5, -4.5, -2.5, 2.5, 4.5, 6.5, 9].map((x) => <Box key={'p' + x} p={[x, 3.2, -8.45]} s={[0.22, 6.4, 0.12]} c="#c4695a" />)}
  <Box p={[0, 1, -8.4]} s={[1.7, 2, 0.1]} c="#5a3524" /><Box p={[0, 2.1, -8.2]} s={[2.4, 0.22, 0.7]} c="#e8ddc8" />{[-1.05, 1.05].map((x) => <Box key={x} p={[x, 1, -8.1]} s={[0.2, 2, 0.2]} c="#f0e2c4" />)}
  <mesh position={[0, 4.4, -8.3]}><planeGeometry args={[5, 0.8]} /><meshStandardMaterial map={tex} /></mesh>
  {[-1.15, 1.15].map((x) => <group key={x}><Box p={[x, 1.25, 0.35]} s={[0.12, 2.6, 0.12]} c="#c9542f" r={x > 0 ? 0.08 : -0.08} /><Box p={[x, 1.25, -0.55]} s={[0.12, 2.6, 0.12]} c="#c9542f" r={x > 0 ? 0.08 : -0.08} /></group>)}
  <Box p={[0, 2.52, -0.1]} s={[2.3, 0.14, 1.05]} c="#c9542f" />
  <Tree x={-6.5} z={-5} /><Tree x={4.2} z={-4.5} /><Tree x={7} z={-1} />
</>); };
const Shadows = ({f}: {f: number}) => { const g = Math.min(1, f / 40); return (<group position={[0, 0.3, -0.75]}>
  {Array.from({length: 9}, (_, i) => { const a = -1.35 + i * 0.3375, w = Math.sin(f / 7 + i) * 0.18, L = 2.9 * g;
    const curve = new THREE.CatmullRomCurve3([[0, 0, 0], [Math.sin(a) * L * 0.45, Math.cos(a) * L * 0.4 + 0.2, -0.1], [Math.sin(a) * L * 0.85 + w, Math.cos(a) * L * 0.8 + 0.3, -0.1], [Math.sin(a) * L - w, Math.cos(a) * L + 0.55, 0]].map((v) => new THREE.Vector3(...(v as [number, number, number]))));
    return Array.from({length: 22}, (_, k) => <mesh key={i + '_' + k} position={curve.getPoint(k / 21)}><sphereGeometry args={[0.04 + 0.17 * Math.sin((k / 21) * 2.9) * g, 10, 8]} /><meshBasicMaterial color={k > 16 ? '#8b2bd1' : '#1b0a2e'} transparent opacity={0.92} /></mesh>); })}
</group>); };

/** micro motion, all driven by the frame number: drifting leaves, sunlit dust motes, a few butterflies */
const Ambient = ({f}: {f: number}) => (<>
  {Array.from({length: 42}, (_, k) => {
    const sp = 0.35 + rand(k + 11) * 0.5, cyc = 7 + rand(k + 21) * 6, ph = rand(k + 31) * cyc, t = ((f / 30) * 1 + ph) % cyc, u = t / cyc;
    const x = -9 + ((rand(k + 41) * 18 + (f / 30) * sp * 1.1) % 18), y = 6.2 - u * 6.1 + Math.sin(t * 2 + k) * 0.12, z = -6 + rand(k + 51) * 9 + Math.sin(t * 1.3 + k) * 0.5;
    return <mesh key={'lf' + k} position={[x, Math.max(0.03, y), z]} rotation={[t * 2.1 + k, t * 1.4, t * 3.3]} scale={[1, 1, 0.2]}><circleGeometry args={[0.07 + rand(k + 61) * 0.05, 5]} /><meshBasicMaterial color={k % 3 ? '#d98a3d' : '#a8b84a'} side={THREE.DoubleSide} /></mesh>; })}
  {Array.from({length: 70}, (_, k) => {
    const t = f / 30, x = (rand(k + 71) - 0.5) * 14 + Math.sin(t * 0.5 + k) * 0.4, y = 0.4 + rand(k + 81) * 4.2 + Math.sin(t * 0.8 + k * 2) * 0.25, z = -6 + rand(k + 91) * 11 + Math.cos(t * 0.4 + k) * 0.4;
    return <mesh key={'dm' + k} position={[x, y, z]}><sphereGeometry args={[0.012 + rand(k + 101) * 0.014, 6, 5]} /><meshBasicMaterial color="#fff2c4" transparent opacity={0.35 + 0.35 * Math.sin(t * 2 + k * 5) ** 2} depthWrite={false} /></mesh>; })}
  {[0, 1, 2].map((k) => { const t = f / 30 + k * 4.3, x = Math.sin(t * 0.37 + k * 2) * 4.5, z = -3 + Math.cos(t * 0.29 + k) * 2.2, y = 1.1 + Math.sin(t * 0.8 + k) * 0.4, flap = Math.sin(f * 1.3 + k) * 0.9;
    return <group key={'bf' + k} position={[x, y, z]} rotation={[0, t * 0.37 + k * 2 + Math.PI / 2, 0]}>{[-1, 1].map((sd) => <mesh key={sd} position={[0, 0, sd * 0.05]} rotation={[sd * (0.5 + flap), 0, 0]}><planeGeometry args={[0.11, 0.08]} /><meshBasicMaterial color={k % 2 ? '#f5c34a' : '#f4f4f0'} side={THREE.DoubleSide} /></mesh>)}</group>; })}
</>);
export const SetBefore: React.FC<P> = () => null;
const KIT: Kit = {School, Box, House, Tree, Town, Details, Micro, Chain, Shadows, canvas, rand, signOf};
export const SetAfter: React.FC<P> = ({f}) => { FRAME = f; return <><PLACES f={f} k={KIT} /><Ambient f={f} /></>; };
