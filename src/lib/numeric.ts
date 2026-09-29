import type { Pt } from './sampling';

/** [lo, hi] 에서 f(x) = target 인 x 를 이분법으로 찾는다. 부호 변화가 없으면 null. */
export function bisect(
  f: (x: number) => number,
  lo: number,
  hi: number,
  target = 0,
  iterations = 60,
): number | null {
  let a = lo;
  let b = hi;
  let fa = f(a) - target;
  const fb = f(b) - target;
  if (!Number.isFinite(fa) || !Number.isFinite(fb) || fa * fb > 0) return null;
  if (fa === 0) return a;
  if (fb === 0) return b;
  for (let i = 0; i < iterations; i++) {
    const m = (a + b) / 2;
    const fm = f(m) - target;
    if (fa * fm <= 0) {
      b = m;
    } else {
      a = m;
      fa = fm;
    }
  }
  return (a + b) / 2;
}

/**
 * 0 < |x − a| < δ 이면 |f(x) − L| < ε 이 되는 가장 큰 δ (≤ hMax) 를 수치적으로 찾는다.
 * a 에서 바깥쪽으로 훑어 나가다 처음 실패하는 지점을 이분법으로 정밀화한다.
 */
export function findMaxDelta(
  f: (x: number) => number,
  a: number,
  L: number,
  eps: number,
  hMax: number,
  steps = 2000,
): number {
  const fails = (h: number) => !(Math.abs(f(a - h) - L) < eps) || !(Math.abs(f(a + h) - L) < eps);
  const dh = hMax / steps;
  for (let i = 1; i <= steps; i++) {
    if (!fails(i * dh)) continue;
    let lo = (i - 1) * dh;
    let hi = i * dh;
    for (let k = 0; k < 30; k++) {
      const m = (lo + hi) / 2;
      if (fails(m)) hi = m;
      else lo = m;
    }
    return lo;
  }
  return hMax;
}

/** 꺾은선이 y = c 를 가로지르는 x 좌표들 */
export function crossings(points: Pt[], c: number): number[] {
  const out: number[] = [];
  for (let i = 1; i < points.length; i++) {
    const [xa, ya] = points[i - 1];
    const [xb, yb] = points[i];
    if ((ya - c) * (yb - c) < 0) out.push(xa + ((c - ya) * (xb - xa)) / (yb - ya));
    else if (yb === c && ya !== c) out.push(xb);
  }
  return out;
}

export const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
