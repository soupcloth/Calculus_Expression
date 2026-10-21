import type { Lang } from '../i18n';

/** 'YYYY-MM-DD' → '9월 9일 (수)' / 'Wed, Sep 9' */
export function formatLectureDate(iso: string, lang: Lang = 'ko'): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString(lang === 'en' ? 'en-US' : 'ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  });
}

/** '1주차 · Sept 7–11', '2장 · …' 같은 시기 표기를 영어로 옮긴다 */
function translateWhen(when: string): string {
  return when
    .replace(/(\d+)주차/g, 'Week $1')
    .replace(/(\d+)장/g, 'Chapter $1')
    .replace('슬라이드 없음', 'no slides')
    .replace('추가 읽기 절', 'Extra reading')
    .replace('시험 대비', 'Exam prep');
}

/** 사이드바·본문 머리글의 "Lecture 3 · 9월 14일 (월)" / "기초 단계" 표기 */
export function lectureBadge(
  lecture: { kind?: 'foundation'; number: number; date: string; when?: string },
  lang: Lang = 'ko',
) {
  return {
    label: lecture.kind === 'foundation' ? (lang === 'en' ? 'Foundations' : '기초 단계') : `Lecture ${lecture.number}`,
    /** 날짜가 있으면 날짜, 없으면 주차 표기 (둘 다 없으면 null) */
    date: lecture.date
      ? formatLectureDate(lecture.date, lang)
      : lecture.when
        ? lang === 'en'
          ? translateWhen(lecture.when)
          : lecture.when
        : null,
  };
}

/** 슬라이더/판독값용 숫자 포맷 */
export const fmt = (v: number, digits = 3) =>
  Number.isFinite(v) ? String(Number(v.toFixed(digits))) : v > 0 ? '+∞' : v < 0 ? '−∞' : document.documentElement.lang === 'en' ? 'undefined' : '정의 안 됨';
