import type { Course } from '../types/course';
import { TITLES_EN } from './titlesEn';
import { loadLectures, type LectureMeta, type VizAnchor } from './loadLectures';
import { visualizations } from './visualizations';
import { visualizations5to9 } from './visualizations5to9';
import { visualizations10to15 } from './visualizations10to15';
import { visualizations17to19 } from './visualizations17to19';

/**
 * 강의 본문은 content/lectures/*.md (노트 원문) 에서 그대로 불러온다.
 * 여기에는 노트에 없는 메타데이터와 시각화 버튼 위치만 둔다.
 */
const lectureMetas: LectureMeta[] = [
  {
    number: 0,
    kind: 'foundation',
    title: '수학 기호 · 증명 쓰는 법 · 사고방식',
    topics: [
      { code: '기호', title: 'Notation' },
      { code: '증명', title: 'Proof Writing' },
      { code: '사고', title: 'Mindset' },
    ],
  },
  { number: 1, title: '함수의 극한과 ε-δ 정의', topics: [{ code: '1.1', title: 'The Limit of a Function' }] },
  {
    number: 2,
    title: '수직점근선, 극한 법칙, 조임 정리',
    topics: [
      { code: '1.1', title: 'The Limit of a Function' },
      { code: '1.2', title: 'Limit Laws' },
    ],
  },
  { number: 3, title: '연속 함수', topics: [{ code: '1.3', title: 'Continuous Functions' }] },
  {
    number: 4,
    title: '불연속의 유형과 중간값 정리',
    topics: [
      { code: '1.3', title: 'Continuous Functions' },
      { code: '1.4', title: 'The Intermediate Value Theorem' },
    ],
  },
  { number: 5, title: '무한대에서의 극한과 수평점근선', topics: [{ code: '1.5', title: 'Limits at Infinity' }] },
  { number: 6, title: '접선과 도함수의 정의', topics: [{ code: '2.1', title: 'Finding Tangent Lines & The Derivative' }] },
  { number: 7, title: '미분가능성과 미분 법칙', topics: [{ code: '2.2', title: 'Properties of Derivatives' }] },
  { number: 8, title: '일방 미분계수와 연쇄 법칙', topics: [{ code: '2.3', title: 'One-Sided Derivatives and the Chain Rule' }] },
  {
    number: 9,
    title: '음함수 미분과 극값',
    topics: [
      { code: '2.4', title: 'Implicit Differentiation' },
      { code: '3.1', title: 'Maximum and Minimum Values' },
    ],
  },
  { number: 10, title: '쌍곡함수 (읽기 과제)', topics: [{ code: '3.2', title: 'Hyperbolic Functions' }] },
  { number: 11, title: '롤의 정리', topics: [{ code: '3.3', title: "Rolle's Theorem" }] },
  {
    number: 12,
    title: '평균값 정리 · 증감표 · 오목성',
    topics: [
      { code: '3.3', title: 'Mean Value Theorem' },
      { code: '3.4', title: 'The First Derivative Test' },
      { code: '3.5', title: 'Concavity and the Second Derivative Test' },
    ],
  },
  { number: 13, title: '부정형과 로피탈의 정리', topics: [{ code: '3.6', title: "Indeterminate Forms and L'Hospital's Rule" }] },
  { number: 14, title: '곡선 그리기', topics: [{ code: '3.7', title: 'Curve Sketching' }] },
  {
    number: 15,
    when: '추가 읽기 절',
    title: '뉴턴의 방법과 최적화 문제',
    topics: [
      { code: '3.8', title: "Newton's Method" },
      { code: '3.9', title: 'Optimization Problems' },
    ],
  },
  {
    number: 16,
    when: '시험 대비',
    title: '연습문제 모음 (Sample Problems)',
    topics: [
      { code: 'Ch.1', title: 'Limits' },
      { code: 'Ch.2', title: 'Differentiation' },
      { code: 'Ch.3', title: 'Applications' },
    ],
  },
  { number: 17, title: '직사각형으로 넓이 근사하기', topics: [{ code: '4.1', title: 'Approximating Area with Rectangles' }] },
  { number: 18, title: '시그마 기호와 리만 합', topics: [{ code: '4.2', title: 'Sigma Notation' }] },
  { number: 19, title: '정적분', topics: [{ code: '4.3', title: 'The Definite Integral' }] },
];

/** `match` 가 들어 있는 줄의 끝에 [시각화 실행] 버튼이 붙는다 */
const vizAnchors: VizAnchor[] = [
  // 기초 단계 (lecture 0)
  { lecture: 0, match: '이 게임을 직접 해보고 싶다면', vizId: 'epsilon-delta-2x', label: 'ε-δ 게임 해보기' },
  { lecture: 0, match: '슬라이더로 $\\epsilon$ 을 바꾸며', vizId: 'epsilon-delta-2x', label: 'δ = ε/2 확인하기' },
  { lecture: 0, match: '극한을 정의할 때 $x = a$ 는 제외합니다', vizId: 'epsilon-delta-hole', label: 'f(a) 를 무시하는 극한' },
  { lecture: 0, match: '좌우극한이 같은지 직접 눈으로', vizId: 'discontinuity-types', label: '좌우 극한 비교', options: { example: 'jump' } },
  { lecture: 0, match: '샌드위치가 조여지는 과정은', vizId: 'squeeze-x2-sin', label: '조임 정리 애니메이션' },
  { lecture: 0, match: '세 유형이 실제로 어떻게 생겼는지', vizId: 'discontinuity-types', label: '세 유형 비교' },
  { lecture: 0, match: 'IVT 가 하는 일은 근의 위치를 찾는 것이 아니라', vizId: 'ivt-root', label: '펜 드로잉으로 보기' },
  { lecture: 0, match: '노트 사례: 연속이지만 미분 불가능한', vizId: 'differentiability', label: '|x| 의 좌·우 기울기', options: { example: 'abs' } },
  { lecture: 0, match: "노트 사례: $f'(c) = 0$ 이어도", vizId: 'extreme-values', label: 'x³ 의 수평 접선', options: { example: 'x-cubed' } },
  { lecture: 0, match: '할선이 접선으로 수렴하는 과정을', vizId: 'secant-x2', label: '할선 → 접선' },
  { lecture: 0, match: '문제 상황이 시간에 따라 변하는 양들로', vizId: 'related-rates-ladder', label: '사다리 문제 해보기' },
  { lecture: 0, match: '이 3단계를 표로 정리하는 연습을', vizId: 'extreme-values', label: '3단계 절차 따라가기', options: { example: 'cubic-3x' } },

  // 1.1 ε-δ
  { lecture: 1, match: '**수학적 의미**', vizId: 'epsilon-delta-2x', label: 'ε 띠를 좁히며 δ 찾기' },
  { lecture: 1, match: '4. 그러므로 **$\\delta = \\frac{\\epsilon}{2}$**', vizId: 'epsilon-delta-2x', label: 'δ = ε/2 확인하기' },
  { lecture: 1, match: '극한 계산 시 $x$는 $1$에 다가갈 뿐', vizId: 'epsilon-delta-hole', label: 'f(a) 를 무시하는 ε-δ' },
  { lecture: 1, match: '* **결론**: 접근하는 경로', vizId: 'discontinuity-types', label: '좌우 극한 비교', options: { example: 'jump' } },
  // 1.1 / 1.2
  { lecture: 2, match: '직선 **$x = a$**를 함수', vizId: 'discontinuity-types', label: '1/x 그래프 보기', options: { example: 'essential-blowup' } },
  { lecture: 2, match: '**조임 정리(Squeeze Theorem)를 통한 정석 풀이**', vizId: 'squeeze-x2-sin', label: '샌드위치 압축 애니메이션' },
  // 1.3
  { lecture: 3, match: '> 위 등식이 성립한다는 것은', vizId: 'discontinuity-types', label: '세 조건이 깨지는 모습 보기' },
  // 1.3 / 1.4
  { lecture: 4, match: '*(강의 노트 p. 20', vizId: 'discontinuity-types', label: '세 유형 탭으로 비교하기' },
  { lecture: 4, match: '* 그러면 $A$와 $B$ 사이의', vizId: 'ivt-root', label: '펜을 떼지 않고 그려보기' },
  { lecture: 4, match: '* **문제**: 다음 방정식이', vizId: 'ivt-root', label: '펜 드로잉으로 근 찾기' },

  // 1.5 무한대에서의 극한
  { lecture: 5, match: '두 수평점근선이 됩니다', vizId: 'limit-infinity', label: '두 수평점근선 보기', options: { example: 'arctan-neg' } },
  { lecture: 5, match: '*(직관: 아무리 작은 오차', vizId: 'limit-infinity', label: 'ε 와 N 직접 조작하기', options: { example: 'arctan-pos' } },
  { lecture: 5, match: '⚠️ **주의**: "직선', vizId: 'limit-infinity', label: 'eˣ 는 x → ∞ 에서 발산', options: { example: 'exp-pos' } },
  { lecture: 5, match: '* **결론**: 직선 **$y = 0$**은', vizId: 'limit-infinity', label: 'eˣ 의 수평점근선', options: { example: 'exp-neg' } },
  { lecture: 5, match: '* **핵심 결론**: 함수가 상하로', vizId: 'limit-infinity', label: 'cos(x) 는 왜 점근선이 없나', options: { example: 'cos' } },
  { lecture: 5, match: '* **풀이 테크닉**', vizId: 'limit-infinity', label: '유리식이 0 으로 붙는 모습', options: { example: 'rational' } },

  // 2.1 접선과 도함수
  { lecture: 6, match: '* 이웃한 점 $x$를 $a$를 향해', vizId: 'secant-x2', label: '할선 → 접선 애니메이션' },
  { lecture: 6, match: '* **시사점**: 임의의 점 $a$를 넣으면', vizId: 'derivative-graph', label: 'f 와 f′ 나란히 보기', options: { example: 'x-squared' } },
  { lecture: 6, match: '* **결론**: 지수함수 $e^x$의 도함수는', vizId: 'derivative-graph', label: 'eˣ 의 도함수 그래프', options: { example: 'exp' } },
  { lecture: 6, match: '도함수의 부호(Sign)는 원래 함수', vizId: 'derivative-graph', label: 'f′ 부호로 증가·감소 확인', options: { example: 'x-squared' } },

  // 2.2 미분가능성과 미분 법칙
  { lecture: 7, match: '* **결론 (Remark 2.2.2)**', vizId: 'differentiability', label: '|x| 의 좌·우 기울기 보기', options: { example: 'abs' } },
  { lecture: 7, match: '1. **불연속 (Discontinuous at $a$)**', vizId: 'differentiability', label: '불연속에서의 할선', options: { example: 'jump' } },
  { lecture: 7, match: '2. **뾰족점/첨점 (Sharp corner)**', vizId: 'differentiability', label: '뾰족점에서의 할선', options: { example: 'abs' } },
  { lecture: 7, match: '3. **수직 접선 (Vertical tangent)**', vizId: 'differentiability', label: '수직 접선 보기', options: { example: 'cbrt' } },
  { lecture: 7, match: '(\\sin(x)) = \\cos(x)$**', vizId: 'derivative-graph', label: 'sin 과 cos 나란히 보기', options: { example: 'sin' } },
  { lecture: 7, match: '3. 접선의 방정식 완성', vizId: 'tangent-xexp', label: 'x eˣ 의 접선 확인' },

  // 2.3 일방 미분계수, 연쇄 법칙, 역함수
  { lecture: 8, match: '극한의 존재 조건과 마찬가지로', vizId: 'differentiability', label: '좌·우 미분계수 비교', options: { example: 'piecewise-g0' } },
  { lecture: 8, match: '**$x = 0$에서의 검사**', vizId: 'differentiability', label: 'x = 0 확인', options: { example: 'piecewise-g0' } },
  { lecture: 8, match: '**$x = 2$에서의 검사**', vizId: 'differentiability', label: 'x = 2 확인', options: { example: 'piecewise-g2' } },
  { lecture: 8, match: '3. **접선 방정식**', vizId: 'tangent-esin', label: '연쇄 법칙으로 구한 접선 확인' },
  { lecture: 8, match: "이를 $(f^{-1})'(x)$에 대해 정리하면", vizId: 'inverse-derivative', label: '접선 기울기가 역수가 되는 모습', options: { example: 'exp-ln' } },

  // 2.4 음함수 · 관련 변화율 / 3.1 극값
  { lecture: 9, match: '* **예제**: $x^3 + y^3 = 6xy$', vizId: 'implicit-folium', label: '곡선 위에서 접선 확인' },
  { lecture: 9, match: '* **아크사인**', vizId: 'inverse-derivative', label: 'sin ↔ arcsin', options: { example: 'sin-arcsin' } },
  { lecture: 9, match: '* **아크탄젠트**', vizId: 'inverse-derivative', label: 'tan ↔ arctan', options: { example: 'tan-arctan' } },
  { lecture: 9, match: '2. 피타고라스 정리, 삼각비 등을', vizId: 'related-rates-ladder', label: '미끄러지는 사다리' },
  { lecture: 9, match: '**역은 거짓**', vizId: 'extreme-values', label: 'x³ 의 수평 접선', options: { example: 'x-cubed' } },
  { lecture: 9, match: '**미분 불가능한 극값**', vizId: 'extreme-values', label: '|x| 의 최솟값', options: { example: 'abs' } },
  { lecture: 9, match: '**닫힌구간에서 최댓값/최솟값 찾는 3단계 표준 절차**', vizId: 'extreme-values', label: '3단계 절차 따라가기', options: { example: 'cubic-3x' } },

  // 3.2 쌍곡함수
  { lecture: 10, match: '쌍곡선 위의 점은 $(\\cosh(x), \\sinh(x))$ 로 매개화됩니다', vizId: 'hyperbolic-functions', label: '쌍곡선 위의 점 움직이기' },
  { lecture: 10, match: '$\\cosh(x)$ 의 그래프는', vizId: 'hyperbolic-functions', label: 'cosh 가 두 지수함수의 평균인 모습' },

  // 3.3 롤 · MVT
  { lecture: 11, match: '* 이 세 경우가 전부이고', vizId: 'mean-value-theorem', label: '롤의 정리 직접 확인하기', options: { example: 'sin', mode: 'rolle' } },
  { lecture: 12, match: '* 기하학적으로: $c$ 에서의 접선이', vizId: 'mean-value-theorem', label: '할선과 평행한 접선 찾기' },

  // 3.4 / 3.5 판정법
  { lecture: 12, match: '* 따라서 $f$ 는 $(-\\infty, -1) \\cup (1, \\infty)$ 에서 **증가**', vizId: 'derivative-tests', label: 'f′ 부호로 증감 읽기' },
  { lecture: 12, match: '* **2계 판정법으로 극값 재확인**', vizId: 'derivative-tests', label: 'f″ 와 변곡점 확인하기' },
  { lecture: 12, match: "* $f(x) = x^4$: $f'(0)", vizId: 'derivative-tests', label: 'x⁴ 의 f″(0) = 0', options: { example: 'x4' } },
  { lecture: 12, match: "* $f(x) = x^3$: $f'(0)", vizId: 'derivative-tests', label: 'x³ 의 f″(0) = 0', options: { example: 'x3' } },

  // 3.6 로피탈
  { lecture: 13, match: "* $f' = \\cos(x) + \\sin(x)$, $g' = \\sec^2(x)$.", vizId: 'lhospital-rule', label: '확대해서 f/g 와 f′/g′ 비교', options: { example: 'sin-cos-tan' } },
  { lecture: 13, match: '3. $f = e^x - x - 1$', vizId: 'lhospital-rule', label: '두 번 적용해야 하는 이유', options: { example: 'exp-two-step' } },
  { lecture: 13, match: '4. 로피탈: $f = \\ln(4x+1)', vizId: 'lhospital-rule', label: 'ln y 의 극한 확인', options: { example: 'log-tan' } },

  // 3.7 곡선 그리기
  { lecture: 14, match: '### [예제 3.7.4]', vizId: 'curve-sketch-rational', label: '8단계 따라 그리기' },
  { lecture: 14, match: 'Figure 3.12', vizId: 'curve-sketch-rational', label: '단계별로 쌓아 보기' },

  // 3.8 · 3.9
  { lecture: 15, match: '* 같은 계산을 $x_1$ 에서 반복하면', vizId: 'newton-method', label: '뉴턴의 방법 한 단계씩 보기' },
  { lecture: 15, match: '* 뉴턴의 방법이 원하는 정확도에', vizId: 'newton-method', label: '시작점에 따른 반복 횟수', options: { example: 'cubic' } },
  { lecture: 15, match: "* 하지만 $h'(x) = 3x^2 - 3 = 3(x-1)(x+1)$", vizId: 'newton-method', label: 'x₀ = −1 로 실패 확인', options: { example: 'bad' } },
  { lecture: 15, match: '* 유일한 근은 $x = 0$', vizId: 'newton-method', label: '∛x 에서 멀어지는 모습', options: { example: 'cbrt' } },
  { lecture: 15, match: '* **설정 (Figure 3.14)**', vizId: 'optimization-problems', label: 'x 를 움직여 넓이 확인', options: { example: 'farmer' } },
  { lecture: 15, match: '* 곡선 위의 점은 $(x, \\sqrt{x})$', vizId: 'optimization-problems', label: '가장 가까운 점 찾기', options: { example: 'closest' } },
  { lecture: 15, match: '* 반지름 $r$ 인 원에 내접하는 직사각형의', vizId: 'optimization-problems', label: '직사각형 모양 바꿔 보기', options: { example: 'rectangle' } },
  // 4장 적분
  { lecture: 17, match: '**직사각형이 더 얇고 많아질수록 근사가 좋아집니다.**', vizId: 'riemann-sum', label: '직사각형 개수 늘려 보기' },
  { lecture: 17, match: '* 고정된 $n$ 에서 $i$ 번째 직사각형은 폭', vizId: 'riemann-sum', label: 'Rₙ 이 1/2 로 수렴하는 모습' },
  { lecture: 18, match: '**(a) 오른쪽 끝점** ($x_i^*', vizId: 'riemann-sum', label: '오른쪽 끝점으로 x² 아래 넓이', options: { example: 'x2', mode: 'right' } },
  { lecture: 18, match: '**(b) 왼쪽 끝점** ($x_i^*', vizId: 'riemann-sum', label: '왼쪽 끝점과 비교하기', options: { example: 'x2', mode: 'left' } },
  { lecture: 19, match: '> 정의 4.3.1 은 $f(x) \\ge 0$ 을 **요구하지 않습니다.**', vizId: 'riemann-sum', label: '부호 있는 넓이 확인하기', options: { example: 'sin-signed' } },
  { lecture: 19, match: '* $h(x) = e^{-x^2}$ 이라 하자.', vizId: 'riemann-sum', label: 'e^{−x²} 의 리만 합 보기', options: { example: 'exp-neg-x2', mode: 'left' } },
];

export const course: Course = {
  id: 'math-1x03-2026f',
  code: 'MATH 1X03',
  title: 'Calculus for Math and Stats I',
  instructor: 'Carlos Miguel Cordoba Caycedo',
  term: '2026 Fall',
  visualizations: { ...visualizations, ...visualizations5to9, ...visualizations10to15, ...visualizations17to19 },
  lectures: loadLectures(lectureMetas, vizAnchors),
  titlesEn: TITLES_EN['math-1x03-2026f'],
};
