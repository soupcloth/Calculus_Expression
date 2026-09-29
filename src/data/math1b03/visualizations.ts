import type { Viewport, VisualizationInfo } from '../../types/visualization';

/** 벡터 그림용 뷰포트: x 12 : y 9 = Plot(520×388) 안쪽 비율과 같아 x, y 축척이 같다 */
const VEC_VIEW: Viewport = { x: [-6, 6], y: [-4.5, 4.5] };

export const math1b03Visualizations: Record<string, VisualizationInfo> = {
  // ── 1.1 두 직선의 교점 ─────────────────────────────────────
  'linear-system-2d': {
    vizId: 'linear-system-2d',
    vizType: 'linear-system-2d',
    title: '2원 연립방정식 = 두 직선의 교점',
    concept: '해는 0개, 1개, 무한히 많은 것 중 하나 (딱 2개는 불가능)',
    source: 'Section 1.1',
    params: {
      initial: [1, 1, 3, 1, -1, 1],
      presets: [
        { id: 'unique', label: '유일해 (한 점에서 교차)', coef: [1, 1, 3, 1, -1, 1] },
        { id: 'none', label: '해 없음 (평행)', coef: [1, 1, 2, 1, 1, 4] },
        { id: 'infinite', label: '무한히 많은 해 (일치)', coef: [1, 1, 2, 2, 2, 4] },
      ],
      coefRange: { min: -5, max: 5, step: 0.5, initial: 1 },
      viewport: { x: [-5, 5], y: [-5, 5] },
    },
  },

  // ── 1.1 / 1.2 행 소거 ──────────────────────────────────────
  'row-reduction': {
    vizId: 'row-reduction',
    vizType: 'row-reduction',
    title: '행 소거법 단계별 보기',
    concept: '기본행연산으로 첨가행렬을 기약 사다리꼴(RREF)까지 줄인다',
    source: 'Sections 1.1 · 1.2',
    params: {
      initialExampleId: 'unique',
      examples: [
        {
          id: 'unique',
          label: '유일해 (3×3)',
          problemLatex: String.raw`\begin{cases} x_1 - 2x_2 + x_3 = 0 \\ 2x_2 - 8x_3 = 8 \\ -4x_1 + 5x_2 + 9x_3 = -9 \end{cases}`,
          matrix: [
            [1, -2, 1, 0],
            [0, 2, -8, 8],
            [-4, 5, 9, -9],
          ],
          note: '피벗이 모든 열에 하나씩 있어 자유변수가 없고, 해는 유일합니다. 각 단계가 "식 하나에 다른 식의 배수를 더하는" 기본행연산이므로 해집합이 바뀌지 않습니다.',
        },
        {
          id: 'inconsistent',
          label: '해 없음',
          problemLatex: String.raw`\begin{cases} x_1 + 2x_2 + x_3 = 1 \\ 2x_1 + 4x_2 + 2x_3 = 5 \\ x_2 + x_3 = 1 \end{cases}`,
          matrix: [
            [1, 2, 1, 1],
            [2, 4, 2, 5],
            [0, 1, 1, 1],
          ],
          note: '소거 도중 [0 0 0 | 3] 꼴의 행이 나타납니다. 이는 0 = 3 이라는 모순이므로 연립방정식은 consistent 하지 않습니다 — 피벗이 첨가열(b)에 생기면 해가 없습니다.',
        },
        {
          id: 'free',
          label: '자유변수 (무한해)',
          problemLatex: String.raw`\left[\begin{array}{ccccc|c} 1 & 6 & 2 & -5 & -2 & -4 \\ 0 & 0 & 2 & -8 & -1 & 3 \\ 0 & 0 & 0 & 0 & 1 & 7 \end{array}\right]`,
          matrix: [
            [1, 6, 2, -5, -2, -4],
            [0, 0, 2, -8, -1, 3],
            [0, 0, 0, 0, 1, 7],
          ],
          note: '이미 사다리꼴입니다. 피벗 열은 1, 3, 5 열이고 2, 4 열에는 피벗이 없으므로 x₂, x₄ 가 자유변수 — 자유변수마다 해가 1차원씩 늘어납니다.',
        },
        {
          id: 'interchange',
          label: '행 교환이 필요한 경우',
          problemLatex: String.raw`\left[\begin{array}{ccccc|c} 0 & 3 & -6 & 6 & 4 & -5 \\ 3 & -7 & 8 & -5 & 8 & 9 \\ 3 & -9 & 12 & -9 & 6 & 15 \end{array}\right]`,
          matrix: [
            [0, 3, -6, 6, 4, -5],
            [3, -7, 8, -5, 8, 9],
            [3, -9, 12, -9, 6, 15],
          ],
          note: '첫 열의 맨 위가 0 이라서 먼저 행을 교환(interchange)해 피벗을 만듭니다. 피벗 위치(pivot position)는 사다리꼴에서 각 행의 맨 앞 0 이 아닌 수의 자리입니다.',
        },
        {
          id: 'network',
          label: '교통 흐름 (자유변수 1개)',
          problemLatex: String.raw`\begin{cases} x_1 + x_2 = 100 \\ x_1 - x_3 = 30 \\ x_2 + x_3 = 70 \end{cases}`,
          matrix: [
            [1, 1, 0, 100],
            [1, 0, -1, 30],
            [0, 1, 1, 70],
          ],
          note: '세 번째 식이 첫째 식 − 둘째 식이라 사실상 식이 2개뿐입니다(0 행이 생김). 그래서 x₃ 가 자유변수가 됩니다.',
        },
        {
          id: 'chemical',
          label: '화학 반응식 균형 맞추기',
          problemLatex: String.raw`x_1\,\mathrm{C_3H_8} + x_2\,\mathrm{O_2} \to x_3\,\mathrm{CO_2} + x_4\,\mathrm{H_2O}`,
          vars: ['x_1\\,(\\mathrm{C_3H_8})', 'x_2\\,(\\mathrm{O_2})', 'x_3\\,(\\mathrm{CO_2})', 'x_4\\,(\\mathrm{H_2O})'],
          matrix: [
            [3, 0, -1, 0, 0],
            [8, 0, 0, -2, 0],
            [0, 2, -2, -1, 0],
          ],
          note: '원소별(C, H, O) 원자 수 보존이 동차 연립방정식이 됩니다. 자유변수 x₄ 에 4 를 넣으면 (x₁, x₂, x₃, x₄) = (1, 5, 3, 4), 즉 C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.',
        },
      ],
    },
  },

  // ── 1.3 / 1.4 벡터의 일차결합, Span, Ax = b ────────────────
  'vector-combination': {
    vizId: 'vector-combination',
    vizType: 'vector-combination',
    title: '일차결합과 Span, 그리고 Ax = b',
    concept: 'b ∈ Span{v₁, v₂} ⇔ Ax = b 가 해를 가진다',
    source: 'Sections 1.3 · 1.4',
    params: { v1: [2, 1], v2: [-1, 2], b: [3, 4], viewport: VEC_VIEW },
  },

  // ── 1.4 Ax 계산 ────────────────────────────────────────────
  'matrix-vector': {
    vizId: 'matrix-vector',
    vizType: 'matrix-vector',
    title: '행렬과 벡터의 곱 Ax 계산하기',
    concept: 'Ax = 열들의 일차결합 = 각 행과 x 의 내적',
    source: 'Section 1.4',
    params: {
      initialPresetId: 'a23',
      xRange: { min: -8, max: 8, step: 1, initial: 0 },
      presets: [
        {
          id: 'a23',
          label: '2×3 행렬',
          A: [
            [1, 2, -1],
            [0, -5, 3],
          ],
          x: [4, 3, 7],
          note: '열이 3개이므로 x 는 성분이 3개여야 합니다. 결과는 행이 2개이므로 성분이 2개인 벡터.',
        },
        {
          id: 'a32',
          label: '3×2 행렬',
          A: [
            [3, 1],
            [4, 0],
            [2, 5],
          ],
          x: [2, -1],
          note: '1.8절 슬라이드에서 T(x) = Ax 로 쓰이는 행렬입니다 (ℝ² → ℝ³).',
        },
        {
          id: 'a22',
          label: '열이 종속인 2×2',
          A: [
            [1, 2],
            [2, 4],
          ],
          x: [1, 1],
          note: '두 번째 열이 첫 번째 열의 2배라서 Ax 는 항상 직선 y = 2x 위에 있습니다. 어떤 x 를 넣어도 (b₁, b₂) 는 b₂ = 2b₁ 을 만족합니다 → 모든 b 에 대해 풀 수는 없습니다.',
        },
      ],
    },
  },

  // ── 1.5 해집합 ─────────────────────────────────────────────
  'solution-set-2d': {
    vizId: 'solution-set-2d',
    vizType: 'solution-set-2d',
    title: '동차 방정식과 비동차 방정식의 해집합',
    concept: 'Ax = b 의 해집합 = 특수해 p + Ax = 0 의 해집합',
    source: 'Section 1.5',
    params: { a1: 1, a2: -2, c: 4, viewport: VEC_VIEW },
  },

  // ── 1.7 일차독립 ───────────────────────────────────────────
  'linear-dependence': {
    vizId: 'linear-dependence',
    vizType: 'linear-dependence',
    title: '일차독립과 일차종속',
    concept: 'c₁v₁ + … + cₚvₚ = 0 의 자명하지 않은 해가 있으면 종속',
    source: 'Section 1.7',
    params: {
      // 1.7 슬라이드 예제: v₁ = (1,0), v₂ = (1,2), v₃ = (3,4)
      vectors: [
        [1, 0],
        [1, 2],
        [3, 4],
      ],
      viewport: VEC_VIEW,
    },
  },

  // ── 1.8 / 1.9 선형변환 ─────────────────────────────────────
  'linear-transformation': {
    vizId: 'linear-transformation',
    vizType: 'linear-transformation',
    title: '선형변환과 표준행렬',
    concept: 'T(x) = Ax, A 의 열은 T(e₁), T(e₂)',
    source: 'Sections 1.8 · 1.9',
    params: {
      initial: [1, 1, 0, 1],
      vector: [1, 2],
      presets: [
        { id: 'identity', label: '항등변환', m: [1, 0, 0, 1] },
        { id: 'shear', label: '전단 (shear)', m: [1, 1, 0, 1] },
        { id: 'shear3', label: '전단: e₂ → e₂ + 3e₁', m: [1, 3, 0, 1] },
        { id: 'slide19', label: 'T(1,−1)=(2,1), T(1,2)=(5,4)', m: [3, 1, 2, 1] },
        { id: 'rot90', label: '90° 회전', m: [0, -1, 1, 0] },
        { id: 'rot45', label: '45° 회전', m: [0.71, -0.71, 0.71, 0.71] },
        { id: 'scale', label: '2배 확대', m: [2, 0, 0, 2] },
        { id: 'reflect', label: 'x축 대칭', m: [1, 0, 0, -1] },
        { id: 'project', label: 'x₁축으로 사영', m: [1, 0, 0, 0] },
        { id: 'collapse', label: '열이 종속인 경우', m: [1, 2, 1, 2] },
      ],
      viewport: { x: [-5, 5], y: [-5, 5] },
    },
  },

  // ── 1.6 응용: 교통 흐름 ────────────────────────────────────
  'network-flow': {
    vizId: 'network-flow',
    vizType: 'network-flow',
    title: '교통 흐름 네트워크',
    concept: '교차로마다 (유입) = (유출) → 연립방정식, 자유변수 하나',
    source: 'Section 1.6',
    params: {
      external: { aIn: 100, bIn: 20, bOut: 50, cOut: 70 },
      t: { min: -20, max: 90, step: 1, initial: 20 },
    },
  },
};
