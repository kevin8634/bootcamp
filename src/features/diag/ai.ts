import type { SupabaseClient } from '@supabase/supabase-js';
import { diagnose, SCENES, GENERAL, type Diagnosis } from './rules';

// v0.7.7（2026-12-16）：现场诊断接智谱 glm-4-flash。Key 存 Supabase Vault（zhipu_api_key），前端只调 rpc diag_ai，见 work/site/diag_ai.sql。
// 失败 / 超时 / ?offline / 未配置 → 回退本机规则，现场不会卡住。
const URL_ = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
let cp: Promise<SupabaseClient> | null = null;
function client(): Promise<SupabaseClient> {
  if (!URL_ || !KEY) return Promise.reject(new Error('未配置 Supabase'));
  if (!cp) cp = import('@supabase/supabase-js').then(({ createClient }) => createClient(URL_, KEY, { auth: { persistSession: false, autoRefreshToken: false } }));
  return cp;
}

interface Item { ok: boolean; why: string }
interface Ai { id: string; scene: string; sceneDesc: string; data: Item; rules: Item; human: Item; step: string; risk: string; metrics: string[] }

const s = (v: unknown, n: number): string => (typeof v === 'string' ? v.trim().slice(0, n) : '');
const item = (v: unknown): Item | null => {
  if (!v || typeof v !== 'object') return null;
  const o = v as Record<string, unknown>;
  const ok = o.ok === true || o.ok === 'true';
  return { ok, why: s(o.why, 24) || (ok ? '已提到' : '未提到，待确认') };
};
function parse(r: unknown): Ai | null {
  if (!r || typeof r !== 'object') return null;
  const o = r as Record<string, unknown>;
  const data = item(o.data), rules = item(o.rules), human = item(o.human);
  const scene = s(o.scene, 20), step = s(o.step, 50);
  if (!scene || !step || !data || !rules || !human) return null;
  const metrics = Array.isArray(o.metrics) ? o.metrics.map((m) => s(m, 16)).filter(Boolean).slice(0, 3) : [];
  const id = s(o.id, 3).toUpperCase();
  return { id, scene, sceneDesc: s(o.sceneDesc, 60), data, rules, human, step, risk: s(o.risk, 40), metrics };
}

export type DiagSource = 'ai' | 'local';
export interface DiagOut extends Diagnosis { src: DiagSource; risk: string; note: string }

function verdictOf(data: boolean, rules: boolean, human: boolean): [string, string] {
  if (!data) return ['先补资料', 'AI 要有东西可学：先把散在各处的文件、表格、历史记录收拢起来。'];
  if (!rules) return ['先理清规则', '资料有了，先把判断规则写清楚（哪些是硬条件、什么情况转人工），再开始试点。'];
  return ['适合先试点', human ? '资料、规则、把关人都在，可以挑这件事做 1 个月试点。' : '资料和规则都在；试点前先定好由谁来最后确认。'];
}

// v0.7.8：每次诊断结果存后台（rpc diag_save），主办方在 leads.html 凭口令查看
function save(a1: string, a2: string, a3: string, d: DiagOut): void {
  const res = { scene: d.scenes.map((x) => x.name).join(' / '), verdict: d.verdict, fit: d.fit.map((f) => `${f.ok ? '✓' : '✗'}${f.k}：${f.hit ?? ''}`), step: d.step, risk: d.risk, metrics: d.metrics };
  const sess = new URLSearchParams(location.search).get('session') || (import.meta.env.VITE_VOTE_SESSION as string | undefined) || 'lesson1';
  client().then((c) => c.rpc('diag_save', { a1, a2, a3, src: d.src, res, s: sess })).catch(() => { /* 离线不存 */ });
}

export async function diagnoseSmart(a1: string, a2: string, a3: string, ms = 20000): Promise<DiagOut> {
  const d = await run(a1, a2, a3, ms);
  save(a1, a2, a3, d);
  return d;
}

async function run(a1: string, a2: string, a3: string, ms: number): Promise<DiagOut> {
  const local = diagnose(a1, a2, a3);
  const fallback = (note: string): DiagOut => ({ ...local, src: 'local', risk: '', note });
  if (new URLSearchParams(location.search).has('offline') || (typeof navigator !== 'undefined' && navigator.onLine === false)) return fallback('离线模式，已用本机规则');
  try {
    const c = await client();
    const call = c.rpc('diag_ai', { a1, a2, a3 }).then(({ data, error }) => { if (error) throw error; return data as Record<string, unknown> | null; });
    const res = await Promise.race([call, new Promise<null>((r) => { window.setTimeout(() => r(null), ms); })]);
    if (!res) return fallback('AI 响应超时，已改用本机规则');
    const ai = res.ok ? parse(res.result) : null;
    if (!ai) return fallback('AI 暂不可用，已改用本机规则');
    const [verdict, verdictNote] = verdictOf(ai.data.ok, ai.rules.ok, ai.human.ok);
    // 场景由 AI 实时归类：P1–P4 用课上产品包口径，其余（G）用 AI 自拟的名称与指标
    const pk = SCENES.find((x) => x.id === ai.id);
    const scenes = pk ? [pk] : [{ ...GENERAL, name: ai.scene, desc: ai.sceneDesc || GENERAL.desc }];
    const metrics = pk ? pk.metrics : (ai.metrics.length === 3 ? ai.metrics : GENERAL.metrics);
    return {
      scenes, verdict, verdictNote, step: ai.step, stepFromUser: false, metrics, src: 'ai', risk: ai.risk, note: '',
      fit: [['有资料可学', ai.data], ['规则清楚', ai.rules], ['有人把关', ai.human]].map(([k, v]) => ({ k: k as string, ok: (v as Item).ok, hit: (v as Item).why })),
    };
  } catch {
    return fallback('AI 暂不可用，已改用本机规则');
  }
}
