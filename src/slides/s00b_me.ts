import type { Slide } from '../deck/types';
import { asset, esc, frag } from '../lib/util';

// 2026-12-09 王磊提供：主讲人自我介绍（开场后、PART 1 前，约 2 分钟）
const ITEMS: [string, string, string][] = [
  ['11 年', 'Bestseller 福建省 IT 经理', '在一线服装零售企业做了 11 年的信息化，懂门店、懂系统，也懂老板要什么'],
  ['PMP', '项目管理专业人士认证', '做 AI 项目也一样：先定范围、排期和验收标准，再动手'],
  ['Yale', '《金融市场》课程证书', '耶鲁大学授权、Coursera 开设，Robert J. Shiller 授课，2026-08-22 完成'],
  ['2026-10', '开始 Vibe Coding', '用自然语言让 AI 写代码，今天屏上的这套课件也是这样做出来的'],
  ['第 55 名', 'Aholo 全球黑客松', '全球参赛作品中排名第 55'],
];

export const s00b: Slide = {
  id: 'me', title: '主讲人 · 王磊', minutes: 2, scene: 'value', recSeconds: 8,
  notes: '30 秒讲来历：11 年零售企业 IT，PMP；今年 10 月开始 Vibe Coding，参加 Aholo 全球黑客松拿到第 55 名。\n重点一句：我不是 AI 圈的人，是从企业里走出来的——所以今天讲的都是企业能落地的事。\n证书不上屏，只口头带过；不展开金融课内容。',
  build() {
    const rows = ITEMS.map(([k, t, d], i) => `
      <li class="me-row" data-a style="--d:${(0.45 + i * 0.16).toFixed(2)}s">
        <b class="me-k">${esc(k)}</b><div><div class="me-t">${esc(t)}</div><p class="me-d">${esc(d)}</p></div>
      </li>`).join('');
    const root = frag(`
      <div class="me">
        <div class="me-left">
          <div class="eyebrow" data-a style="--d:.05s">主讲人 · 2 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">王磊 <em>Rhett</em></h1>
          <p class="lead" data-a style="--d:.25s">深圳市起士妙动科技有限公司 · 联合创始人 · CTO</p>
          <p class="me-quote" data-a style="--d:.35s">从企业 IT 走到 AI 落地：<br>我知道企业卡在哪，也知道 AI 现在能做到哪。</p>
          <ul class="me-list">${rows}</ul>
        </div>
        <figure class="me-photo" data-a style="--d:.3s"><img src="${asset('img/wl_photo.webp')}" alt="主讲人王磊" width="448" height="1170" decoding="async"></figure>
      </div>`);
    return root;
  },
};
