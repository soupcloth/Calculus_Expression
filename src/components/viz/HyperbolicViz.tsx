import { useMemo, useState } from 'react';
import type { Pt } from '../../lib/sampling';
import type { VizProps } from '../../types/visualization';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { Legend } from '../common/Legend';
import { useI18n } from '../../i18n';

const range = (lo: number, hi: number, n: number) => Array.from({ length: n + 1 }, (_, i) => lo + ((hi - lo) * i) / n);

/**
 * 쌍곡함수: 점 (cosh t, sinh t) 는 쌍곡선 x² − y² = 1 위를 움직이고,
 * (cos t, sin t) 가 단위원 위를 움직이는 것과 짝을 이룬다. cosh 는 eᵗ/2 와 e⁻ᵗ/2 의 합이다.
 */
export function HyperbolicViz({ info }: VizProps<'hyperbolic'>) {
  const { tr } = useI18n();
  const { t: tParam } = info.params;
  const [t, setT] = useState(tParam.initial);
  const [mode, setMode] = useState<'hyperbola' | 'circle'>('hyperbola');

  const ch = Math.cosh(t);
  const sh = Math.sinh(t);

  const right = useMemo<Pt[]>(() => range(-3, 3, 200).map((s) => [Math.cosh(s), Math.sinh(s)]), []);
  const left = useMemo<Pt[]>(() => right.map(([px, py]) => [-px, py]), [right]);
  const circle = useMemo<Pt[]>(() => range(0, 2 * Math.PI, 200).map((s) => [Math.cos(s), Math.sin(s)]), []);
  const ts = useMemo(() => range(-3, 3, 240), []);
  const curve = (g: (s: number) => number): Pt[] => ts.map((s) => [s, g(s)]);

  const geoViewport = mode === 'hyperbola' ? { x: [-5, 5] as [number, number], y: [-4, 4] as [number, number] } : { x: [-2, 2] as [number, number], y: [-1.5, 1.5] as [number, number] };
  const px = mode === 'hyperbola' ? ch : Math.cos(t);
  const py = mode === 'hyperbola' ? sh : Math.sin(t);

  return (
    <div className="space-y-4">
      <div role="tablist" aria-label={tr('비교 대상')} className="flex gap-2">
        {(['hyperbola', 'circle'] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={`rounded-lg px-3 py-1.5 text-sm ring-1 ${mode === m ? 'bg-slate-900 text-white ring-slate-900' : 'bg-white ring-slate-200 hover:bg-slate-50'}`}
          >
            {m === 'hyperbola' ? tr('쌍곡선 x² − y² = 1') : tr('(비교) 단위원 x² + y² = 1')}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Plot viewport={geoViewport} height={300} ariaLabel={tr('쌍곡선 또는 단위원 위의 점')}>
          {({ x, y, path }) => (
            <>
              {mode === 'hyperbola' ? (
                <>
                  <path d={path([[-5, -5], [5, 5]])} className="fill-none stroke-slate-300" strokeDasharray="4 4" />
                  <path d={path([[-5, 5], [5, -5]])} className="fill-none stroke-slate-300" strokeDasharray="4 4" />
                  <path d={path(right)} className="fill-none stroke-indigo-600" strokeWidth={2.2} />
                  <path d={path(left)} className="fill-none stroke-indigo-300" strokeWidth={2} />
                </>
              ) : (
                <path d={path(circle)} className="fill-none stroke-indigo-600" strokeWidth={2.2} />
              )}
              <path d={path([[0, 0], [px, py]])} className="fill-none stroke-slate-400" strokeDasharray="4 3" />
              <path d={path([[px, 0], [px, py]])} className="fill-none stroke-violet-500" strokeWidth={2} />
              <path d={path([[0, 0], [px, 0]])} className="fill-none stroke-blue-500" strokeWidth={2.5} />
              <circle cx={x(px)} cy={y(py)} r={6} className="fill-amber-500 stroke-white" strokeWidth={1.5} />
            </>
          )}
        </Plot>

        <Plot viewport={{ x: [-3, 3], y: [-10, 10] }} height={300} ariaLabel={tr('cosh, sinh 와 지수함수 그래프')}>
          {({ x, y, path }) => (
            <>
              <path d={path(curve((s) => Math.exp(s) / 2))} className="fill-none stroke-orange-400" strokeDasharray="5 4" strokeWidth={1.8} />
              <path d={path(curve((s) => Math.exp(-s) / 2))} className="fill-none stroke-emerald-500" strokeDasharray="5 4" strokeWidth={1.8} />
              <path d={path(curve(Math.cosh))} className="fill-none stroke-blue-600" strokeWidth={2.4} />
              <path d={path(curve(Math.sinh))} className="fill-none stroke-violet-600" strokeWidth={2.4} />
              <path d={path([[t, -10], [t, 10]])} className="fill-none stroke-amber-500" strokeDasharray="3 3" />
              <circle cx={x(t)} cy={y(ch)} r={4.5} className="fill-blue-600" />
              <circle cx={x(t)} cy={y(sh)} r={4.5} className="fill-violet-600" />
            </>
          )}
        </Plot>
      </div>

      <Legend
        items={[
          { label: <><Tex>{String.raw`\cosh t`}</Tex> {tr('(쌍곡선의 x 좌표)')}</>, swatch: 'bg-blue-600' },
          { label: <><Tex>{String.raw`\sinh t`}</Tex> {tr('(y 좌표)')}</>, swatch: 'bg-violet-600' },
          { label: <><Tex>{String.raw`e^{t}/2`}</Tex></>, swatch: 'bg-orange-400' },
          { label: <><Tex>{String.raw`e^{-t}/2`}</Tex></>, swatch: 'bg-emerald-500' },
        ]}
      />

      <Slider label={<>{tr('매개변수')} <Tex>t</Tex></>} value={t} onChange={setT} min={tParam.min} max={tParam.max} step={tParam.step} />

      <div className="grid gap-2 text-sm sm:grid-cols-3">
        <div className="rounded-lg bg-blue-50 p-2 ring-1 ring-blue-200">
          <Tex>{String.raw`\cosh t = \frac{e^t + e^{-t}}{2}`}</Tex> = <span className="font-mono">{fmt(ch, 4)}</span>
        </div>
        <div className="rounded-lg bg-violet-50 p-2 ring-1 ring-violet-200">
          <Tex>{String.raw`\sinh t = \frac{e^t - e^{-t}}{2}`}</Tex> = <span className="font-mono">{fmt(sh, 4)}</span>
        </div>
        <div className="rounded-lg bg-amber-50 p-2 ring-1 ring-amber-200">
          {mode === 'hyperbola' ? (
            <><Tex>{String.raw`\cosh^2 t - \sinh^2 t`}</Tex> = <span className="font-mono">{fmt(ch * ch - sh * sh, 4)}</span></>
          ) : (
            <><Tex>{String.raw`\cos^2 t + \sin^2 t`}</Tex> = <span className="font-mono">{fmt(Math.cos(t) ** 2 + Math.sin(t) ** 2, 4)}</span></>
          )}
        </div>
      </div>
      <p className="text-sm text-slate-600">
        {mode === 'hyperbola'
          ? tr('점 (cosh t, sinh t) 는 t 가 변해도 항상 쌍곡선 위에 있습니다. 항등식의 부호가 삼각함수와 다른(− 대 +) 이유입니다.')
          : tr('삼각함수는 원 위를 돌고(주기적), 쌍곡함수는 쌍곡선을 따라 한없이 뻗어 갑니다. 위 탭과 비교해 보세요.')}
      </p>
    </div>
  );
}
