import type { Slide } from '../deck/types';
import { DIRECTIONS } from '../data/directions';
import { CAMP_NAME } from '../data/brand';
import { asset, esc, frag } from '../lib/util';

export const s10: Slide = {
  id: 'route', title: '第一步怎么走', minutes: 15, scene: 'route', recSeconds: 12,
  notes: '五颗星连成一条航线：每个方向给一个「明天就能开始」的第一步。\n最后定格海报：扫码报名，加入学员社群；下一期正式课教什么，按今天的投票决定。\n答疑。',
  build() {
    const pts = [[200, 330], [560, 230], [920, 330], [1280, 230], [1640, 330]];
    const stars = DIRECTIONS.map((d, i) => {
      const p = pts[i] ?? [0, 0];
      return `<div class="rstar" style="left:${p[0]}px;top:${p[1]}px;--c:${d.color};--d:${(0.5 + i * 0.35).toFixed(2)}s">
        <i></i><div class="rs-card"><b>${d.id} · ${esc(d.short)}</b><p>${esc(d.firstStep)}</p></div></div>`;
    }).join('');
    const poly = pts.map((p) => p.join(',')).join(' ');
    const signup = import.meta.env.VITE_SIGNUP_URL;
    return frag(`
      <div class="route">
        <div class="route-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 6 · 15 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">第一步<em>怎么走</em>？</h1>
        </div>
        <div class="route-map">
          <svg viewBox="0 0 1840 520" width="1840" height="520"><polyline class="rline" points="${poly}"/></svg>
          ${stars}
        </div>
        <div class="poster" data-a style="--d:2.4s">
          <img class="poster-logo" src="${asset('img/logo.png')}" alt="起士妙动 CHEESE MOVE" width="150" height="136">
          <div class="poster-text">
            <h2>${CAMP_NAME.replace('AI', '<em>AI</em>')}</h2>
            <p>第一期公开课 · 从会用到就业</p>
            <p class="poster-sub">下一期正式课教什么，<em>由你投票决定</em>。扫码报名，加入学员社群。</p>
          </div>
          <div class="signup">${signup ? '<canvas class="signup-qr" width="220" height="220"></canvas>' : '<div class="qr-ph">报名二维码<br><small>（待补）</small></div>'}<span>扫码报名</span></div>
        </div>
      </div>`);
  },
  enter(root) {
    const signup = import.meta.env.VITE_SIGNUP_URL;
    const cv = root.querySelector('.signup-qr');
    if (signup && cv instanceof HTMLCanvasElement && !cv.dataset.done) {
      void import('qrcode').then((QR) => QR.toCanvas(cv, signup, { width: 220, margin: 1 })).then(() => { cv.dataset.done = '1'; }).catch(() => undefined);
    }
  },
};
