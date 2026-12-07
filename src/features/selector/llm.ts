// 可选：LLM 润色回复草稿。默认关闭，本次不接任何 API key。
// 打开方式：构建时设 VITE_DEMO_LLM_URL（POST {text, lang} → {text}），并在网址加 ?llm=1。
// 状态机 idle → running → done / failed / timeout；超时 10 秒、可取消；失败保留模板稿，不白屏。
export type LlmState = 'off' | 'idle' | 'running' | 'done' | 'failed' | 'timeout';
const URL_ = import.meta.env.VITE_DEMO_LLM_URL ?? '';
export const llmAvailable = (): boolean => URL_ !== '' && new URLSearchParams(location.search).has('llm');

let ctrl: AbortController | null = null;
export function cancelPolish(): void { ctrl?.abort(); ctrl = null; }

export async function polish(text: string, lang: string, onState: (s: LlmState) => void, timeoutMs = 10000): Promise<string | null> {
  if (!llmAvailable()) { onState('off'); return null; }
  cancelPolish();
  const c = new AbortController(); ctrl = c;
  let timedOut = false;
  const timer = window.setTimeout(() => { timedOut = true; c.abort(); }, timeoutMs);
  onState('running');
  try {
    const res = await fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text, lang }), signal: c.signal });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const j = (await res.json()) as { text?: unknown };
    if (typeof j.text !== 'string' || !j.text.trim()) throw new Error('empty');
    onState('done');
    return j.text;
  } catch {
    onState(timedOut ? 'timeout' : 'failed');
    return null;
  } finally { window.clearTimeout(timer); if (ctrl === c) ctrl = null; }
}
