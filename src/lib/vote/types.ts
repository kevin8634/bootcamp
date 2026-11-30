import type { DirectionId } from '../../data/directions';

export type VoteCounts = Record<DirectionId, number>;
export const emptyCounts = (): VoteCounts => ({ A: 0, B: 0, C: 0, D: 0, E: 0 });

/** 一票附带的信息：自测答案、场次（session，用于区分正式场与测试数据） */
export interface VoteMeta { answers?: DirectionId[] }

/** 投票后端适配层：大屏 subscribe，手机端 submit。换后端只需实现这个接口。 */
export interface VoteBackend {
  readonly name: string;
  /** 当前场次；大屏只统计同一场次的票 */
  readonly session: string;
  submit(direction: DirectionId, meta?: VoteMeta): Promise<void>;
  /** 订阅票数；立即回调一次当前值，之后每次变化回调。返回取消订阅函数。 */
  subscribe(cb: (counts: VoteCounts) => void): () => void;
}
