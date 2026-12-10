import type { Slide } from '../deck/types';
import { dirById } from '../data/directions';
import { ENTERPRISE_FACT } from '../data/facts';
import { $, asset, esc, frag, Timers } from '../lib/util';
import { dirText, src } from './common';

const d = dirById('D'); // v0.3.1：FDE 为方向 D（原 E）
const INPUTS = ['产品手册', '客服记录', '合同', '报价单', '会议纪要', '销售表格', '制度文件', '员工 FAQ'];
const OUTPUTS = ['7×24 客服回复', '自动周报', '营销图文', '知识库问答', '培训讲解视频', '数据看板'];
// v0.6.0：原四步（诊断→试点→培训→推广）与 s01c 五步口径重复，改为「真正有效的 FDE 留下两样东西」
const DELIV = [['一个算得出来的业务结果', '例：替代料询问，响应从几小时到几分钟'], ['一套员工自己能维护的新工作方式', '包括人审关口和 SOP，不依赖外部顾问']];
const timers = new Timers();

interface Mote { born: number; label: string; y0: number; lane: number; kind: 'in' | 'out' }

export const s07: Slide = {
  id: 'dirE', title: 'FDE · 企业 AI 实施顾问', minutes: 5, scene: 'E', recSeconds: 10,
  notes: '金句：FAE 帮你把芯片用进产品，FDE 帮你把 AI 用进业务（台系电子厂人人熟悉 FAE）。\nFDE = 前线部署工程师：懂业务、能动手、推落地；对业务指标负责，不只对系统上线负责。\n底部两样交付：一个算得出来的业务结果 + 一套员工自己能维护的新工作方式——顾问走了，效果还在。\n左下小屏是第 2 页那支「FDE 企业 AI 驻场服务」视频（静音循环），点开全屏带声音。\n中间的「文档球」：左边企业的零散资料（青色）被吸进去，右边吐出成品（金色）。\n数据：零售企业最想先用 AI 做营销内容、知识库、智能客服。\n提醒：要讲清风险——尾款难收、不要变成「AI 总裁班」式空讲。',
  build(ctx) {
    const deliv = DELIV.map((s, i) => `<div class="edel" data-a style="--d:${(0.9 + i * 0.18).toFixed(2)}s"><b>${i + 1}</b><strong>${esc(s[0] ?? '')}</strong><span>${esc(s[1] ?? '')}</span></div>`).join('');
    const root = frag(`
      <div class="dir split">
        ${dirText(d, {
          eyebrow: 'PART 2 · 给企业 · 方向 D · FDE · 5 分钟', tagLabel: '方向 D · FDE', name: '企业 AI 实施顾问',
          lines: ['FAE + 项目经理 + 产品经理，三合一。', '对业务指标负责，不只对系统上线负责。'],
          jobs: 'AI 实施顾问（FDE） · AI 训练师 · 内部 AI 负责人',
        })}
        <div class="dir-vis">
          <p class="fae-line" data-a style="--d:.25s"><em>FAE</em> 帮你把芯片用进产品，<em>FDE</em> 帮你把 AI 用进业务。</p>
          <div class="orb" data-a style="--d:.3s">
            <img src="${asset('img/e_office.webp')}" alt="" width="1920" height="1071">
            <canvas width="1560" height="840"></canvas>
            <span class="orb-l">企业的零散资料</span><span class="orb-r">交付的成品</span>
          </div>
          <div class="edeliv">${deliv}<p class="edel-k" data-a style="--d:1.3s">真正有效的 FDE 留下这两样：顾问走了，效果还在。</p></div>
          <p class="efact" data-a style="--d:1.5s">${esc(ENTERPRISE_FACT.text)}${src(ENTERPRISE_FACT.src)}</p>
        </div>
        <button class="a-screen e-screen" data-a style="--d:1.2s" aria-label="全屏播放 FDE 企业 AI 驻场服务介绍"><video data-auto src="${asset('media/fde.mp4')}" poster="${asset('media/fde.jpg')}" muted loop playsinline preload="none"></video><span>FDE 企业 AI 驻场服务 · 点开全屏（有声）</span></button>
      </div>`);
    root.querySelector('.e-screen')?.addEventListener('click', () => ctx.openMedia({ kind: 'video', src: asset('media/fde.mp4'), poster: asset('media/fde.jpg'), title: 'FDE 企业 AI 驻场服务介绍' }));
    return root;
  },
  enter(root, ctx) {
    const cv = $(root, '.orb canvas') as HTMLCanvasElement;
    const g = cv.getContext('2d'); if (!g) return;
    const W = 1040, H = 560, S = cv.width / W;
    const cx = W * 0.5, cy = H * 0.5;
    const motes: Mote[] = [];
    let lastIn = 0, lastOut = 0, ii = 0, oi = 0;
    const t0 = performance.now();
    const font = (px: number): string => `600 ${px}px "NotoSC","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif`;

    const card = (x: number, y: number, label: string, a: number, sc: number, gold: boolean): void => {
      g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(sc, sc);
      g.font = font(20); const w = g.measureText(label).width + 34;
      g.fillStyle = gold ? 'rgba(40,30,6,0.85)' : 'rgba(8,24,52,0.85)';
      g.strokeStyle = gold ? '#FFC72C' : '#6EC8FF'; g.lineWidth = 1.5;
      g.beginPath(); g.roundRect(-w / 2, -19, w, 38, 10); g.fill(); g.stroke();
      g.fillStyle = gold ? '#FFE08A' : '#CFEBFF'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(label, 0, 1); g.restore();
    };

    timers.loop((now) => {
      const t = (now - t0) / 1000;
      g.setTransform(S, 0, 0, S, 0, 0);
      g.clearRect(0, 0, W, H);
      if (t - lastIn > (ctx.rec ? 0.38 : 0.55)) { lastIn = t; motes.push({ born: t, label: INPUTS[ii++ % INPUTS.length] ?? '', y0: 40 + Math.random() * (H - 80), lane: 0, kind: 'in' }); }
      if (t > 1.4 && t - lastOut > (ctx.rec ? 0.75 : 1.05)) { lastOut = t; motes.push({ born: t, label: OUTPUTS[oi++ % OUTPUTS.length] ?? '', y0: 0, lane: oi % 5, kind: 'out' }); }

      // 吸入的光带
      g.globalCompositeOperation = 'lighter';
      for (const m of motes) {
        const k = (t - m.born) / 2.6;
        if (m.kind === 'in') {
          const sp = (1 - k) * 1.6;
          const x = 30 + (cx - 30) * k + Math.cos(k * 6 + m.y0) * 40 * (1 - k) * sp;
          const y = m.y0 + (cy - m.y0) * k * k + Math.sin(k * 6 + m.y0) * 30 * (1 - k);
          g.strokeStyle = `rgba(110,200,255,${(0.25 * (1 - k)).toFixed(3)})`; g.lineWidth = 2;
          g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + cx) / 2, (y + cy) / 2 - 30, cx, cy); g.stroke();
        }
      }
      // 文档球
      const pulse = 1 + Math.sin(t * 2.4) * 0.04;
      const R = 96 * pulse;
      const glow = g.createRadialGradient(cx, cy, 8, cx, cy, R * 2.3);
      glow.addColorStop(0, 'rgba(255,240,200,0.9)'); glow.addColorStop(0.25, 'rgba(110,200,255,0.55)'); glow.addColorStop(1, 'rgba(110,200,255,0)');
      g.fillStyle = glow; g.beginPath(); g.arc(cx, cy, R * 2.3, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(180,230,255,0.55)'; g.lineWidth = 1.2;
      for (let i = 0; i < 6; i++) { const rx = Math.abs(Math.cos(t * 0.8 + i * 0.52)) * R; g.beginPath(); g.ellipse(cx, cy, rx, R, 0, 0, Math.PI * 2); g.stroke(); }
      for (let i = 1; i < 5; i++) { const yy = -R + (2 * R * i) / 5; const rr = Math.sqrt(R * R - yy * yy); g.beginPath(); g.ellipse(cx, cy + yy, rr, rr * 0.18, 0, 0, Math.PI * 2); g.stroke(); }
      g.globalCompositeOperation = 'source-over';

      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i]!; const k = (t - m.born) / 2.6;
        if (k >= 1) { motes.splice(i, 1); continue; }
        if (m.kind === 'in') {
          const x = 30 + (cx - 30) * k + Math.cos(k * 6 + m.y0) * 40 * (1 - k) * (1 - k) * 1.6;
          const y = m.y0 + (cy - m.y0) * k * k + Math.sin(k * 6 + m.y0) * 30 * (1 - k);
          card(x + 40, y, m.label, Math.min(1, k * 5) * (1 - Math.pow(k, 5)), 1.15 - k * 0.6, false);
        } else {
          const ty = 70 + m.lane * ((H - 140) / 4);
          const e = 1 - Math.pow(1 - k, 2);
          const x = cx + (W - 130 - cx) * e, y = cy + (ty - cy) * e;
          card(x, y, m.label, Math.min(1, k * 4) * (k > 0.85 ? (1 - k) / 0.15 : 1), 0.5 + e * 0.5, true);
        }
      }
    });
  },
  leave() { timers.clear(); },
};
