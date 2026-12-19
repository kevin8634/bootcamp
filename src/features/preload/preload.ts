// v0.8.0（2026-12-19）：视频预载到本机（Service Worker + Cache Storage），演示时不受网速影响
// v0.8.1：缓存命中的视频改用 blob: 本机地址播放
// v0.8.4：分段续传 + 卡住自动重试；v0.8.5：「强制继续」改为从断点立刻续传（不跳过）
import { BASE, allMedia } from '../../lib/util';
import bgm from '../../assets/audio/bgm.mp3';
import './preload.css';

const CACHE = 'bc-media-v1';
const abs = (u: string): string => new URL(u, location.href).href.split('?')[0]!.split('#')[0]!;
const list = (): string[] => { const s = new Set(allMedia().concat(bgm).map(abs)); return [...s].sort((a, b) => Number(/\.mp4$/.test(a)) - Number(/\.mp4$/.test(b))); };
const ok = (): boolean => 'serviceWorker' in navigator && 'caches' in window && window.isSecureContext;
const mb = (n: number): string => (n / 1048576).toFixed(0);

let btn: HTMLButtonElement | null = null;
let panel: HTMLElement | null = null;
let busy = false;
let kickCur: (() => void) | null = null;
const partial = new Map<string, { parts: Uint8Array[]; got: number; total: number; type: string }>();

/** 下载一个文件：流式读取、显示进度；15 秒没收到数据自动从断点续传（最多 8 次）；点「强制继续」立刻从断点续传 */
async function grab(u: string, onBytes: (n: number, total: number) => void): Promise<Blob> {
  const pp = partial.get(u) ?? { parts: [], got: 0, total: 0, type: '' }; partial.set(u, pp);
  const parts = pp.parts; let got = pp.got; let total = pp.total; let type = pp.type;
  let tries = 0;
  for (let n = 0; tries < 9; n++) {
    const ac = new AbortController();
    let last = Date.now();
    const dog = window.setInterval(() => { if (Date.now() - last > 15000) ac.abort(); }, 1000);
    let manual = false;
    kickCur = () => { manual = true; ac.abort(); };
    try {
      const headers: Record<string, string> = got ? { Range: `bytes=${got}-` } : {};
      const r = await fetch(u + (n ? `?r=${Date.now()}` : ''), { cache: 'no-store', headers, signal: ac.signal });
      if (!r.ok) throw new Error(String(r.status));
      if (got && r.status !== 206) { parts.length = 0; got = 0; pp.got = 0; }
      type = r.headers.get('Content-Type') || type;
      if (!total) { const cr = r.headers.get('Content-Range'); total = cr ? Number(cr.split('/')[1]) : Number(r.headers.get('Content-Length') || 0); }
      const rd = r.body!.getReader();
      for (;;) {
        const { done, value } = await rd.read();
        if (done) break;
        parts.push(value); got += value.length; pp.got = got; pp.total = total; pp.type = type; last = Date.now(); onBytes(got, total);
      }
      if (total && got < total) throw new Error('short');
      partial.delete(u);
      return new Blob(parts as BlobPart[], { type: type || 'application/octet-stream' });
    } catch (e) {
      if (!manual) { tries++; if (tries >= 9) throw e; }
    } finally { window.clearInterval(dog); kickCur = null; }
  }
  throw new Error('fail');
}

// v0.8.1：已缓存的视频/音频直接换成本机 blob: 地址播放（不经网络、不经 Service Worker），旧电脑也不卡
const blobs = new Map<string, string>();
const MEDIA_RE = /\.(mp4|mp3)$/i;
function swap(m: HTMLMediaElement | HTMLSourceElement): void {
  const raw = m.getAttribute('src'); if (!raw || raw.startsWith('blob:')) return;
  const b = blobs.get(abs(raw)); if (!b) return;
  if (m instanceof HTMLMediaElement) {
    const t = m.currentTime, playing = !m.paused;
    m.setAttribute('src', b);
    if (t > 0) { try { m.currentTime = t; } catch { /* ignore */ } }
    if (playing) void m.play().catch(() => undefined);
  } else { m.setAttribute('src', b); (m.parentElement as HTMLMediaElement | null)?.load?.(); }
}
const swapAll = (root: ParentNode): void => root.querySelectorAll<HTMLMediaElement | HTMLSourceElement>('video,audio,source').forEach(swap);
let observing = false;
async function arm(): Promise<void> {
  const c = await caches.open(CACHE);
  for (const u of list()) {
    if (!MEDIA_RE.test(u) || blobs.has(u)) continue;
    const r = await c.match(u); if (!r) continue;
    try { blobs.set(u, URL.createObjectURL(await r.blob())); } catch { /* ignore */ }
  }
  if (!blobs.size) return;
  swapAll(document);
  if (!observing) {
    observing = true;
    new MutationObserver((ms) => {
      for (const m of ms) {
        if (m.type === 'attributes') { const t = m.target as Element; if (t instanceof HTMLMediaElement || t instanceof HTMLSourceElement) swap(t); }
        else m.addedNodes.forEach((n) => { if (n instanceof HTMLMediaElement || n instanceof HTMLSourceElement) swap(n); else if (n instanceof Element) swapAll(n); });
      }
    }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['src'] });
  }
}

function show(html: string, done = false): void {
  if (!panel) { panel = document.createElement('div'); panel.className = 'pl-panel'; document.body.appendChild(panel); }
  panel.innerHTML = html; panel.classList.add('on'); panel.classList.toggle('done', done);
  if (done) window.setTimeout(() => panel?.classList.remove('on'), 5000);
}

async function status(): Promise<{ have: number; total: number }> {
  const urls = list(); const c = await caches.open(CACHE);
  let have = 0; for (const u of urls) if (await c.match(u)) have++;
  return { have, total: urls.length };
}

async function refreshBtn(): Promise<void> {
  if (!btn) return;
  if (!ok()) { btn.textContent = '预载不可用'; btn.disabled = true; return; }
  const s = await status();
  btn.textContent = s.have === s.total ? '已缓存 ✓' : s.have ? `预载视频 ${s.have}/${s.total}` : '预载视频';
  btn.classList.toggle('pl-ok', s.have === s.total);
}

export async function preloadAll(): Promise<void> {
  if (busy || !ok()) return; busy = true;
  try {
    await navigator.serviceWorker.ready;
    try { await navigator.storage?.persist?.(); } catch { /* ignore */ }
    const urls = list(); const c = await caches.open(CACHE);
    // 清掉旧版本留下的文件
    for (const k of await c.keys()) if (!urls.includes(k.url)) await c.delete(k);
    let i = 0, bytes = 0, fail = 0;
    for (const u of urls) {
      i++;
      if (await c.match(u)) { continue; }
      const name = decodeURIComponent(u.split('/').pop() ?? '').replace(/-[A-Za-z0-9_-]{8}\./, '.');
      const paint = (n: number, t: number): void => {
        show(`<b>正在预载视频</b><span>${i} / ${urls.length} · ${name}${t ? ` · ${mb(n)}/${mb(t)} MB` : ''}</span><span>已下载 ${mb(bytes + n)} MB</span><button type="button" class="pl-skip">▶ 强制继续</button><i style="--p:${((i - 1 + (t ? n / t : 0)) / urls.length) * 100}%"></i>`);
        (panel?.querySelector('.pl-skip') as HTMLElement | null)?.addEventListener('click', (e) => { e.stopPropagation(); kickCur?.(); });
      };
      paint(0, 0);
      let lastPaint = 0;
      try {
        const b = await grab(u, (n, t) => { if (Date.now() - lastPaint > 400) { lastPaint = Date.now(); paint(n, t); } });
        bytes += b.size;
        await c.put(u, new Response(b, { headers: { 'Content-Type': b.type || 'application/octet-stream', 'Content-Length': String(b.size) } }));
      } catch { fail++; }
    }
    if (fail) show(`<b>还有 ${fail} 个文件没下完</b><span>网络太慢，已下的部分不会丢。再点一次「预载视频」接着下</span>`, true);
    else show(`<b>全部视频已缓存到本机 ✓</b><span>演示时直接从本机播放，不受网速影响</span>`, true);
  } finally { busy = false; void refreshBtn(); void arm(); }
}

export function mountPreload(hudBtns: HTMLElement | null): void {
  if (!ok()) return;
  void navigator.serviceWorker.register(BASE + 'sw.js', { scope: BASE }).catch(() => undefined);
  if (hudBtns) {
    btn = document.createElement('button'); btn.type = 'button'; btn.title = '把全部视频下载到本机（L）'; btn.textContent = '预载视频';
    btn.addEventListener('click', () => void preloadAll());
    hudBtns.prepend(btn);
    void refreshBtn();
  }
  void arm();
  window.addEventListener('keydown', (e) => { if ((e.key === 'l' || e.key === 'L') && !e.metaKey && !e.ctrlKey && !e.altKey) void preloadAll(); });
}
