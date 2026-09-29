import type { Interval } from '../types/visualization';

export type Pt = [number, number];

export interface SampleOptions {
  /** 균등 샘플 개수 */
  samples?: number;
  /** 이 x 값들에서는 선을 끊는다 (불연속점, 극한점 x = a 제외 등) */
  breaks?: number[];
  /** |y| 가 이 값을 넘으면 화면 밖으로 나간 것으로 보고 선을 끊는다 (수직점근선) */
  yClip?: number;
  /** sin(1/(x−c)) 처럼 c 근처에서 무한히 진동하는 경우, 1/(x−c) 가 등간격이 되도록 추가 샘플 */
  oscillateNear?: number;
}

/**
 * 함수를 샘플링해 연속 구간(segment)들의 배열로 돌려준다.
 * NaN/Infinity, 지정된 break, 화면을 벗어나는 값에서 선이 끊긴다.
 */
export function sampleSegments(
  f: (x: number) => number,
  [x0, x1]: Interval,
  { samples = 600, breaks = [], yClip = Infinity, oscillateNear }: SampleOptions = {},
): Pt[][] {
  const xs: number[] = [];
  for (let i = 0; i <= samples; i++) xs.push(x0 + ((x1 - x0) * i) / samples);
  if (oscillateNear !== undefined) {
    for (let u = 1; u <= 400; u += 0.2) xs.push(oscillateNear - 1 / u, oscillateNear + 1 / u);
  }
  xs.sort((p, q) => p - q);

  const segments: Pt[][] = [];
  let current: Pt[] = [];
  let pendingEntry: Pt | null = null; // 화면 밖에서 다시 들어올 때 가장자리에서 시작하기 위함
  let prevX = -Infinity;
  const flush = () => {
    if (current.length > 1) segments.push(current);
    current = [];
  };

  for (const x of xs) {
    if (x < x0 || x > x1 || x === prevX) continue;
    if (breaks.some((b) => prevX < b && x >= b)) {
      flush();
      pendingEntry = null;
    }
    prevX = x;
    if (breaks.includes(x)) continue;

    const y = f(x);
    if (!Number.isFinite(y)) {
      flush();
      pendingEntry = null;
      continue;
    }
    if (Math.abs(y) > yClip) {
      const clipped: Pt = [x, Math.sign(y) * yClip];
      if (current.length) {
        current.push(clipped);
        flush();
      }
      pendingEntry = clipped;
      continue;
    }
    if (pendingEntry && current.length === 0) current.push(pendingEntry);
    pendingEntry = null;
    current.push([x, y]);
  }
  flush();
  return segments;
}

/** 조건을 만족하는 부분 / 만족하지 않는 부분으로 segment 를 나눈다 (경계 점은 양쪽이 공유) */
export function splitByPredicate(segments: Pt[][], pred: (p: Pt) => boolean) {
  const pass: Pt[][] = [];
  const fail: Pt[][] = [];
  for (const seg of segments) {
    let current: Pt[] = [];
    let currentOk: boolean | null = null;
    for (const p of seg) {
      const ok = pred(p);
      if (currentOk !== null && ok !== currentOk) {
        (currentOk ? pass : fail).push(current);
        current = [current[current.length - 1]];
      }
      current.push(p);
      currentOk = ok;
    }
    if (currentOk !== null) (currentOk ? pass : fail).push(current);
  }
  return { pass, fail };
}
