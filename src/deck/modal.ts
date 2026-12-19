import type { MediaItem } from './types';
import { canReach } from '../lib/net';
import { esc } from '../lib/util';

/** 全屏播放层：视频带声音播放；网页用 iframe，断网时自动换本地录屏 */
export class MediaModal {
  readonly root: HTMLElement;
  private box: HTMLElement;
  private cap: HTMLElement;
  open = false;
  private held: HTMLVideoElement[] = [];

  constructor(parent: HTMLElement) {
    this.root = document.createElement('div');
    this.root.className = 'modal';
    this.root.innerHTML = '<div class="modal-box"></div><div class="modal-cap"></div><button class="modal-x" aria-label="关闭">✕</button>';
    this.box = this.root.querySelector('.modal-box') as HTMLElement;
    this.cap = this.root.querySelector('.modal-cap') as HTMLElement;
    (this.root.querySelector('.modal-x') as HTMLElement).addEventListener('click', () => this.close());
    this.root.addEventListener('click', (e) => { if (e.target === this.root) this.close(); });
    parent.appendChild(this.root);
  }

  async show(m: MediaItem): Promise<void> {
    this.held = [...document.querySelectorAll<HTMLVideoElement>('video')].filter((x) => !x.paused && !this.box.contains(x));
    this.held.forEach((x) => x.pause());
    this.close();
    this.open = true;
    this.root.classList.add('on');
    this.cap.innerHTML = esc(m.title);
    this.box.className = 'modal-box' + (m.vertical ? ' vertical' : '') + ' ' + m.kind;
    if (m.kind === 'iframe') {
      this.box.innerHTML = '<div class="modal-loading">正在打开线上作品…</div>';
      const ok = await canReach();
      if (!this.open) return;
      if (ok) {
        this.box.innerHTML = `<iframe src="${esc(m.src)}" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen></iframe>`;
        this.cap.innerHTML = esc(m.title) + ` <a href="${esc(m.src)}" target="_blank" rel="noopener">新窗口打开 ↗</a>`;
      } else if (m.fallback) {
        this.box.className = 'modal-box video vertical';
        this.box.innerHTML = `<video src="${esc(m.fallback)}" poster="${esc(m.poster ?? '')}" autoplay loop playsinline controls></video>`;
        this.cap.innerHTML = esc(m.title) + ' <span class="off">（离线：播放本地录屏）</span>';
      }
    } else if (m.kind === 'video') {
      this.box.innerHTML = `<video src="${esc(m.src)}" poster="${esc(m.poster ?? '')}" autoplay playsinline controls></video>`;
      const v = this.box.querySelector('video');
      // 只有浏览器明确禁止有声自动播放时才静音；被换成本机 blob 地址打断（AbortError）时继续有声播放
      const tryPlay = (n: number): void => { v?.play().catch((e: DOMException) => { if (!v) return; if (e?.name === 'NotAllowedError') { v.muted = true; void v.play().catch(() => undefined); } else if (n < 3) window.setTimeout(() => tryPlay(n + 1), 150); }); };
      tryPlay(0);
    } else {
      this.box.innerHTML = `<img src="${esc(m.src)}" alt="${esc(m.title)}">`;
    }
  }

  close(): void {
    if (!this.open) return;
    this.open = false;
    this.root.classList.remove('on');
    this.box.querySelectorAll('video').forEach((v) => { v.pause(); v.removeAttribute('src'); v.load(); });
    this.box.innerHTML = '';
    this.held.forEach((x) => { if (x.isConnected) void x.play().catch(() => undefined); });
    this.held = [];
  }
}
