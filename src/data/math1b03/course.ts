import type { Course } from '../../types/course';
import { loadLectures, type LectureMeta, type VizAnchor } from '../loadLectures';
import { math1b03Visualizations } from './visualizations';

/**
 * MATH 1B03 (Linear Algebra I) — 일정표의 절 제목(1.1–1.10)을 따라 주 3회 강의로 정리한 노트.
 * 노트는 content/math1b03/lecture-N.md, 주차 표기는 날짜 대신 `when` 으로 보여준다.
 */
const W1 = '1주차 · Sept 7–11';
const W2 = '2주차 · Sept 14–18';
const W3 = '3주차 · Sept 21–25';
const W4 = '4주차 · Sept 28–Oct 2';

const f = (n: number) => `math1b03/lecture-${n}.md`;

const lectureMetas: LectureMeta[] = [
  { number: 1, file: f(1), when: W1, title: '선형연립방정식', topics: [{ code: '1.1', title: 'Systems of Linear Equations' }] },
  {
    number: 2,
    file: f(2),
    when: W1,
    title: '기본행연산과 사다리꼴',
    topics: [
      { code: '1.1', title: 'Systems of Linear Equations' },
      { code: '1.2', title: 'Row Reduction and Echelon Forms' },
    ],
  },
  { number: 3, file: f(3), when: W1, title: '행 소거 알고리즘, 기본·자유변수', topics: [{ code: '1.2', title: 'Row Reduction and Echelon Forms' }] },
  { number: 4, file: f(4), when: W2, title: '존재성·유일성 정리', topics: [{ code: '1.2', title: 'Row Reduction and Echelon Forms' }] },
  { number: 5, file: f(5), when: W2, title: '벡터와 일차결합', topics: [{ code: '1.3', title: 'Vector Equations' }] },
  { number: 6, file: f(6), when: W2, title: 'Span 과 벡터방정식', topics: [{ code: '1.3', title: 'Vector Equations' }] },
  { number: 7, file: f(7), when: W3, title: '행렬방정식 Ax = b', topics: [{ code: '1.4', title: 'The Matrix Equation Ax = b' }] },
  { number: 8, file: f(8), when: W3, title: '동차·비동차 해집합', topics: [{ code: '1.5', title: 'Solution Sets of Linear Systems' }] },
  { number: 9, file: f(9), when: W3, title: '일차독립', topics: [{ code: '1.7', title: 'Linear Independence' }] },
  { number: 10, file: f(10), when: W4, title: '선형변환 입문', topics: [{ code: '1.8', title: 'Introduction to Linear Transformations' }] },
  { number: 11, file: f(11), when: W4, title: '선형변환의 행렬', topics: [{ code: '1.9', title: 'The Matrix of a Linear Transformation' }] },
  {
    number: 12,
    file: f(12),
    when: W4,
    title: '선형연립방정식의 응용',
    topics: [
      { code: '1.6', title: 'Applications of Linear Systems' },
      { code: '1.10', title: 'Linear Models' },
    ],
  },
];

/** `match` 가 들어 있는 줄의 끝에 [시각화 실행] 버튼이 붙는다 */
const vizAnchors: VizAnchor[] = [
  { lecture: 1, match: '계수를 직접 바꾸며 세 경우를 오가 보세요', vizId: 'linear-system-2d', label: '두 직선의 교점 조작하기' },
  { lecture: 1, match: '각 단계를 하나씩 눌러 확인해 보세요', vizId: 'row-reduction', label: '행 소거 단계별로 보기', options: { example: 'unique' } },

  { lecture: 2, match: '단계별로 피벗 위치가 어떻게 잡히는지 눌러서 확인하세요', vizId: 'row-reduction', label: '피벗 위치 따라가기', options: { example: 'interchange' } },

  { lecture: 3, match: '각 단계를 눌러서 어떤 연산이 어디를 바꾸는지 확인하세요', vizId: 'row-reduction', label: '전진·후진 단계 보기', options: { example: 'free' } },

  { lecture: 4, match: '끝까지 진행해서 확인해 보세요', vizId: 'row-reduction', label: '해가 없는 경우', options: { example: 'inconsistent' } },
  { lecture: 4, match: '**예제** (앞 강의의 교환이 필요한 행렬)', vizId: 'row-reduction', label: '이 예제 직접 소거하기', options: { example: 'interchange' } },

  { lecture: 5, match: '목표 $\\mathbf{b}$ 를 옮겨 가며', vizId: 'vector-combination', label: '일차결합으로 b 에 도달하기' },
  { lecture: 6, match: '평행하지 않은 두 벡터를 늘이고 더해서 평면을 "덮는" 그림이 핵심입니다', vizId: 'vector-combination', label: 'Span 이 커졌다 줄어드는 모습' },
  { lecture: 7, match: '목표 $\\mathbf{b}$ 에 도달할 수 있는지를 직접 그림으로 확인해 보세요', vizId: 'vector-combination', label: 'Ax = b 가 풀리는 조건 보기' },

  { lecture: 8, match: '계수를 바꿔 보며 두 직선이 항상 평행함을 확인하세요', vizId: 'solution-set-2d', label: '특수해 + 동차해' },

  { lecture: 9, match: '슬라이더로 직접 확인해 보세요', vizId: 'linear-dependence', label: '일차독립·종속 확인하기' },

  { lecture: 10, match: '행렬 $A$ 를 직접 바꾸며 격자가 어떻게 변하는지 살펴보세요', vizId: 'linear-transformation', label: '선형변환 만져보기' },

  { lecture: 11, match: '프리셋을 눌러 열이 어디로 가는지', vizId: 'linear-transformation', label: '표준행렬의 열 확인하기' },
  { lecture: 11, match: '**예제 3**: $x_1$축으로의 사영', vizId: 'linear-transformation', label: '열이 종속인 변환 보기' },

  { lecture: 12, match: '첨가행렬을 소거하면 셋째 식이', vizId: 'row-reduction', label: '이 연립방정식 소거해 보기', options: { example: 'network' } },
  { lecture: 12, match: '슬라이더로 $x_3$ 를 움직이며 확인하세요', vizId: 'network-flow', label: '교통 흐름 조작하기' },
  { lecture: 12, match: '**예제 (프로판 연소)**', vizId: 'row-reduction', label: '반응식 균형 맞추기', options: { example: 'chemical' } },
];

export const math1b03: Course = {
  id: 'math-1b03-2026f',
  code: 'MATH 1B03',
  title: 'Linear Algebra I',
  instructor: 'Clements (C02) · Bhaskara (C01)',
  term: '2026 Fall',
  visualizations: math1b03Visualizations,
  lectures: loadLectures(lectureMetas, vizAnchors),
};
