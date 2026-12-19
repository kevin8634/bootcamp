export const BASE = import.meta.env.BASE_URL;
// v0.3.2：图片/视频放 src/assets/，由 Vite 打包并给文件名加 hash（长缓存）；页面（*.html）仍按 BASE 拼路径
const HASHED = import.meta.glob('../assets/{img,media}/*', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const BY_NAME: Record<string, string> = {};
for (const [k, v] of Object.entries(HASHED)) BY_NAME[k.replace('../assets/', '')] = v;
export const asset = (p: string): string => { const k = p.replace(/^\//, ''); return BY_NAME[k] ?? BASE + k; };

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, html?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}

export function frag(html: string): HTMLElement {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  const f = t.content.firstElementChild;
  if (!(f instanceof HTMLElement)) throw new Error('frag: no element');
  return f;
}

export function $(root: ParentNode, sel: string): HTMLElement {
  const e = root.querySelector(sel);
  if (!(e instanceof HTMLElement)) throw new Error('missing ' + sel);
  return e;
}
export function $$(root: ParentNode, sel: string): HTMLElement[] {
  return Array.from(root.querySelectorAll(sel)).filter((x): x is HTMLElement => x instanceof HTMLElement);
}

export const clamp = (v: number, a: number, b: number): number => Math.min(b, Math.max(a, v));
export const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] ?? c));

/** 可取消的定时器集合：离开一屏时统一清理 */
export class Timers {
  private ids: number[] = [];
  private raf: number[] = [];
  after(ms: number, fn: () => void): void { this.ids.push(window.setTimeout(fn, ms)); }
  every(ms: number, fn: () => void): void { this.ids.push(window.setInterval(fn, ms)); }
  loop(fn: (t: number) => boolean | void): void {
    const tick = (t: number): void => { if (fn(t) === false) return; this.raf.push(requestAnimationFrame(tick)); };
    this.raf.push(requestAnimationFrame(tick));
  }
  clear(): void {
    this.ids.forEach((i) => { clearTimeout(i); clearInterval(i); });
    this.raf.forEach((r) => cancelAnimationFrame(r));
    this.ids = []; this.raf = [];
  }
}

export const params = new URLSearchParams(location.search);
/** v0.8.0：所有打包进来的图片/视频地址（预载用） */
export const allMedia = (): string[] => Object.values(BY_NAME);
