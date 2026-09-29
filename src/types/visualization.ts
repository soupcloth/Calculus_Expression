/**
 * 시각화 메타데이터.
 *
 * 모든 값은 JSON 직렬화 가능하도록 유지한다 (함수는 FunctionId로 참조하고
 * 실제 구현은 lib/functions.ts 에 둔다). 덕분에 강의 데이터를 나중에
 * 서버/CMS/JSON 파일로 옮겨도 타입이 그대로 유지된다.
 */

/** lib/functions.ts 의 함수 라이브러리 키 */
export type FunctionId =
  | 'two-x'
  | 'x-squared'
  | 'sin-inv-x'
  | 'removable-quotient'
  | 'indicator-nonneg'
  | 'reciprocal'
  | 'ivt-example';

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

export type VizType = 'epsilon-delta' | 'squeeze' | 'discontinuity' | 'ivt';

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

export type VisualizationInfo =
  | VizBase<'epsilon-delta', EpsilonDeltaParams>
  | VizBase<'squeeze', SqueezeParams>
  | VizBase<'discontinuity', DiscontinuityParams>
  | VizBase<'ivt', IVTParams>;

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
