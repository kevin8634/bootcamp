// 所有数字只取自 work/research/中国AI就业与企业需求分析_v1.md，src 为来源简称（括号内为原文编号）
export interface Fact { text: string; src: string }

export const LAYERS = {
  title: '重心从「造模型」转向「用模型」',
  src: '脉脉 2026.1–7 · 每经网 2026-09-16 [1]',
  rows: [
    { k: '行业落地 / FDE', v: '+1522.73%', note: '前线部署工程师岗位量同比增速，AI 技术类扩招第一', gold: true },
    { k: 'AI 应用开发', v: '60.97%', note: '占新发 AI 岗位比例；Agent 开发工程师最热招', gold: true },
    { k: '技术底座（算力 / 模型）', v: '24.55%', note: '占新发 AI 岗位比例', gold: false },
  ],
};

export const BAY_FACT: Fact = { text: '北上深杭合计贡献近 74% 的 AI 行业岗位需求', src: '猎聘 2026-07 [7]' };

export interface City { name: string; lon: number; lat: number; core: boolean; dx: number; dy: number; facts: Fact[] }
export const CITIES: City[] = [
  { name: '北京', lon: 116.4, lat: 39.9, core: true, dx: 18, dy: -14, facts: [
    { text: '新发岗位 AI 渗透率 30.17%，全国第一', src: '脉脉 2026 春招 [3]' },
    { text: 'AI 核心产业规模预计 4,500 亿元（2025）', src: '北京市经信局 2026-01 [14]' } ] },
  { name: '上海', lon: 121.47, lat: 31.23, core: true, dx: 18, dy: 14, facts: [
    { text: 'AI 新发职位占比 18.99%，全国首位', src: '猎聘 2026-07 [7]' },
    { text: 'AI 求职投递占比 24.74%，求职意向超过北京', src: '猎聘 2026-07 [7]' } ] },
  { name: '杭州', lon: 120.15, lat: 30.27, core: true, dx: 16, dy: 26, facts: [
    { text: '新发岗位 AI 渗透率 28.54%，全国第二', src: '脉脉 2026 春招 [3]' },
    { text: 'AI+OPC 创业政策 2026-12-22 起施行', src: '杭州市政府办公厅 2026-11 [24]' } ] },
  { name: '广州', lon: 113.26, lat: 23.13, core: true, dx: -64, dy: -6, facts: [
    { text: '备案大模型 73 个，全国第三、全省第一', src: '大洋网 2026-05 [18]' },
    { text: 'AI 相关企业超 2,100 家', src: '大洋网 2026-05 [18]' } ] },
  { name: '深圳', lon: 114.06, lat: 22.54, core: true, dx: 18, dy: 22, facts: [
    { text: '规上 AI 企业超 2,600 家；AI 核心产业营收约 2,200 亿元（2025）', src: '深圳政府在线 2026-04 [15]' },
    { text: '在深就业创业的台湾青年，符合规定的同等适用港澳青年就业创业细则', src: '深圳市人社局等 2026-01 [27]' } ] },
  { name: '合肥', lon: 117.27, lat: 31.86, core: false, dx: -58, dy: -8, facts: [
    { text: '新发 AI 岗位增速 +1570.37%，TOP10 城市最高', src: '脉脉 2026.1–7 [1]' } ] },
  { name: '成都', lon: 104.07, lat: 30.67, core: false, dx: -10, dy: 26, facts: [
    { text: '新发 AI 岗位增速 +1159%，全国第二', src: '脉脉 2026.1–7 [1]' },
    { text: '建成 24 个 OPC 社区，入驻团队超 500 个', src: '川观新闻 2026-11 [19]' } ] },
  { name: '苏州', lon: 120.62, lat: 31.3, core: false, dx: -8, dy: -22, facts: [
    { text: '新发 AI 岗位增速 +1068%，全国第三', src: '脉脉 2026.1–7 [1]' } ] },
  { name: '南京', lon: 118.8, lat: 32.06, core: false, dx: -24, dy: -16, facts: [
    { text: 'AI 相关企业 3,600 余家；约 30 个 OPC 社区', src: '南京市政府 2026-07 [20]' } ] },
  { name: '武汉', lon: 114.3, lat: 30.59, core: false, dx: -56, dy: 4, facts: [
    { text: 'AI 招聘增速 38.5%（2026H1）', src: '智联 2026-07 [5]' } ] },
  { name: '长沙', lon: 112.94, lat: 28.23, core: false, dx: -56, dy: 4, facts: [
    { text: 'AI 招聘增速 67.6%，新一线第一（2026H1）', src: '智联 2026-07 [5]' } ] },
  { name: '福州', lon: 119.3, lat: 26.08, core: false, dx: 16, dy: 4, facts: [
    { text: '发放算力消费券，支持两岸青年用 AI 做微短剧、直播电商', src: '福建省台办 2026-08 [32]' } ] },
  { name: '厦门', lon: 118.09, lat: 24.48, core: false, dx: 16, dy: 6, facts: [
    { text: '市级以上台青就业创业基地 26 家', src: '中国台湾网 2026-05 [31]' } ] },
];

export interface Path { id: string; name: string; who: string; facts: Fact[]; warn: Fact }
export const PATHS: Path[] = [
  { id: 'job', name: '找工作', who: '应届生、转行者', facts: [
      { text: '新发 AI 岗位里，AI 应用开发岗占 60.97%', src: '脉脉 2026.1–7 [1]' },
      { text: '深圳 2026 面向台青：1,920 个实习岗、2,492 个就业岗', src: '深圳政府在线 2026-04 [25]' } ],
    warn: { text: '入门岗在收窄：游戏行业要求 3 年以上经验的岗位占 73.34%', src: '四川在线 2026-09 [41]' } },
  { id: 'gig', name: '接单', who: '有作品、有客户来源的人', facts: [
      { text: '零售企业最想先用 AI 做：营销内容 73% · 知识库 65% · 智能客服 62%', src: '中国百货商业协会 2026-08 [35]' },
      { text: '59% 的企业偏好「先试用、达标再采购」', src: '中国百货商业协会 2026-08 [35]' } ],
    warn: { text: '有从业者称小团队接单「七八成收不到尾款」：先学合同和分期收款', src: '每经网 2026-11 [10]' } },
  { id: 'opc', name: '一人公司', who: '有行业资源、能承受风险的人', facts: [
      { text: '深圳 OPC 行动计划：建 10 个以上 OPC 社区，培育超千家 AI 创业企业', src: '深圳市工信局 2026-01 [23]' },
      { text: '人社部新工种「智能体开发员」已发布', src: '上海市政府 2026-09 [42]' } ],
    warn: { text: '小微经营者 58.5% 因价格放弃或停止续费 AI：先做 1–2 个标杆客户', src: '赛迪智库×网商银行 2026-06 [34]' } },
];

export const JOB_SITES = [
  { name: 'BOSS直聘', url: 'https://www.zhipin.com/web/geek/job?query=AI%E6%99%BA%E8%83%BD%E4%BD%93&city=101280600' },
  { name: '猎聘', url: 'https://www.liepin.com/zpaigcfxk82v' },
  { name: '智联招聘', url: 'https://sou.zhaopin.com/?jl=765&kw=AI%E6%99%BA%E8%83%BD%E4%BD%93' },
];

export const ENTERPRISE_FACT: Fact = { text: '零售企业最想先用 AI 做的三件事：营销内容生成 73% · 办公知识库 65% · 智能客服 62%', src: '中国百货商业协会 2026-08 [35]' };

// v0.3.2：AI 时代的核心竞争力（三条路屏之后）
export const CORE = [
  { k: '定义问题', v: '知道要什么、为谁做、怎么算成功' },
  { k: '判断与审美', v: '能分辨好坏、真假、对错，敢否定 AI 的结果' },
  { k: '懂行', v: '领域知识决定 AI 能帮你走多远' },
  { k: '拆解与验收', v: '把大任务拆给 AI，再一步步检查和修正' },
  { k: '交付与负责', v: '把作品做完、交到客户手上，并承担结果' },
  { k: '学习速度和连接', v: '持续跟上新工具；有人脉、有信任、有客户' },
];
export const CORE_QUOTE: readonly [string, string] = ['AI 能替你做事，但不能替你负责；', '能给你答案，但不能替你提问。'];
// 来源：McKinsey Global Institute《Workforce in motion》2026-09-29（美国招聘数据，2022→2026 约 11 倍）
// https://www.mckinsey.com/mgi/our-research/workforce-in-motion-skills-and-pathways-to-future-jobs-in-the-united-states
export const CORE_FACT = { text: '自 2022 年起，美国要求「AI 流畅度」的招聘岗位增长约 11 倍', src: '麦肯锡 MGI《Workforce in motion》2026-09' };
