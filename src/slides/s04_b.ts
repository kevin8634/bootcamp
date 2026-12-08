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
  { title: 'AI 短视频 · 双鼠 IP', src: 'media/shortvideo.mp4', poster: 'media/shortvideo.jpg' },
  { title: 'LibTV 分镜工作台', src: 'media/libtv.mp4', poster: 'media/libtv.jpg', vertical: true },
  { title: '网站开发宣传段落', src: 'media/web.mp4', poster: 'media/web.jpg' },
  { title: '《暗岩秘典》课程片', src: 'media/course.mp4', poster: 'media/course.jpg', vertical: true },
];
const timers = new Timers();

export const s04: Slide = {
  id: 'dirB', title: '方向 B · AI 视频、短视频与数字人', minutes: 25, scene: 'B', recSeconds: 10,
  notes: '鼠标停在下方胶片上，大屏就切到那支片子（静音）。点大屏可全屏带声音播放。\n现场拆解：起士妙动宣传片从一句创意到成片的五步。\n提醒：AI 漫剧低端承制在打价格战，有价值的是导演 / 分镜 / 叙事能力和企业营销视频。不要说「零基础接单月入过万」。',
  build(ctx) {
    const cells = [...CLIPS, ...CLIPS].map((c, i) => `
      <div class="fcell" data-i="${i % CLIPS.length}"><img src="${asset(c.poster)}" alt="${esc(c.title)}" loading="lazy" width="320" height="180"><span>${esc(c.title)}</span></div>`).join('');
    const root = frag(`
      <div class="dir split">
        ${dirText(d, { eyebrow: 'PART 3 · 方向 B · 合作讲师 · 25 分钟', badge: '合作讲师主讲' })}
        <div class="dir-vis">
          <div class="monitor" data-a style="--d:.3s">
            <video class="mon-v" data-auto muted loop playsinline preload="none" src="${asset(CLIPS[0]!.src)}" poster="${asset(CLIPS[0]!.poster)}"></video>
            <div class="mon-cap"><i>●</i> <span>${esc(CLIPS[0]!.title)}</span><b>点击全屏播放（有声）</b></div>
          </div>
          <p class="live" data-a style="--d:1s">${d.live}</p>
        </div>
        <div class="filmstrip" data-a style="--d:.7s"><div class="ftrack">${cells}</div></div>
      </div>`);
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
      v.poster = asset(c.poster); v.src = asset(c.src); v.muted = true; void v.play().catch(() => undefined);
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
