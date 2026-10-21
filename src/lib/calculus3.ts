/** 3장(미분의 응용) 시각화용 함수 라이브러리: f, f′, f″ 를 닫힌 형태로 함께 둔다. */
export type Calc3Id = 'cubic' | 'x4' | 'x3' | 'x2' | 'sin' | 'newton-sqrt2' | 'newton-cubic' | 'newton-bad' | 'newton-cbrt';

export interface Calc3Fn {
  f: (x: number) => number;
  df: (x: number) => number;
  ddf: (x: number) => number;
  /** f(x) = … 의 우변 (LaTeX) */
  latex: string;
}

export const CALC3: Record<Calc3Id, Calc3Fn> = {
  cubic: { f: (x) => x ** 3 - 3 * x + 2, df: (x) => 3 * x * x - 3, ddf: (x) => 6 * x, latex: 'x^3 - 3x + 2' },
  x4: { f: (x) => x ** 4, df: (x) => 4 * x ** 3, ddf: (x) => 12 * x * x, latex: 'x^4' },
  x3: { f: (x) => x ** 3, df: (x) => 3 * x * x, ddf: (x) => 6 * x, latex: 'x^3' },
  x2: { f: (x) => x * x, df: (x) => 2 * x, ddf: () => 2, latex: 'x^2' },
  sin: { f: Math.sin, df: Math.cos, ddf: (x) => -Math.sin(x), latex: '\\sin(x)' },
  'newton-sqrt2': { f: (x) => x * x - 2, df: (x) => 2 * x, ddf: () => 2, latex: 'x^2 - 2' },
  'newton-cubic': { f: (x) => x ** 3 - x - 1, df: (x) => 3 * x * x - 1, ddf: (x) => 6 * x, latex: 'x^3 - x - 1' },
  'newton-bad': { f: (x) => x ** 3 - 3 * x + 6, df: (x) => 3 * x * x - 3, ddf: (x) => 6 * x, latex: 'x^3 - 3x + 6' },
  'newton-cbrt': {
    f: Math.cbrt,
    df: (x) => (x === 0 ? Infinity : 1 / (3 * Math.cbrt(x * x))),
    ddf: (x) => (x === 0 ? NaN : (-2 / 9) * Math.cbrt(x) ** -5),
    latex: '\\sqrt[3]{x}',
  },
};

/** 로피탈 예제: 분자 f, 분모 g 와 각각의 1·2계 도함수 */
export type LHospitalId = 'sin-cos-tan' | 'log-tan' | 'exp-two-step';

export interface LHospitalPair {
  f: (x: number) => number;
  g: (x: number) => number;
  df: (x: number) => number;
  dg: (x: number) => number;
  ddf: (x: number) => number;
  ddg: (x: number) => number;
}

const sec2 = (x: number) => 1 / Math.cos(x) ** 2;

export const LHOSPITAL: Record<LHospitalId, LHospitalPair> = {
  'sin-cos-tan': {
    f: (x) => Math.sin(x) - Math.cos(x),
    g: (x) => Math.tan(x) - 1,
    df: (x) => Math.cos(x) + Math.sin(x),
    dg: sec2,
    ddf: (x) => Math.cos(x) - Math.sin(x),
    ddg: (x) => 2 * Math.tan(x) * sec2(x),
  },
  'log-tan': {
    f: (x) => Math.log(4 * x + 1),
    g: Math.tan,
    df: (x) => 4 / (4 * x + 1),
    dg: sec2,
    ddf: (x) => -16 / (4 * x + 1) ** 2,
    ddg: (x) => 2 * Math.tan(x) * sec2(x),
  },
  'exp-two-step': {
    f: (x) => Math.exp(x) - x - 1,
    g: (x) => x * Math.exp(x) - x,
    df: (x) => Math.exp(x) - 1,
    dg: (x) => Math.exp(x) * (1 + x) - 1,
    ddf: Math.exp,
    ddg: (x) => Math.exp(x) * (2 + x),
  },
};

/** 4장 리만 합 예제: 함수, 구간, 정확한 적분값 */
export type RiemannId = 'x' | 'x2' | 'exp-neg-x2' | 'sin-signed';

export interface RiemannFn {
  f: (x: number) => number;
  a: number;
  b: number;
  /** f(x) = … 의 우변 (LaTeX) */
  latex: string;
  /** 정확한 정적분 값 */
  exact: number;
  exactLatex: string;
}

export const RIEMANN: Record<RiemannId, RiemannFn> = {
  x: { f: (x) => x, a: 0, b: 1, latex: 'x', exact: 0.5, exactLatex: '\\tfrac{1}{2}' },
  x2: { f: (x) => x * x, a: 0, b: 1, latex: 'x^2', exact: 1 / 3, exactLatex: '\\tfrac{1}{3}' },
  'exp-neg-x2': { f: (x) => Math.exp(-x * x), a: 0, b: 1, latex: 'e^{-x^2}', exact: 0.7468241328124271, exactLatex: '\\approx 0.74682' },
  'sin-signed': { f: Math.sin, a: 0, b: 2 * Math.PI, latex: '\\sin(x)', exact: 0, exactLatex: '0' },
};
