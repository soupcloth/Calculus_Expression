import type { Course } from '../types/course';
import { course as math1x03 } from './course';
import { math1b03 } from './math1b03/course';
import { compsci1md3 } from './compsci1md3/course';

/** 사이드바에서 선택할 수 있는 과목들 (앞에서부터 표시) */
export const courses: Course[] = [math1x03, math1b03, compsci1md3];
