import type { Direction } from '../data/directions';
import { esc } from '../lib/util';

/** 方向屏左侧文字栏（与五张宣传图同一版式） */
export function dirText(d: Direction): string {
  const chips = d.chips.map((c, i) => `<span class="chip" data-a style="--d:${(1.1 + i * 0.12).toFixed(2)}s">${esc(c)}</span>${i < d.chips.length - 1 ? '<i class="arr" data-a style="--d:' + (1.15 + i * 0.12).toFixed(2) + 's">→</i>' : ''}`).join('');
  return `
  <div class="dir-text">
    <div class="eyebrow" data-a style="--d:.05s">COURSE ${d.id} · AI CAREER BOOTCAMP</div>
    <div class="tag" data-a style="--d:.12s">方向 ${d.id}<b>｜</b>${esc(d.name)}</div>
    <h1 class="h1" data-a style="--d:.22s">${esc(d.headPrefix)}<br>${esc(d.headline[0])}<em>${esc(d.headline[1])}</em></h1>
    <div class="lines" data-a style="--d:.45s">${d.lines.map((l) => `<p>${esc(l)}</p>`).join('')}</div>
    <p class="jobs" data-a style="--d:.6s">能接的活：${esc(d.jobs)}</p>
    <div class="chips">${chips}</div>
  </div>`;
}

export function src(s: string): string { return `<span class="src">${esc(s)}</span>`; }
