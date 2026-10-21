import { useMemo, useState } from 'react';
import type { VizProps } from '../../types/visualization';
import { FUNCTIONS } from '../../lib/functions';
import { sampleSegments, splitByPredicate } from '../../lib/sampling';
import { findMaxDelta } from '../../lib/numeric';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { Legend, StatusBanner } from '../common/Legend';
import { useI18n } from '../../i18n';

/**
 * ε-δ 정의: ε 로 y 축 허용 띠를 정하면, δ 로 x 축 제어 띠를 정한다.
 * δ 띠 안의 곡선이 전부 ε 띠 안에 있으면(초록) 조건 성립, 하나라도 벗어나면(빨강) 실패.
 */
export function EpsilonDeltaViz({ info }: VizProps<'epsilon-delta'>) {
  const { tr } = useI18n();
  const { fn, a, L, epsilon, delta, viewport, deltaRuleLatex, fnLatex } = info.params;
  const { f, latex } = FUNCTIONS[fn];

  const [eps, setEps] = useState(epsilon.initial);
  const [manualDelta, setManualDelta] = useState(delta.initial);
  const [autoDelta, setAutoDelta] = useState(false);

  const bestDelta = useMemo(() => findMaxDelta(f, a, L, eps, delta.max), [f, a, L, eps, delta.max]);
  const d = autoDelta ? bestDelta : manualDelta;

  const curve = useMemo(() => sampleSegments(f, viewport.x, { breaks: [a] }), [f, viewport.x, a]);
  const inside = useMemo(() => {
    const r = d * (1 - 1e-6); // 열린 구간 (a − δ, a + δ)
    const segs = sampleSegments(f, [a - r, a + r], { breaks: [a], samples: 400 });
    return splitByPredicate(segs, ([, y]) => Math.abs(y - L) < eps);
  }, [f, a, d, L, eps]);
  const holds = inside.fail.length === 0;

  const fa = f(a);
  const showFa = Number.isFinite(fa) && Math.abs(fa - L) > 1e-9;

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        <Tex>{String.raw`${fnLatex ?? `f(x) = ${latex}`},\quad a = ${a},\quad L = ${L}`}</Tex>
      </p>

      <Plot viewport={viewport} ariaLabel={tr('엡실론-델타 정의 그래프')}>
        {({ x, y, inner, paths }) => (
          <>
            {/* ε 띠: L − ε < y < L + ε */}
            <rect
              x={inner.left}
              width={inner.width}
              y={y(L + eps)}
              height={y(L - eps) - y(L + eps)}
              className="fill-amber-300/25"
            />
            {/* δ 띠: a − δ < x < a + δ */}
            <rect
              x={x(a - d)}
              width={x(a + d) - x(a - d)}
              y={inner.top}
              height={inner.height}
              className="fill-sky-300/25"
            />
            <g className="stroke-amber-500" strokeDasharray="5 4">
              <line x1={inner.left} x2={inner.left + inner.width} y1={y(L + eps)} y2={y(L + eps)} />
              <line x1={inner.left} x2={inner.left + inner.width} y1={y(L - eps)} y2={y(L - eps)} />
            </g>
            <g className="stroke-sky-500" strokeDasharray="5 4">
              <line x1={x(a - d)} x2={x(a - d)} y1={inner.top} y2={inner.top + inner.height} />
              <line x1={x(a + d)} x2={x(a + d)} y1={inner.top} y2={inner.top + inner.height} />
            </g>
            {/* ε×δ 박스 */}
            <rect
              x={x(a - d)}
              y={y(L + eps)}
              width={x(a + d) - x(a - d)}
              height={y(L - eps) - y(L + eps)}
              className="fill-none stroke-slate-700"
              strokeWidth={1.2}
            />

            <path d={paths(curve)} className="fill-none stroke-slate-400" strokeWidth={1.5} />
            <path d={paths(inside.pass)} className="fill-none stroke-emerald-500" strokeWidth={3.5} />
            <path d={paths(inside.fail)} className="fill-none stroke-rose-500" strokeWidth={3.5} />

            {/* x = a 는 극한 정의에서 제외 → (a, L) 은 뚫린 점 */}
            <circle cx={x(a)} cy={y(L)} r={4.5} className="fill-white stroke-slate-800" strokeWidth={1.5} />
            {showFa && (
              <>
                <circle cx={x(a)} cy={y(fa)} r={4.5} className="fill-slate-800" />
                <text x={x(a) + 8} y={y(fa) + 4} className="fill-slate-700 text-[11px]">
                  f(a) = {fmt(fa)}
                </text>
              </>
            )}

            <g className="text-[11px] font-medium">
              <text x={inner.left + inner.width - 6} y={y(L + eps) - 4} textAnchor="end" className="fill-amber-700">
                L + ε
              </text>
              <text x={inner.left + inner.width - 6} y={y(L - eps) + 13} textAnchor="end" className="fill-amber-700">
                L − ε
              </text>
              <text x={x(a - d)} y={inner.top + 12} textAnchor="end" dx={-3} className="fill-sky-700">
                a − δ
              </text>
              <text x={x(a + d)} y={inner.top + 12} dx={3} className="fill-sky-700">
                a + δ
              </text>
            </g>
          </>
        )}
      </Plot>

      <Legend
        items={[
          { label: tr('ε 허용 띠 (y축)'), swatch: 'bg-amber-300/60' },
          { label: tr('δ 제어 띠 (x축)'), swatch: 'bg-sky-300/60' },
          { label: tr('ε 안에 들어온 f(x)'), swatch: 'bg-emerald-500' },
          { label: tr('ε 를 벗어난 f(x)'), swatch: 'bg-rose-500' },
        ]}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Slider
          label={<>{tr('허용 오차')} <Tex>{'\\varepsilon'}</Tex></>}
          value={eps}
          onChange={setEps}
          min={epsilon.min}
          max={epsilon.max}
          step={epsilon.step}
          accentClass="accent-amber-500"
        />
        <Slider
          label={<>{tr('제어 반경')} <Tex>{'\\delta'}</Tex></>}
          value={d}
          onChange={setManualDelta}
          min={delta.min}
          max={delta.max}
          step={delta.step}
          disabled={autoDelta}
          accentClass="accent-sky-500"
        />
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={autoDelta}
            onChange={(e) => setAutoDelta(e.target.checked)}
            className="accent-sky-600"
          />
          {tr('가능한 가장 큰 δ 자동 선택')}
        </label>
        <span className="font-mono">max δ ≈ {fmt(bestDelta)}</span>
        {deltaRuleLatex && (
          <details>
            <summary className="cursor-pointer text-indigo-700">{tr('손으로 구한 δ 보기')}</summary>
            <Tex>{deltaRuleLatex}</Tex>
          </details>
        )}
      </div>

      <StatusBanner ok={holds}>
        {holds ? (
          <>
            ✓ <Tex>{String.raw`0<|x-a|<\delta`}</Tex> {tr('인 모든 x 에서')} <Tex>{String.raw`|f(x)-L|<\varepsilon`}</Tex>{tr('. 이 ε 에 대해 δ 를 찾았습니다 — ε 를 더 줄여도 항상 찾을 수 있을까요?')}
          </>
        ) : (
          <>{tr('✗ δ 띠 안에 ε 띠를 벗어나는 점(빨간색)이 있습니다. δ 를 줄여보세요.')}</>
        )}
      </StatusBanner>
    </div>
  );
}
