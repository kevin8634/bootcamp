import type { Slide } from '../deck/types';
import { $, asset, frag } from '../lib/util';
import { createNeedCounter } from '../lib/needs';

let stop: (() => void) | null = null;

export function needUrl(): string {
  const u = new URL(asset('need.html'), location.href);
  const s = new URLSearchParams(location.search).get('session'); if (s) u.searchParams.set('session', s);
  return u.href;
}

export const s08b: Slide = {
  id: 'need', title: '企业需求登记', minutes: 7, scene: 'need', recSeconds: 10,
  notes: '请在场的企业主扫码登记：公司、行业、最想先用 AI 解决的一件事、是否愿意接受免费诊断、需要哪类人才。约 1 分钟。\n联系方式只有我们后台能看到，不会公开。\n免费诊断名额本场限 3 家，按登记先后和场景匹配度联系。\n右边数字实时显示已登记企业数（不显示公司名）。',
  build() {
    return frag(`
      <div class="need split">
        <div>
          <div class="eyebrow" data-a style="--d:.05s">PART 5 · 方向 D · FDE · 企业需求登记 · 7 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">你的企业，<br>先从<em>哪一件事</em>开始？</h1>
          <p class="lead" data-a style="--d:.3s">扫码 1 分钟，登记最想先用 AI 解决的事和需要的人才。</p>
          <ul class="need-list" data-a style="--d:.45s"><li>本场限 <em>3 家</em> 免费 AI 场景诊断</li><li>需要的人才，可由训练营定向培养</li><li>联系方式仅后台可见，不公开</li></ul>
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
  },
  leave() { stop?.(); stop = null; },
};
