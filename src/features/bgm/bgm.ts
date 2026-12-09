// 会场背景音乐：右下角开关 + 音量；默认关闭，翻页不中断；音量与开关记在 localStorage。
// 曲目：BreakzStudios《Corporate Inspire Technology Ambient - Be Quiet (No Drums)》，Pixabay Content License，可免费商用。
import src from '../../assets/audio/bgm.mp3';
export function mountBgm(): void {
  const KEY = 'bc-bgm';
  const st = (() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } })();
  const a = new Audio(src); a.loop = true; a.preload = 'none'; a.volume = typeof st.v === 'number' ? st.v : 0.35;
  const box = document.createElement('div'); box.className = 'bgm-ctl';
  box.innerHTML = '<button type="button" class="bgm-btn" aria-label="背景音乐开关" title="背景音乐（M）">♪</button><input class="bgm-vol" type="range" min="0" max="1" step="0.05" aria-label="背景音乐音量">';
  const btn = box.querySelector('button') as HTMLButtonElement, vol = box.querySelector('input') as HTMLInputElement;
  vol.value = String(a.volume);
  const save = () => localStorage.setItem(KEY, JSON.stringify({ v: a.volume }));
  const sync = () => { const on = !a.paused; btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', String(on)); };
  const toggle = () => { if (a.paused) void a.play().catch(() => {}); else a.pause(); };
  btn.addEventListener('click', (e) => { e.stopPropagation(); toggle(); });
  vol.addEventListener('input', (e) => { e.stopPropagation(); a.volume = Number(vol.value); save(); });
  ['pointerdown', 'keydown', 'click', 'wheel'].forEach((t) => box.addEventListener(t, (e) => e.stopPropagation()));
  a.addEventListener('play', sync); a.addEventListener('pause', sync);
  document.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement; if (t && /INPUT|TEXTAREA/.test(t.tagName)) return;
    if (e.key === 'm' || e.key === 'M') toggle();
  });
  document.body.appendChild(box); sync();
}
