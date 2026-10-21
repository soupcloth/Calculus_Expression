import { useMemo, useState } from 'react';
import type { RiemannExample, VizProps } from '../../types/visualization';
import { RIEMANN } from '../../lib/calculus3';
import { sampleSegments } from '../../lib/sampling';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { Legend } from '../common/Legend';
import { ExampleTabs, initialTab } from '../common/ExampleTabs';
import { useI18n } from '../../i18n';

type Mode = 'right' | 'left' | 'mid';

/** 리만 합: 직사각형 개수 n 을 늘리며 합 Sₙ 이 정적분 값으로 수렴하는 모습 (표본점: 오른쪽·왼쪽·중점) */
export function RiemannViz({ info, options }: VizProps<'riemann'>) {
  const { examples, initialExampleId } = info.params;
  const { tr } = useI18n();
  const [activeId, setActiveId] = useState(() => initialTab(examples, options.example, initialExampleId));
  const ex = examples.find((e) => e.id === activeId) ?? examples[0];
  return (
    <div className="space-y-4">
      <ExampleTabs items={examples} activeId={ex.id} onChange={setActiveId} ariaLabel={tr('리만 합 예제')} />
      <Panel key={ex.id} ex={ex} startMode={options.mode === 'left' || options.mode === 'mid' ? options.mode : 'right'} />
    </div>
  );
}

function Panel({ ex, startMode }: { ex: RiemannExample; startMode: Mode }) {
  const { tr } = useI18n();
  const R = RIEMANN[ex.fn];
  const [n, setN] = useState(ex.n.initial);
  const [mode, setMode] = useState<Mode>(startMode);
  const { viewport } = ex;
  const dx = (R.b - R.a) / n;

  const curve = useMemo(() => sampleSegments(R.f, viewport.x, { samples: 500 }), [R, viewport.x]);
  const rects = useMemo(
    () =>
      Array.from({ length: n }, (_, i) => {
        const x0 = R.a + i * dx;
        const xs = mode === 'right' ? x0 + dx : mode === 'left' ? x0 : x0 + dx / 2;
        return { x0, x1: x0 + dx, h: R.f(xs) };
      }),
    [R, n, dx, mode],
  );
  const sum = rects.reduce((acc, r) => acc + r.h * dx, 0);
  const err = sum - R.exact;
  const modes: { id: Mode; label: string }[] = [
    { id: 'right', label: tr('오른쪽 끝점') },
    { id: 'left', label: tr('왼쪽 끝점') },
    { id: 'mid', label: tr('중점') },
  ];

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600">
        <Tex>{`f(x) = ${R.latex},\\quad [a, b] = [${fmt(R.a, 2)},\\ ${fmt(R.b, 3)}]`}</Tex>
      </p>

      <Plot viewport={viewport} ariaLabel={tr('리만 합 그래프')}>
        {({ x, y, paths }) => (
          <>
            {rects.map((r, i) => {
              const top = Math.max(r.h, 0);
              const bottom = Math.min(r.h, 0);
              return (
                <rect
                  key={i}
                  x={x(r.x0)}
                  y={y(top)}
                  width={Math.max(0, x(r.x1) - x(r.x0))}
                  height={Math.max(0, y(bottom) - y(top))}
                  className={r.h >= 0 ? 'fill-sky-400/40 stroke-sky-600' : 'fill-rose-400/40 stroke-rose-600'}
                  strokeWidth={n > 60 ? 0.4 : 1}
                />
              );
            })}
            <path d={paths(curve)} className="fill-none stroke-slate-800" strokeWidth={2.2} />
          </>
        )}
      </Plot>

      <Legend
        items={[
          { label: tr('f(x) ≥ 0 인 부분의 직사각형 (+)'), swatch: 'bg-sky-400' },
          { label: tr('f(x) < 0 인 부분의 직사각형 (−)'), swatch: 'bg-rose-400' },
        ]}
      />

      <div role="tablist" aria-label={tr('표본점')} className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-slate-600">{tr('표본점')}</span>
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={mode === m.id}
            onClick={() => setMode(m.id)}
            className={`rounded-lg px-3 py-1.5 ring-1 ${mode === m.id ? 'bg-slate-900 text-white ring-slate-900' : 'bg-white ring-slate-200 hover:bg-slate-50'}`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <Slider label={<>{tr('직사각형 개수')} <Tex>n</Tex></>} value={n} onChange={setN} min={ex.n.min} max={ex.n.max} step={ex.n.step} format={(v) => String(v)} />

      <div className="grid gap-2 text-sm sm:grid-cols-3">
        <div className="rounded-lg bg-sky-50 p-2 ring-1 ring-sky-200">
          <Tex>{String.raw`\Delta x = \frac{b-a}{n}`}</Tex> = <span className="font-mono">{fmt(dx, 5)}</span>
        </div>
        <div className="rounded-lg bg-indigo-50 p-2 ring-1 ring-indigo-200">
          {tr('리만 합')} <Tex>{String.raw`S_n`}</Tex> = <span className="font-mono">{fmt(sum, 6)}</span>
        </div>
        <div className="rounded-lg bg-emerald-50 p-2 ring-1 ring-emerald-200">
          {tr('정적분 값')} <Tex>{String.raw`\int_a^b f\,dx`}</Tex> = <Tex>{R.exactLatex}</Tex> ({fmt(R.exact, 6)})
        </div>
      </div>
      <p className="text-sm text-slate-700">
        {tr('오차')} <Tex>{String.raw`S_n - \int_a^b f\,dx`}</Tex> = <span className="font-mono">{fmt(err, 6)}</span>
        {' — '}
        {tr('n 을 키우면 오차가 0 으로 가며, 표본점을 바꿔도 같은 값으로 수렴합니다.')}
      </p>
      <p className="text-sm text-slate-500">{ex.note}</p>
    </div>
  );
}
