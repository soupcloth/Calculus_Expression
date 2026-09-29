import type { ReactNode } from 'react';
import type { VisualizationInfo, VizLaunch } from '../../types/visualization';

interface VizButtonProps {
  launch: VizLaunch;
  info: VisualizationInfo | undefined;
  onOpen: (launch: VizLaunch) => void;
  children: ReactNode;
}

/** 본문 흐름 안에 들어가는 [시각화 실행] 인라인 버튼 */
export function VizButton({ launch, info, onOpen, children }: VizButtonProps) {
  if (!info) {
    return (
      <span className="rounded bg-rose-50 px-1.5 py-0.5 text-sm text-rose-700 ring-1 ring-rose-200">
        알 수 없는 시각화: {launch.vizId}
      </span>
    );
  }
  return (
    <button
      type="button"
      onClick={() => onOpen(launch)}
      title={info.concept}
      className="not-prose mx-0.5 inline-flex translate-y-[-1px] items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 align-middle text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
    >
      <span aria-hidden className="text-[10px]">▶</span>
      {children}
    </button>
  );
}
