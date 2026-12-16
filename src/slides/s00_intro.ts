import type { Slide } from '../deck/types';
import { asset, BASE, esc, frag } from '../lib/util';

// 今天的流程（与讲者模式时间表同一顺序）
// v0.3.1：四个方向 A AIGC 视觉 · B AI 视频与数字人 · C AI 产品开发 · D 企业 AI 实施顾问 FDE
const AGENDA = ['AI 能给企业带来什么', '作品墙', 'FDE 落地', '人才缺口', '方向 A · B', '下午茶', 'C · 产品开发', '现场诊断', '投票', '第一步 · 彩蛋'];
import { CAMP_NAME } from '../data/brand';
import { checkinUrl, countCheckins } from '../lib/checkins';
let timer: number | null = null;

export const s00: Slide = {
  id: 'intro', title: '片头', minutes: 2, scene: 'intro', recSeconds: 8,
  notes: '7 秒片头自动播放：一句话「把 AI 用进业务」化成粒子，再炸开成星空。\n片头结束后停在标题页，暖场、自我介绍与今天的流程：AI 能给企业带来什么 → 作品墙 → FDE 企业落地 → 人才缺口 → 方向 A、B → 下午茶 → AI 产品开发 → 现场诊断与登记 → 企业在招什么人 → 投票 → 第一步 → 彩蛋 → 答疑。\n按 → 进入第 1 屏。',
  build() {
    return frag(`
    <div class="intro">
      <div class="intro-fallback">把 AI 用进业务</div>
      <div class="intro-title">
        <div class="eyebrow">AI CAREER BOOTCAMP · 第一期公开课</div>
        <h1>${CAMP_NAME.replace('AI', '<em>AI</em>')}</h1>
        <p class="intro-sub">把 AI 用进业务，<em>把人培养出来</em></p>
        <p class="intro-q">AI 现在能给企业带来什么？企业需要的人从哪来？今天用真实项目讲清楚。</p>
        <div class="intro-agenda">${AGENDA.map((a, i) => `<span>${esc(a)}</span>${i < AGENDA.length - 1 ? '<i>→</i>' : ''}`).join('')}</div>
      </div>
      <div class="intro-brand"><img src="${asset('img/logo.png')}" alt="起士妙动 CHEESE MOVE" width="120" height="109"><span>出品 · 起士妙动 CHEESE MOVE</span></div>
      <div class="intro-ck"><canvas width="300" height="300"></canvas><div><strong>扫码签到</strong><span>领取 AI 自动剪辑工具序列号</span><em>已签到 <b>0</b> 人</em></div><div class="intro-ck-ex"><a class="scr" href="${BASE}screen.html" target="_blank" rel="noopener">签到大屏 ↗</a><i>·</i><a href="${BASE}checkin.html?admin" target="_blank" rel="noopener">主办方导出</a><i>·</i><a href="${BASE}leads.html" target="_blank" rel="noopener">意向客户</a></div></div>
      <div class="intro-hint">按 → 开始</div>
    </div>`);
  },
  enter(root) {
    const cv = root.querySelector('.intro-ck canvas') as HTMLCanvasElement | null;
    if (cv && !cv.dataset.done) {
      void import('qrcode').then((QR) => QR.toCanvas(cv, checkinUrl(), { width: 300, margin: 1, color: { dark: '#060C1C', light: '#ffffff' } })).then(() => { cv.dataset.done = '1'; }).catch(() => undefined);
    }
    const b = root.querySelector('.intro-ck b') as HTMLElement | null;
    const tick = (): void => { void countCheckins().then((n) => { if (b) b.textContent = String(n); }).catch(() => undefined); };
    tick();
    if (timer) clearInterval(timer);
    timer = window.setInterval(tick, 5000);
  },
  leave() { if (timer) clearInterval(timer); timer = null; },
};
