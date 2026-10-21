import { useMemo, useState } from 'react';
import type { Coef2x3, VizProps } from '../../types/visualization';
import { classifySystem } from '../../lib/linalg2d';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { Legend, StatusBanner } from '../common/Legend';
import { useI18n } from '../../i18n';

/** a x + b y = c 의 직선 (b = 0 이면 수직선, a = b = 0 이면 그리지 않음) */
function linePoints(a: number, b: number, c: number, [x0, x1]: [number, number], [y0, y1]: [number, number]): [number, number][] {
  if (Math.abs(b) > 1e-9) return [[x0, (c - a * x0) / b], [x1, (c - a * x1) / b]];
  if (Math.abs(a) > 1e-9) return [[c / a, y0], [c / a, y1]];
  return [];
}

const eqTex = (a: number, b: number, c: number) => `${fmt(a, 2)}x ${b < 0 ? '-' : '+'} ${fmt(Math.abs(b), 2)}y = ${fmt(c, 2)}`;

/**
 * 2원 연립방정식은 두 직선의 교점 문제다: 한 점(유일해) / 평행(해 없음) / 일치(무한히 많은 해).
 * 어떤 선형연립방정식이든 해는 0개, 1개, 무한히 많은 것 중 하나이며 "딱 2개" 는 불가능하다.
 */
export function LinearSystem2DViz({ info }: VizProps<'linear-system-2d'>) {
  const { tr } = useI18n();
  const { initial, presets, coefRange, viewport } = info.params;
  const [coef, setCoef] = useState<Coef2x3>(initial);
  const [a1, b1, c1, a2, b2, c2] = coef;
  const set = (i: number) => (v: number) => setCoef((prev) => prev.map((x, k) => (k === i ? v : x)) as Coef2x3);

  const result = useMemo(() => classifySystem(coef), [coef]);
  const l1 = linePoints(a1, b1, c1, viewport.x, viewport.y);
  const l2 = linePoints(a2, b2, c2, viewport.x, viewport.y);

  const banner =
    result.kind === 'unique'
      ? { ok: true, text: tr('유일해: (x, y) = ({x}, {y}) — 두 직선이 한 점에서 만납니다. (행렬식 {d} ≠ 0)', { x: fmt(result.x!, 3), y: fmt(result.y!, 3), d: fmt(result.det, 3) }) }
      : result.kind === 'none'
        ? { ok: false, text: tr('해가 없음 (inconsistent) — 두 직선이 평행하여 만나지 않습니다.') }
        : { ok: true, text: tr('무한히 많은 해 — 두 방정식이 같은 직선을 나타냅니다. (자유변수가 생김)') };

  const s = (label: string, i: number) => (
    <Slider key={label} label={<Tex>{label}</Tex>} value={coef[i]} onChange={set(i)} min={coefRange.min} max={coefRange.max} step={coefRange.step} format={(v) => fmt(v, 2)} />
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <button key={p.id} type="button" onClick={() => setCoef(p.coef)} className="rounded-lg bg-white px-3 py-1.5 text-sm ring-1 ring-slate-200 hover:bg-slate-50">
            {p.label}
          </button>
        ))}
      </div>

      <p className="text-sm text-slate-700">
        <Tex>{String.raw`\begin{cases} ${eqTex(a1, b1, c1)} \\ ${eqTex(a2, b2, c2)} \end{cases}`}</Tex>
        <span className="mx-3 text-slate-300">|</span>
        <Tex>{String.raw`\left[\begin{array}{cc|c} ${fmt(a1, 2)} & ${fmt(b1, 2)} & ${fmt(c1, 2)} \\ ${fmt(a2, 2)} & ${fmt(b2, 2)} & ${fmt(c2, 2)} \end{array}\right]`}</Tex>
      </p>

      <Plot viewport={viewport} width={520} height={340} ariaLabel={tr('두 직선의 교점')}>
        {({ x, y, path }) => (
          <>
            <path d={path(l1)} className="fill-none stroke-sky-500" strokeWidth={3} />
            <path d={path(l2)} className="fill-none stroke-fuchsia-500" strokeWidth={result.kind === 'infinite' ? 1.6 : 3} strokeDasharray={result.kind === 'infinite' ? '6 5' : undefined} />
            {result.kind === 'unique' && <circle cx={x(result.x!)} cy={y(result.y!)} r={7} className="fill-amber-400 stroke-amber-600" strokeWidth={2} />}
          </>
        )}
      </Plot>

      <Legend items={[{ label: tr('첫 번째 방정식'), swatch: 'bg-sky-500' }, { label: tr('두 번째 방정식'), swatch: 'bg-fuchsia-500' }]} />

      <div className="grid gap-x-6 gap-y-3 sm:grid-cols-3">
        {s('a_1', 0)}
        {s('b_1', 1)}
        {s('c_1', 2)}
        {s('a_2', 3)}
        {s('b_2', 4)}
        {s('c_2', 5)}
      </div>

      <StatusBanner ok={banner.ok}>{banner.text}</StatusBanner>
    </div>
  );
}
