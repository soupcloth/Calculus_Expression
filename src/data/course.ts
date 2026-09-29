import type { Course } from '../types/course';
import { loadLectures, type LectureMeta, type VizAnchor } from './loadLectures';
import { visualizations } from './visualizations';

/**
 * 강의 본문은 content/lectures/*.md (노트 원문) 에서 그대로 불러온다.
 * 여기에는 노트에 없는 메타데이터와 시각화 버튼 위치만 둔다.
 */
const lectureMetas: LectureMeta[] = [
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
];

/** `match` 가 들어 있는 줄의 끝에 [시각화 실행] 버튼이 붙는다 */
const vizAnchors: VizAnchor[] = [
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
];

export const course: Course = {
  id: 'math-1x03-2026f',
  code: 'MATH 1X03',
  title: 'Calculus for Math and Stats I',
  instructor: 'Carlos Miguel Cordoba Caycedo',
  term: '2026 Fall',
  visualizations,
  lectures: loadLectures(lectureMetas, vizAnchors),
};
