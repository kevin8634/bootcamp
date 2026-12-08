import '../styles/tokens.css';
import '../styles/vote.css';
import '../styles/openfilm.css';
import { CAMP_NAME } from '../data/brand';
import { esc } from '../lib/util';

const app = document.getElementById('app') as HTMLElement;
const cmd = (c: string): string => `<div class="of-cmd"><code>${esc(c)}</code><button type="button" data-c="${esc(c)}">复制</button></div>`;

app.innerHTML = `<header class="vh"><span>${esc(CAMP_NAME)}</span><small>公开课彩蛋 · OpenFilm 安装与使用教程</small></header>
<main class="vm of">
  <h1 class="qt">3 步装好，让 AI 帮你<em>剪视频</em></h1>
  <p class="of-lead">OpenFilm 是开源免费的 AI 视频工具。你用自然语言告诉 AI 想要什么片子，它写成「网页式」的片子，再导出 MP4。现场那支 1 分钟的片子就是这样做的。</p>

  <section class="of-card"><h2><i>0</i>先准备</h2>
    <ul><li>一台电脑：Windows、Mac、Linux 都行</li>
    <li>一个会写代码的 AI 助手：Claude Code、Codex、Cursor 等任选一个</li>
    <li>Chrome 或 Edge 浏览器</li></ul></section>

  <section class="of-card"><h2><i>1</i>装好 Node 和 ffmpeg</h2>
    <p>Node 要 <b>22.2 或更新</b>：到 nodejs.org 下载「LTS」版，一路下一步。</p>
    <p>ffmpeg（处理视频的工具）：</p>
    <p class="of-os">Windows</p>${cmd('winget install ffmpeg')}
    <p class="of-os">Mac</p>${cmd('brew install ffmpeg')}
    <p>装完打开终端，输入下面两行，能看到版本号就成功了：</p>${cmd('node -v')}${cmd('ffmpeg -version')}</section>

  <section class="of-card"><h2><i>2</i>一行命令装技能</h2>
    <p>在终端里运行：</p>${cmd('npx skills add openfilm/openfilm')}
    <p class="of-tip">第一次运行会自动下载一个浏览器内核，稍等几分钟。</p>
    <p>如果你的 AI 助手不支持「技能」，直接对它说：</p>${cmd('运行 npx -y openfilm@latest，按它打印的手册做')}</section>

  <section class="of-card"><h2><i>3</i>对 AI 说一句话</h2>
    <p>把素材放进一个文件夹，然后在这个文件夹里对 AI 说，比如：</p>
    <ul class="of-say"><li>「把这个文件夹里的视频剪成 1 分钟的夏日回忆短片，自动卡点、加字幕。」</li>
    <li>「用这 5 张产品图做一支 30 秒的竖版宣传片，配轻快的音乐。」</li>
    <li>「把这段 20 分钟的讲座剪成 3 条 1 分钟的短视频。」</li></ul>
    <p>AI 做好后会打开编辑器（Studio）给你看，哪里不满意直接说，或者自己拖改。</p></section>

  <section class="of-card"><h2><i>✓</i>常用命令</h2>
    <p class="of-os">在编辑器里打开片子</p>${cmd('npx openfilm open')}
    <p class="of-os">导出 MP4</p>${cmd('npx openfilm film render')}
    <p class="of-os">出问题时检查电脑环境</p>${cmd('npx openfilm doctor')}</section>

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
