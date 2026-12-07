// 现场诊断 · 本地规则（不调 API、断网可用）：三问原话 → 场景归类 / AI 适合度 / 1 个月试点第一步 / 验收指标名称
// 只给「现场初步判断」，不报价、不承诺效果、不写数字目标。

export type SceneId = 'P1' | 'P2' | 'P3' | 'P4' | 'G';
export interface Scene { id: SceneId; name: string; desc: string; step: string; metrics: string[]; kw: RegExp[] }

const kw = (words: string[]): RegExp[] => words.map((w) => (/^[A-Za-z]+$/.test(w) ? new RegExp(`(^|[^A-Za-z])${w}([^A-Za-z]|$)`, 'i') : new RegExp(w, 'i')));

export const SCENES: Scene[] = [
  { id: 'P1', name: '技术选型 / FAE 助手', desc: 'AI 读询盘、查型号库、起草推荐与回复；工程师最后核对。', step: '先把规格书和选型表整理进型号库', metrics: ['询盘响应时长', '工程师被打断次数', '人审通过率'], kw: kw(['选型', '替代', '参数', 'FAE', '技术问答']) },
  { id: 'P2', name: '文档与认证助手', desc: 'AI 从资料库找文件、预填问卷与审核材料；负责人确认后提交。', step: '先把常用认证文件和历史问卷整理成资料库', metrics: ['文件准备工时', '退回补件次数', '人审通过率'], kw: kw(['规格书', '认证', 'UL', 'RoHS', '问卷', '审核', '承认书']) },
  { id: 'P3', name: '多语言询报价与客户沟通', desc: 'AI 起草多语言邮件、报价草稿与跟进提醒；价格由业务确认。', step: '先把常用询报价邮件整理成模板和话术库', metrics: ['询盘首次回复时长', '跟进遗漏次数', '人审通过率'], kw: kw(['询价', '报价', '邮件', '英文', '越南', '翻译', '跟进']) },
  { id: 'P4', name: 'AIGC 内容工厂', desc: 'AI 按卖点批量出主图、详情页、短视频初稿；运营挑选和修改。', step: '先挑一组商品，把卖点和素材整理成标准资料', metrics: ['素材出稿时长', '返工次数', '人审通过率'], kw: kw(['主图', '详情页', '短视频', 'listing', '电商', '内容']) },
];
export const GENERAL: Scene = { id: 'G', name: '通用流程助手（客服 / 内部问答 / 报表整理）', desc: 'AI 按资料回答常见问题、整理报表初稿；负责人抽查确认。', step: '先把最常被问的问题和标准答案整理成一份清单', metrics: ['问题处理时长', '重复提问次数', '人审通过率'], kw: [] };

const FIT = [
  { k: '有资料可学', words: ['资料', '文档', '表', '记录', '规格书', '历史'] },
  { k: '规则清楚', words: ['规则', '标准', '流程', '模板', '固定', '选型表', '选型指南', '对照表', '替代表', '参数表'] },
  { k: '有人把关', words: ['审核', '确认', '工程师', '主管', '把关'] },
];

export interface Diagnosis {
  scenes: Scene[];
  fit: { k: string; ok: boolean; hit: string | null }[];
  verdict: string;
  verdictNote: string;
  step: string;
  stepFromUser: boolean;
  metrics: string[];
}

export function diagnose(a1: string, a2: string, a3: string): Diagnosis {
  const hits = SCENES.map((s, i) => ({ s, i, n: s.kw.filter((r) => r.test(a1)).length })).filter((x) => x.n > 0);
  hits.sort((x, y) => y.n - x.n || x.i - y.i);
  const scenes = hits.length ? hits.slice(0, 2).map((x) => x.s) : [GENERAL];
  // 取最长的命中词显示（「规格书」优于「表」）；前面紧挨「没有 / 没 / 无 / 缺 / 不」的不算
  const found = (w: string): boolean => { let i = a2.indexOf(w); while (i >= 0) { if (!/(没有|没|无|缺|不)[^，。,；;]{0,2}$/.test(a2.slice(Math.max(0, i - 4), i))) return true; i = a2.indexOf(w, i + 1); } return false; };
  const fit = FIT.map((f) => { const hit = [...f.words].sort((x, y) => y.length - x.length).find(found) ?? null; return { k: f.k, ok: hit !== null, hit }; });
  const data = fit[0]?.ok ?? false, rules = fit[1]?.ok ?? false, human = fit[2]?.ok ?? false;
  let verdict: string, verdictNote: string;
  if (!data) { verdict = '先补资料'; verdictNote = 'AI 要有东西可学：先把散在各处的文件、表格、历史记录收拢起来。'; }
  else if (!rules) { verdict = '先理清规则'; verdictNote = '资料有了，先把判断规则写清楚（哪些是硬条件、什么情况转人工），再开始试点。'; }
  else { verdict = '适合先试点'; verdictNote = human ? '资料、规则、把关人都在，可以挑这件事做 1 个月试点。' : '资料和规则都在；试点前先定好由谁来最后确认。'; }
  const main = scenes[0] ?? GENERAL;
  const u = a3.trim();
  const metrics: string[] = [];
  for (const m of [...main.metrics.slice(0, 2), ...(scenes[1]?.metrics ?? []), ...main.metrics]) { if (!metrics.includes(m) && metrics.length < 3) metrics.push(m); }
  return { scenes, fit, verdict, verdictNote, step: u || main.step, stepFromUser: !!u, metrics };
}
