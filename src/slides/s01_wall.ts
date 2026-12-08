import type { Ctx, MediaItem, Slide } from '../deck/types';
import { $$, asset, esc, frag, Timers } from '../lib/util';

interface Work { title: string; tag: string; poster: string; media?: MediaItem; goto?: string }
const WORKS: Work[] = [
  { title: '起士妙动企业宣传片', tag: 'AI 视频', poster: 'media/promo.jpg', media: { kind: 'video', src: 'media/promo.mp4', poster: 'media/promo.jpg', title: '起士妙动企业宣传片' } },
  { title: 'FDE 企业 AI 驻场服务', tag: '企业落地', poster: 'media/fde.jpg', media: { kind: 'video', src: 'media/fde.mp4', poster: 'media/fde.jpg', title: 'FDE 企业 AI 驻场服务介绍' } },
  { title: 'MV《星海问道》《一光日》', tag: 'AI MV', poster: 'media/mv.jpg', media: { kind: 'video', src: 'media/mv.mp4', poster: 'media/mv.jpg', title: 'AI MV 连播：深空 2.0 主题曲《星海问道》+《一光日》（各 1 分钟）' } },
  { title: 'AI 游戏开发', tag: 'AI 游戏', poster: 'media/game.jpg', media: { kind: 'video', src: 'media/game.mp4', poster: 'media/game.jpg', title: 'AI 游戏开发' } },
  { title: '暗岩传说 · UE', tag: 'AI 游戏', poster: 'media/ue.jpg', media: { kind: 'video', src: 'media/ue.mp4', poster: 'media/ue.jpg', title: '暗岩传说 · UE 画面', vertical: true } },
  { title: '创世计划 · 七个学习世界', tag: 'AI 网站', poster: 'img/starhelm.webp', media: { kind: 'iframe', src: 'https://kevin8634.github.io/', fallback: 'media/genesis.mp4', poster: 'media/genesis.jpg', title: '创世计划 · kevin8634.github.io' } },
  { title: 'AI 短视频 · 双鼠 IP', tag: 'AI 视频', poster: 'media/shortvideo.jpg', media: { kind: 'video', src: 'media/shortvideo.mp4', poster: 'media/shortvideo.jpg', title: 'AI 短视频创作（ComfyUI / LibTV 工作流）' } },
  { title: '《暗岩秘典》AI 游戏创作课', tag: 'AI 教学', poster: 'img/edu1.webp', media: { kind: 'video', src: 'media/course.mp4', poster: 'media/course.jpg', title: '《暗岩秘典》AI 游戏创作课', vertical: true } },
  { title: '企业 AI 赋能方案', tag: '企业落地', poster: 'img/e_office.webp', goto: 'dirE' }, // 跳到 FDE（方向 D）段第一屏；屏 id 沿用 dirE，按 id 跳，不怕顺序调整
];

const resolve = (m: MediaItem): MediaItem => ({
  ...m,
  src: m.kind === 'iframe' ? m.src : asset(m.src),
  poster: m.poster ? asset(m.poster) : undefined,
  fallback: m.fallback ? asset(m.fallback) : undefined,
});

const timers = new Timers();
let angle = 0;

export const s01: Slide = {
  id: 'wall', title: '我们用 AI 真做出来的', minutes: 15, scene: 'wall', recSeconds: 10,
  notes: '先放起士妙动宣传片（点第一张卡，全屏带声音）。\n然后逐张点开：FDE、MV 连播（2 分钟）、AI 游戏开发、UE、创世计划（联网时现场打开，断网自动换录屏）。\n要点：今天看到的每个画面，都是团队用 AI 真做出来的项目，不是素材网的图。\n鼠标停在环上会暂停旋转。',
  build(ctx: Ctx) {
    const n = WORKS.length;
    const cards = WORKS.map((w, i) => `
      <button class="wcard" data-i="${i}" style="--i:${i};--n:${n}">
        <img src="${asset(w.poster)}" alt="${esc(w.title)}" loading="lazy" width="480" height="270">
        <span class="wtag">${esc(w.tag)}</span>
        <span class="wtitle">${esc(w.title)}</span>
        <span class="wplay">${w.goto !== undefined ? '查看 →' : '▶'}</span>
      </button>`).join('');
    const root = frag(`
      <div class="wall">
        <div class="wall-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 1 · 开场 · 真实作品 · 15 分钟</div>
          <h1 class="h1" data-a style="--d:.15s">我们用 AI <em>真做出来的</em></h1>
          <p class="lead" data-a style="--d:.3s">下面每一个画面，都是我们团队用 AI 真做出来的项目。点开任意一张，全屏播放。</p>
        </div>
        <div class="ring-wrap"><div class="ring">${cards}</div></div>
      </div>`);
    $$(root, '.wcard').forEach((b) => b.addEventListener('click', () => {
      const w = WORKS[Number(b.dataset.i)]; if (!w) return;
      if (w.goto !== undefined) ctx.gotoId(w.goto);
      else if (w.media) ctx.openMedia(resolve(w.media));
    }));
    return root;
  },
  enter(root, ctx) {
    const ring = root.querySelector('.ring') as HTMLElement;
    const cards = $$(root, '.wcard');
    let hover = false;
    ring.onmouseenter = () => { hover = true; };
    ring.onmouseleave = () => { hover = false; };
    const R = ctx.portrait ? 300 : 700;
    const n = cards.length;
    let last = performance.now();
    angle = -18;
    timers.loop((t) => {
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      if (!hover) angle += dt * (ctx.rec ? 9 : 6);
      cards.forEach((c, i) => {
        const a = ((i / n) * 360 + angle) * Math.PI / 180;
        const x = Math.sin(a) * R, z = (Math.cos(a) - 1) * (ctx.portrait ? 520 : 760);
        const front = (Math.cos(a) + 1) / 2;
        c.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${((1 - front) * -60).toFixed(1)}px,${z.toFixed(1)}px) rotateY(${(-Math.sin(a) * 24).toFixed(1)}deg)`;
        c.style.zIndex = String(Math.round(front * 100));
        c.style.opacity = (0.35 + front * 0.65).toFixed(3);
        c.style.filter = `brightness(${(0.45 + front * 0.6).toFixed(3)})`;
      });
    });
  },
  leave() { timers.clear(); },
};
