// @ts-nocheck
// "Stuck on a space station for 371 days" long-form (16:9). Joe's script verbatim. Day cards are clean overlays.
// ~55% whole illustrations (several camera shots per row), ~45% CUT rows (painted background + moving cut-out sprites).
// Captions are the ONLY on-screen text. No flash overlays, no dark overlays (Joe 2026-11-14).
import React from 'react';
import {AbsoluteFill, Img, staticFile, Easing} from 'remotion';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import tl from './spcTimeline.json';
import meta from './spcMeta.json';

export const SPC_TOTAL = tl.total;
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
const ILLIMG: Record<number, string> = {1:'i01',2:'i02',5:'i05',6:'i06',10:'i10',13:'i13',15:'i15',18:'i18',19:'i19',24:'i24',25:'i25',28:'i02',30:'i30',35:'i35',38:'i38',41:'i41',43:'i43',45:'i45',47:'i47',48:'i48',50:'i50',53:'i53',54:'i54',56:'i56',58:'i58',59:'i59'};
const ILL: Record<number, string> = ILLIMG;
const CARDS: Record<number, string> = {1: 'DAY 84', 5: 'DAY 1', 12: 'DAY 14', 19: 'DAY 30', 25: 'DAY 84', 30: 'DAY 100', 35: 'DAY 180', 42: 'DAY 250', 47: 'DAY 371'};
const MH = 400;
// floating sprite (y = bottom of sprite); floor sprite when y omitted
const m = (s: string, x: number, o: any = {}) => ({s, x, h: MH, t0: 0, y: 760, fl: 1, enter: 'pop', ...o});
const f = (s: string, x: number, y: number, h: number, o: any = {}) => ({s, x, y, h, t0: 0.2, fl: 1, enter: 'pop', ...o});
const g = (s: string, x: number, h: number, o: any = {}) => ({s, x, h, t0: 0.2, enter: 'pop', ...o});
const fly = (s: string, x: number, to: number, y: number, o: any = {}) => ({s, x, to, y, h: MH, t0: 0, enter: 'none', fl: 1, ...o});
const ex = (x: number, y: number, t0 = 0.5) => ({i: 'ex', x, y, t0, sc: 1});
const qm = (x: number, y: number, t0 = 0.5) => ({i: 'q', x, y, t0, sc: 1});
const CUT: Record<number, any> = {
  3: {bg: 'bgModule', sp: [m('m_scared', 560, {y: 740}), f('astro1', 1300, 640, 380, {t0: 0.3}), f('astro2', 1650, 760, 380, {t0: 0.5})], ic: [qm(560, 330, 0.6)]},
  4: {bg: 'bgWindow', sp: [m('m_awe', 900, {y: 820})], ic: [qm(900, 300, 0.7)]},
  7: {bg: 'bgModule', sp: [fly('m_swim', 250, 1100, 700, {h: 300}), g('cabinet', 1450, 340, {t0: 0.1})], ic: [ex(1450, 450, 0.6)]},
  8: {bg: 'bgModule', sp: [m('m_point', 560), f('food_pouch', 1000, 600, 190, {t0: 0.3}), f('water_pouch', 1330, 760, 200, {t0: 0.5})], ic: [{i: 'bulb', x: 1000, y: 300, t0: 0.7, sc: 1.2}]},
  9: {bg: 'bgLab', sp: [m('m_float', 600), f('astro1', 1200, 740, 380, {t0: 0.3}), g('extinguisher', 1650, 230, {t0: 0.5})]},
  11: {bg: 'bgModule', sp: [m('m_scared', 700, {y: 740}), f('astro2', 1400, 700, 380, {t0: 0.4})], ic: [ex(700, 330, 0.5)]},
  12: {bg: 'bgModule', sp: [m('m_upside', 900, {y: 700, h: 360})], ic: [qm(900, 260, 0.6)]},
  14: {bg: 'bgWindow', sp: [m('m_deadpan', 700, {y: 820}), f('medic', 1350, 905, 380, {t0: 0.4, fl: 0})], ic: [ex(700, 340, 0.6)]},
  16: {bg: 'bgLab', sp: [m('m_deadpan', 600), g('medic', 1050, 380, {t0: 0.3}), g('bike', 1500, 340, {t0: 0.45})]},
  17: {bg: 'bgLab', sp: [g('treadmill', 650, 400, {t0: 0.1}), m('m_float', 650, {y: 770, poses: [[0.5, 'm_swim']]}), g('bike', 1250, 340, {t0: 0.3}), f('astro1', 1650, 720, 380, {t0: 0.5})]},
  20: {bg: 'bgModule', sp: [m('m_point', 600, {y: 770}), g('toilet', 1250, 360, {t0: 0.3})], ic: [ex(1250, 470, 0.7)]},
  21: {bg: 'bgModule', sp: [m('m_deadpan', 600), f('toolbox', 1100, 820, 130, {t0: 0.3}), g('toilet', 1500, 340, {t0: 0.15})], ic: [{i: 'bulb', x: 1100, y: 500, t0: 0.7, sc: 1}]},
  22: {bg: 'bgModule', sp: [m('m_awe', 600, {y: 780}), f('water_pouch', 1200, 620, 220, {t0: 0.3}), f('water_pouch', 1550, 780, 200, {t0: 0.5})], ic: [qm(600, 330, 0.7)]},
  23: {bg: 'bgLab', sp: [m('m_scared', 600), f('water_pouch', 1100, 640, 240, {t0: 0.3})], ic: [ex(600, 330, 0.6)]},
  26: {bg: 'bgExterior', sp: [f('soyuz', 1000, 800, 420, {t0: 0.1, enter: 'right'})], ic: [ex(1000, 260, 0.7)]},
  27: {bg: 'bgModule', sp: [f('astro1', 700, 720, 380, {t0: 0.1}), f('cosmo', 1050, 760, 380, {t0: 0.3}), f('astro2', 1400, 700, 380, {t0: 0.5}), m('m_scared', 1700, {t0: 0.7, y: 760})], ic: [ex(1700, 340, 0.9)]},
  29: {bg: 'bgModule', sp: [m('m_scared', 600, {y: 740}), f('astro1', 1000, 700, 380, {t0: 0.3}), g('controller', 1500, 380, {t0: 0.45})], ic: [ex(600, 330, 0.6)]},
  31: {bg: 'bgModule', sp: [m('m_deadpan', 600), g('controller', 1400, 380, {t0: 0.3})], ic: [qm(1400, 330, 0.7)]},
  32: {bg: 'bgWindow', sp: [m('m_point', 700, {y: 820})], ic: [qm(1100, 400, 0.6)]},
  33: {bg: 'bgLab', sp: [fly('m_swim', 300, 1100, 700, {h: 300}), f('toolbox', 1500, 780, 140, {t0: 0.2}), f('food_pouch', 1750, 620, 180, {t0: 0.4})]},
  34: {bg: 'bgExterior', sp: [f('soyuz', 800, 760, 360, {t0: 0.1, enter: 'right'}), f('astro1', 1500, 800, 360, {t0: 0.5})], ic: [{i: 'heart', x: 1500, y: 340, t0: 0.8, sc: 1}]},
  36: {bg: 'bgWindow', sp: [m('m_deadpan', 700, {y: 820}), f('calendar', 1300, 760, 300, {t0: 0.3})], ic: [qm(700, 330, 0.7)]},
  37: {bg: 'bgModule', sp: [m('m_float', 300, {y: 740}), f('astro1', 800, 700, 380, {t0: 0.3, flip: 1}), f('astro2', 1200, 760, 380, {t0: 0.5}), f('cosmo', 1600, 720, 380, {t0: 0.7, flip: 1})]},
  39: {bg: 'bgModule', sp: [m('m_deadpan', 700, {y: 780}), f('astro2', 1300, 720, 380, {t0: 0.4})], ic: [{i: 'heart', x: 1000, y: 300, t0: 0.6, sc: 1}]},
  40: {bg: 'bgModule', sp: [m('m_deadpan', 600), f('astro1', 1150, 740, 380, {t0: 0.3})]},
  42: {bg: 'bgModule', sp: [m('m_deadpan', 560), f('calendar', 1100, 760, 300, {t0: 0.3}), f('astro2', 1500, 700, 380, {t0: 0.5})]},
  44: {bg: 'bgLab', sp: [fly('m_swim', 300, 1300, 700, {h: 300})], ic: [{i: 'bulb', x: 1550, y: 330, t0: 0.5, sc: 1}]},
  46: {bg: 'bgLab', sp: [m('m_deadpan', 600), g('medic', 1000, 380, {t0: 0.3}), g('bike', 1450, 340, {t0: 0.45})], ic: [qm(1000, 300, 0.7)]},
  49: {bg: 'bgLanding', sp: [m('m_scared', 800, {y: undefined, fl: 0, h: 420}), g('medic', 1350, 400, {t0: 0.4})], ic: [ex(800, 340, 0.6)]},
  51: {bg: 'bgLanding', sp: [g('astro1', 800, 400, {t0: 0.1}), g('capsule_chute', 1450, 420, {t0: 0.3})]},
  52: {bg: 'bgLanding', sp: [g('astro1', 500, 400, {t0: 0.1}), g('astro2', 900, 400, {t0: 0.3}), g('cosmo', 1300, 400, {t0: 0.5}), g('capsule_chute', 1700, 380, {t0: 0.7})]},
  55: {bg: 'bgModule', sp: [m('m_point', 560, {y: 770}), g('toilet', 1100, 360, {t0: 0.3}), f('water_pouch', 1550, 700, 220, {t0: 0.5})], ic: [qm(1100, 300, 0.7)]},
  57: {bg: 'bgWindow', sp: [m('m_deadpan', 800, {y: 830})], ic: [{i: 'heart', x: 800, y: 340, t0: 0.8, sc: 1.1}]},
  60: {bg: 'bgWindow', sp: [m('m_wave', 800, {y: 830})], ic: [{i: 'heart', x: 1050, y: 380, t0: 0.8, sc: 1}]},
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
  const fl = !!d.fl;
  const idle = fl ? Math.sin(t * 1.5 + d.x * 0.01) * 16 : walking ? Math.abs(Math.sin(t * 7)) * -16 : Math.sin(t * 2.2 + d.x * 0.01) * 3;
  const rot = fl ? Math.sin(t * 1.1 + d.x * 0.02) * 4 : walking ? Math.sin(t * 7) * 2.5 : 0;
  const baseY = d.y ?? GR;
  const px = x + ex, py = baseY + ey + idle;
  return (
    <>
      {!fl ? <div style={{position: 'absolute', left: px - bw * 0.3, top: GR - 14, width: bw * 0.6, height: 28, borderRadius: '50%', background: 'rgba(10,30,70,0.18)', opacity: es > 0.3 ? 1 : 0}} /> : null}
      <div style={{position: 'absolute', left: px - fx, top: py - bh, width: bw, height: bh, transformOrigin: `${fx}px ${bh}px`, transform: `${d.flip ? 'scaleX(-1) ' : ''}rotate(${rot}deg) scale(${es * (1 - 0.1 * k)}, ${es * (1 + 0.1 * k)})`}}>
        <Img src={staticFile(`spc/${name}.png`)} style={{width: '100%', height: '100%'}} />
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
        <Img src={staticFile(`spc/${c.bg}.png`)} style={{width: W, height: H, objectFit: 'cover'}} />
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
      <Img src={staticFile(`spc/img_${s.img}.png`)} style={{width: W, height: H, objectFit: 'cover', transformOrigin: `${V.ox}% ${V.oy}%`, transform: `translateX(${dx}px) scale(${z})`}} />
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

const DayCard: React.FC<{t: number}> = ({t}) => {
  let txt = '', a = 0;
  for (const r of Object.keys(CARDS).map(Number)) { const s0 = BND(r - 1); if (t >= s0 && t < s0 + 3.6) { txt = CARDS[r]; a = s0; } }
  if (!txt) return null;
  const lt = t - a;
  const x = -(1 - eo(lt / 0.45)) * 560 - eo((lt - 3.1) / 0.45) * 560;
  return (
    <div style={{position: 'absolute', left: 60, top: 50, transform: `translateX(${x}px)`, background: 'rgba(255,255,255,0.96)', border: '8px solid #1e6fe0', borderRadius: 30, padding: '8px 34px 2px', boxShadow: '0 8px 0 rgba(10,30,90,0.35)'}}>
      <span style={{fontFamily: IMPACT, fontSize: 98, letterSpacing: 3, color: '#0b2a5b'}}>{txt}</span>
    </div>
  );
};

export const SpcLF: React.FC = () => {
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
      <DayCard t={t} />
      <Captions t={t} />
    </AbsoluteFill>
  );
};
