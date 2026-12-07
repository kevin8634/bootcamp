import '../styles/tokens.css';
import '../styles/vote.css';
import { DIRECTIONS, QUIZ, dirById, recommend, type DirectionId } from '../data/directions';
import { CAMP_NAME } from '../data/brand';
import { createVoteBackend } from '../lib/vote';
import { esc } from '../lib/util';

// 学员手机投票页：4 道自测题 → 推荐方向 → 投一票（每台手机一票）
const app = document.getElementById('app') as HTMLElement;
const backend = createVoteBackend();
const VOTED_KEY = 'bootcamp-voted-v2:' + backend.session;
const answers: DirectionId[] = [];

function shell(inner: string): void {
  app.innerHTML = `<header class="vh"><span>${esc(CAMP_NAME)}</span><small>第一期公开课 · 现场投票</small></header><main class="vm">${inner}</main>`;
}

function stepQuiz(i: number): void {
  const q = QUIZ[i];
  if (!q) { stepVote(recommend(answers)); return; }
  shell(`
    <div class="progress"><i style="width:${(i / QUIZ.length) * 100}%"></i></div>
    <p class="qn">第 ${i + 1} / ${QUIZ.length} 题</p>
    <h1 class="qt">${esc(q.q)}</h1>
    <div class="opts">${q.options.map((o) => `<button class="opt" data-id="${o.id}">${esc(o.text)}</button>`).join('')}</div>
    ${i > 0 ? '<button class="link" data-back>上一题</button>' : '<button class="link" data-skip>跳过自测，直接投票</button>'}`);
  app.querySelectorAll<HTMLButtonElement>('.opt').forEach((b) => b.addEventListener('click', () => {
    answers[i] = b.dataset.id as DirectionId; stepQuiz(i + 1);
  }));
  app.querySelector('[data-back]')?.addEventListener('click', () => { answers.length = i - 1; stepQuiz(i - 1); });
  app.querySelector('[data-skip]')?.addEventListener('click', () => stepVote(null));
}

function stepVote(rec: DirectionId | null): void {
  let chosen: DirectionId | null = rec;
  const r = rec ? dirById(rec) : null;
  shell(`
    ${r ? `<div class="reco" style="--c:${r.color}"><small>你的自测结果</small><strong>方向 ${r.id} · ${esc(r.name)}</strong><p>${esc(r.firstStep)}</p></div>` : ''}
    <h1 class="qt">你最想先学哪个方向？</h1>
    <div class="dirs">${DIRECTIONS.map((d) => `<button class="dir-btn${d.id === chosen ? ' on' : ''}" data-id="${d.id}" style="--c:${d.color}"><b>${d.id}</b><span>${esc(d.name)}</span></button>`).join('')}</div>
    <button class="submit" ${chosen ? '' : 'disabled'}>投出我的一票</button>
    <p class="hint">投票结果决定第一批正式课的内容。每台手机一票。</p>`);
  const submit = app.querySelector('.submit') as HTMLButtonElement;
  app.querySelectorAll<HTMLButtonElement>('.dir-btn').forEach((b) => b.addEventListener('click', () => {
    chosen = b.dataset.id as DirectionId;
    app.querySelectorAll('.dir-btn').forEach((x) => x.classList.toggle('on', x === b));
    submit.disabled = false;
  }));
  submit.addEventListener('click', async () => {
    if (!chosen) return;
    submit.disabled = true; submit.textContent = '提交中…';
    try {
      const ans = answers.filter(Boolean);
      await backend.submit(chosen, ans.length ? { answers: ans } : undefined);
      try { localStorage.setItem(VOTED_KEY, chosen); } catch { /* ignore */ }
      done(chosen);
    } catch (e) {
      submit.disabled = false; submit.textContent = '提交失败，点这里重试';
      console.warn(e);
    }
  });
}

function done(id: DirectionId): void {
  const d = dirById(id);
  shell(`
    <div class="done" style="--c:${d.color}">
      <div class="done-planet"></div>
      <h1>已投给方向 ${d.id}</h1>
      <p>${esc(d.name)}</p>
      <p class="hint">抬头看大屏，你的星球正在变亮。</p>
      <div class="first"><small>你可以先迈出的一步</small><p>${esc(d.firstStep)}</p></div>
    </div>`);
}

let voted: string | null = null;
try { voted = localStorage.getItem(VOTED_KEY); } catch { voted = null; }
const again = new URLSearchParams(location.search).has('again');
if (voted && !again && DIRECTIONS.some((d) => d.id === voted)) done(voted as DirectionId);
else stepQuiz(0);
