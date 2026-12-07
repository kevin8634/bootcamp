import type { SupabaseClient } from '@supabase/supabase-js';
import { DIRECTION_IDS, type DirectionId } from '../../data/directions';
import { emptyCounts, type VoteBackend, type VoteCounts, type VoteMeta } from './types';

/**
 * Supabase Realtime 实现（生产默认）。
 * 表 public.votes(id, direction text；线上 check 允许 A–E，v0.3.1 起只写 A–D 四个方向, answers jsonb, session text, created_at)，见 supabase.sql。
 * 首屏：按场次逐方向 head count；之后订阅 postgres_changes INSERT（按 session 过滤），每 20 秒全量校准一次防丢包。
 * supabase-js 只在用到时动态加载，不进首屏包。
 */
export class SupabaseBackend implements VoteBackend {
  readonly name = 'supabase';
  private clientP: Promise<SupabaseClient> | null = null;

  constructor(private url: string, private anonKey: string, readonly session: string) {}

  private client(): Promise<SupabaseClient> {
    if (!this.clientP) {
      this.clientP = import('@supabase/supabase-js').then(({ createClient }) =>
        createClient(this.url, this.anonKey, { auth: { persistSession: false, autoRefreshToken: false } }));
    }
    return this.clientP;
  }

  async submit(direction: DirectionId, meta?: VoteMeta): Promise<void> {
    const sb = await this.client();
    const { error } = await sb.from('votes').insert({ direction, session: this.session, answers: meta?.answers ?? null });
    if (error) throw new Error(error.message);
  }

  subscribe(cb: (counts: VoteCounts) => void): () => void {
    let counts = emptyCounts();
    let stopped = false;
    let cleanup: (() => void) | null = null;
    const seen = new Set<number>(); // 去重：校准和推送可能重叠
    cb(counts);

    const refresh = async (sb: SupabaseClient): Promise<void> => {
      const next = emptyCounts();
      const res = await Promise.all(DIRECTION_IDS.map(async (id) => {
        const { count, error } = await sb.from('votes').select('id', { count: 'exact', head: true }).eq('session', this.session).eq('direction', id);
        if (error) throw new Error(error.message);
        return [id, count ?? 0] as const;
      }));
      res.forEach(([id, c]) => { next[id] = c; });
      if (!stopped) { counts = next; seen.clear(); cb({ ...counts }); }
    };
    const safeRefresh = (sb: SupabaseClient): void => { refresh(sb).catch((e: unknown) => console.warn('[vote] 统计失败', e)); };

    void this.client().then((sb) => {
      if (stopped) return;
      safeRefresh(sb);
      const channel = sb.channel('votes-' + this.session)
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'votes', filter: `session=eq.${this.session}` }, (payload) => {
          const row = payload.new as { id?: number; direction?: string; session?: string };
          if (row.session !== this.session) return;
          if (typeof row.id === 'number') { if (seen.has(row.id)) return; seen.add(row.id); }
          const d = row.direction;
          if (d && (DIRECTION_IDS as string[]).includes(d)) {
            counts = { ...counts, [d]: counts[d as DirectionId] + 1 };
            cb({ ...counts });
          }
        })
        .subscribe((status) => { if (status === 'SUBSCRIBED') safeRefresh(sb); });
      const timer = window.setInterval(() => safeRefresh(sb), 20000);
      cleanup = () => { window.clearInterval(timer); void sb.removeChannel(channel); };
    }).catch((e: unknown) => console.warn('[vote] supabase 初始化失败', e));

    return () => { stopped = true; cleanup?.(); };
  }
}
