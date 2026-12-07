// 企业侧数字只取自 work/research/中国AI就业与企业需求分析_v1.md 的 [35]（中国百货商业协会 2026-08，零售 CIO/数字化负责人调研）
import type { Fact } from './facts';

export const ENT_SRC = '中国百货商业协会 2026-08 [35]';

export interface Scene { k: string; v: string; gain: string; ours: string }
export const SCENES: Scene[] = [
  { k: '营销内容生成', v: '73%', gain: '海报、主图、短视频批量出，按品牌规范统一风格', ours: '起士妙动宣传片 · MV · 双鼠 IP 短视频' },
  { k: '办公知识库 / 员工助手', v: '65%', gain: '制度、产品手册、FAQ 一问就答，新人上手更快', ours: '知识库问答助手，可做 1 个月试点' },
  { k: '智能客服 / 导购', v: '62%', gain: '7×24 回复常见问题，答不了再转人工', ours: '带权限与人工兜底的客服智能体' },
  { k: '数据问答 / 自动报表', v: '约 50%', gain: '周报、日报自动出，用说话的方式查数据', ours: '流程自动化智能体，对接表格与飞书 / 企微' },
];

export const EXPECT: Fact[] = [
  { text: '85% 希望 AI 嵌入现有业务系统，而不是另起一套', src: ENT_SRC },
  { text: '62% 想要能自主调用工具的智能体', src: ENT_SRC },
  { text: '59% 偏好「先试用、达标再采购」', src: ENT_SRC },
  { text: '61% 要求 6 个月内见效', src: ENT_SRC },
];

export const NOT_YET = ['没有数据基础的经营决策', '不经人工确认就执行的高风险操作', '需要专业资质判断的决策，仍要人来把关'];

export const GAP: Fact[] = [
  { text: '85% 的零售企业缺少清晰、可量化的 AI 场景', src: ENT_SRC },
  { text: '62% 数据基础薄弱', src: ENT_SRC },
];

export const LOOP = [
  { k: '场景诊断', v: '访谈与流程梳理，找出 1–3 个最痛、可量化的场景' },
  { k: '1 个月试点', v: '选一个场景做出能用的工具，用数据说话' },
  { k: '推广与制度', v: '扩到更多部门，定使用规范与数据权限' },
  { k: '培养接手的人', v: '高管工作坊、员工训练营、内部 AI 负责人' },
  { k: '运维陪跑', v: '按月维护、评测、升级，迭代新场景' },
];

// v0.3.2：企业可以先做的四件事（四个标准化产品包）。不写价格、不写公司名。
export interface Pack { id: string; k: string; v: string; demo?: boolean }
export const PACKS: Pack[] = [
  { id: 'P1', k: '技术选型 / FAE 助手', v: '客户问替代型号、参数够不够，销售不用每次转工程师', demo: true },
  { id: 'P2', k: '文档与认证助手', v: '规格书、认证与审核材料、客户问卷（RoHS / REACH 等）自动整理与填写' },
  { id: 'P3', k: '多语言询报价与客户沟通', v: '中 / 英 / 繁 / 越南语邮件、报价草稿、跟进' },
  { id: 'P4', k: 'AIGC 内容工厂', v: '电商主图、详情页、短视频、海外 listing' },
];
export const PACK_RULES = ['数据留在境内', 'AI 起草、人来确认', '先诊断再试点', '看业务指标验收'];
