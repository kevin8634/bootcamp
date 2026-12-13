import '../styles/tokens.css';
import '../styles/vote.css';
import { CAMP_NAME } from '../data/brand';
import { checkin, exportCheckins, type CheckinRow } from '../lib/checkins';
import { esc } from '../lib/util';
import mascots from '../assets/img/logo_mascots.png';

const app = document.getElementById('app') as HTMLElement;
const KEY = 'bootcamp-checkin-v1';
const head = (sub: string): string => `<header class="vh"><span>${esc(CAMP_NAME)}</span><small>${sub}</small></header>`;
const normPhone = (s: string): string => s.replace(/[\s\-()]/g, '');
const PHONE_RE = /^\+?[0-9]{8,15}$/;

function form(): void {
  app.innerHTML = `${head('第一期公开课 · 2026-12-19 开场签到')}
  <main class="vm"><form class="nf" novalidate>
    <h1 class="qt">欢迎来到现场，先签个到</h1>
    <p class="hint left">签到后可领取「AI 自动剪辑工具」序列号。手机号只用于发放序列号，仅主办方可见。</p>
    <label class="fl">姓名 *<input name="name" required maxlength="40" autocomplete="name"></label>
    <label class="fl">手机号 *<input name="phone" required inputmode="tel" maxlength="20" autocomplete="tel" placeholder="大陆或台湾手机号均可"></label>
    <p class="hint left err" hidden></p>
    <button class="submit" type="submit">签到</button>
    <p class="hint" style="margin-top:28px;opacity:.5"><a href="?admin" style="color:inherit">主办方导出</a></p>
  </form></main>`;
  const f = app.querySelector('form') as HTMLFormElement;
  const btn = f.querySelector('.submit') as HTMLButtonElement;
  const err = f.querySelector('.err') as HTMLElement;
  const showErr = (m: string): void => { err.textContent = m; err.hidden = false; };
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.hidden = true;
    const fd = new FormData(f);
    const name = String(fd.get('name') ?? '').trim();
    const phone = normPhone(String(fd.get('phone') ?? ''));
    if (!name) return showErr('请填写姓名');
    if (!PHONE_RE.test(phone)) return showErr('手机号格式不对，请检查');
    btn.disabled = true; btn.textContent = '签到中…';
    try {
      const no = await checkin(name, phone);
      try { localStorage.setItem(KEY, JSON.stringify({ name, no })); } catch { /* ignore */ }
      done(name, no);
    } catch (e2) { btn.disabled = false; btn.textContent = '签到'; showErr('网络不稳，请再点一次签到'); console.warn(e2); }
  });
}

function done(name: string, no: number): void {
  app.innerHTML = `${head('开场签到')}
  <style>
    .stk{position:relative;width:min(78vw,300px);margin:8px auto 4px}
    .stk img{width:100%;display:block;transform-origin:50% 90%;animation:hop 1.1s cubic-bezier(.3,1.6,.5,1) both,wob 2.4s ease-in-out 1.1s infinite}
    .stk .bub{position:absolute;right:-6px;top:-14px;background:#FFC72C;color:#060C1C;font-weight:800;font-size:18px;padding:6px 12px;border-radius:16px 16px 16px 4px;transform:rotate(8deg);animation:pop .5s .6s cubic-bezier(.3,1.8,.5,1) both}
    .stk i{position:absolute;font-style:normal;font-size:22px;opacity:0;animation:fly 1.6s ease-out infinite}
    .stk i:nth-of-type(1){left:6%;top:30%;animation-delay:.9s}.stk i:nth-of-type(2){left:46%;top:-4%;animation-delay:1.3s}.stk i:nth-of-type(3){right:4%;top:40%;animation-delay:1.7s}
    @keyframes hop{0%{transform:translateY(40px) scale(.4);opacity:0}100%{transform:none;opacity:1}}
    @keyframes wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-4deg) translateY(-4px)}75%{transform:rotate(4deg) translateY(-4px)}}
    @keyframes pop{0%{transform:scale(0) rotate(8deg)}100%{transform:scale(1) rotate(8deg)}}
    @keyframes fly{0%{opacity:0;transform:translateY(10px) scale(.6)}30%{opacity:1}100%{opacity:0;transform:translateY(-40px) scale(1.1) rotate(25deg)}}
    @media (prefers-reduced-motion:reduce){.stk *{animation:none!important;opacity:1}}
  </style>
  <main class="vm"><div class="done" style="--c:#6EC8FF">
    <div class="stk"><img src="${mascots}" alt="起士妙动" width="440" height="305"><span class="bub">签到成功！</span><i>🧀</i><i>✨</i><i>🧀</i></div>
    <h1>签到成功</h1><p>${esc(name)}，你是今天第 <b style="color:#FFC72C">${no || '—'}</b> 位到场。</p>
    <p class="hint">自动剪辑工具的序列号会发到你登记的手机号，请留意。</p></div></main>`;
}

function admin(): void {
  app.innerHTML = `${head('签到导出（主办方）')}
  <main class="vm"><form class="nf">
    <h1 class="qt">导出签到名单</h1>
    <label class="fl">管理口令<input name="pass" type="password" required autocomplete="off"></label>
    <p class="hint left err" hidden></p>
    <button class="submit" type="submit">查看并导出 JSON</button>
    <div class="out"></div>
  </form></main>`;
  const f = app.querySelector('form') as HTMLFormElement;
  const btn = f.querySelector('.submit') as HTMLButtonElement;
  const err = f.querySelector('.err') as HTMLElement;
  const out = f.querySelector('.out') as HTMLElement;
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); err.hidden = true; btn.disabled = true;
    try {
      const rows = await exportCheckins(String(new FormData(f).get('pass') ?? ''));
      render(rows, out);
    } catch { err.textContent = '口令不对或网络不通'; err.hidden = false; }
    btn.disabled = false;
  });
}

function render(rows: CheckinRow[], out: HTMLElement): void {
  const data = rows.map((r, i) => ({ no: i + 1, name: r.name, phone: r.phone, checked_in_at: r.created_at, session: r.session }));
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const fn = `checkins_${data[0]?.session ?? 'lesson1'}_${new Date().toISOString().slice(0, 10)}.json`;
  out.innerHTML = `<p class="hint left">共 ${data.length} 人签到。</p>
    <a class="submit" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="${url}" download="${fn}">下载 JSON</a>
    <div style="max-height:50vh;overflow:auto;margin-top:10px;font-size:14px">${data.map((d) => `<div style="display:flex;gap:10px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.08)"><span style="width:2.5em;color:#6EC8FF">${d.no}</span><span style="flex:1">${esc(d.name)}</span><span>${esc(d.phone)}</span></div>`).join('')}</div>`;
}

const q = new URLSearchParams(location.search);
if (q.has('admin')) admin();
else {
  let prev: { name: string; no: number } | null = null;
  try { prev = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { prev = null; }
  if (prev && !q.has('again')) done(prev.name, prev.no); else form();
}
