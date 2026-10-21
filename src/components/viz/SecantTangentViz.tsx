import { useMemo, useState } from 'react';
import type { VizProps } from '../../types/visualization';
import { FUNCTIONS, derivativeOf } from '../../lib/functions';
import { sampleSegments } from '../../lib/sampling';
import { lineThrough } from '../../lib/geometry';
import { easeInOutCubic } from '../../lib/numeric';
import { fmt } from '../../lib/format';
import { usePlayback } from '../../hooks/usePlayback';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { PlaybackBar } from '../common/PlaybackBar';
import { Tex } from '../common/Tex';
import { Legend } from '../common/Legend';
import { useI18n } from '../../i18n';

/**
 * 할선 → 접선: 두 번째 점을 오른쪽/왼쪽에서 a 로 접근시키면 할선의 기울기
 * (f(a+h) − f(a)) / h 가 f′(a) 로 수렴한다. 애니메이션의 진행도가 h 를 로그 스케일로 줄인다.
 */
export function SecantTangentViz({ info }: VizProps<'secant-tangent'>) {
  const { tr } = useI18n();
  const { fn, a: aParam, h0, durationMs, viewport } = info.params;
  const { f, latex } = FUNCTIONS[fn];
  const df = derivativeOf(fn);

  const [a, setA] = useState(aParam.initial);
  const [side, setSide] = useState<1 | -1>(1);
  const pb = usePlayback(durationMs);
  const h = side * h0 * 10 ** (-3 * easeInOutCubic(pb.t));

  const curve = useMemo(() => sampleSegments(f, viewport.x, { samples: 600, yClip: 1e3 }), [f, viewport.x]);
  const fa = f(a);
  const fq = f(a + h);
  const mSec = (fq - fa) / h;
  const mTan = df(a);
  const secant = lineThrough(a, fa, mSec, viewport.x, viewport.y);
  const tangent = lineThrough(a, fa, mTan, viewport.x, viewport.y);

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        <Tex>{String.raw`f(x) = ${latex}`}</Tex>
      </p>

      <Plot viewport={viewport} ariaLabel={tr('할선이 접선으로 수렴하는 그래프')}>
        {({ x, y, path, paths }) => (
          <>
            <path d={path(tangent)} className="fill-none stroke-amber-500" strokeWidth={2} strokeDasharray="6 4" />
            <path d={paths(curve)} className="fill-none stroke-slate-500" strokeWidth={2} />
            <path d={path(secant)} className="fill-none stroke-violet-600" strokeWidth={2.2} />
            <circle cx={x(a)} cy={y(fa)} r={5.5} className="fill-slate-900" />
            <circle cx={x(a + h)} cy={y(fq)} r={5.5} className="fill-violet-600" />
            <text x={x(a)} y={y(fa) + 18} textAnchor="middle" className="fill-slate-700 text-[11px] font-medium">
              (a, f(a))
            </text>
          </>
        )}
      </Plot>

      <Legend
        items={[
          { label: <>{tr('할선 (기울기')} <Tex>{String.raw`\frac{f(a+h)-f(a)}{h}`}</Tex>)</>, swatch: 'bg-violet-600' },
          { label: <>{tr('접선 (기울기')} <Tex>{"f'(a)"}</Tex>)</>, swatch: 'bg-amber-500' },
        ]}
      />

      <PlaybackBar pb={pb} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Slider
          label={<>{tr('접점')} <Tex>a</Tex></>}
          value={a}
          onChange={setA}
          min={aParam.min}
          max={aParam.max}
          step={aParam.step}
        />
        <div className="flex items-end gap-2 text-sm">
          <span className="text-slate-600">{tr('접근 방향')}</span>
          {([1, -1] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSide(s)}
              className={`rounded-lg px-3 py-1.5 ring-1 ${side === s ? 'bg-slate-900 text-white ring-slate-900' : 'bg-white ring-slate-200 hover:bg-slate-50'}`}
            >
              {s === 1 ? tr('오른쪽 (h > 0)') : tr('왼쪽 (h < 0)')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-2 text-sm sm:grid-cols-3">
        <div className="rounded-lg bg-slate-50 p-2 ring-1 ring-slate-200">
          <Tex>h</Tex> = <span className="font-mono">{fmt(h, 5)}</span>
        </div>
        <div className="rounded-lg bg-violet-50 p-2 ring-1 ring-violet-200">
          {tr('할선 기울기 =')} <span className="font-mono">{fmt(mSec, 5)}</span>
        </div>
        <div className="rounded-lg bg-amber-50 p-2 ring-1 ring-amber-200">
          <Tex>{"f'(a)"}</Tex> = <span className="font-mono">{fmt(mTan, 5)}</span>
        </div>
      </div>
      <p className="text-sm text-slate-700">
        {tr('접선의 방정식:')} <Tex>{String.raw`y = ${fmt(mTan, 3)}\,(x - ${fmt(a, 2)}) + ${fmt(fa, 3)}`}</Tex>
      </p>
      <p className="text-sm text-slate-600">
        {tr('차이')}<Tex>{String.raw`|m_{\text{sec}} - f'(a)|`}</Tex> = <span className="font-mono">{fmt(Math.abs(mSec - mTan), 5)}</span>
        {' — '}{tr('h 가 0 에 가까워질수록 할선이 접선에 겹쳐집니다.')}
      </p>
    </div>
  );
}
