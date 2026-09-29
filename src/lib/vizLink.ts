import { defaultUrlTransform } from 'react-markdown';
import type { VizLaunch } from '../types/visualization';

/** 본문 마크다운에서 시각화를 가리키는 링크 스킴: [라벨](viz:<vizId>?key=value) */
export const VIZ_SCHEME = 'viz:';

export function parseVizHref(href: string | undefined): VizLaunch | null {
  if (!href?.startsWith(VIZ_SCHEME)) return null;
  const [vizId, query = ''] = href.slice(VIZ_SCHEME.length).split('?');
  return { vizId, options: Object.fromEntries(new URLSearchParams(query)) };
}

/** react-markdown 은 기본적으로 모르는 스킴을 제거하므로 viz: 만 통과시킨다 */
export function vizAwareUrlTransform(url: string): string {
  return url.startsWith(VIZ_SCHEME) ? url : defaultUrlTransform(url);
}

export function extractVizLinks(markdown: string): VizLaunch[] {
  const links: VizLaunch[] = [];
  for (const m of markdown.matchAll(/\]\((viz:[^)\s]+)\)/g)) {
    const launch = parseVizHref(m[1]);
    if (launch) links.push(launch);
  }
  return links;
}
