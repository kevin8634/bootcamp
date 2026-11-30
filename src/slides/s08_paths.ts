import type { Slide } from '../deck/types';
import { JOB_SITES, PATHS } from '../data/facts';
import { esc, frag } from '../lib/util';
import { src } from './common';

export const s08: Slide = {
  id: 'paths', title: '企业到底在招什么人', minutes: 30, scene: 'paths', recSeconds: 12,
  notes: '三条光轨从「你」分叉：找工作 / 接单 / 一人公司。每条讲：适合谁、数据、现实提醒。\n薪资不写死：点右上角招聘平台，现场搜「AI 智能体 深圳」等关键词实时看（新标签页打开）。\n要点：企业看作品，不只看证书；「包就业」的高价培训要远离。\n台青相关：深圳 2026 年面向台青的实习 / 就业岗位，和「同等适用港澳青年政策」。',
  build(ctx) {
    const P = ctx.portrait;
    const ox = P ? 90 : 150, oy = P ? 470 : 623;
    const ys = P ? [700, 1080, 1460] : [387, 623, 859];
    const ex = P ? 90 : 520;
    const tracks = ys.map((y, i) => P
      ? `<path class="track" style="--d:${(0.4 + i * 0.25).toFixed(2)}s" d="M${ox},${oy} C${ox},${(oy + y) / 2} ${ox - 30},${y - 60} ${ex},${y - 150}"/>`
      : `<path class="track" style="--d:${(0.4 + i * 0.25).toFixed(2)}s" d="M${ox},${oy} C${ox + 200},${oy} ${ex - 220},${y} ${ex},${y}"/>`).join('');
    const cards = PATHS.map((p, i) => `
      <div class="pcard" data-a style="--d:${(0.9 + i * 0.25).toFixed(2)}s">
        <div class="pc-name"><b>${String(i + 1).padStart(2, '0')}</b>${esc(p.name)}<small>适合：${esc(p.who)}</small></div>
        <div class="pc-facts">${p.facts.map((f) => `<p>${esc(f.text)}${src(f.src)}</p>`).join('')}</div>
        <div class="pc-warn"><em>现实提醒</em><p>${esc(p.warn.text)}${src(p.warn.src)}</p></div>
      </div>`).join('');
    const sites = JOB_SITES.map((s) => `<a class="btn ghost" href="${s.url}" target="_blank" rel="noopener">${esc(s.name)} ↗</a>`).join('');
    return frag(`
      <div class="paths">
        <div class="paths-head">
          <div>
            <div class="eyebrow" data-a style="--d:.05s">PART 4 · 30 分钟</div>
            <h1 class="h1 sm" data-a style="--d:.15s">企业到底在<em>招什么人</em>？</h1>
            <p class="lead" data-a style="--d:.3s">三条出路：找工作 · 接单 · 一人公司。薪资和岗位，现场打开招聘平台实时查。</p>
          </div>
          <div class="sites" data-a style="--d:.5s"><span>现场实时查</span>${sites}</div>
        </div>
        <svg class="tracks" viewBox="0 0 ${P ? 1080 : 1920} ${P ? 1920 : 1080}" width="${P ? 1080 : 1920}" height="${P ? 1920 : 1080}">
          <defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#6EC8FF"/><stop offset="1" stop-color="#FFC72C"/></linearGradient></defs>
          ${tracks}
          <circle class="you-dot" cx="${ox}" cy="${oy}" r="16"/>
        </svg>
        <div class="you" style="left:${ox}px;top:${oy}px">你</div>
        <div class="pcards">${cards}</div>
        <div class="paths-foot" data-a style="--d:1.8s">企业看<em>作品</em>，不只看证书 · 远离「包就业」的高价培训 · 本页数字均来自公开报告，口径见来源</div>
      </div>`);
  },
};
