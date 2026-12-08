import type { Slide } from '../deck/types';
import { asset, frag, Timers } from '../lib/util';

// 下午茶：第 2 页作品墙视频按顺序自动连播（默认静音，点画面开/关声音；只动 opacity）
const SHOWS = [
  { src: 'media/promo.mp4', poster: 'media/promo.jpg', t: '起士妙动企业宣传片' },
  { src: 'media/fde.mp4', poster: 'media/fde.jpg', t: 'FDE 企业 AI 驻场服务' },
  { src: 'media/mv.mp4', poster: 'media/mv.jpg', t: 'MV《星海问道》《一光日》' },
  { src: 'media/aifilm.mp4', poster: 'media/aifilm.jpg', t: 'AI 电影级短片' },
  { src: 'media/night.mp4', poster: 'media/night.jpg', t: '《暗夜入侵》白模预演→成片' },
  { src: 'media/game.mp4', poster: 'media/game.jpg', t: 'AI 游戏开发' },
];
const timers = new Timers();

export const s04b: Slide = {
  id: 'tea', title: '下午茶 15:50–16:20', minutes: 30, scene: 'tea', recSeconds: 8, isBreak: true,
  notes: '茶歇等待屏：第 2 页作品墙 6 支视频自动连播，约 12 分 45 秒一轮，循环。默认静音，点画面开声音。\n16:15 提醒大家回座，16:20 接 AI 产品开发。',
  build() {
    return frag(`
      <div class="tea">
        <div class="tea-show"><video class="tea-v" muted playsinline preload="auto"></video><span class="tea-cap"></span><span class="tea-snd">🔇 点画面开声音</span></div>
        <div class="tea-text">
          <div class="eyebrow" data-a style="--d:.05s">茶歇 · 15:50–16:20</div>
          <h1 class="h1" data-a style="--d:.15s">下午茶<em>时间</em></h1>
          <p class="lead" data-a style="--d:.3s">这些都是我们用 AI 真做出来的项目。</p>
          <div class="tea-next" data-a style="--d:.5s"><small>16:20 继续</small><strong>C · AI 产品开发 → D · FDE 企业落地</strong></div>
        </div>
      </div>`);
  },
  enter(root) {
    const v = root.querySelector('.tea-v') as HTMLVideoElement;
    const cap = root.querySelector('.tea-cap') as HTMLElement;
    const snd = root.querySelector('.tea-snd') as HTMLElement;
    let i = -1;
    const next = (): void => {
      i = (i + 1) % SHOWS.length;
      const s = SHOWS[i]!;
      v.classList.remove('on');
      timers.after(250, () => {
        v.poster = asset(s.poster); v.src = asset(s.src);
        cap.textContent = `${i + 1} / ${SHOWS.length} · ${s.t}`;
        void v.play().catch(() => { v.muted = true; void v.play().catch(() => undefined); });
        v.classList.add('on');
      });
    };
    v.onended = next;
    v.onerror = next;
    (root.querySelector('.tea-show') as HTMLElement).onclick = () => {
      v.muted = !v.muted;
      snd.textContent = v.muted ? '🔇 点画面开声音' : '🔊 点画面静音';
      if (v.paused) void v.play().catch(() => undefined);
    };
    next();
  },
  leave(root) { timers.clear(); const v = root?.querySelector('.tea-v') as HTMLVideoElement | null; if (v) { v.pause(); v.removeAttribute('src'); v.load(); } },
};
