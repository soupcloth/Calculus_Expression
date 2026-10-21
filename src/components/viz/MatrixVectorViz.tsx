import { useState } from 'react';
import type { MatrixVectorPreset, VizProps } from '../../types/visualization';
import { fmt } from '../../lib/format';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { ExampleTabs, initialTab } from '../common/ExampleTabs';
import { useI18n } from '../../i18n';

const COLORS = ['indigo', 'rose', 'emerald', 'amber', 'sky'] as const;
const CELL: Record<(typeof COLORS)[number], string> = {
  indigo: 'bg-indigo-100 text-indigo-900',
  rose: 'bg-rose-100 text-rose-900',
  emerald: 'bg-emerald-100 text-emerald-900',
  amber: 'bg-amber-100 text-amber-900',
  sky: 'bg-sky-100 text-sky-900',
};
const num = (v: number) => (Number.isInteger(v) ? String(v) : fmt(v, 2));
const col = (vals: number[]) => String.raw`\begin{bmatrix} ${vals.map(num).join(String.raw` \\ `)} \end{bmatrix}`;

/**
 * Ax 를 두 가지로 계산해 같은 답이 나오는 것을 본다.
 *  열 결합 (정의):   Ax = x₁a₁ + x₂a₂ + … + xₙaₙ
 *  행-벡터 규칙:     (Ax)ᵢ = (A 의 i번째 행) · x
 */
export function MatrixVectorViz({ info, options }: VizProps<'matrix-vector'>) {
  const { tr } = useI18n();
  const { presets, initialPresetId, xRange } = info.params;
  const [presetId, setPresetId] = useState(() => initialTab(presets, options.example, initialPresetId));
  const preset = presets.find((p) => p.id === presetId) ?? presets[0];
  return (
    <div className="space-y-4">
      <ExampleTabs items={presets} activeId={preset.id} onChange={setPresetId} ariaLabel={tr('행렬 예제')} />
      <Panel key={preset.id} preset={preset} range={xRange} />
    </div>
  );
}

function Panel({ preset, range }: { preset: MatrixVectorPreset; range: { min: number; max: number; step: number } }) {
  const { tr } = useI18n();
  const { A } = preset;
  const m = A.length;
  const n = A[0].length;
  const [x, setX] = useState<number[]>(preset.x);

  const cols = Array.from({ length: n }, (_, j) => A.map((row) => row[j]));
  const result = A.map((row) => row.reduce((s, a, j) => s + a * x[j], 0));
  const scaledCols = cols.map((c, j) => c.map((v) => v * x[j]));

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        <Tex>{String.raw`A`}</Tex> {tr('는')} {m}×{n} {tr('행렬,')} <Tex>{String.raw`\mathbf{x}`}</Tex> {tr('는 ℝ')}<sup>{n}</sup> {tr('의 벡터 →')} <Tex>{String.raw`A\mathbf{x}`}</Tex> {tr('는 ℝ')}<sup>{m}</sup> {tr('의 벡터 (')}{m}×{n} {tr('곱하기')} {n}×1 = {m}×1)
      </p>

      {/* 색으로 열과 x 의 성분을 대응시킨 행렬 */}
      <div className="flex flex-wrap items-center justify-center gap-4 rounded-xl bg-white p-4 ring-1 ring-slate-200">
        <table className="border-separate border-spacing-1 text-center">
          <tbody>
            {A.map((row, i) => (
              <tr key={i}>
                {row.map((a, j) => (
                  <td key={j} className={`min-w-10 rounded px-2 py-1 font-mono ${CELL[COLORS[j % COLORS.length]]}`}>
                    {num(a)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <span className="text-slate-400">×</span>
        <table className="border-separate border-spacing-1 text-center">
          <tbody>
            {x.map((v, j) => (
              <tr key={j}>
                <td className={`min-w-10 rounded px-2 py-1 font-mono ${CELL[COLORS[j % COLORS.length]]}`}>{num(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <span className="text-slate-400">=</span>
        <table className="border-separate border-spacing-1 text-center">
          <tbody>
            {result.map((v, i) => (
              <tr key={i}>
                <td className="min-w-10 rounded bg-slate-900 px-2 py-1 font-mono text-white">{num(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {x.map((v, j) => (
          <Slider
            key={j}
            label={<Tex>{`x_${j + 1}`}</Tex>}
            value={v}
            min={range.min}
            max={range.max}
            step={range.step}
            onChange={(val) => setX((prev) => prev.map((p, k) => (k === j ? val : p)))}
            accentClass={j % 5 === 0 ? 'accent-indigo-500' : j % 5 === 1 ? 'accent-rose-500' : 'accent-emerald-500'}
          />
        ))}
      </div>

      <div className="space-y-3 rounded-lg bg-slate-50 p-3 text-sm ring-1 ring-slate-200">
        <div>
          <p className="mb-1 text-xs font-semibold text-slate-500">{tr('① 정의 — 열들의 일차결합')}</p>
          <div className="overflow-x-auto">
            <Tex>
              {`${x.map((v, j) => `${num(v)}${col(cols[j])}`).join(' + ')} = ${scaledCols.map((c) => col(c)).join(' + ')} = ${col(result)}`}
            </Tex>
          </div>
        </div>
        <div>
          <p className="mb-1 text-xs font-semibold text-slate-500">{tr('② 행-벡터 규칙 — 각 행과 x 의 내적')}</p>
          <div className="overflow-x-auto">
            <Tex>
              {String.raw`\begin{bmatrix} ${A.map((row) => row.map((a, j) => `(${num(a)})(${num(x[j])})`).join(' + ')).join(String.raw` \\ `)} \end{bmatrix} = ${col(result)}`}
            </Tex>
          </div>
        </div>
      </div>
      {preset.note && <p className="text-sm text-slate-600">{preset.note}</p>}
    </div>
  );
}
