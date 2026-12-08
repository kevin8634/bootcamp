import type { Slide } from '../deck/types';
import { $, asset, frag } from '../lib/util';

// v0.4.5（2026-12-09）：彩蛋页 · AI 剪辑视频 + OpenFilm 安装教程扫码
export function filmUrl(): string { return new URL(asset('openfilm.html'), location.href).href; }

export const s11: Slide = {
  id: 'egg', title: '彩蛋 · AI 剪的片子', minutes: 3, scene: 'route', recSeconds: 12,
  notes: '彩蛋：这支 1 分钟的片子，选片、卡点、字幕、调色、配乐都是 AI 做的。\n点画面全屏有声播放。\n下面扫码：手机打开 OpenFilm 安装和使用教程。在豆包（工作任务·本地电脑）、腾讯 WorkBuddy 或 DeepSeek 的 DSH 里说一句「帮我安装 OpenFilm 这个 Skill」就能装好。\nOpenFilm 开源免费（MIT）；电脑需要 Node 22.2+ 和 ffmpeg，AI 助手会帮你装。',
  build() {
    return frag(`
      <div class="egg-page">
        <div class="egg-head">
          <div class="eyebrow" data-a style="--d:.05s">彩蛋 · 参会即免费领取</div>
          <h1 class="h1 sm" data-a style="--d:.15s">这支片子，是 <em>AI 剪的</em></h1>
        </div>
        <button class="egg-screen" data-a style="--d:.3s" aria-label="全屏播放 AI 剪辑演示（有声）"><video data-auto src="${asset('media/egg.mp4')}" poster="${asset('media/egg.jpg')}" muted loop playsinline preload="none"></video><span>▶ 点开全屏（有声）</span></button>
        <div class="egg-strip" data-a style="--d:.5s">
          <div class="es-title"><b>OpenFilm</b><small>开源 AI 视频工具 · 免费</small></div>
          <ol class="es-steps">
            <li><i>1</i><div><b>打开国产 AI 助手</b><span>豆包工作任务 · WorkBuddy · DSH</span></div></li>
            <li><i>2</i><div><b>说一句就装好</b><span>「帮我安装 OpenFilm 这个 Skill」</span></div></li>
            <li><i>3</i><div><b>再说一句就开剪</b><span>「把这些素材剪成 1 分钟短片」</span></div></li>
          </ol>
          <div class="es-qr"><canvas class="qr" width="200" height="200"></canvas><div><strong>扫码领取</strong><span>手机看安装教程</span></div></div>
        </div>
      </div>`);
  },
  enter(root, ctx) {
    const cv = $(root, '.qr') as HTMLCanvasElement;
    if (!cv.dataset.done) void import('qrcode').then((QR) => QR.toCanvas(cv, filmUrl(), { width: 200, margin: 1, color: { dark: '#060C1C', light: '#ffffff' } })).then(() => { cv.dataset.done = '1'; }).catch(() => undefined);
    const b = $(root, '.egg-screen');
    if (!b.dataset.bound) { b.dataset.bound = '1'; b.addEventListener('click', () => ctx.openMedia({ kind: 'video', src: asset('media/egg.mp4'), poster: asset('media/egg.jpg'), title: 'AI 剪辑演示' })); }
  },
};
