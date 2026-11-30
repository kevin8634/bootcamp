import type { VoteCounts } from '../lib/vote';

export type SceneKey = 'intro' | 'wall' | 'map' | 'A' | 'B' | 'C' | 'D' | 'E' | 'paths' | 'vote' | 'route';

export interface BgApi {
  setScene(k: SceneKey): void;
  playIntro(): void;
  setPaused(p: boolean): void;
  dispose(): void;
}

export interface Ctx {
  rec: boolean;
  portrait: boolean;
  preview: boolean;
  /** 打开全屏播放（视频或网页） */
  openMedia(m: MediaItem): void;
  goto(i: number): void;
  votes(): VoteCounts;
  onVotes(cb: (c: VoteCounts) => void): () => void;
}

export interface MediaItem { kind: 'video' | 'iframe' | 'image'; src: string; title: string; poster?: string; fallback?: string; vertical?: boolean }

export interface Slide {
  id: string;
  title: string;
  /** 按大纲的讲解时长（分钟），讲者窗口倒计时用 */
  minutes: number;
  notes: string;
  scene: SceneKey;
  /** 录屏模式下这一屏停留秒数 */
  recSeconds: number;
  build(ctx: Ctx): HTMLElement;
  enter?(root: HTMLElement, ctx: Ctx): void;
  leave?(root: HTMLElement): void;
}
