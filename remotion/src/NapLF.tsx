// @ts-nocheck
// "POV: drafted into Napoleon's army" long-form (16:9). Joe's ChatGPT script verbatim. SURVIVAL SCORE = clean overlay card + corner chip.
// ~55% whole illustrations (several camera shots per row), ~45% CUT rows (painted background + moving cut-out sprites).
// Captions + the SURVIVAL SCORE graphics are the only on-screen text. No flash overlays, no dark overlays (Joe 2026-11-14).
import React from 'react';
import {AbsoluteFill, Img, staticFile, Easing} from 'remotion';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import tl from './napTimeline.json';
import meta from './napMeta.json';

export const NAP_TOTAL = tl.total;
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
// 2026-11-22 (Joe): two battle rows inserted (Smolensk = new row 22, Borodino = new row 32). All tables below keep the OLD row numbers
// and are remapped with NR(). New images are named by id (smol, bor1...).
const NR = (o: number) => o + (o > 21 ? 1 : 0) + (o > 30 ? 1 : 0);
const ILLROWS = [1,3,4,6,8,10,13,16,18,20,23,26,28,31,33,36,38,41,43,45,47,49,51,54,55,58,60,61];
const ILL: Record<number, string> = Object.fromEntries(ILLROWS.map((r) => [NR(r), 'i' + String(r).padStart(2, '0')]));
ILL[22] = 'smol';
const ILLMULTI: Record<number, [string, string | null][]> = {32: [['bor1', null], ['bor2', 'Tens'], ['bor3', 'Napoleon']]};
ILL[32] = 'bor1';
// MAP rows: a painted map takes over the row (NEW row numbers): 18 = zoom out + advance, 33 = Borodino to Moscow, 39 = the retreat
const MAPS: Record<number, string> = {18: 'adv1', 33: 'adv2', 39: 'ret'};
const MH = 400;
const m = (s: string, x: number, o: any = {}) => ({s, x, h: MH, t0: 0, ...o});
const p = (s: string, x: number, h: number, o: any = {}) => ({s, x, h, t0: 0.2, enter: 'pop', ...o});
const c = (s: string, x: number, o: any = {}) => ({s, x, h: 400, t0: 0.2, enter: 'pop', ...o});
const z = (s: string, x: number, o: any = {}) => ({s, x, h: 410, t0: 0.4, enter: 'right', flip: 1, ...o});
const walk = (s: string, x: number, to: number, o: any = {}) => ({s, x, to, h: MH, t0: 0, enter: 'none', ...o});
const CUT0: Record<number, any> = {
  2: {bg: 'bgVillage', sp: [m('m_scared', 600, {enter: 'pop'}), c('mayor', 1100, {t0: 0.3, h: 420}), p('ticket', 1500, 130, {t0: 0.5})], ic: [{i: 'ex', x: 600, y: 325, t0: 0.5, sc: 1}]},
  5: {bg: 'bgField', sp: [m('m_deadpan', 600), c('napoleon', 1250, {t0: 0.3, h: 360}), c('sol1', 1650, {t0: 0.5})], ic: [{i: 'q', x: 600, y: 345, t0: 0.6, sc: 1}]},
  7: {bg: 'bgVillage', sp: [m('m_stand', 560, {enter: 'pop'}), p('ticketbox', 1000, 200, {t0: 0.2}), c('mayor', 1450, {t0: 0.35, h: 420})]},
  9: {bg: 'bgVillage', sp: [m('m_deadpan', 560), c('mayor', 1000, {t0: 0.2, h: 420}), p('ticketbox', 1450, 190, {t0: 0.4})], ic: [{i: 'q', x: 560, y: 345, t0: 0.6, sc: 1}]},
  11: {bg: 'bgField', sp: [m('m_scared', 650, {enter: 'pop'}), c('sergeant', 1150, {t0: 0.25}), c('sol1', 1500, {t0: 0.4}), c('sol2', 1780, {t0: 0.5})], ic: [{i: 'ex', x: 650, y: 325, t0: 0.5, sc: 1}]},
  12: {bg: 'bgField', sp: [m('m_stand', 560, {enter: 'pop'}), c('sol1', 920, {t0: 0.2}), c('sol2', 1240, {t0: 0.3}), p('musket', 1620, 150, {t0: 0.45}), p('drum', 1800, 150, {t0: 0.6})]},
  14: {bg: 'bgField', sp: [m('m_deadpan', 560), c('sergeant', 1100, {t0: 0.3}), p('boot', 1600, 230, {t0: 0.5})], ic: [{i: 'q', x: 560, y: 345, t0: 0.6, sc: 1}]},
  15: {bg: 'bgRoad', sp: [walk('m_walk', 250, 1100), walk('sol1', 20, 700), p('wagon', 1500, 260, {t0: 0.3}), c('sol2', 1800, {t0: 0.5})]},
  17: {bg: 'bgField', sp: [m('m_scared', 560, {enter: 'pop'}), p('drum', 960, 150, {t0: 0.2}), c('napoleon', 1350, {t0: 0.35, h: 360}), c('sol3', 1700, {t0: 0.5})], ic: [{i: 'ex', x: 560, y: 325, t0: 0.5, sc: 1}]},
  19: {bg: 'bgRoad', sp: [m('m_cheer', 600, {enter: 'pop'}), c('sol1', 1000, {t0: 0.2}), c('sol2', 1300, {t0: 0.35}), p('drum', 1650, 150, {t0: 0.5})], ic: [{i: 'heart', x: 600, y: 285, t0: 0.7, sc: 1}]},
  21: {bg: 'bgRoad', sp: [walk('m_walk', 200, 950), p('wagon', 1350, 270, {t0: 0.2}), c('sol3', 1750, {t0: 0.4})]},
  22: {bg: 'bgRoad', sp: [m('m_deadpan', 560), p('turnip', 1000, 140, {t0: 0.3}), c('sol2', 1450, {t0: 0.4})], ic: [{i: 'q', x: 1000, y: 700, t0: 0.6, sc: 0.9}]},
  24: {bg: 'bgCamp', sp: [m('m_deadpan', 560), p('lice1', 1150, 90, {t0: 0.7}), p('lice2', 1300, 90, {t0: 0.9})], ic: [{i: 'q', x: 560, y: 345, t0: 0.5, sc: 1}]},
  25: {bg: 'bgField', sp: [m('m_point', 600, {enter: 'pop'}), c('sol2', 1100, {t0: 0.2}), p('musket', 1500, 150, {t0: 0.35})], ic: [{i: 'bulb', x: 1000, y: 260, t0: 0.4, sc: 1.3}]},
  27: {bg: 'bgCamp', sp: [c('sol3', 600, {enter: 'pop'}), m('m_tired', 1050, {t0: 0.3}), c('sol3', 1450, {t0: 0.5, flip: 1})], ic: [{i: 'ex', x: 1050, y: 345, t0: 0.6, sc: 1}]},
  29: {bg: 'bgCamp', sp: [m('m_tired', 600, {enter: 'pop'}), c('sol3', 1000, {t0: 0.3, flip: 1}), c('friend', 1400, {t0: 0.5})], ic: [{i: 'ex', x: 1000, y: 365, t0: 0.5, sc: 1}]},
  30: {bg: 'bgCamp', sp: [m('m_tired', 700, {enter: 'pop'}), c('friend', 1200, {t0: 0.4}), p('lice3', 1550, 90, {t0: 0.7})], ic: [{i: 'ex', x: 700, y: 360, t0: 0.5, sc: 1}]},
  32: {bg: 'bgMoscow', sp: [walk('m_walk', 200, 900), c('sol1', 1300, {t0: 0.3}), c('sol2', 1600, {t0: 0.4})], ic: [{i: 'ex', x: 1300, y: 365, t0: 0.6, sc: 1}]},
  34: {bg: 'bgMoscow', sp: [m('m_deadpan', 600), c('napoleon', 1250, {t0: 0.3, h: 360, flip: 1})], ic: [{i: 'q', x: 1250, y: 380, t0: 0.6, sc: 1}]},
  35: {bg: 'bgMoscow', sp: [m('m_scared', 560, {enter: 'pop'}), c('napoleon', 1000, {t0: 0.25, h: 360}), p('wagon', 1500, 250, {t0: 0.45})], ic: [{i: 'ex', x: 560, y: 325, t0: 0.5, sc: 1}]},
  37: {bg: 'bgSnow', sp: [walk('m_tired', 200, 1000), p('wagon', 1400, 250, {t0: 0.3}), c('sol3', 1750, {t0: 0.5})]},
  39: {bg: 'bgSnow', sp: [m('m_tired', 600, {enter: 'pop'}), c('sol3', 1000, {t0: 0.3}), c('friend', 1400, {t0: 0.45})], ic: [{i: 'flake', x: 560, y: 250, t0: 0.4, sc: 1}, {i: 'flake', x: 1000, y: 300, t0: 0.6, sc: 0.8}]},
  40: {bg: 'bgSnow', sp: [walk('m_run', 250, 1050), c('russian', 1450, {t0: 0.3}), c('sol3', 1780, {t0: 0.5})], ic: [{i: 'ex', x: 1450, y: 365, t0: 0.5, sc: 1}]},
  42: {bg: 'bgSnow', sp: [m('m_scared', 700, {enter: 'pop'}), c('friend', 1150, {t0: 0.3})], ic: [{i: 'ex', x: 700, y: 325, t0: 0.5, sc: 1}]},
  44: {bg: 'bgRiver', sp: [c('sol1', 500, {enter: 'pop'}), c('sol2', 850, {t0: 0.25}), p('wagon', 1250, 240, {t0: 0.4}), m('m_tired', 1650, {t0: 0.5})], ic: [{i: 'flake', x: 500, y: 250, t0: 0.5, sc: 1}]},
  46: {bg: 'bgRiver', sp: [c('sol1', 250, {enter: 'pop'}), c('sol2', 560, {t0: 0.1}), c('sol3', 860, {t0: 0.2}), m('m_scared', 1180, {t0: 0.3}), c('russian', 1520, {t0: 0.4}), c('friend', 1800, {t0: 0.5})], ic: [{i: 'ex', x: 1180, y: 325, t0: 0.5, sc: 1.1}]},
  48: {bg: 'bgRiver', sp: [walk('m_walk', 250, 1500), walk('friend', 20, 950), c('sol3', 1750, {t0: 0.3})]},
  50: {bg: 'bgSnow', sp: [m('m_tired', 700, {enter: 'pop'})], ic: [{i: 'q', x: 700, y: 345, t0: 0.5, sc: 1.1}]},
  52: {bg: 'bgSnow', sp: [m('m_tired', 600, {enter: 'pop'}), c('sol3', 1000, {t0: 0.3}), c('friend', 1400, {t0: 0.45})]},
  53: {bg: 'bgSnow', sp: [walk('m_tired', 200, 1300), p('boot', 1600, 230, {t0: 0.4})]},
  56: {bg: 'bgSnow', sp: [m('m_tired', 700, {enter: 'pop'}), c('friend', 1100, {t0: 0.4})], ic: [{i: 'q', x: 700, y: 345, t0: 0.6, sc: 1}]},
  57: {bg: 'bgSnow', sp: [m('m_deadpan', 700), c('friend', 1100, {t0: 0.3})], ic: [{i: 'q', x: 700, y: 345, t0: 0.5, sc: 1}]},
  59: {bg: 'bgVillage', sp: [m('m_stand', 560, {enter: 'pop'}), p('ticket', 1000, 140, {t0: 0.3}), c('friend', 1400, {t0: 0.45})], ic: [{i: 'bulb', x: 1000, y: 460, t0: 0.6, sc: 1}]},
  62: {bg: 'bgVillage', sp: [m('m_cheer', 700, {enter: 'pop'}), p('ticketbox', 1200, 190, {t0: 0.3}), c('mayor', 1550, {t0: 0.45, h: 420})], ic: [{i: 'heart', x: 700, y: 285, t0: 0.7, sc: 1}]},
};

const CUT: Record<number, any> = Object.fromEntries(Object.entries(CUT0).map(([k, v]) => [NR(+k), v]));
// ---------------- ILL shots (several crops per row) ----------------
const VARS = [
  {z0: 1.0, z1: 1.1, ox: 50, oy: 50},
  {z0: 1.12, z1: 1.17, ox: 30, oy: 70},
  {z0: 1.12, z1: 1.17, ox: 70, oy: 70},
  {z0: 1.15, z1: 1.03, ox: 50, oy: 65},
];
type Shot = {row: number; img: string; a: number; b: number; v: number; cut?: any; sub?: number; map?: string};
const SHOTS: Shot[] = (() => {
  const out: Shot[] = [];
  for (let r = 1; r <= N; r++) {
    const a = BND(r - 1), b = BND(r);
    if (MAPS[r]) { out.push({row: r, img: '', a, b, v: 0, map: MAPS[r]}); continue; }
    if (ILLMULTI[r]) {
      const nz = (x: string) => x.toLowerCase().replace(/[^a-z0-9']/g, '');
      const ws = SG[r - 1].words; const cuts = [a];
      ILLMULTI[r].slice(1).forEach(([, key]) => { const w = ws.find((y: any) => nz(y.text).startsWith(nz(key as string))); cuts.push(w ? w.start - 0.05 : cuts[cuts.length - 1] + 5); });
      cuts.push(b);
      ILLMULTI[r].forEach(([im], j) => { const pa = cuts[j], pb = cuts[j + 1]; const n = Math.max(1, Math.round((pb - pa) / 3.6));
        for (let k = 0; k < n; k++) out.push({row: r, img: im, a: pa + ((pb - pa) * k) / n, b: pa + ((pb - pa) * (k + 1)) / n, v: k === 0 ? 0 : 1 + ((r + k) % 3)}); });
      continue;
    }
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
  const px = x + ex, py = GR + ey + idle;
  return (
    <>
      <div style={{position: 'absolute', left: px - bw * 0.3, top: GR - 14, width: bw * 0.6, height: 28, borderRadius: '50%', background: 'rgba(40,20,10,0.22)', opacity: es > 0.3 ? 1 : 0}} />
      <div style={{position: 'absolute', left: px - fx, top: py - bh, width: bw, height: bh, transformOrigin: `${fx}px ${bh}px`, transform: `${d.flip ? 'scaleX(-1) ' : ''}rotate(${rot}deg) scale(${es * (1 - 0.1 * k)}, ${es * (1 + 0.1 * k)})`}}>
        <Img src={staticFile(`nap/${name}.png`)} style={{width: '100%', height: '100%'}} />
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
        <Img src={staticFile(`nap/${c.bg}.png`)} style={{width: W, height: H, objectFit: 'cover'}} />
        {c.sp.map((d: any, i: number) => <Sp key={i} d={{...d, sub: s.sub, x: (s.sub && d.to !== undefined) ? d.to : d.x, to: (s.sub && d.to !== undefined) ? undefined : d.to}} a={s.a} b={s.b} t={t} />)}
        {(c.ic || []).map((d: any, i: number) => <Ic key={i} d={{...d, t0: s.sub ? 0 : d.t0}} a={s.a} b={s.b} t={t} />)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------- MAP scenes (Joe 2026-11-22): zoom out on the map, a dotted route draws itself with a walking mascot ----------------
// Points are in 1920x1080 map-image pixels (tuned to nap/map.png).
const MP: Record<string, {x: number; y: number; l: string; d: string; dx?: number; dy?: number}> = {
  // offsets dx/dy are SCREEN pixels (label size stays constant while the camera zooms)
  paris: {x: 407, y: 607, l: 'PARIS', d: '', dx: 0, dy: 50},
  neman: {x: 955, y: 357, l: 'NEMAN RIVER', d: 'JUN 1812', dx: -40, dy: -125},
  smolensk: {x: 1171, y: 407, l: 'SMOLENSK', d: 'AUG', dx: -60, dy: 50},
  borodino: {x: 1257, y: 379, l: 'BORODINO', d: 'SEP 7', dx: -20, dy: -125},
  moscow: {x: 1307, y: 364, l: 'MOSCOW', d: 'SEP 14', dx: 70, dy: 50},
  berezina: {x: 1064, y: 414, l: 'BEREZINA', d: 'NOV', dx: 0, dy: -125},
};
const ADV = ['paris', 'neman', 'smolensk', 'borodino', 'moscow'];
const RET = ['moscow', 'smolensk', 'berezina', 'neman'];
const polyLen = (ks: string[]) => { const L = [0]; for (let i = 1; i < ks.length; i++) L.push(L[i - 1] + Math.hypot(MP[ks[i]].x - MP[ks[i - 1]].x, MP[ks[i]].y - MP[ks[i - 1]].y)); return L; };
const partial = (ks: string[], f: number) => {
  const L = polyLen(ks); const tot = L[L.length - 1]; const d = clamp(f) * tot;
  const pts: [number, number][] = [[MP[ks[0]].x, MP[ks[0]].y]]; let ang = 0;
  for (let i = 1; i < ks.length; i++) {
    const A = MP[ks[i - 1]], B = MP[ks[i]];
    ang = Math.atan2(B.y - A.y, B.x - A.x);
    if (d >= L[i]) { pts.push([B.x, B.y]); continue; }
    const u = (d - L[i - 1]) / (L[i] - L[i - 1]); pts.push([A.x + (B.x - A.x) * u, A.y + (B.y - A.y) * u]); break;
  }
  return {pts, end: pts[pts.length - 1], ang, d, L};
};
const Route: React.FC<{ks: string[]; f: number; color: string; faint?: boolean; z?: number}> = ({ks, f, color, faint, z = 1}) => {
  const k = 1 / Math.pow(z, 0.75);
  const {pts} = partial(ks, f);
  if (pts.length < 2) return null;
  const dd = pts.map((q, i) => (i ? 'L' : 'M') + q[0] + ',' + q[1]).join(' ');
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0, opacity: faint ? 0.45 : 1}}>
      <path d={dd} fill="none" stroke={INK} strokeWidth={22 * k} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`1 ${34 * k}`} />
      <path d={dd} fill="none" stroke={color} strokeWidth={13 * k} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`1 ${34 * k}`} />
    </svg>
  );
};
const Pin: React.FC<{k: string; show: number; sc: number}> = ({k, show, sc}) => {
  const q = MP[k]; if (show <= 0) return null;
  const u = clamp(show / 0.4); const es = u >= 1 ? 1 : 1 - Math.pow(1 - u, 3) * Math.cos(u * 9) * 0.9;
  return (
    <>
      <div style={{position: 'absolute', left: q.x - 16, top: q.y - 16, width: 32, height: 32, borderRadius: '50%', background: '#e53b2e', border: `6px solid ${INK}`, transform: `scale(${es})`}} />
      <div style={{position: 'absolute', left: q.x + (q.dx ?? 0) / sc, top: q.y + (q.dy ?? 0) / sc, transform: `translate(-50%, 0) scale(${es / sc})`, transformOrigin: '50% 50%', textAlign: 'center', whiteSpace: 'nowrap', background: '#fffaf0', border: `5px solid ${INK}`, borderRadius: 16, padding: '2px 18px 4px', boxShadow: '0 4px 0 rgba(20,20,20,0.35)'}}>
        <div style={{fontFamily: IMPACT, fontSize: 38, letterSpacing: 2, color: INK, lineHeight: 1.1}}>{q.l}</div>
        {q.d ? <div style={{fontFamily: IMPACT, fontSize: 28, letterSpacing: 2, color: '#c2410c', lineHeight: 1.05}}>{q.d}</div> : null}
      </div>
    </>
  );
};
const MapView: React.FC<{s: Shot; t: number}> = ({s, t}) => {
  const kind = s.map as string; const u = clamp((t - s.a) / (s.b - s.a));
  const route = kind === 'ret' ? RET : ADV;
  let f = 0, zoom = 1, cx = 960, cy = 540;
  if (kind === 'adv1') {
    const z = eio(u / 0.5); zoom = lerp(2.5, 1.0, z); cx = lerp(MP.neman.x, 960, z); cy = lerp(MP.neman.y, 560, z);
    f = clamp((u - 0.05) / 0.85) * 0.86; // the line runs out past Smolensk but stops before Moscow (still marching)
  } else if (kind === 'adv2') {
    zoom = lerp(1.0, 2.7, eio(u / 0.55)); cx = lerp(960, 1235, eio(u / 0.55)); cy = lerp(540, 385, eio(u / 0.55));
    const L = polyLen(ADV); const f0 = L[3] / L[4]; f = lerp(f0 - 0.0, 1, eio(clamp((u - 0.1) / 0.6)));
  } else {
    zoom = lerp(2.2, 1.6, eio(u)); cx = lerp(1300, 1130, eio(u)); cy = 395;
    f = clamp((u - 0.08) / 0.82);
  }
  const col = kind === 'ret' ? '#e53b2e' : '#2f6fd8';
  const {end, ang, d, L} = partial(route, f);
  const tx = 960 - cx * zoom, ty = 540 - cy * zoom;
  const reached = (k: string) => { const i = route.indexOf(k); return i >= 0 && d >= L[i] - 1 ? clamp((d - L[i]) / 240 + 0.01) : 0; };
  const adv = ADV; const fullAdv = kind === 'adv1' ? null : 1;
  const flip = Math.cos(ang) < 0;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#c9b88f'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${zoom})`}}>
        <Img src={staticFile('nap/map.png')} style={{width: W, height: H, objectFit: 'cover'}} />
        {kind === 'ret' ? <Route ks={ADV} f={1} color="#2f6fd8" faint z={zoom} /> : null}
        {kind === 'adv2' ? <Route ks={ADV.slice(0, 4)} f={1} color="#2f6fd8" z={zoom} /> : null}
        <Route ks={route} f={f} color={col} z={zoom} />
        {f > 0 ? (
          <div style={{position: 'absolute', left: end[0] - 35 / Math.pow(zoom, 0.8), top: end[1] - 125 / Math.pow(zoom, 0.8) + Math.abs(Math.sin(t * 7)) * -8 / zoom, width: 70 / Math.pow(zoom, 0.8), transform: flip ? 'scaleX(-1)' : undefined}}>
            <Img src={staticFile('nap/m_walk.png')} style={{width: '100%'}} />
          </div>
        ) : null}
        {(kind === 'ret' ? RET : ADV).map((k) => <Pin key={k} k={k} show={(kind === 'adv2' && ADV.indexOf(k) < 4) || (kind === 'adv1' && k === 'neman') ? 1 : reached(k) + (k === route[0] ? 1 : 0)} sc={zoom} />)}
      </div>
    </AbsoluteFill>
  );
};

const ShotView: React.FC<{s: Shot; t: number; op?: number}> = ({s, t, op = 1}) => {
  if (s.map) return <AbsoluteFill style={{opacity: op}}><MapView s={s} t={t} /></AbsoluteFill>;
  if (s.cut) return <AbsoluteFill style={{opacity: op}}><CutView s={s} t={t} /></AbsoluteFill>;
  const V = VARS[s.v];
  const u = clamp((t - s.a) / (s.b - s.a));
  const z = lerp(V.z0, V.z1, eio(u));
  const dx = (s.v === 1 ? 1 : s.v === 2 ? -1 : 0) * u * 30;
  return (
    <AbsoluteFill style={{overflow: 'hidden', opacity: op}}>
      <Img src={staticFile(`nap/img_${s.img}.png`)} style={{width: W, height: H, objectFit: 'cover', transformOrigin: `${V.ox}% ${V.oy}%`, transform: `translateX(${dx}px) scale(${z})`}} />
    </AbsoluteFill>
  );
};


// ---------------- SURVIVAL SCORE overlay (entertainment device, drawn graphic) ----------------
const SC: {row: number; key: string; v: number; title: string; label: string}[] = [
  {row: 6, key: 'last', v: 100, title: 'SURVIVAL SCORE', label: ''},
  {row: 11, key: 'war', v: 94, title: 'SURVIVAL SCORE', label: 'NO MONEY FOR A SUBSTITUTE'},
  {row: 23, key: 'holes', v: 75, title: 'SURVIVAL SCORE', label: 'YOUR FEET ARE NOT HAPPY'},
  {row: 30, key: 'recover', v: 58, title: 'SURVIVAL SCORE', label: 'LUCK +10, HEALTH -27'},
  {row: 41, key: 'Home', v: 31, title: 'SURVIVAL SCORE', label: 'HUNGRY, COLD, AND EXHAUSTED'},
  {row: 49, key: 'alive', v: 19, title: 'SURVIVAL SCORE', label: 'BEREZINA SURVIVED'},
  {row: 55, key: 'made', v: 19, title: 'FINAL SURVIVAL SCORE', label: 'YOU SURVIVED.'},
];
const nrm = (x: string) => x.toLowerCase().replace(/[^a-z0-9']/g, '');
const SCT = SC.map((q, i) => {
  const ws = SG[NR(q.row) - 1].words; const w = ws.find((y: any) => nrm(y.text).startsWith(nrm(q.key))) ?? ws[ws.length - 1];
  return {...q, t0: w.start - 0.1, prev: i === 0 ? 100 : SC[i - 1].v};
});
const colFor = (v: number) => (v > 70 ? '#2fb344' : v > 40 ? '#ff8a1f' : '#e53b2e');
const ScoreBar: React.FC<{v: number; w: number; h: number}> = ({v, w, h}) => (
  <div style={{width: w, height: h, borderRadius: h / 2, background: '#e9e2d3', border: `${Math.max(3, h / 5)}px solid ${INK}`, boxSizing: 'border-box', overflow: 'hidden'}}>
    <div style={{width: `${clamp(v / 100) * 100}%`, height: '100%', background: colFor(v)}} />
  </div>
);
const ScoreOverlay: React.FC<{t: number}> = ({t}) => {
  let cur: any = null, idx = -1;
  SCT.forEach((q, i) => { if (t >= q.t0) { cur = q; idx = i; } });
  if (!cur) return null;
  const lt = t - cur.t0; const DUR = 4.2;
  const val = lt < DUR ? lerp(cur.prev, cur.v, eio((lt - 0.5) / 1.0)) : cur.v;
  if (lt < DUR) {
    const u = clamp(lt / 0.4); const es = u >= 1 ? 1 : 1 - Math.pow(1 - u, 3) * Math.cos(u * 9) * 0.9;
    const fo = clamp((DUR - lt) / 0.35);
    const big = cur.title.startsWith('FINAL');
    return (
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 36, opacity: fo}}>
        <div style={{transform: `scale(${es})`, transformOrigin: '50% 0%', background: '#fffaf0', border: `7px solid ${INK}`, borderRadius: 28, padding: '14px 40px 18px', boxShadow: '0 8px 0 rgba(20,20,20,0.35)', textAlign: 'center', minWidth: big ? 860 : 760}}>
          <div style={{fontFamily: IMPACT, fontSize: 34, letterSpacing: 4, color: INK}}>{cur.title}</div>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24}}>
            <div style={{fontFamily: IMPACT, fontSize: 96, lineHeight: 1.05, color: colFor(val), WebkitTextStroke: `3px ${INK}`, paintOrder: 'stroke fill'}}>{Math.round(val)}<span style={{fontSize: 52}}>/100</span></div>
            <ScoreBar v={val} w={340} h={34} />
          </div>
          {cur.label ? <div style={{fontFamily: IMPACT, fontSize: 36, letterSpacing: 2, color: INK, marginTop: 2}}>{cur.label}</div> : null}
        </div>
      </AbsoluteFill>
    );
  }
  // corner chip
  const ci = clamp((lt - DUR) / 0.4);
  return (
    <div style={{position: 'absolute', left: 36, top: 30, opacity: ci, transform: `scale(${0.9 + 0.1 * ci})`, transformOrigin: '0 0', background: '#fffaf0', border: `5px solid ${INK}`, borderRadius: 20, padding: '8px 18px 12px', boxShadow: '0 5px 0 rgba(20,20,20,0.35)'}}>
      <div style={{fontFamily: IMPACT, fontSize: 24, letterSpacing: 3, color: INK}}>SURVIVAL SCORE</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{fontFamily: IMPACT, fontSize: 52, lineHeight: 1.05, color: colFor(cur.v), WebkitTextStroke: `2px ${INK}`, paintOrder: 'stroke fill'}}>{cur.v}</div>
        <ScoreBar v={cur.v} w={170} h={22} />
      </div>
    </div>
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

export const NapLF: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  let k = 0;
  for (let i = 0; i < SHOTS.length; i++) if (t >= SHOTS[i].a) k = i;
  const cur = SHOTS[k], prev = k > 0 ? SHOTS[k - 1] : null;
  const fade = clamp((t - cur.a) / 0.14);
  const inB = cur.row >= NR(44) && cur.row <= NR(49);
  const sa = inB ? (cur.row >= NR(46) && cur.row <= NR(48) ? 7 : 3.5) : 0;
  const shake = inB ? `translate(${Math.sin(t * 31) * sa}px, ${Math.cos(t * 27) * sa}px) scale(1.02)` : undefined;
  const edge = clamp(t / 0.6) * clamp((tl.total - t) / 1.2);
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <AbsoluteFill style={{opacity: edge, transform: shake}}>
        {prev && fade < 1 ? <ShotView s={prev} t={t} /> : null}
        <ShotView s={cur} t={t} op={prev ? fade : 1} />
      </AbsoluteFill>
      <ScoreOverlay t={t} />
      <Captions t={t} />
    </AbsoluteFill>
  );
};
