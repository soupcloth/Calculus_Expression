import { useMemo, useState } from 'react';
import type { DerivativeTestExample, VizProps } from '../../types/visualization';
import { CALC3 } from '../../lib/calculus3';
import { sampleSegments, splitByPredicate } from '../../lib/sampling';
import { lineThrough } from '../../lib/geometry';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { Legend } from '../common/Legend';
import { ExampleTabs, initialTab } from '../common/ExampleTabs';
import { useI18n } from '../../i18n';

/**
 * f, f′, f″ 를 위아래로 놓고 x 를 움직인다.
 * f′ 부호 → 증가/감소, f″ 부호 → 오목성, f′ = 0 인 점에서 1계·2계 판정법 비교.
 */
export function DerivativeTestViz({ info, options }: VizProps<'derivative-test'>) {
  const { tr } = useI18n();
  const { examples, initialExampleId } = info.params;
  const [activeId, setActiveId] = useState(() => initialTab(examples, options.example, initialExampleId));
  const ex = examples.find((e) => e.id === activeId) ?? examples[0];
  return (
    <div className="space-y-4">
      <ExampleTabs items={examples} activeId={ex.id} onChange={setActiveId} ariaLabel={tr('판정법 예제')} />
      <Panel key={ex.id} ex={ex} />
    </div>
  );
}

const EPS = 1e-9;

function Panel({ ex }: { ex: DerivativeTestExample }) {
  const { tr } = useI18n();
  const { f, df, ddf, latex } = CALC3[ex.fn];
  const [x0, setX0] = useState(ex.x.initial);
  const { viewport } = ex;

  const fSegs = useMemo(() => sampleSegments(f, viewport.x, { samples: 500 }), [f, viewport.x]);
  const byUp = useMemo(() => splitByPredicate(fSegs, ([px]) => ddf(px) > 0), [fSegs, ddf]);
  const dfSegs = useMemo(() => sampleSegments(df, viewport.x, { samples: 500 }), [df, viewport.x]);
  const ddfSegs = useMemo(() => sampleSegments(ddf, viewport.x, { samples: 500 }), [ddf, viewport.x]);

  const s1 = df(x0);
  const s2 = ddf(x0);
  const near = Math.abs(s1) < 1e-9;
  const tangent = lineThrough(x0, f(x0), s1, viewport.x, viewport.y);

  const trend = s1 > EPS ? tr('증가') : s1 < -EPS ? tr('감소') : tr('기울기 0');
  const curv = s2 > EPS ? 'concave up (∪)' : s2 < -EPS ? 'concave down (∩)' : tr('오목성이 바뀌는 자리');

  let verdict = '';
  if (near) {
    if (s2 > 1e-3) verdict = tr('f′ ≈ 0 이고 f″ > 0 → 2계 판정법: 지역 최솟값');
    else if (s2 < -1e-3) verdict = tr('f′ ≈ 0 이고 f″ < 0 → 2계 판정법: 지역 최댓값');
    else verdict = tr('f′ ≈ 0 이고 f″ ≈ 0 → 2계 판정법은 판정 불가! 1계 판정법(f′ 의 부호 변화)으로 돌아가야 합니다.');
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600">
        <Tex>{`f(x) = ${latex}`}</Tex>
      </p>

      <Plot viewport={viewport} height={240} ariaLabel={tr('함수 f: 오목성에 따라 색이 달라짐')}>
        {({ x, y, path, paths }) => (
          <>
            <path d={path(tangent)} className="fill-none stroke-slate-400" strokeDasharray="5 4" />
            <path d={paths(byUp.pass)} className="fill-none stroke-sky-600" strokeWidth={3} />
            <path d={paths(byUp.fail)} className="fill-none stroke-orange-500" strokeWidth={3} />
            <circle cx={x(x0)} cy={y(f(x0))} r={6} className="fill-slate-900 stroke-white" strokeWidth={1.5} />
          </>
        )}
      </Plot>
      <Legend
        items={[
          { label: <>{tr('f″ > 0 : concave up (접선보다 위)')}</>, swatch: 'bg-sky-600' },
          { label: <>{tr('f″ < 0 : concave down (접선보다 아래)')}</>, swatch: 'bg-orange-500' },
        ]}
      />

      <div className="grid gap-3 md:grid-cols-2">
        <Plot viewport={{ x: viewport.x, y: ex.dfY }} height={200} ariaLabel={tr('1계 도함수 f′')}>
          {({ x, y, path, paths, inner }) => (
            <>
              <path d={paths(dfSegs)} className="fill-none stroke-emerald-600" strokeWidth={2.4} />
              <circle cx={x(x0)} cy={y(s1)} r={5.5} className={s1 >= 0 ? 'fill-emerald-600' : 'fill-rose-600'} />
              <path d={path([[x0, ex.dfY[0]], [x0, ex.dfY[1]]])} className="fill-none stroke-amber-400" strokeDasharray="3 3" />
              <text x={inner.left + 6} y={inner.top + 14} className="fill-slate-500 text-[11px]">f′(x)</text>
            </>
          )}
        </Plot>
        <Plot viewport={{ x: viewport.x, y: ex.ddfY }} height={200} ariaLabel={tr('2계 도함수 f″')}>
          {({ x, y, path, paths, inner }) => (
            <>
              <path d={paths(ddfSegs)} className="fill-none stroke-violet-600" strokeWidth={2.4} />
              <circle cx={x(x0)} cy={y(s2)} r={5.5} className={s2 >= 0 ? 'fill-sky-600' : 'fill-orange-500'} />
              <path d={path([[x0, ex.ddfY[0]], [x0, ex.ddfY[1]]])} className="fill-none stroke-amber-400" strokeDasharray="3 3" />
              <text x={inner.left + 6} y={inner.top + 14} className="fill-slate-500 text-[11px]">f″(x)</text>
            </>
          )}
        </Plot>
      </div>

      <Slider label={<>{tr('점')} <Tex>x</Tex></>} value={x0} onChange={setX0} min={ex.x.min} max={ex.x.max} step={ex.x.step} />

      <div className="grid gap-2 text-sm sm:grid-cols-3">
        <div className="rounded-lg bg-emerald-50 p-2 ring-1 ring-emerald-200">
          <Tex>{"f'(x)"}</Tex> = <span className="font-mono">{fmt(s1, 3)}</span> → <strong>{trend}</strong>
        </div>
        <div className="rounded-lg bg-violet-50 p-2 ring-1 ring-violet-200 sm:col-span-2">
          <Tex>{"f''(x)"}</Tex> = <span className="font-mono">{fmt(s2, 3)}</span> → <strong>{curv}</strong>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-slate-600">{tr('f′ = 0 인 점으로 이동:')}</span>
        {ex.critical.map((c) => (
          <button key={c} type="button" onClick={() => setX0(c)} className="rounded-lg bg-white px-3 py-1 ring-1 ring-slate-200 hover:bg-slate-50">
            x = {c}
          </button>
        ))}
      </div>
      {verdict && <p className="rounded-lg bg-amber-50 p-2 text-sm text-amber-900 ring-1 ring-amber-200">{verdict}</p>}
      <p className="text-sm text-slate-500">{ex.note}</p>
    </div>
  );
}
