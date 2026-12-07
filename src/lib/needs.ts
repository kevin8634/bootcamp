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
