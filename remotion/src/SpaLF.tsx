// @ts-nocheck
// "What if you were the only guy in a Spartan women's household?" long-form (16:9). Joe's ChatGPT script verbatim.
// ~50% CUT scenes (painted background + moving cut-out sprites synced to the spoken rows), ~50% whole illustrations (camera crops).
// Captions are the ONLY on-screen text. No flash overlays, no dark overlays (Joe 2026-11-14).
import React from 'react';
import {AbsoluteFill, Img, staticFile, Easing} from 'remotion';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import tl from './spaTimeline.json';
import meta from './spaMeta.json';
import plan from './spaPlan.json';

export const SPA_TOTAL = tl.total;
const W = 1920, H = 1080, GR = 940;
const INK = '#141414';
const IMPACT = 'Impact, "Arial Black", sans-serif';
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const eo = (x: number) => Easing.out(Easing.cubic)(clamp(x));
const eio = (x: number) => Easing.inOut(Easing.cubic)(clamp(x));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const SG: any[] = tl.segs as any[];
const N = SG.length;
const BND = (i: number) => (i <= 0 ? 0 : i >= N ? tl.total : (SG[i - 1].end + SG[i].start) / 2);

// ---------------- scene plan: spaPlan.json = [{id, rows:[clip numbers]}]; i* = illustration (ILL), c* = cut-out animation (CUT) ----------------
// Sprite spec (CUT): s sprite name, x ground x, H height px (or hr = head radius for the mascot), row = scene-local clip index when it enters (default 0),
// dt = seconds after that row starts, enter pop|left|right|none, to = walk target x (reached at scene end or toRow end), flip, poses [[row, dt, name]], shake.
const MH = 400;
const mk = (s: string, x: number, o: any = {}) => ({s, x, hr: 84, row: 0, dt: 0, enter: 'pop', ...o});
const m = mk;
const P = (s: string, x: number, h: number, o: any = {}) => ({s, x, H: h, row: 0, dt: 0.1, enter: 'pop', ...o});
const MAT = 620, MEN = 600, GIRL = 400;
const CUT: Record<string, any> = {
  c01: {bg: 'bgBeach', sp: [m('m_deadpan', 520, {poses: [[2, 0, 'm_scared']]}), P('fisher', 1350, 470, {dt: 0.4})], ic: [{i: 'ex', x: 1350, y: 470, row: 1, dt: 0.8}, {i: 'ex', x: 520, y: 480, row: 2, dt: 0.3, sc: 1.4}]},
  c02: {bg: 'bgCourtyard', sp: [m('m_stand', 520, {poses: [[2, 0, 'm_cheer']]}), P('soldier', 1250, MEN, {row: 1, dt: 0.0, enter: 'none', to: 2150, toRow: 1}), P('woman_stand', 1250, MAT, {row: 1, dt: 3.0}), P('mat_stand', 1620, MAT, {row: 1, dt: 3.8})], ic: [{i: 'bulb', x: 520, y: 470, row: 0, dt: 0.8}, {i: 'heart', x: 1450, y: 330, row: 2, dt: 0.6}]},
  c03: {bg: 'bgCourtyard', sp: [m('m_point', 560, {poses: [[0, 2.5, 'm_deadpan']]}), P('mat_arms', 1350, MAT, {dt: 0.4})], ic: [{i: 'q', x: 1350, y: 300, row: 0, dt: 1.5}]},
  c04: {bg: 'bgCourtyard', sp: [P('mat_walk', 250, MAT, {enter: 'none', to: 1250, dt: 0}), m('m_walk', 110, {enter: 'none', to: 760, dt: 0.5, hr: 84})], ic: [{i: 'q', x: 900, y: 440, row: 0, dt: 3.4}]},
  c05: {bg: 'bgCourtyard', sp: [m('m_point', 560, {poses: [[1, 0, 'm_scared']]}), P('mat_arms', 1300, MAT, {dt: 0.3})], ic: [{i: 'ex', x: 560, y: 480, row: 1, dt: 0.6}]},
  c06: {bg: 'bgHall', sp: [P('mat_point', 700, MAT, {dt: 0.1}), m('m_deadpan', 1450, {dt: 0.5, poses: [[0, 4.0, 'm_scared']]})], ic: [{i: 'q', x: 1450, y: 480, row: 0, dt: 2.0}]},
  c07: {bg: 'bgCourtyard', sp: [m('m_scared', 560, {poses: [[1, 0, 'm_walk']], to: 1050, toRow: 1}), P('woman_stand', 1500, MAT, {dt: 0.7}), P('woman_run', -250, MAT, {row: 1, dt: 1.5, enter: 'none', to: 2300, toRow: 1}), P('girl_run', -250, GIRL, {row: 1, dt: 2.5, enter: 'none', to: 2300, toRow: 1})], ic: [{i: 'ex', x: 560, y: 480, row: 0, dt: 0.9}]},
  c08: {bg: 'bgCourtyard', sp: [m('m_run', 250, {enter: 'none', to: 900, toRow: 0, poses: [[1, 0, 'm_sick'], [2, 0, 'm_deadpan'], [3, 0, 'm_scared']]}), P('woman_run', -250, MAT, {row: 0, dt: 1.0, enter: 'none', to: 2300, toRow: 0}), P('woman_run', -250, MAT, {row: 0, dt: 2.6, enter: 'none', to: 2300, toRow: 0}), P('girl_run', -250, GIRL, {row: 0, dt: 4.2, enter: 'none', to: 2300, toRow: 0}), P('girl_back', 1400, GIRL, {row: 1, dt: 0.2}), P('woman_stand', 1150, MAT, {row: 2, dt: 0.3}), P('mat_arms', 1560, MAT, {row: 2, dt: 0.9}), P('mat_point', 1500, MAT, {row: 3, dt: 0.0, enter: 'none', flip: true})], ic: [{i: 'q', x: 1400, y: 560, row: 1, dt: 1.3}, {i: 'ex', x: 1000, y: 420, row: 3, dt: 0.4}]},
  c09: {bg: 'bgCourtyard', sp: [m('m_walk', 1100, {enter: 'none', flip: true, to: 480, toRow: 0, poses: [[0, 6.0, 'm_scared'], [1, 0, 'm_deadpan']]}), P('soldier', 250, MEN, {row: 0, dt: 6.0}), P('soldier', 1700, MEN, {row: 1, dt: 3.0})], ic: [{i: 'ex', x: 480, y: 470, row: 0, dt: 6.2}, {i: 'q', x: 1000, y: 470, row: 1, dt: 0.5}]},
  c10: {bg: 'bgHall', sp: [m('m_stand', 520, {poses: [[1, 0.5, 'm_sick'], [2, 0, 'm_wave']]}), P('bowl', 1000, 170, {dt: 0.5}), P('soldier', 1500, MEN, {row: 0, dt: 2.5}), P('woman_stand', 1250, MAT, {row: 1, dt: 0.2}), P('mat_arms', 1650, MAT, {row: 2, dt: 0.2})], ic: [{i: 'ex', x: 520, y: 470, row: 1, dt: 1.2}, {i: 'heart', x: 1450, y: 320, row: 2, dt: 4.0}]},
  c11: {bg: 'bgHall', sp: [m('m_scared', 560, {}), P('bowl', 2100, 170, {row: 0, dt: 1.0, enter: 'none', to: 1050, toRow: 0}), P('mat_arms', 1550, MAT, {dt: 0.3})], ic: [{i: 'q', x: 560, y: 480, row: 0, dt: 4.0}, {i: 'ex', x: 960, y: 330, row: 1, dt: 3.0, sc: 1.5}]},
  c12: {bg: 'bgHall', sp: [P('jar', 250, 300, {dt: 0.1}), P('husband_stand', -250, MEN, {row: 0, dt: 0.4, enter: 'none', to: 1350, toRow: 0, poses: [[2, 0, 'husband_sit']]}), P('mat_stand', 800, MAT, {row: 0, dt: 4.0, poses: [[2, 0, 'mat_arms']]})], ic: [{i: 'heart', x: 1000, y: 280, row: 1, dt: 4.0}, {i: 'ex', x: 250, y: 560, row: 3, dt: 1.2}]},
  c13: {bg: 'bgStorage', sp: [P('jar', 560, 300, {dt: 0.0}), m('m_cheer', 760, {dt: 0.6}), P('mat_stand', 1350, MAT, {dt: 1.5}), P('sandal', 1000, 170, {row: 1, dt: 0.4}), P('husband_stand', 1700, MEN, {row: 1, dt: 1.0})], ic: [{i: 'heart', x: 1350, y: 320, row: 0, dt: 3.0}, {i: 'ex', x: 1000, y: 700, row: 1, dt: 1.2}]},
  c14: {bg: 'bgCourtyard', sp: [m('m_wave', 520, {poses: [[1, 0, 'm_scared'], [3, 0, 'm_scared']]}), P('mat_smile', 1000, MAT, {dt: 0.3, poses: [[1, 0, 'mat_arms']]}), P('officer_stand', 1500, MEN, {row: 0, dt: 2.0, poses: [[1, 0, 'officer_point'], [2, 0, 'officer_stand'], [3, 0, 'officer_point']]}), P('soldier', 1800, MEN, {row: 0, dt: 2.6})], ic: [{i: 'ex', x: 1400, y: 330, row: 3, dt: 1.5}]},
  c15: {bg: 'bgCourtyard', sp: [P('officer_stand', 1000, MEN, {enter: 'none', flip: true, to: 2200, dt: 0.5}), P('soldier', 800, MEN, {enter: 'none', to: 2200, dt: 1.2}), m('m_scared', 380, {dt: 0.2, poses: [[0, 4.0, 'm_deadpan']]})], ic: [{i: 'q', x: 380, y: 480, row: 0, dt: 4.5}]},
  c16: {bg: 'bgSunset', sp: [m('m_stand', 560, {poses: [[1, 0, 'm_point']]}), P('mat_stand', 1100, MAT, {dt: 0.3, poses: [[1, 0, 'mat_smile']]}), P('soldier', 1700, MEN, {dt: 1.5})], ic: [{i: 'bulb', x: 560, y: 470, row: 0, dt: 6.0}, {i: 'heart', x: 1100, y: 320, row: 1, dt: 6.0}]},
  c17: {bg: 'bgHarbor', sp: [m('m_stand', 600, {poses: [[1, 0, 'm_sick'], [2, 0, 'm_point'], [3, 0, 'm_cheer']]}), P('mat_smile', 1250, MAT, {dt: 0.3, poses: [[2, 0, 'mat_arms'], [3, 0, 'mat_smile']]}), P('bowl', 1000, 170, {row: 1, dt: 0.4}), P('woman_stand', 1650, MAT, {row: 3, dt: 0.5}), P('girl_stand' in meta ? 'girl_stand' : 'girl_back', 900, GIRL, {row: 3, dt: 0.9})], ic: [{i: 'q', x: 600, y: 480, row: 2, dt: 2.0, sc: 1.3}, {i: 'heart', x: 1250, y: 330, row: 3, dt: 1.5}]},
};
// illustration crops
const VARS = [
  {z0: 1.0, z1: 1.1, ox: 50, oy: 50},
  {z0: 1.12, z1: 1.17, ox: 30, oy: 65},
  {z0: 1.12, z1: 1.17, ox: 70, oy: 65},
  {z0: 1.15, z1: 1.03, ox: 50, oy: 60},
];
type Scene = {id: string; a: number; b: number; rows: number[]; cut?: any};
const SCENES: Scene[] = (plan as any[]).map((p) => ({id: p.id, a: BND(p.rows[0] - 1), b: BND(p.rows[p.rows.length - 1]), rows: p.rows, cut: p.id[0] === 'c' ? CUT[p.id] : undefined}));
type Shot = {sc: Scene; a: number; b: number; v: number};
const SHOTS: Shot[] = (() => {
  const out: Shot[] = [];
  SCENES.forEach((sc, si) => {
    const n = sc.cut ? 1 : Math.max(1, Math.floor((sc.b - sc.a) / 5));
    for (let k = 0; k < n; k++) out.push({sc, a: sc.a + ((sc.b - sc.a) * k) / n, b: sc.a + ((sc.b - sc.a) * (k + 1)) / n, v: k === 0 ? 0 : 1 + ((si + k) % 3)});
  });
  return out;
})();

// ---------------- sprites / icons ----------------
const Sp: React.FC<any> = ({d, sc, t}) => {
  const rs = (r: number) => BND(sc.rows[Math.min(r, sc.rows.length - 1)] - 1);
  const re = (r: number) => BND(sc.rows[Math.min(r, sc.rows.length - 1)]);
  const t0 = rs(d.row ?? 0) + (d.dt ?? 0);
  if (t < t0) return null;
  let name = d.s; let swapT = -9;
  if (d.poses) for (const [r, dt, n] of d.poses) { const pt = rs(r) + dt; if (t >= pt) { name = n; swapT = pt; } }
  const mt = meta[name];
  if (!mt) return null;
  const hpx = d.hr ? (d.hr / Math.max(8, mt.head[2])) * mt.h : d.H;
  const sc2 = hpx / mt.h;
  const bw = mt.w * sc2, bh = mt.h * sc2, fx = mt.feet[0] * sc2;
  const lt = t - t0;
  let es = 1, ex = 0;
  if (d.enter === 'pop') { const u = clamp(lt / 0.35); es = u >= 1 ? 1 : 1 - Math.pow(1 - u, 3) * Math.cos(u * 9) * 0.9; }
  else if (d.enter === 'left') ex = -(1 - eo(lt / 0.7)) * (d.x + bw + 120);
  else if (d.enter === 'right') ex = (1 - eo(lt / 0.8)) * (W - d.x + bw + 120);
  let x = d.x;
  const walking = d.to !== undefined;
  if (walking) { const tEnd = d.toRow !== undefined ? re(d.toRow) : sc.b; x = lerp(d.x, d.to, clamp((t - t0) / Math.max(0.1, tEnd - t0))); }
  const dt = t - swapT;
  const k = swapT > -9 && dt >= 0 && dt < 1 ? Math.exp(-dt * 8) * Math.cos(dt * 26) : 0;
  const idle = walking ? Math.abs(Math.sin(t * 7)) * -16 : Math.sin(t * 2.2 + d.x * 0.01) * 3;
  const rot = walking ? Math.sin(t * 7) * 2.5 : d.shake ? Math.sin(t * 30) * 3 : 0;
  const px = x + ex, py = GR + idle;
  return (
    <>
      <div style={{position: 'absolute', left: px - bw * 0.3, top: GR - 14, width: bw * 0.6, height: 28, borderRadius: '50%', background: 'rgba(40,20,10,0.22)', opacity: es > 0.3 ? 1 : 0}} />
      <div style={{position: 'absolute', left: px - fx, top: py - bh, width: bw, height: bh, transformOrigin: `${fx}px ${bh}px`, transform: `${d.flip ? 'scaleX(-1) ' : ''}rotate(${rot}deg) scale(${es * (1 - 0.1 * k)}, ${es * (1 + 0.1 * k)})`}}>
        <Img src={staticFile(`spa/${name}.png`)} style={{width: '100%', height: '100%'}} />
      </div>
    </>
  );
};
const Svg: React.FC<any> = ({w, h, children}) => <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block', overflow: 'visible'}}>{children}</svg>;
const Icon: React.FC<any> = ({i, s}) => {
  if (i === 'heart') return <Svg w={s} h={s}><path d={`M${s / 2},${s * 0.9} C${s * 0.05},${s * 0.55} ${s * 0.1},${s * 0.1} ${s * 0.35},${s * 0.12} C${s * 0.45},${s * 0.13} ${s / 2},${s * 0.25} ${s / 2},${s * 0.3} C${s / 2},${s * 0.25} ${s * 0.55},${s * 0.13} ${s * 0.65},${s * 0.12} C${s * 0.9},${s * 0.1} ${s * 0.95},${s * 0.55} ${s / 2},${s * 0.9} Z`} fill="#ff4f7b" stroke={INK} strokeWidth={s * 0.06} strokeLinejoin="round" /></Svg>;
  if (i === 'q') return <Svg w={s} h={s}><path d={`M${s * 0.3},${s * 0.3} C${s * 0.3},${s * 0.05} ${s * 0.72},${s * 0.05} ${s * 0.72},${s * 0.32} C${s * 0.72},${s * 0.52} ${s * 0.5},${s * 0.52} ${s * 0.5},${s * 0.7}`} stroke={INK} strokeWidth={s * 0.24} fill="none" strokeLinecap="round" /><path d={`M${s * 0.3},${s * 0.3} C${s * 0.3},${s * 0.05} ${s * 0.72},${s * 0.05} ${s * 0.72},${s * 0.32} C${s * 0.72},${s * 0.52} ${s * 0.5},${s * 0.52} ${s * 0.5},${s * 0.7}`} stroke="#ff8a2e" strokeWidth={s * 0.13} fill="none" strokeLinecap="round" /><circle cx={s * 0.5} cy={s * 0.9} r={s * 0.09} fill="#ff8a2e" stroke={INK} strokeWidth={s * 0.04} /></Svg>;
  if (i === 'ex') return <Svg w={s} h={s}><rect x={s * 0.4} y={s * 0.05} width={s * 0.2} height={s * 0.6} rx={s * 0.08} fill="#e53b2e" stroke={INK} strokeWidth={s * 0.05} /><circle cx={s * 0.5} cy={s * 0.85} r={s * 0.1} fill="#e53b2e" stroke={INK} strokeWidth={s * 0.05} /></Svg>;
  if (i === 'flake') return <Svg w={s} h={s}><g stroke="#ffffff" strokeWidth={s * 0.12} strokeLinecap="round"><path d={`M${s / 2},${s * 0.08} L${s / 2},${s * 0.92} M${s * 0.1},${s * 0.29} L${s * 0.9},${s * 0.71} M${s * 0.1},${s * 0.71} L${s * 0.9},${s * 0.29}`} /></g><g stroke="#4a90d9" strokeWidth={s * 0.04} strokeLinecap="round"><path d={`M${s / 2},${s * 0.08} L${s / 2},${s * 0.92} M${s * 0.1},${s * 0.29} L${s * 0.9},${s * 0.71} M${s * 0.1},${s * 0.71} L${s * 0.9},${s * 0.29}`} /></g></Svg>;
  if (i === 'moon') return <Svg w={s} h={s}><circle cx={s / 2} cy={s / 2} r={s * 0.42} fill="#fff6e0" stroke={INK} strokeWidth={s * 0.04} /><circle cx={s * 0.38} cy={s * 0.4} r={s * 0.07} fill="#e8dcc0" /><circle cx={s * 0.6} cy={s * 0.6} r={s * 0.1} fill="#e8dcc0" /></Svg>;
  if (i === 'bulb') return <Svg w={s} h={s}><circle cx={s / 2} cy={s * 0.4} r={s * 0.3} fill="#ffb347" stroke={INK} strokeWidth={s * 0.05} /><rect x={s * 0.4} y={s * 0.68} width={s * 0.2} height={s * 0.18} rx={s * 0.03} fill="#9aa3ad" stroke={INK} strokeWidth={s * 0.04} />{[-60, -30, 0, 30, 60].map((a) => <line key={a} x1={s / 2 + Math.sin(a * Math.PI / 180) * s * 0.4} y1={s * 0.4 - Math.cos(a * Math.PI / 180) * s * 0.4} x2={s / 2 + Math.sin(a * Math.PI / 180) * s * 0.5} y2={s * 0.4 - Math.cos(a * Math.PI / 180) * s * 0.5} stroke={INK} strokeWidth={s * 0.04} strokeLinecap="round" />)}</Svg>;
  if (i === 'bill') return <Svg w={s} h={s * 0.55}><rect x={s * 0.04} y={s * 0.04} width={s * 0.92} height={s * 0.47} rx={s * 0.05} fill="#6fcf7a" stroke={INK} strokeWidth={s * 0.04} /><circle cx={s / 2} cy={s * 0.275} r={s * 0.12} fill="#4aa85a" stroke={INK} strokeWidth={s * 0.03} /></Svg>;
  if (i === 'home') return <Svg w={s} h={s}><path d={`M${s * 0.1},${s * 0.5} L${s * 0.5},${s * 0.12} L${s * 0.9},${s * 0.5} L${s * 0.8},${s * 0.5} L${s * 0.8},${s * 0.88} L${s * 0.2},${s * 0.88} L${s * 0.2},${s * 0.5} Z`} fill="#e0603a" stroke={INK} strokeWidth={s * 0.04} strokeLinejoin="round" /><rect x={s * 0.43} y={s * 0.6} width={s * 0.14} height={s * 0.28} fill="#fff" stroke={INK} strokeWidth={s * 0.03} /></Svg>;
  return null;
};
const Ic: React.FC<any> = ({d, sc, t}) => {
  const t0 = BND(sc.rows[Math.min(d.row ?? 0, sc.rows.length - 1)] - 1) + (d.dt ?? 0); const lt = t - t0; if (lt < 0) return null;
  const u = clamp(lt / 0.35); const es = u >= 1 ? 1 : 1 - Math.pow(1 - u, 3) * Math.cos(u * 9) * 0.9;
  const s = 150 * (d.sc ?? 1);
  const bob = Math.sin(lt * 3) * 8;
  return <div style={{position: 'absolute', left: d.x - s / 2, top: d.y - s / 2 + bob, transform: `scale(${es})`}}><Icon i={d.i} s={s} /></div>;
};

const CutView: React.FC<{s: Shot; t: number}> = ({s, t}) => {
  const sc = s.sc; const c = sc.cut;
  const u = clamp((t - sc.a) / (sc.b - sc.a));
  // camera: slow push, origin hops at each row boundary (cheap "cuts" inside a scene without a hard jump)
  let ri = 0; sc.rows.forEach((r: number, i: number) => { if (t >= BND(r - 1)) ri = i; });
  const ru = clamp((t - BND(sc.rows[ri] - 1)) / (BND(sc.rows[ri]) - BND(sc.rows[ri] - 1)));
  const origins = ['50% 62%', '34% 62%', '66% 62%', '50% 58%'];
  const z = 1 + 0.05 * ru + (ri % 2 === 1 ? 0.07 : 0);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={{transformOrigin: origins[ri % 4], transform: `scale(${z})`}}>
        <Img src={staticFile(`spa/${c.bg}.png`)} style={{width: W, height: H, objectFit: 'cover'}} />
        {c.sp.map((d: any, i: number) => <Sp key={i} d={d} sc={sc} t={t} />)}
        {(c.ic || []).map((d: any, i: number) => <Ic key={i} d={d} sc={sc} t={t} />)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
const ShotView: React.FC<{s: Shot; t: number; op?: number}> = ({s, t, op = 1}) => {
  if (s.sc.cut) return <AbsoluteFill style={{opacity: op}}><CutView s={s} t={t} /></AbsoluteFill>;
  const V = VARS[s.v];
  const u = clamp((t - s.a) / (s.b - s.a));
  const z = lerp(V.z0, V.z1, eio(u));
  const dx = (s.v === 1 ? 1 : s.v === 2 ? -1 : 0) * u * 30;
  return (
    <AbsoluteFill style={{overflow: 'hidden', opacity: op}}>
      <Img src={staticFile(`spa/img_${s.sc.id}.png`)} style={{width: W, height: H, objectFit: 'cover', transformOrigin: `${V.ox}% ${V.oy}%`, transform: `translateX(${dx}px) scale(${z})`}} />
    </AbsoluteFill>
  );
};

// ---------------- captions (the ONLY on-screen text) ----------------
// ---------------- captions ----------------
const CHUNKS: any[] = (() => {
  const out: any[] = [];
  SG.forEach((s) => {
    const ws = s.words; let cur: any[] = [];
    const flush = () => { if (cur.length) { out.push({words: cur, start: cur[0].start}); cur = []; } };
    ws.forEach((w: any, i: number) => {
      cur.push(w);
      const len = cur.map((q) => q.text).join(' ').length;
      const nextLen = i + 1 < ws.length ? len + 1 + ws[i + 1].text.length : 99;
      if ((len >= 20 && nextLen > 28) || len >= 30 || (/[.?!:]$/.test(w.text) && len >= 4)) flush();
    });
    flush();
  });
  out.forEach((c, i) => { const nx = out[i + 1]; c.end = Math.min(nx ? nx.start : tl.total, c.words[c.words.length - 1].end + 0.5); if (nx && c.end > nx.start) c.end = nx.start; });
  return out;
})();
const Captions: React.FC<{t: number}> = ({t}) => {
  const c = CHUNKS.find((q) => t >= q.start && t < q.end);
  if (!c) return null;
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 62}}>
      <div style={{display: 'flex', gap: 16, flexWrap: 'nowrap', justifyContent: 'center', maxWidth: 1760, fontFamily: IMPACT, fontSize: 70, letterSpacing: 2, lineHeight: 1.05}}>
        {c.words.map((w: any, i: number) => (
          <span key={i} style={{color: t >= w.start && t < w.end ? '#ffd400' : '#fff', WebkitTextStroke: `10px ${INK}`, paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>{w.text.toUpperCase()}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const SpaLF: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  let k = 0;
  for (let i = 0; i < SHOTS.length; i++) if (t >= SHOTS[i].a) k = i;
  const cur = SHOTS[k], prev = k > 0 ? SHOTS[k - 1] : null;
  const fade = clamp((t - cur.a) / 0.14);
  const edge = clamp(t / 0.6) * clamp((tl.total - t) / 1.2);
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <AbsoluteFill style={{opacity: edge}}>
        {prev && fade < 1 ? <ShotView s={prev} t={t} /> : null}
        <ShotView s={cur} t={t} op={prev ? fade : 1} />
      </AbsoluteFill>
      <Captions t={t} />
    </AbsoluteFill>
  );
};
