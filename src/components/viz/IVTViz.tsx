import { useMemo, useRef, useState } from 'react';
import type { VizProps } from '../../types/visualization';
import { FUNCTIONS } from '../../lib/functions';
import { sampleSegments, type Pt } from '../../lib/sampling';
import { bisect, crossings } from '../../lib/numeric';
import { fmt } from '../../lib/format';
import { usePlayback } from '../../hooks/usePlayback';
import { Plot, type PlotPointerKind } from './Plot';
import { PlaybackBar } from '../common/PlaybackBar';
import { Tex } from '../common/Tex';
import { StatusBanner } from '../common/Legend';
import { useI18n } from '../../i18n';

type Mode = 'animate' | 'draw';
type DrawState = 'idle' | 'drawing' | 'lifted' | 'done';

/**
 * 중간값 정리: f(a) < C < f(b) 인 두 끝점을 펜을 떼지 않고 잇는 한, 곡선은 반드시 y = C 를 지난다.
 * - animate: 실제 f 를 펜이 그려 나가다 근을 지나는 순간을 표시
 * - draw: 사용자가 직접 아무 곡선이나 그려서 교차를 피할 수 없음을 체험
 */
export function IVTViz({ info }: VizProps<'ivt'>) {
  const { tr } = useI18n();
  const { fn, interval, target, durationMs, viewport, endpointLabels, xTicks } = info.params;
  const [lo, hi] = interval;
  const { f, latex } = FUNCTIONS[fn];
  const fLo = f(lo);
  const fHi = f(hi);
  const root = useMemo(() => bisect(f, lo, hi, target), [f, lo, hi, target]);

  const [mode, setMode] = useState<Mode>('animate');

  // ── animate ──
  const pb = usePlayback(durationMs);
  const xPen = lo + pb.t * (hi - lo);
  const drawn = useMemo(() => (xPen > lo ? sampleSegments(f, [lo, xPen], { samples: 300 }) : []), [f, lo, xPen]);
  const crossed = root !== null && xPen >= root;

  // ── draw ──
  const [stroke, setStroke] = useState<Pt[]>([]);
  const strokeRef = useRef(stroke);
  strokeRef.current = stroke;
  const [drawState, setDrawState] = useState<DrawState>('idle');
  const [showTrue, setShowTrue] = useState(false);
  const tolX = (viewport.x[1] - viewport.x[0]) * 0.05;
  const tolY = (viewport.y[1] - viewport.y[0]) * 0.07;
  const userCrossings = useMemo(() => crossings(stroke, target), [stroke, target]);
  const trueCurve = useMemo(() => sampleSegments(f, interval, { samples: 300 }), [f, interval]);

  const onPointer = (kind: PlotPointerKind, p: { x: number; y: number }) => {
    if (kind === 'down') {
      const nearStart = Math.abs(p.x - lo) < tolX && Math.abs(p.y - fLo) < tolY;
      setStroke(nearStart ? [[lo, fLo]] : []);
      setDrawState(nearStart ? 'drawing' : 'idle');
      return;
    }
    if (drawState !== 'drawing') return;
    if (kind === 'move') {
      // x 가 증가하는 방향으로만 기록 → 함수의 그래프가 되도록
      setStroke((prev) => (p.x <= prev[prev.length - 1][0] ? prev : [...prev, [Math.min(p.x, hi), p.y]]));
      return;
    }
    const last = strokeRef.current[strokeRef.current.length - 1];
    if (last && hi - last[0] < tolX && Math.abs(last[1] - fHi) < tolY) {
      setStroke([...strokeRef.current, [hi, fHi]]);
      setDrawState('done');
    } else {
      setDrawState('lifted');
    }
  };

  const tabClass = (m: Mode) =>
    `rounded-md px-3 py-1 text-sm ${mode === m ? 'bg-white shadow-sm text-slate-900' : 'text-slate-600 hover:text-slate-900'}`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-slate-600">
          <Tex>{String.raw`f(x) = ${latex},\quad x \in [${fmt(lo)}, ${fmt(hi)}]`}</Tex>
        </p>
        <div className="inline-flex rounded-lg bg-slate-100 p-1" role="tablist" aria-label={tr('보기 모드')}>
          <button type="button" role="tab" aria-selected={mode === 'animate'} className={tabClass('animate')} onClick={() => setMode('animate')}>
            {tr('드로잉 애니메이션')}
          </button>
          <button type="button" role="tab" aria-selected={mode === 'draw'} className={tabClass('draw')} onClick={() => setMode('draw')}>
            {tr('직접 그려보기')}
          </button>
        </div>
      </div>

      <Plot
        viewport={viewport}
        xTicks={xTicks}
        ariaLabel={tr('중간값 정리 그래프')}
        onPlotPointer={mode === 'draw' ? onPointer : undefined}
      >
        {({ x, y, inner, path, paths }) => (
          <>
            {/* y > C / y < C 영역 */}
            <rect x={inner.left} width={inner.width} y={inner.top} height={y(target) - inner.top} className="fill-emerald-300/10" />
            <rect x={inner.left} width={inner.width} y={y(target)} height={inner.top + inner.height - y(target)} className="fill-rose-300/10" />
            <line x1={inner.left} x2={inner.left + inner.width} y1={y(target)} y2={y(target)} className="stroke-slate-700" strokeWidth={1.5} />
            <text x={inner.left + inner.width - 6} y={y(target) - 6} textAnchor="end" className="fill-slate-700 text-[11px] font-medium">
              y = {target}
            </text>

            {mode === 'animate' ? (
              <>
                <path d={paths(drawn)} className="fill-none stroke-indigo-600" strokeWidth={2.5} strokeLinecap="round" />
                {pb.t > 0 && (
                  <g transform={`translate(${x(xPen)}, ${y(f(xPen))})`}>
                    <circle r={6} className="fill-indigo-600" />
                    <text x={6} y={-8} className="text-[16px]">✎</text>
                  </g>
                )}
                {crossed && root !== null && (
                  <>
                    <line x1={x(root)} x2={x(root)} y1={y(target)} y2={inner.top + inner.height} className="stroke-amber-500" strokeDasharray="4 3" />
                    <circle cx={x(root)} cy={y(target)} r={9} className="fill-amber-400/30 stroke-amber-500" strokeWidth={2} />
                    <text x={x(root)} y={y(target) + 24} textAnchor="middle" className="fill-amber-700 text-[12px] font-semibold">
                      x₀ ≈ {fmt(root, 4)}
                    </text>
                  </>
                )}
              </>
            ) : (
              <>
                {showTrue && <path d={paths(trueCurve)} className="fill-none stroke-slate-300" strokeWidth={2} strokeDasharray="5 4" />}
                <path d={path(stroke)} className="fill-none stroke-indigo-600" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
                {userCrossings.map((cx, i) => (
                  <circle key={i} cx={x(cx)} cy={y(target)} r={7} className="fill-amber-400/40 stroke-amber-500" strokeWidth={2} />
                ))}
                {drawState === 'idle' && (
                  <circle cx={x(lo)} cy={y(fLo)} r={14} className="animate-pulse fill-rose-400/30 stroke-rose-500" />
                )}
              </>
            )}

            {/* 양 끝점 */}
            <circle cx={x(lo)} cy={y(fLo)} r={5.5} className="fill-rose-500" />
            <circle cx={x(hi)} cy={y(fHi)} r={5.5} className="fill-emerald-500" />
            <text x={x(lo) + 9} y={y(fLo) + 4} className="fill-rose-700 text-[11px] font-medium">
              f(a) {'<'} {target}
            </text>
            <text x={x(hi) - 9} y={y(fHi) - 9} textAnchor="end" className="fill-emerald-700 text-[11px] font-medium">
              f(b) {'>'} {target}
            </text>
          </>
        )}
      </Plot>

      {mode === 'animate' ? (
        <>
          <PlaybackBar pb={pb} />
          <StatusBanner ok={crossed}>
            {crossed && root !== null ? (
              <>
                {tr('펜이 y =')} {target} {tr('을 지났습니다:')} <Tex>{String.raw`f(x_0) = ${target},\ x_0 \approx ${fmt(root, 4)}`}</Tex>
              </>
            ) : (
              <>{tr('음수 영역에서 출발한 펜은 양수인 끝점에 닿기 전에 반드시 y =')} {target} {tr('을 지나야 합니다…')}</>
            )}
          </StatusBanner>
        </>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={showTrue} onChange={(e) => setShowTrue(e.target.checked)} className="accent-indigo-600" />
              {tr('실제 f(x) 겹쳐 보기')}
            </label>
            <button
              type="button"
              onClick={() => {
                setStroke([]);
                setDrawState('idle');
              }}
              className="rounded-lg px-2 py-1 text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
            >
              {tr('지우기')}
            </button>
          </div>
          <StatusBanner ok={drawState !== 'lifted'}>
            {drawState === 'idle' && tr('빨간 끝점에서 시작해, 펜을 떼지 말고 초록 끝점까지 아무 곡선이나 그려보세요.')}
            {drawState === 'drawing' && tr('그리는 중… 지금까지 y = {t} 과 {n}번 교차', { t: target, n: userCrossings.length })}
            {drawState === 'lifted' && tr('펜을 뗐어요! 곡선이 끊기면(불연속) 교차 없이도 건너뛸 수 있습니다. 다시 시도해보세요.')}
            {drawState === 'done' &&
              tr('완성! 어떤 모양으로 그려도 y = {t} 과 {n}번 (적어도 한 번) 만났습니다. 이것이 IVT 입니다.', { t: target, n: userCrossings.length })}
          </StatusBanner>
        </>
      )}

      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div className="rounded-lg bg-rose-50 p-2 ring-1 ring-rose-200">
          <Tex>{endpointLabels[0]}</Tex>
        </div>
        <div className="rounded-lg bg-emerald-50 p-2 ring-1 ring-emerald-200">
          <Tex>{endpointLabels[1]}</Tex>
        </div>
      </div>
    </div>
  );
}
