// @ts-nocheck
// "POV: your first day in a Victorian factory" long-form (16:9). Joe's ChatGPT script verbatim. SURVIVAL SCORE meter + delta cards are the only overlays besides captions.
// ~55% whole illustrations (several camera shots per row), ~45% CUT rows (painted background + moving cut-out sprites).
// Captions are the ONLY on-screen text. No flash overlays, no dark overlays (Joe 2026-11-14).
import React from 'react';
import {AbsoluteFill, Img, staticFile, Easing} from 'remotion';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import tl from './vicTimeline.json';
import meta from './vicMeta.json';

export const VIC_TOTAL = tl.total;
const W = 1920, H = 1080, GR = 905;
const INK = '#141414';
const IMPACT = 'Impact, "Arial Black", sans-serif';
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const eo = (x: number) => Easing.out(Easing.cubic)(clamp(x));
const eio = (x: number) => Easing.inOut(Easing.cubic)(clamp(x));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const SG: any[] = tl.segs as any[];
const N = SG.length;
const BND = (i: number) => (i <= 0 ? 0 : i >= N ? tl.total : (SG[i - 1].end + SG[i].start) / 2);

// ---------------- scene plan (row -> scene) ----------------
const ILLROWS = [1,6,10,13,16,18,24,27,29,31,33,35,39,43,48,50,53,54,56,58,61,65,66];
const ILLIMG: Record<number, string> = {65: 'i61', 66: 'i53'};
const ILL: Record<number, string> = Object.fromEntries(ILLROWS.map((r) => [r, ILLIMG[r] ?? 'i' + String(r).padStart(2, '0')]));
const MH = 400;
const m = (s: string, x: number, o: any = {}) => ({s, x, h: MH, t0: 0, ...o});
const c = (s: string, x: number, o: any = {}) => ({s, x, h: 400, t0: 0.2, enter: 'pop', ...o});
const p = (s: string, x: number, h: number, o: any = {}) => ({s, x, h, t0: 0.2, enter: 'pop', ...o});
const walk = (s: string, x: number, to: number, o: any = {}) => ({s, x, to, h: MH, t0: 0, enter: 'none', ...o});
const hang = (s: string, x: number, h: number, dy: number, o: any = {}) => ({s, x, h, dy, t0: 0.15, enter: 'pop', ...o});
const ex = (x: number, y = 345, t0 = 0.5) => ({i: 'ex', x, y, t0, sc: 1});
const q = (x: number, y = 345, t0 = 0.5) => ({i: 'q', x, y, t0, sc: 1});
const CUT: Record<number, any> = {
  2: {bg: 'bgStreet', sp: [walk('m_walk', 250, 900), c('knocker', 1450, {t0: 0.3, h: 430})]},
  3: {bg: 'bgFloor', sp: [m('m_deadpan', 520, {enter: 'pop'}), c('boss', 950, {t0: 0.25}), p('frame', 1480, 300, {t0: 0.4})], ic: [q(520)]},
  4: {bg: 'bgGate', sp: [m('m_stand', 760, {enter: 'pop'}), c('worker_m', 1250, {t0: 0.3}), c('worker_w', 1550, {t0: 0.45})]},
  5: {bg: 'bgStreet', sp: [m('m_stand', 450, {enter: 'pop'}), c('knocker', 1050, {t0: 0.25, h: 440})], ic: [{i: 'bulb', x: 1050, y: 280, t0: 0.6, sc: 1.2}]},
  7: {bg: 'bgStreet', sp: [walk('m_walk', 200, 1000), walk('wk_m_walk', 700, 1500), walk('wk_w_walk', 1100, 1750)]},
  8: {bg: 'bgStreet', sp: [m('m_tired', 700, {enter: 'pop'}), c('worker_m', 1300, {t0: 0.35})], ic: [q(700, 330)]},
  9: {bg: 'bgGate', sp: [walk('m_walk', 300, 1000), hang('clock', 1500, 330, -330, {t0: 0.4})]},
  11: {bg: 'bgGate', sp: [m('m_deadpan', 500, {enter: 'pop'}), c('foreman', 1000, {t0: 0.25})], ic: [{i: 'bills', x: 1300, y: 600, t0: 0.5, sc: 1}]},
  12: {bg: 'bgGate', sp: [m('m_deadpan', 600, {enter: 'pop'}), c('boss', 1000, {t0: 0.3}), hang('clock', 1500, 380, -330, {t0: 0.2})], ic: [ex(600)]},
  14: {bg: 'bgGate', sp: [m('m_deadpan', 560, {enter: 'pop'}), hang('clock', 1000, 330, -330, {t0: 0.2}), c('foreman', 1450, {t0: 0.4})], ic: [q(560)]},
  15: {bg: 'bgGate', sp: [m('m_tired', 700, {enter: 'pop'}), c('foreman', 1350, {t0: 0.3})], ic: [{i: 'bills', x: 1000, y: 650, t0: 0.3, sc: 1}]},
  17: {bg: 'bgFloor', sp: [m('m_shout', 600, {enter: 'pop'}), c('worker_m', 1250, {t0: 0.35})], ic: [q(1250)]},
  19: {bg: 'bgFloor', sp: [m('m_shout', 500, {enter: 'pop'}), c('worker_w', 950, {t0: 0.3}), c('foreman', 1500, {t0: 0.5})], ic: [q(500)]},
  20: {bg: 'bgFloor', sp: [walk('m_walk', 300, 900), p('frame', 1450, 320, {t0: 0.2}), c('foreman', 1780, {t0: 0.5})]},
  21: {bg: 'bgFloor', sp: [m('m_ears', 700, {enter: 'pop'}), p('frame', 1400, 300, {t0: 0.3})], ic: [ex(700)]},
  22: {bg: 'bgFloor', sp: [m('m_eat', 560, {enter: 'pop'}), hang('board', 1300, 340, -250, {t0: 0.4})]},
  23: {bg: 'bgFloor', sp: [m('m_deadpan', 450, {enter: 'pop'}), hang('board', 1050, 480, -200, {t0: 0.2}), c('foreman', 1650, {t0: 0.6})], ic: [q(450)]},
  25: {bg: 'bgFloor', sp: [m('m_stand', 500, {enter: 'pop'}), c('worker_m', 900, {t0: 0.25}), c('foreman', 1450, {t0: 0.55})], ic: [ex(1450)]},
  26: {bg: 'bgFloor', sp: [m('m_deadpan', 560, {enter: 'pop'}), c('foreman', 1100, {t0: 0.3, flip: 1})], ic: [q(560)]},
  28: {bg: 'bgFloor', sp: [c('girl_step', 700, {t0: 0.15, h: 400}), p('frame', 1400, 300, {t0: 0.3}), p('bobbin', 1050, 150, {t0: 0.4})]},
  30: {bg: 'bgFloor', sp: [m('m_stand', 560, {enter: 'pop'}), c('girl_thread', 1000, {t0: 0.3, h: 360})], ic: [{i: 'heart', x: 780, y: 300, t0: 0.6, sc: 1}]},
  32: {bg: 'bgFloor', sp: [walk('inspector', 300, 800, {h: 430}), c('boss', 1200, {t0: 0.3}), m('m_deadpan', 1650, {enter: 'pop', t0: 0.4})], ic: [{i: 'heart', x: 1200, y: 290, t0: 0.6, sc: 1}]},
  34: {bg: 'bgFloor', sp: [m('m_deadpan', 560, {enter: 'pop'}), c('boss', 1100, {t0: 0.3}), c('inspector', 1500, {t0: 0.45, h: 430})], ic: [q(560)]},
  36: {bg: 'bgFloor', sp: [c('inspector', 700, {t0: 0.15, h: 430}), hang('board', 1350, 340, -250, {t0: 0.4})], ic: [q(1350, 300)]},
  37: {bg: 'bgFloor', sp: [c('inspector', 600, {t0: 0.15, h: 430}), p('frame', 1100, 300, {t0: 0.3}), c('boss', 1620, {t0: 0.5})], ic: [{i: 'heart', x: 1620, y: 290, t0: 0.7, sc: 1}]},
  38: {bg: 'bgFloor', sp: [m('m_cheer', 500, {enter: 'pop'}), walk('inspector', 800, 1900, {h: 430}), c('boss', 1250, {t0: 0.5})], ic: [ex(1250, 300, 0.7)]},
  40: {bg: 'bgGate', sp: [m('m_eat', 560, {enter: 'pop'}), hang('clock', 1200, 330, -330, {t0: 0.4}), c('worker_m', 1600, {t0: 0.3})]},
  41: {bg: 'bgGate', sp: [walk('m_walk', 200, 1000), p('bell', 1450, 400, {t0: 0.2})], ic: [ex(1450, 300, 0.4)]},
  42: {bg: 'bgFloor', sp: [m('m_tired', 600, {enter: 'pop'}), hang('clock', 1200, 360, -330, {t0: 0.3})]},
  44: {bg: 'bgFloor', sp: [m('m_tired', 600, {enter: 'pop'}), hang('clock', 1100, 330, -330, {t0: 0.3}), p('frame', 1550, 300, {t0: 0.5})], ic: [q(600)]},
  45: {bg: 'bgFloor', sp: [m('m_deadpan', 600, {enter: 'pop'}), c('boss', 1400, {t0: 0.4})], ic: [{i: 'bills', x: 900, y: 650, t0: 0.4, sc: 1}]},
  46: {bg: 'bgFloor', sp: [m('m_tired', 600, {enter: 'pop'}), p('bread', 1150, 170, {t0: 0.5})], ic: [{i: 'bills', x: 1300, y: 650, t0: 0.3, sc: 1}]},
  47: {bg: 'bgFloor', sp: [m('m_tired', 600, {enter: 'pop'}), p('bell', 1400, 360, {t0: 0.4})], ic: [q(600)]},
  49: {bg: 'bgStreet', sp: [walk('m_walk', 200, 1100)], ic: [{i: 'home', x: 1600, y: 420, t0: 0.4, sc: 1.4}]},
  51: {bg: 'bgBedroom', sp: [m('m_tired', 800, {enter: 'pop'})], ic: [ex(800, 330, 0.6)]},
  52: {bg: 'bgBedroom', sp: [m('m_deadpan', 800, {enter: 'pop'}), hang('clock', 1450, 330, -330, {t0: 0.4})]},
  55: {bg: 'bgLondon', sp: [c('mw1', 600), c('mw2', 950, {t0: 0.3}), c('mw3', 1300, {t0: 0.4}), c('foreman', 1680, {t0: 0.5, flip: 1})]},
  57: {bg: 'bgLondon', sp: [c('mw_fist', 700), c('mw1', 1050, {t0: 0.3}), c('mw2', 1400, {t0: 0.4}), p('banner', 1740, 320, {t0: 0.5})]},
  59: {bg: 'bgLondon', sp: [m('m_cheer', 600, {enter: 'pop'}), c('mw_fist', 1000, {t0: 0.3}), c('mw3', 1350, {t0: 0.4}), c('mw4', 1650, {t0: 0.5})], ic: [{i: 'heart', x: 1000, y: 300, t0: 0.7, sc: 1}]},
  60: {bg: 'bgLondon', sp: [m('m_deadpan', 700, {enter: 'pop'}), c('boss', 1400, {t0: 0.4})], ic: [{i: 'bills', x: 1000, y: 650, t0: 0.3, sc: 1}]},
  62: {bg: 'bgBedroom', sp: [m('m_deadpan', 800, {enter: 'pop'})], ic: [q(800)]},
  63: {bg: 'bgBedroom', sp: [m('m_tired', 700, {enter: 'pop'}), c('foreman', 1350, {t0: 0.4, flip: 1})], ic: [ex(1350, 330, 0.7)]},
  64: {bg: 'bgBedroom', sp: [m('m_stand', 600, {enter: 'pop'}), c('mw_fist', 1100, {t0: 0.4}), c('worker_m', 1450, {t0: 0.55})], ic: [q(600)]},
};

// ---------------- ILL shots (several crops per row) ----------------
const VARS = [
  {z0: 1.0, z1: 1.1, ox: 50, oy: 50},
  {z0: 1.12, z1: 1.17, ox: 30, oy: 70},
  {z0: 1.12, z1: 1.17, ox: 70, oy: 70},
  {z0: 1.15, z1: 1.03, ox: 50, oy: 65},
];
type Shot = {row: number; img: string; a: number; b: number; v: number; cut?: any; sub?: number};
const SHOTS: Shot[] = (() => {
  const out: Shot[] = [];
  for (let r = 1; r <= N; r++) {
    const a = BND(r - 1), b = BND(r);
    if (CUT[r]) {
      const n = Math.max(1, Math.ceil((b - a) / 5.4));
      for (let k = 0; k < n; k++) out.push({row: r, img: '', a: a + ((b - a) * k) / n, b: a + ((b - a) * (k + 1)) / n, v: 0, cut: CUT[r], sub: k});
      continue;
    }
    const img = ILL[r];
    const n = Math.max(1, Math.round((b - a) / 3.6));
    for (let k = 0; k < n; k++) out.push({row: r, img, a: a + ((b - a) * k) / n, b: a + ((b - a) * (k + 1)) / n, v: k === 0 ? 0 : 1 + ((r + k) % 3)});
  }
  for (let i = 1; i < out.length; i++) if (out[i].img && out[i].img === out[i - 1].img && out[i].v === out[i - 1].v) out[i].v = (out[i].v + 1) % 4;
  return out;
})();

// ---------------- sprite / icons ----------------
const Sp: React.FC<any> = ({d, a, b, t}) => {
  const lt0 = d.sub ? a : a + d.t0 * (b - a);
  if (t < lt0) return null;
  let name = d.s;
  let swapT = -9;
  if (d.poses) for (const [f, n] of d.poses) { const pt = a + f * (b - a); if (t >= pt) { name = n; swapT = pt; } }
  const m = meta[name];
  const sc = (d.h * 1.1) / m.h;
  const bw = m.w * sc, bh = m.h * sc;
  const fx = m.feet[0] * sc;
  const lt = t - lt0;
  const enter = d.sub ? 'none' : (d.enter ?? 'pop');
  let es = 1, ex = 0, ey = 0;
  if (enter === 'pop') { const u = clamp(lt / 0.35); es = u >= 1 ? 1 : 1 - Math.pow(1 - u, 3) * Math.cos(u * 9) * 0.9; }
  else if (enter === 'left') ex = -(1 - eo(lt / 0.7)) * (d.x + bw + 120);
  else if (enter === 'right') ex = (1 - eo(lt / 0.8)) * (W - d.x + bw + 120);
  let x = d.x;
  if (d.to !== undefined) x = lerp(d.x, d.to, clamp((t - lt0) / Math.max(0.1, b - lt0)));
  const walking = d.to !== undefined;
  const dt = t - swapT;
  const k = swapT > -9 && dt >= 0 && dt < 1 ? Math.exp(-dt * 8) * Math.cos(dt * 26) : 0;
  const idle = walking ? Math.abs(Math.sin(t * 7)) * -16 : Math.sin(t * 2.2 + d.x * 0.01) * 3;
  const rot = walking ? Math.sin(t * 7) * 2.5 : 0;
  const px = x + ex, py = GR + ey + idle + (d.dy ?? 0);
  return (
    <>
      <div style={{position: 'absolute', left: px - bw * 0.3, top: GR - 14, width: bw * 0.6, height: 28, borderRadius: '50%', background: 'rgba(40,20,10,0.22)', opacity: (es > 0.3 && !d.dy) ? 1 : 0}} />
      <div style={{position: 'absolute', left: px - fx, top: py - bh, width: bw, height: bh, transformOrigin: `${fx}px ${bh}px`, transform: `${d.flip ? 'scaleX(-1) ' : ''}rotate(${rot}deg) scale(${es * (1 - 0.1 * k)}, ${es * (1 + 0.1 * k)})`}}>
        <Img src={staticFile(`vic/${name}.png`)} style={{width: '100%', height: '100%'}} />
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
const Ic: React.FC<any> = ({d, a, b, t}) => {
  const t0 = a + d.t0 * (b - a); const lt = t - t0; if (lt < 0) return null;
  const u = clamp(lt / 0.35); const es = u >= 1 ? 1 : 1 - Math.pow(1 - u, 3) * Math.cos(u * 9) * 0.9;
  const s = 150 * (d.sc ?? 1);
  if (d.i === 'bills') {
    return <>{[0, 1, 2, 3].map((q) => { const p = clamp((lt - q * 0.5) / 4); const x = d.x + q * 130 + Math.sin(p * 6 + q) * 40, y = d.y - p * 520 - q * 20; return <div key={q} style={{position: 'absolute', left: x - 80, top: y, opacity: p > 0 && p < 1 ? 1 : 0, transform: `rotate(${Math.sin(p * 5 + q) * 25}deg)`}}><Icon i="bill" s={160} /></div>; })}</>;
  }
  const bob = Math.sin(lt * 3) * 8;
  return <div style={{position: 'absolute', left: d.x - s / 2, top: d.y - s / 2 + bob, transform: `scale(${es})`}}><Icon i={d.i} s={s} /></div>;
};
const HomeBubble: React.FC<any> = () => null;

const CutView: React.FC<{s: Shot; t: number}> = ({s, t}) => {
  const c = s.cut; const u = clamp((t - s.a) / (s.b - s.a));
  const sb = s.sub ?? 0;
  const z = sb % 2 === 1 ? 1.22 - 0.05 * u : 1 + 0.04 * u;
  const orig = sb % 2 === 1 ? ((sb % 4 === 1 ? 32 : 62) + '% 58%') : '50% 60%';
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={{transformOrigin: orig, transform: `scale(${z})`}}>
        <Img src={staticFile(`vic/${c.bg}.png`)} style={{width: W, height: H, objectFit: 'cover'}} />
        {c.sp.map((d: any, i: number) => <Sp key={i} d={{...d, sub: s.sub, x: (s.sub && d.to !== undefined) ? d.to : d.x, to: (s.sub && d.to !== undefined) ? undefined : d.to}} a={s.a} b={s.b} t={t} />)}
        {(c.ic || []).map((d: any, i: number) => <Ic key={i} d={{...d, t0: s.sub ? 0 : d.t0}} a={s.a} b={s.b} t={t} />)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
const ShotView: React.FC<{s: Shot; t: number; op?: number}> = ({s, t, op = 1}) => {
  if (s.cut) return <AbsoluteFill style={{opacity: op}}><CutView s={s} t={t} /></AbsoluteFill>;
  const V = VARS[s.v];
  const u = clamp((t - s.a) / (s.b - s.a));
  const z = lerp(V.z0, V.z1, eio(u));
  const dx = (s.v === 1 ? 1 : s.v === 2 ? -1 : 0) * u * 30;
  return (
    <AbsoluteFill style={{overflow: 'hidden', opacity: op}}>
      <Img src={staticFile(`vic/img_${s.img}.png`)} style={{width: W, height: H, objectFit: 'cover', transformOrigin: `${V.ox}% ${V.oy}%`, transform: `translateX(${dx}px) scale(${z})`}} />
    </AbsoluteFill>
  );
};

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

// ---------------- SURVIVAL SCORE overlay (recurring clean graphic; no yellow) ----------------
const rowStart = (r: number) => BND(r - 1);
const lastWordStart = (r: number) => SG[r - 1].words[SG[r - 1].words.length - 1].start;
// [time, delta, newScore, card text, tone]
const EVENTS: any[] = [
  [rowStart(15) + 0.1, -15, 85, '-15 POINTS', 'bad'],
  [rowStart(21) + 0.1, -10, 75, '-10 POINTS', 'bad'],
  [rowStart(26) + 0.1, -5, 70, '-5 POINTS', 'bad'],
  [rowStart(38) + 0.1, +10, 80, '+10 POINTS', 'good'],
  [rowStart(42) + 0.1, -10, 70, '-10 POINTS', 'bad'],
  [rowStart(47) + 0.1, -20, 50, '-20 POINTS', 'bad'],
  [rowStart(51) + 0.1, -9, 41, '-9 POINTS', 'bad'],
  [lastWordStart(61) - 1.5, +59, 100, 'SOLIDARITY BONUS +59', 'good'],
];
const TIMES: [number, string][] = [[1, '5:00 AM'], [10, '5:50 AM'], [16, '6:00 AM'], [22, '8:00 AM'], [27, '9:00 AM'], [32, '10:00 AM'], [39, '12:30 PM'], [43, '3:00 PM'], [48, '6:00 PM'], [49, '7:00 PM'], [54, '1888']];
const scoreAt = (t: number) => {
  let from = 100;
  for (const e of EVENTS) {
    const to = e[2];
    if (t >= e[0] + 0.9) { from = to; continue; }
    if (t >= e[0]) return lerp(from, to, eio((t - e[0]) / 0.9));
    break;
  }
  return from;
};
const scoreColor = (v: number) => (v >= 75 ? '#2fae4e' : v >= 55 ? '#ff8a2e' : '#e53b2e');
const Meter: React.FC<{t: number}> = ({t}) => {
  const tin = rowStart(1) + 0.8, tout = rowStart(62);
  if (t < tin || t > tout + 0.6) return null;
  const pop = eo((t - tin) / 0.5) * clamp((tout + 0.6 - t) / 0.5);
  const v = scoreAt(t);
  let time = TIMES[0][1];
  for (const [r, lab] of TIMES) if (t >= rowStart(r)) time = lab;
  const final = t >= EVENTS[6][0] && t < EVENTS[7][0];
  const label = final ? 'FINAL SCORE' : 'SURVIVAL SCORE';
  const card = EVENTS.find((e) => t >= e[0] && t < e[0] + 2.4);
  const cu = card ? t - card[0] : 0;
  const cs = card ? (cu < 0.35 ? 1 - Math.pow(1 - cu / 0.35, 3) * Math.cos((cu / 0.35) * 9) * 0.9 : 1) * clamp((2.4 - cu) / 0.3) : 0;
  const col = scoreColor(v);
  return (
    <>
      <div style={{position: 'absolute', left: 44, top: 36, width: 470, opacity: pop, transform: `translateY(${(1 - pop) * -30}px)`}}>
        <div style={{background: '#fffaf0', border: `7px solid ${INK}`, borderRadius: 26, padding: '10px 22px 16px', boxShadow: '0 8px 0 rgba(20,20,20,0.28)', fontFamily: IMPACT}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 30, letterSpacing: 2, color: INK}}>
            <span>{label}</span><span style={{color: '#5a6a85'}}>{time}</span>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 2}}>
            <div style={{fontSize: 104, lineHeight: 1, color: col, WebkitTextStroke: `4px ${INK}`, paintOrder: 'stroke fill', minWidth: 190}}>{Math.round(v)}</div>
            <div style={{flex: 1, height: 38, background: '#e6dfd0', border: `5px solid ${INK}`, borderRadius: 20, overflow: 'hidden'}}>
              <div style={{width: `${clamp(v / 100) * 100}%`, height: '100%', background: col}} />
            </div>
          </div>
        </div>
      </div>
      {card ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 42, paddingLeft: 560, display: 'flex', justifyContent: 'flex-start', opacity: clamp(cs * 2), transform: `scale(${cs}) translateY(${(1 - clamp(cs)) * -20}px)`}}>
          <div style={{background: card[4] === 'good' ? '#2fae4e' : '#e53b2e', border: `8px solid ${INK}`, borderRadius: 30, padding: '4px 44px 10px', boxShadow: '0 10px 0 rgba(20,20,20,0.3)', fontFamily: IMPACT, fontSize: card[3].length > 12 ? 100 : 130, letterSpacing: 3, color: '#fff', WebkitTextStroke: `6px ${INK}`, paintOrder: 'stroke fill'}}>{card[3]}</div>
        </div>
      ) : null}
    </>
  );
};

export const VicLF: React.FC = () => {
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
      <Meter t={t} />
      <Captions t={t} />
    </AbsoluteFill>
  );
};
