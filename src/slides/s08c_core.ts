import type { Slide } from '../deck/types';
import { CORE, CORE_FACT, CORE_QUOTE } from '../data/facts';
import { esc, frag } from '../lib/util';
import { src } from './common';

// v0.3.2：AI 时代的核心竞争力，放在三条路 s08 之后、投票 s09 之前
export const s08c: Slide = {
  id: 'core', title: 'AI 时代的核心竞争力', minutes: 6, scene: 'core', recSeconds: 12,
  notes: '三条路不管走哪条，靠的都是这六项。每项一句话 + 一个今天屏上出现过的例子（选型助手的「工程师已核对」= 判断与负责）。\n最后停在金句上，念一遍再翻页。\n依据一行：麦肯锡 MGI 2026-09 报告，美国招聘数据，口径说清楚。',
  build() {
    const cards = CORE.map((c, i) => `
      <div class="core-card" data-a style="--d:${(0.3 + i * 0.14).toFixed(2)}s">
        <b>${i + 1}</b>
        <div><strong>${esc(c.k)}</strong><p>${esc(c.v)}</p></div>
      </div>`).join('');
    return frag(`
      <div class="core">
        <div class="core-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 7 · 给想转行的人 · 核心竞争力 · 6 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">AI 时代的<em>核心竞争力</em></h1>
        </div>
        <div class="core-grid">${cards}</div>
        <div class="core-quote" data-a style="--d:1.4s"><p>${esc(CORE_QUOTE[0])}<br><em>${esc(CORE_QUOTE[1])}</em></p></div>
        <p class="core-src" data-a style="--d:1.8s">依据：${esc(CORE_FACT.text)}${src(CORE_FACT.src)}</p>
      </div>`);
  },
};
