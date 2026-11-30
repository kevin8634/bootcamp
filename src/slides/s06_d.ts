import type { Slide } from '../deck/types';
import { dirById } from '../data/directions';
import { $, asset, frag, Timers } from '../lib/util';
import { dirText } from './common';

const d = dirById('D');
const timers = new Timers();

export const s06: Slide = {
  id: 'dirD', title: '方向 D · AI 游戏开发', minutes: 20, scene: 'D', recSeconds: 10,
  notes: '入场时线框世界从左到右逐步上色：青色是 AI 过程，上色后是成品画面（《暗岩秘典》实机截图）。\n点「▶ 实机画面」「▶ UE 画面」全屏播放。\n现场看：《暗岩秘典》课程案例——一个人、不到一个月，做出浏览器就能玩的 3D RPG。\n提醒：游戏岗集中在北上广深杭，入门岗在收窄；不要暗示「一个人就能做出爆款」。',
  build(ctx) {
    const root = frag(`
      <div class="dir split">
        ${dirText(d)}
        <div class="dir-vis">
          <div class="world" data-a style="--d:.3s">
            <img class="w-final" src="${asset('img/game1.webp')}" alt="《暗岩秘典》实机画面" width="1280" height="720">
            <div class="w-line"><img src="${asset('img/game1_line.webp')}" alt="" width="1280" height="720"></div>
            <div class="w-scan"></div>
            <div class="w-label"><span class="cy">线框</span> → <span class="go">上色</span> · 《暗岩秘典》</div>
          </div>
          <div class="phone d-phone" data-a style="--d:.9s"><video data-auto src="${asset('media/ue.mp4')}" poster="${asset('media/ue.jpg')}" muted loop playsinline preload="none"></video><span>暗岩传说 · UE</span></div>
          <div class="d-btns" data-a style="--d:1.1s">
            <button class="btn" data-v="game">▶ 《暗岩秘典》实机画面</button>
            <button class="btn ghost" data-v="ue">▶ 暗岩传说 · UE 画面</button>
          </div>
        </div>
      </div>`);
    $(root, '[data-v="game"]').addEventListener('click', () => ctx.openMedia({ kind: 'video', src: asset('media/game.mp4'), poster: asset('media/game.jpg'), title: '《暗岩秘典》实机画面' }));
    $(root, '[data-v="ue"]').addEventListener('click', () => ctx.openMedia({ kind: 'video', src: asset('media/ue.mp4'), poster: asset('media/ue.jpg'), title: '暗岩传说 · UE 画面', vertical: true }));
    return root;
  },
  enter(root, ctx) {
    const w = $(root, '.world');
    const t0 = performance.now() + 700;
    const dur = ctx.rec ? 5200 : 4200;
    w.style.setProperty('--p', '0%');
    timers.loop((t) => {
      const k = Math.max(0, Math.min(1, (t - t0) / dur));
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      w.style.setProperty('--p', (e * 112 - 6).toFixed(2) + '%');
      return k < 1;
    });
  },
  leave() { timers.clear(); },
};
