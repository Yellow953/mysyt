// @ts-nocheck
// "Trapped inside a hibital for 30 days (zombie outbreak)" long-form (16:9). Joe's script verbatim.
// ~55% whole illustrations (several camera shots per row), ~45% CUT rows (painted background + moving cut-out sprites).
// Captions are the ONLY on-screen text. No flash overlays, no dark overlays (Joe 2026-11-14).
import React from 'react';
import {AbsoluteFill, Img, staticFile, Easing} from 'remotion';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import tl from './hibTimeline.json';
import meta from './hibMeta.json';

export const HIB_TOTAL = tl.total;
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
// ill: whole illustration id. cut: bg + sprites [{s,x,h,t0,enter,flip,poses,to,y}] + icons [{i,x,y,t0,sc}]
const ILLROWS = [1,3,4,8,9,10,16,19,24,26,27,33,36,38,41,42,43,44,47];
const ILLIMG: Record<number, string> = {27: 'i26', 41: 'i10'};
const ILL: Record<number, string> = Object.fromEntries(ILLROWS.map((r) => [r, ILLIMG[r] ?? 'i' + String(r).padStart(2, '0')]));
const MH = 400;
const m = (s: string, x: number, o: any = {}) => ({s, x, h: MH, t0: 0, ...o});
const p = (s: string, x: number, h: number, o: any = {}) => ({s, x, h, t0: 0.2, enter: 'pop', ...o});
const c = (s: string, x: number, o: any = {}) => ({s, x, h: 400, t0: 0.2, enter: 'pop', ...o});
const sl = (x: number, o: any = {}) => ({s: 'm_sleep', x, h: 250, t0: 0.05, enter: 'pop', ...o});
const walk = (s: string, x: number, to: number, o: any = {}) => ({s, x, to, h: MH, t0: 0, enter: 'none', ...o});
const CUT: Record<number, any> = {
  2: {bg: 'bgBedroom', sp: [m('m_stand', 650, {enter: 'pop', poses: [[0.62, 'm_wave']]})], ic: [{i: 'flake', x: 1330, y: 330, t0: 0.2, sc: 1}, {i: 'flake', x: 1560, y: 420, t0: 0.4, sc: 0.8}, {i: 'q', x: 1000, y: 330, t0: 0.7, sc: 1}]},
  5: {bg: 'bgBedroom', sp: [m('m_eat', 480, {enter: 'pop'}), p('pancakes', 950, 200, {t0: 0.15}), p('burger', 1230, 170, {t0: 0.35}), p('pizza', 1500, 190, {t0: 0.55}), p('cake', 1790, 250, {t0: 0.75})]},
  6: {bg: 'bgOffice', sp: [m('m_stand', 620, {enter: 'pop'}), c('boss', 1100, {t0: 0.3})], ic: [{i: 'home', x: 1500, y: 560, t0: 0.4, sc: 1.2}, {i: 'bill', x: 1700, y: 600, t0: 0.55, sc: 1}]},
  7: {bg: 'bgBedroom', sp: [m('m_phone', 600, {enter: 'pop'}), c('mom', 1300, {t0: 0.5})], ic: [{i: 'q', x: 1150, y: 330, t0: 0.65, sc: 0.9}, {i: 'q', x: 1300, y: 300, t0: 0.72, sc: 0.9}, {i: 'q', x: 1450, y: 330, t0: 0.79, sc: 0.9}]},
  11: {bg: 'bgForest', sp: [m('m_stand', 520, {enter: 'pop'}), p('bear_flex', 1250, 430, {t0: 0.25})], ic: [{i: 'heart', x: 1250, y: 260, t0: 0.6, sc: 0.9}]},
  12: {bg: 'bgBedroom', sp: [m('m_deadpan', 700, {enter: 'pop'})], ic: [{i: 'ex', x: 1100, y: 500, t0: 0.4, sc: 1.2}, {i: 'q', x: 1350, y: 480, t0: 0.6, sc: 1.2}]},
  13: {bg: 'bgBedroom', sp: [sl(850)], ic: [{i: 'zzz', x: 950, y: 600, t0: 0.2, sc: 1.2}, {i: 'flake', x: 1450, y: 330, t0: 0.4, sc: 1}]},
  14: {bg: 'bgBedroom', sp: [sl(500), p('phone', 1300, 330, {t0: 0.3})], ic: [{i: 'mails', x: 1300, y: 640, t0: 0.4, sc: 1}]},
  15: {bg: 'bgOffice', sp: [c('boss', 1000, {enter: 'pop'})], ic: [{i: 'mails', x: 1000, y: 600, t0: 0.2, sc: 1}, {i: 'home', x: 1550, y: 560, t0: 0.5, sc: 1.2}]},
  17: {bg: 'bgLot', sp: [{s: 'boat', x: 400, to: 900, h: 270, t0: 0, enter: 'none'}, c('gary', 1450, {t0: 0.5})], ic: [{i: 'bulb', x: 1450, y: 330, t0: 0.7, sc: 1.2}]},
  18: {bg: 'bgBedroom', sp: [sl(900)], ic: [{i: 'zzz', x: 1000, y: 600, t0: 0.2, sc: 1.4}, {i: 'flake', x: 1400, y: 350, t0: 0.4, sc: 1}]},
  20: {bg: 'bgForest', sp: [p('squirrel', 800, 320, {t0: 0.05}), m('m_stand', 450, {enter: 'pop', t0: 0.3})], ic: [{i: 'gauge', x: 1450, y: 550, t0: 0.15, sc: 3}]},
  21: {bg: 'bgBedroom', sp: [m('m_scared', 700, {enter: 'pop', poses: [[0.55, 'm_deadpan']]}), p('burger', 1300, 160, {t0: 0.5})], ic: [{i: 'flake', x: 1000, y: 450, t0: 0.2, sc: 1}, {i: 'q', x: 1300, y: 330, t0: 0.65, sc: 1}]},
  22: {bg: 'bgBedroom', sp: [m('m_deadpan', 700, {enter: 'pop', end: 0.62}), sl(750, {t0: 0.66})], ic: [{i: 'zzz', x: 850, y: 600, t0: 0.8, sc: 1.2}]},
  23: {bg: 'bgOffice', sp: [c('boss', 900, {enter: 'pop'}), c('karen', 1650, {t0: 0.5, enter: 'right'})], ic: [{i: 'q', x: 900, y: 330, t0: 0.6, sc: 1}]},
  25: {bg: 'bgLot', sp: [p('boat', 850, 270, {t0: 0.05}), p('tickets', 1150, 120, {t0: 0.4}), c('gary', 1500, {t0: 0.25})]},
  28: {bg: 'bgBedroom', sp: [sl(900)], ic: [{i: 'zzz', x: 1000, y: 600, t0: 0.2, sc: 1.4}, {i: 'heart', x: 1350, y: 400, t0: 0.6, sc: 1}]},
  29: {bg: 'bgBedroom', sp: [sl(650)], ic: [{i: 'ex', x: 1200, y: 500, t0: 0.35, sc: 1.3}, {i: 'flake', x: 1450, y: 330, t0: 0.5, sc: 1}]},
  30: {bg: 'bgForest', sp: [m('m_deadpan', 520, {enter: 'pop'}), p('bear_flex', 1250, 440, {t0: 0.2})], ic: [{i: 'heart', x: 1250, y: 250, t0: 0.5, sc: 1}, {i: 'q', x: 520, y: 330, t0: 0.7, sc: 1}]},
  31: {bg: 'bgBedroom', sp: [sl(600), p('cake', 1200, 260, {t0: 0.25}), p('pizza', 1550, 190, {t0: 0.5})], ic: [{i: 'zzz', x: 700, y: 600, t0: 0.2, sc: 1.2}]},
  32: {bg: 'bgLot', sp: [p('boat', 850, 270, {t0: 0.05}), c('gary', 1400, {t0: 0.25})], ic: [{i: 'bills', x: 1400, y: 700, t0: 0.4, sc: 1}]},
  34: {bg: 'bgBedroomSp', sp: [m('m_stand', 700, {enter: 'pop'})], ic: [{i: 'heart', x: 700, y: 285, t0: 0.5, sc: 1.2}]},
  35: {bg: 'bgBedroomSp', sp: [m('m_phone', 700, {enter: 'pop'})], ic: [{i: 'mails', x: 760, y: 600, t0: 0.4, sc: 1.2}]},
  37: {bg: 'bgLotSp', sp: [walk('m_walk', 250, 1000), p('boat', 1350, 270, {t0: 0.2})], ic: [{i: 'ex', x: 1350, y: 480, t0: 0.6, sc: 1}]},
  39: {bg: 'bgLotSp', sp: [m('m_deadpan', 600, {enter: 'pop', poses: [[0.5, 'm_wave']]}), c('gary_wave', 1400, {t0: 0.15})]},
  40: {bg: 'bgBedroomSp', sp: [m('m_deadpan', 700, {enter: 'pop'})], ic: [{i: 'q', x: 1100, y: 400, t0: 0.5, sc: 1.3}]},
  45: {bg: 'bgBedroomSp', sp: [m('m_deadpan', 700, {enter: 'pop', poses: [[0.6, 'm_wave']]})], ic: [{i: 'flake', x: 1400, y: 400, t0: 0.3, sc: 1.2}, {i: 'heart', x: 700, y: 285, t0: 0.65, sc: 1}]},
  46: {bg: 'bgBedroomSp', sp: [m('m_stand', 650, {enter: 'pop'})], ic: [{i: 'q', x: 1050, y: 330, t0: 0.4, sc: 1.6}, {i: 'ex', x: 1400, y: 420, t0: 0.7, sc: 1.6}]},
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
  if (d.end !== undefined && !d.sub && t >= a + d.end * (b - a)) return null;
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
      <div style={{position: 'absolute', left: px - bw * 0.3, top: GR - 14, width: bw * 0.6, height: 28, borderRadius: '50%', background: 'rgba(40,20,10,0.22)', opacity: es > 0.3 ? 1 : 0}} />
      <div style={{position: 'absolute', left: px - fx, top: py - bh, width: bw, height: bh, transformOrigin: `${fx}px ${bh}px`, transform: `${d.flip ? 'scaleX(-1) ' : ''}rotate(${rot}deg) scale(${es * (1 - 0.1 * k)}, ${es * (1 + 0.1 * k)})`}}>
        <Img src={staticFile(`hib/${name}.png`)} style={{width: '100%', height: '100%'}} />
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
  if (i === 'zzz') return <Svg w={s} h={s}>{[[0.1, 0.9, 0.34], [0.38, 0.62, 0.42], [0.62, 0.34, 0.5]].map(([x, y, k], q) => <text key={q} x={s * x} y={s * y} fontFamily={IMPACT} fontSize={s * k} fill="#ffffff" stroke={INK} strokeWidth={s * 0.05} paintOrder="stroke fill">Z</text>)}</Svg>;
  if (i === 'mail') return <Svg w={s} h={s * 0.7}><rect x={s * 0.05} y={s * 0.05} width={s * 0.9} height={s * 0.6} rx={s * 0.06} fill="#ffffff" stroke={INK} strokeWidth={s * 0.05} /><path d={`M${s * 0.07},${s * 0.1} L${s * 0.5},${s * 0.4} L${s * 0.93},${s * 0.1}`} fill="none" stroke={INK} strokeWidth={s * 0.05} strokeLinejoin="round" /><circle cx={s * 0.9} cy={s * 0.08} r={s * 0.1} fill="#e53b2e" stroke={INK} strokeWidth={s * 0.03} /></Svg>;
  return null;
};
const Ic: React.FC<any> = ({d, a, b, t}) => {
  const t0 = a + d.t0 * (b - a); const lt = t - t0; if (lt < 0) return null;
  const u = clamp(lt / 0.35); const es = u >= 1 ? 1 : 1 - Math.pow(1 - u, 3) * Math.cos(u * 9) * 0.9;
  const s = 150 * (d.sc ?? 1);
  if (d.i === 'bills') {
    return <>{[0, 1, 2, 3].map((q) => { const p = clamp((lt - q * 0.5) / 4); const x = d.x + q * 130 + Math.sin(p * 6 + q) * 40, y = d.y - p * 520 - q * 20; return <div key={q} style={{position: 'absolute', left: x - 80, top: y, opacity: p > 0 && p < 1 ? 1 : 0, transform: `rotate(${Math.sin(p * 5 + q) * 25}deg)`}}><Icon i="bill" s={160} /></div>; })}</>;
  }
  if (d.i === 'mails') {
    return <>{[0, 1, 2, 3, 4, 5].map((q) => { const p = ((lt * 0.45 + q / 6) % 1); const x = d.x + Math.sin(p * 7 + q * 2) * 170 + (q - 2.5) * 30, y = d.y - p * 520; return <div key={q} style={{position: 'absolute', left: x - 55, top: y, opacity: Math.sin(p * Math.PI), transform: `rotate(${Math.sin(p * 5 + q) * 22}deg) scale(${0.8 + p * 0.5})`}}><Icon i="mail" s={110} /></div>; })}</>;
  }
  if (d.i === 'gauge') {
    const w = 50 * (d.sc ?? 1), h = 150 * (d.sc ?? 1); const lv = lerp(0.12, 0.92, eio(lt / Math.max(1, (b - t0) * 0.8)));
    return <div style={{position: 'absolute', left: d.x - w / 2, top: d.y - h / 2, transform: `scale(${es})`}}><svg width={w} height={h} viewBox="0 0 50 150"><rect x="14" y="6" width="22" height="108" rx="11" fill="#fff" stroke={INK} strokeWidth="4" /><circle cx="25" cy="122" r="21" fill="#e53b2e" stroke={INK} strokeWidth="4" /><rect x="20" y={112 - 100 * lv} width="10" height={14 + 100 * lv} fill="#e53b2e" /><circle cx="25" cy="122" r="17" fill="#e53b2e" /></svg></div>;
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
        <Img src={staticFile(`hib/${c.bg}.png`)} style={{width: W, height: H, objectFit: 'cover'}} />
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
      <Img src={staticFile(`hib/img_${s.img}.png`)} style={{width: W, height: H, objectFit: 'cover', transformOrigin: `${V.ox}% ${V.oy}%`, transform: `translateX(${dx}px) scale(${z})`}} />
    </AbsoluteFill>
  );
};


// ---------------- calendar widget (drawn graphic, flips Nov -> Apr) ----------------
const wordT = (r: number, key: string, o = 0) => { let c = 0; for (const w of SG[r - 1].words) { if (w.text.toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(key)) { if (c === o) return w.start; c++; } } return SG[r - 1].start; };
type CalEv = {t: number; mo: string | null; day?: number; big?: boolean};
const CAL: CalEv[] = (() => {
  const e: CalEv[] = [{t: 0.2, mo: 'NOV', day: 1, big: true}];
  const w0 = wordT(1, 'waking'); const mos = ['DEC', 'JAN', 'FEB', 'MAR', 'APR'];
  mos.forEach((mo, k) => e.push({t: w0 + k * 0.42, mo, day: 1, big: true}));
  e.push({t: SG[1].start, mo: null});
  e.push({t: BND(3), mo: 'NOV', day: 1}, {t: SG[9].start, mo: 'NOV', day: 10}, {t: wordT(14, 'twenty'), mo: 'NOV', day: 20},
    {t: SG[18].start, mo: 'DEC', day: 1}, {t: SG[22].start, mo: 'JAN', day: 1}, {t: SG[28].start, mo: 'FEB', day: 1},
    {t: SG[32].start, mo: 'MAR', day: 1}, {t: SG[32].start + 0.5, mo: 'APR', day: 1}, {t: SG[39].end, mo: null});
  return e.sort((a, b) => a.t - b.t);
})();
const Page: React.FC<{ev: CalEv}> = ({ev}) => (
  <div style={{width: 200, height: 216, borderRadius: 16, background: '#fff', border: `6px solid ${INK}`, boxSizing: 'border-box', overflow: 'hidden', position: 'relative', boxShadow: '0 8px 0 rgba(0,0,0,0.18)'}}>
    <div style={{height: 64, background: '#e53b2e', borderBottom: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: IMPACT, fontSize: 48, letterSpacing: 4, color: '#fff'}}>{ev.mo}</div>
    <div style={{textAlign: 'center', fontFamily: IMPACT, fontSize: 104, lineHeight: '130px', color: INK}}>{ev.day}</div>
    <div style={{position: 'absolute', top: -4, left: 44, width: 14, height: 26, borderRadius: 7, background: '#cfd6dc', border: `4px solid ${INK}`}} />
    <div style={{position: 'absolute', top: -4, right: 44, width: 14, height: 26, borderRadius: 7, background: '#cfd6dc', border: `4px solid ${INK}`}} />
  </div>
);
const Calendar: React.FC<{t: number}> = ({t}) => {
  let k = -1; for (let i = 0; i < CAL.length; i++) if (t >= CAL[i].t) k = i;
  if (k < 0) return null;
  const cur = CAL[k], prev = k > 0 ? CAL[k - 1] : null;
  const u = clamp((t - cur.t) / 0.42);
  const big = cur.big || (prev?.big && u < 1);
  const sc = big ? 1.7 : 1;
  const box = (ch: React.ReactNode) => <div style={{position: 'absolute', right: 48, top: 40, transformOrigin: '100% 0', transform: `scale(${sc})`, perspective: 900}}>{ch}</div>;
  if (!cur.mo) { if (!prev || !prev.mo || u >= 1) return null; return box(<div style={{opacity: 1 - eo(u), transform: `translateY(${-eo(u) * 60}px)`}}><Page ev={prev} /></div>); }
  const enterPop = !prev || !prev.mo;
  if (enterPop) { const q = u >= 1 ? 1 : 1 - Math.pow(1 - u, 3) * Math.cos(u * 9) * 0.9; return box(<div style={{transform: `scale(${q})`, transformOrigin: '100% 0'}}><Page ev={cur} /></div>); }
  return box(<div style={{position: 'relative'}}>
    <Page ev={cur} />
    {u < 1 ? <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '50% 0', transform: `rotateX(${-eio(u) * 100}deg)`, opacity: u < 0.85 ? 1 : 0, backfaceVisibility: 'hidden'}}><Page ev={prev!} /></div> : null}
  </div>);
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

export const HibLF: React.FC = () => {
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
      <Calendar t={t} />
      <Captions t={t} />
    </AbsoluteFill>
  );
};
