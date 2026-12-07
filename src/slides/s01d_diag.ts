import type { Slide } from '../deck/types';
import { $, $$, esc, frag } from '../lib/util';

// 现场诊断：大屏三问，主讲可直接在栏里打字记录（存 localStorage，刷新不丢）；讲者预览里只读
const QS = [
  { k: '哪件事最花时间？', hint: '每天、每周重复做，最占人力的一件事' },
  { k: '能不能交给 AI？', hint: '有没有资料可学、规则清不清楚、出错谁把关' },
  { k: '先做哪一步？', hint: '1 个月试点，第一步先做什么' },
];
const STORE = 'bootcamp-diag-v1';

export const s01d: Slide = {
  id: 'diag', title: '现场诊断', minutes: 5, scene: 'diag', recSeconds: 8,
  notes: '请一位企业主现场回答三问，主讲点栏位直接打字记录（Esc 退出输入，翻页键恢复）。\n只问不评：记下原话，不当场报价、不承诺效果。\n记录只存在这台电脑浏览器里；右下「清空」可擦掉。',
  build(ctx) {
    const cols = QS.map((q, i) => `
      <div class="dg-col" data-a style="--d:${(0.3 + i * 0.18).toFixed(2)}s">
        <div class="dg-q"><b>${i + 1}</b><strong>${esc(q.k)}</strong></div>
        <p class="dg-hint">${esc(q.hint)}</p>
        <textarea class="dg-in" data-i="${i}" placeholder="现场记录…" spellcheck="false" ${ctx.preview ? 'readonly tabindex="-1"' : ''}></textarea>
      </div>`).join('');
    return frag(`
      <div class="diag">
        <div class="dg-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 5 · 方向 D · FDE · 现场诊断 · 5 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">现场诊断：<em>三个问题</em></h1>
          <p class="lead" data-a style="--d:.25s">FDE 进企业第一天问的，就是这三件事。</p>
        </div>
        <div class="dg-cols">${cols}</div>
        <button class="dg-clear" type="button">清空记录</button>
      </div>`);
  },
  enter(root) {
    const ins = $$(root, '.dg-in') as HTMLTextAreaElement[];
    let saved: string[] = [];
    try { saved = JSON.parse(localStorage.getItem(STORE) ?? '[]') as string[]; } catch { saved = []; }
    ins.forEach((t, i) => {
      t.value = saved[i] ?? '';
      t.oninput = () => { try { localStorage.setItem(STORE, JSON.stringify(ins.map((x) => x.value))); } catch { /* 隐私模式忽略 */ } };
      t.onkeydown = (e) => { if (e.key === 'Escape') { e.stopPropagation(); t.blur(); } };
    });
    $(root, '.dg-clear').onclick = () => {
      ins.forEach((x) => { x.value = ''; });
      try { localStorage.removeItem(STORE); } catch { /* ignore */ }
    };
  },
  leave(root) { (root.querySelector('.dg-in:focus') as HTMLElement | null)?.blur(); },
};
