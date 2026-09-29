import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';

const KINDS: Record<string, { icon: string; box: string; title: string }> = {
  note: { icon: '📝', box: 'border-sky-300 bg-sky-50/70', title: 'text-sky-900' },
  info: { icon: 'ℹ️', box: 'border-blue-300 bg-blue-50/70', title: 'text-blue-900' },
  tip: { icon: '💡', box: 'border-emerald-300 bg-emerald-50/70', title: 'text-emerald-900' },
  abstract: { icon: '🧭', box: 'border-teal-300 bg-teal-50/70', title: 'text-teal-900' },
  summary: { icon: '📌', box: 'border-indigo-300 bg-indigo-50/70', title: 'text-indigo-900' },
  question: { icon: '❓', box: 'border-amber-300 bg-amber-50/70', title: 'text-amber-900' },
  example: { icon: '🧪', box: 'border-violet-300 bg-violet-50/70', title: 'text-violet-900' },
  danger: { icon: '⚠️', box: 'border-rose-300 bg-rose-50/70', title: 'text-rose-900' },
  warning: { icon: '📢', box: 'border-amber-400 bg-amber-50', title: 'text-amber-900' },
};
const FALLBACK = KINDS.note;

const MARKER = /^\[!(\w+)\][+-]?[ \t]*/;

/**
 * Obsidian 콜아웃: `> [!kind] 제목` 으로 시작하는 blockquote 를 찾아 상자로 바꾼다.
 * 첫 문단의 첫 줄이 제목이고, 나머지는 그대로 본문으로 남는다.
 */
export function Blockquote({ children }: { children?: ReactNode }) {
  const nodes = Children.toArray(children);
  const firstIdx = nodes.findIndex((n) => isValidElement(n) && n.type === 'p');
  const first = nodes[firstIdx] as ReactElement<{ children?: ReactNode }> | undefined;
  const parts = first ? Children.toArray(first.props.children) : [];
  const lead = parts[0];

  const marker = typeof lead === 'string' ? lead.match(MARKER) : null;
  if (!first || typeof lead !== 'string' || !marker) return <blockquote>{children}</blockquote>;

  const kind = KINDS[marker[1].toLowerCase()] ?? FALLBACK;
  const afterMarker = lead.slice(marker[0].length);
  const nl = afterMarker.indexOf('\n');
  // 제목 = 마커 뒤 첫 줄. 줄바꿈이 없으면 첫 문자열 조각 전체 + 그 뒤 인라인 요소(수식 등)
  const titleParts: ReactNode[] = [];
  const bodyParts: ReactNode[] = [];
  if (nl >= 0) {
    titleParts.push(afterMarker.slice(0, nl));
    bodyParts.push(afterMarker.slice(nl + 1), ...parts.slice(1));
  } else {
    titleParts.push(afterMarker);
    let inBody = false;
    for (const p of parts.slice(1)) {
      if (!inBody && typeof p === 'string' && p.includes('\n')) {
        const k = p.indexOf('\n');
        titleParts.push(p.slice(0, k));
        bodyParts.push(p.slice(k + 1));
        inBody = true;
      } else (inBody ? bodyParts : titleParts).push(p);
    }
  }

  const rest = nodes.filter((_, i) => i !== firstIdx);
  const hasBodyStart = bodyParts.some((p) => (typeof p === 'string' ? p.trim() : true));

  return (
    <div className={`my-5rounded-xl border-l-4 px-4 py-3 ${kind.box}`}>
      <div className={`mb-1 flex items-start gap-2 font-semibold ${kind.title}`}>
        <span aria-hidden>{kind.icon}</span>
        <span>{titleParts}</span>
      </div>
      <div className="text-slate-800 [&>:first-child]:mt-0 [&>:last-child]:mb-0">
        {hasBodyStart && cloneElement(first, undefined, ...bodyParts)}
        {rest}
      </div>
    </div>
  );
}
