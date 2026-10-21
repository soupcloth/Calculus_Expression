import type { Course } from '../../types/course';
import { TITLES_EN } from '../titlesEn';
import { loadLectures, type LectureMeta } from '../loadLectures';

/**
 * COMPSCI 1MD3 (Intro to Programming, Python) — 강의 노트는 content/compsci1md3/lecture-N.md.
 * 노트 안의 ```python 코드 블록은 그 자리에서 수정·실행할 수 있고, 강의 끝에는 연습장이 붙는다.
 */
const f = (n: number) => `compsci1md3/lecture-${n}.md`;

const lectureMetas: LectureMeta[] = [
  { number: 2, file: f(2), title: '파이썬 기본 연산과 변수', topics: [{ code: 'Basics', title: 'Operators & Variables' }] },
  { number: 3, file: f(3), title: '입력(input)과 불리언 논리', topics: [{ code: 'I/O', title: 'input() and Boolean Logic' }] },
  { number: 4, file: f(4), title: '불리언 간소화와 지연 평가', topics: [{ code: 'Logic', title: 'Boolean Simplification, Lazy Evaluation' }] },
  { number: 5, file: f(5), title: '함수 정의와 return', topics: [{ code: 'Functions', title: 'Functions, return vs print' }] },
  { number: 6, file: f(6), title: '함수와 유지보수성', topics: [{ code: 'Functions', title: 'Reusability & Maintainability' }] },
  { number: 7, file: f(7), title: '함수 스코프와 가독성', topics: [{ code: 'Scope', title: 'Local vs Global Scope' }] },
  { number: 8, file: f(8), title: '스코프 체인과 Docstring', topics: [{ code: 'Scope', title: 'Scope Tracing & Docstrings' }] },
  { number: 9, file: f(9), title: 'Docstring과 문자열 입문', topics: [{ code: 'Strings', title: 'Docstrings & Strings' }] },
  { number: 10, file: f(10), title: '문자열 인덱싱과 슬라이싱', topics: [{ code: 'Strings', title: 'Indexing & Slicing' }] },
  { number: 11, file: f(11), title: '슬라이싱 응용과 if문', topics: [{ code: 'if', title: 'Slicing Applications, if/else' }] },
  { number: 12, file: f(12), title: '문자열 메서드', topics: [{ code: 'Strings', title: 'String Methods' }] },
  { number: 13, file: f(13), title: '조건문 논리 간소화', topics: [{ code: 'if', title: 'Logic Simplification & Optimization' }] },
];

export const compsci1md3: Course = {
  id: 'compsci-1md3-2026f',
  code: 'CS 1MD3',
  title: 'Introduction to Programming',
  instructor: 'Vincent Maccio',
  term: '2026 Fall',
  practice: true,
  visualizations: {},
  lectures: loadLectures(lectureMetas, []),
  titlesEn: TITLES_EN['compsci-1md3-2026f'],
};
