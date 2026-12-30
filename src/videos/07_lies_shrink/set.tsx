// 07 LIES MAKE YOU SHRINK. Leo (who: 'kid') narrates; Mia (who: 'maya') shrinks. One builder per shot name.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Bedroom} from '../../engine/kits/suburb/bedroom';
import {SkyDome} from '../../engine/kits/suburb/suburb';
import {Roblox, robloxPoint, type RobloxP} from '../../engine/chars/roblox';
import {Plaza, TownHall, Tag, Glow} from '../../engine/kits/twin/props';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {TW} from './takes';
import {MOUTH} from './mouth';
import {SHOT_REAL, WORDS} from './timeline';
import {ROOM_P, H, M, TOWN, type V3} from './layout';
import {Hall, Table, Teapot, Backpack, Shoe, Thumb, MusicBox, Box, Ball, Cyl, MyKitchen} from './props';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'shrink/voice.mp3', bed: null};   // music is mixed in by the render workflow
export const useSetData = () => useMats();
type Props = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const sm = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const MIA = 0.8;
/** mouth moves only while the word at that time is being spoken */
const talk = (a: number, b: number, t: number) => (t >= a - 0.03 && t <= b && WORDS.some((w) => t >= w[1] - 0.03 && t <= w[2] + 0.03) ? MOUTH[Math.round(t * 30)] ?? 0 : 0);

/** a character standing at p, uniformly scaled by s (shrinking keeps the feet on the floor) */
const C: React.FC<{p: V3; s?: number; rot?: V3; c: Partial<RobloxP> & {who: RobloxP['who']}; children?: React.ReactNode}> = ({p, s = 1, rot, c, children}) => (
  <group position={p} rotation={rot} scale={s}><Roblox c={{ry: 0, blink: true, ...c, p: [0, 0, 0]}} />{children}</group>);
const Light: React.FC<{at: V3; cam: THREE.Vector3; i?: number; c?: string}> = ({at, cam, i = 1.6, c = '#ffe6c8'}) => {
  const d = new THREE.Vector3(cam.x - at[0], 0, cam.z - at[2]); if (d.lengthSq() < 1e-6) d.set(0, 0, 1); d.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.7);
  return <pointLight position={[at[0] + d.x * 1.1, at[1] + 0.55, at[2] + d.z * 1.1]} intensity={i} distance={3.6} decay={1.7} color={c} />;
};
const Kitchen: React.FC<{t: number}> = () => <MyKitchen />;
const Night: React.FC<{t: number}> = ({t}) => <Bedroom r={{kind: 'kids', p: ROOM_P, time: '9:14', lamp: 0.5, wind: 0.08, windT: t, night: true, noBell: true, fillC: '#b0a8c8', fillI: 14, nightI: 3}} />;
const hands = (l: V3, r: V3, k = 1): RobloxP['hands'] => ({l: {at: l}, r: {at: r}, k});
const cup = (k: number): RobloxP['hands'] => hands([0.1, 1.22, 0.2], [-0.1, 1.22, 0.2], k);
/** white glue on both hands */
const Glue: React.FC<{c: RobloxP}> = ({c}) => <>{(['handL', 'handR'] as const).map((n) => { const p = robloxPoint(c, n, 'local'); return [0, 1, 2].map((i) => <Ball key={n + i} p={[p[0] + (i - 1) * 0.035, p[1] - i * 0.025, p[2] + 0.07]} s={[0.028, 0.045, 0.028]} c="#ffffff" e="#ffffff" ei={0.35} />); })}</>;

const Shot: React.FC<Props> = ({f, cam}) => {
  const sh = shotAt(f), n = sh.name, t = f / 30, u = t - SHOT_REAL[n];
  const tag = (p: V3, text: string, badge = '', col = '#d8283c', s = 0.7, at = 0) => <Tag p={p} cam={cam} text={text} badge={badge} col={col} s={s} on={sm((u - at) / 0.18)} />;
  const kitchen = (node: React.ReactNode, key: V3 = [0, 1.2, 9.2]) => <><Kitchen t={t} />{node}<Light at={key} cam={cam} /></>;
  const night = (node: React.ReactNode, key: V3 = [0, 1.2, 9.2]) => <><Night t={t} />{node}<Light at={key} cam={cam} i={1.5} c="#ffc890" /></>;
  const hall = (node: React.ReactNode, lines = 5) => <><SkyDome night={false} /><Hall at={H} lines={lines} />{node}<Light at={[H[0], 1, 0.5]} cam={cam} i={1.1} /></>;
  const macro = (node: React.ReactNode, key: V3 = [0, 0.5, 0]) => <><Table at={M} />{node}<Light at={[M[0] + key[0], key[1], key[2]]} cam={cam} i={1.3} /></>;
  const town = (node: React.ReactNode) => <><SkyDome night={false} /><Plaza at={TOWN} /><TownHall at={[TOWN[0], 0, -3]} sign="NO LYING" />{node}<Light at={[TOWN[0], 1.2, 9]} cam={cam} i={1.2} /></>;
  const tiny = (x: number, z: number, s: number, o: Partial<RobloxP> = {}) => <C p={[M[0] + x, 0, z]} s={s} c={{who: 'maya', expr: 'worried', t, ...o}} />;
  const X = H[0];

  switch (n) {
    // ------------------------------------------------ the rule
    case 'rule': case 'rule2': {
      const lie = n === 'rule' ? 1 - 0.3 * sm((t - TW('shrink')) / 0.3) : 0.7 - 0.25 * sm(u / 0.9);
      return town(<>
        <C p={[TOWN[0], 0, 9]} s={lie} c={{who: 'sam', expr: t > TW('shrink') ? 'scared' : 'smile', t}} />
        <C p={[TOWN[0] - 1.3, 0, 8.3]} c={{who: 'nina', ry: 0.5, expr: 'wow', t}} />
        <C p={[TOWN[0] + 1.3, 0, 8.3]} c={{who: 'ollie', ry: -0.5, expr: 'wow', t: t + 1}} />
        {n === 'rule2' && tag([TOWN[0], 1.55 * lie + 0.35, 9], 'LIAR', '-1 INCH', '#d8283c', 0.55)}
      </>);
    }
    case 'homework': case 'homework2': {
      const s = n === 'homework' ? 1 : 1 - 0.3 * sm((t - TW('lose')) / 0.35);
      return kitchen(<>
        <C p={[0, 0, 9.2]} s={s} c={{who: 'sam', expr: n === 'homework' ? 'grin' : 'scared', t, talk: talk(SHOT_REAL.homework, TW('done') + 0.3, t)}} />
        <Box p={[0.3, 0.8, 9.75]} s={[0.3, 0.02, 0.4]} c="#ffffff" />
        {n === 'homework2' && tag([0, 1.7 * s + 0.2, 9.2], '-1 INCH', '', '#d8283c', 0.6)}
      </>);
    }
    case 'sweater': case 'sweater2': {
      const s = n === 'sweater' ? 1 : 1 - 0.14 * sm((t - TW('two')) / 0.2) - 0.14 * sm((t - TW('inches')) / 0.2);
      return kitchen(<>
        <C p={[0.45, 0, 9.2]} c={{who: 'mrsgreen', ry: -0.5, expr: n === 'sweater' ? 'smile' : 'wow', t}} />
        <C p={[-0.35, 0, 9.2]} s={s} c={{who: 'nina', ry: 0.45, expr: n === 'sweater' ? 'grin' : 'scared', t, talk: talk(TW('love') - 0.3, TW('sweater') + 0.3, t), hands: hands([0.16, 0.85, 0.3], [-0.16, 0.85, 0.3])}}>
          <Box p={[0, 0.82, 0.34]} s={[0.46, 0.36, 0.06]} c="#c8d830" /><Box p={[0, 0.82, 0.375]} s={[0.46, 0.06, 0.01]} c="#e0407a" />
        </C>
        {n === 'sweater2' && tag([-0.35, 1.7 * s + 0.2, 9.2], '-2 INCHES', '', '#d8283c', 0.55)}
      </>);
    }
    case 'mayor': return town(<>
      <C p={[TOWN[0], 0, 9]} c={{who: 'dad', expr: 'grin', t, talk: talk(SHOT_REAL.mayor, SHOT_REAL.teapot, t), hands: hands([0.25, 1.05, 0.35], [-0.3, 1.6, 0.25])}} />
      <Box p={[TOWN[0], 0.45, 9.55]} s={[0.9, 0.9, 0.35]} c="#8a5a30" />
      {tag([TOWN[0], 2.15, 9], 'MAYOR', '', '#2a7be0', 0.65)}
    </>);
    case 'teapot': return macro(<>
      <Teapot p={[M[0], 0, 0]} />
      <C p={[M[0], 0.55, 0]} s={0.42} c={{who: 'dad', expr: 'sad', t, wave: 1, waveT: t}} />
      {tag([M[0], 1.55, 0], 'MAYOR', '', '#2a7be0', 0.5, 0.4)}
    </>, [0, 1, 0]);
    // ------------------------------------------------ Leo and Mia
    case 'leo': return kitchen(<><C p={[0, 0, 9.2]} c={{who: 'kid', expr: 'smile', t, wave: sm(u / 0.3), waveT: t, talk: talk(0, SHOT_REAL.mia, t)}} />{tag([0, 1.85, 9.2], 'LEO', 'AGE 14', '#2a7be0', 0.6)}</>);
    case 'mia': return kitchen(<>
      <C p={[-0.4, 0, 9.2]} c={{who: 'kid', ry: 0.35, expr: 'smile', t}} />
      <C p={[0.45, 0, 9.3]} s={MIA} c={{who: 'maya', ry: -0.2, expr: 'grin', t, wave: sm(u / 0.3), waveT: t}} />
      {tag([0.45, 1.45, 9.3], 'MIA', 'AGE 6', '#e0407a', 0.55, 0.3)}</>);
    case 'door': case 'door2': return hall(<>
      <C p={[X + 0.08, 0, 0.14]} s={MIA} c={{who: 'maya', expr: 'grin', t}} />
      <C p={[X - 0.72, 0, 0.3]} c={{who: 'kid', ry: 1.25, expr: 'smile', t, hands: {r: {at: [-0.1, 1.08, 0.52]}, k: 1}}} />
      <Cyl p={[X - 0.3, 1.09, 0.14]} r={0.012} h={0.28} c="#f1c232" rot={[0, 0, 1.3]} />
      {n === 'door2' && <Glow p={[X - 0.36, 1.045, 0.02]} c="#ffd060" s={0.5} />}
    </>);
    case 'hide': case 'hide2': return hall(<>
      <C p={[X - 0.75, 0, 0.55]} c={{who: 'kid', ry: n === 'hide' ? Math.PI : 0.6, expr: n === 'hide' ? 'sleep' : 'smile', t, hands: n === 'hide' ? cup(1) : undefined}} />
      <group position={[X + 0.75, 0, 0.55]}><Box p={[0, 0.3, 0]} s={[0.7, 0.6, 0.6]} c="#c79a62" /><Box p={[0, 0.62, 0.3]} s={[0.7, 0.04, 0.25]} c="#d9ad74" rot={[0.5, 0, 0]} /></group>
      <C p={[X + 0.75, n === 'hide' ? -0.3 : -0.3 + 0.55 * sm((t - TW('yells')) / 0.2), 0.5]} s={MIA} c={{who: 'maya', expr: 'laugh', t, talk: talk(TW("i'm", 3) - 0.05, TW('here') + 0.3, t)}} />
    </>);
    // ------------------------------------------------ first inches
    case 'short': return hall(<>
      <C p={[X - 0.02, 0, 0.14]} s={MIA * 0.93} c={{who: 'maya', expr: 'neutral', t}} />
      <C p={[X - 0.8, 0, 0.35]} c={{who: 'kid', ry: 1.2, expr: t > TW('shorter') ? 'wow' : 'neutral', t}} />
      {tag([X + 0.32, 1.15, 0.2], '-2 INCHES', '', '#d8283c', 0.45, TW('two') - SHOT_REAL.short)}
    </>);
    case 'pencil': case 'pencil2': return hall(<>
      {n === 'pencil' && <C p={[X - 0.25, 0, 0.4]} c={{who: 'kid', expr: 'worried', t, nod: 0.25, hands: {r: {at: [-0.08, 1.02, 0.32]}, k: 1}}} />}
      <group position={n === 'pencil' ? [X - 0.33, 1.04, 0.74] : [X + 0.3, 0.95, 0.55]} rotation={[0, 0, n === 'pencil' ? 0.25 : 0.12 + u]}>
        <Cyl p={[0, 0.02, 0]} r={0.022} h={0.24} c="#f1c232" /><Cyl p={[0, 0.17, 0]} r={0.022} top={0.001} h={0.06} c="#e9c9a0" /><Cyl p={[0, -0.12, 0]} r={0.023} h={0.04} c="#e07a8a" /></group>
    </>);
    case 'glue': {
      const c: RobloxP = {who: 'maya', p: [0, 0, 0], ry: 0, expr: 'worried', t, hands: hands([0.12, 0.95, 0.38], [-0.12, 0.95, 0.38])};
      return kitchen(<C p={[0, 0, 9.3]} s={MIA} c={c}><Glue c={c} /></C>, [0, 0.8, 9.3]);
    }
    case 'why': case 'reason': case 'drop': {
      const s = n === 'drop' ? MIA * (0.9 - 0.12 * sm((t - TW('dropped')) / 0.3)) : MIA * 0.9;
      return kitchen(<>
        <C p={[-0.45, 0, 9.3]} c={{who: 'kid', ry: 0.9, expr: 'worried', t, nod: 0.15, talk: talk(SHOT_REAL.why, TW('why') + 0.2, t)}} />
        <C p={[0.35, 0, 9.3]} s={s} c={{who: 'maya', ry: n === 'why' ? -0.9 : -0.2, expr: n === 'drop' ? 'scared' : 'neutral', look: n === 'reason' ? 0.5 : 0, t, talk: talk(TW('no') - 0.1, TW('reason') + 0.2, t)}} />
        {n === 'drop' && tag([0.35, 1.7 * s + 0.15, 9.3], '-1 INCH', '', '#d8283c', 0.45, 0.25)}
      </>, [0.2, 1, 9.3]);
    }
    case 'backpack': return macro(<>
      <Backpack p={[M[0], 0, 0]} />
      {tiny(0, -0.02, 0.8, {wave: 1, waveT: t})}
      {tag([M[0], 1.45, 0], 'MONDAY', '', '#2a7be0', 0.55)}
    </>);
    case 'shoe': return macro(<>
      <Shoe p={[M[0], 0, 0]} />
      <C p={[M[0] + 0.62, 0.36, 0]} rot={[0, 0, Math.PI / 2]} s={0.75} c={{who: 'maya', ry: 0, expr: 'sleep', blink: false, t}} />
      <Box p={[M[0] - 0.2, 0.48, 0.12]} s={[0.85, 0.06, 0.55]} c="#f0a0c0" />
      {tag([M[0], 1.2, -0.3], 'TUESDAY', '', '#2a7be0', 0.55)}
    </>);
    case 'crying': {
      const tears = [0, 1, 2, 3].map((i) => { const k = (t * 1.6 + i * 0.27) % 1; return <Ball key={i} p={[(i % 2 ? 0.09 : -0.09), 1.42 - k * 0.4, 9.2 + 0.24]} s={[0.022, 0.035, 0.022]} c="#7fd0ff" e="#5ab8ff" ei={0.6} />; });
      return kitchen(<><C p={[0, 0, 9.2]} c={{who: 'mom', expr: 'sad', t, nod: 0.12, sway: 1.5}} />{tears}</>, [0, 1.4, 9.2]);
    }
    case 'doctor': case 'doctor2': {
      const glass: V3 = [-0.12, 1.02, 9.62];
      return kitchen(<>
        <C p={[-0.4, 0, 9.2]} c={{who: 'icecream', ry: 0.45, expr: n === 'doctor2' ? 'worried' : 'neutral', t, nod: 0.18, talk: talk(SHOT_REAL.doctor2, SHOT_REAL.easy, t)}} />
        {n === 'doctor' && <group position={glass}><mesh rotation={[0, 0, 0]}><torusGeometry args={[0.16, 0.022, 12, 32]} /><meshStandardMaterial color="#2a2c33" /></mesh><mesh><circleGeometry args={[0.15, 32]} /><meshStandardMaterial color="#bfe6ff" transparent opacity={0.3} /></mesh><Cyl p={[-0.16, -0.18, 0]} r={0.022} h={0.2} c="#6b4a2e" rot={[0, 0, -0.7]} /></group>}
        <Box p={[-0.12, 0.89, 9.5]} s={[0.3, 0.04, 0.3]} c="#b98a55" />
        <C p={[-0.12, 0.91, 9.52]} s={0.17} c={{who: 'maya', expr: 'scared', t}} />
        <C p={[0.75, 0, 9.1]} c={{who: 'mom', ry: -0.6, expr: 'sad', t}} />
      </>);
    }
    case 'zero': {
      const s = lerp(0.45, 0.14, sm(u / 1.6));
      return macro(<>{tiny(0, 0, s, {expr: 'scared'})}</>, [0, 0.4, 0]);
    }
    case 'easy': case 'truth': return macro(<>
      <C p={[M[0] - 0.55, -1.7, -1.5]} s={2.2} c={{who: 'kid', ry: 0.3, expr: 'worried', t, nod: 0.3, talk: talk(SHOT_REAL.truth, SHOT_REAL.claim, t)}} />
      {tiny(0.35, 0.2, 0.42, {ry: -0.5})}
    </>, [0, 1, 0]);
    case 'claim': return macro(<>{tiny(0, 0.1, 0.42, {expr: 'neutral', talk: talk(TW('i', 9) - 0.05, SHOT_REAL.box + 0.3, t)})}</>);
    case 'box': return macro(<>{tiny(0, 0.1, 0.42, {expr: 'sad', ry: 0.3, talk: talk(SHOT_REAL.box, SHOT_REAL.thumb - 0.1, t)})}<MusicBox p={[M[0] + 0.75, 0, -0.1]} s={1.25} broken={1} /></>);
    case 'thumb': {
      const s = lerp(0.62, 0.24, sm((t - TW('shrank')) / 0.5));
      return macro(<><Thumb p={[M[0] + 0.3, 0, -0.2]} />{tiny(-0.25, 0.1, s, {expr: 'scared'})}</>);
    }
    case 'stomach': case 'didnt': case 'idid': return kitchen(<C p={[0, 0, 9.2]} c={{who: 'kid', expr: n === 'idid' ? 'sad' : 'scared', t, nod: n === 'idid' ? 0.16 : 0.04, talk: talk(SHOT_REAL.idid, SHOT_REAL.dance - 0.2, t)}} />, [0, 1.2, 9.2]);
    // ------------------------------------------------ Friday night flashback
    case 'dance': {
      const brk = t > SHOT_REAL.dance + u && u > 1.75 ? 1 : 0, a = Math.sin(t * 9);
      return night(<>
        <C p={[0.3 + 0.12 * Math.sin(t * 4.5), 0, 9.2]} c={{who: 'kid', expr: 'sleep', blink: false, t, tilt: 0.2 * Math.sin(t * 4.5), sway: 2, hands: hands([0.45, 1.25 + 0.35 * a, 0.15], [-0.45, 1.25 - 0.35 * a, 0.15])}} />
        <group position={[1.15, 0, 9.3]}>{!brk && <Box p={[0, 0.3, 0]} s={[0.5, 0.6, 0.45]} c="#8a6238" />}{brk && <Box p={[0, 0.3, 0]} s={[0.5, 0.6, 0.45]} c="#8a6238" />}
          <MusicBox p={brk ? [-0.2, 0, 0.4] : [0, 0.6, 0]} s={0.6} broken={brk} t={t} /></group>
        {tag([0.3, 1.95, 9.2], 'FRIDAY', 'NIGHT', '#8a3ad0', 0.6)}
      </>);
    }
    case 'ask': return night(<C p={[0.3, 0, 9.2]} c={{who: 'kid', expr: 'angry', t, look: 0.15, talk: talk(SHOT_REAL.ask, SHOT_REAL.hid, t)}} />, [0.3, 1.2, 9.2]);
    case 'hid': return night(<>
      <C p={[0.1, 0, 9.0]} c={{who: 'kid', ry: 0.7, expr: 'worried', t, lean: 0.5, nod: 0.3, look: -0.4, hands: hands([0.1, 0.45, 0.55], [-0.1, 0.45, 0.55])}} />
      <MusicBox p={[0.7 - 0.25 * sm(u / 1.2), 0, 9.5]} s={0.8} broken={1} />
    </>, [0.4, 0.8, 9.3]);
    case 'saw': return night(<>
      <group position={[-0.72, 0, 9.0]}><Box p={[0, 0.9, 0]} s={[0.12, 1.8, 0.7]} c="#c58c52" /></group>
      <C p={[-1.08, 0, 9.0]} s={MIA} c={{who: 'maya', ry: 0.5, expr: 'wow', blink: false, t, tilt: 0.25 * sm(u / 0.5)}} />
    </>, [-1.0, 1.0, 9.0]);
    case 'glueing': {
      const c: RobloxP = {who: 'maya', p: [0, 0, 0], ry: 0, expr: 'neutral', t, sit: 1, sitFix: true, nod: 0.28, blink: true, hands: hands([0.12, 0.42 + 0.03 * Math.sin(t * 6), 0.42], [-0.12, 0.42, 0.42])};
      return night(<><C p={[0, 0, 9.2]} s={MIA} c={c}><Glue c={c} /></C><MusicBox p={[0, 0.02, 9.68]} s={0.62} glued t={0} /></>, [0, 0.7, 9.4]);
    }
    case 'everytime': case 'me': return kitchen(<>
      <C p={[-0.5, 0, 9.2]} c={{who: 'mom', ry: 0.75, expr: 'angry', t, talk: talk(TW('who', 1) - 0.1, TW('broke', 3) + 0.4, t), hands: {r: {at: [-0.25, 1.1, 0.35]}, k: 1}}} />
      <C p={[0.4, 0, 9.2]} s={MIA} c={{who: 'maya', ry: n === 'me' ? -0.1 : -0.75, expr: n === 'me' ? 'neutral' : 'worried', t, talk: talk(SHOT_REAL.me, SHOT_REAL.ran, t), hands: n === 'me' ? {r: {at: [-0.34, 1.5, 0.15]}, k: sm(u / 0.2)} : undefined}} />
    </>);
    case 'ran': case 'confess': return kitchen(<>
      <C p={[-0.3 - (n === 'ran' ? 0.9 * (1 - sm(u / 0.9)) : 0), 0, 9.3]} c={{who: 'kid', ry: n === 'ran' ? 1.4 : 0.9, expr: 'worried', t, run: n === 'ran' && u < 0.9 ? 1 : 0, walk: n === 'ran' ? sm(u / 0.9) * 2 : 0, stride: n === 'ran' && u < 0.9 ? 1.4 : 0, talk: talk(TW('it', 5) - 0.1, SHOT_REAL.wait, t), hands: n === 'confess' ? {r: {at: [-0.08, 0.95, 0.2]}, k: 1} : undefined}} />
      <C p={[0.55, 0, 9.2]} c={{who: 'mom', ry: -1.0, expr: n === 'confess' ? 'wow' : 'sad', t}} />
    </>, [-0.3, 1.2, 9.3]);
    // ------------------------------------------------ smaller than rice
    case 'wait': return macro(<>{tiny(0, 0, 0.24, {expr: 'neutral'})}<Box p={[M[0], 0.005, 0]} s={[0.8, 0.008, 0.8]} c="#f1c232" /></>);
    case 'lying': return macro(<>{tiny(0, 0, 0.24, {expr: 'angry', talk: MOUTH[Math.round(t * 30)] ?? 0, hands: t > TW("he's") - 0.1 ? {r: {at: [-0.2, 1.1, 0.6]}, k: 1} : undefined})}</>, [0, 0.4, 0]);
    case 'rice': case 'quiet': case 'you': case 'question': {
      const s = n === 'rice' ? lerp(0.24, 0.09, sm(u / 0.7)) : 0.11;
      const big = n === 'rice' ? 1 : 0.55;
      return macro(<>
        {tiny(0, 0.1, s / (n === 'rice' ? 1 : 0.6), {expr: n === 'you' ? 'sad' : 'worried', blink: n !== 'you', talk: n === 'you' ? talk(SHOT_REAL.you, SHOT_REAL.true, t) : 0})}
        {[[-0.22, 0.12, 0.4], [0.24, 0.02, 2.1], [0.16, 0.34, 1.2], [-0.3, -0.18, 2.8]].map(([x, z, a], i) => <Ball key={i} p={[M[0] + x * (n === 'rice' ? 1 : 1.3), 0.035 * big, z]} s={[0.1 * big, 0.038 * big, 0.038 * big]} rot={[0, a, 0]} c="#fbf7ea" />)}
        {n === 'rice' && tag([M[0], 0.45, 0.1], 'MIA', 'RICE SIZE', '#e0407a', 0.2, 0.5)}
      </>, [0, 0.3, 0.3]);
    }
    case 'cantsee': return macro(<>
      <C p={[M[0], -3.0, -2.6]} s={3} c={{who: 'mom', expr: 'sad', t, nod: 0.35, look: 0.35 * Math.sin(t * 3)}} />
      {tiny(0, 0.3, 0.09)}
    </>, [0, 1.4, -0.6]);
    case 'ear': case 'lie4me': case 'else': case 'disappear': {
      const k = n === 'ear' ? sm(u / 0.5) : 1;
      return macro(<>
        <C p={[M[0] + 0.55 + 2.9, lerp(1.7, 0.62, k), -0.45]} rot={[0, 0, Math.PI / 2 * 0.98]} s={2.3} c={{who: 'kid', expr: n === 'disappear' ? 'sad' : 'worried', blink: n !== 'ear', t, talk: talk(SHOT_REAL.question, SHOT_REAL.quiet, t)}} />
        {tiny(-0.35, 0.15, 0.11, {ry: 1.2})}
      </>, [0.3, 0.9, 0.6]);
    }
    case 'true': {
      const s = lerp(0.16, 0.5, sm(u / 1.0));
      return macro(<>{tiny(0, 0.1, s, {expr: 'smile'})}<Glow p={[M[0], 0.7 * s, -0.1]} c="#ffd060" s={1.3 * sm(u / 0.5)} /></>);
    }
    // ------------------------------------------------ she grows
    case 'grow': {
      const s = lerp(0.2, 1.0, sm(u / 0.45)), fall = sm((u - 0.45) / 0.4);
      return kitchen(<>
        <C p={[0.45, 0, 9.3]} s={s} c={{who: 'maya', ry: -0.3, expr: 'laugh', t, wave: fall, waveT: t}} />
        <C p={[-0.4 - 0.35 * fall, -0.05 * fall, 9.2]} rot={[0, 0, 1.1 * fall]} c={{who: 'kid', ry: 0.6, expr: 'wow', t, hands: hands([0.4, 1.2, 0.3], [-0.4, 1.2, 0.3], fall)}} />
        <Box p={[-0.6, 0.3, 9.0]} s={[0.45, 0.07, 0.45]} c="#b98a55" rot={[0, 0, 1.3 * fall]} />
      </>);
    }
    case 'taller': return hall(<>
      <C p={[X - 0.02, 0, 0.14]} s={MIA * 1.07} c={{who: 'maya', expr: 'grin', t}} />
      <C p={[X - 0.78, 0, 0.35]} c={{who: 'kid', ry: 1.0, expr: 'smile', t}} />
      {tag([X + 0.33, 1.2, 0.2], '+1 INCH', '', '#2aa84a', 0.45, 0.4)}
    </>, 5);
    case 'grounded': return kitchen(<><C p={[0, 0, 9.2]} c={{who: 'kid', expr: 'neutral', t, talk: talk(SHOT_REAL.grounded, SHOT_REAL.worth, t)}} />{tag([0, 1.85, 9.2], 'GROUNDED', '', '#d8283c', 0.55)}</>);
    case 'worth': return kitchen(<>
      <C p={[-0.2, 0, 9.2]} c={{who: 'kid', ry: 0.4, expr: 'smile', t, talk: talk(SHOT_REAL.worth, SHOT_REAL.climb - 0.3, t), hands: {l: {at: [0.42, 0.9, 0.1]}, k: 1}}} />
      <C p={[0.32, 0, 9.2]} s={MIA} c={{who: 'maya', ry: -0.3, expr: 'grin', t}} />
    </>);
    // ------------------------------------------------ the question
    case 'climb': case 'normal': case 'scare': case 'yes': return night(<>
      <C p={[-0.45 - (n === 'climb' ? 0.55 * (1 - sm(u / 1.3)) : 0), 0, 9.0]} s={MIA} c={{who: 'maya', ry: 0.9, expr: n === 'climb' ? 'neutral' : 'worried', t, walk: n === 'climb' ? sm(u / 1.3) * 2 : 0, stride: n === 'climb' && u < 1.3 ? 1 : 0, talk: talk(TW('leo') - 0.1, TW('boy') + 0.3, t)}} />
      <C p={[0.35, 0, 9.0]} c={{who: 'kid', ry: n === 'yes' ? -0.15 : -0.85, expr: n === 'yes' ? 'smile' : 'worried', t, look: n === 'scare' ? 0.4 : 0, talk: talk(TW('yes') - 0.05, TW('yes') + 0.4, t)}} />
    </>, [n === 'normal' ? -0.45 : 0.35, 1.2, 9.0]);
    case 'shirt': case 'big': {
      const k = sm((t - TW('shirt')) / (TW('big') + 0.5 - TW('shirt'))), s = lerp(1, 0.55, k);
      return night(<>
        <C p={[0.35, 0, 9.0]} s={s} c={{who: 'kid', expr: n === 'big' ? 'scared' : 'wow', blink: false, t, nod: n === 'big' ? -0.08 : 0.2 * (1 - k)}} />
        {/* the shirt stays big while Leo gets small */}
        <Cyl p={[0.35, lerp(0.8, 0.36, k), 9.0]} r={lerp(0.22, 0.36, k)} top={0.2 * s + 0.02} h={lerp(0.3, 0.52, k)} c="#7a32c8" open />
        <Glow p={[0.35, 0.6, 8.75]} c="#b070ff" s={1.1 * k} />
      </>, [0.35, 0.9, 9.0]);
    }
    default: return null;
  }
};
export const SetBefore: React.FC<Props> = (p) => <React.Fragment key={shotAt(p.f).name}><Shot {...p} /></React.Fragment>;
export const SetAfter: React.FC<Props> = () => null;
