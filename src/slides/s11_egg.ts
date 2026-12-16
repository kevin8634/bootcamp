import type { Slide } from '../deck/types';
import { $, asset, frag } from '../lib/util';

// v0.4.5（2026-12-09）：彩蛋页；v0.7.9b（2026-12-16）改为灵剪 LingCut v2.5.1 演示视频 + 安装教程扫码
export function filmUrl(): string { return new URL(asset('openfilm.html'), location.href).href; }

export const s11: Slide = {
  id: 'egg', title: '彩蛋 · AI 剪的片子', minutes: 4, scene: 'route', recSeconds: 12,
  notes: '彩蛋：灵剪 LingCut v2.5.1，我们自己做的 AI 自动剪辑工具，参会即免费领取。\n点画面全屏有声播放：左边选模式（口播精剪、Vlog、高光集锦…），导入素材，点一键成片；右侧 AI 助手说一句话就能调。\n下面扫码看安装教程：Windows 10/11（64 位），不需要管理员权限，约 3 分钟装好。\n三步：双击安装包（蓝色提示点「更多信息 → 仍要运行」）→ 跟向导装好（建议装到 D:\\LingCut）→ 首次打开复制机器码，换激活码粘贴激活。激活码只适用于这台电脑。',
  build() {
    return frag(`
      <div class="egg-page">
        <div class="egg-head">
          <div class="eyebrow" data-a style="--d:.05s">彩蛋 · 参会即免费领取</div>
          <h1 class="h1 sm" data-a style="--d:.15s">这支片子，是 <em>AI 剪的</em></h1>
        </div>
        <button class="egg-screen" data-a style="--d:.3s" aria-label="全屏播放 AI 剪辑演示（有声）"><video data-auto src="${asset('media/egg.mp4')}" poster="${asset('media/egg.jpg')}" muted loop playsinline preload="none"></video><span>▶ 点开全屏（有声）</span></button>
        <div class="egg-strip" data-a style="--d:.5s">
          <div class="es-title"><b>灵剪 LingCut</b><small>v2.5.1 · Win10 / 11<br>约 3 分钟装好</small></div>
          <ol class="es-steps">
            <li><i>1</i><div><b>双击安装包</b><span>蓝色提示：更多信息 → 仍要运行</span></div></li>
            <li><i>2</i><div><b>跟着向导点下一步</b><span>建议装到 <code>D:\LingCut</code>，不占 C 盘</span></div></li>
            <li><i>3</i><div><b>首次打开：激活</b><span>复制机器码，换激活码</span></div></li>
          </ol>
          <div class="es-qr"><canvas class="qr" width="200" height="200"></canvas><div><strong>扫码领取</strong><span>手机看安装教程</span></div></div>
        </div>
      </div>`);
  },
  enter(root, ctx) {
    const cv = $(root, '.qr') as HTMLCanvasElement;
    if (!cv.dataset.done) void import('qrcode').then((QR) => QR.toCanvas(cv, filmUrl(), { width: 200, margin: 1, color: { dark: '#060C1C', light: '#ffffff' } })).then(() => { cv.dataset.done = '1'; }).catch(() => undefined);
    const b = $(root, '.egg-screen');
    if (!b.dataset.bound) { b.dataset.bound = '1'; b.addEventListener('click', () => ctx.openMedia({ kind: 'video', src: asset('media/egg.mp4'), poster: asset('media/egg.jpg'), title: '灵剪 LingCut 演示' })); }
  },
};
