import type { VisualizationInfo } from '../types/visualization';

const PI = Math.PI;

/** vizId → 시각화 메타데이터. 본문에서는 [라벨](viz:<vizId>) 로 참조한다. */
export const visualizations: Record<string, VisualizationInfo> = {
  // ── 1.1 ε-δ ─────────────────────────────────────────────────
  'epsilon-delta-2x': {
    vizId: 'epsilon-delta-2x',
    vizType: 'epsilon-delta',
    title: 'ε-δ 정의: lim(x→1) 2x = 2',
    concept: '엄밀한 극한 정의 — ε 띠를 좁히면 δ 띠가 반응한다',
    source: 'Definition 1.1.1 · Example 1.1.2',
    params: {
      fn: 'two-x',
      a: 1,
      L: 2,
      epsilon: { min: 0.05, max: 1.5, step: 0.01, initial: 0.8 },
      delta: { min: 0.01, max: 1.2, step: 0.005, initial: 0.6 },
      deltaRuleLatex: String.raw`|2x-2| = 2|x-1| < \varepsilon \iff |x-1| < \tfrac{\varepsilon}{2} \;\Rightarrow\; \delta = \tfrac{\varepsilon}{2}`,
      viewport: { x: [-0.5, 2.5], y: [-0.5, 4.5] },
    },
  },
  'epsilon-delta-hole': {
    vizId: 'epsilon-delta-hole',
    vizType: 'epsilon-delta',
    title: 'ε-δ 정의: f(a) 는 극한과 무관하다',
    concept: '0 < |x − a| 조건 — x = a 에서의 함숫값은 보지 않는다',
    source: 'Example 1.1.3',
    params: {
      fn: 'removable-quotient',
      a: 1,
      L: 2,
      epsilon: { min: 0.05, max: 1.5, step: 0.01, initial: 0.6 },
      delta: { min: 0.01, max: 1.2, step: 0.005, initial: 0.9 },
      fnLatex: String.raw`f(x) = \begin{cases} \dfrac{x^2-1}{x-1} = x+1 & x \ne 1 \\[4pt] 3 & x = 1 \end{cases}`,
      deltaRuleLatex: String.raw`x \ne 1 \text{ 이면 } f(x) = x + 1 \;\Rightarrow\; |f(x) - 2| = |x-1| \;\Rightarrow\; \delta = \varepsilon`,
      viewport: { x: [-0.5, 2.5], y: [-0.5, 4.5] },
    },
  },

  // ── 1.2 조임 정리 ───────────────────────────────────────────
  'squeeze-x2-sin': {
    vizId: 'squeeze-x2-sin',
    vizType: 'squeeze',
    title: '조임 정리: lim(x→0) x² sin(1/x) = 0',
    concept: '−x² ≤ x² sin(1/x) ≤ x² 샌드위치',
    source: 'Theorem 1.2.7 · Example 1.2.8',
    params: {
      envelope: 'x-squared',
      oscillator: 'sin-inv-x',
      a: 0,
      window: { min: 0.02, max: 1, step: 0.01, initial: 0.5 },
      durationMs: 4000,
      viewport: { x: [-1, 1], y: [-1.2, 1.2] },
    },
  },

  // ── 1.3 불연속 유형 ─────────────────────────────────────────
  'discontinuity-types': {
    vizId: 'discontinuity-types',
    vizType: 'discontinuity',
    title: '불연속의 세 가지 유형',
    concept: '제거 가능 · 도약 · 본질적 불연속 비교',
    source: 'Definition 1.3.14',
    params: {
      initialExampleId: 'removable',
      examples: [
        {
          id: 'removable',
          kind: 'removable',
          label: '구멍 + 다른 점',
          fn: 'removable-quotient',
          a: 1,
          fnLatex: String.raw`g(x) = \begin{cases} \dfrac{x^2-1}{x-1} & x \ne 1 \\[4pt] 3 & x = 1 \end{cases}`,
          limits: { left: '2', right: '2', value: 'g(1) = 3 \\ne 2' },
          markers: [
            { x: 1, y: 2, filled: false },
            { x: 1, y: 3, filled: true },
          ],
          note: '좌·우극한이 2 로 일치해 극한은 존재하지만 함숫값 3 과 다릅니다. g(1) 을 2 로 다시 정의하면 연속이 되므로 "제거 가능" 합니다.',
          viewport: { x: [-1, 3], y: [-1, 5] },
        },
        {
          id: 'jump',
          kind: 'jump',
          label: '계단',
          fn: 'indicator-nonneg',
          a: 0,
          fnLatex: String.raw`\chi_{\mathbb{R}^{\ge 0}}(x) = \begin{cases} 1 & x \ge 0 \\ 0 & x < 0 \end{cases}`,
          limits: { left: '0', right: '1', value: String.raw`\chi_{\mathbb{R}^{\ge 0}}(0) = 1` },
          markers: [
            { x: 0, y: 0, filled: false },
            { x: 0, y: 1, filled: true },
          ],
          note: '좌·우극한이 모두 존재하지만 0 ≠ 1 이라 그래프가 계단처럼 뛰어오릅니다 (Example 1.1.5).',
          viewport: { x: [-2, 2], y: [-0.5, 1.5] },
        },
        {
          id: 'essential-blowup',
          kind: 'essential',
          label: '무한대 발산',
          fn: 'reciprocal',
          a: 0,
          fnLatex: String.raw`f(x) = \frac{1}{x}`,
          limits: { left: String.raw`-\infty`, right: String.raw`+\infty`, value: String.raw`f(0)\ \text{정의되지 않음}` },
          markers: [],
          note: 'x → 0 에서 함숫값이 한없이 커져(수직점근선) 일방 극한이 실수로 존재하지 않습니다.',
          viewport: { x: [-2, 2], y: [-6, 6] },
        },
        {
          id: 'essential-oscillation',
          kind: 'essential',
          label: '무한 진동',
          fn: 'sin-inv-x',
          a: 0,
          oscillatory: true,
          fnLatex: String.raw`f(x) = \sin\!\left(\frac{1}{x}\right)`,
          limits: { left: String.raw`\text{DNE}`, right: String.raw`\text{DNE}`, value: String.raw`f(0)\ \text{정의되지 않음}` },
          markers: [],
          note: '0 에 가까워질수록 −1 과 1 사이를 점점 빠르게 진동해 어떤 값에도 수렴하지 않습니다. 접근 슬라이더를 움직이며 f(±h) 가 요동치는 것을 확인해보세요.',
          viewport: { x: [-1, 1], y: [-1.5, 1.5] },
        },
      ],
    },
  },

  // ── 1.4 IVT ─────────────────────────────────────────────────
  'ivt-root': {
    vizId: 'ivt-root',
    vizType: 'ivt',
    title: '중간값 정리: eˣ + x² cos x = 0 의 근',
    concept: '펜을 떼지 않고 그리면 x 축을 반드시 지난다',
    source: 'Theorem 1.4.1 · Example 1.4.4',
    params: {
      fn: 'ivt-example',
      interval: [-PI, 0],
      target: 0,
      durationMs: 3500,
      viewport: { x: [-3.6, 0.5], y: [-10.8, 2.6] },
      endpointLabels: [
        String.raw`f(-\pi) = e^{-\pi} - \pi^2 \approx -9.83 < 0`,
        String.raw`f(0) = e^0 + 0 = 1 > 0`,
      ],
      xTicks: [
        { value: -PI, label: '−π' },
        { value: -PI / 2, label: '−π/2' },
        { value: 0, label: '0' },
      ],
    },
  },
};
