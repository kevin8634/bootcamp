import type { BgApi, Ctx, MediaItem, Slide } from './types';
import { MediaModal } from './modal';
import { openChannel, type DeckMsg } from '../lib/sync';
import { createVoteBackend, emptyCounts, type VoteCounts } from '../lib/vote';
import { asset, clamp, el, params } from '../lib/util';
import { CAMP_NAME } from '../data/brand';
import { DIRECTION_IDS } from '../data/directions';

export interface DeckOptions { slides: Slide[] }

export function startDeck({ slides }: DeckOptions): void {
  const recParam = params.get('rec');
  const rec = recParam === '16x9' || recParam === '9x16';
  const portrait = recParam === '9x16' || params.get('layout') === 'portrait';
  const preview = params.has('preview');
  const W = portrait ? 1080 : 1920, H = portrait ? 1920 : 1080;
  const total = slides.length;

  document.documentElement.classList.toggle('rec', rec);
  document.documentElement.classList.toggle('portrait', portrait);
  document.documentElement.classList.toggle('preview', preview);

  const app = document.getElementById('app') ?? document.body;
  const canvas = el('canvas', 'bg');
  const wrap = el('div', 'stage-wrap');
  const stage = el('div', 'stage');
  stage.style.width = W + 'px'; stage.style.height = H + 'px';
  wrap.appendChild(stage);
  const black = el('div', 'blackout');
  const hud = el('div', 'hud', `
    <div class="hud-progress"><i></i></div>
    <div class="hud-btns">
      <button data-act="prev" title="上一屏 ←">‹</button>
      <span class="hud-idx"></span>
      <button data-act="next" title="下一屏 →">›</button>
      <button data-act="presenter" title="讲者窗口 P">讲者</button>
      <button data-act="fs" title="全屏 F">全屏</button>
    </div>
    <div class="hud-help">← → 翻页 · 数字键跳屏 · B 黑屏 · F 全屏 · P 讲者窗口</div>`);
  app.append(canvas, wrap, hud, black);
  const modal = new MediaModal(app);

  // ---------- 投票 ----------
  let counts: VoteCounts = emptyCounts();
  const voteSubs = new Set<(c: VoteCounts) => void>();
  const pushVotes = (c: VoteCounts): void => { counts = c; voteSubs.forEach((f) => f(c)); };
  if (!preview) {
    if (rec || params.has('demovotes')) {
      // 录屏 / 演示：本地模拟票数缓慢增长（只用于画面，不写入任何后端）
      const fake = emptyCounts();
      const w = [0.16, 0.14, 0.3, 0.18, 0.22];
      window.setInterval(() => {
        const r = Math.random(); let acc = 0;
        for (let i = 0; i < 5; i++) { acc += w[i] ?? 0; if (r <= acc) { const id = DIRECTION_IDS[i]; if (id) fake[id] += 1; break; } }
        pushVotes({ ...fake });
      }, rec ? 260 : 900);
    } else {
      createVoteBackend().subscribe(pushVotes);
    }
  }

  // ---------- 背景 3D（懒加载） ----------
  let bg: BgApi | null = null;
  let wantIntro = false;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!preview && !params.has('no3d')) {
    const load = (): void => {
      import('../three/bg').then(({ createBackground }) => {
        try {
          bg = createBackground(canvas, { reduced });
          const s = slides[cur]; if (s) bg.setScene(s.scene);
          if (wantIntro) bg.playIntro();
          document.documentElement.classList.add('has3d');
        } catch (e) { console.warn('[bg] WebGL 不可用，使用静态背景', e); }
      }).catch((e: unknown) => console.warn('[bg] 3D 模块加载失败', e));
    };
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) ric(load, { timeout: 300 }); else setTimeout(load, 50);
  }

  // ---------- 屏幕 ----------
  const ctx: Ctx = {
    rec, portrait, preview,
    openMedia: (m: MediaItem) => { void modal.show(m); },
    goto: (i: number) => go(i),
    gotoId: (id: string) => { const i = slides.findIndex((x) => x.id === id); if (i >= 0) go(i); },
    votes: () => counts,
    onVotes: (cb) => { voteSubs.add(cb); cb(counts); return () => voteSubs.delete(cb); },
  };

  const sections = slides.map((s, i) => {
    const sec = el('section', 'slide s-' + s.id);
    sec.dataset.index = String(i);
    sec.appendChild(s.build(ctx));
    if (i > 0) {
      sec.appendChild(el('footer', 'foot', `<img src="${asset('img/logo_mascots.png')}" alt="起士妙动" width="44" height="30"><span>${CAMP_NAME} · 第一期公开课</span><span class="pg">${String(i).padStart(2, '0')} / ${String(total - 1).padStart(2, '0')}</span>`));
    }
    stage.appendChild(sec);
    return sec;
  });

  function fit(): void {
    const vw = window.innerWidth, vh = window.innerHeight;
    const k = Math.min(vw / W, vh / H);
    stage.style.transform = `translate(${(vw - W * k) / 2}px, ${(vh - H * k) / 2}px) scale(${k})`;
  }
  window.addEventListener('resize', fit);
  fit();

  let cur = -1;
  let enteredAt = Date.now();
  let isBlack = false;
  const ch = preview ? null : openChannel(onMsg);
  (window as unknown as { __deckChannel: unknown }).__deckChannel = ch; // 防止被 GC

  function broadcast(): void {
    ch?.postMessage({ type: 'state', index: cur, black: isBlack, enteredAt, total } satisfies DeckMsg);
  }

  function setVideos(sec: HTMLElement, on: boolean): void {
    if (preview) return;
    sec.querySelectorAll<HTMLVideoElement>('video[data-auto]').forEach((v) => {
      if (on) { v.preload = 'auto'; v.muted = true; void v.play().catch(() => undefined); } else v.pause();
    });
  }

  function go(i: number): void {
    const n = clamp(Math.round(i), 0, total - 1);
    if (n === cur) return;
    modal.close();
    const prevSec = sections[cur];
    const prevSlide = slides[cur];
    if (prevSec && prevSlide) { prevSec.classList.remove('active'); setVideos(prevSec, false); prevSlide.leave?.(prevSec); }
    cur = n;
    enteredAt = Date.now();
    const sec = sections[n]; const s = slides[n];
    if (!sec || !s) return;
    // 预热下一屏视频的元数据
    sections[n + 1]?.querySelectorAll<HTMLVideoElement>('video[data-auto]').forEach((v) => { if (v.preload === 'none') v.preload = 'metadata'; });
    void sec.offsetWidth; // 重启 CSS 入场动画
    sec.classList.add('active');
    setVideos(sec, true);
    s.enter?.(sec, ctx);
    if (bg) bg.setScene(s.scene);
    if (s.scene === 'intro') { if (bg) bg.playIntro(); else wantIntro = true; }
    (hud.querySelector('.hud-idx') as HTMLElement).textContent = `${n} / ${total - 1}`;
    (hud.querySelector('.hud-progress i') as HTMLElement).style.width = `${(n / (total - 1)) * 100}%`;
    if (!preview && !rec) history.replaceState(null, '', `#/${n}`);
    document.title = `${s.title} · ${CAMP_NAME}`;
    broadcast();
    scheduleRec();
  }

  function setBlack(b: boolean): void {
    isBlack = b; black.classList.toggle('on', b); bg?.setPaused(b); broadcast();
  }

  function toggleFs(): void {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.().catch(() => undefined);
  }

  function openPresenter(): void {
    window.open(asset('presenter.html'), 'bootcamp-presenter', 'width=1280,height=800');
  }

  function onMsg(m: DeckMsg): void {
    if (m.type !== 'cmd') return;
    if (m.action === 'next') go(cur + 1);
    else if (m.action === 'prev') go(cur - 1);
    else if (m.action === 'goto') go(m.index);
    else if (m.action === 'black') setBlack(!isBlack);
    else if (m.action === 'hello') broadcast();
  }

  // ---------- 键盘 ----------
  let digitBuf = '', digitAt = 0;
  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target as HTMLElement | null;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
    const k = e.key;
    if (k === 'Escape') { if (modal.open) { modal.close(); e.preventDefault(); } return; }
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'ArrowDown') { e.preventDefault(); if (isBlack) setBlack(false); go(cur + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'ArrowUp') { e.preventDefault(); if (isBlack) setBlack(false); go(cur - 1); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(total - 1);
    else if (k === 'b' || k === 'B' || k === '.') setBlack(!isBlack);
    else if (k === 'f' || k === 'F') toggleFs();
    else if (k === 'p' || k === 'P') openPresenter();
    else if (/^[0-9]$/.test(k)) {
      const now = Date.now();
      digitBuf = now - digitAt < 700 ? digitBuf + k : k;
      digitAt = now;
      const v = parseInt(digitBuf, 10);
      if (v < total) go(v); else { digitBuf = k; go(parseInt(k, 10)); }
    }
  });

  hud.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button');
    const a = b?.dataset.act;
    if (a === 'prev') go(cur - 1); else if (a === 'next') go(cur + 1);
    else if (a === 'fs') toggleFs(); else if (a === 'presenter') openPresenter();
  });
  black.addEventListener('click', () => setBlack(false));

  // 控件：鼠标动才出现
  let hideT = 0;
  window.addEventListener('mousemove', () => {
    document.documentElement.classList.add('show-hud');
    window.clearTimeout(hideT);
    hideT = window.setTimeout(() => document.documentElement.classList.remove('show-hud'), 2200);
  });

  // ---------- 录屏模式 ----------
  let recT = 0;
  const only = params.get('only');
  function scheduleRec(): void {
    if (!rec) return;
    window.clearTimeout(recT);
    const s = slides[cur]; if (!s) return;
    recT = window.setTimeout(() => {
      if (only !== null || cur >= total - 1) { (window as unknown as { __recDone: boolean }).__recDone = true; document.documentElement.classList.add('rec-done'); return; }
      go(cur + 1);
    }, s.recSeconds * 1000);
  }

  window.addEventListener('hashchange', () => { const m = /#\/(\d+)/.exec(location.hash); if (m?.[1]) go(parseInt(m[1], 10)); });
  const fromHash = /#\/(\d+)/.exec(location.hash);
  const start = only ?? params.get('from') ?? params.get('slide') ?? fromHash?.[1] ?? '0';
  go(parseInt(start, 10) || 0);
  (window as unknown as { __deck: { go: (i: number) => void; total: number } }).__deck = { go, total };
}
