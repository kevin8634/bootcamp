import type { Slide } from '../deck/types';
import { PACKS, PACK_RULES } from '../data/enterprise';
import { asset, esc, frag } from '../lib/util';

// v0.3.2：企业可以先做的四件事（四个标准化产品包），放在落地闭环 s01c 之后、现场诊断 s01d 之前
export const s01e: Slide = {
  id: 'packs', title: '企业可以先做的四件事', minutes: 4, scene: 'pack', recSeconds: 10,
  notes: '四个标准化产品包，企业挑一件先做，按闭环「先诊断、再 1 个月试点」推进。\nP1 就是刚才演示的选型助手，可点卡上「打开演示」。\n不报价、不点名任何企业；交付原则念一遍：数据留在境内、AI 起草人来确认、先诊断再试点、看业务指标验收。',
  build() {
    const cards = PACKS.map((p, i) => `
      <div class="pk-card${p.demo ? ' on' : ''}" data-n="${String(i + 1).padStart(2, '0')}" data-a style="--d:${(0.35 + i * 0.18).toFixed(2)}s">
        <div class="pk-top"><b>${esc(p.id)}</b>${p.demo ? `<a class="pk-demo" href="${asset('demo.html')}" target="_blank" rel="noopener">刚才演示的就是这个 ↗</a>` : ''}</div>
        <strong>${esc(p.k)}</strong>
        <p>${esc(p.v)}</p>
      </div>`).join('');
    const rules = PACK_RULES.map((r) => `<span>${esc(r)}</span>`).join('<i>·</i>');
    return frag(`
      <div class="packs">
        <div class="pk-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 5 · 方向 D · FDE · 先做的四件事 · 4 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">企业可以<em>先做的四件事</em></h1>
          <p class="lead" data-a style="--d:.25s">四个标准化产品包：挑一件，先诊断，再做 1 个月试点。</p>
        </div>
        <div class="pk-grid">${cards}</div>
        <div class="pk-rules" data-a style="--d:1.2s"><em>交付原则</em>${rules}</div>
      </div>`);
  },
};
