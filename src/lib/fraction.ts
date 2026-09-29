/** 행 소거를 오차 없이 보여주기 위한 작은 유리수 타입 (분자·분모가 작은 정수라고 가정) */
export interface Frac {
  n: number;
  d: number;
}

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

export function frac(n: number, d = 1): Frac {
  if (d === 0) throw new Error('division by zero');
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d) || 1;
  return { n: n / g, d: d / g };
}

export const add = (a: Frac, b: Frac) => frac(a.n * b.d + b.n * a.d, a.d * b.d);
export const sub = (a: Frac, b: Frac) => frac(a.n * b.d - b.n * a.d, a.d * b.d);
export const mul = (a: Frac, b: Frac) => frac(a.n * b.n, a.d * b.d);
export const div = (a: Frac, b: Frac) => frac(a.n * b.d, a.d * b.n);
export const neg = (a: Frac) => frac(-a.n, a.d);
export const isZero = (a: Frac) => a.n === 0;
export const isOne = (a: Frac) => a.n === 1 && a.d === 1;
export const toNumber = (a: Frac) => a.n / a.d;

/** LaTeX 표기: 3, -2, \frac{1}{2}, -\frac{3}{4} */
export function toTex(a: Frac): string {
  if (a.d === 1) return String(a.n);
  return `${a.n < 0 ? '-' : ''}\\frac{${Math.abs(a.n)}}{${a.d}}`;
}
