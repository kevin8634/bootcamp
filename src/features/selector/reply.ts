// 回复草稿：纯模板生成（简体 / English / 繁體）。只写库里查得到的参数；价格、交期等一律写「需业务确认」，不编造。
import type { Lang, Req } from './extract';
import type { RankResult, Scored } from './rank';
import { dims } from './parts';

type Dict = Record<Lang, string>;
const T = {
  hi: { zh: '您好：', en: 'Dear Customer,', tw: '您好：' },
  thanks: { zh: '感谢您的询价。', en: 'Thank you for your inquiry.', tw: '感謝您的詢價。' },
  basis: { zh: '根据您提供的需求', en: 'Based on your requirements', tw: '依您提供的需求' },
  found: {
    zh: '我们在型号库中初步筛选出以下 {n} 款：',
    en: 'we have shortlisted the following {n} part(s) from our catalogue:',
    tw: '我們在型號庫中初步篩選出以下 {n} 款：',
  },
  none: {
    zh: '目前型号库中没有完全符合的型号，已转交工程师评估，稍后回复您。',
    en: 'none of the parts in our catalogue fully meet the requirements yet. Our engineer will review and get back to you.',
    tw: '目前型號庫中沒有完全符合的型號，已轉交工程師評估，稍後回覆您。',
  },
  partial: { zh: '（部分符合：{why}，请工程师评估）', en: ' (partial match: {why}; for engineer review)', tw: '（部分符合：{why}，請工程師評估）' },
  aec: { zh: 'AEC-Q200', en: 'AEC-Q200', tw: 'AEC-Q200' },
  noAec: { zh: '非车规', en: 'non-automotive', tw: '非車規' },
  ds: { zh: '规格书：【规格书链接待补】', en: 'Datasheet: [link to be added]', tw: '規格書：【規格書連結待補】' },
  bizHead: { zh: '以下信息需业务确认后另行回复：', en: 'The following will be confirmed by our sales team separately:', tw: '以下資訊需業務確認後另行回覆：' },
  ref: {
    zh: '关于您提到的原型号 {ref}，我们的资料里没有它的完整规格；以上按您提供的参数筛选，烦请提供原型号规格书，便于工程师逐项核对。',
    en: 'Regarding the original part {ref}: we do not have its full specification on file. The above is based on the parameters you provided; please share its datasheet so our engineer can cross-check.',
    tw: '關於您提到的原型號 {ref}，我們的資料中沒有它的完整規格；以上依您提供的參數篩選，煩請提供原型號規格書，方便工程師逐項核對。',
  },
  refBrand: {
    zh: '如方便，请提供目前所用型号及其规格书，便于工程师逐项核对替代可行性。',
    en: 'If possible, please share the part number and datasheet you are currently using, so our engineer can verify the replacement.',
    tw: '如方便，請提供目前使用的型號及規格書，方便工程師逐項核對替代可行性。',
  },
  app: {
    zh: '另外，如能告知应用条件（输入/输出电压、开关频率、环境温度），我们可以进一步确认温升与余量。',
    en: 'If you can also share the application conditions (input/output voltage, switching frequency, ambient temperature), we can further verify temperature rise and margin.',
    tw: '另外，如能告知應用條件（輸入/輸出電壓、切換頻率、環境溫度），我們可以進一步確認溫升與餘量。',
  },
  prelim: { zh: '以上为初步建议，最终以工程师确认为准。', en: 'These are preliminary recommendations, subject to final confirmation by our engineer.', tw: '以上為初步建議，最終以工程師確認為準。' },
  sign: { zh: '此致\n【姓名】｜【公司】｜【电话】', en: 'Best regards,\n[Name] | [Company] | [Phone]', tw: '敬祝 商祺\n【姓名】｜【公司】｜【電話】' },
} satisfies Record<string, Dict>;

const BIZ: Record<string, Dict> = {
  价格: { zh: '价格', en: 'price', tw: '價格' },
  交期: { zh: '交期', en: 'lead time', tw: '交期' },
  '最小起订量（MOQ）': { zh: '最小起订量（MOQ）', en: 'MOQ', tw: '最小訂購量（MOQ）' },
  样品: { zh: '样品安排', en: 'samples', tw: '樣品安排' },
  库存: { zh: '库存', en: 'stock', tw: '庫存' },
};
const WHY: Record<string, Dict> = {
  感值不同: { zh: '感值不同', en: 'different inductance', tw: '感值不同' },
  尺寸超出: { zh: '尺寸超出', en: 'size exceeds', tw: '尺寸超出' },
  高度超出: { zh: '高度超出', en: 'too tall', tw: '高度超出' },
  'Isat 不足': { zh: 'Isat 不足', en: 'Isat too low', tw: 'Isat 不足' },
  'Irms 不足': { zh: 'Irms 不足', en: 'Irms too low', tw: 'Irms 不足' },
  'DCR 偏高': { zh: 'DCR 偏高', en: 'DCR too high', tw: 'DCR 偏高' },
  非车规: { zh: '非车规', en: 'not AEC-Q200', tw: '非車規' },
  温度范围不足: { zh: '温度范围不足', en: 'temperature range too narrow', tw: '溫度範圍不足' },
};
const sep: Dict = { zh: '，', en: ', ', tw: '，' };

export function reqSummary(r: Req, lang: Lang): string {
  const z = lang !== 'en';
  const parts: string[] = [];
  if (r.L !== null) parts.push(`${r.L}µH`);
  if (r.isatMin !== null) parts.push(`Isat ≥ ${r.isatMin}A`);
  if (r.irmsMin !== null) parts.push(`Irms ≥ ${r.irmsMin}A`);
  if (r.sizeText) parts.push(z ? `尺寸 ${r.sizeText} ${lang === 'tw' ? '以內' : '以内'}` : `size within ${r.sizeText.replace(/（(.*)）/, ' ($1)')}`);
  if (r.maxH !== null && !(r.sizeText ?? '').includes(String(r.maxH))) parts.push(z ? `高度 ≤ ${r.maxH}mm` : `height ≤ ${r.maxH}mm`);
  if (r.dcrMax !== null) parts.push(`DCR ≤ ${r.dcrMax}mΩ`);
  else if (r.dcrLow) parts.push(z ? 'DCR 越低越好' : 'lowest DCR');
  if (r.aec === 'required') parts.push(z ? (lang === 'tw' ? '須符合 AEC-Q200' : '须符合 AEC-Q200') : 'AEC-Q200 required');
  if (r.aec === 'preferred') parts.push(z ? (lang === 'tw' ? '車規優先' : '车规优先') : 'automotive grade preferred');
  if (r.tempMax !== null) parts.push(z ? `${lang === 'tw' ? '工作溫度' : '工作温度'}上限 ≥ ${r.tempMax}℃` : `operating temp. up to ${r.tempMax}°C`);
  return parts.join(sep[lang]);
}

function line(s: Scored, i: number, lang: Lang): string {
  const p = s.part;
  const z = lang !== 'en';
  const typ = z ? '（典型）' : ' typ.';
  let t = `${i + 1}. ${p.pn}：${p.L}µH，${dims(p)}mm，Isat ${p.isat}A，Irms ${p.irms}A，DCR ${p.dcr}mΩ${typ}，${p.aec ? T.aec[lang] : T.noAec[lang]}`;
  if (!z) t = `${i + 1}. ${p.pn}: ${p.L}µH, ${dims(p)}mm, Isat ${p.isat}A, Irms ${p.irms}A, DCR ${p.dcr}mΩ${typ}, ${p.aec ? T.aec.en : T.noAec.en}`;
  if (s.fails > 0) t += T.partial[lang].replace('{why}', s.reasons.map((w) => WHY[w]?.[lang] ?? w).join(sep[lang]));
  return t;
}

export function draft(r: Req, res: RankResult, lang: Lang): string {
  const out: string[] = [T.hi[lang], ''];
  const sum = reqSummary(r, lang);
  const lead = lang === 'en' ? `${T.thanks.en} ${T.basis.en}${sum ? ` (${sum})` : ''}, ` : `${T.thanks[lang]}${T.basis[lang]}${sum ? `（${sum}）` : ''}，`;
  if (res.top.length === 0) { out.push(lead + T.none[lang]); }
  else {
    out.push(lead + T.found[lang].replace('{n}', String(res.top.length)));
    res.top.forEach((s, i) => out.push(line(s, i, lang)));
    out.push(T.ds[lang]);
  }
  if (r.biz.length) {
    out.push('', T.bizHead[lang]);
    out.push(r.biz.map((b) => `· ${BIZ[b]?.[lang] ?? b}${lang === 'en' ? ' — [to be confirmed by sales]' : lang === 'tw' ? '：【需業務確認】' : '：【需业务确认】'}`).join('\n'));
  }
  out.push('');
  if (r.ref) out.push(T.ref[lang].replace('{ref}', r.ref));
  else if (r.refBrandOnly) out.push(T.refBrand[lang]);
  out.push(T.app[lang], T.prelim[lang], '', T.sign[lang]);
  return out.join('\n');
}
