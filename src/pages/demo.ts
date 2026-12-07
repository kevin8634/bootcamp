import '../styles/tokens.css';
import '../styles/demo.css';
import { extract, type Lang, type ParamKey, type Req } from '../features/selector/extract';
import { rank, type CheckKey, type RankResult, type Scored, type Verdict } from '../features/selector/rank';
import { draft, reqSummary } from '../features/selector/reply';
import { llmAvailable, polish, cancelPolish, type LlmState } from '../features/selector/llm';
import { BRAND, PARTS, dims } from '../features/selector/parts';
import { asset, esc } from '../lib/util';

// 元器件选型与替代料助手 · 公开课现场演示（全部本地运行，断网可用）
// 流程：询盘 → 提取参数 → 比对示例型号库 → 推荐 3 款 + 对比表（不符合标红）→ 回复草稿（简/英/繁）→ 工程师确认

const EXAMPLES: { id: string; label: string; text: string }[] = [
  { id: 'zh', label: '中文 · 替代料', text: '您好，我们现在用的是某品牌 4.7µH 功率电感，想找替代料。要求：饱和电流 ≥3A，尺寸 4×4 以内，DCR 越低越好，车规优先。麻烦推荐几个型号，并告知价格和交期。' },
  { id: 'en', label: 'English · 询价', text: 'Hi, we need a 10uH shielded power inductor for a 12V buck converter. Isat at least 2.5A, footprint no larger than 5x5mm, height max 4mm, DCR below 60 mOhm. Please send datasheets and a quote for 5k pcs. What is the lead time?' },
  { id: 'tw', label: '繁體 · 車規', text: '您好，我們的車用 DC-DC 專案需要 2.2µH 電感，必須通過 AEC-Q200，飽和電流 5A 以上，工作溫度 -40~125℃，尺寸 4030 以下。請推薦型號並提供規格書，另請報價。' },
];

const STEPS: { k: string; who: 'AI' | '人'; t: string }[] = [
  { k: 'read', who: 'AI', t: '读询盘' },
  { k: 'extract', who: 'AI', t: '提取参数' },
  { k: 'match', who: 'AI', t: `比对型号库（${PARTS.length} 个）` },
  { k: 'rank', who: 'AI', t: '排序推荐 · 标红' },
  { k: 'draft', who: 'AI', t: '起草回复' },
  { k: 'confirm', who: '人', t: '工程师核对 · 发送' },
];
type StepState = 'wait' | 'run' | 'done' | 'fail';

const GUIDE = `<ol class="guide"><li><b>选一封询盘</b>点左上「中文 / English / 繁體」示例，或粘贴客户原文</li><li><b>看推荐</b>参数自动高亮，${PARTS.length} 个示例型号里挑 3 款，不符合的标红</li><li><b>工程师把关</b>选回复语言，勾「工程师已核对」后才能复制</li></ol>`;
// 讲解卡：这个助手解决什么问题 / 节约什么成本 / 提高什么效率（不写无来源的百分比、金额、小时数）
const WHY_COLS: { k: string; c: string; items: string[] }[] = [
  { k: '解决什么问题', c: 'w1', items: ['客户问替代型号、参数够不够，销售答不上，只能转工程师', '工程师要翻选型表、逐项对参数、找规格书、写回复', '客户等得久，工程师总被打断'] },
  { k: '节约什么成本', c: 'w2', items: ['工程师花在重复查询上的时间', '销售来回转问的沟通成本', '多语言回复的翻译与外包成本', '资深工程师的经验沉淀进型号库，人走了能力还在'] },
  { k: '提高什么效率', c: 'w3', items: ['询盘到推荐草稿：从「等工程师有空」变成当场出', '销售可以第一时间回复客户', '工程师只做最后一步核对', '中 / 英 / 繁一次出稿'] },
];
const WHY = (close: boolean): string => `<div class="why">
  <div class="why-h"><strong>这个助手解决什么问题</strong><small>先讲 30 秒，再点左上示例</small>${close ? '<button class="btn ghost sm" data-why-close>收起</button>' : ''}</div>
  <div class="why-g">${WHY_COLS.map((w) => `<div class="why-c ${w.c}"><b>${esc(w.k)}</b><ul>${w.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</div>
</div>`;
const INTRO = WHY(false) + GUIDE;

const LANGS: { id: Lang; label: string }[] = [{ id: 'zh', label: '简体' }, { id: 'en', label: 'English' }, { id: 'tw', label: '繁體' }];
const KEY_COLOR: Record<ParamKey, string> = { L: 'k1', isat: 'k2', irms: 'k2', size: 'k3', height: 'k3', dcr: 'k4', aec: 'k5', temp: 'k6', ref: 'k7', biz: 'k8' };

const app = document.getElementById('app') as HTMLElement;
app.innerHTML = `
<header class="dh">
  <div class="dh-l">
    <img src="${asset('img/logo_mascots.png')}" alt="" width="56" height="56">
    <div><small>AI 产品开发 · 现场演示</small><h1>元器件选型与<em>替代料助手</em></h1></div>
  </div>
  <div class="dh-r">
    <span class="flag-sample">示例数据 · 非真实厂商型号</span>
    <span class="flag-off"><i></i>本机运行 · 断网可用</span>
    <button class="btn ghost" data-why aria-pressed="false">讲解</button>
    <button class="btn ghost" data-reset>重置</button>
  </div>
</header>
<main class="dm">
  <section class="col c-in">
    <div class="sec-h"><b>1</b>客户询盘<small>中文 / English / 繁體</small></div>
    <div class="ex">${EXAMPLES.map((e) => `<button class="ex-btn" data-ex="${e.id}">${esc(e.label)}</button>`).join('')}</div>
    <textarea class="q" rows="6" maxlength="2000" placeholder="粘贴一封询盘，例如：需要替代某品牌 4.7µH 功率电感，饱和电流 ≥3A，尺寸 4×4 以内，DCR 越低越好，车规优先。"></textarea>
    <div class="q-view" hidden></div>
    <div class="row">
      <button class="btn" data-go>开始分析 ▶</button>
      <button class="btn ghost" data-edit hidden>编辑询盘</button>
      <label class="pace"><input type="checkbox" data-pace checked>演示节奏</label>
    </div>
    <div class="sec-h"><b>2</b>提取到的参数<small>从原文读出，高亮对应</small></div>
    <div class="params"><p class="empty">点上面的示例询盘，或粘贴一封询盘后点「开始分析」。</p></div>
  </section>
  <section class="col c-mid">
    <div class="sec-h"><b>3</b>推荐型号<small>在 ${PARTS.length} 个示例型号里筛选 · 品牌「${esc(BRAND)}」为虚构</small></div>
    <div class="cards">${INTRO}</div>
    <div class="why-ov" hidden>${WHY(true)}</div>
    <div class="sec-h"><b>4</b>关键参数对比<small><i class="lg ok"></i>符合 <i class="lg bad"></i>不符合 <i class="lg warn"></i>需确认</small></div>
    <div class="tbl-wrap"><table class="tbl"><tbody><tr><td class="empty">分析后显示：推荐 3 款 + 接近但不推荐的型号（不符合项标红）。</td></tr></tbody></table></div>
    <div class="rule"><b>怎么排的</b><span>① 硬条件全部符合在前</span><span>② 要求车规优先时，车规在前</span><span>③ DCR 低在前</span><span>④ 体积小在前</span><p>「不推荐」行是感值相同、但有一项不符合的型号，用来说明为什么没选它。DCR 显示「典型/最大」。规格书链接为占位，正式版接企业自己的规格书库。</p></div>
  </section>
  <section class="col c-out">
    <div class="sec-h"><b>5</b>回复草稿
      <div class="tabs">${LANGS.map((l) => `<button data-lang="${l.id}">${l.label}</button>`).join('')}</div>
    </div>
    <div class="ai-flag">AI 起草，工程师确认后发送</div>
    <textarea class="draft" spellcheck="false" placeholder="分析完成后，这里自动生成回复草稿（模板生成，可直接修改）。"></textarea>
    <div class="biz"></div>
    <div class="out-row">
      <label class="confirm"><input type="checkbox" data-ok disabled>工程师已核对</label>
      <button class="btn" data-copy disabled>复制草稿</button>
      <button class="btn ghost sm" data-polish disabled title="默认关闭：未配置 LLM 端点，本次演示不联网">AI 润色 · 未启用</button>
    </div>
    <p class="status" aria-live="polite"></p>
  </section>
</main>
<footer class="tl">
  <ol class="steps">${STEPS.map((s, i) => `<li data-s="${i}" class="wait"><b>${i + 1}</b><span>${esc(s.t)}</span><em class="${s.who === '人' ? 'h' : 'a'}">${s.who}</em></li>`).join('')}</ol>
  <div class="tl-sum">
    <p class="tl-now">尚未开始</p>
    <p class="tl-cmp"><span><b>原来</b>销售 → 工程师 → 查表 → 对参数 → 找规格书 → 写回复，6 步靠人</span><span><b class="n">现在</b>AI 做前 5 步，人做第 6 步把关（价格、交期仍由业务确认）</span><small>企业试点时按：询盘响应时长、工程师被打断次数、人审通过率来验收。</small></p>
  </div>
</footer>`;

const $ = <T extends HTMLElement = HTMLElement>(s: string): T => {
  const e = app.querySelector(s);
  if (!(e instanceof HTMLElement)) throw new Error('missing ' + s);
  return e as T;
};
const q = $<HTMLTextAreaElement>('.q');
const qView = $('.q-view');
const params = $('.params');
const cards = $('.cards');
const tbl = $('.tbl');
const draftBox = $<HTMLTextAreaElement>('.draft');
const biz = $('.biz');
const ok = $<HTMLInputElement>('[data-ok]');
const copyBtn = $<HTMLButtonElement>('[data-copy]');
const polishBtn = $<HTMLButtonElement>('[data-polish]');
const status = $('.status');
const goBtn = $<HTMLButtonElement>('[data-go]');
const editBtn = $<HTMLButtonElement>('[data-edit]');
const pace = $<HTMLInputElement>('[data-pace]');
const stepEls = Array.from(app.querySelectorAll<HTMLElement>('.steps li'));
const tlNow = $('.tl-now');

let lang: Lang = 'zh';
let cur: { req: Req; res: RankResult } | null = null;
let runId = 0;

function setStep(i: number, s: StepState): void { const e = stepEls[i]; if (e) e.className = s; }
function resetSteps(): void { stepEls.forEach((_, i) => setStep(i, 'wait')); }
function setLang(l: Lang): void {
  lang = l;
  app.querySelectorAll<HTMLButtonElement>('.tabs button').forEach((b) => b.classList.toggle('on', b.dataset.lang === l));
  if (cur) renderDraft();
}
function say(msg: string, kind: 'info' | 'err' | 'ok' = 'info'): void { status.textContent = msg; status.className = 'status ' + kind; }
const sleep = (ms: number): Promise<void> => new Promise((r) => window.setTimeout(r, ms));

// ---------- 渲染 ----------
function highlight(text: string, req: Req): string {
  let out = '', pos = 0;
  for (const sp of req.spans) {
    if (sp.start < pos) continue; // 重叠的跳过
    out += esc(text.slice(pos, sp.start)) + `<mark class="${KEY_COLOR[sp.key]}">${esc(text.slice(sp.start, sp.end))}</mark>`;
    pos = sp.end;
  }
  return out + esc(text.slice(pos));
}

function renderParams(r: Req): void {
  const L = (lab: string, v: string | null, key: ParamKey, note = ''): string =>
    `<div class="p ${v ? '' : 'miss'}"><i class="dot ${KEY_COLOR[key]}"></i><span class="pl">${lab}</span><strong>${v ? esc(v) : '未提及'}</strong>${note ? `<small>${esc(note)}</small>` : ''}</div>`;
  const aec = r.aec === 'required' ? '必须 AEC-Q200' : r.aec === 'preferred' ? '车规优先（加分项）' : null;
  const dcr = r.dcrMax !== null ? `≤ ${r.dcrMax} mΩ` : r.dcrLow ? '越低越好（按 DCR 排序）' : null;
  const langName = { zh: '简体中文', en: 'English', tw: '繁體中文' }[r.lang];
  const rows = [
    L('感值', r.L !== null ? `${r.L} µH` : null, 'L'),
    L('饱和电流 Isat', r.isatMin !== null ? `≥ ${r.isatMin} A` : null, 'isat'),
    r.irmsMin !== null ? L('温升电流 Irms', `≥ ${r.irmsMin} A`, 'irms') : '',
    L('尺寸', r.sizeText ? `${r.sizeText} 以内` : null, 'size'),
    r.maxH !== null && !(r.sizeText ?? '').includes(`×${r.maxH}`) ? L('高度', `≤ ${r.maxH} mm`, 'height') : '',
    L('DCR', dcr, 'dcr'),
    L('车规', aec, 'aec'),
    r.tempMax !== null ? L('工作温度上限', `≥ ${r.tempMax} ℃`, 'temp') : '',
    r.ref || r.refBrandOnly ? L('原型号', r.ref ?? '只说了「某品牌」', 'ref', '资料里没有原型号规格，草稿请客户补规格书') : '',
    r.biz.length ? L('需业务确认', r.biz.join('、'), 'biz', '资料里没有，不编造') : '',
  ].join('');
  params.innerHTML = rows + `<p class="p-lang">询盘语言：${langName} → 草稿默认用${langName}</p>`;
}

const fmtSize = (s: Scored): string => dims(s.part);
const pct = (v: number, min: number | null): string => (min ? ` <small>余量 ${v >= min ? '+' : ''}${Math.round((v / min - 1) * 100)}%</small>` : '');

function renderCards(r: Req, res: RankResult): void {
  if (!res.top.length) { cards.innerHTML = '<p class="empty bad">型号库里没有可推荐的型号 → 建议直接转工程师。</p>'; return; }
  const head = res.fullMatch >= 3 ? `${res.fullMatch} 款完全符合，取前 3` : res.fullMatch > 0 ? `只有 ${res.fullMatch} 款完全符合，其余为部分符合（标红项需工程师评估）` : '没有完全符合的型号，以下为最接近的（标红项需工程师评估）';
  const lNote = res.lNearest !== null ? `<p class="warn-line">库里没有 ${r.L} µH，按最近标称值 ${res.lNearest} µH 推荐，需工程师确认。</p>` : '';
  cards.innerHTML = `<p class="cards-head">${esc(head)}</p>${lNote}<div class="cgrid">${res.top.map((s, i) => `
    <div class="card ${s.fails ? 'part' : 'full'}" style="--d:${i * 0.12}s">
      <div class="c-top"><b>#${i + 1}</b><span class="c-tag">${s.fails ? '部分符合' : '完全符合'}</span></div>
      <strong class="c-pn">${esc(s.part.pn)}</strong>
      <span class="c-kind">${esc(s.part.kind)}</span>
      <ul>
        <li>Isat <b>${s.part.isat} A</b>${pct(s.part.isat, r.isatMin)}</li>
        <li>DCR <b>${s.part.dcr} mΩ</b> <small>典型</small></li>
        <li>${fmtSize(s)} mm · ${s.part.aec ? '<b class="g">AEC-Q200</b>' : '非车规'}</li>
      </ul>
      ${s.fails ? `<p class="c-why">✕ ${esc(s.reasons.join('、'))}</p>` : `<p class="c-why ok">✓ 全部硬条件符合</p>`}
    </div>`).join('')}</div>`;
}

function cell(v: Verdict, html: string): string { return `<td class="v-${v}">${html}</td>`; }
function renderTable(r: Req, res: RankResult): void {
  const req = (v: string | null): string => `<td class="req">${v ?? '—'}</td>`;
  const head = '<thead><tr><th>型号</th><th>感值 µH</th><th>尺寸 mm</th><th>Isat A</th><th>Irms A</th><th>DCR mΩ</th><th>车规</th><th>温度上限</th><th>规格书</th></tr></thead>';
  const reqRow = `<tr class="r-req"><td class="req"><b>客户需求</b></td>${req(r.L !== null ? String(r.L) : null)}${req(r.sizeText ? '≤ ' + (r.maxL ?? '') + '×' + (r.maxW ?? '') + (r.maxH !== null ? '×' + r.maxH : '') : r.maxH !== null ? '高 ≤ ' + r.maxH : null)}${req(r.isatMin !== null ? '≥ ' + r.isatMin : null)}${req(r.irmsMin !== null ? '≥ ' + r.irmsMin : null)}${req(r.dcrMax !== null ? '≤ ' + r.dcrMax : r.dcrLow ? '越低越好' : null)}${req(r.aec === 'required' ? '必须' : r.aec === 'preferred' ? '优先' : null)}${req(r.tempMax !== null ? '≥ ' + r.tempMax + '℃' : null)}<td class="req">—</td></tr>`;
  const sizeV = (s: Scored): Verdict => (s.checks.size === 'bad' || s.checks.height === 'bad' ? 'bad' : s.checks.size === 'ok' || s.checks.height === 'ok' ? 'ok' : 'na');
  const row = (s: Scored, tag: string, cls: string): string => {
    const c = s.checks as Record<CheckKey, Verdict>;
    return `<tr class="${cls}"><td class="pn"><span class="rk">${tag}</span>${esc(s.part.pn)}</td>${cell(c.L, String(s.part.L))}${cell(sizeV(s), fmtSize(s))}${cell(c.isat, String(s.part.isat))}${cell(c.irms, String(s.part.irms))}${cell(c.dcr, `${s.part.dcr}<small>/${s.part.dcrMax}</small>`)}${cell(c.aec, s.part.aec ? 'AEC-Q200' : '否')}${cell(c.temp, (s.part.temp.split('+')[1] ?? s.part.temp))}<td><a class="ds" href="#" data-ds="${esc(s.part.pn)}">占位 ↗</a></td></tr>`;
  };
  const body = res.top.map((s, i) => row(s, '#' + (i + 1), 'r-top')).join('') + res.near.map((s) => row(s, '不推荐', 'r-near')).join('');
  tbl.innerHTML = head + `<tbody>${reqRow}${body}</tbody>`;
}

function renderDraft(): void {
  if (!cur) return;
  draftBox.value = draft(cur.req, cur.res, lang);
  biz.innerHTML = cur.req.biz.length
    ? `<span class="biz-h">需业务确认</span>${cur.req.biz.map((b) => `<span class="biz-c">${esc(b)}</span>`).join('')}<small>资料里没有，草稿已留空待补</small>`
    : '<span class="biz-h muted">询盘没问价格交期；如需报价，由业务补充</span>';
}

function clearOutputs(): void {
  cur = null;
  params.innerHTML = '<p class="empty">点上面的示例询盘，或粘贴一封询盘后点「开始分析」。</p>';
  cards.innerHTML = INTRO;
  tbl.innerHTML = '<tbody><tr><td class="empty">分析后显示：推荐 3 款 + 接近但不推荐的型号（不符合项标红）。</td></tr></tbody>';
  draftBox.value = ''; biz.innerHTML = '';
  ok.checked = false; ok.disabled = true; copyBtn.disabled = true; polishBtn.disabled = true;
  tlNow.textContent = '尚未开始';
  resetSteps(); say('');
}

function showEditor(on: boolean): void {
  q.hidden = !on; qView.hidden = on; editBtn.hidden = on; goBtn.hidden = !on;
}

// ---------- 主流程 ----------
async function analyze(): Promise<void> {
  const text = q.value.trim();
  if (!text) { say('请先输入或选择一封询盘。', 'err'); q.focus(); return; }
  const id = ++runId;
  clearOutputs();
  goBtn.disabled = true;
  const slow = pace.checked;
  const gap = (ms: number): Promise<void> => (slow ? sleep(ms) : Promise.resolve());
  const alive = (): boolean => id === runId;
  try {

    setStep(0, 'run'); await gap(350); if (!alive()) return; setStep(0, 'done');
    setStep(1, 'run');
    const c0 = performance.now();
    const req = extract(text);
    const tExtract = performance.now() - c0;
    qView.innerHTML = highlight(text, req); showEditor(false);
    renderParams(req);
    await gap(500); if (!alive()) return;
    const hasAny = req.L !== null || req.isatMin !== null || req.maxL !== null || req.dcrMax !== null || req.maxH !== null;
    if (!hasAny) {
      setStep(1, 'fail');
      cards.innerHTML = '<p class="empty bad">没识别到电感参数（感值、电流、尺寸、DCR）。可以补一句如「4.7µH，Isat ≥3A，4×4 以内」，或直接转工程师。</p>';
      say('没识别到可用参数，未生成推荐。', 'err');
      tlNow.textContent = '第 2 步停下：询盘里没有可比对的参数';
      return;
    }
    setStep(1, 'done'); setStep(2, 'run'); await gap(450); if (!alive()) return;
    const c1 = performance.now();
    const res = rank(req);
    const tRank = performance.now() - c1;
    setStep(2, 'done'); setStep(3, 'run');
    renderCards(req, res); renderTable(req, res);
    await gap(500); if (!alive()) return;
    setStep(3, 'done'); setStep(4, 'run');
    cur = { req, res };
    const auto = LANGS.some((l) => l.id === req.lang) ? req.lang : 'zh';
    setLang(auto);
    renderDraft();
    await gap(350); if (!alive()) return;
    setStep(4, 'done'); setStep(5, 'run');
    ok.disabled = false; polishBtn.disabled = !llmAvailable();
    const nParams = params.querySelectorAll('.p:not(.miss)').length;
    tlNow.innerHTML = `本次：识别 <b>${nParams}</b> 项信息 · 比对 <b>${res.pool}</b> 个型号 · 本机计算 <b>${(tExtract + tRank).toFixed(1)}</b> ms（不含演示节奏） · 等待工程师核对`;
    say(`草稿已生成（${reqSummary(req, 'zh') || '参数见左侧'}）。勾选「工程师已核对」后才能复制发送。`, 'info');
  } catch (e) {
    console.error(e);
    stepEls.forEach((el) => { if (el.className === 'run') el.className = 'fail'; });
    say('分析出错，原文已保留，可以点「编辑询盘」后重试。', 'err');
    showEditor(true);
  } finally {
    if (id === runId) goBtn.disabled = false;
  }
}

// ---------- 事件 ----------
app.querySelectorAll<HTMLButtonElement>('[data-ex]').forEach((b) => b.addEventListener('click', () => {
  const ex = EXAMPLES.find((x) => x.id === b.dataset.ex);
  if (!ex) return;
  app.querySelectorAll('.ex-btn').forEach((x) => x.classList.toggle('on', x === b));
  q.value = ex.text; showEditor(true); void analyze();
}));
goBtn.addEventListener('click', () => { void analyze(); });
editBtn.addEventListener('click', () => { runId++; showEditor(true); q.focus(); });
q.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') void analyze(); });
app.querySelectorAll<HTMLButtonElement>('.tabs button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang as Lang)));
$('[data-reset]').addEventListener('click', () => {
  runId++; cancelPolish(); q.value = ''; showEditor(true); clearOutputs();
  app.querySelectorAll('.ex-btn').forEach((x) => x.classList.remove('on'));
  setLang('zh');
});
ok.addEventListener('change', () => {
  copyBtn.disabled = !ok.checked;
  setStep(5, ok.checked ? 'done' : 'run');
  if (ok.checked) say('已确认：可以复制草稿，由工程师/销售本人发送。', 'ok');
});
copyBtn.addEventListener('click', async () => {
  const text = draftBox.value;
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
    else { draftBox.select(); if (!document.execCommand('copy')) throw new Error('copy'); }
    say('已复制到剪贴板。本演示不会替你发送任何邮件。', 'ok');
  } catch {
    draftBox.focus(); draftBox.select();
    say('浏览器不允许自动复制，已全选草稿，请按 Ctrl+C。', 'err');
  }
});
polishBtn.addEventListener('click', async () => {
  const base = draftBox.value;
  const label: Record<LlmState, string> = { off: 'AI 润色 · 未启用', idle: 'AI 润色', running: '润色中…（点此取消）', done: 'AI 润色 · 完成', failed: '润色失败，已保留模板稿', timeout: '润色超时，已保留模板稿' };
  if (polishBtn.dataset.state === 'running') { cancelPolish(); return; }
  const out = await polish(base, lang, (s) => { polishBtn.dataset.state = s; polishBtn.textContent = label[s]; if (s === 'failed' || s === 'timeout') say(label[s], 'err'); });
  if (out) { draftBox.value = out; say('已润色，仍需工程师核对。', 'info'); }
});
tbl.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('[data-ds]');
  if (!a) return;
  e.preventDefault();
  say(`${a.dataset.ds ?? ''} 的规格书链接为占位：正式版接企业自己的规格书库。`, 'info');
});

// 讲解卡：初始态在推荐区内显示；顶栏「讲解」随时打开/收起浮层
const whyOv = $('.why-ov');
const whyBtn = $<HTMLButtonElement>('[data-why]');
function setWhy(on: boolean): void {
  const inline = cards.querySelector<HTMLElement>('.why');
  if (inline) { inline.hidden = !on; whyOv.hidden = true; } else whyOv.hidden = !on;
  whyBtn.classList.toggle('on', on); whyBtn.setAttribute('aria-pressed', String(on)); whyBtn.textContent = on ? '收起讲解' : '讲解';
}
const whyOn = (): boolean => { const inline = cards.querySelector<HTMLElement>('.why'); return inline ? !inline.hidden : !whyOv.hidden; };
whyBtn.addEventListener('click', () => setWhy(!whyOn()));
whyOv.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('[data-why-close]') || e.target === whyOv) setWhy(false); });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !whyOv.hidden) setWhy(false); });
new MutationObserver(() => { if (!cards.querySelector('.why')) { whyBtn.classList.remove('on'); whyBtn.textContent = '讲解'; whyBtn.setAttribute('aria-pressed', 'false'); } else if (!cards.querySelector<HTMLElement>('.why')?.hidden) { whyOv.hidden = true; whyBtn.classList.add('on'); whyBtn.textContent = '收起讲解'; whyBtn.setAttribute('aria-pressed', 'true'); } }).observe(cards, { childList: true });
setWhy(true);

setLang('zh');
const pre = new URLSearchParams(location.search).get('ex');
if (pre) (app.querySelector(`[data-ex="${CSS.escape(pre)}"]`) as HTMLButtonElement | null)?.click();
