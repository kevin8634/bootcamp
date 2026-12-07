import type { Slide } from '../deck/types';
import { asset, esc, frag } from '../lib/util';

// 今天的流程（与讲者模式时间表同一顺序）
// v0.3.1：四个方向 A AIGC 视觉 · B AI 视频与数字人 · C AI 产品开发 · D 企业 AI 实施顾问 FDE
const AGENDA = ['开场 · 企业价值', '人才缺口', '方向 A · B', '下午茶', 'C · AI 产品开发', 'D · FDE 企业落地 · 四件事', '三条路 · 核心竞争力', '投票', '第一步'];
import { CAMP_NAME } from '../data/brand';

export const s00: Slide = {
  id: 'intro', title: '片头', minutes: 2, scene: 'intro', recSeconds: 8,
  notes: '7 秒片头自动播放：一句话「把 AI 用进业务」化成粒子，再炸开成星空。\n片头结束后停在标题页，暖场、介绍讲师与今天的流程：开场（AI 能给企业带来什么 + 真实作品）→ 人才缺口 → 方向 A、B（合作讲师）→ 下午茶 → 方向 C · AI 产品开发 → 方向 D · FDE 企业落地（含企业可以先做的四件事）→ 三条路 → AI 时代的核心竞争力 → 投票 → 第一步。\n按 → 进入第 1 屏。',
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
      <div class="intro-hint">按 → 开始</div>
    </div>`);
  },
};
