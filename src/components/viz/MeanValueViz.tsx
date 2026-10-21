import { useMemo, useState } from 'react';
import type { MeanValueExample, VizProps } from '../../types/visualization';
import { CALC3 } from '../../lib/calculus3';
import { sampleSegments } from '../../lib/sampling';
import { lineThrough } from '../../lib/geometry';
import { bisect } from '../../lib/numeric';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { Legend } from '../common/Legend';
import { ExampleTabs, initialTab } from '../common/ExampleTabs';
import { useI18n } from '../../i18n';

/** 롤의 정리 · 평균값 정리: 할선과 평행한 접선이 생기는 점 c 를 찾아서 보여 준다. */
export function MeanValueViz({ info, options }: VizProps<'mean-value'>) {
  const { tr } = useI18n();
  const { examples, initialExampleId } = info.params;
  const [activeId, setActiveId] = useState(() => initialTab(examples, options.example, initialExampleId));
  const ex = examples.find((e) => e.id === activeId) ?? examples[0];
  return (
    <div className="space-y-4">
      <ExampleTabs items={examples} activeId={ex.id} onChange={setActiveId} ariaLabel={tr('평균값 정리 예제')} />
      <Panel key={ex.id} ex={ex} startRolle={options.mode === 'rolle'} />
    </div>
  );
}

function Panel({ ex, startRolle }: { ex: MeanValueExample; startRolle: boolean }) {
  const { tr } = useI18n();
  const { f, df, latex } = CALC3[ex.fn];
  const [a, setA] = useState(startRolle ? ex.rolle[0] : ex.a.initial);
  const [b, setB] = useState(startRolle ? ex.rolle[1] : ex.b.initial);
  const { viewport } = ex;

  const curve = useMemo(() => sampleSegments(f, viewport.x, { samples: 500, yClip: 1e3 }), [f, viewport.x]);
  const lo = Math.min(a, b - 0.05);
  const hi = b;
  const m = (f(hi) - f(lo)) / (hi - lo);
  const cs = useMemo(() => {
    const g = (x: number) => df(x) - m;
    const out: number[] = [];
    const n = 400;
    let prev = lo;
    for (let i = 1; i <= n; i++) {
      const cur = lo + ((hi - lo) * i) / n;
      const r = bisect(g, prev, cur);
      if (r !== null && r > lo + 1e-6 && r < hi - 1e-6 && !out.some((c) => Math.abs(c - r) < 1e-4)) out.push(r);
      prev = cur;
    }
    return out;
  }, [df, m, lo, hi]);

  const isRolle = Math.abs(f(lo) - f(hi)) < 1e-6;
  const secant = lineThrough(lo, f(lo), m, viewport.x, viewport.y);

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600">
        <Tex>{`f(x) = ${latex}`}</Tex>
      </p>

      <Plot viewport={viewport} ariaLabel={tr('평균값 정리: 할선과 평행한 접선')}>
        {({ x, y, path, paths }) => (
          <>
            <rect x={x(lo)} y={y(viewport.y[1])} width={Math.max(0, x(hi) - x(lo))} height={y(viewport.y[0]) - y(viewport.y[1])} className="fill-indigo-50/60" />
            <path d={paths(curve)} className="fill-none stroke-slate-600" strokeWidth={2.2} />
            <path d={path(secant)} className="fill-none stroke-violet-600" strokeWidth={2.2} />
            {cs.map((c) => (
              <g key={c}>
                <path d={path(lineThrough(c, f(c), m, viewport.x, viewport.y))} className="fill-none stroke-amber-500" strokeWidth={2} strokeDasharray="6 4" />
                <circle cx={x(c)} cy={y(f(c))} r={5.5} className="fill-amber-500 stroke-white" strokeWidth={1.5} />
              </g>
            ))}
            <circle cx={x(lo)} cy={y(f(lo))} r={5} className="fill-violet-600" />
            <circle cx={x(hi)} cy={y(f(hi))} r={5} className="fill-violet-600" />
          </>
        )}
      </Plot>

      <Legend
        items={[
          { label: <>{tr('할선 (기울기 = 평균 변화율)')}</>, swatch: 'bg-violet-600' },
          { label: <>{tr('접선이 할선과 평행한 점')} <Tex>c</Tex></>, swatch: 'bg-amber-500' },
        ]}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label={<>{tr('왼쪽 끝')} <Tex>a</Tex></>} value={a} onChange={setA} min={ex.a.min} max={ex.a.max} step={ex.a.step} />
        <Slider label={<>{tr('오른쪽 끝')} <Tex>b</Tex></>} value={b} onChange={setB} min={ex.b.min} max={ex.b.max} step={ex.b.step} />
      </div>
      <button
        type="button"
        onClick={() => {
          setA(ex.rolle[0]);
          setB(ex.rolle[1]);
        }}
        className="rounded-lg bg-white px-3 py-1.5 text-sm ring-1 ring-slate-200 hover:bg-slate-50"
      >
        {tr('롤의 정리 상황으로 맞추기 (f(a) = f(b))')}
      </button>

      <div className="grid gap-2 text-sm sm:grid-cols-3">
        <div className="rounded-lg bg-violet-50 p-2 ring-1 ring-violet-200">
          <Tex>{String.raw`\frac{f(b)-f(a)}{b-a}`}</Tex> = <span className="font-mono">{fmt(m, 4)}</span>
        </div>
        <div className="rounded-lg bg-amber-50 p-2 ring-1 ring-amber-200 sm:col-span-2">
          {cs.length ? (
            <>
              <Tex>{"f'(c)"}</Tex> {tr('= 평균 변화율인')} <Tex>c</Tex> :{' '}
              <span className="font-mono">{cs.map((c) => fmt(c, 3)).join(', ')}</span>
            </>
          ) : (
            <>{tr('(a, b) 안에서 찾지 못했습니다.')}</>
          )}
        </div>
      </div>
      <p className="text-sm text-slate-700">
        {isRolle ? (
          <>
            <strong>{tr('롤의 정리 상황')}</strong>: <Tex>{String.raw`f(a) = f(b)`}</Tex> {tr('이므로 평균 변화율이 0 이고, 접선이')} <strong>{tr('수평')}</strong>{tr('인 점 c 가 반드시 있습니다.')}
          </>
        ) : (
          <>
            {tr('연속이고 미분가능하므로 평균값 정리가 보장하는')} <Tex>c</Tex> {tr('가 존재합니다. 구간을 움직이며 접선이 항상 할선과 평행해지는 점을 확인하세요.')}
          </>
        )}
      </p>
      <p className="text-sm text-slate-500">{ex.note}</p>
    </div>
  );
}
