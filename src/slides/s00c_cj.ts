import type { Slide } from '../deck/types';
import { asset, esc, frag } from '../lib/util';

// v0.7.6（2026-12-16 王磊提供）：团队 · FDE 企业战略分析师 曹静（紧接主讲人自介，约 1 分钟）
const FACTS: [string, string][] = [
  ['985', '高校硕士'],
  ['项目负责人', '大型咨询公司'],
  ['6 年', '政企咨询项目经验'],
  ['30+', '累计服务企业客户'],
];
const CAPS: [string, string, string[]][] = [
  ['01', '产业洞察与战略研判', ['宏观趋势研判', '产业格局分析', '战略方向选择']],
  ['02', '复杂问题诊断与系统解决', ['核心问题识别', '多维度分析建模', '解决方案设计']],
  ['03', '价值挖掘与差异化定位', ['隐性价值挖掘', '核心概念策划', '差异化竞争定位']],
];
const QS = ['企业未来往哪里走？', '发展究竟卡在哪里？', '凭什么在竞争中脱颖而出？'];

export const s00c: Slide = {
  id: 'cj', title: '团队 · 曹静', minutes: 1, scene: 'value', recSeconds: 8,
  notes: '介绍团队的企业战略分析师曹静：负责企业研究和战略诊断。FDE 落地前，先由她把企业的方向、卡点和差异化讲清楚。',
  build() {
    const facts = FACTS.map(([k, t], i) => `
      <li class="cj-fact" data-a style="--d:${(0.4 + i * 0.1).toFixed(2)}s"><b>${esc(k)}</b><span>${esc(t)}</span></li>`).join('');
    const caps = CAPS.map(([n, t, xs], i) => `
      <div class="cj-cap" data-a style="--d:${(0.8 + i * 0.12).toFixed(2)}s">
        <i>${n}</i><strong>${esc(t)}</strong><p>${xs.map(esc).join(' · ')}</p>
      </div>`).join('');
    const qs = QS.map((q) => `<span>${esc(q)}</span>`).join('');
    return frag(`
      <div class="cj">
        <div class="cj-top">
          <div class="cj-left">
            <div class="eyebrow" data-a style="--d:.05s">我们的团队 · FDE 企业战略分析师</div>
            <h1 class="h1 sm" data-a style="--d:.15s">曹静 <em>Cao Jing</em></h1>
            <p class="lead" data-a style="--d:.25s">企业研究和战略诊断负责人</p>
            <ul class="cj-facts">${facts}</ul>
          </div>
          <figure class="cj-photo" data-a style="--d:.3s"><img src="${asset('img/cj_photo.webp')}" alt="曹静" width="550" height="548" decoding="async"></figure>
        </div>
        <div class="cj-caps">${caps}</div>
        <div class="cj-qs" data-a style="--d:1.2s"><em>如果你的企业正在思考</em>${qs}</div>
      </div>`);
  },
};
