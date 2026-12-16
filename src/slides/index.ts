import type { Slide } from '../deck/types';
import { s00 } from './s00_intro';
import { s00b } from './s00b_me';
import { s00c } from './s00c_cj';
import { s01b } from './s01b_value';
import { s01 } from './s01_wall';
import { s01s } from './s01s_service';
import { s01c } from './s01c_loop';
import { s01d } from './s01d_diag';
import { s01e } from './s01e_packs';
import { s02 } from './s02_map';
import { s03 } from './s03_a';
import { s04 } from './s04_b';
import { s04b } from './s04b_tea';
import { s05cd } from './s05cd_product';
import { s07 } from './s07_e';
import { s07b } from './s07b_case';
import { s07m } from './s07m_map';
import { s08 } from './s08_paths';
import { s08b } from './s08b_need';
import { s08c } from './s08c_core';
import { s09 } from './s09_vote';
import { s10 } from './s10_route';
import { s11 } from './s11_egg';
// s05_c（旧方向 C）、s06_d（旧方向 D）v0.3 起合并为 s05cd；v0.3.1 移到 archive_v02_slides/（不编译）

// v0.3.1（2026-12-07）：四个方向 A/B（2026-12-09 起公开课由王磊讲）、C AI 产品开发、D FDE；我们讲开场 + C + D
// v0.3.2：+ s01e 企业可以先做的四件事（闭环后、诊断前）、s08c 核心竞争力（三条路后、投票前），共 17 屏
// 键 = 文件前缀，讲者备注（data/notes.ts、event/speaker_notes.json）按这个键对应
const ORDER: [string, Slide][] = [
  // v0.4.7（2026-12-09）：企业内容前置 + 穿插——FDE、闭环、四件事移到茶歇前；诊断、登记在产品开发之后
  ['s00', s00], ['s00b', s00b], ['s00c', s00c], ['s01b', s01b], ['s01s', s01s], ['s01', s01],
  ['s07', s07], ['s07m', s07m], ['s07b', s07b], ['s01c', s01c], ['s01e', s01e],
  ['s02', s02], ['s03', s03], ['s04', s04], ['s04b', s04b],
  ['s05cd', s05cd], ['s01d', s01d], ['s08b', s08b],
  ['s08', s08], ['s08c', s08c], ['s09', s09], ['s10', s10], ['s11', s11],
];
export const SLIDES: Slide[] = ORDER.map(([key, s]) => { s.key = key; return s; });
