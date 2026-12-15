// ENGINE kit twin (2026-12-12, "Don't Beat Your Twin"): props the twin story needs, in the same Roblox toy style as engine/kits/suburb.
// Plaza (own ground + sky-lit stage far from the street), TownHall (sign, doors, steps, monster cages), Mirror (ripple, crack, shatter),
// Cake, Jar, Pane (shop window / mirror glass), Tag (floating name tag in the style of the reference channel), Glow (glowing fists), Streaks.
import React, {useMemo} from 'react';
import * as THREE from 'three';

const FONT = '"Archivo Black", Impact, sans-serif';
const sm = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const mat = (color: string, rough = 0.6, metal = 0) => new THREE.MeshStandardMaterial({color, roughness: rough, metalness: metal});
const cvs = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const rnd = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
type V3 = [number, number, number];

// ------------------------------------------------------------ textures (cached)
const TX: Record<string, THREE.Texture> = {};
const cached = (k: string, f: () => THREE.Texture) => TX[k] ?? (TX[k] = f());
const stoneTex = () => cached('stone', () => { const [c, g] = cvs(512, 512); g.fillStyle = '#b9b4a8'; g.fillRect(0, 0, 512, 512); const r = rnd(5);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 6; x++) { const o = (y % 2) * 40; g.fillStyle = `hsl(40,8%,${62 + r() * 12}%)`; g.fillRect(x * 86 + o + 2, y * 64 + 2, 82, 60); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2); t.anisotropy = 8; return t; });
const paveTex = () => cached('pave', () => { const [c, g] = cvs(256, 256); g.fillStyle = '#9c9a96'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#7c7a76'; g.lineWidth = 3;
  for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 256); g.moveTo(0, i * 64); g.lineTo(256, i * 64); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(60, 60); t.anisotropy = 8; return t; });
const grassTex = () => cached('grass', () => { const [c, g] = cvs(256, 256); g.fillStyle = '#5e9a45'; g.fillRect(0, 0, 256, 256); const r = rnd(9);
  for (let i = 0; i < 900; i++) { g.fillStyle = `hsl(${95 + r() * 25},45%,${34 + r() * 14}%)`; g.fillRect(r() * 256, r() * 256, 3, 3); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(40, 40); return t; });
const signTex = (text: string, bg: string, fg: string) => cached('sign' + text + bg, () => { const [c, g] = cvs(1024, 256); g.fillStyle = bg; g.fillRect(0, 0, 1024, 256);
  g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(12, 12, 1000, 232); g.fillStyle = fg; g.font = `900 ${text.length > 10 ? 104 : 120}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 512, 138);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; });

// ------------------------------------------------------------ Plaza: own ground so the story shots never touch the street kit
/** at = centre of the plaza. grass ring + paved square (60 x 60 m). Light comes from the video's own look (todAt). */
export const Plaza: React.FC<{at: V3}> = ({at}) => (
  <group position={at}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow><planeGeometry args={[400, 400]} /><meshStandardMaterial map={grassTex()} roughness={0.95} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0, 12]} receiveShadow><planeGeometry args={[60, 60]} /><meshStandardMaterial map={paveTex()} roughness={0.85} /></mesh>
    {[-16, 16].map((x) => [3, 22].map((z) => <Tree key={x + '_' + z} p={[x, 0, z]} />))}
  </group>);
const Tree: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <mesh position={[0, 1.4, 0]} castShadow><cylinderGeometry args={[0.25, 0.32, 2.8, 10]} /><meshStandardMaterial color="#6b4a2e" roughness={0.9} /></mesh>
  <mesh position={[0, 4.0, 0]} castShadow><sphereGeometry args={[2.1, 16, 12]} /><meshStandardMaterial color="#3f7d3a" roughness={0.85} /></mesh>
  <mesh position={[0.9, 3.4, 0.4]} castShadow><sphereGeometry args={[1.5, 14, 10]} /><meshStandardMaterial color="#468a40" roughness={0.85} /></mesh></group>);

// ------------------------------------------------------------ TownHall
/** front face at z = 0 (local), faces +z. door = 0..1 how far the double doors are open. cages at x = +-4.6, +-7.4 on the platform. */
export const TownHall: React.FC<{at: V3; door?: number; lit?: number; sign?: string}> = ({at, door = 0, lit = 0, sign = 'ONE WALKS OUT'}) => {
  const stone = useMemo(() => new THREE.MeshStandardMaterial({map: stoneTex(), roughness: 0.85}), []);
  const roof = useMemo(() => mat('#7a3a32', 0.7), []), wood = useMemo(() => mat('#5a3a22', 0.6), []), white = useMemo(() => mat('#efe9dc', 0.6), []);
  return (<group position={at}>
    {/* body */}
    <mesh position={[0, 4.2, -4.2]} castShadow receiveShadow><boxGeometry args={[19, 8.4, 8.4]} /><primitive object={stone} attach="material" /></mesh>
    {/* inside glow (visible when the doors open) */}
    <mesh position={[0, 1.7, -0.45]}><boxGeometry args={[2.4, 3.4, 0.2]} /><meshBasicMaterial color={new THREE.Color(1.0 + lit * 2.0, 0.78 + lit * 1.4, 0.45 + lit * 0.7)} toneMapped={false} /></mesh>
    {/* platform + steps */}
    <mesh position={[0, 0.2, 2.2]} receiveShadow castShadow><boxGeometry args={[21, 0.4, 5]} /><primitive object={stone} attach="material" /></mesh>
    {[0, 1, 2].map((i) => <mesh key={i} position={[0, 0.13 - i * 0.04 + 0.0, 5.0 + i * 0.5]} receiveShadow castShadow><boxGeometry args={[5.4, 0.26 - i * 0.07, 0.55]} /><primitive object={stone} attach="material" /></mesh>)}
    {/* columns */}
    {[-3.4, -1.9, 1.9, 3.4].map((x) => <group key={x}><mesh position={[x, 2.6, 0.9]} castShadow><cylinderGeometry args={[0.3, 0.34, 4.4, 14]} /><primitive object={white} attach="material" /></mesh>
      <mesh position={[x, 4.9, 0.9]} castShadow><boxGeometry args={[0.9, 0.3, 0.9]} /><primitive object={white} attach="material" /></mesh></group>)}
    {/* pediment + roof */}
    <mesh position={[0, 5.3, 0.9]} castShadow><boxGeometry args={[9.6, 0.5, 1.5]} /><primitive object={white} attach="material" /></mesh>
    <mesh position={[0, 6.4, 0.2]} rotation={[0, 0, Math.PI / 4]} castShadow><boxGeometry args={[1.8, 1.8, 1.4]} /><primitive object={white} attach="material" /></mesh>
    <mesh position={[0, 8.9, -4.2]} castShadow><boxGeometry args={[19.6, 0.7, 9]} /><primitive object={roof} attach="material" /></mesh>
    {/* clock tower */}
    <mesh position={[0, 11.3, -4.2]} castShadow><boxGeometry args={[3, 4.2, 3]} /><primitive object={stone} attach="material" /></mesh>
    <mesh position={[0, 13.9, -4.2]} castShadow><coneGeometry args={[2.4, 2.4, 4]} /><primitive object={roof} attach="material" /></mesh>
    <mesh position={[0, 11.4, -2.67]}><circleGeometry args={[1.0, 28]} /><meshStandardMaterial color="#f4f1e6" roughness={0.5} /></mesh>
    <mesh position={[0, 11.65, -2.64]}><boxGeometry args={[0.07, 0.6, 0.03]} /><meshStandardMaterial color="#222" /></mesh>
    <mesh position={[0.25, 11.4, -2.64]} rotation={[0, 0, -1.5]}><boxGeometry args={[0.07, 0.5, 0.03]} /><meshStandardMaterial color="#222" /></mesh>
    {/* door frame + double doors (hinged at the outer edge) */}
    <mesh position={[0, 1.75, 0.02]}><boxGeometry args={[3.0, 3.7, 0.3]} /><primitive object={white} attach="material" /></mesh>
    <mesh position={[0, 1.7, 0.2]}><boxGeometry args={[2.4, 3.4, 0.05]} /><meshBasicMaterial color="#050505" /></mesh>
    {[-1, 1].map((s) => <group key={s} position={[s * 1.2, 0, 0.25]} rotation={[0, -s * door * 1.9, 0]}>
      <mesh position={[-s * 0.6, 1.7, 0]} castShadow><boxGeometry args={[1.18, 3.4, 0.1]} /><primitive object={wood} attach="material" /></mesh>
      <mesh position={[-s * 0.6, 1.7, 0.06]}><boxGeometry args={[0.8, 2.9, 0.03]} /><meshStandardMaterial color="#6a4528" roughness={0.6} /></mesh>
      <mesh position={[-s * 0.12, 1.6, 0.1]}><sphereGeometry args={[0.07, 10, 8]} /><meshStandardMaterial color="#d9b24c" metalness={0.8} roughness={0.3} /></mesh></group>)}
    {/* the sign (the rule as a physical object, readable in the first second it appears) */}
    <mesh position={[0, 6.05, 1.68]} castShadow><boxGeometry args={[7.4, 1.5, 0.12]} /><meshStandardMaterial color="#1a1a1c" roughness={0.5} /></mesh>
    <mesh position={[0, 6.05, 1.75]}><planeGeometry args={[7.2, 1.3]} /><meshStandardMaterial map={signTex(sign, '#c8201e', '#fff6e0')} emissive="#ff3020" emissiveIntensity={0.18 + lit * 0.4} roughness={0.5} /></mesh>
    {/* windows */}
    {[-7.4, -5.4, 5.4, 7.4].map((x) => <mesh key={x} position={[x, 4.0, 0.03]}><boxGeometry args={[1.2, 2.2, 0.12]} /><meshStandardMaterial color="#223044" roughness={0.2} metalness={0.2} emissive="#0a1020" /></mesh>)}
  </group>);
};

/** an iron cage (bars on 3 sides + roof). Centre of the floor at p, opening faces +z. */
export const Cage: React.FC<{p: V3; w?: number; h?: number; d?: number; shake?: number; t?: number}> = ({p, w = 2.2, h = 2.5, d = 1.8, shake = 0, t = 0}) => {
  const iron = useMemo(() => new THREE.MeshStandardMaterial({color: '#2a2c30', roughness: 0.45, metalness: 0.6}), []);
  const n = Math.round(w / 0.2), m = Math.round(d / 0.2), jx = shake * Math.sin(t * 52) * 0.03;
  return (<group position={[p[0] + jx, p[1], p[2]]}>
    {Array.from({length: n + 1}, (_, i) => <mesh key={'f' + i} position={[-w / 2 + (i * w) / n, h / 2, d / 2]} castShadow><boxGeometry args={[0.05, h, 0.05]} /><primitive object={iron} attach="material" /></mesh>)}
    {Array.from({length: m + 1}, (_, i) => [-1, 1].map((s) => <mesh key={'s' + i + s} position={[s * w / 2, h / 2, -d / 2 + (i * d) / m]} castShadow><boxGeometry args={[0.05, h, 0.05]} /><primitive object={iron} attach="material" /></mesh>))}
    {Array.from({length: n + 1}, (_, i) => <mesh key={'b' + i} position={[-w / 2 + (i * w) / n, h / 2, -d / 2]}><boxGeometry args={[0.05, h, 0.05]} /><primitive object={iron} attach="material" /></mesh>)}
    {[0.05, h * 0.5, h].map((y) => <mesh key={y} position={[0, y, d / 2]}><boxGeometry args={[w + 0.05, 0.07, 0.07]} /><primitive object={iron} attach="material" /></mesh>)}
    <mesh position={[0, h + 0.03, 0]}><boxGeometry args={[w + 0.1, 0.08, d + 0.1]} /><primitive object={iron} attach="material" /></mesh>
    <mesh position={[0, 0.02, 0]} receiveShadow><boxGeometry args={[w, 0.05, d]} /><meshStandardMaterial color="#3a3a3c" roughness={0.9} /></mesh>
  </group>);
};

// ------------------------------------------------------------ Mirror (frame + glass + ripple / crack / shatter)
/** p = bottom centre, faces +z. ripple 0..1 (the glass wobbles), crack 0..1 (cracks grow), ts = seconds since the shatter (<0 = intact). */
export const Mirror: React.FC<{p: V3; w?: number; h?: number; ripple?: number; crack?: number; ts?: number; t?: number; glow?: number}> = ({p, w = 1.2, h = 2.0, ripple = 0, crack = 0, ts = -1, t = 0, glow = 0}) => {
  const frame = useMemo(() => new THREE.MeshStandardMaterial({color: '#caa24a', roughness: 0.35, metalness: 0.7}), []);
  const glass = useMemo(() => new THREE.MeshStandardMaterial({color: '#8fb4d8', roughness: 0.06, metalness: 0.9, emissive: '#1b3350', emissiveIntensity: 0.6, side: THREE.DoubleSide}), []);
  glass.emissive.set(glow > 0 ? '#ff2a1a' : '#1b3350'); glass.emissiveIntensity = glow > 0 ? 0.4 + glow * 0.9 : 0.5 + ripple * 0.8 * (0.6 + 0.4 * Math.sin(t * 9));
  const crackTex = useMemo(() => { const [c, g] = cvs(512, 512); const r = rnd(7); g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 3;
    for (let i = 0; i < 14; i++) { let x = 256, y = 260, a = (i / 14) * Math.PI * 2 + r() * 0.3; g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 7; k++) { a += (r() - 0.5) * 0.7; x += Math.cos(a) * (28 + r() * 26); y += Math.sin(a) * (28 + r() * 26); g.lineTo(x, y); } g.stroke(); }
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx; }, []);
  const shards = useMemo(() => { const r = rnd(21); return Array.from({length: 34}, () => ({x: (r() - 0.5) * w * 0.9, y: 0.15 + r() * (h - 0.3), vx: (r() - 0.5) * 2.2, vy: r() * 1.6 - 0.2, vz: 1.2 + r() * 3.0, s: 0.12 + r() * 0.2, rx: r() * 6, ry: r() * 6, sx: (r() - 0.5) * 9, sy: (r() - 0.5) * 9})); }, [w, h]);
  const broken = ts >= 0, geo = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 0.6); s.lineTo(0.5, -0.4); s.lineTo(-0.45, -0.3); s.closePath(); return new THREE.ShapeGeometry(s); }, []);
  return (<group position={p}>
    {[[0, h + 0.06, w + 0.3, 0.12], [0, -0.0, w + 0.3, 0.12]].map(([x, y, ww, hh], i) => <mesh key={i} position={[x, y, 0]} castShadow><boxGeometry args={[ww, hh, 0.12]} /><primitive object={frame} attach="material" /></mesh>)}
    {[-1, 1].map((s) => <mesh key={s} position={[s * (w / 2 + 0.09), h / 2 + 0.03, 0]} castShadow><boxGeometry args={[0.12, h + 0.12, 0.12]} /><primitive object={frame} attach="material" /></mesh>)}
    {!broken && <mesh position={[0, h / 2 + 0.03, 0.02]} scale={[1 + ripple * 0.012 * Math.sin(t * 14), 1 + ripple * 0.01 * Math.sin(t * 11), 1]}><planeGeometry args={[w, h]} /><primitive object={glass} attach="material" /></mesh>}
    {!broken && crack > 0 && <mesh position={[0, h / 2 + 0.03, 0.03]}><planeGeometry args={[w, h]} /><meshBasicMaterial map={crackTex} transparent opacity={Math.min(1, crack)} depthWrite={false} toneMapped={false} /></mesh>}
    {broken && shards.map((s, i) => { const x = s.x + s.vx * ts, y = Math.max(0.03, s.y + s.vy * ts - 4.9 * ts * ts), z = 0.05 + s.vz * ts * (1 - Math.min(0.7, ts * 0.4)); const spin = Math.min(ts, 1.4);
      return <mesh key={i} geometry={geo} position={[x, y, z]} rotation={[s.rx + s.sx * spin, s.ry + s.sy * spin, 0]} scale={s.s * 1.4}><primitive object={glass} attach="material" /></mesh>; })}
    {broken && [[-1, 0], [1, 0]].map(([s], i) => <mesh key={'t' + i} position={[s * (w / 2 - 0.1), 0.9 + i * 0.5, 0.01]} rotation={[0, 0, s * 0.2]}><boxGeometry args={[0.2, 0.55, 0.01]} /><primitive object={glass} attach="material" /></mesh>)}
  </group>);
};

// ------------------------------------------------------------ Cake with 13 candles, jar, pane, tag, glow, streaks
export const Cake: React.FC<{p: V3; lit?: number; t?: number}> = ({p, lit = 1, t = 0}) => {
  const fl = useMemo(() => new THREE.MeshBasicMaterial({color: new THREE.Color(5, 2.6, 0.6), toneMapped: false}), []);
  return (<group position={p}>
    <mesh position={[0, 0.0, 0]} castShadow receiveShadow><cylinderGeometry args={[0.2, 0.2, 0.01, 24]} /><meshStandardMaterial color="#e9e4dc" roughness={0.4} /></mesh>
    <mesh position={[0, 0.07, 0]} castShadow><cylinderGeometry args={[0.17, 0.17, 0.12, 28]} /><meshStandardMaterial color="#f4a6c0" roughness={0.5} /></mesh>
    <mesh position={[0, 0.16, 0]} castShadow><cylinderGeometry args={[0.12, 0.12, 0.08, 28]} /><meshStandardMaterial color="#fbf0e2" roughness={0.5} /></mesh>
    <mesh position={[0, 0.2, 0]}><torusGeometry args={[0.12, 0.012, 8, 30]} /><meshStandardMaterial color="#e0453a" roughness={0.5} /></mesh>
    {Array.from({length: 13}, (_, i) => { const a = (i / 13) * Math.PI * 2, rr = i < 8 ? 0.095 : 0.045, aa = i < 8 ? a : a * 2.1;
      return (<group key={i} position={[Math.cos(aa) * rr, 0.2, Math.sin(aa) * rr]}>
        <mesh position={[0, 0.04, 0]}><cylinderGeometry args={[0.006, 0.006, 0.08, 6]} /><meshStandardMaterial color={['#5ab4e8', '#ffd34d', '#e0453a'][i % 3]} /></mesh>
        {lit > 0 && <mesh position={[0, 0.09 + 0.004 * Math.sin(t * 20 + i), 0]} scale={[1, 1.5 + 0.2 * Math.sin(t * 17 + i * 2), 1]}><sphereGeometry args={[0.01, 8, 6]} /><primitive object={fl} attach="material" /></mesh>}</group>); })}
    {lit > 0 && <pointLight position={[0, 0.35, 0]} intensity={1.6 * lit} distance={3} decay={1.8} color="#ffb04a" />}
  </group>);
};
export const Jar: React.FC<{p: V3; shake?: number}> = ({p, shake = 0}) => (
  <group position={[p[0] + shake * 0.004, p[1], p[2]]} rotation={[0, 0, shake * 0.03]}>
    <mesh position={[0, 0.1, 0]} castShadow><cylinderGeometry args={[0.065, 0.065, 0.2, 20]} /><meshStandardMaterial color="#d8e8ee" roughness={0.1} transparent opacity={0.55} /></mesh>
    <mesh position={[0, 0.06, 0]}><cylinderGeometry args={[0.058, 0.058, 0.1, 20]} /><meshStandardMaterial color="#b0203a" roughness={0.4} /></mesh>
    <mesh position={[0, 0.215, 0]} castShadow><cylinderGeometry args={[0.07, 0.07, 0.04, 20]} /><meshStandardMaterial color="#d9b24c" metalness={0.7} roughness={0.35} /></mesh>
  </group>);
/** window / shop glass: frame + dark reflective pane. Faces +z. */
export const Pane: React.FC<{p: V3; w?: number; h?: number; sky?: string; op?: number}> = ({p, w = 2.4, h = 2.0, sky = '#aac4e0', op = 0.82}) => {
  const frame = useMemo(() => mat('#f1eee6', 0.5), []);
  return (<group position={p}>
    <mesh position={[0, h / 2, 0.02]}><planeGeometry args={[w, h]} /><meshStandardMaterial color={sky} roughness={0.04} metalness={0.95} transparent opacity={op} depthWrite={false} /></mesh>
    {[[0, h + 0.06, w + 0.2, 0.12], [0, -0.0, w + 0.2, 0.12]].map(([x, y, ww, hh], i) => <mesh key={i} position={[x, y, 0.03]} castShadow><boxGeometry args={[ww, hh, 0.14]} /><primitive object={frame} attach="material" /></mesh>)}
    {[-1, 1].map((s) => <mesh key={s} position={[s * (w / 2 + 0.05), h / 2 + 0.03, 0.03]} castShadow><boxGeometry args={[0.12, h + 0.12, 0.14]} /><primitive object={frame} attach="material" /></mesh>)}
    <mesh position={[0, h / 2, 0.03]}><boxGeometry args={[0.06, h, 0.1]} /><primitive object={frame} attach="material" /></mesh>
  </group>);
};
/** a plain wall (shop front) behind a Pane, for the reflection shots */
export const Wall: React.FC<{p: V3; w?: number; h?: number; col?: string}> = ({p, w = 14, h = 4, col = '#c9854a'}) => (
  <mesh position={[p[0], p[1] + h / 2, p[2] - 0.12]} castShadow receiveShadow><boxGeometry args={[w, h, 0.2]} /><meshStandardMaterial color={col} roughness={0.8} /></mesh>);

const tagTex = (text: string, badge: string, col: string) => cached('tag' + text + badge + col, () => { const [c, g] = cvs(512, 128); g.clearRect(0, 0, 512, 128);
  g.fillStyle = 'rgba(48,50,60,0.94)'; g.beginPath(); (g as any).roundRect(6, 12, 500, 104, 30); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 5; g.stroke();
  g.fillStyle = '#f4f4f4'; g.font = `900 64px ${FONT}`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(text, 34, 66);
  if (badge) { const w = g.measureText(badge).width; g.font = `900 46px ${FONT}`; const bw = g.measureText(badge).width + 40; g.fillStyle = col; g.beginPath(); (g as any).roundRect(494 - bw, 28, bw, 72, 20); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(badge, 494 - bw / 2, 66); void w; }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; });
/** floating name tag that always faces the camera (cam = camera position) */
export const Tag: React.FC<{p: V3; cam: THREE.Vector3; text: string; badge?: string; col?: string; s?: number; on?: number}> = ({p, cam, text, badge = '', col = '#d8283c', s = 1, on = 1}) => {
  if (on <= 0.01) return null;
  const ry = Math.atan2(cam.x - p[0], cam.z - p[2]), k = s * (0.5 + 0.5 * sm(on));
  return <mesh position={p} rotation={[0, ry, 0]} scale={[k * 1.2, k * 0.3, 1]}><planeGeometry args={[1, 1]} /><meshBasicMaterial map={tagTex(text, badge, col)} transparent depthWrite={false} toneMapped={false} /></mesh>;
};
/** glowing energy ball (the winners' fists) */
export const Glow: React.FC<{p: V3; c?: string; s?: number}> = ({p, c = '#ffb020', s = 1}) => (
  <group position={p}><mesh scale={s}><sphereGeometry args={[0.12, 16, 12]} /><meshBasicMaterial color={new THREE.Color(c).multiplyScalar(3.2)} toneMapped={false} transparent opacity={0.92} /></mesh>
    <pointLight intensity={2.2 * s} distance={2.6} decay={1.8} color={c} /></group>);
/** speed streaks behind a runner (x axis = run direction) */
export const Streaks: React.FC<{p: V3; dir: 1 | -1; len?: number}> = ({p, dir, len = 3.2}) => (
  <group position={p}>{[0.35, 0.8, 1.2, 0.55, 1.05].map((y, i) => <mesh key={i} position={[-dir * (len / 2 + 0.3 * i), y, (i - 2) * 0.12]}><boxGeometry args={[len - i * 0.35, 0.025, 0.02]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.55} toneMapped={false} /></mesh>)}</group>);

// ------------------------------------------------------------ THE BLACK BUS (2026-12-15, "The Black Bus")
/** Black bus lying along x, nose toward +x, the +z side is a cut-away: a dark glass panel (`open` 0 = shut, 1 = slid away) hides the riders.
 *  p = centre of the floor on the ground. Floor of the passengers = BUS_FLOOR. Headlights glare toward +x. */
export const BUS_L = 9.6, BUS_W = 2.6, BUS_H = 3.0, BUS_FLOOR = 0.58;
export const Bus: React.FC<{p: V3; open?: number; lit?: number; lights?: number; wheel?: number}> = ({p, open = 0, lit = 0, lights = 1, wheel = 0}) => {
  const body = useMemo(() => mat('#15171c', 0.35, 0.25), []), trim = useMemo(() => mat('#2a2d36', 0.5, 0.1), []);
  const glass = useMemo(() => new THREE.MeshStandardMaterial({color: '#07090d', roughness: 0.08, metalness: 0.5, transparent: true, opacity: 0.97}), []);
  const inside = useMemo(() => mat('#9aa59a', 0.8), []), seat = useMemo(() => mat('#5b3a3a', 0.8), []);
  const L = BUS_L, W = BUS_W, H = BUS_H, F = BUS_FLOOR;
  const gk = Math.max(0.001, 1 - open);                          // glass panel scale along x (it slides back toward the tail)
  const box = (x: number, y: number, z: number, w: number, h: number, d: number, m: THREE.Material, cast = true) =>
    <mesh position={[x, y, z]} castShadow={cast} receiveShadow><boxGeometry args={[w, h, d]} /><primitive object={m} attach="material" /></mesh>;
  return (<group position={p}>
    {box(0, 0.3, 0, L, 0.6, W - 0.1, body)}                                    {/* underbody */}
    {box(0, F, 0, L - 0.2, 0.1, W - 0.2, inside, false)}                       {/* passenger floor */}
    {box(0, (F + H) / 2, -W / 2 + 0.07, L, H - F, 0.14, body)}                 {/* far wall (houses side) */}
    {box(-L / 2 + 0.07, (F + H) / 2, 0, 0.14, H - F, W, body)}                 {/* tail wall */}
    {box(L / 2 - 0.07, 0.95, 0, 0.14, 0.7, W, body)}                           {/* nose */}
    {box(L / 2 - 0.07, 2.2, 0, 0.14, 1.6, W - 0.2, glass)}                     {/* windscreen */}
    {box(0, H, 0, L + 0.1, 0.18, W + 0.1, trim)}                               {/* roof */}
    {[-4.6, -3.0, -1.4, 0.2, 1.8, 3.4, 4.7].map((x) => box(x, (F + H) / 2, W / 2 - 0.05, 0.14, H - F, 0.14, trim))}   {/* posts of the cut-away */}
    {box(0, F + 0.55, -W / 2 + 0.45, L - 1.6, 0.1, 0.5, seat, false)}          {/* bench on the far wall */}
    {box(0, F + 0.95, -W / 2 + 0.2, L - 1.6, 0.8, 0.1, seat, false)}
    {/* the dark glass panel on the cut-away side */}
    <mesh position={[-L / 2 + 0.1 + (L - 0.2) * gk / 2, (F + H) / 2, W / 2]} scale={[gk, 1, 1]} visible={open < 0.995}><boxGeometry args={[L - 0.2, H - F, 0.05]} /><primitive object={glass} attach="material" /></mesh>
    {/* wheels */}
    {[-3.1, 3.2].flatMap((x) => [-1, 1].map((s) => <mesh key={x + ':' + s} position={[x, 0.55, s * (W / 2 - 0.02)]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.55, 0.55, 0.34, 20]} /><meshStandardMaterial color="#0a0a0c" roughness={0.9} /></mesh>))}
    {/* headlights + a cold glare on the road ahead */}
    {[-0.8, 0.8].map((z) => <mesh key={z} position={[L / 2 + 0.02, 0.9, z]}><sphereGeometry args={[0.2, 14, 10]} /><meshBasicMaterial color={new THREE.Color('#fff4d0').multiplyScalar(2 + 4 * lights)} toneMapped={false} /></mesh>)}
    <pointLight position={[L / 2 + 1.2, 1.1, 0]} intensity={34 * lights} distance={11} decay={1.5} color="#fff1cf" />
    <pointLight position={[L / 2 + 3.4, 0.8, 0]} intensity={12 * lights} distance={9} decay={1.5} color="#dfe8ff" />
    {/* tail lights, destination sign */}
    {[-0.9, 0.9].map((z) => <mesh key={z} position={[-L / 2 - 0.02, 0.95, z]}><boxGeometry args={[0.05, 0.22, 0.4]} /><meshBasicMaterial color={new THREE.Color('#ff2a1a').multiplyScalar(2.4)} toneMapped={false} /></mesh>)}
    <mesh position={[L / 2 - 0.03, 3.0 - 0.28, 0]}><boxGeometry args={[0.06, 0.3, 1.5]} /><meshBasicMaterial color={new THREE.Color('#ff2a1a').multiplyScalar(2)} toneMapped={false} /></mesh>
    {/* inside light: cold, a little green (it is the only light in the cabin) */}
    <pointLight position={[0, 2.6, 0.2]} intensity={16 + 14 * lit} distance={8} decay={1.5} color="#cfe8d8" />
    <pointLight position={[L / 2 - 1.2, 2.3, 0.2]} intensity={6 * lit} distance={5} decay={1.5} color="#cfe8d8" />
    {/* steering wheel at the driver's place (x = L/2 - 0.7) */}
    <group position={[L / 2 - 0.65, 1.25, 0.1]} rotation={[0, 0, 0.5]}><group rotation={[0, 0, wheel]}><mesh rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.22, 0.03, 8, 20]} /><meshStandardMaterial color="#111" roughness={0.6} /></mesh></group></group>
  </group>);
};
