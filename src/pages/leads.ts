import '../styles/tokens.css';
import '../styles/vote.css';
import type { SupabaseClient } from '@supabase/supabase-js';
import { CAMP_NAME } from '../data/brand';
import { esc } from '../lib/util';

// v0.7.8 意向客户（主办方）：需求登记 + 现场诊断记录，凭管理口令查看（rpc leads_export，口令同签到导出）。见 work/site/leads.sql
const URL_ = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const q = new URLSearchParams(location.search);
const SESSION = q.get('session') || (import.meta.env.VITE_VOTE_SESSION as string | undefined) || 'lesson1';

interface NeedRow { id: number; company: string; contact: string; phone: string; industry: string | null; size: string | null; scenes: string[] | null; pain: string | null; diagnose: boolean; talent: string[] | null; at: string }
interface DiagRes { scene?: string; verdict?: string; fit?: string[]; step?: string; risk?: string; metrics?: string[] }
interface DiagRow { id: number; a1: string; a2: string | null; a3: string | null; src: string; result: DiagRes | null; at: string }
interface Leads { needs: NeedRow[]; diags: DiagRow[] }

const app = document.getElementById('app') as HTMLElement;
app.style.maxWidth = '1180px';

const css = `<style>
.ld-tabs{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.ld-tabs b{font-size:20px;margin-right:auto}
.ld-btn{font:inherit;font-size:14px;font-weight:700;color:#0B1324;background:#FFC72C;border:0;border-radius:10px;padding:8px 14px;cursor:pointer;text-decoration:none}
.ld-btn.ghost{background:transparent;color:#6EC8FF;border:1px solid rgba(110,200,255,.5)}
.ld-sec{margin-top:18px}
.ld-sec h2{font-size:17px;margin:0 0 10px;color:#6EC8FF}
.ld-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:14px 16px;margin-bottom:10px;font-size:14px;line-height:1.6}
.ld-card .h{display:flex;gap:10px;flex-wrap:wrap;align-items:baseline}
.ld-card .h strong{font-size:16px}
.ld-card .h em{font-style:normal;color:var(--mute);font-size:12px;margin-left:auto}
.ld-tag{display:inline-block;font-size:12px;padding:1px 8px;border-radius:999px;background:rgba(110,200,255,.14);color:#6EC8FF;margin-right:4px}
.ld-tag.gold{background:rgba(255,199,44,.16);color:#FFC72C}
.ld-k{color:var(--mute)}
.ld-empty{color:var(--mute);font-size:14px}
</style>`;

const head = `<header class="vh"><span>${esc(CAMP_NAME)}</span><small>意向客户（主办方） · 场次 ${esc(SESSION)}</small></header>`;

function client(): Promise<SupabaseClient> {
  if (!URL_ || !KEY) return Promise.reject(new Error('未配置 Supabase'));
  return import('@supabase/supabase-js').then(({ createClient }) => createClient(URL_, KEY, { auth: { persistSession: false, autoRefreshToken: false } }));
}

async function load(pass: string): Promise<Leads> {
  const sb = await client();
  const { data, error } = await sb.rpc('leads_export', { pass, s: SESSION });
  if (error) throw new Error(error.message);
  const d = (data ?? {}) as Partial<Leads>;
  return { needs: d.needs ?? [], diags: d.diags ?? [] };
}

function login(): void {
  app.innerHTML = `${css}${head}<main class="vm" style="max-width:520px;margin:0 auto;width:100%"><form class="nf">
    <h1 class="qt">查看意向客户</h1>
    <p class="hint left">包含企业需求登记和现场诊断记录。联系方式仅主办方可见，请勿外传。</p>
    <label class="fl">管理口令<input name="pass" type="password" required autocomplete="off"></label>
    <p class="hint left err" hidden></p>
    <button class="submit" type="submit">查看</button>
  </form></main>`;
  const f = app.querySelector('form') as HTMLFormElement;
  const btn = f.querySelector('.submit') as HTMLButtonElement;
  const err = f.querySelector('.err') as HTMLElement;
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); err.hidden = true; btn.disabled = true; btn.textContent = '读取中…';
    const pass = String(new FormData(f).get('pass') ?? '');
    try { view(await load(pass), pass); }
    catch { err.textContent = '口令不对或网络不通'; err.hidden = false; btn.disabled = false; btn.textContent = '查看'; }
  });
}

const tags = (a: string[] | null | undefined, gold = false): string => (a ?? []).map((t) => `<span class="ld-tag${gold ? ' gold' : ''}">${esc(t)}</span>`).join('');
const line = (k: string, v: string | null | undefined): string => (v ? `<div><span class="ld-k">${k}：</span>${esc(v)}</div>` : '');

function needCard(n: NeedRow, i: number): string {
  return `<div class="ld-card"><div class="h"><strong>${i + 1}. ${esc(n.company)}</strong><span>${esc(n.contact)} · ${esc(n.phone)}</span>${n.diagnose ? '<span class="ld-tag gold">要免费诊断</span>' : ''}<em>${esc(n.at)}</em></div>
    ${line('行业 / 规模', [n.industry, n.size].filter(Boolean).join(' · '))}
    ${(n.scenes ?? []).length ? `<div><span class="ld-k">想先做：</span>${tags(n.scenes)}</div>` : ''}
    ${line('最痛的事', n.pain)}
    ${(n.talent ?? []).length ? `<div><span class="ld-k">需要人才：</span>${tags(n.talent, true)}</div>` : ''}</div>`;
}

function diagCard(d: DiagRow, i: number): string {
  const r = d.result ?? {};
  return `<div class="ld-card"><div class="h"><strong>${i + 1}. ${esc(r.scene || '诊断')}</strong>${r.verdict ? `<span class="ld-tag gold">${esc(r.verdict)}</span>` : ''}<span class="ld-tag">${d.src === 'ai' ? '智谱实时' : '本机规则'}</span><em>${esc(d.at)}</em></div>
    ${line('① 最花时间', d.a1)}${line('② 能否交给 AI', d.a2)}${line('③ 想先做', d.a3)}
    ${(r.fit ?? []).length ? line('适合度', (r.fit ?? []).join('　')) : ''}
    ${line('第一步', r.step)}${line('注意', r.risk)}
    ${(r.metrics ?? []).length ? `<div><span class="ld-k">验收：</span>${tags(r.metrics)}</div>` : ''}</div>`;
}

function csv(rows: (string | number | boolean | null | undefined)[][]): string {
  return '\ufeff' + rows.map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
}
function dl(name: string, text: string, type: string): void {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click();
  window.setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

function view(d: Leads, pass: string): void {
  const date = new Date().toISOString().slice(0, 10);
  app.innerHTML = `${css}${head}<main class="vm">
    <div class="ld-tabs"><b>需求登记 ${d.needs.length} 家 · 现场诊断 ${d.diags.length} 次</b>
      <button class="ld-btn ghost" data-a="r">刷新</button>
      <button class="ld-btn" data-a="n">导出登记（Excel）</button>
      <button class="ld-btn" data-a="d">导出诊断（Excel）</button>
      <button class="ld-btn ghost" data-a="j">导出全部 JSON</button></div>
    <section class="ld-sec"><h2>企业需求登记</h2>${d.needs.length ? d.needs.map(needCard).join('') : '<p class="ld-empty">还没有企业登记。</p>'}</section>
    <section class="ld-sec"><h2>现场诊断记录</h2>${d.diags.length ? d.diags.map(diagCard).join('') : '<p class="ld-empty">还没有诊断记录。</p>'}</section>
  </main>`;
  app.querySelectorAll<HTMLButtonElement>('[data-a]').forEach((b) => b.addEventListener('click', async () => {
    const a = b.dataset.a;
    if (a === 'r') { b.disabled = true; try { view(await load(pass), pass); } catch { b.disabled = false; } return; }
    if (a === 'n') dl(`意向客户_需求登记_${SESSION}_${date}.csv`, csv([['序号', '公司', '联系人', '手机/微信', '行业', '规模', '想先做', '最痛的事', '需要人才', '要免费诊断', '登记时间'],
      ...d.needs.map((n, i) => [i + 1, n.company, n.contact, n.phone, n.industry, n.size, (n.scenes ?? []).join('、'), n.pain, (n.talent ?? []).join('、'), n.diagnose ? '是' : '否', n.at])]), 'text/csv');
    if (a === 'd') dl(`现场诊断记录_${SESSION}_${date}.csv`, csv([['序号', '最花时间', '能否交给AI', '想先做', '场景', '结论', '适合度', '第一步', '注意', '验收指标', '来源', '时间'],
      ...d.diags.map((x, i) => { const r = x.result ?? {}; return [i + 1, x.a1, x.a2, x.a3, r.scene, r.verdict, (r.fit ?? []).join('；'), r.step, r.risk, (r.metrics ?? []).join('、'), x.src === 'ai' ? '智谱实时' : '本机规则', x.at]; })]), 'text/csv');
    if (a === 'j') dl(`意向客户_${SESSION}_${date}.json`, JSON.stringify(d, null, 2), 'application/json');
  }));
}

login();
