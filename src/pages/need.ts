import '../styles/tokens.css';
import '../styles/vote.css';
import { CAMP_NAME } from '../data/brand';
import { submitNeed } from '../lib/needs';
import { esc } from '../lib/util';

const app = document.getElementById('app') as HTMLElement;
const KEY = 'bootcamp-need-v1';
const SCENES = ['营销内容（海报、短视频）', '知识库 / 员工助手', '智能客服', '报表与流程自动化', '销售与客户管理', '其他'];
const TALENT = ['AIGC 视觉', 'AI 视频与数字人', 'AI 应用开发与智能体', 'AI 游戏与互动', '企业 AI 实施顾问', '暂不需要'];
const SIZES = ['10 人以下', '10–50 人', '50–200 人', '200 人以上'];

const chips = (name: string, list: string[]): string => `<div class="chipset">${list.map((t) => `<label class="ck"><input type="checkbox" name="${name}" value="${esc(t)}"><span>${esc(t)}</span></label>`).join('')}</div>`;

function form(): void {
  app.innerHTML = `<header class="vh"><span>${esc(CAMP_NAME)}</span><small>第一期公开课 · 企业 AI 需求登记</small></header>
  <main class="vm"><form class="nf">
    <h1 class="qt">你的企业，先从哪一件事开始？</h1>
    <p class="hint left">约 1 分钟。联系方式仅主办方可见，不公开。</p>
    <label class="fl">公司名称 *<input name="company" required maxlength="80"></label>
    <label class="fl">联系人 *<input name="contact" required maxlength="40"></label>
    <label class="fl">手机或微信 *<input name="phone" required minlength="5" maxlength="30"></label>
    <label class="fl">行业<input name="industry" maxlength="40" placeholder="如：制造、零售、贸易"></label>
    <div class="fl">规模<div class="chipset">${SIZES.map((s) => `<label class="ck"><input type="radio" name="size" value="${s}"><span>${s}</span></label>`).join('')}</div></div>
    <div class="fl">最想先用 AI 做的（可多选）${chips('scenes', SCENES)}</div>
    <label class="fl">最痛的一件事<textarea name="pain" maxlength="500" rows="3" placeholder="例如：每周花 2 天整理销售报表"></textarea></label>
    <div class="fl">需要哪类人才（可多选）${chips('talent', TALENT)}</div>
    <label class="ck wide"><input type="checkbox" name="diagnose"><span>愿意接受免费 AI 场景诊断（本场限 3 家）</span></label>
    <button class="submit" type="submit">提交登记</button>
  </form></main>`;
  const f = app.querySelector('form') as HTMLFormElement;
  const btn = f.querySelector('.submit') as HTMLButtonElement;
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(f);
    const s = (k: string): string => String(fd.get(k) ?? '').trim();
    btn.disabled = true; btn.textContent = '提交中…';
    try {
      await submitNeed({ company: s('company'), contact: s('contact'), phone: s('phone'), industry: s('industry') || undefined, size: s('size') || undefined,
        scenes: fd.getAll('scenes').map(String), pain: s('pain') || undefined, diagnose: fd.has('diagnose'), talent: fd.getAll('talent').map(String) });
      try { localStorage.setItem(KEY, '1'); } catch { /* ignore */ }
      done();
    } catch (err) { btn.disabled = false; btn.textContent = '提交失败，点这里重试'; console.warn(err); }
  });
}

function done(): void {
  app.innerHTML = `<header class="vh"><span>${esc(CAMP_NAME)}</span><small>企业 AI 需求登记</small></header>
  <main class="vm"><div class="done" style="--c:#FFC72C"><div class="done-planet"></div><h1>登记成功</h1><p>我们会在会后联系你，先聊清楚最痛的那一件事。</p><p class="hint">抬头看大屏，登记数已经更新。</p></div></main>`;
}

let had = false; try { had = localStorage.getItem(KEY) === '1'; } catch { had = false; }
if (had && !new URLSearchParams(location.search).has('again')) done(); else form();
