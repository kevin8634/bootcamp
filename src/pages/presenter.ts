import '../styles/tokens.css';
import '../styles/presenter.css';
import { SLIDES } from '../slides';
import { openChannel, type DeckMsg } from '../lib/sync';
import { asset, esc } from '../lib/util';
import { NOTES } from '../data/notes';
import { SCHEDULE, blockOf } from '../data/schedule';

// 讲者窗口：当前屏备注 + 下一屏预览 + 按大纲时长倒计时（BroadcastChannel 与主屏同步）
const $ = (s: string): HTMLElement => document.querySelector(s) as HTMLElement;
let index = 0, enteredAt = Date.now(), black = false, connected = false;
let courseStart: number | null = null;

const ch = openChannel((m: DeckMsg) => {
  if (m.type !== 'state') return;
  connected = true;
  if (m.index !== index) { index = m.index; renderSlide(); }
  enteredAt = m.enteredAt; black = m.black;
  if (courseStart === null && index > 0) courseStart = Date.now();
  renderStatus();
});
(window as unknown as { __deckChannel: unknown }).__deckChannel = ch;
const send = (m: DeckMsg): void => { ch?.postMessage(m); };

const fmt = (s: number): string => {
  const neg = s < 0; s = Math.abs(Math.round(s));
  const m = Math.floor(s / 60), r = s % 60;
  return (neg ? '-' : '') + String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
};
const planned = SLIDES.filter((s) => !s.isBreak).reduce((a, s) => a + s.minutes, 0);
const breakMin = SLIDES.filter((s) => s.isBreak).reduce((a, s) => a + s.minutes, 0);

// 简短备注优先取 data/notes.ts（键 = 屏 key，其次屏 id），各屏自带的长备注放在下面作补充
const shortNotes = (key?: string, id?: string): string[] => (key && NOTES[key]) || (id && NOTES[id]) || [];

function renderSchedule(): void {
  const s = SLIDES[index];
  const on = blockOf(s?.key);
  $('#sched').innerHTML = SCHEDULE.map((b, i) => `<div class="${i === on ? 'on' : ''}${on >= 0 && i < on ? ' done' : ''}"><b>${esc(b.t)}</b><span>${esc(b.k)}</span></div>`).join('');
  const blk = SCHEDULE[on];
  $('#block-end').textContent = blk?.end ? `本段：${blk.k} · 截止 ${blk.end}` : '';
}

function previewSrc(i: number): string { return asset('index.html') + `?preview=1&slide=${i}#/${i}`; }

function renderSlide(): void {
  const s = SLIDES[index], n = SLIDES[index + 1];
  $('#cur-title').textContent = s ? `${index} · ${s.title}` : '';
  const sn = s ? shortNotes(s.key, s.id) : [];
  const more = s ? s.notes.split('\n').map((l) => `<p>${esc(l)}</p>`).join('') : '';
  $('#notes').innerHTML = sn.length
    ? sn.map((l) => `<p class="short">${esc(l)}</p>`).join('') + `<details class="more"><summary>详细备注</summary>${more}</details>`
    : more;
  $('#next-title').textContent = n ? `下一屏 ${index + 1} · ${n.title}` : '已经是最后一屏';
  const f = $('#next-frame') as HTMLIFrameElement;
  if (n) { const src = previewSrc(index + 1); if (f.dataset.i !== String(index + 1)) { f.dataset.i = String(index + 1); f.src = src; } f.style.visibility = 'visible'; }
  else f.style.visibility = 'hidden';
  const list = $('#list');
  list.innerHTML = SLIDES.map((x, i) => `<button class="${i === index ? 'on' : ''}" data-i="${i}"><b>${i}</b>${esc(x.title)}<span>${x.isBreak ? '茶歇 ' : ''}${x.minutes} 分</span></button>`).join('');
  renderSchedule();
}

function renderStatus(): void {
  const s = SLIDES[index];
  const el = (Date.now() - enteredAt) / 1000;
  const left = (s?.minutes ?? 0) * 60 - el;
  const cd = $('#countdown');
  cd.textContent = fmt(left);
  cd.classList.toggle('warn', left < 120 && left >= 0);
  cd.classList.toggle('over', left < 0);
  $('#slide-elapsed').textContent = `本屏已讲 ${fmt(el)} / 计划 ${s?.minutes ?? 0} 分`;
  const total = courseStart ? (Date.now() - courseStart) / 1000 : 0;
  $('#total').textContent = `全场 ${fmt(total)} / 计划讲解 ${planned} 分 + 茶歇 ${breakMin} 分`;
  $('#clock').textContent = new Date().toLocaleTimeString('zh-CN', { hour12: false });
  $('#conn').textContent = connected ? (black ? '主屏：黑屏中' : '主屏：已连接') : '未连接主屏：请在同一浏览器打开主屏 index.html';
  $('#conn').className = connected ? (black ? 'black' : 'ok') : 'bad';
}

document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest('button'); if (!b) return;
  const a = b.dataset.act;
  if (a === 'prev') send({ type: 'cmd', action: 'prev' });
  else if (a === 'next') send({ type: 'cmd', action: 'next' });
  else if (a === 'black') send({ type: 'cmd', action: 'black' });
  else if (a === 'reset') { courseStart = Date.now(); renderStatus(); }
  else if (b.dataset.i) send({ type: 'cmd', action: 'goto', index: Number(b.dataset.i) });
});
window.addEventListener('keydown', (e) => {
  if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); send({ type: 'cmd', action: 'next' }); }
  else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); send({ type: 'cmd', action: 'prev' }); }
  else if (e.key === 'b' || e.key === 'B' || e.key === '.') send({ type: 'cmd', action: 'black' });
  else if (/^[0-9]$/.test(e.key)) send({ type: 'cmd', action: 'goto', index: Number(e.key) });
});

renderSlide();
renderStatus();
window.setInterval(renderStatus, 500);
send({ type: 'cmd', action: 'hello' });
window.setInterval(() => { if (!connected) send({ type: 'cmd', action: 'hello' }); }, 1500);
