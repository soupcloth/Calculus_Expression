import type { VisualizationInfo } from '../types/visualization';

/** 17–19강(리만 합과 정적분) 시각화 메타데이터 */
export const visualizations17to19: Record<string, VisualizationInfo> = {
  'riemann-sum': {
    vizId: 'riemann-sum',
    vizType: 'riemann',
    title: '리만 합과 정적분',
    concept: '직사각형을 얇고 많게 만들수록 리만 합이 곡선 아래 넓이(정적분)로 수렴한다',
    source: 'Definition 4.2.8 · Definition 4.3.1',
    params: {
      initialExampleId: 'x',
      examples: [
        {
          id: 'x',
          label: 'f(x) = x',
          fn: 'x',
          n: { min: 1, max: 100, step: 1, initial: 2 },
          viewport: { x: [-0.2, 1.2], y: [-0.2, 1.3] },
          note: 'n = 1, 2 일 때 R₁ = 1, R₂ = 3/4 (과대추정). n 이 커질수록 Rₙ = 1/2 + 1/(2n) 이 삼각형의 넓이 1/2 로 줄어듭니다 (Example 4.1.3).',
        },
        {
          id: 'x2',
          label: 'f(x) = x²',
          fn: 'x2',
          n: { min: 1, max: 100, step: 1, initial: 5 },
          viewport: { x: [-0.2, 1.2], y: [-0.2, 1.3] },
          note: '오른쪽 끝점은 곡선 위쪽(과대추정), 왼쪽 끝점은 아래쪽(과소추정)이고 Lₙ = Rₙ − 1/n 입니다. 둘 다 1/3 으로 수렴합니다 (Example 4.2.10).',
        },
        {
          id: 'exp-neg-x2',
          label: 'f(x) = e^{−x²}',
          fn: 'exp-neg-x2',
          n: { min: 1, max: 100, step: 1, initial: 4 },
          viewport: { x: [-0.2, 1.2], y: [-0.2, 1.2] },
          note: '감소함수라 왼쪽 끝점은 과대추정, 오른쪽 끝점은 과소추정입니다. 최댓값 1 과 최솟값 1/e 로 위·아래에서 눌러 1/e ≤ ∫ ≤ 1 이라는 범위를 잡았습니다 (Example 4.3.10).',
        },
        {
          id: 'sin-signed',
          label: 'sin x, [0, 2π] (부호 있는 넓이)',
          fn: 'sin-signed',
          n: { min: 2, max: 100, step: 1, initial: 12 },
          viewport: { x: [-0.3, 6.6], y: [-1.4, 1.4] },
          note: 'x 축 위의 넓이 A₊ 와 아래의 넓이 A₋ 가 같아 ∫ = A₊ − A₋ = 0 입니다. 아래쪽 직사각형은 음수로 더해집니다 (Remark 4.3.4).',
        },
      ],
    },
  },
};
