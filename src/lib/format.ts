/** 'YYYY-MM-DD' → '9월 9일 (수)' */
export function formatLectureDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  });
}

/** 슬라이더/판독값용 숫자 포맷 */
export const fmt = (v: number, digits = 3) =>
  Number.isFinite(v) ? String(Number(v.toFixed(digits))) : v > 0 ? '+∞' : v < 0 ? '−∞' : '정의 안 됨';
