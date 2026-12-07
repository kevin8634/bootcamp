import type { Direction } from '../data/directions';
import { esc } from '../lib/util';

/** 方向屏左侧文字栏（与宣传图同一版式） */
export interface DirOpts { eyebrow?: string; name?: string; badge?: string; tagLabel?: string; lines?: string[]; jobs?: string }
export function dirText(d: Direction, o: DirOpts = {}): string {
  const chips = d.chips.map((c, i) => `<span class="chip" data-a style="--d:${(1.1 + i * 0.12).toFixed(2)}s">${esc(c)}</span>${i < d.chips.length - 1 ? '<i class="arr" data-a style="--d:' + (1.15 + i * 0.12).toFixed(2) + 's">→</i>' : ''}`).join('');
  return `
  <div class="dir-text">
    <div class="eyebrow" data-a style="--d:.05s">${esc(o.eyebrow ?? `企业需要的人 · 方向 ${d.id}`)}</div>
    <div class="tag-row" data-a style="--d:.12s"><div class="tag">${esc(o.tagLabel ?? `方向 ${d.id}`)}<b>｜</b>${esc(o.name ?? d.name)}</div>${o.badge ? `<span class="badge">${esc(o.badge)}</span>` : ''}</div>
    <h1 class="h1" data-a style="--d:.22s">${esc(d.headPrefix)}<br>${esc(d.headline[0])}<em>${esc(d.headline[1])}</em></h1>
    <div class="lines" data-a style="--d:.45s">${(o.lines ?? d.lines).map((l) => `<p>${esc(l)}</p>`).join('')}</div>
    <p class="jobs" data-a style="--d:.6s">能接的活：${esc(o.jobs ?? d.jobs)}</p>
    <div class="chips">${chips}</div>
  </div>`;
}

export function src(s: string): string { return `<span class="src">${esc(s)}</span>`; }
