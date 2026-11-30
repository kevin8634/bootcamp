/**
 * 判断能否打开线上作品（创世计划）。用一张站内真实图片探测：能加载出图才算在线，
 * 断网、代理拦截或 3 秒无响应都回退到本地录屏 / 截图。URL 加 ?offline 可强制离线演示。
 */
const PROBE = 'https://kevin8634.github.io/world-01.webp';
let cache: { at: number; ok: boolean } | null = null;

export function canReach(): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return Promise.resolve(false);
  if (new URLSearchParams(location.search).has('offline')) return Promise.resolve(false);
  if (cache && Date.now() - cache.at < 30000) return Promise.resolve(cache.ok);
  return new Promise((resolve) => {
    const img = new Image();
    const done = (ok: boolean): void => { window.clearTimeout(t); img.onload = img.onerror = null; cache = { at: Date.now(), ok }; resolve(ok); };
    const t = window.setTimeout(() => done(false), 3000);
    img.onload = () => done(img.naturalWidth > 0);
    img.onerror = () => done(false);
    img.src = PROBE + '?t=' + Date.now();
  });
}
