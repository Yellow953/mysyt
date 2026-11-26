// @ts-nocheck
// "You lose power in a winter storm for 72 hours" long-form (16:9). Joe's ChatGPT script verbatim.
// ~55% whole illustrations (several camera shots per row), ~45% CUT rows (painted background + moving cut-out sprites).
// Captions are the ONLY on-screen text. No flash overlays, no dark overlays (Joe 2026-11-14).
import React from 'react';
import {AbsoluteFill, Img, staticFile, Easing} from 'remotion';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import tl from './blkTimeline.json';
import meta from './blkMeta.json';

export const BLK_TOTAL = tl.total;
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


// ---------------- scene plan (row -> scene), no dropped rows ----------------
// CUT = painted background + moving cut-out sprites (37 rows). ILL = whole illustration with camera crops (29 rows).
const KEPT: number[] = Array.from({length: N}, (_, i) => i + 1);
const NEW = (o: number) => o;
const ILLIMG: Record<number, string> = {
  1: 'i01', 2: 'i01', 4: 'i04', 9: 'i09', 13: 'i13', 15: 'i15N', 17: 'i17N', 21: 'i21', 23: 'i21', 25: 'i13', 28: 'i28', 29: 'i28',
  33: 'i33N', 34: 'i34N', 36: 'i34N', 38: 'i34N', 39: 'i39N', 42: 'i42N', 43: 'i42N', 47: 'i47N', 49: 'i49N', 50: 'i49N', 52: 'i52',
  56: 'i56', 57: 'i56', 58: 'i58', 60: 'i60', 64: 'i64', 65: 'i13',
};
const ILL: Record<number, string> = ILLIMG;
const MH = 400;
const m = (s: string, x: number, o: any = {}) => ({s, x, h: MH, t0: 0, ...o});
const p = (s: string, x: number, h: number, o: any = {}) => ({s, x, h, t0: 0.2, enter: 'pop', ...o});
const c = (s: string, x: number, o: any = {}) => ({s, x, h: 390, t0: 0.2, enter: 'pop', ...o});
const walk = (s: string, x: number, to: number, o: any = {}) => ({s, x, to, h: MH, t0: 0, enter: 'none', ...o});
const CUT: Record<number, any> = {
  3: {bg: 'bgLiving', sp: [m('m_deadpan', 600, {enter: 'pop'}), p('phone', 1300, 230, {t0: 0.4, lift: 90})], ic: [{i: 'q', x: 600, y: 345, t0: 0.6, sc: 1}]},
  5: {bg: 'bgSnow', sp: [m('m_cold', 600, {enter: 'pop'}), c('n_proud', 1250, {t0: 0.3}), p('gen', 1650, 230, {t0: 0.55})], ic: [{i: 'ex', x: 1250, y: 330, t0: 0.7, sc: 1}]},
  6: {bg: 'bgLiving', sp: [m('m_point', 700, {enter: 'pop'})], ic: [{i: 'flake', x: 1100, y: 300, t0: 0.4, sc: 1.3}, {i: 'flake', x: 1400, y: 380, t0: 0.6, sc: 1}]},
  7: {bg: 'bgLiving', sp: [m('m_flash', 700, {enter: 'pop'}), p('flash', 1200, 120, {t0: 0.4})], ic: [{i: 'bulb', x: 1000, y: 300, t0: 0.6, sc: 1.2}]},
  8: {bg: 'bgLiving', sp: [m('m_phone', 600, {enter: 'pop'}), p('phone', 1250, 280, {t0: 0.3, lift: 100})], ic: [{i: 'heart', x: 1000, y: 300, t0: 0.6, sc: 1}]},
  10: {bg: 'bgKitchen', sp: [m('m_deadpan', 560, {enter: 'pop'}), p('fridge', 1300, 430, {t0: 0.3})], ic: [{i: 'q', x: 560, y: 345, t0: 0.6, sc: 1}]},
  11: {bg: 'bgKitchen', sp: [m('m_cold', 560, {enter: 'pop'}), p('fridge', 1300, 430, {t0: 0.3})], ic: [{i: 'flake', x: 1000, y: 330, t0: 0.5, sc: 1.2}, {i: 'flake', x: 1650, y: 280, t0: 0.8, sc: 1}]},
  12: {bg: 'bgLiving', sp: [m('m_phone', 600, {enter: 'pop'}), p('phone', 1250, 250, {t0: 0.3, lift: 100})], ic: [{i: 'bulb', x: 1000, y: 300, t0: 0.6, sc: 1.2}]},
  14: {bg: 'bgLiving', sp: [m('m_cold', 650, {enter: 'pop'}), p('flash', 1150, 120, {t0: 0.4})], ic: [{i: 'ex', x: 650, y: 330, t0: 0.7, sc: 1}]},
  16: {bg: 'bgSmallRoomN', sp: [m('m_point', 700, {enter: 'pop'})], ic: [{i: 'bulb', x: 1100, y: 300, t0: 0.4, sc: 1.3}]},
  18: {bg: 'bgSmallRoomN', sp: [m('m_cold', 700, {enter: 'pop'})], ic: [{i: 'heart', x: 1050, y: 330, t0: 0.6, sc: 1}]},
  19: {bg: 'bgSmallRoomN', sp: [m('m_blanket', 650, {enter: 'pop'}), c('dog_sit', 1150, {t0: 0.4, h: 230})], ic: [{i: 'heart', x: 900, y: 320, t0: 0.7, sc: 1}]},
  20: {bg: 'bgKitchen', sp: [m('m_deadpan', 560), p('fridge', 1300, 430, {t0: 0.3})], ic: [{i: 'ex', x: 1000, y: 330, t0: 0.6, sc: 1}]},
  22: {bg: 'bgKitchen', sp: [walk('m_walk', 300, 1000), p('fridge', 1400, 430, {t0: 0.2})], ic: [{i: 'ex', x: 1000, y: 345, t0: 0.5, sc: 1}]},
  24: {bg: 'bgKitchen', sp: [m('m_point', 560, {enter: 'pop'}), p('fridge', 1100, 430, {t0: 0.3}), p('jugs', 1600, 250, {t0: 0.6})]},
  26: {bg: 'bgKitchen', sp: [m('m_deadpan', 560), p('fridge', 1300, 430, {t0: 0.3})], ic: [{i: 'ex', x: 960, y: 330, t0: 0.6, sc: 1}]},
  27: {bg: 'bgKitchen', sp: [m('m_cold', 560, {enter: 'pop'})], ic: [{i: 'flake', x: 1000, y: 330, t0: 0.5, sc: 1.2}, {i: 'flake', x: 1300, y: 300, t0: 0.8, sc: 1}]},
  30: {bg: 'bgKitchen', sp: [m('m_point', 600, {enter: 'pop'})], ic: [{i: 'bulb', x: 1100, y: 300, t0: 0.5, sc: 1.2}]},
  31: {bg: 'bgSmallRoom', sp: [m('m_cold', 600, {enter: 'pop'}), p('jugs', 1300, 250, {t0: 0.4})], ic: [{i: 'ex', x: 600, y: 320, t0: 0.7, sc: 1}]},
  32: {bg: 'bgKitchenN', sp: [m('m_deadpan', 560), p('oven', 1300, 430, {t0: 0.3})], ic: [{i: 'q', x: 560, y: 345, t0: 0.6, sc: 1}]},
  35: {bg: 'bgKitchenN', sp: [m('m_point', 560, {enter: 'pop'}), p('oven', 1000, 430, {t0: 0.3}), p('grill', 1500, 300, {t0: 0.55})], ic: [{i: 'ex', x: 1000, y: 330, t0: 0.8, sc: 1.2}, {i: 'ex', x: 1500, y: 330, t0: 1.0, sc: 1.2}]},
  37: {bg: 'bgLivingN', sp: [m('m_cold', 560, {enter: 'pop'}), p('det', 1300, 170, {t0: 0.4, lift: 380})], ic: [{i: 'q', x: 560, y: 345, t0: 0.7, sc: 1}]},
  40: {bg: 'bgSmallRoomN', sp: [m('m_blanket', 700, {enter: 'pop'})], ic: [{i: 'heart', x: 1000, y: 330, t0: 0.6, sc: 1}]},
  41: {bg: 'bgSnowN', sp: [m('m_stand', 560, {enter: 'pop'}), c('n_proud', 1300, {t0: 0.3})], ic: [{i: 'ex', x: 1300, y: 330, t0: 0.7, sc: 1}]},
  44: {bg: 'bgGarageN', sp: [m('m_point', 500, {enter: 'pop'}), c('n_proud', 1100, {t0: 0.3}), p('gen', 1550, 230, {t0: 0.5})], ic: [{i: 'ex', x: 1100, y: 330, t0: 0.7, sc: 1}]},
  45: {bg: 'bgGarageN', sp: [m('m_deadpan', 500), c('n_wave', 1200, {t0: 0.3}), p('gen', 1650, 230, {t0: 0.5})]},
  46: {bg: 'bgPorchN', sp: [m('m_stand', 700, {enter: 'pop'})], ic: [{i: 'bulb', x: 1100, y: 300, t0: 0.5, sc: 1.2}]},
  48: {bg: 'bgPorchN', sp: [m('m_deadpan', 560), c('n_dizzy', 1300, {t0: 0.3})], ic: [{i: 'ex', x: 1300, y: 330, t0: 0.7, sc: 1}]},
  51: {bg: 'bgSnowN', sp: [m('m_cold', 560, {enter: 'pop'}), c('n_sit', 1250, {t0: 0.3}), p('gen', 1650, 230, {t0: 0.6})], ic: [{i: 'ex', x: 1650, y: 330, t0: 0.9, sc: 1}]},
  53: {bg: 'bgSmallRoom', sp: [m('m_phone', 600, {enter: 'pop'}), c('dog_sleep', 1150, {t0: 0.3, h: 170})], ic: [{i: 'heart', x: 900, y: 320, t0: 0.6, sc: 1}]},
  54: {bg: 'bgKitchen', sp: [m('m_point', 560, {enter: 'pop'}), p('jugs', 1100, 280, {t0: 0.3})], ic: [{i: 'heart', x: 1500, y: 330, t0: 0.8, sc: 1}]},
  55: {bg: 'bgSmallRoom', sp: [m('m_blanket', 600, {enter: 'pop'}), c('dog_sleep', 1200, {t0: 0.3, h: 170})]},
  59: {bg: 'bgSmallRoom', sp: [m('m_deadpan', 560), c('dog_sit', 1200, {t0: 0.3, h: 230})], ic: [{i: 'bulb', x: 900, y: 300, t0: 0.7, sc: 1.2}]},
  61: {bg: 'bgLiving', sp: [m('m_stand', 700, {enter: 'pop'})], ic: [{i: 'heart', x: 700, y: 285, t0: 0.5, sc: 1}, {i: 'bulb', x: 1200, y: 300, t0: 0.8, sc: 1.3}]},
  62: {bg: 'bgLiving', sp: [m('m_point', 560, {enter: 'pop'}), p('jugs', 1000, 250, {t0: 0.3}), p('phone', 1250, 230, {t0: 0.9, lift: 90}), p('flash', 1480, 120, {t0: 1.5}), p('det', 1700, 170, {t0: 2.1, lift: 380})]},
  63: {bg: 'bgLiving', sp: [m('m_stand', 600, {enter: 'pop'}), p('det', 1100, 170, {t0: 0.4, lift: 380})], ic: [{i: 'bulb', x: 1450, y: 300, t0: 0.7, sc: 1.2}]},
  66: {bg: 'bgLiving', sp: [m('m_stand', 700, {enter: 'pop'})], ic: [{i: 'q', x: 1100, y: 345, t0: 0.6, sc: 1.2}]},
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
    const o = KEPT[r - 1];
    if (CUT[o]) {
      const n = Math.max(1, Math.round((b - a) / 5.4));
      for (let k = 0; k < n; k++) out.push({row: r, img: '', a: a + ((b - a) * k) / n, b: a + ((b - a) * (k + 1)) / n, v: 0, cut: CUT[o], sub: k});
      continue;
    }
    const img = ILL[o];
    const n = Math.max(1, Math.round((b - a) / 5.2));
    for (let k = 0; k < n; k++) out.push({row: r, img, a: a + ((b - a) * k) / n, b: a + ((b - a) * (k + 1)) / n, v: k === 0 ? 0 : 1 + ((o + k) % 3)});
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
  const px = x + ex, py = GR + ey + idle;
  return (
    <>
      <div style={{position: 'absolute', left: px - bw * 0.3, top: GR - 14, width: bw * 0.6, height: 28, borderRadius: '50%', background: 'rgba(40,20,10,0.22)', opacity: es > 0.3 && !d.lift ? 1 : 0}} />
      <div style={{position: 'absolute', left: px - fx, top: py - bh - (d.lift ?? 0), width: bw, height: bh, transformOrigin: `${fx}px ${bh}px`, transform: `${d.flip ? 'scaleX(-1) ' : ''}rotate(${rot}deg) scale(${es * (1 - 0.1 * k)}, ${es * (1 + 0.1 * k)})`}}>
        <Img src={staticFile(`blk/${name}.png`)} style={{width: '100%', height: '100%'}} />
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
        <Img src={staticFile(`blk/${c.bg}.png`)} style={{width: W, height: H, objectFit: 'cover'}} />
        {c.sp.map((d: any, i: number) => <Sp key={i} d={{...d, sub: s.sub, x: (s.sub && d.to !== undefined) ? d.to : d.x, to: (s.sub && d.to !== undefined) ? undefined : d.to}} a={s.a} b={s.b} t={t} />)}
        {(c.ic || []).map((d: any, i: number) => <Ic key={i} d={{...d, t0: s.sub ? 0 : d.t0}} a={s.a} b={s.b} t={t} />)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
// ---------------- DAY badge (drawn overlay) ----------------
const DAYS: {row: number; label: string}[] = [{row: 7, label: 'HOUR 0'}, {row: 15, label: 'HOUR 6'}, {row: 21, label: 'HOUR 12'}, {row: 28, label: 'HOUR 24'}, {row: 33, label: 'HOUR 30'}, {row: 42, label: 'HOUR 48'}, {row: 52, label: 'HOUR 60'}, {row: 60, label: 'HOUR 72'}, {row: 64, label: ''}];
const Badge: React.FC<{t: number}> = ({t}) => {
  let cur: any = null;
  for (const d of DAYS) if (t >= SG[NEW(d.row) - 1].start) cur = d;
  if (!cur || !cur.label) return null;
  const t0 = SG[NEW(cur.row) - 1].start; const lt = t - t0;
  const u = clamp(lt / 0.4); const es = u >= 1 ? 1 : 1 - Math.pow(1 - u, 3) * Math.cos(u * 9) * 0.9;
  const big = lt < 2.2;
  const sc = big ? 1 + 0.35 * (1 - eio(lt / 2.2)) * 0 + 0 : 1;
  const pos = eio((lt - 1.6) / 0.6);
  const x = lerp(960 - 190, 50, pos), y = lerp(430, 40, pos), z = lerp(2.0, 1, pos);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `scale(${es * z})`, transformOrigin: '0 0', opacity: Math.min(1, lt / 0.15), ...{background: '#ffffff', border: `7px solid ${INK}`, borderRadius: 22, padding: '4px 26px', fontFamily: IMPACT, fontSize: 56, color: '#ff6a1a', letterSpacing: 3, boxShadow: '0 6px 0 rgba(0,0,0,0.2)', whiteSpace: 'nowrap'}}}>{cur.label}</div>
  );
};
const NIGHT_IMGS = new Set<string>([]);
const ShotView: React.FC<{s: Shot; t: number; op?: number}> = ({s, t, op = 1}) => {
    if (s.cut) return <AbsoluteFill style={{opacity: op}}><CutView s={s} t={t} /></AbsoluteFill>;
  const V = VARS[s.v];
  const u = clamp((t - s.a) / (s.b - s.a));
  const z = lerp(V.z0, V.z1, eio(u));
  const dx = (s.v === 1 ? 1 : s.v === 2 ? -1 : 0) * u * 30;
  return (
    <AbsoluteFill style={{overflow: 'hidden', opacity: op}}>
      <Img src={staticFile(`blk/img_${s.img}.png`)} style={{width: W, height: H, objectFit: 'cover', transformOrigin: `${V.ox}% ${V.oy}%`, transform: `translateX(${dx}px) scale(${z})`, filter: NIGHT_IMGS.has(s.img) ? 'brightness(0.78) saturate(0.9)' : undefined}} />
      {NIGHT_IMGS.has(s.img) ? <AbsoluteFill style={{background: 'rgba(40,70,160,0.30)', mixBlendMode: 'multiply'}} /> : null}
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

export const BlkLF: React.FC = () => {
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
      <Badge t={t} />
      <Captions t={t} />
    </AbsoluteFill>
  );
};
