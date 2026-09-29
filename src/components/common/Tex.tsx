import { useMemo } from 'react';
import katex from 'katex';

/** UI 곳곳(슬라이더 라벨, 판독값)에 쓰는 작은 KaTeX 렌더러 */
export function Tex({ children, display = false }: { children: string; display?: boolean }) {
  const html = useMemo(
    () => katex.renderToString(children, { displayMode: display, throwOnError: false }),
    [children, display],
  );
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
