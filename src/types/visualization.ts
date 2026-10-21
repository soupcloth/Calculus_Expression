/**
 * 시각화 메타데이터.
 *
 * 모든 값은 JSON 직렬화 가능하도록 유지한다 (함수는 FunctionId로 참조하고
 * 실제 구현은 lib/functions.ts 에 둔다). 덕분에 강의 데이터를 나중에
 * 서버/CMS/JSON 파일로 옮겨도 타입이 그대로 유지된다.
 */

import type { Calc3Id, LHospitalId, RiemannId } from '../lib/calculus3';

/** lib/functions.ts 의 함수 라이브러리 키 */
export type FunctionId =
  | 'two-x'
  | 'x-squared'
  | 'sin-inv-x'
  | 'removable-quotient'
  | 'indicator-nonneg'
  | 'reciprocal'
  | 'ivt-example'
  | 'arctan'
  | 'exp'
  | 'sin'
  | 'cos'
  | 'tan'
  | 'rational-inf'
  | 'x-exp'
  | 'exp-sin'
  | 'x-cubed'
  | 'cubic-3x'
  | 'abs'
  | 'cbrt'
  | 'piecewise-g';

export type Interval = [number, number];

/** 그래프에 보여줄 좌표 범위 */
export interface Viewport {
  x: Interval;
  y: Interval;
}

/** 슬라이더로 조작하는 파라미터 */
export interface RangeParam {
  min: number;
  max: number;
  step: number;
  initial: number;
}

export type VizType =
  | 'epsilon-delta'
  | 'squeeze'
  | 'discontinuity'
  | 'ivt'
  | 'limit-at-infinity'
  | 'secant-tangent'
  | 'derivative-graph'
  | 'differentiability'
  | 'inverse-derivative'
  | 'implicit-tangent'
  | 'related-rates'
  | 'extreme-values'
  | 'linear-system-2d'
  | 'row-reduction'
  | 'vector-combination'
  | 'linear-dependence'
  | 'solution-set-2d'
  | 'linear-transformation'
  | 'network-flow'
  | 'matrix-vector'
  | 'hyperbolic'
  | 'mean-value'
  | 'derivative-test'
  | 'lhospital'
  | 'curve-sketch'
  | 'newton'
  | 'optimization'
  | 'riemann';

interface VizBase<T extends VizType, P> {
  vizId: string;
  vizType: T;
  title: string;
  /** 본문의 어떤 개념에 연결되는지 (버튼 툴팁 · 오버레이 부제) */
  concept: string;
  /** 강의 노트상의 출처 (예: "Definition 1.1.1") */
  source?: string;
  /** 초기 렌더링 파라미터 */
  params: P;
}

// ── 1.1 ε-δ 정의 ───────────────────────────────────────────────
export interface EpsilonDeltaParams {
  fn: FunctionId;
  a: number;
  L: number;
  epsilon: RangeParam;
  delta: RangeParam;
  /** 손으로 유도한 δ (정답 공개용 LaTeX), 예: \delta = \varepsilon / 2 */
  deltaRuleLatex?: string;
  /** f(x) 를 조각별로 정의한 경우 등 함수 표기를 덮어쓴다 (LaTeX, "f(x) = ..." 형태) */
  fnLatex?: string;
  viewport: Viewport;
}

// ── 1.2 조임 정리 ──────────────────────────────────────────────
/**
 * h(x) = envelope(x) · oscillator(x) 형태를 가정하고,
 * 경계 함수는 ±envelope(x) 로 그린다.
 */
export interface SqueezeParams {
  envelope: FunctionId;
  oscillator: FunctionId;
  a: number;
  /** |x − a| < r 관찰 창의 반경 r */
  window: RangeParam;
  durationMs: number;
  viewport: Viewport;
}

// ── 1.3 불연속의 유형 ───────────────────────────────────────────
export type DiscontinuityKind = 'removable' | 'jump' | 'essential';

export interface PointMarker {
  x: number;
  y: number;
  /** true = 채워진 점(실제 함숫값), false = 뚫린 점(hole) */
  filled: boolean;
}

export interface DiscontinuityExample {
  id: string;
  kind: DiscontinuityKind;
  label: string;
  fn: FunctionId;
  a: number;
  fnLatex: string;
  /** 좌극한 / 우극한 / 함숫값 (LaTeX) */
  limits: { left: string; right: string; value: string };
  markers: PointMarker[];
  /** a 근처에서 무한히 진동하는 함수 → 샘플링 밀도 보정 */
  oscillatory?: boolean;
  note: string;
  viewport: Viewport;
}

export interface DiscontinuityParams {
  examples: DiscontinuityExample[];
  initialExampleId: string;
}

// ── 1.4 중간값 정리 ─────────────────────────────────────────────
export interface IVTParams {
  fn: FunctionId;
  interval: Interval;
  /** 통과해야 하는 중간값 C (근 찾기라면 0) */
  target: number;
  durationMs: number;
  viewport: Viewport;
  /** 양 끝점 함숫값 설명 (LaTeX) */
  endpointLabels: [string, string];
  xTicks?: { value: number; label: string }[];
}

// ── 1.5 무한대에서의 극한 ───────────────────────────────────────
export interface LimitInfinityExample {
  id: string;
  label: string;
  fn: FunctionId;
  /** x → +∞ ('pos') 또는 x → −∞ ('neg') */
  side: 'pos' | 'neg';
  /** 수렴값. 'free' = 사용자가 L 을 직접 골라 시험, 'none' = 발산 (시험하지 않음) */
  L: number | 'free' | 'none';
  fnLatex: string;
  limitLatex: string;
  note: string;
  viewport: Viewport;
  epsilon: RangeParam;
  N: RangeParam;
}

export interface LimitInfinityParams {
  examples: LimitInfinityExample[];
  initialExampleId: string;
}

// ── 2.1 할선 → 접선 ────────────────────────────────────────────
export interface SecantTangentParams {
  fn: FunctionId;
  /** 접점 x = a 를 고르는 슬라이더 */
  a: RangeParam;
  /** 할선의 두 번째 점까지의 처음 거리 |h| */
  h0: number;
  durationMs: number;
  viewport: Viewport;
}

// ── 2.1 도함수 그래프 ───────────────────────────────────────────
export interface DerivativeGraphExample {
  id: string;
  label: string;
  fn: FunctionId;
  fnLatex: string;
  dfLatex: string;
  a: RangeParam;
  viewport: Viewport;
  /** f′ 그래프의 y 범위 */
  dfY: Interval;
  note: string;
}

export interface DerivativeGraphParams {
  examples: DerivativeGraphExample[];
  initialExampleId: string;
}

// ── 2.2 / 2.3 미분 가능성 ──────────────────────────────────────
export interface DifferentiabilityExample {
  id: string;
  label: string;
  fn: FunctionId;
  a: number;
  fnLatex: string;
  /** a 에서 선을 끊는다 (불연속 예제) */
  breakAtA?: boolean;
  markers?: PointMarker[];
  note: string;
  viewport: Viewport;
}

export interface DifferentiabilityParams {
  examples: DifferentiabilityExample[];
  initialExampleId: string;
}

// ── 2.3 / 2.4 역함수의 도함수 ───────────────────────────────────
export interface InverseDerivativeExample {
  id: string;
  label: string;
  fn: FunctionId;
  /** f 를 그릴 (역함수가 존재하는) 정의역 */
  domain: Interval;
  a: RangeParam;
  fLatex: string;
  invLatex: string;
  /** 공식 (LaTeX) 예: (\ln x)' = \frac{1}{x} */
  formulaLatex: string;
  viewport: Viewport;
  note: string;
}

export interface InverseDerivativeParams {
  examples: InverseDerivativeExample[];
  initialExampleId: string;
}

// ── 2.4 음함수 미분 (데카르트의 잎사귀 x³ + y³ = 6xy) ───────────
export interface ImplicitBranch {
  id: string;
  label: string;
  /** 매개변수 t: x = 6t/(1+t³), y = 6t²/(1+t³) */
  t: RangeParam;
}

export interface ImplicitTangentParams {
  branches: ImplicitBranch[];
  viewport: Viewport;
}

// ── 2.4 관련 변화율 (사다리) ────────────────────────────────────
export interface RelatedRatesParams {
  ladder: number;
  /** 바닥 끝점의 처음 위치 x */
  x: RangeParam;
  /** 바닥 끝점이 벽에서 멀어지는 속력 dx/dt */
  speed: RangeParam;
  viewport: Viewport;
}

// ── 3.1 극값 ────────────────────────────────────────────────────
export interface CriticalPoint {
  x: number;
  kind: 'stationary' | 'undefined';
}

export interface ExtremeValuesExample {
  id: string;
  label: string;
  fn: FunctionId;
  fnLatex: string;
  /** 닫힌구간 [a, b] */
  interval: Interval;
  critical: CriticalPoint[];
  note: string;
  viewport: Viewport;
}

export interface ExtremeValuesParams {
  examples: ExtremeValuesExample[];
  initialExampleId: string;
}

// ═══ MATH 1B03 선형대수 ═══════════════════════════════════════════
export type Vec2 = [number, number];
/** [a1, b1, c1, a2, b2, c2] : a1x + b1y = c1, a2x + b2y = c2 */
export type Coef2x3 = [number, number, number, number, number, number];

// ── 1.1 두 직선의 교점 (2×2 연립방정식) ────────────────────────
export interface LinearSystem2DParams {
  initial: Coef2x3;
  presets: { id: string; label: string; coef: Coef2x3 }[];
  /** 계수 슬라이더 범위 */
  coefRange: RangeParam;
  viewport: Viewport;
}

// ── 1.1 / 1.2 행 소거 단계별 보기 ──────────────────────────────
export interface RowReductionExample {
  id: string;
  label: string;
  /** 문제 설명 (LaTeX) */
  problemLatex?: string;
  /** 미지수 이름 (LaTeX). 생략하면 x_1, x_2, … */
  vars?: string[];
  /** 첨가행렬 [A | b] — 마지막 열이 우변 */
  matrix: number[][];
  note: string;
}

export interface RowReductionParams {
  examples: RowReductionExample[];
  initialExampleId: string;
}

// ── 1.3 / 1.4 벡터의 일차결합, Ax = b ──────────────────────────
export interface VectorCombinationParams {
  /** A 의 열벡터 */
  v1: Vec2;
  v2: Vec2;
  /** 목표 벡터 b (그래프를 클릭하면 옮길 수 있다) */
  b: Vec2;
  viewport: Viewport;
}

// ── 1.7 일차독립 ───────────────────────────────────────────────
export interface LinearDependenceParams {
  /** R² 의 벡터 3개의 처음 값 */
  vectors: [Vec2, Vec2, Vec2];
  viewport: Viewport;
}

// ── 1.5 해집합: 동차 vs 비동차 ─────────────────────────────────
export interface SolutionSet2DParams {
  /** 방정식 a1·x + a2·y = c */
  a1: number;
  a2: number;
  c: number;
  viewport: Viewport;
}

// ── 1.8 / 1.9 선형변환 ─────────────────────────────────────────
export interface LinearTransformationParams {
  /** 행렬 [[a, b], [c, d]] 를 [a, b, c, d] 로 */
  initial: [number, number, number, number];
  presets: { id: string; label: string; m: [number, number, number, number] }[];
  /** 변환해 볼 입력 벡터 x (그래프 클릭으로 옮김) */
  vector: Vec2;
  viewport: Viewport;
}

// ── 1.6 응용: 교통 흐름 ─────────────────────────────────────────
export interface NetworkFlowParams {
  /** 외부에서 들어오고 나가는 양: A 로 aIn, B 로 bIn 유입, B 에서 bOut, C 에서 cOut 유출 */
  external: { aIn: number; bIn: number; bOut: number; cOut: number };
  /** 자유변수 x3 를 정하는 슬라이더 */
  t: RangeParam;
}

// ── 1.4 행렬과 벡터의 곱 Ax ────────────────────────────────────
export interface MatrixVectorPreset {
  id: string;
  label: string;
  /** m×n 행렬 (행 단위) */
  A: number[][];
  /** 처음 x (길이 n) */
  x: number[];
  note?: string;
}

export interface MatrixVectorParams {
  presets: MatrixVectorPreset[];
  initialPresetId: string;
  /** x 슬라이더 범위 */
  xRange: RangeParam;
}

// ── 3.2 쌍곡함수 ───────────────────────────────────────────────
export interface HyperbolicParams {
  /** 매개변수 t (점 (cosh t, sinh t)) */
  t: RangeParam;
}

// ── 3.3 롤의 정리 · 평균값 정리 ─────────────────────────────────
export interface MeanValueExample {
  id: string;
  label: string;
  fn: Calc3Id;
  a: RangeParam;
  b: RangeParam;
  /** f(a) = f(b) 가 되는 [a, b] (롤의 정리 상황 버튼) */
  rolle: Interval;
  viewport: Viewport;
  note: string;
}

export interface MeanValueParams {
  examples: MeanValueExample[];
  initialExampleId: string;
}

// ── 3.4 / 3.5 증감표 · 오목성 ───────────────────────────────────
export interface DerivativeTestExample {
  id: string;
  label: string;
  fn: Calc3Id;
  x: RangeParam;
  /** f′(x) = 0 인 점들 (이동 버튼) */
  critical: number[];
  viewport: Viewport;
  dfY: Interval;
  ddfY: Interval;
  note: string;
}

export interface DerivativeTestParams {
  examples: DerivativeTestExample[];
  initialExampleId: string;
}

// ── 3.6 로피탈의 정리 ───────────────────────────────────────────
export interface LHospitalExample {
  id: string;
  label: string;
  pair: LHospitalId;
  a: number;
  /** a 의 LaTeX 표기, 예: \pi/4 */
  aLatex: string;
  /** f(x), g(x), 극한값 (LaTeX) */
  fLatex: string;
  gLatex: string;
  limitLatex: string;
  /** 극한의 참값 (비교용) */
  limit: number;
  /** a 에서 오른쪽으로 떨어진 거리 h 의 로그 범위 (10^min … 10^max) */
  h: RangeParam;
  note: string;
}

export interface LHospitalParams {
  examples: LHospitalExample[];
  initialExampleId: string;
}

// ── 3.7 곡선 그리기 ─────────────────────────────────────────────
export interface CurveSketchParams {
  viewport: Viewport;
}

// ── 3.8 뉴턴의 방법 ─────────────────────────────────────────────
export interface NewtonExample {
  id: string;
  label: string;
  fn: Calc3Id;
  x0: RangeParam;
  viewport: Viewport;
  maxSteps: number;
  note: string;
}

export interface NewtonParams {
  examples: NewtonExample[];
  initialExampleId: string;
}

// ── 3.9 최적화 ──────────────────────────────────────────────────
export type OptimizationKind = 'farmer' | 'closest' | 'rectangle';

export interface OptimizationExample {
  id: string;
  kind: OptimizationKind;
  label: string;
  x: RangeParam;
  note: string;
}

export interface OptimizationParams {
  examples: OptimizationExample[];
  initialExampleId: string;
}

// ── 4.1 ~ 4.3 리만 합 ──────────────────────────────────────────
export interface RiemannExample {
  id: string;
  label: string;
  fn: RiemannId;
  /** 직사각형 개수 n */
  n: RangeParam;
  viewport: Viewport;
  note: string;
}

export interface RiemannParams {
  examples: RiemannExample[];
  initialExampleId: string;
}

export type VisualizationInfo =
  | VizBase<'epsilon-delta', EpsilonDeltaParams>
  | VizBase<'squeeze', SqueezeParams>
  | VizBase<'discontinuity', DiscontinuityParams>
  | VizBase<'ivt', IVTParams>
  | VizBase<'limit-at-infinity', LimitInfinityParams>
  | VizBase<'secant-tangent', SecantTangentParams>
  | VizBase<'derivative-graph', DerivativeGraphParams>
  | VizBase<'differentiability', DifferentiabilityParams>
  | VizBase<'inverse-derivative', InverseDerivativeParams>
  | VizBase<'implicit-tangent', ImplicitTangentParams>
  | VizBase<'related-rates', RelatedRatesParams>
  | VizBase<'extreme-values', ExtremeValuesParams>
  | VizBase<'linear-system-2d', LinearSystem2DParams>
  | VizBase<'row-reduction', RowReductionParams>
  | VizBase<'vector-combination', VectorCombinationParams>
  | VizBase<'linear-dependence', LinearDependenceParams>
  | VizBase<'solution-set-2d', SolutionSet2DParams>
  | VizBase<'linear-transformation', LinearTransformationParams>
  | VizBase<'network-flow', NetworkFlowParams>
  | VizBase<'matrix-vector', MatrixVectorParams>
  | VizBase<'hyperbolic', HyperbolicParams>
  | VizBase<'mean-value', MeanValueParams>
  | VizBase<'derivative-test', DerivativeTestParams>
  | VizBase<'lhospital', LHospitalParams>
  | VizBase<'curve-sketch', CurveSketchParams>
  | VizBase<'newton', NewtonParams>
  | VizBase<'optimization', OptimizationParams>
  | VizBase<'riemann', RiemannParams>;

export type VizOf<T extends VizType> = Extract<VisualizationInfo, { vizType: T }>;

/**
 * 본문 링크로부터 시각화를 여는 요청.
 * `[라벨](viz:discontinuity-types?example=jump)` → { vizId, options: { example: 'jump' } }
 */
export interface VizLaunch {
  vizId: string;
  options: Record<string, string>;
}

/** 모든 시각화 컴포넌트가 받는 공통 props */
export interface VizProps<T extends VizType> {
  info: VizOf<T>;
  options: Record<string, string>;
}
