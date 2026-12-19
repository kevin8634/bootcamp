// v0.8.0（2026-12-19）：视频预载。页面点「预载视频」把媒体整份存进 Cache Storage；
// 这里只负责：命中缓存就从本机返回（支持 Range 206），没命中照常走网络。
const CACHE = 'bc-media-v1';
const MEDIA = /\/assets\/[^/]+\.(mp4|mp3|jpg|jpeg|png|webp)$/i;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !MEDIA.test(url.pathname)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(url.origin + url.pathname);
    if (!hit) return fetch(req);
    const range = req.headers.get('range');
    if (!range) return hit;
    const blob = await hit.blob();
    const size = blob.size;
    const m = /bytes=(\d*)-(\d*)/.exec(range);
    let start = 0, end = size - 1;
    if (m) {
      if (m[1] === '' && m[2] !== '') { start = Math.max(0, size - parseInt(m[2], 10)); }
      else { start = parseInt(m[1] || '0', 10); if (m[2] !== '') end = Math.min(size - 1, parseInt(m[2], 10)); }
    }
    if (start >= size) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    return new Response(blob.slice(start, end + 1), { status: 206, statusText: 'Partial Content', headers: {
      'Content-Type': hit.headers.get('Content-Type') || 'video/mp4',
      'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
  })());
});
