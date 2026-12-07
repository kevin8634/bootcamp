import type { Slide } from '../deck/types';
import { $$, asset, esc, frag, Timers } from '../lib/util';

// 下午茶静态等待屏：作品海报交叉淡入循环（只动 opacity / transform）
const SHOWS = [
  { img: 'media/promo.jpg', t: '起士妙动宣传片' },
  { img: 'img/mv1.webp', t: 'MV《One Light》' },
  { img: 'img/game1.webp', t: '《暗岩秘典》浏览器 3D 游戏' },
  { img: 'img/starhelm.webp', t: '创世计划 · 七个学习世界' },
  { img: 'media/shortvideo.jpg', t: 'AI 短视频 · 双鼠 IP' },
  { img: 'media/ue.jpg', t: '暗岩传说 · UE' },
];
const timers = new Timers();

export const s04b: Slide = {
  id: 'tea', title: '下午茶 15:50–16:20', minutes: 30, scene: 'tea', recSeconds: 8, isBreak: true,
  notes: '茶歇等待屏，作品循环播放（无声）。\n16:15 提醒大家回座，16:20 接 AI 产品开发。',
  build() {
    const slides = SHOWS.map((s, i) => `<figure class="tea-f${i === 0 ? ' on' : ''}"><img src="${asset(s.img)}" alt="${esc(s.t)}" loading="lazy" width="1280" height="720"><figcaption>${esc(s.t)}</figcaption></figure>`).join('');
    return frag(`
      <div class="tea">
        <div class="tea-show">${slides}</div>
        <div class="tea-text">
          <div class="eyebrow" data-a style="--d:.05s">茶歇 · 15:50–16:20</div>
          <h1 class="h1" data-a style="--d:.15s">下午茶<em>时间</em></h1>
          <p class="lead" data-a style="--d:.3s">这些都是我们用 AI 真做出来的项目。</p>
          <div class="tea-next" data-a style="--d:.5s"><small>16:20 继续</small><strong>C · AI 产品开发 → D · FDE 企业落地</strong></div>
        </div>
      </div>`);
  },
  enter(root) {
    const figs = $$(root, '.tea-f');
    let i = 0;
    figs.forEach((f, k) => f.classList.toggle('on', k === 0));
    timers.every(5000, () => {
      figs[i]?.classList.remove('on');
      i = (i + 1) % figs.length;
      figs[i]?.classList.add('on');
    });
  },
  leave() { timers.clear(); },
};
