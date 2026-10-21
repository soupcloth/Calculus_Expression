import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import type { VisualizationInfo, VizLaunch } from '../../types/visualization';
import { clamp } from '../../lib/numeric';
import { VizRenderer } from '../viz/VizRenderer';
import { useI18n } from '../../i18n';
import { translateDeep } from '../../i18nEn';

type OverlayMode = 'floating' | 'docked';

interface VizOverlayProps {
  launch: VizLaunch | null;
  info: VisualizationInfo | null;
  onClose: () => void;
}

/**
 * 시각화 캔버스를 담는 오버레이.
 * - floating: 반투명 배경 위에 뜨는 드래그 가능한 창 (헤더를 잡고 이동)
 * - docked:  오른쪽에서 밀려 나오는 슬라이드 패널 (본문을 계속 읽을 수 있음)
 */
export function VizOverlay({ launch, info: infoKo, onClose }: VizOverlayProps) {
  const { t, lang } = useI18n();
  const info = useMemo(() => (infoKo && lang === 'en' ? translateDeep(infoKo) : infoKo), [infoKo, lang]);
  const [mode, setMode] = useState<OverlayMode>('floating');
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null); // null = 화면 중앙
  const panelRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ dx: number; dy: number; w: number } | null>(null);

  // 새 시각화를 열면 다시 중앙에서 시작
  useEffect(() => setPos(null), [launch?.vizId]);

  useEffect(() => {
    if (!launch) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [launch, onClose]);

  if (!launch) return null;

  const startDrag = (e: PointerEvent<HTMLElement>) => {
    if (mode !== 'floating' || (e.target as HTMLElement).closest('button') || !panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    dragRef.current = { dx: e.clientX - rect.left, dy: e.clientY - rect.top, w: rect.width };
    e.currentTarget.setPointerCapture(e.pointerId);
    setPos({ x: rect.left, y: rect.top });
  };
  const onDrag = (e: PointerEvent<HTMLElement>) => {
    const d = dragRef.current;
    if (!d) return;
    // 헤더가 항상 화면 안에 조금은 남아 있도록 제한
    setPos({
      x: clamp(e.clientX - d.dx, 120 - d.w, window.innerWidth - 120),
      y: clamp(e.clientY - d.dy, 0, window.innerHeight - 48),
    });
  };
  const endDrag = () => {
    dragRef.current = null;
  };

  const floatingStyle: CSSProperties = pos
    ? { left: pos.x, top: pos.y }
    : { left: '50%', top: '50%', transform: 'translate(-50%, -50%)' };

  const titleId = `viz-title-${launch.vizId}`;

  return (
    <>
      {mode === 'floating' && (
        <div className="fixed inset-0 z-40 animate-fade-in bg-slate-900/30 backdrop-blur-[2px]" onClick={onClose} aria-hidden />
      )}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal={mode === 'floating'}
        aria-labelledby={titleId}
        style={mode === 'floating' ? floatingStyle : undefined}
        className={
          mode === 'floating'
            ? 'fixed z-50 flex max-h-[calc(100vh-2rem)] w-[min(760px,calc(100vw-2rem))] animate-fade-in flex-col overflow-hidden rounded-2xl bg-white/95 shadow-2xl ring-1 ring-slate-900/10 backdrop-blur'
            : 'fixed inset-y-0 right-0 z-50 flex w-full animate-slide-in flex-col bg-white/95 shadow-2xl ring-1 ring-slate-900/10 backdrop-blur sm:w-[560px]'
        }
      >
        <header
          onPointerDown={startDrag}
          onPointerMove={onDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className={`flex items-start gap-3 border-b border-slate-200 px-5 py-3 ${
            mode === 'floating' ? 'cursor-grab touch-none active:cursor-grabbing' : ''
          }`}
        >
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="truncate font-semibold text-slate-900">
              {info?.title ?? t('viz.notFound')}
            </h2>
            {info && (
              <p className="truncate text-xs text-slate-500">
                {info.concept}
                {info.source && ` · ${info.source}`}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setMode(mode === 'floating' ? 'docked' : 'floating')}
            className="rounded-md px-2 py-1 text-xs text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
          >
            {mode === 'floating' ? t('viz.dock') : t('viz.float')}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('viz.close')}
            className="rounded-md px-2 py-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            ✕
          </button>
        </header>

        <div className="overflow-y-auto px-5 py-4">
          {info ? (
            <VizRenderer key={`${launch.vizId}?${JSON.stringify(launch.options)}`} info={info} options={launch.options} />
          ) : (
            <p className="text-sm text-rose-700">{t('viz.idMissing', { id: launch.vizId })}</p>
          )}
        </div>
      </div>
    </>
  );
}
