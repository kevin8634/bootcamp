export type DirectionId = 'A' | 'B' | 'C' | 'D' | 'E';
export const DIRECTION_IDS: DirectionId[] = ['A', 'B', 'C', 'D', 'E'];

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

// 文案口径来自 work/camp/intro.html 与五张宣传图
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
    id: 'C', name: 'AI 应用开发与智能体', short: '应用与智能体', color: '#5CF2C8',
    headPrefix: '一个链接，', headline: ['就是', '一个产品'],
    lines: ['不写代码，也能做网站、做会自己干活的智能体。', '现场看：15 分钟做一个网站并上线。'],
    live: '现场打开：创世计划七个学习世界，全部由 AI 协同开发。',
    jobs: 'AI 应用工程师 · 智能体搭建 · 自动化实施',
    chips: ['一句话需求', 'AI 写码', '接入大模型', '智能体协作', '上线交付'],
    firstStep: '用编程 Agent 做一个能访问的小网站，再接入大模型做个助手',
  },
  {
    id: 'D', name: 'AI 游戏开发', short: 'AI 游戏', color: '#FF9F5A',
    headPrefix: '一句话，', headline: ['变成', '一个世界'],
    lines: ['一个人、不到一个月，做出打开浏览器就能玩的 3D RPG。', '现场看：《暗岩秘典》课程案例和 UE 演示。'],
    live: '现场看：《暗岩秘典》实机画面与暗岩传说 UE 画面。',
    jobs: '游戏策划 · 技术美术 · 独立小游戏开发',
    chips: ['一句话需求', 'AI 写码', '3D 模型', '骨骼动作', '浏览器上线'],
    firstStep: '做一个打开浏览器就能玩的小关卡，记下 AI 用在了哪里',
  },
  {
    id: 'E', name: '企业 AI 落地与一人公司', short: '企业落地', color: '#FFC72C',
    headPrefix: '把重复的活，', headline: ['交给', 'AI'],
    lines: ['企业内训、降本增效项目，怎么谈、怎么落地。', '一个人带着 AI，就能接企业的单、开一人公司。'],
    live: '现场看：起士妙动企业 AI 赋能方案，从诊断到试点。',
    jobs: 'AI 训练师 · AI 实施顾问（FDE） · 一人公司',
    chips: ['梳理流程', '搭知识库', '部署智能体', '内训落地', '持续运维'],
    firstStep: '挑一家熟悉的店或公司，写一页「哪些重复的活能交给 AI」',
  },
];

export const dirById = (id: DirectionId): Direction => {
  const d = DIRECTIONS.find((x) => x.id === id);
  if (!d) throw new Error('unknown direction ' + id);
  return d;
};

// 4 道自测题：每个选项对应一个方向
export interface Question { q: string; options: { id: DirectionId; text: string }[] }
export const QUIZ: Question[] = [
  { q: '你最愿意花一个下午做哪件事？', options: [
    { id: 'A', text: '把一张图修到好看' }, { id: 'B', text: '把素材剪成一支短片' },
    { id: 'C', text: '做一个能用的小工具' }, { id: 'D', text: '设计一个关卡或玩法' },
    { id: 'E', text: '帮一家店理顺流程' } ] },
  { q: '别人最常夸你什么？', options: [
    { id: 'A', text: '审美好' }, { id: 'B', text: '会讲故事' },
    { id: 'C', text: '逻辑清楚、爱折腾' }, { id: 'D', text: '脑洞大、爱玩游戏' },
    { id: 'E', text: '会沟通、懂业务' } ] },
  { q: '你最想交出哪种作品？', options: [
    { id: 'A', text: '一套商业视觉' }, { id: 'B', text: '一支成片' },
    { id: 'C', text: '一个能访问的网站或智能体' }, { id: 'D', text: '一个能玩的游戏' },
    { id: 'E', text: '一份帮企业省时间的方案' } ] },
  { q: '你更想走哪条路？', options: [
    { id: 'A', text: '设计岗，或接视觉单' }, { id: 'B', text: '视频岗，或接视频单' },
    { id: 'C', text: '开发岗，或做自己的产品' }, { id: 'D', text: '进游戏公司，或独立开发' },
    { id: 'E', text: '做顾问，或开一人公司' } ] },
];

export function recommend(answers: DirectionId[]): DirectionId {
  const score: Record<DirectionId, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  answers.forEach((a) => { score[a] += 1; });
  const last = answers[answers.length - 1];
  let best: DirectionId = last ?? 'C';
  for (const id of DIRECTION_IDS) if (score[id] > score[best]) best = id;
  return best;
}
