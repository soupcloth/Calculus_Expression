import type { Interval } from '../types/visualization';
import type { Pt } from './sampling';

/**
 * 점 (x0, y0) 를 지나는 기울기 m 의 직선을 x 범위에서 자른 선분.
 * m 이 ±Infinity 면 수직선(y 범위 필요), NaN(기울기 없음)이면 그리지 않는다.
 */
export function lineThrough(x0: number, y0: number, m: number, xRange: Interval, yRange: Interval): Pt[] {
  if (Number.isNaN(m)) return [];
  if (!Number.isFinite(m)) return [[x0, yRange[0]], [x0, yRange[1]]];
  return [
    [xRange[0], y0 + m * (xRange[0] - x0)],
    [xRange[1], y0 + m * (xRange[1] - x0)],
  ];
}
