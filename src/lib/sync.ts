/** 主屏 ↔ 讲者窗口同步（同一浏览器内的 BroadcastChannel） */
export const DECK_CHANNEL = 'bootcamp-deck-v1';

export interface DeckState { type: 'state'; index: number; black: boolean; enteredAt: number; total: number }
export type DeckCmd =
  | { type: 'cmd'; action: 'next' | 'prev' | 'black' | 'hello' }
  | { type: 'cmd'; action: 'goto'; index: number };
export type DeckMsg = DeckState | DeckCmd;

export function openChannel(onMsg: (m: DeckMsg) => void): BroadcastChannel | null {
  if (typeof BroadcastChannel === 'undefined') return null;
  const ch = new BroadcastChannel(DECK_CHANNEL);
  ch.addEventListener('message', (e: MessageEvent) => {
    const d = e.data as DeckMsg | null;
    if (d && (d.type === 'state' || d.type === 'cmd')) onMsg(d);
  });
  return ch;
}
