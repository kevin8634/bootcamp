import type { Slide } from '../deck/types';
import { dirById } from '../data/directions';
import { $, $$, asset, esc, frag, Timers } from '../lib/util';
import { canReach } from '../lib/net';
import { dirText } from './common';

const d = dirById('C');
const ROOT = 'https://kevin8634.github.io/';
const WORLDS = [
  { name: '门户', path: '' }, { name: '星图 · 数学', path: 'math-atlas/' }, { name: '宙律 · 物理', path: 'nomoverse/' },
  { name: '元素工坊 · 化学', path: 'element-forge/' }, { name: '生命源码 · 生物', path: 'life-source/' },
  { name: '奇点前夜 · 智能', path: 'pre-singularity/' }, { name: '觉弈 · 认知', path: 'ludoterra/' }, { name: '天枢 · 天文', path: 'starhelm/' },
];
const PROMPT = '做一个网站：让中学生在 3D 星空里玩懂数学，每颗星是一个知识点，点开就能动手做实验。';
const CODE = [
  'const scene = new THREE.Scene();',
  'const stars = await loadAtlas("math/constellations.json");',
  'stars.forEach(s => sky.add(makeStar(s, { glow: true })));',
  'onPick(star => openLab(star.topic));',
  'export function openLab(topic) {',
  '  return mountExperiment(topic, { hud: true, sound: false });',
  '}',
  '// build ✓  deploy → kevin8634.github.io',
];
const timers = new Timers();

export const s05: Slide = {
  id: 'dirC', title: '方向 C · AI 应用开发与智能体', minutes: 20, scene: 'C', recSeconds: 12,
  notes: '屏幕里先演示「一句话需求 → AI 写代码 → 上线」（打字动画是示意）。\n然后直接打开线上的创世计划：上方标签切换七个世界；「新窗口打开」可全屏操作。断网时自动换成本地录屏。\n现场演示：15 分钟做一个网站并上线。\n提醒：这个方向需求最强，但课时不够会变成浅层「玩工具」，要讲清工程方法。',
  build() {
    const tabs = WORLDS.map((w, i) => `<button class="wtab${i === 0 ? ' on' : ''}" data-i="${i}">${esc(w.name)}</button>`).join('');
    return frag(`
      <div class="dir split">
        ${dirText(d)}
        <div class="dir-vis">
          <div class="browser" data-a style="--d:.3s">
            <div class="b-bar"><i></i><i></i><i></i><span class="b-url">kevin8634.github.io</span><a class="b-open" target="_blank" rel="noopener" href="${ROOT}">新窗口打开 ↗</a></div>
            <div class="b-tabs">${tabs}</div>
            <div class="b-body">
              <div class="gen">
                <div class="gen-chat"><b>需求</b><p class="gen-prompt"></p></div>
                <pre class="gen-code"></pre>
                <div class="gen-status">AI 正在写代码…</div><span class="gen-tag">过程示意</span>
              </div>
              <div class="b-live"></div>
            </div>
          </div>
          <p class="live" data-a style="--d:1s">${d.live}</p>
        </div>
      </div>`);
  },
  enter(root, ctx) {
    const pEl = $(root, '.gen-prompt'), code = $(root, '.gen-code'), status = $(root, '.gen-status');
    const gen = $(root, '.gen'), live = $(root, '.b-live'), url = $(root, '.b-url');
    const open = $(root, '.b-open') as HTMLAnchorElement;
    const tabs = $$(root, '.wtab');
    gen.classList.remove('done'); live.innerHTML = ''; pEl.textContent = ''; code.textContent = '';
    status.textContent = 'AI 正在写代码…';
    let online: boolean | null = null;
    const reach = canReach().then((ok) => { online = ok; return ok; });

    const showWorld = async (i: number): Promise<void> => {
      const w = WORLDS[i]; if (!w) return;
      tabs.forEach((t) => t.classList.toggle('on', Number(t.dataset.i) === i));
      const href = ROOT + w.path;
      url.textContent = href.replace('https://', '');
      open.href = href;
      const ok = ctx.preview ? false : (online ?? await reach);
      if (ok) live.innerHTML = `<iframe src="${href}" title="${esc(w.name)}" allow="autoplay; fullscreen" loading="eager"></iframe>`;
      else live.innerHTML = `<div class="b-off"><video src="${asset('media/genesis.mp4')}" poster="${asset('media/genesis.jpg')}" autoplay muted loop playsinline></video><img src="${asset('img/web_s3.webp')}" alt="" width="405" height="720"><img src="${asset('img/web_s5.webp')}" alt="" width="405" height="720"><span>离线模式：播放本地录屏</span></div>`;
    };
    tabs.forEach((t) => { t.onclick = () => { timers.clear(); gen.classList.add('done'); void showWorld(Number(t.dataset.i)); }; });

    // 打字 → 代码流 → 上线
    const speed = ctx.rec ? 0.7 : 1;
    let i = 0;
    timers.every(38 * speed, () => {
      if (i <= PROMPT.length) { pEl.textContent = PROMPT.slice(0, i); i += 1; }
    });
    let line = 0;
    let finished = false;
    timers.after(PROMPT.length * 38 * speed + 300, () => {
      timers.every(260 * speed, () => {
        if (line < CODE.length) { code.textContent += (CODE[line] ?? '') + '\n'; line += 1; }
        else if (!finished) {
          finished = true;
          status.textContent = '已上线 ✓';
          timers.after(500, () => { gen.classList.add('done'); void showWorld(1); });
        }
      });
    });
  },
  leave(root) {
    timers.clear();
    const live = root.querySelector('.b-live'); if (live) live.innerHTML = ''; // 释放 iframe 的 GPU
  },
};
