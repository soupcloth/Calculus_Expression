import { useMemo } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import type { VisualizationInfo, VizLaunch } from '../../types/visualization';
import { parseVizHref, vizAwareUrlTransform } from '../../lib/vizLink';
import { VizButton } from './VizButton';
import { Blockquote } from './Callout';
import { PythonRunner } from '../common/PythonRunner';

type HastNode = { type: string; tagName?: string; value?: string; properties?: { className?: unknown }; children?: HastNode[] };
const hastText = (n: HastNode): string => (n.type === 'text' ? (n.value ?? '') : (n.children ?? []).map(hastText).join(''));

interface LectureMarkdownProps {
  markdown: string;
  visualizations: Record<string, VisualizationInfo>;
  onOpenViz: (launch: VizLaunch) => void;
}

/**
 * 강의 마크다운 렌더러 (GFM 표 + KaTeX 수식).
 * `[라벨](viz:<vizId>)` 링크는 일반 링크 대신 시각화 실행 버튼으로 바뀐다.
 */
export function LectureMarkdown({ markdown, visualizations, onOpenViz }: LectureMarkdownProps) {
  const components = useMemo<Components>(
    () => ({
      blockquote: Blockquote,
      // ```python 코드 블록은 그 자리에서 수정·실행 가능한 코드 칸으로 바꾼다
      pre({ node, children, ...rest }) {
        const code = (node as HastNode | undefined)?.children?.[0];
        const cls = Array.isArray(code?.properties?.className) ? (code!.properties!.className as string[]) : [];
        if (code?.tagName === 'code' && cls.includes('language-python')) {
          return <PythonRunner initialCode={hastText(code).replace(/\n$/, '')} />;
        }
        return <pre {...rest}>{children}</pre>;
      },
      a({ href, children, node: _node, ...rest }) {
        const launch = parseVizHref(href);
        if (launch) {
          return (
            <VizButton launch={launch} info={visualizations[launch.vizId]} onOpen={onOpenViz}>
              {children}
            </VizButton>
          );
        }
        return (
          <a href={href} target="_blank" rel="noreferrer" {...rest}>
            {children}
          </a>
        );
      },
    }),
    [visualizations, onOpenViz],
  );

  return (
    <div className="prose prose-slate max-w-none prose-headings:font-semibold prose-h3:text-lg prose-blockquote:not-italic prose-table:text-sm">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeRaw, rehypeKatex]}
        urlTransform={vizAwareUrlTransform}
        components={components}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
