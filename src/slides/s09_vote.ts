import type { Slide } from '../deck/types';
import { DIRECTIONS, QUIZ } from '../data/directions';
import type { VoteCounts } from '../lib/vote';
import { $, $$, asset, esc, frag } from '../lib/util';

let unsub: (() => void) | null = null;

export function voteUrl(): string {
  const u = new URL(import.meta.env.VITE_VOTE_URL || asset('vote.html'), location.href);
  const p = new URLSearchParams(location.search);
  // 大屏带了 ?session= / ?vote= 时，二维码也带上，保证手机端投进同一场
  for (const k of ['session', 'vote']) { const v = p.get(k); if (v) u.searchParams.set(k, v); }
  return u.href;
}

export const s09: Slide = {
  id: 'vote', title: '哪个方向适合我', minutes: 10, scene: 'vote', recSeconds: 10,
  notes: '请大家扫码：手机上 4 道题自测，然后投一票。\n右边四颗星球（A AIGC 视觉 · B AI 视频与数字人 · C AI 产品开发 · D FDE）随票数实时变亮、变大；票数越多越亮。\n边等投票边念 4 道题，让大家对号入座。\n投票结果决定第一批正式课教什么。',
  build() {
    const planets = DIRECTIONS.map((d) => `
      <div class="planet-cell" data-id="${d.id}" style="--c:${d.color}">
        <div class="planet"><i></i></div>
        <div class="pl-count">0</div>
        <div class="pl-name"><b>${d.id}</b>${esc(d.short)}</div>
      </div>`).join('');
    const qs = QUIZ.map((q, i) => `<li data-a style="--d:${(0.5 + i * 0.12).toFixed(2)}s"><b>${i + 1}</b>${esc(q.q)}</li>`).join('');
    return frag(`
      <div class="vote">
        <div class="vote-left">
          <div class="eyebrow" data-a style="--d:.05s">PART 7 · 方向投票 · 10 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">哪个方向<em>适合我</em>？</h1>
          <div class="qr-card" data-a style="--d:.3s">
            <canvas class="qr" width="360" height="360"></canvas>
            <div><strong>手机扫码</strong><span>4 道题自测 + 投一票</span><code class="vote-url"></code></div>
          </div>
          <ol class="quiz">${qs}</ol>
        </div>
        <div class="vote-right">
          <div class="vote-total" data-a style="--d:.4s">已投 <b>0</b> 票 · 结果决定第一批正式课</div>
          <div class="planets" data-a style="--d:.5s">${planets}</div>
        </div>
      </div>`);
  },
  enter(root, ctx) {
    const url = voteUrl();
    $(root, '.vote-url').textContent = url.replace(/^https?:\/\//, '');
    const cv = $(root, '.qr') as HTMLCanvasElement;
    if (!cv.dataset.done) {
      void import('qrcode').then((QR) => QR.toCanvas(cv, url, { width: 360, margin: 1, color: { dark: '#060C1C', light: '#ffffff' } })).then(() => { cv.dataset.done = '1'; }).catch(() => undefined);
    }
    const cells = $$(root, '.planet-cell');
    const total = $(root, '.vote-total b');
    const render = (c: VoteCounts): void => {
      const sum = Object.values(c).reduce((a, b) => a + b, 0);
      const max = Math.max(1, ...Object.values(c));
      total.textContent = String(sum);
      cells.forEach((cell) => {
        const id = cell.dataset.id as keyof VoteCounts;
        const v = c[id] ?? 0;
        const share = v / max; // 相对最高票
        cell.style.setProperty('--k', share.toFixed(3));
        ($(cell, '.pl-count')).textContent = String(v);
        cell.classList.toggle('lead', sum > 0 && v === max);
      });
    };
    unsub = ctx.onVotes(render);
  },
  leave() { unsub?.(); unsub = null; },
};
