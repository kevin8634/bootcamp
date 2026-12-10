import type { Slide } from '../deck/types';
import { esc, frag } from '../lib/util';
import { src } from './common';

// v0.6.1（2026-12-10 王磊定）：不匿名。模拟演示「借助 AI 分析 Bestseller 绫致中国」：公开资料 → 找出问题 → 方案 → 预估效果。
// 预估效果均为模拟估计（行业经验），未经企业数据验证；不是该公司委托项目；不用任何内部数据。
const FACTS: [string, string][] = [
  ['全国 3,000+ 门店，年销售百亿元级', '绫致 LinkedIn 2026-01-13'],
  ['小程序 + 导购专属码，会员标签 300→600+', '腾讯大会分享 2025-09-17'],
  ['美团闪购 1,400+ 店', '2025-06 公开报道'],
];
const SCENES: { k: string; prob: string; fix: string; est: string; when: string }[] = [
  { k: '断码补货', prob: '店多码多，补货调拨靠经验，断码常常事后才发现', fix: '分店分码预测，自动出调拨单，区域确认后执行', est: '断码损失降 10–20%', when: '2–3 个月见效' },
  { k: '订货压货', prob: '首单深度凭经验定，翻单慢，季末压货', fix: '按历史售罄给首单深度和翻单建议，买手拍板', est: '售罄率 +2–5 个点', when: '1–2 季见效' },
  { k: '导购内容', prob: '会员标签已有 600+，导购内容还靠手工', fix: '按标签生成搭配图和话术，导购挑过再发', est: '制作时间降 60–80%', when: '1 个月见效' },
];
const MAP: [string, string][] = [['断码', '缺料 / 替代料'], ['订货压货', '呆滞备料'], ['导购话术', 'FAE 选型'], ['电商内容', '规格书 / 多语询报价']];

export const s07b: Slide = {
  id: 'fdeCase', title: '模拟演示：用 AI 分析 Bestseller', minutes: 5, scene: 'pack', recSeconds: 12,
  notes: '模拟演示：假设我们现在借助 AI 分析 Bestseller 绫致中国。只用公开资料，不用任何内部数据；不是该公司委托项目。\n上排：AI 读公开资料后的判断——不缺数字化（记录），缺数智化（决策）；库存与人效是主战场。\n三张卡：AI 找出的问题 → 方案 → 预估效果。效果是按行业经验的模拟估计，念时说「估计」。\n底部翻译成电子话。',
  build() {
    const facts = FACTS.map(([t, s]) => `<li>${esc(t)}${src(s)}</li>`).join('');
    const cards = SCENES.map((s, i) => `
      <div class="fc-card" data-a style="--d:${(0.8 + i * 0.2).toFixed(2)}s">
        <strong>${esc(s.k)}</strong>
        <p><em>问题</em>${esc(s.prob)}</p>
        <p class="go"><em>方案</em>${esc(s.fix)}</p>
        <div class="fc-est"><b>${esc(s.est)}</b><span>${esc(s.when)} · 估计</span></div>
      </div>`).join('');
    const map = MAP.map(([a, b]) => `<span><b>${esc(a)}</b><i>→</i>${esc(b)}</span>`).join('');
    return frag(`
      <div class="fcase">
        <div class="fc-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 2 · 给企业 · FDE 模拟演示 · 5 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">用 AI 分析 <em>Bestseller 绫致中国</em></h1>
          <p class="lead" data-a style="--d:.25s">只用公开资料：AI 怎么找出问题、给出方案、估算效果</p>
        </div>
        <div class="fc-dd" data-a style="--d:.4s">
          <div><small>AI 读到的公开资料</small><ul class="fc-facts">${facts}</ul></div>
          <i>→</i>
          <div class="on"><small>AI 的判断</small><b>不缺数字化，缺的是数智化</b><span>从「记录」到「决策」：库存与人效是主战场</span></div>
        </div>
        <div class="fc-grid">${cards}</div>
        <div class="fc-map" data-a style="--d:1.5s"><em>翻译成电子话</em>${map}</div>
        <p class="fc-note" data-a style="--d:1.6s">模拟演示：基于公开报道和行业经验估计，未经企业数据验证，非该公司委托项目。</p>
      </div>`);
  },
};
