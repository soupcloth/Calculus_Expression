import type { FunctionId } from '../types/visualization';

export interface MathFunction {
  latex: string;
  f: (x: number) => number;
  /** 해석적 도함수 (없으면 미분 시각화에서 쓸 수 없다). 미분 불가능한 점은 NaN, 수직 접선은 ±Infinity */
  df?: (x: number) => number;
}

const sign = (x: number) => (x > 0 ? 1 : x < 0 ? -1 : 0);

/** 데이터(FunctionId)와 실제 계산을 이어주는 함수 라이브러리 */
export const FUNCTIONS: Record<FunctionId, MathFunction> = {
  'two-x': { latex: '2x', f: (x) => 2 * x, df: () => 2 },
  'x-squared': { latex: 'x^2', f: (x) => x * x, df: (x) => 2 * x },
  'sin-inv-x': { latex: '\\sin(1/x)', f: (x) => (x === 0 ? NaN : Math.sin(1 / x)) },
  // Example 1.1.3 의 (x²−1)/(x−1) 에 g(1) = 3 을 덧붙여 "극한 ≠ 함숫값" 상황을 만든다
  'removable-quotient': {
    latex: '\\frac{x^2-1}{x-1}',
    f: (x) => (x === 1 ? 3 : (x * x - 1) / (x - 1)),
  },
  'indicator-nonneg': { latex: '\\chi_{\\mathbb{R}^{\\ge 0}}(x)', f: (x) => (x >= 0 ? 1 : 0) },
  reciprocal: { latex: '1/x', f: (x) => (x === 0 ? NaN : 1 / x) },
  'ivt-example': {
    latex: 'e^x + x^2\\cos(x)',
    f: (x) => Math.exp(x) + x * x * Math.cos(x),
  },

  arctan: { latex: '\\tan^{-1}(x)', f: Math.atan, df: (x) => 1 / (1 + x * x) },
  exp: { latex: 'e^x', f: Math.exp, df: Math.exp },
  sin: { latex: '\\sin(x)', f: Math.sin, df: Math.cos },
  cos: { latex: '\\cos(x)', f: Math.cos, df: (x) => -Math.sin(x) },
  tan: { latex: '\\tan(x)', f: Math.tan, df: (x) => 1 / Math.cos(x) ** 2 },
  // Example 1.5.8
  'rational-inf': {
    latex: '\\frac{3x^2+2x-1}{x^3+1}',
    f: (x) => (x === -1 ? NaN : (3 * x * x + 2 * x - 1) / (x ** 3 + 1)),
  },
  // Example 2.2.9 / 2.3.6
  'x-exp': { latex: 'x\\,e^x', f: (x) => x * Math.exp(x), df: (x) => Math.exp(x) * (1 + x) },
  'exp-sin': {
    latex: 'e^{\\sin(x)}',
    f: (x) => Math.exp(Math.sin(x)),
    df: (x) => Math.exp(Math.sin(x)) * Math.cos(x),
  },
  'x-cubed': { latex: 'x^3', f: (x) => x ** 3, df: (x) => 3 * x * x },
  'cubic-3x': { latex: 'x^3-3x', f: (x) => x ** 3 - 3 * x, df: (x) => 3 * x * x - 3 },
  abs: { latex: '|x|', f: Math.abs, df: (x) => (x === 0 ? NaN : sign(x)) },
  cbrt: {
    latex: '\\sqrt[3]{x}',
    f: Math.cbrt,
    df: (x) => (x === 0 ? Infinity : 1 / (3 * Math.cbrt(x) ** 2)),
  },
  // Example 2.3.1
  'piecewise-g': {
    latex: 'g(x)',
    f: (x) => (x <= 0 ? 2 * x : x < 2 ? 2 * x - x * x : 2 - x),
    df: (x) => (x < 0 ? 2 : x === 0 ? 2 : x < 2 ? 2 - 2 * x : x === 2 ? NaN : -1),
  },
};

/** df 가 없는 함수를 미분 시각화에 쓰면 즉시 알 수 있도록 */
export function derivativeOf(id: FunctionId): (x: number) => number {
  const df = FUNCTIONS[id].df;
  if (!df) throw new Error(`FUNCTIONS['${id}'] has no derivative`);
  return df;
}
