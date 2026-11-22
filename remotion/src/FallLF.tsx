// @ts-nocheck
// "You hide in a fallout shelter for 14 days" long-form (16:9). Joe's ChatGPT script verbatim.
// ~55% whole illustrations (several camera shots per row), ~45% CUT rows (painted background + moving cut-out sprites).
// Captions are the ONLY on-screen text. No flash overlays, no dark overlays (Joe 2026-11-14).
import React from 'react';
import {AbsoluteFill, Img, staticFile, Easing} from 'remotion';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import tl from './fallTimeline.json';
import meta from './fallMeta.json';

export const FALL_TOTAL = tl.total;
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
// Joe 2026-11-21: too much Gary -> these ORIGINAL script rows are cut; tables below stay keyed by ORIGINAL row.
const DROP = [14, 31, 41, 46, 51, 58, 59];
const KEPT: number[] = Array.from({length: 60}, (_, i) => i + 1).filter((o) => !DROP.includes(o)); // KEPT[newRow-1] = original row
const NEW = (o: number) => o - DROP.filter((d) => d < o).length; // original -> new row
const GRAPHROWS = [18,19,20,21,22,23];
const ILLROWS = [1,3,5,6,10,11,13,15,17,25,27,29,31,33,35,37,38,41,43,44,47,49,52,53,54,55,58,60];
const ILLIMG: Record<number, string> = {60: 'i54'};
const ILL: Record<number, string> = Object.fromEntries(ILLROWS.map((r) => [r, ILLIMG[r] ?? 'i' + String(r).padStart(2, '0')]));
const MH = 400;
const m = (s: string, x: number, o: any = {}) => ({s, x, h: MH, t0: 0, ...o});
const p = (s: string, x: number, h: number, o: any = {}) => ({s, x, h, t0: 0.2, enter: 'pop', ...o});
const c = (s: string, x: number, o: any = {}) => ({s, x, h: 390, t0: 0.2, enter: 'pop', ...o});
const walk = (s: string, x: number, to: number, o: any = {}) => ({s, x, to, h: MH, t0: 0, enter: 'none', ...o});
const CUT: Record<number, any> = {
  2: {bg: 'bgStreet', sp: [walk('m_run', 250, 1100), c('woman', 1400, {t0: 0.3}), c('soldier', 1700, {t0: 0.45})], ic: [{i: 'ex', x: 1100, y: 345, t0: 0.5, sc: 1}]},
  4: {bg: 'bgShelter', sp: [m('m_deadpan', 560, {enter: 'pop'}), p('suitcase', 900, 150, {t0: 0.3}), c('elder', 1350, {t0: 0.45})], ic: [{i: 'q', x: 560, y: 345, t0: 0.6, sc: 1}]},
  7: {bg: 'bgShelter', sp: [m('m_stand', 560, {enter: 'pop'}), p('bunk', 1000, 330, {t0: 0.2}), p('drum', 1400, 260, {t0: 0.35}), p('crate', 1700, 190, {t0: 0.5})]},
  8: {bg: 'bgShelter', sp: [m('m_deadpan', 560), c('g_proud', 1300, {t0: 0.25})], ic: [{i: 'ex', x: 1300, y: 330, t0: 0.6, sc: 1}]},
  9: {bg: 'bgRadio', sp: [m('m_stand', 700, {enter: 'pop'}), c('soldier', 1350, {t0: 0.3})], ic: [{i: 'bulb', x: 1000, y: 300, t0: 0.5, sc: 1.2}]},
  12: {bg: 'bgPantry', sp: [m('m_stand', 560, {enter: 'pop'}), p('can', 1000, 110, {t0: 0.3}), p('crate', 1300, 190, {t0: 0.45}), p('drum', 1650, 260, {t0: 0.6})]},
  14: {bg: 'bgBunks', sp: [m('m_deadpan', 450), c('g_proud', 1300, {t0: 0.25}), c('woman', 900, {t0: 0.4}), c('elder', 1650, {t0: 0.55})], ic: [{i: 'q', x: 450, y: 345, t0: 0.7, sc: 1}]},
  16: {bg: 'bgShelter', sp: [m('m_point', 700, {enter: 'pop'})], ic: [{i: 'bulb', x: 1100, y: 300, t0: 0.4, sc: 1.3}]},
  24: {bg: 'bgShelter', sp: [walk('m_walk', 300, 1000), p('suitcase', 1400, 150, {t0: 0.2})], ic: [{i: 'ex', x: 1000, y: 345, t0: 0.5, sc: 1}]},
  26: {bg: 'bgShelter', sp: [m('m_stand', 600, {enter: 'pop'}), c('elder', 1000, {t0: 0.3})], ic: [{i: 'bulb', x: 1400, y: 300, t0: 0.5, sc: 1.2}]},
  28: {bg: 'bgPantry', sp: [m('m_stand', 500, {enter: 'pop'}), p('can', 900, 110, {t0: 0.25}), p('crate', 1200, 190, {t0: 0.4}), c('sitter', 1650, {t0: 0.55})]},
  30: {bg: 'bgShelter', sp: [c('woman', 700, {t0: 0.1}), c('elder', 1000, {t0: 0.25}), c('g_reach', 1350, {t0: 0.4}), c('soldier', 1700, {t0: 0.55})], ic: [{i: 'ex', x: 1000, y: 340, t0: 0.6, sc: 1}]},
  32: {bg: 'bgPantry', sp: [m('m_deadpan', 560), c('g_eat', 1300, {t0: 0.3}), p('crate', 900, 190, {t0: 0.2})], ic: [{i: 'q', x: 560, y: 345, t0: 0.6, sc: 1}]},
  34: {bg: 'bgRadio', sp: [m('m_stand', 600, {enter: 'pop'}), c('soldier', 1400, {t0: 0.3})], ic: [{i: 'bulb', x: 1000, y: 300, t0: 0.5, sc: 1.2}]},
  36: {bg: 'bgShelter', sp: [c('elder', 600, {t0: 0.1}), c('woman', 950, {t0: 0.25}), m('m_scared', 1600, {enter: 'pop', t0: 0.4})], ic: [{i: 'ex', x: 1600, y: 325, t0: 0.6, sc: 1}]},
  39: {bg: 'bgRadio', sp: [m('m_point', 650, {enter: 'pop'}), c('sitter', 1400, {t0: 0.3})], ic: [{i: 'heart', x: 1000, y: 300, t0: 0.5, sc: 1}]},
  40: {bg: 'bgShelter', sp: [walk('m_walk', 300, 1000), p('drum', 1400, 260, {t0: 0.2}), p('can', 1700, 110, {t0: 0.4})]},
  42: {bg: 'bgShelter', sp: [m('m_stand', 560, {enter: 'pop'}), c('soldier', 1100, {t0: 0.3})], ic: [{i: 'bulb', x: 960, y: 250, t0: 0.5, sc: 1.2}]},
  45: {bg: 'bgBunks', sp: [c('woman', 600, {t0: 0.1}), c('elder', 1000, {t0: 0.25}), c('sitter', 1400, {t0: 0.4}), c('soldier', 1750, {t0: 0.55})], ic: [{i: 'ex', x: 1000, y: 340, t0: 0.6, sc: 1}]},
  46: {bg: 'bgShelter', sp: [m('m_deadpan', 560), c('g_proud', 1250, {t0: 0.25}), p('truck', 1750, 200, {t0: 0.8})], ic: [{i: 'q', x: 560, y: 345, t0: 0.6, sc: 1}]},
  48: {bg: 'bgRadio', sp: [m('m_deadpan', 600), c('sitter', 1400, {t0: 0.3})], ic: [{i: 'q', x: 600, y: 345, t0: 0.5, sc: 1}]},
  50: {bg: 'bgRadio', sp: [c('soldier', 700, {t0: 0.1}), m('m_stand', 1100, {enter: 'pop', t0: 0.25}), c('elder', 1450, {t0: 0.4}), c('woman', 1750, {t0: 0.55})], ic: [{i: 'bulb', x: 900, y: 300, t0: 0.6, sc: 1.2}]},
  51: {bg: 'bgShelter', sp: [m('m_stand', 560, {enter: 'pop'}), p('suitcase', 850, 150, {t0: 0.2}), c('g_eat', 1350, {t0: 0.45})], ic: [{i: 'ex', x: 1350, y: 330, t0: 0.7, sc: 1}]},
  56: {bg: 'bgOutside', sp: [m('m_wave', 700, {enter: 'pop'}), c('soldier', 1200, {t0: 0.3}), c('woman', 1500, {t0: 0.45})], ic: [{i: 'heart', x: 700, y: 285, t0: 0.7, sc: 1}]},
  57: {bg: 'bgOutside', sp: [walk('m_walk', 300, 1100), p('suitcase', 1450, 150, {t0: 0.2})], ic: [{i: 'heart', x: 1100, y: 285, t0: 0.6, sc: 1}]},
  59: {bg: 'bgOutside', sp: [m('m_deadpan', 560), c('g_proud', 1200, {t0: 0.3})], ic: [{i: 'q', x: 560, y: 345, t0: 0.6, sc: 1}]},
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
    if (GRAPHROWS.includes(o)) { out.push({row: r, img: '', a, b, v: 0, cut: {graph: true}}); continue; }
    if (CUT[o]) {
      const n = Math.max(1, Math.ceil((b - a) / 5.4));
      for (let k = 0; k < n; k++) out.push({row: r, img: '', a: a + ((b - a) * k) / n, b: a + ((b - a) * (k + 1)) / n, v: 0, cut: CUT[o], sub: k});
      continue;
    }
    const img = ILL[o];
    const n = Math.max(1, Math.round((b - a) / 3.6));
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
      <div style={{position: 'absolute', left: px - bw * 0.3, top: GR - 14, width: bw * 0.6, height: 28, borderRadius: '50%', background: 'rgba(40,20,10,0.22)', opacity: es > 0.3 ? 1 : 0}} />
      <div style={{position: 'absolute', left: px - fx, top: py - bh, width: bw, height: bh, transformOrigin: `${fx}px ${bh}px`, transform: `${d.flip ? 'scaleX(-1) ' : ''}rotate(${rot}deg) scale(${es * (1 - 0.1 * k)}, ${es * (1 + 0.1 * k)})`}}>
        <Img src={staticFile(`fall/${name}.png`)} style={{width: '100%', height: '100%'}} />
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
        <Img src={staticFile(`fall/${c.bg}.png`)} style={{width: W, height: H, objectFit: 'cover'}} />
        {c.sp.map((d: any, i: number) => <Sp key={i} d={{...d, sub: s.sub, x: (s.sub && d.to !== undefined) ? d.to : d.x, to: (s.sub && d.to !== undefined) ? undefined : d.to}} a={s.a} b={s.b} t={t} />)}
        {(c.ic || []).map((d: any, i: number) => <Ic key={i} d={{...d, t0: s.sub ? 0 : d.t0}} a={s.a} b={s.b} t={t} />)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------- Day 3: the 7-10 rule (animated timeline graphic, drawn) ----------------
const wt = (row: number, key: string, occ = 0) => {
  let n = 0;
  for (const w of SG[row - 1].words) { if (w.text.toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(key)) { if (n === occ) return w.start; n++; } }
  return SG[row - 1].start;
};
const pill = (bg: string): any => ({background: bg, border: `6px solid ${INK}`, borderRadius: 40, padding: '8px 30px', fontFamily: IMPACT, fontSize: 52, color: '#fff', WebkitTextStroke: `0px`, letterSpacing: 2, boxShadow: '0 6px 0 rgba(0,0,0,0.18)'});
const Graph: React.FC<{t: number}> = ({t}) => {
  const T0 = SG[NEW(GRAPHROWS[0]) - 1].start;
  const tIn = eo((t - T0) / 0.6);
  const tChipA = wt(NEW(19), 'seven'), tChipB = wt(NEW(19), 'ten'), tB1 = wt(NEW(20), '100'), tB2 = wt(NEW(21), '10'), tB3 = wt(NEW(22), '1');
  const g = (t0: number, d = 0.7) => eo((t - t0) / d);
  const bars = [
    {x: 1030, h: 400 * g(tB1), col: '#e5352b', pct: '100%', lab: '1 HOUR', on: t >= tB1},
    {x: 1330, h: Math.max(40, 400 * 0.1) * g(tB2), col: '#ff8a2e', pct: '10%', lab: '7 HOURS', on: t >= tB2},
    {x: 1630, h: Math.max(14, 400 * 0.01) * g(tB3), col: '#3fbf5f', pct: '1%', lab: '49 HOURS', on: t >= tB3},
  ];
  const base = 800;
  const pose = t >= tB3 ? 'm_wave' : t >= tB1 ? 'm_point' : 'm_stand';
  const mm = meta[pose]; const sc = (480 * 1.1) / mm.h; const bw = mm.w * sc, bh = mm.h * sc;
  const bob = Math.sin(t * 2.2) * 4;
  const popS = (t0: number) => { const u = clamp((t - t0) / 0.35); return u >= 1 ? 1 : 1 - Math.pow(1 - u, 3) * Math.cos(u * 9) * 0.9; };
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#9fdcff 0%,#d9f1ff 55%,#fff1dc 100%)', opacity: 1}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 905, bottom: 0, background: '#8ed36b', borderTop: `6px solid ${INK}`}} />
      <div style={{position: 'absolute', left: 80, top: 905 - bh + bob, width: bw, height: bh, transform: `translateX(${(1 - tIn) * -500}px)`}}>
        <Img src={staticFile(`fall/${pose}.png`)} style={{width: '100%', height: '100%'}} />
      </div>
      <div style={{position: 'absolute', left: 840, top: 80, width: 1000, height: 800, background: '#fff', border: `8px solid ${INK}`, borderRadius: 40, boxShadow: '0 12px 0 rgba(0,0,0,0.16)', transform: `scale(${0.85 + 0.15 * tIn})`, opacity: tIn, transformOrigin: '50% 50%'}} />
      <div style={{position: 'absolute', left: 840, width: 1000, top: 100, textAlign: 'center', fontFamily: IMPACT, fontSize: 80, letterSpacing: 4, color: '#e5352b', WebkitTextStroke: `8px ${INK}`, paintOrder: 'stroke fill', opacity: tIn}}>THE 7–10 RULE</div>
      {t >= tChipA ? <div style={{position: 'absolute', left: 900, top: 215, transform: `scale(${popS(tChipA)})`, ...pill('#2f7be0')}}>TIME ×7</div> : null}
      {t >= tChipB ? <div style={{position: 'absolute', left: 1280, top: 215, transform: `scale(${popS(tChipB)})`, ...pill('#e5352b')}}>RADIATION ÷10</div> : null}
      <div style={{position: 'absolute', left: 900, top: base + 3, width: 880, height: 8, background: INK, borderRadius: 4, opacity: tIn}} />
      {bars.map((b, i) => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: b.x - 80, top: base - b.h, width: 160, height: b.h, background: b.col, border: `${b.h > 30 ? 6 : 3}px solid ${INK}`, borderRadius: '14px 14px 0 0', boxSizing: 'border-box'}} />
          {b.on ? <div style={{position: 'absolute', left: b.x - 120, top: base - b.h - 84, width: 240, textAlign: 'center', fontFamily: IMPACT, fontSize: 72, color: '#fff', WebkitTextStroke: `10px ${INK}`, paintOrder: 'stroke fill', transform: `scale(${popS([tB1, tB2, tB3][i])})`}}>{b.pct}</div> : null}
          {b.on ? <div style={{position: 'absolute', left: b.x - 130, top: base + 22, width: 260, textAlign: 'center', fontFamily: IMPACT, fontSize: 40, color: INK, letterSpacing: 2}}>{b.lab}</div> : null}
        </React.Fragment>
      ))}
      {t >= tB2 ? <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}><g opacity={g(tB2, 0.5)}><path d="M1115,470 C1180,390 1240,390 1290,460" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M1290,460 l-28,-4 M1290,460 l-8,-26" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /></g></svg> : null}
      {t >= tB3 ? <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}><g opacity={g(tB3, 0.5)}><path d="M1415,715 C1470,650 1530,650 1590,715" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M1590,715 l-28,-2 M1590,715 l-6,-26" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /></g></svg> : null}
    </AbsoluteFill>
  );
};

// ---------------- DAY badge (drawn overlay) ----------------
const DAYS: {row: number; label: string}[] = [{row: 1, label: 'DAY 1 · HOUR 0'}, {row: 6, label: 'DAY 1'}, {row: 11, label: 'DAY 2'}, {row: 16, label: 'DAY 3'}, {row: 27, label: 'DAY 5'}, {row: 34, label: 'DAY 7'}, {row: 40, label: 'DAY 8'}, {row: 44, label: 'DAY 11'}, {row: 49, label: 'DAY 14'}, {row: 57, label: ''}];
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
const ShotView: React.FC<{s: Shot; t: number; op?: number}> = ({s, t, op = 1}) => {
  if (s.cut && s.cut.graph) return <AbsoluteFill style={{opacity: op}}><Graph t={t} /></AbsoluteFill>;
  if (s.cut) return <AbsoluteFill style={{opacity: op}}><CutView s={s} t={t} /></AbsoluteFill>;
  const V = VARS[s.v];
  const u = clamp((t - s.a) / (s.b - s.a));
  const z = lerp(V.z0, V.z1, eio(u));
  const dx = (s.v === 1 ? 1 : s.v === 2 ? -1 : 0) * u * 30;
  return (
    <AbsoluteFill style={{overflow: 'hidden', opacity: op}}>
      <Img src={staticFile(`fall/img_${s.img}.png`)} style={{width: W, height: H, objectFit: 'cover', transformOrigin: `${V.ox}% ${V.oy}%`, transform: `translateX(${dx}px) scale(${z})`}} />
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

export const FallLF: React.FC = () => {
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
