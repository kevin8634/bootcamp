import type { Slide } from '../deck/types';
import { $, $$, esc, frag } from '../lib/util';
import { diagnoseSmart } from '../features/diag/ai';

// 现场诊断：大屏三问，主讲可直接在栏里打字记录（存 localStorage，刷新不丢）；讲者预览里只读
const QS = [
  { k: '哪件事最花时间？', hint: '每天、每周重复做，最占人力的一件事' },
  { k: '能不能交给 AI？', hint: '有没有资料可学、规则清不清楚、出错谁把关' },
  { k: '先做哪一步？', hint: '1 个月试点，第一步先做什么' },
];
const STORE = 'bootcamp-diag-v1';
// 演示案例：现场没人愿意上台时，一键填入三栏，再点「生成诊断」（不写公司名、数字目标、价格）
const CASES = [
  { name: '替代料询问', a: ['每天回客户替代料询问', '有规格书和选型表，最后工程师确认', '先把规格书整理进去'] },
  { name: '海外询报价', a: ['每天用英文回海外询价邮件、跟进报价', '有历史报价单和邮件模板，业务主管审核', '先把常见询价整理成模板'] },
];
let keyH: ((e: KeyboardEvent) => void) | null = null;

export const s01d: Slide = {
  id: 'diag', title: '现场诊断', minutes: 8, scene: 'diag', recSeconds: 8,
  notes: '请一位企业主现场回答三问，主讲点栏位直接打字记录（Esc 退出输入，翻页键恢复）。\n若现场没人愿意上台：点「载入演示案例」（替代料询问）或「案例 2 · 询报价」，三栏自动填好，再点「生成诊断」演示一遍。\n问完点「生成诊断」（或按 D），用 1 分钟读结果卡，再引导扫码登记。\n结果卡由智谱 GLM-4-Flash 实时生成（约 5–10 秒；断网或 20 秒无响应自动改用本机规则，卡片左上角会标明来源），是现场初步判断：不报价、不承诺效果。记录只存在这台电脑浏览器里；「清空记录」可擦掉。',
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
          <div class="eyebrow" data-a style="--d:.05s">PART 6 · 给企业 · 现场诊断 · 8 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">现场诊断：<em>三个问题</em></h1>
          <p class="lead" data-a style="--d:.25s">FDE 进企业第一天问的，就是这三件事。</p>
        </div>
        <div class="dg-body"><div class="dg-cols">${cols}</div><div class="dg-res" hidden></div></div>
        <div class="dg-tools"><span class="dg-msg" aria-live="polite"></span><button class="dg-case" type="button" data-c="0" title="填入演示案例 1：替代料询问">载入演示案例</button><button class="dg-case alt" type="button" data-c="1" title="填入演示案例 2：海外询报价">案例 2 · 询报价</button><button class="dg-go" type="button" title="快捷键 D">生成诊断 <kbd>D</kbd></button><button class="dg-clear" type="button">清空记录</button></div>
      </div>`);
  },
  enter(root, ctx) {
    const ins = $$(root, '.dg-in') as HTMLTextAreaElement[];
    const res = $(root, '.dg-res');
    const msg = $(root, '.dg-msg');
    let saved: string[] = [];
    try { saved = JSON.parse(localStorage.getItem(STORE) ?? '[]') as string[]; } catch { saved = []; }
    const hide = (): void => { res.hidden = true; res.innerHTML = ''; root.classList.remove('dg-showing'); };
    ins.forEach((t, i) => {
      t.value = saved[i] ?? '';
      t.oninput = () => { msg.textContent = ''; msg.classList.remove('ok'); try { localStorage.setItem(STORE, JSON.stringify(ins.map((x) => x.value))); } catch { /* 隐私模式忽略 */ } };
      t.onkeydown = (e) => { if (e.key === 'Escape') { e.stopPropagation(); t.blur(); } };
    });
    hide(); msg.textContent = '';
    let busy = false;
    const go = $(root, '.dg-go') as HTMLButtonElement;
    const run = async (): Promise<void> => {
      if (busy) return;
      const v = ins.map((x) => x.value.trim());
      const [v0 = '', v1 = '', v2 = ''] = v;
      const miss = [0, 1].filter((i) => !v[i]);
      if (miss.length) {
        msg.classList.remove('ok');
        msg.textContent = `先填写第 ${miss.map((i) => i + 1).join('、')} 栏，再生成诊断`;
        ins[miss[0] ?? 0]?.focus();
        return;
      }
      busy = true; go.disabled = true; root.classList.add('dg-busy');
      msg.classList.remove('ok'); msg.innerHTML = '<i class="dg-spin"></i>AI 正在分析三栏原话…';
      const d = await diagnoseSmart(v0, v1, v2);
      busy = false; go.disabled = false; root.classList.remove('dg-busy');
      msg.textContent = d.note; if (!d.note) msg.classList.remove('ok');
      if (!root.isConnected) return;
      const ai = d.src === 'ai';
      const verdictCls = d.verdict === '适合先试点' ? 'go' : 'wait';
      res.innerHTML = `
        <div class="dr-head" data-a style="--d:0s"><strong>初步诊断</strong><span class="dr-src-tag ${ai ? 'ai' : ''}">${ai ? '智谱 GLM-4-Flash 实时生成' : '本机规则'}</span><span class="dr-flag">现场初步判断，需面谈确认</span><button class="dr-close" type="button">返回三问</button></div>
        <div class="dr-grid">
          <div class="dr-box" data-a style="--d:.08s"><h3><b>1</b>场景归类</h3>
            ${d.scenes.map((s, i) => `<div class="dr-scene${i ? ' sub' : ''}">${s.id === 'G' ? '' : `<em>${s.id}</em>`}<span>${esc(s.name)}</span></div>`).join('')}
            <p class="dr-desc">${esc(d.scenes[0]?.desc ?? '')}</p>
            <p class="dr-src">依据第 1 栏：「${esc(v0.slice(0, 40))}${v0.length > 40 ? '…' : ''}」</p></div>
          <div class="dr-box" data-a style="--d:.16s"><h3><b>2</b>AI 适合度</h3>
            <ul class="dr-fit">${d.fit.map((f) => `<li class="${f.ok ? 'ok' : 'tbd'}"><i>${f.ok ? '✓' : '?'}</i><span>${esc(f.k)}</span><small>${ai ? esc(f.hit ?? '') : (f.ok ? '提到「' + esc(f.hit ?? '') + '」' : '待确认')}</small></li>`).join('')}</ul>
            <p class="dr-verdict ${verdictCls}"><strong>${esc(d.verdict)}</strong>${esc(d.verdictNote)}</p></div>
          <div class="dr-box gold" data-a style="--d:.24s"><h3><b>3</b>建议的 1 个月试点</h3>
            <p class="dr-step"><small>第一步${ai ? '（AI 建议）' : (d.stepFromUser ? '（企业主原话）' : '（建议）')}</small>${esc(d.step)}</p>${d.risk ? `<p class="dr-risk"><b>注意</b>${esc(d.risk)}</p>` : ''}
            <ol class="dr-plan"><li><b>第 1 周</b>整理资料、写清规则</li><li><b>第 2–3 周</b>AI 起草、人来确认，边用边调</li><li><b>第 4 周</b>按下面的指标复盘，决定扩不扩</li></ol></div>
        </div>
        <div class="dr-foot" data-a style="--d:.32s">
          <div class="dr-metrics"><h3><b>4</b>验收看什么</h3><div>${d.metrics.map((m) => `<span>${esc(m)}</span>`).join('')}</div></div>
          <div class="dr-next"><h3><b>5</b>下一步</h3><button class="dr-go" type="button">扫码登记，预约 2 周场景诊断 →</button></div>
        </div>`;
      res.hidden = false; root.classList.add('dg-showing');
      $(res, '.dr-close').onclick = hide;
      $(res, '.dr-go').onclick = () => ctx.gotoId('need');
    };
    go.onclick = () => { void run(); };
    ($$(root, '.dg-case') as HTMLButtonElement[]).forEach((b) => {
      b.onclick = () => {
        const c = CASES[Number(b.dataset.c)];
        if (!c) return;
        ins.forEach((x, i) => { x.value = c.a[i] ?? ''; });
        try { localStorage.setItem(STORE, JSON.stringify(ins.map((x) => x.value))); } catch { /* 隐私模式忽略 */ }
        hide();
        msg.textContent = `已载入演示案例：${c.name} → 点「生成诊断」`;
        msg.classList.add('ok');
      };
    });
    $(root, '.dg-clear').onclick = () => {
      ins.forEach((x) => { x.value = ''; });
      hide(); msg.textContent = '';
      try { localStorage.removeItem(STORE); } catch { /* ignore */ }
    };
    if (keyH) window.removeEventListener('keydown', keyH);
    keyH = (e: KeyboardEvent) => {
      if (ctx.preview || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (e.key === 'd' || e.key === 'D') { e.preventDefault(); if (res.hidden) void run(); else hide(); }
    };
    if (!ctx.preview) { window.addEventListener('keydown', keyH); } else { keyH = null; }
  },
  leave(root) {
    (root.querySelector('.dg-in:focus') as HTMLElement | null)?.blur();
    if (keyH) { window.removeEventListener('keydown', keyH); keyH = null; }
  },
};
