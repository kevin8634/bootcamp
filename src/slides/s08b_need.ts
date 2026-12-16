import type { Slide } from '../deck/types';
import { $, asset, esc, frag } from '../lib/util';
import { createNeedAi, createNeedCounter } from '../lib/needs';

let stop: (() => void) | null = null;
let stopAi: (() => void) | null = null;

export function needUrl(): string {
  const u = new URL(asset('need.html'), location.href);
  const s = new URLSearchParams(location.search).get('session'); if (s) u.searchParams.set('session', s);
  return u.href;
}

export const s08b: Slide = {
  id: 'need', title: '企业需求登记', minutes: 5, scene: 'need', recSeconds: 10,
  notes: '请在场的企业主扫码登记：公司、行业、最想先用 AI 解决的一件事、是否愿意接受免费诊断、需要哪类人才。约 1 分钟。\n联系方式只有我们后台能看到，不会公开。\n免费诊断名额本场限 3 家，按登记先后和场景匹配度联系。\n右边数字实时显示已登记企业数（不显示公司名）。\n满 3 家后，左边自动换成「AI 实时归纳 · 大家最想先解决的三件事」（智谱 GLM-4-Flash，只读行业、场景、痛点，不读公司名和联系方式；约 20 秒刷新一次，登记数不变不重算）。可顺着三件事点到对应方向。',
  build() {
    return frag(`
      <div class="need split">
        <div>
          <div class="eyebrow" data-a style="--d:.05s">PART 6 · 给企业 · 企业需求登记 · 5 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">你的企业，<br>先从<em>哪一件事</em>开始？</h1>
          <p class="lead" data-a style="--d:.3s">扫码 1 分钟，登记最想先用 AI 解决的事和需要的人才。</p>
          <ul class="need-list" data-a style="--d:.45s"><li>本场限 <em>3 家</em> 免费 AI 场景诊断</li><li>需要的人才，可由训练营定向培养</li><li>联系方式仅后台可见，不公开</li></ul>
          <div class="need-ai" hidden></div>
        </div>
        <div class="need-right">
          <div class="qr-card big" data-a style="--d:.4s">
            <canvas class="qr" width="420" height="420"></canvas>
            <div><strong>企业需求登记</strong><span>手机扫码 · 约 1 分钟</span><code class="need-url"></code></div>
          </div>
          <div class="need-count" data-a style="--d:.7s">已登记企业 <b>0</b> 家</div>
        </div>
      </div>`);
  },
  enter(root) {
    const url = needUrl();
    $(root, '.need-url').textContent = url.replace(/^https?:\/\//, '');
    const cv = $(root, '.qr') as HTMLCanvasElement;
    if (!cv.dataset.done) void import('qrcode').then((QR) => QR.toCanvas(cv, url, { width: 420, margin: 1, color: { dark: '#060C1C', light: '#ffffff' } })).then(() => { cv.dataset.done = '1'; }).catch(() => undefined);
    const b = $(root, '.need-count b');
    stop = createNeedCounter((n) => { b.textContent = String(n); });
    const list = $(root, '.need-list'); const box = $(root, '.need-ai');
    stopAi = createNeedAi((a) => {
      if (!a) { box.hidden = true; list.style.display = ''; return; }
      box.innerHTML = `<div class="na-h"><strong>AI 实时归纳 · 大家最想先解决的三件事</strong><span>智谱 GLM-4-Flash · 基于 ${a.n} 家登记</span></div><ol>${a.top.map((x, i) => `<li><b>${i + 1}</b><div><p><strong>${esc(x.t)}</strong>${x.dir ? `<em>${esc(x.dir)}</em>` : ''}</p><small>${esc(x.why)}</small></div></li>`).join('')}</ol>`;
      list.style.display = 'none'; box.hidden = false;
    });
  },
  leave() { stop?.(); stop = null; stopAi?.(); stopAi = null; },
};
