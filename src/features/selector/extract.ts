// 询盘参数提取：纯本地正则 + 规则，不联网。支持简体、繁体、英文。
// 每个参数都记下它在原文里的位置（span），页面用来高亮「从哪句话读出来的」。

export type Lang = 'zh' | 'en' | 'tw';
export interface Span { start: number; end: number; key: ParamKey }
export type ParamKey = 'L' | 'isat' | 'irms' | 'size' | 'height' | 'dcr' | 'aec' | 'temp' | 'ref' | 'biz';
export type AecNeed = 'required' | 'preferred' | 'none';

export interface Req {
  L: number | null; // µH
  isatMin: number | null; // A
  irmsMin: number | null; // A
  maxL: number | null; maxW: number | null; // mm，平面尺寸上限
  maxH: number | null; // mm
  sizeText: string | null;
  dcrMax: number | null; // mΩ
  dcrLow: boolean; // 「越低越好」
  aec: AecNeed;
  tempMax: number | null; // 工作温度上限 ℃
  ref: string | null; // 客户提到的原型号
  refBrandOnly: boolean; // 只说了「某品牌」没给型号
  biz: string[]; // 询盘问到但资料里没有的：价格、交期……
  lang: Lang;
  spans: Span[];
}

// 常见封装代码 → 平面尺寸与高度（mm）
export const SIZE_CODES: Record<string, [number, number, number]> = {
  '2012': [2.0, 1.2, 1.0], '2016': [2.0, 1.6, 1.0], '2520': [2.5, 2.0, 1.2], '3015': [3.0, 3.0, 1.5], '3020': [3.0, 3.0, 2.0],
  '4012': [4.0, 4.0, 1.2], '4018': [4.0, 4.0, 1.8], '4020': [4.0, 4.0, 2.0], '4030': [4.0, 4.0, 3.0],
  '5020': [5.0, 5.0, 2.0], '5040': [5.0, 5.0, 4.0], '6045': [6.0, 6.0, 4.5], '7050': [7.0, 7.0, 5.0],
};

const TW_ONLY = '們這個為與電詢價規選導應報飽溫專須體號請對時書車過開關麼您們採購樣認證範圍號碼準確議單貨';
const num = (s: string | undefined): number => Number.parseFloat((s ?? '').replace(',', '.'));

export function detectLang(text: string): Lang {
  const cjk = (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latin = (text.match(/[A-Za-z]/g) ?? []).length;
  if (cjk === 0 || latin > cjk * 3) return 'en';
  let tw = 0;
  for (const c of text) if (TW_ONLY.includes(c)) tw += 1;
  return tw >= 2 ? 'tw' : 'zh';
}

export function extract(text: string): Req {
  const r: Req = {
    L: null, isatMin: null, irmsMin: null, maxL: null, maxW: null, maxH: null, sizeText: null,
    dcrMax: null, dcrLow: false, aec: 'none', tempMax: null, ref: null, refBrandOnly: false, biz: [], lang: detectLang(text), spans: [],
  };
  const t = text.replace(/\u00a0/g, ' ');
  const mark = (m: RegExpExecArray | RegExpMatchArray | null, key: ParamKey): void => {
    if (m && m.index !== undefined) r.spans.push({ start: m.index, end: m.index + m[0].length, key });
  };

  // 感值：4.7µH / 4.7uH / 4.7 微亨 / 470nH / 4R7（代码）
  const mL = /(\d+(?:\.\d+)?)\s*(µ|μ|u|micro\s*|微)\s*(H|亨)/i.exec(t) ?? /(\d+(?:\.\d+)?)\s*(n)\s*H\b/i.exec(t);
  if (mL) {
    const v = num(mL[1]);
    r.L = (mL[2] ?? '').toLowerCase() === 'n' ? v / 1000 : v;
    mark(mL, 'L');
  } else {
    const mc = /\b(\d)R(\d{1,2})\b/.exec(t);
    if (mc) { r.L = num(`${mc[1]}.${mc[2]}`); mark(mc, 'L'); }
  }

  // 饱和电流 Isat
  const mI = /(饱和电流|飽和電流|I\s*sat|saturation\s+current)[^0-9\n]{0,24}?(\d+(?:\.\d+)?)\s*A\b(\s*(以上|及以上|or\s+more|or\s+higher|min(imum)?\b))?/i.exec(t);
  if (mI) { r.isatMin = num(mI[2]); mark(mI, 'isat'); }

  // 温升电流 / 额定电流 Irms
  const mR = /(温升电流|溫升電流|额定电流|額定電流|I\s*rms|rated\s+current)[^0-9\n]{0,24}?(\d+(?:\.\d+)?)\s*A\b/i.exec(t);
  if (mR) { r.irmsMin = num(mR[2]); mark(mR, 'irms'); }

  // 平面尺寸：4×4 以内 / 5x5mm / no larger than 5 x 5 mm / footprint ≤ 4.0×4.0
  const mS = /(\d(?:\.\d)?)\s*(?:mm)?\s*[×xX*＊]\s*(\d(?:\.\d)?)(?:\s*[×xX*＊]\s*(\d(?:\.\d)?))?\s*(mm)?(\s*(以内|以下|之內|以內|或更小|or\s+smaller|max(imum)?\b))?/.exec(t);
  if (mS) {
    const a = num(mS[1]), b = num(mS[2]);
    r.maxL = Math.max(a, b); r.maxW = Math.min(a, b);
    if (mS[3]) r.maxH = num(mS[3]);
    r.sizeText = `${a}×${b}${mS[3] ? '×' + mS[3] : ''} mm`;
    mark(mS, 'size');
  } else {
    // 封装代码：尺寸 4030 以下 / package 4020。先找代码，再看前 8 个字有没有「尺寸/封装/size」或后面有「以下/以内」
    const codes = Object.keys(SIZE_CODES).join('|');
    const reCode = new RegExp(`\\b(${codes})\\b`, 'g');
    for (let m = reCode.exec(t); m; m = reCode.exec(t)) {
      const code = m[1] ?? '';
      const before = t.slice(Math.max(0, m.index - 8), m.index);
      const kw = /(尺寸|封装|封裝|package|size|footprint)\s*[:：]?\s*$/i.exec(before);
      const after = /^\s*(以内|以下|以內|之內|或更小|or\s+smaller|max)/i.exec(t.slice(m.index + code.length));
      const d = SIZE_CODES[code];
      if (d && (kw || after)) {
        r.maxL = d[0]; r.maxW = d[1]; r.maxH = d[2];
        r.sizeText = `${code}（${d[0].toFixed(1)}×${d[1].toFixed(1)}×${d[2].toFixed(1)} mm）`;
        const start = kw ? m.index - kw[0].length : m.index;
        r.spans.push({ start, end: m.index + code.length + (after ? after[0].length : 0), key: 'size' });
        break;
      }
    }
  }

  // 高度：高度 ≤ 2mm / height max 4mm / 厚度不超过 3mm
  const mH = /(高度|厚度|height|thickness)[^0-9\n]{0,16}?(\d(?:\.\d+)?)\s*mm/i.exec(t);
  if (mH) { r.maxH = num(mH[2]); mark(mH, 'height'); }

  // DCR：≤50mΩ / below 60 mOhm / 越低越好
  const mD = /DCR[^0-9\n]{0,20}?(\d+(?:\.\d+)?)\s*(mΩ|mohm|m\s*ohm|毫欧|毫歐|mΩ)/i.exec(t);
  if (mD) { r.dcrMax = num(mD[1]); mark(mD, 'dcr'); }
  const mLow = /(DCR\s*(越低越好|愈低愈好|尽量低|儘量低|盡量低|越小越好|愈小愈好)|(low(est)?|minimi[sz]e)\s+(the\s+)?DCR|DCR\s+as\s+low\s+as\s+possible|低\s*DCR)/i.exec(t);
  if (mLow) { r.dcrLow = true; if (!mD) mark(mLow, 'dcr'); }

  // 车规：必须 AEC-Q200 → required；车规优先 / preferred → preferred
  const mA = /(AEC[-\s]?Q200|车规|車規|车用|車用|automotive)/i.exec(t);
  if (mA) {
    const near = t.slice(Math.max(0, (mA.index ?? 0) - 14), (mA.index ?? 0) + mA[0].length + 14);
    const req = /(必须|必須|须|須|要求|需通过|需通過|must|required|mandatory)/i.test(near);
    const pref = /(优先|優先|最好|prefer|preferred|if possible|nice to have)/i.test(near);
    r.aec = pref ? 'preferred' : req ? 'required' : (/(车用|車用)/.test(mA[0]) ? 'required' : 'preferred');
    const mA2 = /(必须|必須|需通过|需通過|must\s+be|required)?[^。.,，\n]{0,6}(AEC[-\s]?Q200|车规|車規|automotive)[^。.,，\n]{0,8}?(优先|優先|preferred|required|grade)?/i.exec(t);
    mark(mA2 ?? mA, 'aec');
  }

  // 工作温度上限：-40～125℃ / -40 to +125°C
  const mT = /(-\d{2})\s*(?:℃|°C)?\s*(?:~|～|至|到|to|-|–)\s*\+?(\d{2,3})\s*(℃|°C|度)/i.exec(t);
  if (mT) { r.tempMax = num(mT[2]); mark(mT, 'temp'); }

  // 原型号：「替代 XXX-4030-4R7」这种字母数字串；只说「某品牌」则标记出来
  const mP = /(替代|替换|替換|代替|replace(ment)?\s*(for)?|alternative\s*(to|for)?|cross[-\s]?reference)\s*[:：]?\s*([A-Z][A-Z0-9]{1,}[-A-Z0-9]{3,})/i.exec(t);
  if (mP && mP[5] && /\d/.test(mP[5])) { r.ref = mP[5]; mark(mP, 'ref'); }
  else {
    const mB = /(某品牌|某廠牌|某厂牌|某家|another\s+brand|competitor)/i.exec(t);
    if (mB) { r.refBrandOnly = true; mark(mB, 'ref'); }
  }

  // 商务问题：资料里没有，标「需业务确认」
  const BIZ: [string, RegExp][] = [
    ['价格', /(价格|價格|报价|報價|单价|單價|price|quot(e|ation)|cost)/i],
    ['交期', /(交期|交货|交貨|货期|貨期|lead\s*time|delivery)/i],
    ['最小起订量（MOQ）', /(MOQ|起订|起訂|最小订|最小訂|minimum\s+order)/i],
    ['样品', /(样品|樣品|送样|送樣|sample)/i],
    ['库存', /(库存|庫存|现货|現貨|stock|in\s+stock)/i],
  ];
  for (const [k, re] of BIZ) {
    const m = re.exec(t);
    if (m) { r.biz.push(k); mark(m, 'biz'); }
  }
  r.spans.sort((a, b) => a.start - b.start);
  return r;
}
