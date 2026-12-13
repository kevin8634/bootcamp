import type { SupabaseClient } from '@supabase/supabase-js';

// 开场签到：表 public.checkins（anon 无直接权限），经 rpc checkin / checkins_export / checkins_count。见 checkins.sql
const URL_ = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const CHECKIN_SESSION = new URLSearchParams(location.search).get('session') || (import.meta.env.VITE_VOTE_SESSION as string | undefined) || 'lesson1';

let cp: Promise<SupabaseClient> | null = null;
function client(): Promise<SupabaseClient> {
  if (!URL_ || !KEY) return Promise.reject(new Error('未配置 Supabase'));
  if (!cp) cp = import('@supabase/supabase-js').then(({ createClient }) => createClient(URL_, KEY, { auth: { persistSession: false, autoRefreshToken: false } }));
  return cp;
}

export interface CheckinRow { id: number; name: string; phone: string; session: string; created_at: string }

/** 签到，返回签到序号 */
export async function checkin(name: string, phone: string): Promise<number> {
  const sb = await client();
  const { data, error } = await sb.rpc('checkin', { p_name: name, p_phone: phone, s: CHECKIN_SESSION });
  if (error) throw new Error(error.message);
  return Number(data);
}

export async function exportCheckins(pass: string): Promise<CheckinRow[]> {
  const sb = await client();
  const { data, error } = await sb.rpc('checkins_export', { pass, s: CHECKIN_SESSION });
  if (error) throw new Error(error.message);
  return (data ?? []) as CheckinRow[];
}

export async function countCheckins(): Promise<number> {
  const sb = await client();
  const { data } = await sb.rpc('checkins_count', { s: CHECKIN_SESSION });
  return typeof data === 'number' ? data : 0;
}
