import type { Course } from '../../types/course';
import { TITLES_EN } from '../titlesEn';
import { loadLectures, type LectureMeta, type VizAnchor } from '../loadLectures';
import { math1b03Visualizations } from './visualizations';

/**
 * MATH 1B03 (Linear Algebra I) — 강의 슬라이드 PDF 한 개(= 교재 절 하나)를 강의 하나로 정리한 노트.
 * 노트는 content/math1b03/lecture-N.md, 슬라이드의 원본 파일명은 frontmatter 의 `source` 에 적혀 있다.
 * 일정표에서 확인되는 주차는 날짜 대신 `when` 으로 보여준다.
 */
const f = (n: number) => `math1b03/lecture-${n}.md`;

const lectureMetas: LectureMeta[] = [
  { number: 1, file: f(1), when: '1주차 · Sept 7–11', title: '선형연립방정식', topics: [{ code: '1.1', title: 'Systems of Linear Equations' }] },
  { number: 2, file: f(2), when: '1–2주차 · Sept 7–18', title: '행 소거법과 사다리꼴', topics: [{ code: '1.2', title: 'Row Reduction and Echelon Forms' }] },
  { number: 3, file: f(3), when: '2주차 · Sept 14–18', title: '벡터방정식과 Span', topics: [{ code: '1.3', title: 'Vector Equations' }] },
  { number: 4, file: f(4), when: '3주차 · Sept 21–25', title: '행렬방정식 Ax = b', topics: [{ code: '1.4', title: 'The Matrix Equation Ax = b' }] },
  { number: 5, file: f(5), when: '3주차 · Sept 21–25', title: '연립방정식의 해집합', topics: [{ code: '1.5', title: 'Solution Sets of Linear Systems' }] },
  { number: 6, file: f(6), when: '3주차 · Sept 21–25', title: '일차독립', topics: [{ code: '1.7', title: 'Linear Independence' }] },
  { number: 7, file: f(7), when: '4주차 · Sept 28–Oct 2', title: '선형변환 입문', topics: [{ code: '1.8', title: 'Introduction to Linear Transformations' }] },
  { number: 8, file: f(8), when: '4주차 · Sept 28–Oct 2', title: '선형변환의 행렬', topics: [{ code: '1.9', title: 'The Matrix of a Linear Transformation' }] },
  {
    number: 9,
    file: f(9),
    when: '4주차 · 슬라이드 없음',
    title: '응용 (보충)',
    topics: [
      { code: '1.6', title: 'Applications of Linear Systems' },
      { code: '1.10', title: 'Linear Models' },
    ],
  },
  { number: 10, file: f(10), when: '2장 · Matrix Algebra', title: '행렬 연산', topics: [{ code: '2.1', title: 'Matrix Operations' }] },
  { number: 11, file: f(11), when: '2장 · Matrix Algebra', title: '역행렬', topics: [{ code: '2.2', title: 'The Inverse of a Matrix' }] },
  { number: 12, file: f(12), when: '2장 · Matrix Algebra', title: '가역행렬 정리', topics: [{ code: '2.3', title: 'Characterizations of Invertible Matrices' }] },
  { number: 13, file: f(13), when: '2장 · Matrix Algebra', title: '분할 행렬', topics: [{ code: '2.4', title: 'Partitioned Matrices' }] },
];

/** `match` 가 들어 있는 줄의 끝에 [시각화 실행] 버튼이 붙는다 */
const vizAnchors: VizAnchor[] = [
  // 1.1
  { lecture: 1, match: '계수를 바꾸며 세 경우를 오가 보세요', vizId: 'linear-system-2d', label: '두 직선의 교점 조작하기' },
  { lecture: 1, match: '각 단계를 하나씩 눌러 확인해 보세요', vizId: 'row-reduction', label: '행 소거 단계별로 보기', options: { example: 'unique' } },

  // 1.2
  { lecture: 2, match: '단계 하나하나를 눌러 확인해 보세요', vizId: 'row-reduction', label: '피벗 위치 따라가기', options: { example: 'interchange' } },
  { lecture: 2, match: '예제 셋을 모두 단계별로 눌러 볼 수 있습니다', vizId: 'row-reduction', label: '세 경우 단계별로 보기', options: { example: 'inconsistent' } },
  { lecture: 2, match: '검산: $x_2 = 1,\\ x_4 = 0$ 이면', vizId: 'row-reduction', label: '자유변수 예제 소거해 보기', options: { example: 'free' } },

  // 1.3
  { lecture: 3, match: '을 슬라이더로 맞추면 목표점', vizId: 'vector-combination', label: '일차결합으로 b 에 도달하기' },
  { lecture: 3, match: '벡터를 바꿔 가며 확인해 보세요', vizId: 'vector-combination', label: 'Span 이 커졌다 줄어드는 모습' },

  // 1.4
  { lecture: 4, match: '계산 방식을 두 가지로 비교해 보세요', vizId: 'matrix-vector', label: 'Ax 를 두 방식으로 계산하기' },
  { lecture: 4, match: '이 정리는 **계수행렬 $A$** 에 관한 것이지', vizId: 'vector-combination', label: 'Ax = b 가 풀리는 조건 보기' },
  { lecture: 4, match: '**열의 일차결합으로 계산한 결과 $(3, 6)$ 과 같습니다.**', vizId: 'matrix-vector', label: '행-벡터 규칙 확인하기', options: { example: 'a23' } },

  // 1.5
  { lecture: 5, match: '계수를 바꿔 보며 두 직선이 항상 평행함을 확인하세요', vizId: 'solution-set-2d', label: '특수해 + 동차해' },
  { lecture: 5, match: '행 소거 도구에서 자유변수 예제를 끝까지 진행하면', vizId: 'row-reduction', label: '매개변수 벡터 형태 확인하기', options: { example: 'free' } },

  // 1.7
  { lecture: 6, match: '아래 그림에서 세 벡터를 머리-꼬리로 이으면', vizId: 'linear-dependence', label: '일차독립·종속 확인하기' },

  // 1.8
  { lecture: 7, match: '평면을 어떻게 변형하는지 볼 수 있습니다', vizId: 'linear-transformation', label: '선형변환 만져보기' },
  { lecture: 7, match: '**원상이 없습니다.**', vizId: 'matrix-vector', label: '치역 안/밖 판정', options: { example: 'a32' } },

  // 1.9
  { lecture: 8, match: '아래 그림에서 이 변환을 선택하면', vizId: 'linear-transformation', label: '이 변환의 열 보기', options: { preset: 'slide19' } },
  { lecture: 8, match: '(일반적인 전단은', vizId: 'linear-transformation', label: '전단 k = 3 보기', options: { preset: 'shear3' } },
  { lecture: 8, match: '평면이 직선으로 찌그러집니다.', vizId: 'linear-transformation', label: '열이 종속인 사영 보기', options: { preset: 'project' } },

  // 1.6 + 1.10 (보충)
  { lecture: 9, match: '첨가행렬을 소거하면 셋째 식이', vizId: 'row-reduction', label: '이 연립방정식 소거해 보기', options: { example: 'network' } },
  { lecture: 9, match: '슬라이더로 $x_3$ 를 움직이며 확인하세요', vizId: 'network-flow', label: '교통 흐름 조작하기' },
  { lecture: 9, match: '**예제 (프로판 연소)**', vizId: 'row-reduction', label: '반응식 균형 맞추기', options: { example: 'chemical' } },
];

export const math1b03: Course = {
  id: 'math-1b03-2026f',
  code: 'MATH 1B03',
  title: 'Linear Algebra I',
  instructor: 'Clements (C02) · Bhaskara (C01)',
  term: '2026 Fall',
  visualizations: math1b03Visualizations,
  lectures: loadLectures(lectureMetas, vizAnchors),
  titlesEn: TITLES_EN['math-1b03-2026f'],
};
