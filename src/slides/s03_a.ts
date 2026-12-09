import type { Slide } from '../deck/types';
import { dirById } from '../data/directions';
import { asset, clamp, frag, Timers } from '../lib/util';
import { dirText } from './common';

const d = dirById('A');
const timers = new Timers();

export const s03: Slide = {
  id: 'dirA', title: '方向 A · AIGC 视觉与 ComfyUI', minutes: 20, scene: 'A', recSeconds: 10,
  notes: '拖动中间滑杆：左边是 AI 过程（线稿 / 结构），右边是成品商业视觉。\n右下角小屏是 AIGC 视觉作品连播（ComfyUI 工作流、纹样设计等，1 分 19 秒），点开全屏带声音。\n现场演示：10 分钟出一张电商主图 + 一套能反复用的出图工作流。\n提醒：纯「出图」岗在被压价，要会工作流、角色一致性和商业交付规范。\n左下角是正式课讲师夏影老师（资深 AIGC 设计师，12 年设计经验，电商资深设计师），点开看课程海报。正式课：初级线下 2 天 12 节（FLUX 文生图、图生图、LoRA、局部编辑、海报、人像、高清放大）；高级线上 12 节电商实战（POD 图案与 LoRA 训练、批量扩尺寸、异形变形、印刷级放大、白底图转场景、详情页、WAN2.2 与 MiniMax 营销视频）。公开课不讲价格。',
  build(ctx) {
    const root = frag(`
      <div class="dir split">
        <div class="a-left">
        ${dirText(d, { eyebrow: 'PART 4 · 给想转行的人 · 方向 A · 20 分钟' })}
        <button type="button" class="a-teacher" data-a style="--d:1.9s" aria-label="查看夏影老师课程海报">
          <img src="${asset('img/xy_avatar.webp')}" alt="夏影老师" width="240" height="240">
          <div class="at-body">
            <div class="at-name"><span>正式课讲师</span><b>夏影</b></div>
            <div class="at-tags">资深 AIGC 设计师 · 12 年专业设计经验 · ComfyUI 实战导师 · 电商资深设计师</div>
            <div class="at-course"><span><b>初级</b>线下 2 天 · 12 节：从安装到出图、修图、放大</span><span><b>高级</b>线上 12 节电商实战：POD 图案 · 详情页 · 营销视频</span></div>
          </div>
        </button>
        </div>
        <div class="dir-vis">
          <div class="compare" data-a style="--d:.3s">
            <img class="cmp-final" src="${asset('img/a_final.webp')}" alt="商业视觉成品" width="1312" height="816">
            <div class="cmp-line"><img src="${asset('img/a_line.webp')}" alt="AI 过程线稿" width="1312" height="816"></div>
            <div class="cmp-bar"><i></i><b>⇆</b></div>
            <span class="cmp-l">AI 过程</span><span class="cmp-r">商业成品</span>
          </div>
          <button class="a-screen" data-a style="--d:.8s" aria-label="全屏播放 AIGC 视觉作品"><video data-auto src="${asset('media/aigc.mp4')}" poster="${asset('media/aigc.jpg')}" muted loop playsinline preload="none"></video><span>AIGC 视觉作品 · 点开全屏（有声）</span></button>
          <p class="live" data-a style="--d:1s">${d.live}</p>
        </div>
      </div>`);
    root.querySelector('.a-teacher')?.addEventListener('click', () => ctx.openMedia({ kind: 'image', src: asset('img/xy_poster.webp'), title: '方向 A 正式课 · ComfyUI 电商实战工作流课程 · 主讲 夏影', vertical: true }));
    root.querySelector('.a-screen')?.addEventListener('click', () => ctx.openMedia({ kind: 'video', src: asset('media/aigc.mp4'), poster: asset('media/aigc.jpg'), title: '方向 A · AIGC 视觉作品（ComfyUI 工作流、纹样设计、商业视觉）' }));
    return root;
  },
  enter(root, ctx) {
    const box = root.querySelector('.compare') as HTMLElement;
    const set = (p: number): void => { box.style.setProperty('--p', (clamp(p, 0, 1) * 100).toFixed(2) + '%'); };
    let dragging = false, auto = true;
    const fromEvt = (e: PointerEvent): void => { const r = box.getBoundingClientRect(); set((e.clientX - r.left) / r.width); };
    box.onpointerdown = (e) => { dragging = true; auto = false; box.setPointerCapture(e.pointerId); fromEvt(e); };
    box.onpointermove = (e) => { if (dragging) fromEvt(e); };
    box.onpointerup = () => { dragging = false; };
    set(1);
    // 入场自动扫一遍：线稿 → 成品 → 停在中间
    const t0 = performance.now();
    const dur = ctx.rec ? 7000 : 4200;
    timers.loop((t) => {
      if (!auto) return false;
      const k = (t - t0) / dur;
      if (k >= 1) { set(0.5); return false; }
      const e = k < 0.15 ? 1 : k < 0.6 ? 1 - ((k - 0.15) / 0.45) : ((k - 0.6) / 0.4) * 0.5;
      set(0.02 + e * 0.96 * (k < 0.6 ? 1 : 1));
      return true;
    });
  },
  leave() { timers.clear(); },
};
