/** 'YYYY-MM-DD' → '9월 9일 (수)' */
export function formatLectureDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  });
}

/** 사이드바·본문 머리글의 "Lecture 3 · 9월 14일 (월)" / "기초 단계" 표기 */
export function lectureBadge(lecture: { kind?: 'foundation'; number: number; date: string; when?: string }) {
  return {
    label: lecture.kind === 'foundation' ? '기초 단계' : `Lecture ${lecture.number}`,
    /** 날짜가 있으면 날짜, 없으면 주차 표기 (둘 다 없으면 null) */
    date: lecture.date ? formatLectureDate(lecture.date) : (lecture.when ?? null),
  };
}

/** 슬라이더/판독값용 숫자 포맷 */
export const fmt = (v: number, digits = 3) =>
  Number.isFinite(v) ? String(Number(v.toFixed(digits))) : v > 0 ? '+∞' : v < 0 ? '−∞' : '정의 안 됨';
