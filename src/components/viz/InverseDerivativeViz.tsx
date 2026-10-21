import { useMemo, useState } from 'react';
import type { InverseDerivativeExample, VizProps } from '../../types/visualization';
import { FUNCTIONS, derivativeOf } from '../../lib/functions';
import { sampleSegments, type Pt } from '../../lib/sampling';
import { lineThrough } from '../../lib/geometry';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { Legend } from '../common/Legend';
import { ExampleTabs, initialTab } from '../common/ExampleTabs';
import { useI18n } from '../../i18n';

/**
 * 역함수의 그래프는 y = x 에 대해 f 의 그래프를 뒤집은 것이다.
 * 점 (a, b) 의 접선을 뒤집으면 (b, a) 의 접선이 되고, 기울기는 역수가 된다 → (f⁻¹)′(b) = 1 / f′(a).
 */
export function InverseDerivativeViz({ info, options }: VizProps<'inverse-derivative'>) {
  const { tr } = useI18n();
  const { examples, initialExampleId } = info.params;
  const [activeId, setActiveId] = useState(() => initialTab(examples, options.example, initialExampleId));
  const ex = examples.find((e) => e.id === activeId) ?? examples[0];
  return (
    <div className="space-y-4">
      <ExampleTabs items={examples} activeId={ex.id} onChange={setActiveId} ariaLabel={tr('역함수 예제')} />
      <Panel key={ex.id} ex={ex} />
    </div>
  );
}

function Panel({ ex }: { ex: InverseDerivativeExample }) {
  const { tr } = useI18n();
  const { f } = FUNCTIONS[ex.fn];
  const df = derivativeOf(ex.fn);
  const { viewport } = ex;
  const [a, setA] = useState(ex.a.initial);

  const fCurve = useMemo(() => sampleSegments(f, ex.domain, { samples: 400 }), [f, ex.domain]);
  const invCurve = useMemo(() => fCurve.map((seg) => seg.map(([px, py]): Pt => [py, px])), [fCurve]);

  const b = f(a);
  const m = df(a);
  const mInv = 1 / m;
  const span = (viewport.x[1] - viewport.x[0]) * 0.2;

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        <Tex>{`f(x) = ${ex.fLatex},\\quad f^{-1}(x) = ${ex.invLatex}`}</Tex>
      </p>

      <div className="mx-auto max-w-[400px]">

        <Plot viewport={viewport} width={436} height={420} ariaLabel={tr('함수와 역함수 그래프')}>
        {({ x, y, path, paths }) => (
          <>
            <path d={path([[viewport.x[0], viewport.x[0]], [viewport.x[1], viewport.x[1]]])} className="fill-none stroke-slate-300" strokeDasharray="6 4" />
            <path d={paths(fCurve)} className="fill-none stroke-indigo-600" strokeWidth={2.6} />
            <path d={paths(invCurve)} className="fill-none stroke-rose-500" strokeWidth={2.6} />
            <path d={path(lineThrough(a, b, m, [a - span, a + span], viewport.y))} className="fill-none stroke-indigo-300" strokeWidth={2.4} />
            <path d={path(lineThrough(b, a, mInv, [b - span, b + span], viewport.y))} className="fill-none stroke-rose-300" strokeWidth={2.4} />
            <path d={path([[a, b], [b, a]])} className="fill-none stroke-slate-400" strokeWidth={1} strokeDasharray="2 3" />
            <circle cx={x(a)} cy={y(b)} r={5.5} className="fill-indigo-600" />
            <circle cx={x(b)} cy={y(a)} r={5.5} className="fill-rose-500" />
          </>
        )}
      </Plot>

      </div>

      <Legend
        items={[
          { label: <Tex>{`y = ${ex.fLatex}`}</Tex>, swatch: 'bg-indigo-600' },
          { label: <Tex>{`y = ${ex.invLatex}`}</Tex>, swatch: 'bg-rose-500' },
          { label: tr('y = x (거울)'), swatch: 'bg-slate-300' },
        ]}
      />

      <Slider label={<>{tr('점')} <Tex>a</Tex> {tr('(f 위의 점')} <Tex>{'(a, f(a))'}</Tex>)</>} value={a} onChange={setA} min={ex.a.min} max={ex.a.max} step={ex.a.step} />

      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div className="rounded-lg bg-indigo-50 p-2 ring-1 ring-indigo-200">
          <Tex>{`f'(${fmt(a, 2)})`}</Tex> = <span className="font-mono">{fmt(m, 4)}</span>
        </div>
        <div className="rounded-lg bg-rose-50 p-2 ring-1 ring-rose-200">
          <Tex>{`(f^{-1})'(${fmt(b, 2)})`}</Tex> = <Tex>{String.raw`\frac{1}{f'(a)}`}</Tex> = <span className="font-mono">{fmt(mInv, 4)}</span>
        </div>
      </div>
      <p className="text-sm text-slate-700">
        <Tex>{ex.formulaLatex}</Tex>
      </p>
      <p className="text-sm text-slate-600">{ex.note}</p>
    </div>
  );
}
