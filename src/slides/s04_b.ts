import type { Slide } from '../deck/types';
import { dirById } from '../data/directions';
import { $, $$, asset, esc, frag, Timers } from '../lib/util';
import { dirText } from './common';

const d = dirById('B');
interface Clip { title: string; src: string; poster: string; vertical?: boolean; contain?: boolean }
const CLIPS: Clip[] = [
  { title: '起士妙动企业宣传片', src: 'media/promo.mp4', poster: 'media/promo.jpg' },
  { title: 'AI MV 连播', src: 'media/mv.mp4', poster: 'media/mv.jpg' },
  { title: 'AI 电影级短片', src: 'media/aifilm.mp4', poster: 'media/aifilm.jpg' },
  { title: '《暗夜入侵》白模预演→成片', src: 'media/night.mp4', poster: 'media/night.jpg', contain: true },
  { title: 'AI 高燃打斗戏 · Agent 工作流', src: 'media/fight.mp4', poster: 'media/fight.jpg' },
];
const timers = new Timers();

export const s04: Slide = {
  id: 'dirB', title: '方向 B · AI 视频、短视频与数字人', minutes: 20, scene: 'B', recSeconds: 10,
  notes: '鼠标停在下方胶片上，大屏就切到那支片子（静音）。点大屏可全屏带声音播放。\n现场拆解：起士妙动宣传片从一句创意到成片的五步。\n提醒：AI 漫剧低端承制在打价格战，有价值的是导演 / 分镜 / 叙事能力和企业营销视频。不要说「零基础接单月入过万」。\n左下角是正式课讲师梁斌老师（Abin，AIGC 短剧全流程导演，深耕短剧与影视制作 6 年，操盘 100+ 部海内外短剧），点开看介绍。正式课：初级线下 2 天 10 节（镜头语言与光影、多工具出图、角色一致、分镜关键帧、运镜与首尾帧、配音口型与剪辑、对话戏，带走 1 部完整短片）；高级 2 周内线下 4 天 16 节（导演思维与电影美学、三维白模预演与控机、人物站位调度、微表情与大场面控片、精剪修补、调色混音、1v1 逐帧审片，打磨 1 部代表作）。公开课不讲价格。',
  build(ctx) {
    const cells = [...CLIPS, ...CLIPS].map((c, i) => `
      <div class="fcell" data-i="${i % CLIPS.length}"><img src="${asset(c.poster)}" alt="${esc(c.title)}" loading="lazy" width="320" height="180"><span>${esc(c.title)}</span></div>`).join('');
    const root = frag(`
      <div class="dir split">
        ${dirText(d, { eyebrow: 'PART 4 · 给想转行的人 · 方向 B · 20 分钟' })}
        <div class="dir-vis">
          <div class="monitor" data-a style="--d:.3s">
            <video class="mon-v" data-auto muted loop playsinline preload="none" src="${asset(CLIPS[0]!.src)}" poster="${asset(CLIPS[0]!.poster)}"></video>
            <div class="mon-cap"><i>●</i> <span>${esc(CLIPS[0]!.title)}</span><b>点击全屏播放（有声）</b></div>
          </div>
          <button type="button" class="a-teacher b-teacher" data-a style="--d:1.2s" aria-label="查看梁斌老师介绍">
            <img src="${asset('img/lb_avatar.webp')}" alt="梁斌老师" width="240" height="240">
            <div class="at-body">
              <div class="at-name"><span>正式课讲师</span><b>梁斌</b><em>Abin · AIGC 短剧全流程导演 · 6 年 · 操盘 100+ 部海内外短剧</em></div>
              <div class="at-course"><span><b>初级</b>线下 2 天 10 节，带走 1 部短片</span><span><b>高级</b>线下 4 天 16 节，打磨 1 部代表作</span></div>
            </div>
          </button>
        </div>
        <div class="filmstrip" data-a style="--d:.7s"><div class="ftrack">${cells}</div></div>
      </div>`);
    root.querySelector('.b-teacher')?.addEventListener('click', () => ctx.openMedia({ kind: 'image', src: asset('img/lb_poster.webp'), title: '方向 B 正式课讲师 · 梁斌 Abin · AIGC 短剧全流程导演' }));
    const mon = $(root, '.monitor');
    mon.addEventListener('click', () => {
      const i = Number(mon.dataset.i ?? 0); const c = CLIPS[i]; if (!c) return;
      ctx.openMedia({ kind: 'video', src: asset(c.src), poster: asset(c.poster), title: c.title, vertical: c.vertical });
    });
    return root;
  },
  enter(root, ctx) {
    const mon = $(root, '.monitor');
    const v = $(root, '.mon-v') as HTMLVideoElement;
    const cap = $(root, '.mon-cap span');
    const cells = $$(root, '.fcell');
    let curI = 0;
    const pick = (i: number): void => {
      if (i === curI && v.getAttribute('src')) return;
      const c = CLIPS[i]; if (!c) return;
      curI = i; mon.dataset.i = String(i);
      mon.classList.toggle('vert', !!(c.vertical || c.contain));
      v.poster = asset(c.poster); v.src = asset(c.src); v.muted = false; void v.play().catch(() => { v.muted = true; void v.play().catch(() => undefined); });
      cap.textContent = c.title;
      cells.forEach((x) => x.classList.toggle('on', Number(x.dataset.i) === i));
    };
    mon.dataset.i = '0';
    cells.forEach((c) => { c.onmouseenter = () => pick(Number(c.dataset.i)); c.onclick = () => pick(Number(c.dataset.i)); });
    cells.forEach((x) => x.classList.toggle('on', Number(x.dataset.i) === 0));
    if (ctx.rec) { let k = 0; timers.every(2500, () => { k = (k + 1) % CLIPS.length; pick(k); }); }
  },
  leave() { timers.clear(); },
};
