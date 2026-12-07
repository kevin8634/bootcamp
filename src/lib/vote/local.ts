import { DIRECTION_IDS, type DirectionId } from '../../data/directions';
import { emptyCounts, type VoteBackend, type VoteCounts, type VoteMeta } from './types';

const CHANNEL = 'bootcamp-votes';

/** 本机模拟：localStorage 存票数 + BroadcastChannel 推送，同一台电脑多个标签页可演示实时效果。 */
export class LocalMockBackend implements VoteBackend {
  readonly name = 'local';
  private readonly KEY: string;
  constructor(readonly session: string) { this.KEY = 'bootcamp-votes-v2:' + session; }
  private ch: BroadcastChannel | null = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(CHANNEL) : null;

  private read(): VoteCounts {
    const c = emptyCounts();
    try {
      const raw = localStorage.getItem(this.KEY);
      if (raw) {
        const o = JSON.parse(raw) as Partial<Record<string, unknown>>;
        for (const id of DIRECTION_IDS) { const v = o[id]; if (typeof v === 'number' && v >= 0) c[id] = Math.floor(v); }
      }
    } catch { /* 隐私模式等：当 0 票处理 */ }
    return c;
  }

  private write(c: VoteCounts): void {
    try { localStorage.setItem(this.KEY, JSON.stringify(c)); } catch { /* ignore */ }
    this.ch?.postMessage({ type: 'counts', counts: c });
  }

  async submit(direction: DirectionId, _meta?: VoteMeta): Promise<void> {
    void _meta;
    const c = this.read();
    c[direction] += 1;
    this.write(c);
  }

  reset(): void { this.write(emptyCounts()); }

  subscribe(cb: (counts: VoteCounts) => void): () => void {
    cb(this.read());
    const onMsg = (e: MessageEvent): void => {
      const d = e.data as { type?: string } | null;
      if (d && d.type === 'counts') cb(this.read());
    };
    const onStorage = (e: StorageEvent): void => { if (e.key === this.KEY) cb(this.read()); };
    this.ch?.addEventListener('message', onMsg);
    window.addEventListener('storage', onStorage);
    return () => {
      this.ch?.removeEventListener('message', onMsg);
      window.removeEventListener('storage', onStorage);
    };
  }
}
