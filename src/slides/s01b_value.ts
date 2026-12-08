import type { Slide } from '../deck/types';
import { ENT_SRC, EXPECT, NOT_YET, SCENES } from '../data/enterprise';
import { esc, frag } from '../lib/util';
import { src } from './common';

export const s01b: Slide = {
  id: 'value', title: 'AI 现在能给企业带来什么', minutes: 18, scene: 'value', recSeconds: 12,
  notes: '今天的主角是企业。先讲 AI 已经能用的四类场景（百分比是零售企业最想先做的比例），每类配一个我们做过的东西。\n右边讲企业真实的期望：嵌入现有系统、先试用再买、6 个月内见效——所以我们不做大而全，先做小试点。\n最后一句诚实话：哪些事 AI 现在还做不好，别为了 AI 而 AI。',
  build() {
    const cards = SCENES.map((s, i) => `
      <div class="vcard" data-a style="--d:${(0.35 + i * 0.18).toFixed(2)}s">
        <div class="vc-top"><span class="vc-k">${esc(s.k)}</span><b class="vc-v">${esc(s.v)}</b></div>
        <p class="vc-gain">${esc(s.gain)}</p>
        <p class="vc-ours"><em>我们能做</em>${esc(s.ours)}</p>
      </div>`).join('');
    const ex = EXPECT.map((f, i) => `<li data-a style="--d:${(1.2 + i * 0.15).toFixed(2)}s">${esc(f.text)}</li>`).join('');
    const no = NOT_YET.map((t) => `<span>${esc(t)}</span>`).join('');
    return frag(`
      <div class="value">
        <div class="value-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 1 · 给企业 · AI 能带来什么 · 18 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">AI 现在能给企业<em>带来什么</em>？</h1>
          <p class="lead" data-a style="--d:.25s">零售企业最想先用 AI 做的四件事 ${src(ENT_SRC)}</p>
        </div>
        <div class="vgrid">${cards}</div>
        <div class="vside">
          <div class="vs-title" data-a style="--d:1.1s">企业要的不是「上 AI」，是<em>见效</em></div>
          <ul class="vs-list">${ex}</ul>
          <div class="vs-no" data-a style="--d:1.9s"><small>现在还做不好的</small>${no}</div>
        </div>
      </div>`);
  },
};
