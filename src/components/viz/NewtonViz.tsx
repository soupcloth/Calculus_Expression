import { useMemo, useState } from 'react';
import type { NewtonExample, VizProps } from '../../types/visualization';
import { CALC3 } from '../../lib/calculus3';
import { sampleSegments } from '../../lib/sampling';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { Legend } from '../common/Legend';
import { ExampleTabs, initialTab } from '../common/ExampleTabs';
import { useI18n } from '../../i18n';

/** 뉴턴의 방법: 접선이 x 축과 만나는 점을 다음 추정값으로 삼아 반복한다. 실패하는 경우도 보여 준다. */
export function NewtonViz({ info, options }: VizProps<'newton'>) {
  const { tr } = useI18n();
  const { examples, initialExampleId } = info.params;
  const [activeId, setActiveId] = useState(() => initialTab(examples, options.example, initialExampleId));
  const ex = examples.find((e) => e.id === activeId) ?? examples[0];
  return (
    <div className="space-y-4">
      <ExampleTabs items={examples} activeId={ex.id} onChange={setActiveId} ariaLabel={tr('뉴턴의 방법 예제')} />
      <Panel key={ex.id} ex={ex} />
    </div>
  );
}

function Panel({ ex }: { ex: NewtonExample }) {
  const { tr } = useI18n();
  const { f, df, latex } = CALC3[ex.fn];
  const [x0, setX0] = useState(ex.x0.initial);
  const [k, setK] = useState(0);
  const { viewport } = ex;

  const curve = useMemo(() => sampleSegments(f, viewport.x, { samples: 600, yClip: 1e3 }), [f, viewport.x]);

  // x_0 … x_n 과 중간에 멈춘 이유
  const { xs, stopped } = useMemo(() => {
    const out = [x0];
    let why: string | null = null;
    for (let i = 0; i < ex.maxSteps; i++) {
      const cur = out[out.length - 1];
      const d = df(cur);
      if (d === 0 || !Number.isFinite(d)) {
        why = tr('x{i} 에서 f′ = 0 (또는 정의 안 됨) → 분모가 0 이라 다음 값을 만들 수 없습니다.', { i });
        break;
      }
      const nxt = cur - f(cur) / d;
      if (!Number.isFinite(nxt) || Math.abs(nxt) > 1e6) {
        why = tr('값이 너무 커져서 더 이상 의미가 없습니다 (발산).');
        break;
      }
      out.push(nxt);
    }
    return { xs: out, stopped: why };
  }, [x0, ex.maxSteps, f, df, tr]);

  const last = Math.min(k, xs.length - 1);
  const cur = xs[last];
  const next = xs[last + 1];
  const reachedEnd = last >= xs.length - 1;
  const inView = (v: number) => v >= viewport.x[0] && v <= viewport.x[1];

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600">
        <Tex>{`f(x) = ${latex},\\qquad x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}`}</Tex>
      </p>

      <Plot viewport={viewport} ariaLabel={tr('뉴턴의 방법: 접선을 따라 x 축으로 내려오는 과정')}>
        {({ x, y, path, paths }) => (
          <>
            <path d={paths(curve)} className="fill-none stroke-slate-600" strokeWidth={2.2} />
            {xs.slice(0, last + 1).map((v, i) => (
              <g key={i}>
                {inView(v) && <circle cx={x(v)} cy={y(0)} r={i === last ? 6 : 4} className={i === last ? 'fill-amber-500' : 'fill-slate-400'} />}
                {inView(v) && i === last && <text x={x(v)} y={y(0) + 18} textAnchor="middle" className="fill-slate-700 text-[11px] font-medium">x{i}</text>}
              </g>
            ))}
            {inView(cur) && (
              <path d={path([[cur, 0], [cur, f(cur)]])} className="fill-none stroke-slate-400" strokeDasharray="3 3" />
            )}
            {next !== undefined && (
              <>
                <path d={path([[cur, f(cur)], [next, 0]])} className="fill-none stroke-violet-600" strokeWidth={2.2} />
                {inView(next) && <circle cx={x(next)} cy={y(0)} r={5} className="fill-violet-600" />}
              </>
            )}
            {inView(cur) && <circle cx={x(cur)} cy={y(f(cur))} r={5} className="fill-slate-900" />}
          </>
        )}
      </Plot>

      <Legend
        items={[
          { label: <>{tr('현재 추정값')} <Tex>{String.raw`(x_n,\, f(x_n))`}</Tex></>, swatch: 'bg-slate-900' },
          { label: <>{tr('접선 → x 축과의 교점')} <Tex>{String.raw`x_{n+1}`}</Tex></>, swatch: 'bg-violet-600' },
        ]}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Slider
          label={<>{tr('시작점')} <Tex>{String.raw`x_0`}</Tex></>}
          value={x0}
          onChange={(v) => {
            setX0(v);
            setK(0);
          }}
          min={ex.x0.min}
          max={ex.x0.max}
          step={ex.x0.step}
        />
        <div className="flex items-end gap-2">
          <button type="button" onClick={() => setK(Math.max(0, last - 1))} disabled={last === 0} className="rounded-lg bg-white px-3 py-1.5 text-sm ring-1 ring-slate-200 hover:bg-slate-50 disabled:opacity-40">
            {tr('← 이전')}
          </button>
          <button type="button" onClick={() => setK(last + 1)} disabled={reachedEnd} className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-40">
            {tr('다음 단계 →')}
          </button>
          <button type="button" onClick={() => setK(xs.length - 1)} className="rounded-lg bg-white px-3 py-1.5 text-sm ring-1 ring-slate-200 hover:bg-slate-50">
            {tr('끝까지')}
          </button>
          <button type="button" onClick={() => setK(0)} className="rounded-lg px-2 py-1.5 text-sm text-slate-600 hover:bg-slate-100">
            {tr('처음으로')}
          </button>
        </div>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-500">
            <th className="py-1 font-medium">n</th>
            <th className="py-1 font-medium"><Tex>{String.raw`x_n`}</Tex></th>
            <th className="py-1 font-medium"><Tex>{String.raw`f(x_n)`}</Tex></th>
          </tr>
        </thead>
        <tbody>
          {xs.slice(0, last + 1).map((v, i) => (
            <tr key={i} className="border-t border-slate-200">
              <td className="py-1">{i}</td>
              <td className="py-1 font-mono">{fmt(v, 6)}</td>
              <td className="py-1 font-mono">{fmt(f(v), 6)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {reachedEnd && stopped && <p className="rounded-lg bg-rose-50 p-2 text-sm text-rose-800 ring-1 ring-rose-200">{stopped}</p>}
      {reachedEnd && !stopped && last >= 2 && Math.abs(xs[last] - xs[last - 1]) < 5e-7 && (
        <p className="rounded-lg bg-emerald-50 p-2 text-sm text-emerald-800 ring-1 ring-emerald-200">
          {tr('연속한 두 값이 소수점 6자리까지 같아졌습니다. 수렴했다고 볼 수 있어요:')} <span className="font-mono">{fmt(xs[last], 6)}</span>
        </p>
      )}
      <p className="text-sm text-slate-500">{ex.note}</p>
    </div>
  );
}
