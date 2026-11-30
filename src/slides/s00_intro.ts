import type { Slide } from '../deck/types';
import { asset, frag } from '../lib/util';
import { CAMP_NAME } from '../data/brand';

export const s00: Slide = {
  id: 'intro', title: '片头', minutes: 2, scene: 'intro', recSeconds: 8,
  notes: '7 秒片头自动播放：一句话「从会用到就业」化成粒子，再炸开成星空。\n片头结束后停在标题页，暖场、介绍讲师与今天的流程（约 3 小时，6 个问题）。\n按 → 进入第 1 屏。',
  build() {
    return frag(`
    <div class="intro">
      <div class="intro-fallback">从会用到就业</div>
      <div class="intro-title">
        <div class="eyebrow">AI CAREER BOOTCAMP · 第一期公开课</div>
        <h1>${CAMP_NAME.replace('AI', '<em>AI</em>')}</h1>
        <p class="intro-sub">从会用，到<em>就业</em></p>
        <p class="intro-q">会用 AI 和靠 AI 就业，差在哪？今天用真实项目，讲清五个方向。</p>
      </div>
      <div class="intro-brand"><img src="${asset('img/logo.png')}" alt="起士妙动 CHEESE MOVE" width="120" height="109"><span>出品 · 起士妙动 CHEESE MOVE</span></div>
      <div class="intro-hint">按 → 开始</div>
    </div>`);
  },
};
