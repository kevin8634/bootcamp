import '../styles/tokens.css';
import '../styles/vote.css';
import '../styles/openfilm.css';
import { CAMP_NAME } from '../data/brand';
import { esc } from '../lib/util';

// v0.4.6（2026-12-09）：优先国产工具，一句话安装
const app = document.getElementById('app') as HTMLElement;
const cmd = (c: string, big = false): string => `<div class="of-cmd${big ? ' big' : ''}"><code>${esc(c)}</code><button type="button" data-c="${esc(c)}">复制</button></div>`;
const SAY = '帮我安装 OpenFilm 这个 Skill：https://github.com/openfilm/openfilm 。装好后检查电脑有没有 Node 22.2 以上版本和 ffmpeg，缺什么帮我装上，最后告诉我怎么用。';

const TOOLS = [
  { n: '豆包', t: '字节跳动', how: '打开豆包电脑版 → 新工作任务 → 运行环境选「本地电脑」→ 把这句话粘贴发送。', tip: '要选「本地电脑」：云电脑闲置后会被回收，装的工具会丢。' },
  { n: 'WorkBuddy', t: '腾讯', how: '打开 WorkBuddy → 新建对话 → 把这句话粘贴发送。', tip: '弹出「允许下载 / 运行命令」时点允许；装好后新建一个对话再用。' },
  { n: 'DSH', t: 'DeepSeek Harness', how: '打开 DSH 桌面版（或终端运行 npx @deepseek-ai/dsh web）→ 新会话 → 把这句话粘贴发送。', tip: 'DSH 会自动读取 ~/.agents/skills 里的技能，装好后下一次对话就能用。' },
];

app.innerHTML = `<header class="vh"><span>${esc(CAMP_NAME)}</span><small>公开课彩蛋 · OpenFilm 安装与使用教程</small></header>
<main class="vm of">
  <h1 class="qt">一句话装好，一句话<em>剪视频</em></h1>
  <p class="of-lead">OpenFilm 是开源免费的 AI 视频技能（Skill）。装进你的 AI 助手后，用大白话告诉它想要什么片子，它就帮你选片、卡点、加字幕、配乐，导出 MP4。现场那支 1 分钟的片子就是这样做的。</p>

  <section class="of-card hot"><h2><i>1</i>复制这句话</h2>
    <p>发给下面任意一个国产 AI 助手，它会自己完成安装：</p>${cmd(SAY, true)}</section>

  <section class="of-card"><h2><i>2</i>选一个 AI 助手粘贴进去</h2>
    <div class="of-tools">${TOOLS.map((x) => `<div class="of-tool"><div class="of-tn"><b>${esc(x.n)}</b><small>${esc(x.t)}</small></div><p>${esc(x.how)}</p><p class="of-tip">${esc(x.tip)}</p></div>`).join('')}</div>
    <p class="of-tip">用 Trae、Cursor、Claude Code、Codex 的朋友，也是同一句话。</p></section>

  <section class="of-card"><h2><i>3</i>开始剪片</h2>
    <p>把素材放进一个文件夹，在 AI 助手里打开这个文件夹，然后说，比如：</p>
    ${cmd('把这个文件夹里的视频剪成 1 分钟的夏日回忆短片，自动卡点、加字幕、配轻快的音乐。', true)}
    ${cmd('用这 5 张产品图做一支 30 秒的竖版宣传片。', true)}
    ${cmd('把这段 20 分钟的讲座剪成 3 条 1 分钟的短视频。', true)}
    <p>做好后它会打开编辑器给你看，哪里不满意直接说「第 3 秒的字幕换成……」就行。</p></section>

  <section class="of-card soft"><h2>装不上？</h2>
    <ul>
      <li><b>它说没有权限：</b>在助手里把权限改成「按需确认」，弹窗时点允许。</li>
      <li><b>下载很慢或连不上 GitHub：</b>对它说「npm 换成国内镜像 npmmirror 再装一次」。</li>
      <li><b>想自己动手：</b>先装 Node（nodejs.org 下载 LTS 版）和 ffmpeg，再在终端运行：</li>
    </ul>
    ${cmd('npm config set registry https://registry.npmmirror.com')}
    ${cmd('npx skills add openfilm/openfilm')}
    <p class="of-tip">遇到问题让 AI 运行 npx openfilm doctor，它会告诉你缺什么。</p></section>

  <section class="of-card soft"><h2>小提示</h2>
    <ul><li>先从 30 秒到 1 分钟的短片开始，最快看到效果。</li>
    <li>配音、配乐要用你自己的服务账号；不用也能做。</li>
    <li>官网 openfilm.dev · 源码 github.com/openfilm/openfilm（MIT 开源）</li></ul></section>

  <p class="hint">想系统学 AI 剪辑？参会即免费领取 <b>AI 自动剪辑课</b>，会后找工作人员登记。</p>
</main>`;

app.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-c]');
  if (!b) return;
  const t = b.dataset.c ?? '';
  const ok = (): void => { b.textContent = '已复制 ✓'; setTimeout(() => { b.textContent = '复制'; }, 1600); };
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(t).then(ok).catch(() => fallback(t, ok)); else fallback(t, ok);
});
function fallback(t: string, ok: () => void): void {
  const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch { /* ignore */ } ta.remove();
}
