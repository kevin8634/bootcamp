import type { SupabaseClient } from '@supabase/supabase-js';

// 企业需求登记：表 public.needs（anon 只能 insert），大屏只读数量（rpc needs_count）。见 needs.sql
const URL_ = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const NEED_SESSION = new URLSearchParams(location.search).get('session') || (import.meta.env.VITE_VOTE_SESSION as string | undefined) || 'lesson1';

let cp: Promise<SupabaseClient> | null = null;
function client(): Promise<SupabaseClient> {
  if (!URL_ || !KEY) return Promise.reject(new Error('未配置 Supabase'));
  if (!cp) cp = import('@supabase/supabase-js').then(({ createClient }) => createClient(URL_, KEY, { auth: { persistSession: false, autoRefreshToken: false } }));
  return cp;
}

export interface Need { company: string; contact: string; phone: string; industry?: string; size?: string; scenes: string[]; pain?: string; diagnose: boolean; talent: string[] }

export async function submitNeed(n: Need): Promise<void> {
  const sb = await client();
  const { error } = await sb.from('needs').insert({ ...n, session: NEED_SESSION });
  if (error) throw new Error(error.message);
}

/** 每 8 秒拉一次登记数；返回停止函数 */
export function createNeedCounter(cb: (n: number) => void): () => void {
  let alive = true;
  const tick = async (): Promise<void> => {
    try {
      const sb = await client();
      const { data } = await sb.rpc('needs_count', { s: NEED_SESSION });
      if (alive && typeof data === 'number') cb(data);
    } catch { /* 离线时保持原数 */ }
  };
  void tick();
  const id = window.setInterval(() => { void tick(); }, 8000);
  return () => { alive = false; window.clearInterval(id); };
}

// v0.7.7：大屏 AI 归纳（rpc needs_ai，满 3 家才出；服务端缓存，登记数不变不重复调用智谱）。见 work/site/needs_ai.sql
export interface NeedTop { t: string; dir: string; why: string }
export interface NeedAi { n: number; top: NeedTop[] }
const DIRS: Record<string, string> = { A: 'A · AIGC 视觉', B: 'B · AI 视频', C: 'C · AI 产品开发', D: 'D · FDE 实施' };
function normTop(v: unknown): NeedTop[] {
  const arr = (v && typeof v === 'object' && Array.isArray((v as { top?: unknown }).top)) ? (v as { top: unknown[] }).top : [];
  return arr.slice(0, 3).map((x) => {
    const o = (x ?? {}) as Record<string, unknown>;
    const raw = String(o.dir ?? '').toUpperCase();
    const d = raw.includes('FDE') ? 'D' : (raw.match(/[ABCD]/)?.[0] ?? '');
    return { t: String(o.t ?? '').trim().slice(0, 16), dir: DIRS[d] ?? '', why: String(o.why ?? '').trim().slice(0, 34) };
  }).filter((x) => x.t);
}
/** 每 20 秒拉一次 AI 归纳；cb(null) 表示还不够 3 家或暂不可用 */
export function createNeedAi(cb: (a: NeedAi | null) => void): () => void {
  let alive = true;
  const tick = async (): Promise<void> => {
    try {
      const sb = await client();
      const { data } = await sb.rpc('needs_ai', { s: NEED_SESSION });
      const d = (data ?? {}) as Record<string, unknown>;
      const top = d.ready ? normTop(d.ai) : [];
      if (alive) cb(top.length ? { n: Number(d.ai_n ?? d.n ?? 0), top } : null);
    } catch { /* 离线时保持原样 */ }
  };
  void tick();
  const id = window.setInterval(() => { void tick(); }, 20000);
  return () => { alive = false; window.clearInterval(id); };
}
