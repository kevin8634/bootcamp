import type { Slide } from '../deck/types';
import { $$, asset, esc, frag } from '../lib/util';

// v0.3：原 C（应用开发与智能体）+ 原 D（游戏开发）合并为「AI 产品开发」，v0.3.1 起为方向 C。
// 左卡 v0.3.1：元器件选型与替代料助手（demo.html，示例数据，断网可演示）。
const DO = [
  { k: '把业务需求做成工具', v: '内部助手、小程序、数据看板，接进现有系统' },
  { k: '搭会干活的智能体', v: '接知识库和表格，能调用工具；答不了的转给人' },
  { k: '做互动内容与小游戏', v: '品牌互动页、培训小游戏、浏览器里就能打开的 3D 展示' },
];
const WHERE = ['企业数字化 / IT 部门', 'AI 应用与软件外包公司', '游戏与互动内容公司', '自己做产品、接项目'];
const AGENT_CHAT = [
  { who: 'q', t: '客户询盘：要替代某品牌 4.7µH 功率电感，Isat ≥3A，4×4 以内，车规优先。' },
  { who: 'a', t: '已提取 5 项参数，库里 3 款符合，对比表已生成，不符合项标红。' },
  { who: 'q', t: '客户还问了价格和交期。' },
  { who: 'a', t: '资料里没有，已标「需业务确认」，不编造。回复草稿请工程师确认后发送。' },
];

export const s05cd: Slide = {
  id: 'product', title: 'AI 产品开发', minutes: 25, scene: 'product', recSeconds: 12,
  notes: '主线：一个小团队用 AI 做出能上线的产品——应用、智能体、游戏是同一套本事。\n左卡：元器件选型与替代料助手，点「打开演示」在新标签打开 demo.html（示例数据，断网可用）。\n右卡：3D 建模——用文字生成 27 个 3D 模型、搭出能逛的云南秋天（Neural4D × 浏览器实时 3D，1 分 43 秒），点封面或「全屏播放」带声音。\n底部：企业需要这种人做什么 + 去哪工作。提醒：讲工程方法，不要讲成「玩工具」。',
  build(ctx) {
    const chat = AGENT_CHAT.map((m, i) => `<div class="pa-msg ${m.who}" data-a style="--d:${(0.7 + i * 0.25).toFixed(2)}s">${esc(m.t)}</div>`).join('');
    const doCards = DO.map((x, i) => `<div class="pd-item" data-a style="--d:${(1.4 + i * 0.12).toFixed(2)}s"><b>${i + 1}</b><div><strong>${esc(x.k)}</strong><span>${esc(x.v)}</span></div></div>`).join('');
    const where = WHERE.map((w) => `<span>${esc(w)}</span>`).join('');
    const root = frag(`
      <div class="product">
        <div class="pr-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 4 · 企业需要的人 · 方向 C · AI 产品开发 · 25 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">一个小团队，用 AI 做出<em>能上线的产品</em></h1>
        </div>
        <div class="pr-works">
          <div class="pw pw-agent" data-a style="--d:.35s">
            <div class="pw-top"><span class="pw-tag">作品 1 · 智能体</span><strong>元器件选型与替代料助手</strong><a class="btn pw-open" href="${asset('demo.html')}" target="_blank" rel="noopener">打开演示 ↗</a></div>
            <div class="pa-screen">
              <div class="pa-side"><b>选型助手</b><span class="on">询盘解析</span><span>型号比对</span><span>回复草稿</span><span>转工程师</span></div>
              <div class="pa-chat">${chat}<div class="pa-note">示例数据 · 非真实厂商型号 · 对话为示意</div></div>
            </div>
            <div class="pw-chips"><span>提取参数</span><span>比对型号库</span><span>工程师确认后发送</span></div>
          </div>
          <div class="pw pw-game" data-a style="--d:.5s">
            <div class="pw-top"><span class="pw-tag">作品 2 · 游戏 · 3D 建模</span><strong>文字生成 27 个 3D 模型</strong></div>
            <div class="pg-screen">
              <button class="pg-cover" data-v="n4d" aria-label="全屏播放"><img src="${asset('media/n4d.jpg')}" alt="用文字生成 27 个 3D 模型，搭了一个能逛的云南秋天" loading="lazy" width="1280" height="720"><i>▶</i></button>
            </div>
            <div class="pw-btns">
              <button class="btn" data-v="n4d">▶ 全屏播放（有声）</button>
            </div>
          </div>
        </div>
        <div class="pr-do">
          <div class="pd-title" data-a style="--d:1.3s">企业需要这种人做什么</div>
          <div class="pd-list">${doCards}</div>
        </div>
        <div class="pr-where" data-a style="--d:1.8s"><em>去哪工作</em>${where}</div>
      </div>`);
    $$(root, '[data-v="n4d"]').forEach((b) => b.addEventListener('click', () => ctx.openMedia({ kind: 'video', src: asset('media/n4d.mp4'), poster: asset('media/n4d.jpg'), title: '用文字生成 27 个 3D 模型，搭了一个能逛的云南秋天（Neural4D × 浏览器实时 3D）' })));
    return root;
  },
};
