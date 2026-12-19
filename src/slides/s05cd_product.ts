import type { Slide } from '../deck/types';
import { $, $$, asset, esc, frag, Timers } from '../lib/util';

// v0.3：原 C（应用开发与智能体）+ 原 D（游戏开发）合并为「AI 产品开发」，v0.3.1 起为方向 C。
// 左卡 v0.3.1：元器件选型与替代料助手（demo.html，示例数据，断网可演示）。
const DO = [
  { k: '把业务需求做成工具', v: '内部助手、小程序、数据看板，接进现有系统' },
  { k: '搭会干活的智能体', v: '接知识库和表格，能调用工具；答不了的转给人' },
  { k: '做互动内容与小游戏', v: '品牌互动页、培训小游戏、浏览器里就能打开的 3D 展示' },
];
const WORKBENCH = 'https://kevin8634.github.io/neural-workbench/';
// 工作台访问码：页面不显示，只供「复制密码」按钮写入剪贴板（轻度混淆，非加密）
const WB_K = 'ZTczcS02dnp6LTYzOWMteWh6aw==';
const wbKey = (): string => atob(WB_K).split('').reverse().join('');
const GH_K = 'Yjk4amtrbWM=';
const ghKey = (): string => atob(GH_K).split('').reverse().join('');
const PAINT = asset('case/paint/');
const copyText = async (t: string): Promise<boolean> => {
  try { await navigator.clipboard.writeText(t); return true; } catch {
    const ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy'); ta.remove(); return ok;
  }
};
const wbTimers = new Timers();
const GAMES = [
  { tab: 'AI 游戏开发', src: 'media/game.mp4', poster: 'media/game.jpg', title: 'AI 游戏开发', live: true },
  { tab: '3D 建模 · 27 个模型', src: 'media/n4d.mp4', poster: 'media/n4d.jpg', title: '用文字生成 27 个 3D 模型，搭了一个能逛的云南秋天（Neural4D × 浏览器实时 3D）', live: false },
  { tab: '黑客松作品', src: 'media/hack.mp4', poster: 'media/hack.jpg', title: '黑客松作品：铸造台——法杖从熔岩里烧铸成形（Lux3D 武器库）', live: false },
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
  notes: '主线：一个小团队用 AI 做出能上线的产品——应用、智能体、游戏是同一套本事。\n左卡三个标签：① 元器件选型与替代料助手，点「打开演示」在新标签打开 demo.html（示例数据，断网可用）；② 我自己用的工作台（kevin8634.github.io/neural-workbench，卡里三张工作台截图自动轮播，点画面或「新窗口打开」进入实时网页，有访问验证：点右上「复制密码」再在工作台里粘贴即可，密码不在屏上显示；需联网）；③ 前端设计 · 智能上色：出海手办漆品牌的 AI 上色 Demo（经合作方对接），选风格或上传手办 → AI 给上色方案 → 3D 手办实时换色 → 按部位列出色号 → 一键加购；液态玻璃 UI，桌面和手机两端适配。卡里是截图（底漆与上色后交替），点画面放大；点「打开演示」进在线 Demo（混淆版，带密码和水印），先点「复制密码」再粘贴；需联网，不说客户名、不报价。\n右卡：AI 游戏开发三个作品，点下方标签切换——① AI 游戏开发实机画面；② 3D 建模：用文字生成 27 个 3D 模型、搭出能逛的云南秋天（Neural4D，1 分 43 秒）；③ 黑客松作品：铸造台，法杖从熔岩里烧铸成形（4 分 37 秒）。点画面或「全屏」带声音播放当前作品。\n底部：企业需要这种人做什么 + 去哪工作。提醒：讲工程方法，不要讲成「玩工具」。',
  build(ctx) {
    const chat = AGENT_CHAT.map((m, i) => `<div class="pa-msg ${m.who}" data-a style="--d:${(0.7 + i * 0.25).toFixed(2)}s">${esc(m.t)}</div>`).join('');
    const doCards = DO.map((x, i) => `<div class="pd-item" data-a style="--d:${(1.4 + i * 0.12).toFixed(2)}s"><b>${i + 1}</b><div><strong>${esc(x.k)}</strong><span>${esc(x.v)}</span></div></div>`).join('');
    const where = WHERE.map((w) => `<span>${esc(w)}</span>`).join('');
    const root = frag(`
      <div class="product">
        <div class="pr-head">
          <div class="eyebrow" data-a style="--d:.05s">PART 5 · 企业需要的人 · 方向 C · AI 产品开发 · 25 分钟</div>
          <h1 class="h1 sm" data-a style="--d:.15s">一个小团队，用 AI 做出<em>能上线的产品</em></h1>
        </div>
        <div class="pr-works">
          <div class="pw pw-agent" data-a style="--d:.35s">
            <div class="pw-top"><span class="pw-tag">作品 1 · 智能体与工具</span><strong class="pa-title">元器件选型与替代料助手</strong><button class="btn ghost wb-copy" hidden>复制密码</button><a class="btn pw-open" href="${asset('demo.html')}" target="_blank" rel="noopener">打开演示 ↗</a></div>
            <div class="pa-stage">
            <div class="pa-screen pa-pane on" data-p="0">
              <div class="pa-side"><b>选型助手</b><span class="on">询盘解析</span><span>型号比对</span><span>回复草稿</span><span>转工程师</span></div>
              <div class="pa-chat">${chat}<div class="pa-note">提取参数 → 比对型号库 → 工程师确认后发送 · 示例数据，非真实厂商型号</div></div>
            </div>
            <div class="wb-pane pa-pane" data-p="1" role="button" tabindex="0" aria-label="新窗口打开工作台">${[1, 2, 3].map((n) => `<img class="wb-f${n === 1 ? ' on' : ''}" src="${asset(`img/wb${n}.webp`)}" alt="我自己用的 AI 工作台截图 ${n}" loading="lazy" width="1600" height="900">`).join('')}<span class="wb-dots">${[1, 2, 3].map((n) => `<i${n === 1 ? ' class="on"' : ''}></i>`).join('')}</span></div>
            <div class="gh-pane pa-pane" data-p="2" role="button" tabindex="0" aria-label="放大查看智能上色截图"><img class="gh-f on" src="${asset('img/gh1.webp')}" alt="智能上色 Demo：白色底漆状态" loading="lazy" width="1440" height="900"><img class="gh-f" src="${asset('img/gh2.webp')}" alt="智能上色 Demo：AI 上色后 Cyberpunk Neon" loading="lazy" width="1440" height="900"><span class="gh-cap">底漆 → AI 上色</span></div>
            </div>
            <div class="pg-tabs pa-tabs">
              <button class="pg-tab on" data-pa="0"><b>1</b>选型助手 · 智能体</button>
              <button class="pg-tab" data-pa="1"><b>2</b>我自己用的工作台</button>
              <button class="pg-tab" data-pa="2"><b>3</b>前端设计 · 智能上色</button>
            </div>
          </div>
          <div class="pw pw-game" data-a style="--d:.5s">
            <div class="pw-top"><span class="pw-tag">作品 2 · 游戏</span><strong>AI 游戏开发 · 三个作品</strong></div>
            <div class="pg-screen" role="button" tabindex="0" aria-label="全屏播放当前作品">
              ${GAMES.map((g, i) => `<div class="pg-pane${i === 0 ? ' on' : ''}" data-p="${i}">${g.live
                ? `<video data-auto src="${asset(g.src)}" poster="${asset(g.poster)}" muted loop playsinline preload="none" width="1280" height="720"></video>`
                : `<img src="${asset(g.poster)}" alt="${esc(g.title)}" loading="lazy" width="1280" height="720">`}<i class="pg-play">▶</i></div>`).join('')}
            </div>
            <div class="pg-tabs">
              ${GAMES.map((g, i) => `<button class="pg-tab${i === 0 ? ' on' : ''}" data-t="${i}"><b>${i + 1}</b>${esc(g.tab)}</button>`).join('')}
              <button class="btn pg-full">▶ 全屏（有声）</button>
            </div>
          </div>
        </div>
        <div class="pr-do">
          <div class="pd-title" data-a style="--d:1.3s">企业需要这种人做什么</div>
          <div class="pd-list">${doCards}</div>
        </div>
        <div class="pr-where" data-a style="--d:1.8s"><em>去哪工作</em>${where}</div>
      </div>`);
    const open = $(root, '.pw-open') as HTMLAnchorElement;
    const paTitle = $(root, '.pa-title');
    const wb = $(root, '.wb-pane');
    const openWb = (): void => { window.open(WORKBENCH, '_blank', 'noopener'); };
    wb.addEventListener('click', openWb);
    $(root, '.gh-pane').addEventListener('click', () => { const on = root.querySelector('.gh-f.on') as HTMLImageElement | null; if (on) ctx.openMedia({ kind: 'image', src: on.src, title: '手办漆品牌 · AI 智能上色（液态玻璃 UI，桌面与手机两端适配）' }); });
    const copyBtn = $(root, '.wb-copy') as HTMLButtonElement;
    copyBtn.addEventListener('click', () => {
      void copyText(root.querySelector('.pa-tabs .pg-tab.on[data-pa="2"]') ? ghKey() : wbKey()).then((ok) => {
        copyBtn.textContent = ok ? '已复制 ✓' : '复制失败';
        window.setTimeout(() => { copyBtn.textContent = '复制密码'; }, 1800);
      });
    });
    $$(root, '.pa-tabs .pg-tab').forEach((t) => t.addEventListener('click', () => {
      const k = Number(t.dataset.pa);
      $$(root, '.pa-tabs .pg-tab').forEach((x) => x.classList.toggle('on', x === t));
      $$(root, '.pa-pane').forEach((x) => x.classList.toggle('on', Number(x.dataset.p) === k));
      copyBtn.hidden = k === 0;
      if (k === 1) { paTitle.textContent = '我自己用的 AI 工作台'; open.href = WORKBENCH; open.textContent = '新窗口打开 ↗'; }
      else if (k === 2) { paTitle.textContent = '手办漆品牌 · AI 智能上色'; open.href = PAINT; open.textContent = '打开演示 ↗'; }
      else { paTitle.textContent = '元器件选型与替代料助手'; open.href = asset('demo.html'); open.textContent = '打开演示 ↗'; }
    }));
    let cur = 0;
    const play = (): void => { const g = GAMES[cur]; if (g) ctx.openMedia({ kind: 'video', src: asset(g.src), poster: asset(g.poster), title: g.title }); };
    $$(root, '.pw-game .pg-tab').forEach((t) => t.addEventListener('click', () => {
      cur = Number(t.dataset.t);
      $$(root, '.pw-game .pg-tab').forEach((x) => x.classList.toggle('on', x === t));
      $$(root, '.pg-pane').forEach((x) => { const on = Number(x.dataset.p) === cur; x.classList.toggle('on', on); const pv = x.querySelector('video'); if (pv) { pv.muted = true; if (on && pv.paused) void pv.play().catch(() => undefined); } });
    }));
    $(root, '.pg-full').addEventListener('click', play);
    $(root, '.pg-screen').addEventListener('click', play);
    return root;
  },
  enter(root) {
    const imgs = $$(root, '.wb-f'), dots = $$(root, '.wb-dots i');
    const gh = $$(root, '.gh-f'); let g = 0;
    wbTimers.every(2600, () => { gh[g]?.classList.remove('on'); g = (g + 1) % gh.length; gh[g]?.classList.add('on'); });
    let i = 0;
    wbTimers.every(3500, () => {
      imgs[i]?.classList.remove('on'); dots[i]?.classList.remove('on');
      i = (i + 1) % imgs.length;
      imgs[i]?.classList.add('on'); dots[i]?.classList.add('on');
    });
  },
  leave() { wbTimers.clear(); },
};
