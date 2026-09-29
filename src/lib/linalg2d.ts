import type { Vec2, Coef2x3 } from '../types/visualization';

const EPS = 1e-9;

/** 2×2 행렬식 det[u v] (열이 u, v) */
export const det2 = (u: Vec2, v: Vec2) => u[0] * v[1] - u[1] * v[0];
export const dot = (u: Vec2, v: Vec2) => u[0] * v[0] + u[1] * v[1];
export const isZeroVec = (u: Vec2) => Math.abs(u[0]) < EPS && Math.abs(u[1]) < EPS;

export interface SpanResult {
  inSpan: boolean;
  /** b = c1 v1 + c2 v2 를 만족하는 계수 (하나) */
  coeffs?: [number, number];
  /** v1, v2 가 일차독립이면 계수가 유일하다 */
  independent: boolean;
}

/** b 가 Span{v1, v2} 에 속하는지 판정하고 계수를 구한다 */
export function combinationOf(v1: Vec2, v2: Vec2, b: Vec2): SpanResult {
  const D = det2(v1, v2);
  if (Math.abs(D) > EPS) {
    return { inSpan: true, independent: true, coeffs: [det2(b, v2) / D, det2(v1, b) / D] };
  }
  // 종속: 생성 공간은 직선(또는 원점)
  if (!isZeroVec(v1)) {
    const inSpan = Math.abs(det2(v1, b)) < 1e-6;
    return { inSpan, independent: false, coeffs: inSpan ? [dot(b, v1) / dot(v1, v1), 0] : undefined };
  }
  if (!isZeroVec(v2)) {
    const inSpan = Math.abs(det2(v2, b)) < 1e-6;
    return { inSpan, independent: false, coeffs: inSpan ? [0, dot(b, v2) / dot(v2, v2)] : undefined };
  }
  const inSpan = isZeroVec(b);
  return { inSpan, independent: false, coeffs: inSpan ? [0, 0] : undefined };
}

export type SystemKind = 'unique' | 'none' | 'infinite';

/** a1x + b1y = c1, a2x + b2y = c2 의 해 분류 (계수 행렬과 첨가행렬의 rank 비교) */
export function classifySystem([a1, b1, c1, a2, b2, c2]: Coef2x3): { kind: SystemKind; x?: number; y?: number; det: number } {
  const det = a1 * b2 - a2 * b1;
  if (Math.abs(det) > EPS) {
    return { kind: 'unique', x: (c1 * b2 - c2 * b1) / det, y: (a1 * c2 - a2 * c1) / det, det };
  }
  const anyNonzero = (xs: number[]) => xs.some((v) => Math.abs(v) > EPS);
  const rankA = anyNonzero([a1, b1, a2, b2]) ? 1 : 0;
  const augMinors = [a1 * c2 - a2 * c1, b1 * c2 - b2 * c1];
  const rankAug = anyNonzero(augMinors) ? 2 : anyNonzero([a1, b1, c1, a2, b2, c2]) ? 1 : 0;
  return { kind: rankA < rankAug ? 'none' : 'infinite', det };
}

/** 2×2 행렬 [[a, b], [c, d]] 의 열은 (a, c), (b, d) */
export const applyMatrix = ([a, b, c, d]: [number, number, number, number], [x, y]: Vec2): Vec2 => [a * x + b * y, c * x + d * y];
