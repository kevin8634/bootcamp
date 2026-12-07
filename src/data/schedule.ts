// 全场时间表（2026-12-19 周六），讲者模式显示；slides 字段 = 这一段包含的屏 key
// v0.3.2：FDE 段 s07 16:45 → s01c 16:53（6）→ s01e 16:59（4）→ s01d 17:03 → s08b 17:08；三条路段 s08 17:15（8）→ s08c 17:22（7）
export interface Block { t: string; k: string; slides?: string[]; end?: string }
export const SCHEDULE: Block[] = [
  { t: '13:30', k: '签到' },
  { t: '14:00–14:10', k: '会长致辞' },
  { t: '14:10–14:50', k: '开场', slides: ['s00', 's01b', 's01'], end: '14:50' },
  { t: '14:50–15:00', k: '人才缺口', slides: ['s02'], end: '15:00' },
  { t: '15:00–15:50', k: 'A、B（合作讲师）', slides: ['s03', 's04'], end: '15:50' },
  { t: '15:50–16:20', k: '下午茶', slides: ['s04b'], end: '16:20' },
  { t: '16:20–16:45', k: 'AI 产品开发', slides: ['s05cd'], end: '16:45' },
  { t: '16:45–17:15', k: 'FDE', slides: ['s07', 's01c', 's01e', 's01d', 's08b'], end: '17:15' },
  { t: '17:15–17:30', k: '三条路', slides: ['s08', 's08c'], end: '17:30' },
  { t: '17:30–17:40', k: '投票', slides: ['s09'], end: '17:40' },
  { t: '17:40–17:55', k: '第一步 + 答疑', slides: ['s10'], end: '17:55' },
  { t: '17:55', k: '合影' },
];
export const blockOf = (key: string | undefined): number => SCHEDULE.findIndex((b) => key !== undefined && (b.slides ?? []).includes(key));
