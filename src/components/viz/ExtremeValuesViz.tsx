import { useMemo, useState } from 'react';
import type { ExtremeValuesExample, VizProps } from '../../types/visualization';
import { FUNCTIONS, derivativeOf } from '../../lib/functions';
import { sampleSegments } from '../../lib/sampling';
import { lineThrough } from '../../lib/geometry';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { ExampleTabs, initialTab } from '../common/ExampleTabs';
import { useI18n } from '../../i18n';

interface Candidate {
  x: number;
  y: number;
  kind: 'critical-stationary' | 'critical-undefined' | 'endpoint';
}

const KIND_LABEL: Record<Candidate['kind'], string> = {
  'critical-stationary': '임계점 (f′ = 0)',
  'critical-undefined': '임계점 (f′ 없음)',
  endpoint: '끝점',
};

/** 닫힌구간의 최대·최소: 임계점과 끝점의 함숫값을 모아 비교하는 3단계 절차 (Theorem 3.1.8). */
export function ExtremeValuesViz({ info, options }: VizProps<'extreme-values'>) {
  const { tr } = useI18n();
  const { examples, initialExampleId } = info.params;
  const [activeId, setActiveId] = useState(() => initialTab(examples, options.example, initialExampleId));
  const ex = examples.find((e) => e.id === activeId) ?? examples[0];
  return (
    <div className="space-y-4">
      <ExampleTabs items={examples} activeId={ex.id} onChange={setActiveId} ariaLabel={tr('극값 예제')} />
      <Panel key={ex.id} ex={ex} />
    </div>
  );
}

function Panel({ ex }: { ex: ExtremeValuesExample }) {
  const { tr } = useI18n();
  const { f } = FUNCTIONS[ex.fn];
  const df = derivativeOf(ex.fn);
  const [lo, hi] = ex.interval;
  const { viewport } = ex;

  const [x0, setX0] = useState((lo + hi) / 2 + 0.3 * (hi - lo));
  const [step, setStep] = useState(0);

  const curve = useMemo(() => sampleSegments(f, viewport.x, { samples: 600, yClip: 1e3 }), [f, viewport.x]);
  const bold = useMemo(() => sampleSegments(f, ex.interval, { samples: 500 }), [f, ex.interval]);

  const criticals: Candidate[] = ex.critical
    .filter((c) => c.x > lo && c.x < hi)
    .map((c) => ({ x: c.x, y: f(c.x), kind: c.kind === 'stationary' ? 'critical-stationary' : 'critical-undefined' }));
  const endpoints: Candidate[] = [
    { x: lo, y: f(lo), kind: 'endpoint' },
    { x: hi, y: f(hi), kind: 'endpoint' },
  ];
  const all = [...criticals, ...endpoints];
  const maxY = Math.max(...all.map((c) => c.y));
  const minY = Math.min(...all.map((c) => c.y));
  const isMax = (c: Candidate) => Math.abs(c.y - maxY) < 1e-9;
  const isMin = (c: Candidate) => Math.abs(c.y - minY) < 1e-9;

  const slope = df(x0);
  const span = (viewport.x[1] - viewport.x[0]) * 0.16;

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        <Tex>{`f(x) = ${ex.fnLatex},\\quad x \\in [${fmt(lo)}, ${fmt(hi)}]`}</Tex>
      </p>

      <Plot viewport={viewport} ariaLabel={`${ex.label} ${tr('그래프')}`}>
        {({ x, y, path, paths, inner }) => (
          <>
            <rect x={x(lo)} width={x(hi) - x(lo)} y={inner.top} height={inner.height} className="fill-sky-200/25" />
            <path d={paths(curve)} className="fill-none stroke-slate-300" strokeWidth={1.5} />
            <path d={paths(bold)} className="fill-none stroke-indigo-600" strokeWidth={2.8} />
            <path d={path(lineThrough(x0, f(x0), slope, [x0 - span, x0 + span], viewport.y))} className="fill-none stroke-amber-500" strokeWidth={2.4} />
            <circle cx={x(x0)} cy={y(f(x0))} r={5} className="fill-amber-500" />

            {step >= 1 &&
              criticals.map((c) => (
                <circle key={`c${c.x}`} cx={x(c.x)} cy={y(c.y)} r={8} className="fill-none stroke-rose-500" strokeWidth={2.5} />
              ))}
            {step >= 2 &&
              endpoints.map((c) => (
                <rect key={`e${c.x}`} x={x(c.x) - 7} y={y(c.y) - 7} width={14} height={14} className="fill-none stroke-sky-600" strokeWidth={2.5} />
              ))}
            {step >= 3 && (
              <>
                {all.filter(isMax).map((c) => (
                  <text key={`M${c.x}`} x={x(c.x)} y={y(c.y) - 14} textAnchor="middle" className="fill-emerald-700 text-[12px] font-semibold">{tr('최댓값')} {fmt(c.y, 2)}</text>
                ))}
                {all.filter(isMin).map((c) => (
                  <text key={`m${c.x}`} x={x(c.x)} y={y(c.y) + 24} textAnchor="middle" className="fill-rose-700 text-[12px] font-semibold">{tr('최솟값')} {fmt(c.y, 2)}</text>
                ))}
              </>
            )}
          </>
        )}
      </Plot>

      <Slider label={<>{tr('접선을 그릴 위치')} <Tex>x</Tex></>} value={x0} onChange={setX0} min={viewport.x[0]} max={viewport.x[1]} step={0.01} accentClass="accent-amber-500" />
      <p className="text-sm text-slate-600">
        <Tex>{`f'(${fmt(x0, 2)})`}</Tex> = <span className="font-mono">{fmt(slope, 3)}</span>
        {Math.abs(slope) < 0.05 && tr(' — 접선이 거의 수평입니다.')}
      </p>

      <div className="space-y-2 rounded-lg bg-slate-50 p-3 ring-1 ring-slate-200">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="font-medium text-slate-700">{tr('닫힌구간 최대·최소 3단계:')}</span>
          {[tr('① 임계점'), tr('② 끝점'), tr('③ 비교')].map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => setStep(i + 1)}
              className={`rounded-lg px-2.5 py-1 ring-1 ${step === i + 1 ? 'bg-slate-900 text-white ring-slate-900' : 'bg-white ring-slate-200 hover:bg-slate-50'}`}
            >
              {label}
            </button>
          ))}
          <button type="button" onClick={() => setStep(0)} className="rounded-lg px-2 py-1 text-slate-500 hover:bg-white">{tr('초기화')}</button>
        </div>

        {step >= 1 && (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500">
                <th className="py-1 font-normal">{tr('후보')}</th>
                <th className="py-1 font-normal">x</th>
                <th className="py-1 font-normal">f(x)</th>
                <th className="py-1 font-normal" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {all
                .filter((c) => step >= 2 || c.kind !== 'endpoint')
                .map((c) => (
                  <tr key={`${c.kind}${c.x}`}>
                    <td className="py-1">{tr(KIND_LABEL[c.kind])}</td>
                    <td className="py-1 font-mono">{fmt(c.x, 3)}</td>
                    <td className="py-1 font-mono">{fmt(c.y, 3)}</td>
                    <td className="py-1 font-semibold">
                      {step >= 3 && isMax(c) && <span className="text-emerald-700">{tr('최댓값')}</span>}
                      {step >= 3 && isMin(c) && <span className="text-rose-700">{tr('최솟값')}</span>}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        )}
        {step === 0 && criticals.length === 0 && <p className="text-sm text-slate-500">{tr('이 구간의 내부에는 임계점이 없습니다.')}</p>}
      </div>

      <p className="rounded-lg bg-white p-3 text-sm text-slate-700 ring-1 ring-slate-200">{ex.note}</p>
    </div>
  );
}
