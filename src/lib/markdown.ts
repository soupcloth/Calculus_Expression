/**
 * 마크다운용 태그드 템플릿.
 * - String.raw 처럼 백슬래시를 그대로 둔다 → LaTeX 를 이스케이프 없이 쓸 수 있다.
 * - 공통 들여쓰기를 제거한다 → 소스 코드에서 들여써도 코드 블록으로 오해되지 않는다.
 */
export function md(strings: TemplateStringsArray, ...values: unknown[]): string {
  const raw = String.raw({ raw: strings.raw }, ...values);
  const lines = raw.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
  const indent = Math.min(
    ...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)![0].length),
  );
  return lines.map((l) => l.slice(indent)).join('\n');
}
