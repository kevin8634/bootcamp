import type { Slide } from '../deck/types';
import { DIRECTIONS } from '../data/directions';
import { CAMP_NAME } from '../data/brand';
import { asset, esc, frag } from '../lib/util';

export const s10: Slide = {
  id: 'route', title: '第一步怎么走', minutes: 15, scene: 'route', recSeconds: 12,
  notes: '四颗星连成一条航线：每个方向给一个「明天就能开始」的第一步。\n最后定格海报：一句话收尾「我们帮企业把 AI 用进业务，再把能接手的人培养出来」；宣布彩蛋：参会即免费领取 AI 自动剪辑课。\n答疑。',
  build() {
    const pts = [[250, 330], [700, 230], [1150, 330], [1600, 230]];
    const stars = DIRECTIONS.map((d, i) => {
      const p = pts[i] ?? [0, 0];
      return `<div class="rstar" style="left:${p[0]}px;top:${p[1]}px;--c:${d.color};--d:${(0.5 + i * 0.35).toFixed(2)}s">
        <i></i><div class="rs-card"><b>${d.id} · ${esc(d.short)}</b><p>${esc(d.firstStep)}</p></div></div>`;
    }).join('');
    const poly = pts.map((p) => p.join(',')).join(' ');
    return frag(`
      <div class="route">
        <div class="route-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 8 · 第一步 + 答疑 · 15 分钟</div>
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
            <p class="poster-sub">我们帮企业把 AI <em>用进业务</em>，再把能接手的人<em>培养出来</em>。</p>
            <p>2026 年 12 月 19 日（周六）14:00–18:00 · 南山 深圳灣科技生態園 12座B棟3樓</p>
          </div>
          <div class="egg"><span class="egg-tag">彩蛋</span><small>参会即免费领取</small><strong>AI 自动剪辑课</strong></div>
        </div>
      </div>`);
  },
};
