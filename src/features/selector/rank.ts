// 本地筛选与排序：硬条件逐项判定（ok / bad / warn / na），先按不符合项数，再按车规偏好、DCR、体积排序。
import { PARTS, type Part } from './parts';
import type { Req } from './extract';

export type Verdict = 'ok' | 'bad' | 'warn' | 'na';
export type CheckKey = 'L' | 'size' | 'height' | 'isat' | 'irms' | 'dcr' | 'aec' | 'temp';
export interface Scored { part: Part; checks: Record<CheckKey, Verdict>; fails: number; warns: number; reasons: string[] }
export interface RankResult {
  top: Scored[]; // 推荐（最多 3 个）
  near: Scored[]; // 接近但不推荐（最多 2 个），用来演示「不符合的标红」
  fullMatch: number; // 完全符合的数量
  pool: number; // 参与比对的型号数（= 全库）
  lNearest: number | null; // 库里没有该感值时，用的最近感值
}

const EPS = 0.051;
const tempTop = (p: Part): number => Number.parseInt(p.temp.split('+')[1] ?? '125', 10);

export function score(p: Part, r: Req, lTarget: number | null, lExact: boolean): Scored {
  const c: Record<CheckKey, Verdict> = { L: 'na', size: 'na', height: 'na', isat: 'na', irms: 'na', dcr: 'na', aec: 'na', temp: 'na' };
  const why: string[] = [];
  if (lTarget !== null) c.L = Math.abs(p.L - lTarget) / lTarget < 0.01 ? (lExact ? 'ok' : 'warn') : 'bad';
  if (r.maxL !== null && r.maxW !== null) {
    const fit = (p.l <= r.maxL + EPS && p.w <= r.maxW + EPS) || (p.w <= r.maxL + EPS && p.l <= r.maxW + EPS);
    c.size = fit ? 'ok' : 'bad'; if (!fit) why.push('尺寸超出');
  }
  if (r.maxH !== null) { c.height = p.h <= r.maxH + EPS ? 'ok' : 'bad'; if (c.height === 'bad') why.push('高度超出'); }
  if (r.isatMin !== null) { c.isat = p.isat >= r.isatMin ? 'ok' : 'bad'; if (c.isat === 'bad') why.push('Isat 不足'); }
  if (r.irmsMin !== null) { c.irms = p.irms >= r.irmsMin ? 'ok' : 'bad'; if (c.irms === 'bad') why.push('Irms 不足'); }
  if (r.dcrMax !== null) { c.dcr = p.dcr <= r.dcrMax ? 'ok' : 'bad'; if (c.dcr === 'bad') why.push('DCR 偏高'); }
  else if (r.dcrLow) c.dcr = 'ok';
  if (r.aec === 'required') { c.aec = p.aec ? 'ok' : 'bad'; if (!p.aec) why.push('非车规'); }
  else if (r.aec === 'preferred') { c.aec = p.aec ? 'ok' : 'warn'; }
  if (r.tempMax !== null) { c.temp = tempTop(p) >= r.tempMax ? 'ok' : 'bad'; if (c.temp === 'bad') why.push('温度范围不足'); }
  if (c.L === 'bad') why.unshift('感值不同');
  const v = Object.values(c);
  return { part: p, checks: c, fails: v.filter((x) => x === 'bad').length, warns: v.filter((x) => x === 'warn').length, reasons: why };
}

export function rank(r: Req): RankResult {
  // 感值：库里有同值就用同值；没有就退到最近的标称值，并标黄「需工程师确认」
  let lTarget = r.L, lExact = true, lNearest: number | null = null;
  if (r.L !== null && !PARTS.some((p) => Math.abs(p.L - (r.L ?? 0)) / (r.L ?? 1) < 0.01)) {
    const target = r.L;
    const near = PARTS.reduce((a, p) => (Math.abs(Math.log(p.L / target)) < Math.abs(Math.log(a / target)) ? p.L : a), PARTS[0]?.L ?? target);
    lTarget = near; lExact = false; lNearest = near;
  }
  const all = PARTS.map((p) => score(p, r, lTarget, lExact));
  const sameL = all.filter((s) => s.checks.L !== 'bad');
  const pref = (s: Scored): number => (r.aec === 'preferred' && !s.part.aec ? 1 : 0);
  const cmp = (a: Scored, b: Scored): number =>
    a.fails - b.fails || pref(a) - pref(b) || a.part.dcr - b.part.dcr || a.part.l * a.part.w * a.part.h - b.part.l * b.part.w * b.part.h;
  const sorted = [...sameL].sort(cmp);
  const top = sorted.slice(0, 3);
  const rest = sorted.slice(3).filter((s) => s.fails > 0);
  // 接近但不推荐：挑「不符合原因」不同的两款，各演示一种标红
  const near: Scored[] = [];
  const usedWhy = new Set(top.filter((s) => s.fails > 0).map((s) => s.reasons[0] ?? ''));
  for (const s of rest) { const w = s.reasons[0] ?? ''; if (!usedWhy.has(w)) { near.push(s); usedWhy.add(w); } if (near.length === 2) break; }
  for (const s of rest) { if (near.length === 2) break; if (!near.includes(s)) near.push(s); }
  return { top, near, fullMatch: sameL.filter((s) => s.fails === 0).length, pool: PARTS.length, lNearest };
}
