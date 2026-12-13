import '../styles/tokens.css';
import { CAMP_NAME } from '../data/brand';
import { checkinBoard, checkinUrl, type Board } from '../lib/checkins';
import { esc } from '../lib/util';
import mascots from '../assets/img/logo_mascots.png';

// 签到大屏：投屏 16:9。左：签到二维码；右：人数、到场节奏、最新签到（姓名脱敏）。每 4 秒刷新。
const app = document.getElementById('app') as HTMLElement;
const url = checkinUrl();
app.innerHTML = `<style>
  html,body{margin:0;background:#060C1C;color:#EAF4FF;font-family:"Noto Sans SC","PingFang SC",system-ui,sans-serif;overflow:hidden}
  .sc{position:fixed;inset:0;display:grid;grid-template-columns:42% 58%;padding:4vh 4vw;gap:3vw;box-sizing:border-box;
      background:radial-gradient(60% 70% at 20% 40%,rgba(110,200,255,.14),transparent 70%),radial-gradient(50% 60% at 90% 90%,rgba(255,199,44,.08),transparent 70%)}
  .l{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
  .camp{font-size:2vw;font-weight:800;letter-spacing:.04em}
  .eb{color:#6EC8FF;font-size:1.2vw;letter-spacing:.3em;margin:1vh 0 3vh}
  .qrw{background:#fff;border-radius:2vw;padding:1.4vw;box-shadow:0 0 0 .4vw rgba(110,200,255,.35),0 2vh 8vh rgba(110,200,255,.25)}
  .qrw canvas{display:block;width:min(30vw,52vh)!important;height:min(30vw,52vh)!important}
  .cta{font-size:2.6vw;font-weight:900;margin-top:3vh}.cta b{color:#FFC72C}
  .sub{font-size:1.2vw;color:#9FB3CC;margin-top:1vh}
  .r{display:flex;flex-direction:column;justify-content:center;gap:3vh}
  .big{display:flex;align-items:flex-end;gap:1.4vw}
  .big .lab{font-size:1.6vw;color:#9FB3CC;margin-bottom:2.2vw}
  .num{font-size:12vw;line-height:.9;font-weight:900;color:#FFC72C;font-variant-numeric:tabular-nums;text-shadow:0 0 4vw rgba(255,199,44,.35)}
  .num.bump{animation:bump .6s cubic-bezier(.3,1.7,.5,1)}
  @keyframes bump{0%{transform:scale(1.18)}100%{transform:scale(1)}}
  .card{background:rgba(255,255,255,.04);border:1px solid rgba(110,200,255,.18);border-radius:1.2vw;padding:2vh 1.6vw}
  .card h3{margin:0 0 1.6vh;font-size:1.2vw;color:#6EC8FF;font-weight:600;letter-spacing:.1em}
  .bars{display:flex;align-items:flex-end;gap:.6vw;height:16vh}
  .bar{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;min-width:0}
  .bar i{display:block;width:100%;background:linear-gradient(#6EC8FF,#2b6fa8);border-radius:.4vw .4vw 0 0;transform-origin:bottom;transition:transform .6s ease;flex:1}
  .bar span{font-size:.9vw;color:#9FB3CC;margin-top:.6vh}.bar em{font-style:normal;font-size:1vw;color:#EAF4FF;margin-bottom:.4vh}
  .empty{color:#62748c;font-size:1.2vw}
  .rec{display:grid;grid-template-columns:repeat(4,1fr);gap:1vh .8vw}
  .rec div{background:rgba(110,200,255,.08);border-radius:.8vw;padding:1.2vh .8vw;font-size:1.5vw;display:flex;justify-content:space-between;align-items:baseline;animation:in .6s ease both}
  .rec div small{font-size:.9vw;color:#9FB3CC}
  .rec div:first-child{background:rgba(255,199,44,.16);color:#FFC72C}
  @keyframes in{0%{opacity:0;transform:translateY(1vh)}100%{opacity:1;transform:none}}
  .ms{position:fixed;right:2.4vw;bottom:2vh;width:9vw;opacity:.9;animation:wob 3s ease-in-out infinite;transform-origin:50% 90%}
  @keyframes wob{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg) translateY(-.6vh)}}
  .off{position:fixed;left:50%;bottom:1.4vh;transform:translateX(-50%);font-size:.9vw;color:#62748c}
</style>
<div class="sc">
  <div class="l">
    <div class="camp">${esc(CAMP_NAME)}</div>
    <div class="eb">第一期公开课 · 开场签到</div>
    <div class="qrw"><canvas width="600" height="600"></canvas></div>
    <div class="cta">手机扫码 <b>签到</b></div>
    <div class="sub">签到即可领取「AI 自动剪辑工具」序列号</div>
  </div>
  <div class="r">
    <div class="big"><div class="num">0</div><div class="lab">人已签到</div></div>
    <div class="card"><h3>到场节奏 · 每 10 分钟</h3><div class="bars"><div class="empty">等待第一位到场…</div></div></div>
    <div class="card"><h3>最新签到</h3><div class="rec"><div class="empty" style="background:none;animation:none">—</div></div></div>
  </div>
</div>
<img class="ms" src="${mascots}" alt="起士妙动" width="440" height="305">
<div class="off" hidden>网络重连中…</div>`;

void import('qrcode').then((QR) => QR.toCanvas(app.querySelector('canvas') as HTMLCanvasElement, url, { width: 600, margin: 1, color: { dark: '#060C1C', light: '#ffffff' } }));

const num = app.querySelector('.num') as HTMLElement;
const bars = app.querySelector('.bars') as HTMLElement;
const rec = app.querySelector('.rec') as HTMLElement;
const off = app.querySelector('.off') as HTMLElement;
let last = -1; let lastRec = '';

function render(b: Board): void {
  if (b.count !== last) {
    num.textContent = String(b.count);
    if (last >= 0) { num.classList.remove('bump'); void num.offsetWidth; num.classList.add('bump'); }
    last = b.count;
  }
  const bk = b.buckets.slice(-12);
  if (bk.length) {
    const max = Math.max(1, ...bk.map((x) => x.c));
    bars.innerHTML = bk.map((x) => `<div class="bar"><em>${x.c}</em><i style="transform:scaleY(${(x.c / max).toFixed(3)})"></i><span>${esc(x.m)}</span></div>`).join('');
  }
  const key = b.recent.map((r) => r.n + r.t).join('|');
  if (key && key !== lastRec) {
    rec.innerHTML = b.recent.map((r) => `<div>${esc(r.n)}<small>${esc(r.t)}</small></div>`).join('');
    lastRec = key;
  }
}

async function tick(): Promise<void> {
  try { render(await checkinBoard()); off.hidden = true; } catch { off.hidden = false; }
}
void tick();
setInterval(() => { if (!document.hidden) void tick(); }, 4000);
