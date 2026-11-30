import { LocalMockBackend } from './local';
import { SupabaseBackend } from './supabase';
import type { VoteBackend } from './types';

export type { VoteBackend, VoteCounts, VoteMeta } from './types';
export { emptyCounts } from './types';
export { LocalMockBackend } from './local';

/** 场次：URL ?session= > VITE_VOTE_SESSION > 'lesson1'。大屏与手机端用同一场次才会互通。 */
export function voteSession(): string {
  const q = new URLSearchParams(location.search).get('session');
  const s = (q ?? import.meta.env.VITE_VOTE_SESSION ?? 'lesson1').trim();
  return /^[\w-]{1,64}$/.test(s) ? s : 'lesson1';
}

/** 选择后端：URL ?vote=local|supabase > VITE_VOTE_BACKEND > 有 Supabase 配置则 supabase（生产默认），否则本机模拟 */
export function createVoteBackend(): VoteBackend {
  const env = import.meta.env;
  const session = voteSession();
  const q = new URLSearchParams(location.search).get('vote');
  const want = q ?? (env.VITE_VOTE_BACKEND || (env.VITE_SUPABASE_URL ? 'supabase' : 'local'));
  if (want === 'supabase') {
    if (env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY) return new SupabaseBackend(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY, session);
    console.warn('[vote] 缺少 VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY，回退到本机模拟');
  }
  return new LocalMockBackend(session);
}
