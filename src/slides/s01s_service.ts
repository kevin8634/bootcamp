import type { Slide } from '../deck/types';
import { esc, frag } from '../lib/util';

// v0.7.5（2026-12-15）：企业 AI 转型与落地服务（王磊提供内容），放在 s01b 趋势之后、s01 作品墙之前
const STEPS: [string, string, string[]][] = [
  ['01', '企业诊断', ['组织与岗位', '业务流程', '现有系统与数据', 'AI 使用现状']],
  ['02', '机会识别', ['关键问题', '价值与可行性', '场景优先级', '效果指标']],
  ['03', '流程与系统设计', ['人机分工', 'Agent 与 Skill', '工作流', '权限与审核']],
  ['04', '项目实施', ['方案设计', '开发与集成', '测试部署', '团队协作交付']],
  ['05', '运营与验证', ['使用反馈', '效果对比', '持续优化', '能力沉淀']],
];
const CAPS: [string, string][] = [
  ['研发管理与协作', '任务流、项目进度、评审交接'],
  ['企业知识与流程', '知识沉淀、文档管理、流程自动化'],
  ['Agent 与工作流', 'Agent 执行任务、调用 Skill、提交成果、人审闭环'],
  ['经营与管理辅助', '信息汇总、风险提示、管理决策支持'],
];
const WAYS = ['企业诊断顾问', 'AI 工作坊与能力建设', '专项试点', '系统集成与持续优化'];

export const s01s: Slide = {
  id: 'service', title: '企业 AI 转型与落地服务', minutes: 6, scene: 'value', recSeconds: 12,
  notes: '我们关注的不是企业用了多少 AI 工具，而是 AI 有没有真正进入企业的业务流程。\n从经营和研发管理问题出发：先诊断，再识别适合 AI 改造的场景，设计人和 Agent 的协作机制，组织团队实施，最后用实际业务指标验证效果。\n要帮企业建立的不是几个孤立的 AI 应用，而是一套能持续演进的人机协作能力。',
  build() {
    const steps = STEPS.map(([n, t, li], i) => `
      <div class="sv-step" data-a style="--d:${(0.35 + i * 0.16).toFixed(2)}s">
        <div class="sv-n"><b>${n}</b>${esc(t)}</div>
        <ul>${li.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>${i < STEPS.length - 1 ? `<i class="sv-ar" data-a style="--d:${(0.45 + i * 0.16).toFixed(2)}s">›</i>` : ''}`).join('');
    const caps = CAPS.map(([t, d], i) => `<div class="sv-cap" data-a style="--d:${(1.3 + i * 0.12).toFixed(2)}s"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('');
    return frag(`
      <div class="svc">
        <div class="eyebrow" data-a style="--d:.05s">PART 1 · 给企业 · 我们怎么帮企业落地</div>
        <h1 class="h1 sm" data-a style="--d:.15s">企业 AI <em>转型与落地服务</em></h1>
        <p class="lead" data-a style="--d:.25s">从员工个人使用 AI，到企业建立<em>人机协同</em>的业务能力</p>
        <div class="sv-flow">${steps}</div>
        <div class="sv-mid" data-a style="--d:1.2s"><span>我们的核心业务能力</span></div>
        <div class="sv-caps">${caps}</div>
        <div class="sv-foot">
          <div class="sv-way" data-a style="--d:1.8s"><b>服务方式</b>${WAYS.map((w) => `<span>${esc(w)}</span>`).join('<i>|</i>')}</div>
          <div class="sv-val" data-a style="--d:1.95s"><b>长期价值</b><span>真实业务问题驱动 · 项目交付沉淀通用模块 · 逐步构建企业 AI 原生工作系统</span></div>
          <div class="sv-now" data-a style="--d:2.1s"><small>首个技术型企业项目</small>研发流程诊断与人机协作试点<em>进行中</em></div>
        </div>
      </div>`);
  },
};
