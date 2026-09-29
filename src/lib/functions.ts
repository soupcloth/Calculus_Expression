import type { FunctionId } from '../types/visualization';

export interface MathFunction {
  latex: string;
  f: (x: number) => number;
}

/** 데이터(FunctionId)와 실제 계산을 이어주는 함수 라이브러리 */
export const FUNCTIONS: Record<FunctionId, MathFunction> = {
  'two-x': { latex: '2x', f: (x) => 2 * x },
  'x-squared': { latex: 'x^2', f: (x) => x * x },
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
};
