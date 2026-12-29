import React from 'react';
import * as THREE from 'three';
type V3 = [number, number, number];
const M: React.FC<{c: string; r?: number; e?: string; ei?: number; o?: number}> = ({c, r = 0.6, e = '#000000', ei = 0, o = 1}) => <meshStandardMaterial color={c} roughness={r} emissive={e} emissiveIntensity={ei} transparent={o < 1} opacity={o} />;
export const Box: React.FC<{p: V3; s: V3; c: string; rot?: V3; r?: number}> = ({p, s, c, rot, r}) => <mesh position={p} rotation={rot} castShadow receiveShadow><boxGeometry args={s} /><M c={c} r={r} /></mesh>;
export const Ball: React.FC<{p: V3; s: V3 | number; c: string; rot?: V3; e?: string; ei?: number}> = ({p, s, c, rot, e, ei}) => <mesh position={p} scale={s} rotation={rot} castShadow receiveShadow><sphereGeometry args={[1, 20, 14]} /><M c={c} e={e} ei={ei} /></mesh>;
export const Cyl: React.FC<{p: V3; r: number; h: number; c: string; rot?: V3; top?: number; open?: boolean}> = ({p, r, h, c, rot, top, open}) => <mesh position={p} rotation={rot} castShadow receiveShadow><cylinderGeometry args={[top ?? r, r, h, 28, 1, open]} /><meshStandardMaterial color={c} roughness={0.5} side={THREE.DoubleSide} /></mesh>;

/** hallway: wall, floor, wooden door with pencil height lines (lines = 0..5 how many are shown) */
export const Hall: React.FC<{at: V3; lines?: number}> = ({at, lines = 5}) => (<group position={at}>
  <Box p={[0, 2, -0.2]} s={[9, 4.4, 0.2]} c="#e9cf9f" />
  <Box p={[0, -0.1, 1.5]} s={[9, 0.2, 5]} c="#9b6b43" />
  <Box p={[0, 0.09, -0.08]} s={[9, 0.18, 0.04]} c="#f6efe2" />
  <Box p={[0, 1.15, -0.08]} s={[1.3, 2.3, 0.05]} c="#f6efe2" />
  <Box p={[0, 1.1, -0.04]} s={[1.1, 2.2, 0.05]} c="#c58c52" />
  <Ball p={[0.43, 1.05, 0.02]} s={0.04} c="#e8c25a" />
  {[0.82, 0.88, 0.93, 0.99, 1.045].slice(0, lines).map((y, i) => <group key={i}><Box p={[-0.38, y, -0.01]} s={[0.3, 0.018, 0.005]} c="#2a2320" /><Box p={[-0.21, y + 0.012, -0.01]} s={[0.025, 0.035, 0.005]} c={['#d8283c', '#2a7be0', '#2aa84a', '#e08a1e', '#8a3ad0'][i]} /></group>)}
  <Box p={[-1.6, 1.6, -0.07]} s={[0.7, 0.55, 0.04]} c="#6b4a2e" /><Box p={[-1.6, 1.6, -0.045]} s={[0.58, 0.43, 0.01]} c="#9fd0f0" />
  <pointLight position={[1.2, 2.4, 1.8]} intensity={5} distance={7} color="#ffe6c0" />
</group>);

/** giant tabletop: everyday things huge, so tiny Mia reads */
export const Table: React.FC<{at: V3}> = ({at}) => (<group position={at}>
  <Box p={[0, -0.3, -0.5]} s={[16, 0.6, 9]} c="#b98a55" r={0.55} />
  {[-3, -1.5, 0, 1.5, 3].map((z) => <Box key={z} p={[0, 0.002, z]} s={[16, 0.002, 0.025]} c="#8a6238" />)}
  <Box p={[0, 4, -9]} s={[30, 14, 0.3]} c="#f0d9a8" />
  <Box p={[-3.5, 5, -8.8]} s={[4, 3.5, 0.1]} c="#9fd0f0" /><Box p={[-3.5, 5, -8.7]} s={[0.15, 3.5, 0.05]} c="#ffffff" /><Box p={[-3.5, 5, -8.7]} s={[4, 0.15, 0.05]} c="#ffffff" />
  <group position={[-2.3, 0, -2.6]}><Cyl p={[0, 0.9, 0]} r={0.75} h={1.8} c="#d8483c" open /><mesh position={[-0.82, 0.95, 0]}><torusGeometry args={[0.45, 0.13, 12, 24]} /><M c="#d8483c" /></mesh></group>
  <group position={[2.7, 0, -2.8]}><Cyl p={[0, 0.85, 0]} r={0.55} h={1.7} c="#f2f4f6" /><Ball p={[0, 1.7, 0]} s={[0.56, 0.3, 0.56]} c="#9aa0a8" /></group>
  <pointLight position={[1.5, 3, 3]} intensity={10} distance={12} color="#fff0d0" />
</group>);

export const Teapot: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <Ball p={[0, 0.45, 0]} s={[0.62, 0.45, 0.62]} c="#4a8fd8" />
  <Cyl p={[0, 0.85, 0]} r={0.36} h={0.1} c="#3a74b8" open />
  <Cyl p={[0.72, 0.55, 0]} r={0.12} top={0.06} h={0.6} c="#4a8fd8" rot={[0, 0, -0.9]} />
  <mesh position={[-0.65, 0.5, 0]}><torusGeometry args={[0.26, 0.07, 12, 24]} /><M c="#3a74b8" /></mesh>
  {[0, 1, 2, 3, 4].map((i) => <Ball key={i} p={[-0.4 + i * 0.2, 0.42 + (i % 2) * 0.1, 0.6 - Math.abs(i - 2) * 0.06]} s={0.045} c="#ffffff" />)}
</group>);

export const Backpack: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <Box p={[0, 0.32, -0.32]} s={[1.1, 0.64, 0.16]} c="#d8483c" /><Box p={[0, 0.25, 0.32]} s={[1.1, 0.5, 0.16]} c="#d8483c" />
  <Box p={[-0.55, 0.3, 0]} s={[0.16, 0.6, 0.8]} c="#c03c32" /><Box p={[0.55, 0.3, 0]} s={[0.16, 0.6, 0.8]} c="#c03c32" />
  <Box p={[0, 0.2, 0.43]} s={[0.8, 0.28, 0.1]} c="#f1c232" /><Box p={[0, 0.72, -0.42]} s={[1.1, 0.3, 0.08]} c="#c03c32" rot={[-0.35, 0, 0]} />
</group>);

export const Shoe: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <Box p={[0, 0.08, 0]} s={[2.2, 0.16, 0.95]} c="#f4f4f0" />
  <Box p={[-0.05, 0.3, -0.42]} s={[2.0, 0.32, 0.14]} c="#2a6fc8" /><Box p={[-0.05, 0.24, 0.42]} s={[2.0, 0.2, 0.14]} c="#2a6fc8" />
  <Ball p={[0.82, 0.24, 0]} s={[0.4, 0.3, 0.47]} c="#2a6fc8" /><Box p={[-1.02, 0.42, 0]} s={[0.18, 0.55, 0.95]} c="#2a6fc8" />
  {[0.3, 0.5, 0.7].map((x) => <Box key={x} p={[x, 0.55, 0]} s={[0.07, 0.05, 0.9]} c="#ffffff" />)}
</group>);

export const Thumb: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <mesh position={[0, 0.55, 0]} castShadow><capsuleGeometry args={[0.24, 0.8, 8, 20]} /><M c="#eab98f" /></mesh>
  <Ball p={[0, 1.02, 0.21]} s={[0.14, 0.2, 0.06]} c="#f6c9bc" />
  <Box p={[-0.35, 0.18, -0.15]} s={[0.9, 0.36, 0.8]} c="#eab98f" />
</group>);

/** Grandma's music box: broken 0 = whole, 1 = in pieces; glued adds white glue seams */
export const MusicBox: React.FC<{p: V3; s?: number; broken?: number; glued?: boolean; t?: number}> = ({p, s = 1, broken = 0, glued = false, t = 0}) => (<group position={p} scale={s}>
  {broken < 0.5 ? (<>
    <Box p={[0, 0.16, 0]} s={[0.62, 0.32, 0.45]} c="#8a2f5a" r={0.35} /><Box p={[0, 0.33, 0]} s={[0.66, 0.04, 0.49]} c="#e8c25a" r={0.25} />
    <Box p={[0, 0.55, -0.25]} s={[0.62, 0.42, 0.05]} c="#8a2f5a" rot={[-0.2, 0, 0]} />
    <group position={[0, 0.35, 0]} rotation={[0, t * 2, 0]}><Cyl p={[0, 0.14, 0]} r={0.09} top={0.02} h={0.16} c="#ffb6d0" /><Ball p={[0, 0.27, 0]} s={0.045} c="#eab98f" /></group>
    {glued && [[-0.12, 0.2, 0.3], [0.18, 0.12, -0.5]].map(([x, y, a], i) => <Box key={i} p={[x, y, 0.229]} s={[0.025, 0.3, 0.008]} c="#ffffff" rot={[0, 0, a]} />)}
  </>) : (<>
    {[[-0.45, 0.04, 0.1, 0.4], [0.4, 0.05, -0.1, 1.2], [0.05, 0.06, 0.3, 2.2], [-0.15, 0.03, -0.3, 0.9], [0.55, 0.03, 0.25, 2.8]].map(([x, y, z, a], i) =>
      <Box key={i} p={[x, y, z]} s={[0.24 - i * 0.02, 0.07, 0.17]} c={i % 2 ? '#e8c25a' : '#8a2f5a'} rot={[0.2 * i, a, 0.15]} />)}
    <Ball p={[0.2, 0.05, 0.05]} s={0.045} c="#eab98f" /><Cyl p={[-0.25, 0.05, 0.3]} r={0.08} top={0.02} h={0.15} c="#ffb6d0" rot={[0, 0, 1.6]} />
  </>)}
</group>);

/** story kitchen: everything sits BEHIND the actors (z < 8.6), so no camera angle is ever blocked */
export const MyKitchen: React.FC = () => (<group>
  <Box p={[0, -0.1, 11]} s={[12, 0.2, 9]} c="#d9b98a" />
  {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((x) => [7.5, 8.5, 9.5, 10.5, 11.5, 12.5].map((z) => (x + Math.floor(z)) % 2 ? <Box key={x + '_' + z} p={[x * 0.6, 0.002, z]} s={[0.6, 0.002, 1]} c="#c9a272" /> : null))}
  <Box p={[0, 2, 7.0]} s={[12, 4.4, 0.2]} c="#f3ddb0" />
  <Box p={[0, 0.45, 7.35]} s={[6, 0.9, 0.5]} c="#7fc8b8" /><Box p={[0, 0.93, 7.37]} s={[6.1, 0.07, 0.56]} c="#f6efe2" />
  {[-2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4].map((x) => <Box key={x} p={[x, 0.66, 7.61]} s={[0.28, 0.05, 0.03]} c="#e8c25a" />)}
  <Box p={[-2.0, 2.3, 7.25]} s={[1.6, 0.8, 0.3]} c="#7fc8b8" /><Box p={[2.0, 2.3, 7.25]} s={[1.6, 0.8, 0.3]} c="#7fc8b8" />
  <Box p={[0, 1.85, 7.12]} s={[1.5, 1.15, 0.05]} c="#ffffff" /><Box p={[0, 1.85, 7.15]} s={[1.36, 1.0, 0.02]} c="#9fd0f0" /><Box p={[0, 1.85, 7.17]} s={[0.06, 1.0, 0.02]} c="#ffffff" />
  <Box p={[-0.85, 1.9, 7.22]} s={[0.32, 1.3, 0.1]} c="#e0607a" /><Box p={[0.85, 1.9, 7.22]} s={[0.32, 1.3, 0.1]} c="#e0607a" />
  <Cyl p={[-1.3, 1.12, 7.4]} r={0.13} h={0.3} c="#f1c232" /><Cyl p={[-0.95, 1.07, 7.4]} r={0.09} h={0.2} c="#d8483c" /><Ball p={[1.25, 1.1, 7.4]} s={[0.22, 0.13, 0.22]} c="#4a8fd8" />
  <Box p={[2.0, 0.76, 8.0]} s={[1.3, 0.07, 0.7]} c="#b98a55" />{[1.45, 2.55].map((x) => <Cyl key={x} p={[x, 0.37, 8.0]} r={0.04} h={0.74} c="#8a6238" />)}
  <Ball p={[1.8, 0.87, 8.0]} s={0.08} c="#d8483c" /><Ball p={[1.97, 0.87, 8.05]} s={0.08} c="#6ab04c" />
  <pointLight position={[1.5, 2.6, 11]} intensity={6} distance={8} color="#fff0d8" />
</group>);
