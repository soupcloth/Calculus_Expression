import { useMemo, useState } from 'react';
import type { LimitInfinityExample, VizProps } from '../../types/visualization';
import { FUNCTIONS } from '../../lib/functions';
import { sampleSegments, splitByPredicate } from '../../lib/sampling';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { Legend, StatusBanner } from '../common/Legend';
import { ExampleTabs, initialTab } from '../common/ExampleTabs';
import { useI18n } from '../../i18n';

/** 표시 범위 안에서, 모든 x > N (또는 x < −N) 이 오차 안에 들어오는 가장 작은 N */
function minimalN(f: (x: number) => number, L: number, eps: number, ex: LimitInfinityExample): number {
  const steps = 4000;
  const span = ex.side === 'pos' ? ex.viewport.x[1] : -ex.viewport.x[0];
  for (let i = 0; i <= steps; i++) {
    const d = span * (1 - i / steps);
    const y = f(ex.side === 'pos' ? d : -d);
    if (Number.isFinite(y) && !(Math.abs(y - L) < eps)) return d;
  }
  return 0;
}

/**
 * 무한대에서의 극한 (Remark 1.5.2): ε 로 y 축 띠를 정하면 N 으로 x 축 "꼬리 영역" 을 정한다.
 * 꼬리 영역의 곡선이 전부 ε 띠 안에 있으면 초록, 벗어나면 빨강.
 */
export function LimitInfinityViz({ info, options }: VizProps<'limit-at-infinity'>) {
  const { tr } = useI18n();
  const { examples, initialExampleId } = info.params;
  const [activeId, setActiveId] = useState(() => initialTab(examples, options.example, initialExampleId));
  const ex = examples.find((e) => e.id === activeId) ?? examples[0];
  return (
    <div className="space-y-4">
      <ExampleTabs items={examples} activeId={ex.id} onChange={setActiveId} ariaLabel={tr('무한대 극한 예제')} />
      <LimitPanel key={ex.id} ex={ex} />
    </div>
  );
}

function LimitPanel({ ex }: { ex: LimitInfinityExample }) {
  const { tr } = useI18n();
  const { f } = FUNCTIONS[ex.fn];
  const { viewport, side } = ex;
  const [eps, setEps] = useState(ex.epsilon.initial);
  const [N, setN] = useState(ex.N.initial);
  const [autoN, setAutoN] = useState(false);
  const [freeL, setFreeL] = useState(0);

  const L = ex.L === 'free' ? freeL : ex.L === 'none' ? null : ex.L;
  const yClip = Math.max(Math.abs(viewport.y[0]), Math.abs(viewport.y[1])) * 3;

  const curve = useMemo(() => sampleSegments(f, viewport.x, { samples: 1200, yClip }), [f, viewport.x, yClip]);
  const bestN = useMemo(() => (L === null ? null : minimalN(f, L, eps, ex)), [f, L, eps, ex]);
  const n = autoN && bestN !== null ? bestN : N;
  const region: [number, number] = side === 'pos' ? [n, viewport.x[1]] : [viewport.x[0], -n];

  const tail = useMemo(() => {
    if (L === null) return null;
    const segs = sampleSegments(f, region, { samples: 1000, yClip });
    return splitByPredicate(segs, ([, y]) => Math.abs(y - L) < eps);
  }, [f, region[0], region[1], L, eps, yClip]);
  const holds = tail !== null && tail.fail.length === 0;

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        <Tex>{ex.fnLatex}</Tex>
        <span className="mx-2 text-slate-300">|</span>
        <Tex>{ex.limitLatex}</Tex>
      </p>

      <Plot viewport={viewport} ariaLabel={`${ex.label} ${tr('그래프')}`}>
        {({ x, y, inner, paths }) => (
          <>
            {L !== null && (
              <>
                <rect
                  x={inner.left}
                  width={inner.width}
                  y={y(L + eps)}
                  height={y(L - eps) - y(L + eps)}
                  className="fill-amber-300/25"
                />
                <g className="stroke-amber-500" strokeDasharray="5 4">
                  <line x1={inner.left} x2={inner.left + inner.width} y1={y(L + eps)} y2={y(L + eps)} />
                  <line x1={inner.left} x2={inner.left + inner.width} y1={y(L - eps)} y2={y(L - eps)} />
                </g>
                <line x1={inner.left} x2={inner.left + inner.width} y1={y(L)} y2={y(L)} className="stroke-amber-600" strokeWidth={1.2} />
                <rect
                  x={x(region[0])}
                  width={x(region[1]) - x(region[0])}
                  y={inner.top}
                  height={inner.height}
                  className="fill-sky-300/20"
                />
                <line x1={x(side === 'pos' ? n : -n)} x2={x(side === 'pos' ? n : -n)} y1={inner.top} y2={inner.top + inner.height} className="stroke-sky-500" strokeDasharray="5 4" />
                <text
                  x={x(side === 'pos' ? n : -n) + (side === 'pos' ? 4 : -4)}
                  y={inner.top + 12}
                  textAnchor={side === 'pos' ? 'start' : 'end'}
                  className="fill-sky-700 text-[11px] font-medium"
                >
                  {side === 'pos' ? `x > N = ${fmt(n, 2)}` : `x < −N = ${fmt(-n, 2)}`}
                </text>
              </>
            )}
            <path d={paths(curve)} className="fill-none stroke-slate-400" strokeWidth={1.5} />
            {tail && (
              <>
                <path d={paths(tail.pass)} className="fill-none stroke-emerald-500" strokeWidth={3.5} />
                <path d={paths(tail.fail)} className="fill-none stroke-rose-500" strokeWidth={3.5} />
              </>
            )}
          </>
        )}
      </Plot>

      {L !== null && (
        <Legend
          items={[
            { label: tr('ε 허용 띠'), swatch: 'bg-amber-300/60' },
            { label: tr('N 바깥 영역'), swatch: 'bg-sky-300/60' },
            { label: tr('ε 안에 들어온 f(x)'), swatch: 'bg-emerald-500' },
            { label: tr('ε 를 벗어난 f(x)'), swatch: 'bg-rose-500' },
          ]}
        />
      )}

      {L !== null ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Slider
              label={<>{tr('허용 오차')} <Tex>{'\\varepsilon'}</Tex></>}
              value={eps}
              onChange={setEps}
              min={ex.epsilon.min}
              max={ex.epsilon.max}
              step={ex.epsilon.step}
              accentClass="accent-amber-500"
            />
            <Slider
              label={<>{tr('기준선')} <Tex>N</Tex></>}
              value={n}
              onChange={setN}
              min={ex.N.min}
              max={ex.N.max}
              step={ex.N.step}
              disabled={autoN}
              accentClass="accent-sky-500"
            />
          </div>
          {ex.L === 'free' && (
            <Slider
              label={<>{tr('후보 극한값')} <Tex>L</Tex></>}
              value={freeL}
              onChange={setFreeL}
              min={-1.5}
              max={1.5}
              step={0.05}
              accentClass="accent-amber-600"
            />
          )}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={autoN} onChange={(e) => setAutoN(e.target.checked)} className="accent-sky-600" />
              {tr('가능한 가장 작은 N 자동 선택')}
            </label>
            <span className="font-mono">min N ≈ {fmt(bestN ?? 0, 2)}</span>
            <span className="text-xs text-slate-400">{tr('(그래프에 보이는 범위 기준)')}</span>
          </div>
          <StatusBanner ok={holds}>
            {holds ? (
              <>
                ✓ {side === 'pos' ? <Tex>{'x > N'}</Tex> : <Tex>{'x < -N'}</Tex>} {tr('인 모든 x 에서')}{' '}
                <Tex>{String.raw`|f(x)-L|<\varepsilon`}</Tex>{tr('. ε 를 더 줄여도 그에 맞는 N 을 찾을 수 있을까요?')}
              </>
            ) : ex.L === 'free' ? (
              <>{tr('✗ 어떤 L 을 골라도, N 을 아무리 키워도 곡선이 계속 ε 띠를 드나듭니다 — 극한이 없습니다 (DNE).')}</>
            ) : (
              <>{tr('✗ 기준선 바깥에 ε 띠를 벗어나는 점(빨간색)이 있습니다. N 을 키워보세요.')}</>
            )}
          </StatusBanner>
        </>
      ) : (
        <StatusBanner ok={false}>{tr('이 방향에서는 수렴하지 않고 발산합니다 — 따라서 이쪽으로는 수평점근선이 없습니다.')}</StatusBanner>
      )}

      <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700 ring-1 ring-slate-200">{ex.note}</p>
    </div>
  );
}
