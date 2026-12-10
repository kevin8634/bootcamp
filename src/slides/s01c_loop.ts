import type { Slide } from '../deck/types';
import { GAP, LOOP } from '../data/enterprise';
import { esc, frag } from '../lib/util';
import { src } from './common';

export const s01c: Slide = {
  id: 'loop', title: '企业怎么落地：我们的闭环', minutes: 3, scene: 'loop', recSeconds: 12,
  notes: '先讲为什么企业自己做不起来：缺清晰可量化的场景、数据基础薄弱，需要有人进场「翻译」需求（这就是 FDE，前线部署工程师）。\n再讲闭环五步：诊断 → 1 个月试点 → 推广 → 培养接手的人 → 运维陪跑。重点是第 4 步：我们不只帮你做，还帮你培养以后能维护的人。\n右下是正在进行的案例：首个 FDE 客户 12 月启动调研。客户名称未获同意前不要说。\n一句话：我们帮企业把 AI 用进业务，再把能接手的人培养出来。',
  build() {
    const n = LOOP.length, R = 268, cx = 360, cy = 360;
    const nodes = LOOP.map((s, i) => {
      const a = (-90 + (i * 360) / n) * Math.PI / 180;
      const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
      return `<div class="lnode${i === 3 ? ' gold' : ''}" data-a style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;--d:${(0.5 + i * 0.3).toFixed(2)}s"><b>${i + 1}</b><strong>${esc(s.k)}</strong><span>${esc(s.v)}</span></div>`;
    }).join('');
    const gap = GAP.map((f) => `<p>${esc(f.text)}${src(f.src)}</p>`).join('') + '<p class="gap-w">FDE 效果参差的根子：驻场的是技术，不是业务责任人——做了演示、没进流程，人一走就停。</p>';
    return frag(`
      <div class="loop split">
        <div class="loop-left">
          <div class="eyebrow" data-a style="--d:.05s">PART 2 · 给企业 · FDE · 落地闭环 · 3 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">企业怎么落地？<br><em>帮你做，也帮你培养人</em></h1>
          <div class="gap" data-a style="--d:.35s"><small>为什么企业自己做不起来</small>${gap}<p class="gap-k">所以需要有人进场，把业务需求「翻译」成能用的 AI——这就是 FDE（前线部署工程师）。</p></div>
          <div class="case" data-a style="--d:2.2s">
            <div class="case-tag">进行中的案例</div>
            <strong>一个正在进行的案例 · 2026 年 12 月启动调研</strong>
            <p>按闭环五步推进：先诊断，再做 1 个月试点，用省下的时间和人力说话。结果择期公布。</p>
          </div>
        </div>
        <div class="loop-vis">
          <svg class="loop-ring" viewBox="0 0 720 720" width="720" height="720"><circle cx="360" cy="360" r="268"/></svg>
          <div class="loop-core" data-a style="--d:.3s"><small>起士妙动 × 训练营</small><strong>企业场景</strong><i>⇆</i><strong>人才供给</strong></div>
          ${nodes}
        </div>
      </div>`);
  },
};
