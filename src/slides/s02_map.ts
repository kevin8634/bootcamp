import type { Slide } from '../deck/types';
import { $$, esc, frag, Timers } from '../lib/util';
import { BAY_FACT, CITIES, LAYERS } from '../data/facts';
import { src } from './common';

// 经纬度 → 星图坐标（等距投影，只画城市点，不画行政边界）
const LON0 = 102, LON1 = 124, LAT0 = 21, LAT1 = 41.5;
const MW = 760, MH = 760;
const px = (lon: number): number => ((lon - LON0) / (LON1 - LON0)) * MW;
const py = (lat: number): number => MH - ((lat - LAT0) / (LAT1 - LAT0)) * MH * 0.92 - 30;

const timers = new Timers();

function cityPanel(i: number): string {
  const c = CITIES[i]; if (!c) return '';
  return `<div class="cp-name">${esc(c.name)}<small>${c.core ? '存量核心' : '增量城市'}</small></div>` +
    c.facts.map((f) => `<p class="cp-fact">${esc(f.text)}${src(f.src)}</p>`).join('');
}

export const s02: Slide = {
  id: 'map', title: '人才缺口在哪一层', minutes: 10, scene: 'map', recSeconds: 12,
  notes: '先讲左边城市星图：北上广深杭依次点亮，是 AI 岗位的存量核心；合肥、成都、苏州是增速最快的增量城市。点任一城市看数据。\n再讲右边三层：重心已经从「造模型」转向「用模型」，应用开发占新发 AI 岗位六成，FDE 增速第一。\n湾区机会：硬件终端、电商、游戏、出海、企业服务。\n所有数字都标了来源；口径不同的数字不要横比。',
  build() {
    const sz = CITIES.find((c) => c.name === '深圳');
    const sx = sz ? px(sz.lon) : 0, sy = sz ? py(sz.lat) : 0;
    const lines = CITIES.filter((c) => c.name !== '深圳').map((c, i) =>
      `<path class="ml${c.core ? ' core' : ''}" style="--d:${(0.6 + i * 0.08).toFixed(2)}s" d="M${sx.toFixed(0)},${sy.toFixed(0)} Q${((sx + px(c.lon)) / 2 + 40).toFixed(0)},${((sy + py(c.lat)) / 2 - 60).toFixed(0)} ${px(c.lon).toFixed(0)},${py(c.lat).toFixed(0)}"/>`).join('');
    const grid = Array.from({ length: 6 }, (_, i) => `<line x1="0" x2="${MW}" y1="${(i * MH / 5).toFixed(0)}" y2="${(i * MH / 5).toFixed(0)}"/>`).join('') +
      Array.from({ length: 6 }, (_, i) => `<line y1="0" y2="${MH}" x1="${(i * MW / 5).toFixed(0)}" x2="${(i * MW / 5).toFixed(0)}"/>`).join('');
    const nodes = CITIES.map((c, i) => `
      <g class="city${c.core ? ' core' : ''}" data-i="${i}" transform="translate(${px(c.lon).toFixed(0)},${py(c.lat).toFixed(0)})" style="--d:${(c.core ? 0.3 + i * 0.35 : 2.2 + i * 0.1).toFixed(2)}s">
        <circle class="halo" r="${c.core ? 30 : 18}"/><circle class="dot" r="${c.core ? 9 : 5.5}"/>
        <text x="${c.dx}" y="${c.dy}">${esc(c.name)}</text>
      </g>`).join('');
    const rows = LAYERS.rows.map((r, i) => `
      <div class="layer${r.gold ? ' gold' : ''}" data-a style="--d:${(0.5 + i * 0.25).toFixed(2)}s">
        <div class="lk">${esc(r.k)}</div><div class="lv">${esc(r.v)}</div><div class="ln">${esc(r.note)}</div>
      </div>`).join('');
    return frag(`
      <div class="map split">
        <div class="map-left">
          <div class="eyebrow" data-a style="--d:.05s">PART 2 · 人才缺口 · 10 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">人才缺口在<em>哪一层</em>？</h1>
          <svg class="starmap" viewBox="-40 -20 ${MW + 80} ${MH + 40}" width="${MW + 80}" height="${MH + 40}" aria-label="城市星图（示意位置）">
            <g class="grid">${grid}</g>
            <g class="mlines">${lines}</g>
            ${nodes}
          </svg>
          <div class="map-note">城市星图 · 按经纬度示意位置，点城市看数据</div>
        </div>
        <div class="map-right">
          <div class="layers-title" data-a style="--d:.3s">${esc(LAYERS.title)}</div>
          <div class="layers">${rows}</div>
          <div class="layers-src" data-a style="--d:1.2s">${src(LAYERS.src)}</div>
          <div class="bay" data-a style="--d:1.4s"><b>${esc(BAY_FACT.text)}</b>${src(BAY_FACT.src)}</div>
          <div class="city-panel" data-a style="--d:1.6s">${cityPanel(4)}</div>
          <div class="bay-chips" data-a style="--d:1.8s"><span>湾区机会</span>硬件终端 · 电商 · 游戏 · 出海 · 企业服务</div>
        </div>
      </div>`);
  },
  enter(root, ctx) {
    const panel = root.querySelector('.city-panel') as HTMLElement;
    const nodes = $$(root, '.city');
    const show = (i: number): void => {
      nodes.forEach((n) => n.classList.toggle('sel', Number(n.dataset.i) === i));
      panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
      panel.innerHTML = cityPanel(i);
    };
    nodes.forEach((n) => { n.onclick = () => { timers.clear(); show(Number(n.dataset.i)); }; });
    show(4);
    // 自动轮播五个核心城市 + 两个增速城市（点击后停止）
    const seq = [4, 0, 1, 3, 2, 5, 6];
    let k = 0;
    timers.every(ctx.rec ? 1600 : 4500, () => { k = (k + 1) % seq.length; show(seq[k] ?? 4); });
  },
  leave() { timers.clear(); },
};
