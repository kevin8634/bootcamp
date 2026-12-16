// 全场时间表（2026-12-19 周六），讲者模式显示；slides 字段 = 这一段包含的屏 key
// v0.4.7（2026-12-09 王磊定）：企业内容前置 + 穿插。茶歇前讲 AI 能带来什么 + FDE 闭环；茶歇常驻需求登记二维码；产品开发后做诊断与登记。
export interface Block { t: string; k: string; slides?: string[]; end?: string; who?: string }
export const SCHEDULE: Block[] = [
  { t: '13:30', k: '签到' },
  { t: '14:00–14:10', k: '会长致辞' },
  { t: '14:10–14:30', k: '开场 · AI 能给企业带来什么', slides: ['s00', 's00b', 's00c', 's01b'], end: '14:30', who: '企业' },
  { t: '14:30–14:42', k: '我们用 AI 真做出来的', slides: ['s01'], end: '14:42', who: '全场' },
  { t: '14:42–14:58', k: 'FDE · 案例 · 闭环 · 四件事', slides: ['s07', 's07m', 's07b', 's01c', 's01e'], end: '14:58', who: '企业' },
  { t: '14:58–15:06', k: '人才缺口', slides: ['s02'], end: '15:06', who: '过渡' },
  { t: '15:06–15:46', k: '方向 A、B（各 20）', slides: ['s03', 's04'], end: '15:46', who: '人才' },
  { t: '15:46–15:50', k: '缓冲' },
  { t: '15:50–16:20', k: '下午茶 · 企业主一对一', slides: ['s04b'], end: '16:20', who: '企业' },
  { t: '16:20–16:45', k: 'AI 产品开发', slides: ['s05cd'], end: '16:45', who: '人才 + 企业' },
  { t: '16:45–16:58', k: '现场诊断 + 需求登记', slides: ['s01d', 's08b'], end: '16:58', who: '企业' },
  { t: '16:58–17:11', k: '企业在招什么人 + 核心竞争力', slides: ['s08', 's08c'], end: '17:11', who: '人才' },
  { t: '17:11–17:19', k: '投票', slides: ['s09'], end: '17:19', who: '人才' },
  { t: '17:19–17:33', k: '第一步 + 彩蛋', slides: ['s10', 's11'], end: '17:33', who: '全场' },
  { t: '17:33–17:50', k: '答疑' },
  { t: '17:50', k: '合影' },
];
export const blockOf = (key: string | undefined): number => SCHEDULE.findIndex((b) => key !== undefined && (b.slides ?? []).includes(key));
