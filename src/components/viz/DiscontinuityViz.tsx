import { useMemo, useState } from 'react';
import type { DiscontinuityKind, VizProps } from '../../types/visualization';
import { FUNCTIONS } from '../../lib/functions';
import { sampleSegments } from '../../lib/sampling';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { useI18n } from '../../i18n';

const KIND_META: Record<DiscontinuityKind, { label: string; badge: string }> = {
  removable: { label: '제거 가능', badge: 'bg-emerald-100 text-emerald-800' },
  jump: { label: '도약', badge: 'bg-amber-100 text-amber-800' },
  essential: { label: '본질적', badge: 'bg-rose-100 text-rose-800' },
};

/** 불연속 유형을 탭으로 전환하며 비교. 접근 슬라이더로 좌·우에서 a 로 다가가는 점을 관찰한다. */
export function DiscontinuityViz({ info, options }: VizProps<'discontinuity'>) {
  const { tr } = useI18n();
  const { examples, initialExampleId } = info.params;
  const [activeId, setActiveId] = useState(() =>
    examples.some((e) => e.id === options.example) ? options.example : initialExampleId,
  );
  const ex = examples.find((e) => e.id === activeId) ?? examples[0];
  const { f } = FUNCTIONS[ex.fn];

  // k: 0 → 멀리, 1 → 아주 가까이 (로그 스케일)
  const [k, setK] = useState(0.3);
  const hMax = (ex.viewport.x[1] - ex.viewport.x[0]) / 4;
  const h = hMax * 10 ** (-3 * k);
  const left = f(ex.a - h);
  const right = f(ex.a + h);

  const yClip = Math.max(Math.abs(ex.viewport.y[0]), Math.abs(ex.viewport.y[1])) * 2;
  const segments = useMemo(
    () =>
      sampleSegments(f, ex.viewport.x, {
        breaks: [ex.a],
        yClip,
        oscillateNear: ex.oscillatory ? ex.a : undefined,
        samples: 800,
      }),
    [f, ex, yClip],
  );

  return (
    <div className="space-y-4">
      <div role="tablist" aria-label={tr('불연속 유형')} className="flex flex-wrap gap-2">
        {examples.map((e) => {
          const selected = e.id === ex.id;
          return (
            <button
              key={e.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(e.id)}
              className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm ring-1 transition ${
                selected ? 'bg-slate-900 text-white ring-slate-900' : 'bg-white text-slate-700 ring-slate-200 hover:bg-slate-50'
              }`}
            >
              <span className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${KIND_META[e.kind].badge}`}>
                {tr(KIND_META[e.kind].label)}
              </span>
              {e.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="space-y-4">
        <p className="text-sm text-slate-600">
          <Tex>{ex.fnLatex}</Tex>
        </p>

        <Plot viewport={ex.viewport} ariaLabel={`${tr(KIND_META[ex.kind].label)} ${tr('불연속 그래프')}`}>
          {({ x, y, inner, paths }) => (
            <>
              <line
                x1={x(ex.a)}
                x2={x(ex.a)}
                y1={inner.top}
                y2={inner.top + inner.height}
                className="stroke-slate-300"
                strokeDasharray="4 4"
              />
              <path d={paths(segments)} className="fill-none stroke-indigo-600" strokeWidth={2.2} />
              {ex.markers.map((m, i) => (
                <circle
                  key={i}
                  cx={x(m.x)}
                  cy={y(m.y)}
                  r={5}
                  strokeWidth={2}
                  className={m.filled ? 'fill-indigo-600 stroke-indigo-600' : 'fill-white stroke-indigo-600'}
                />
              ))}
              {Number.isFinite(left) && <circle cx={x(ex.a - h)} cy={y(left)} r={5} className="fill-sky-500" />}
              {Number.isFinite(right) && <circle cx={x(ex.a + h)} cy={y(right)} r={5} className="fill-fuchsia-500" />}
            </>
          )}
        </Plot>

        <Slider
          label={<>{tr('a 에 다가가기 (')}<Tex>{String.raw`h \to 0`}</Tex>)</>}
          value={k}
          onChange={setK}
          min={0}
          max={1}
          step={0.005}
          format={() => `h = ${fmt(h, 4)}`}
        />

        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-lg bg-sky-50 p-2 ring-1 ring-sky-200">
            <Tex>{`f(${ex.a} - h)`}</Tex> = <span className="font-mono">{fmt(left, 4)}</span>
          </div>
          <div className="rounded-lg bg-fuchsia-50 p-2 ring-1 ring-fuchsia-200">
            <Tex>{`f(${ex.a} + h)`}</Tex> = <span className="font-mono">{fmt(right, 4)}</span>
          </div>
        </div>

        <table className="w-full text-sm">
          <tbody className="divide-y divide-slate-100">
            <tr>
              <th className="py-1.5 text-left font-normal text-slate-500">{tr('좌극한')}</th>
              <td className="py-1.5">
                <Tex>{String.raw`\lim_{x \to ${ex.a}^-} f(x) = ${ex.limits.left}`}</Tex>
              </td>
            </tr>
            <tr>
              <th className="py-1.5 text-left font-normal text-slate-500">{tr('우극한')}</th>
              <td className="py-1.5">
                <Tex>{String.raw`\lim_{x \to ${ex.a}^+} f(x) = ${ex.limits.right}`}</Tex>
              </td>
            </tr>
            <tr>
              <th className="py-1.5 text-left font-normal text-slate-500">{tr('함숫값')}</th>
              <td className="py-1.5">
                <Tex>{ex.limits.value}</Tex>
              </td>
            </tr>
          </tbody>
        </table>

        <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700 ring-1 ring-slate-200">{ex.note}</p>
      </div>
    </div>
  );
}
