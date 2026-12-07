// v0.3.1（2026-12-07 王磊定）：方向由五个改为四个——A AIGC 视觉、B AI 视频与数字人、C AI 产品开发（原 C 应用与智能体 + 原 D 游戏）、D 企业 AI 实施顾问 FDE（原 E）。
// 投票写入 Supabase votes.direction 的值就是这里的 id（A–D）。
export type DirectionId = 'A' | 'B' | 'C' | 'D';
export const DIRECTION_IDS: DirectionId[] = ['A', 'B', 'C', 'D'];

export interface Direction {
  id: DirectionId;
  name: string;
  short: string;
  color: string; // 星球主色
  headline: [string, string]; // 普通 + 金色强调
  headPrefix: string;
  lines: string[];
  live: string;
  jobs: string;
  chips: string[];
  firstStep: string;
}

// 文案口径来自 work/camp/intro.html 与宣传图；C、D 为 v0.3.1 合并后的新口径
export const DIRECTIONS: Direction[] = [
  {
    id: 'A', name: 'AIGC 视觉与 ComfyUI', short: 'AIGC 视觉', color: '#7FD3FF',
    headPrefix: '一张草图，', headline: ['变成整套', '商业视觉'],
    lines: ['一张产品照片，出齐电商主图、海报和周边。', '搭一套 ComfyUI 工作流，同一风格批量出图。'],
    live: '现场看：10 分钟出一张电商主图，和一套可以反复用的出图工作流。',
    jobs: '电商视觉 · AIGC 设计师 · 工作流搭建',
    chips: ['草图 / 产品图', 'ComfyUI 工作流', '风格统一', '批量出图', '商用交付'],
    firstStep: '用 ComfyUI 稳定复现一张商品图，再出一套同风格主图',
  },
  {
    id: 'B', name: 'AI 视频、短视频与数字人', short: 'AI 视频', color: '#B58CFF',
    headPrefix: '一句创意，', headline: ['剪成', '一支成片'],
    lines: ['宣传片、MV、漫剧，从脚本到成片都能用 AI 做。', '现场拆解一支 3 分钟企业宣传片是怎么做出来的。'],
    live: '现场看：宣传片与 MV《One Light》的分镜拆解。',
    jobs: 'AI 视频剪辑 · 短视频运营 · 数字人运营',
    chips: ['一句创意', 'AI 分镜', '生成镜头', '配乐配音', '剪辑成片'],
    firstStep: '做一支 15–30 秒的品牌短片：先写分镜，再生成和剪辑',
  },
  {
    id: 'C', name: 'AI 产品开发（应用 · 智能体 · 游戏）', short: 'AI 产品开发', color: '#5CF2C8',
    headPrefix: '一个链接，', headline: ['就是', '一个产品'],
    lines: ['网站、会干活的智能体、浏览器小游戏，是同一套本事。', '现场看：元器件选型助手演示与《暗岩秘典》实机画面。'],
    live: '现场看：元器件选型与替代料助手（示例数据）、《暗岩秘典》实机画面。',
    jobs: 'AI 应用工程师 · 智能体搭建 · 互动与游戏开发',
    chips: ['一句话需求', 'AI 写码', '接入大模型', '智能体协作', '上线交付'],
    firstStep: '用编程 Agent 做一个能访问的小网站或小游戏，再接入大模型做个助手',
  },
  {
    id: 'D', name: '企业 AI 实施顾问（FDE）', short: 'FDE 实施顾问', color: '#FFC72C',
    headPrefix: '把重复的活，', headline: ['交给', 'AI'],
    lines: ['进场看业务，把需求「翻译」成能用的 AI 工具。', '先挑一个流程做试点，再带员工上手、持续运维。'],
    live: '现场看：起士妙动企业 AI 赋能方案，从诊断到试点。',
    jobs: 'AI 实施顾问（FDE） · AI 训练师 · 内部 AI 负责人',
    chips: ['梳理流程', '搭知识库', '部署智能体', '内训落地', '持续运维'],
    firstStep: '挑一家熟悉的店或公司，写一页「哪些重复的活能交给 AI」',
  },
];

export const dirById = (id: DirectionId): Direction => {
  const d = DIRECTIONS.find((x) => x.id === id);
  if (!d) throw new Error('unknown direction ' + id);
  return d;
};

// 4 道自测题：每题 4 个选项，各对应一个方向
export interface Question { q: string; options: { id: DirectionId; text: string }[] }
export const QUIZ: Question[] = [
  { q: '你最愿意花一个下午做哪件事？', options: [
    { id: 'A', text: '把一张图修到好看' }, { id: 'B', text: '把素材剪成一支短片' },
    { id: 'C', text: '做一个能用的小工具或小游戏' }, { id: 'D', text: '帮一家公司理顺流程' } ] },
  { q: '别人最常夸你什么？', options: [
    { id: 'A', text: '审美好' }, { id: 'B', text: '会讲故事' },
    { id: 'C', text: '逻辑清楚、爱折腾' }, { id: 'D', text: '会沟通、懂业务' } ] },
  { q: '你最想交出哪种作品？', options: [
    { id: 'A', text: '一套商业视觉' }, { id: 'B', text: '一支成片' },
    { id: 'C', text: '一个能访问的网站、智能体或小游戏' }, { id: 'D', text: '一份帮企业省时间的落地方案' } ] },
  { q: '你更想走哪条路？', options: [
    { id: 'A', text: '设计岗，或接视觉单' }, { id: 'B', text: '视频岗，或接视频单' },
    { id: 'C', text: '开发岗，或做自己的产品' }, { id: 'D', text: '进企业做 AI 落地，或当顾问' } ] },
];

export function recommend(answers: DirectionId[]): DirectionId {
  const score: Record<DirectionId, number> = { A: 0, B: 0, C: 0, D: 0 };
  answers.forEach((a) => { score[a] += 1; });
  const last = answers[answers.length - 1];
  let best: DirectionId = last ?? 'C';
  for (const id of DIRECTION_IDS) if (score[id] > score[best]) best = id;
  return best;
}
