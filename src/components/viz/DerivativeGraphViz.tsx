import { useMemo, useState } from 'react';
import type { DerivativeGraphExample, VizProps } from '../../types/visualization';
import { FUNCTIONS, derivativeOf } from '../../lib/functions';
import { sampleSegments, splitByPredicate } from '../../lib/sampling';
import { lineThrough } from '../../lib/geometry';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { Legend } from '../common/Legend';
import { ExampleTabs, initialTab } from '../common/ExampleTabs';
import { useI18n } from '../../i18n';

/** f 와 f′ 를 위아래로 놓고, 접점 a 를 움직이며 f′ 의 부호 ↔ f 의 증가·감소를 확인한다. */
export function DerivativeGraphViz({ info, options }: VizProps<'derivative-graph'>) {
  const { tr } = useI18n();
  const { examples, initialExampleId } = info.params;
  const [activeId, setActiveId] = useState(() => initialTab(examples, options.example, initialExampleId));
  const ex = examples.find((e) => e.id === activeId) ?? examples[0];
  return (
    <div className="space-y-4">
      <ExampleTabs items={examples} activeId={ex.id} onChange={setActiveId} ariaLabel={tr('도함수 예제')} />
      <Panel key={ex.id} ex={ex} />
    </div>
  );
}

function Panel({ ex }: { ex: DerivativeGraphExample }) {
  const { tr } = useI18n();
  const { f } = FUNCTIONS[ex.fn];
  const df = derivativeOf(ex.fn);
  const [a, setA] = useState(ex.a.initial);
  const { viewport } = ex;

  const fSegs = useMemo(() => sampleSegments(f, viewport.x, { samples: 500, yClip: 1e3 }), [f, viewport.x]);
  const split = useMemo(() => splitByPredicate(fSegs, ([px]) => df(px) > 0), [fSegs, df]);
  const dfSegs = useMemo(() => sampleSegments(df, viewport.x, { samples: 500, yClip: 1e3 }), [df, viewport.x]);

  const fa = f(a);
  const slope = df(a);
  const span = (viewport.x[1] - viewport.x[0]) * 0.18;
  const tangent = lineThrough(a, fa, slope, [a - span, a + span], viewport.y);
  const trend = slope > 1e-9 ? tr('증가') : slope < -1e-9 ? tr('감소') : tr('수평 (극값 후보)');
  const color = slope > 1e-9 ? 'fill-emerald-500' : slope < -1e-9 ? 'fill-rose-500' : 'fill-amber-500';

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600">
        <Tex>{`f(x) = ${ex.fnLatex},\\quad f'(x) = ${ex.dfLatex}`}</Tex>
      </p>

      <Plot viewport={viewport} height={250} ariaLabel={tr('원래 함수 f')}>
        {({ x, y, path, paths, inner }) => (
          <>
            <path d={paths(split.pass)} className="fill-none stroke-emerald-500" strokeWidth={3} />
            <path d={paths(split.fail)} className="fill-none stroke-rose-500" strokeWidth={3} />
            <path d={path(tangent)} className="fill-none stroke-slate-800" strokeWidth={2} />
            <line x1={x(a)} x2={x(a)} y1={inner.top} y2={inner.top + inner.height} className="stroke-slate-300" strokeDasharray="4 4" />
            <circle cx={x(a)} cy={y(fa)} r={5.5} className="fill-slate-900" />
            <text x={inner.left + 6} y={inner.top + 14} className="fill-slate-500 text-[11px]">f(x)</text>
          </>
        )}
      </Plot>

      <Plot viewport={{ x: viewport.x, y: ex.dfY }} height={200} ariaLabel={tr('도함수 f′')}>
        {({ x, y, path, paths, inner }) => (
          <>
            <path d={paths(dfSegs)} className="fill-none stroke-indigo-600" strokeWidth={2.5} />
            <line x1={x(a)} x2={x(a)} y1={inner.top} y2={inner.top + inner.height} className="stroke-slate-300" strokeDasharray="4 4" />
            {Number.isFinite(slope) && <path d={path([[a, 0], [a, slope]])} className="fill-none stroke-slate-400" />}
            <circle cx={x(a)} cy={y(Number.isFinite(slope) ? slope : 0)} r={5.5} className={color} />
            <text x={inner.left + 6} y={inner.top + 14} className="fill-slate-500 text-[11px]">f′(x)</text>
          </>
        )}
      </Plot>

      <Legend
        items={[
          { label: tr('f′ > 0 : f 증가'), swatch: 'bg-emerald-500' },
          { label: tr('f′ < 0 : f 감소'), swatch: 'bg-rose-500' },
          { label: tr('f′(x) 그래프'), swatch: 'bg-indigo-600' },
        ]}
      />

      <Slider label={<>{tr('접점')} <Tex>a</Tex></>} value={a} onChange={setA} min={ex.a.min} max={ex.a.max} step={ex.a.step} />

      <div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700 ring-1 ring-slate-200">
        <Tex>{`f'(${fmt(a, 2)})`}</Tex> = <span className="font-mono">{fmt(slope, 3)}</span> {tr('→ 이 점에서 f 는')} <b>{trend}</b>
      </div>
      <p className="text-sm text-slate-600">{ex.note}</p>
    </div>
  );
}
