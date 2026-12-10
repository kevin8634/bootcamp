import type { Slide } from '../deck/types';
import { esc, frag } from '../lib/util';

// v0.6.4（2026-12-10 王磊定）：企业 AI 赋能全景简化版。原图（含工具名）只做客户深度沟通材料，网站不写工具名。
const DEPTS: [string, string[]][] = [
  ['销售与客户', ['多语询报价自动回复', '客户邮件分类与跟进']],
  ['研发与工程', ['按规格书回答选型', '技术文档与认证资料']],
  ['采购与供应链', ['缺料预警与替代料', '呆滞备料分析']],
  ['生产与品质', ['排产建议、视觉质检', '老师傅经验沉淀']],
  ['财务与管理', ['对账、发票核对', '经营报表与解读']],
  ['人事与行政', ['制度问答', '新人培训与考核']],
];
const CAPS = ['员工入口与人审', '流程自动化', '企业知识库', '接 ERP 等系统', '规矩与技能', '大模型 · 敏感数据本地', '机器人自动化', '预测与视觉'];
const STEPS: [string, string][] = [
  ['诊断', '找出 1–2 个痛点，先量基线'],
  ['单点试点', '一个部门、一个场景，按指标验收'],
  ['复制', '同一平台扩到更多部门'],
  ['平台化', '内部接手人自己维护、自己加场景'],
];

export const s07m: Slide = {
  id: 'fdeMap', title: '企业 AI 赋能全景', minutes: 2, scene: 'pack', recSeconds: 10,
  notes: '企业 AI 赋能全景，从上往下读四层：老板定方向 → 各部门找「带判断的重复工作」→ 全公司共用一个 AI 平台 → 接上已有系统和老师傅经验。右边是推进路径：先赢一仗，再铺开。',
  build() {
    const depts = DEPTS.map(([k, xs], i) => `<div class="am-dept" data-a style="--d:${(0.5 + i * 0.08).toFixed(2)}s"><b>${esc(k)}</b>${xs.map((x) => `<span>${esc(x)}</span>`).join('')}</div>`).join('');
    const caps = CAPS.map((c) => `<span>${esc(c)}</span>`).join('');
    const steps = STEPS.map(([k, v], i) => `<li data-a style="--d:${(1.3 + i * 0.12).toFixed(2)}s"><i>${i + 1}</i><div><b>${esc(k)}</b><span>${esc(v)}</span></div></li>`).join('');
    return frag(`
      <div class="amap">
        <div class="am-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 2 · 给企业 · 企业 AI 赋能全景 · 2 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">企业 AI 赋能，<em>四层一起搭</em></h1>
          <p class="lead" data-a style="--d:.25s">老板定方向 → 各部门找「带判断的重复工作」→ 共用一个 AI 平台 → 接上已有系统和老师傅经验</p>
        </div>
        <div class="am-main">
          <div class="am-l am-top" data-a style="--d:.35s"><em>①</em><b>战略与组织：一把手亲自要</b><span>定 1–2 个能算钱的目标（少缺料、快报价、少返工），指定内部接手人，按业务指标验收，不按「系统上线」验收</span></div>
          <div class="am-l"><em>②</em><b>业务场景：每个部门找「高频 + 要判断 + 能算钱」的活</b><div class="am-depts">${depts}</div></div>
          <div class="am-l" data-a style="--d:1s"><em>③</em><b>AI 能力平台：全公司共用一套，不每个部门各买一个</b><div class="am-caps">${caps}</div></div>
          <div class="am-l am-base" data-a style="--d:1.15s"><em>④</em><b>数据与系统底座</b><span>ERP、MES、仓储、CRM、Excel 与共享盘、邮件、图纸规格书；还有最值钱却没数字化的：<strong>老师傅脑子里的经验</strong></span></div>
        </div>
        <div class="am-side" data-a style="--d:1.2s">
          <small>推进路径</small><b class="am-st">先赢一仗，再铺开</b>
          <ol>${steps}</ol>
          <p>数据脱敏与权限、评测、成本核算，<br>贯穿全程</p>
        </div>
      </div>`);
  },
};
