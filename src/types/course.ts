import type { VisualizationInfo } from './visualization';

/** 강의 주제 태그, 예: { code: '1.1', title: 'The Limit of a Function' } */
export interface TopicTag {
  code: string;
  title: string;
}

/**
 * 강의 안의 설명 블록.
 * markdown 안에서 `[라벨](viz:<vizId>)` 링크를 쓰면 그 자리에
 * [시각화 실행] 인라인 버튼이 렌더링된다.
 */
export interface Section {
  id: string;
  heading: string;
  markdown: string;
}

export interface Lecture {
  /** 기초 단계처럼 날짜가 없는 선행 학습 탭 */
  kind?: 'foundation';
  id: string;
  number: number;
  /** ISO 날짜 (YYYY-MM-DD). 날짜가 없으면 빈 문자열 */
  date: string;
  /** 날짜 대신 보여줄 시기 표기, 예: "1주차 · Sept 7–11" */
  when?: string;
  title: string;
  topics: TopicTag[];
  sections: Section[];
  /** 영어 번역본 (없으면 한국어를 보여 준다) */
  sectionsEn?: Section[];
}

export interface Course {
  id: string;
  code: string;
  title: string;
  instructor: string;
  term: string;
  lectures: Lecture[];
  /** 강의 번호 → 영어 제목 (인터페이스를 영어로 볼 때) */
  titlesEn?: Record<number, string>;
  /** true 면 각 강의 끝에 파이썬 연습장을 붙인다 */
  practice?: boolean;
  /** vizId → 시각화 메타데이터 (여러 강의에서 같은 시각화를 재사용할 수 있음) */
  visualizations: Record<string, VisualizationInfo>;
}
