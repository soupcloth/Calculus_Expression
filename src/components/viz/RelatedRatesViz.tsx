import { useState } from 'react';
import type { VizProps } from '../../types/visualization';
import { fmt } from '../../lib/format';
import { usePlayback } from '../../hooks/usePlayback';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { PlaybackBar } from '../common/PlaybackBar';
import { Tex } from '../common/Tex';
import { useI18n } from '../../i18n';

/**
 * 벽에 기대 세운 사다리: x² + y² = L².
 * 양변을 시간 t 로 미분하면 2x·x′ + 2y·y′ = 0 이므로 y′ = −(x/y)·x′.
 * 바닥이 일정한 속력으로 밀려나도 꼭대기는 점점 더 빨리 내려온다.
 */
export function RelatedRatesViz({ info }: VizProps<'related-rates'>) {
  const { tr } = useI18n();
  const { ladder, x: xParam, speed: speedParam, viewport } = info.params;
  const [x0, setX0] = useState(xParam.initial);
  const [speed, setSpeed] = useState(speedParam.initial);

  const xEnd = ladder * 0.985;
  const pb = usePlayback(Math.max(500, ((xEnd - x0) / speed) * 1000));
  const x = x0 + pb.t * (xEnd - x0);
  const y = Math.sqrt(Math.max(ladder * ladder - x * x, 0));
  const dydt = -(x / y) * speed;

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        <Tex>{String.raw`x^2 + y^2 = ${ladder}^2,\quad \dfrac{dx}{dt} = ${fmt(speed, 2)}`}</Tex>
      </p>

      <div className="mx-auto max-w-[400px]">

        <Plot viewport={viewport} width={436} height={420} ariaLabel={tr('벽에 기댄 사다리')}>
        {({ x: sx, y: sy, inner, path }) => (
          <>
            <rect x={sx(-1)} y={inner.top} width={sx(0) - sx(-1)} height={inner.height} className="fill-slate-200" />
            <rect x={inner.left} y={sy(0)} width={inner.width} height={sy(-1) - sy(0)} className="fill-slate-200" />
            <path d={path([[x, 0], [0, y]])} className="fill-none stroke-amber-700" strokeWidth={5} strokeLinecap="round" />
            <path d={path([[0, 0], [x, 0]])} className="fill-none stroke-sky-500" strokeWidth={2} />
            <path d={path([[0, 0], [0, y]])} className="fill-none stroke-rose-500" strokeWidth={2} />
            <circle cx={sx(x)} cy={sy(0)} r={6} className="fill-sky-500" />
            <circle cx={sx(0)} cy={sy(y)} r={6} className="fill-rose-500" />
            <text x={sx(x / 2)} y={sy(0) - 8} textAnchor="middle" className="fill-sky-700 text-[12px] font-medium">x = {fmt(x, 2)}</text>
            <text x={sx(0) + 8} y={sy(y / 2)} className="fill-rose-700 text-[12px] font-medium">y = {fmt(y, 2)}</text>
            <text x={sx(x) + 10} y={sy(0) - 10} className="fill-sky-700 text-[11px]">→ x′</text>
          </>
        )}
      </Plot>

      </div>

      <PlaybackBar pb={pb} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Slider
          label={<>{tr('처음 위치')} <Tex>x</Tex></>}
          value={x0}
          onChange={(v) => {
            pb.reset();
            setX0(v);
          }}
          min={xParam.min}
          max={xParam.max}
          step={xParam.step}
          accentClass="accent-sky-500"
        />
        <Slider
          label={<>{tr('바닥이 밀리는 속력')} <Tex>{'dx/dt'}</Tex></>}
          value={speed}
          onChange={setSpeed}
          min={speedParam.min}
          max={speedParam.max}
          step={speedParam.step}
          accentClass="accent-sky-500"
        />
      </div>

      <div className="rounded-lg bg-rose-50 p-3 text-sm ring-1 ring-rose-200">
        <Tex>{String.raw`\dfrac{dy}{dt} = -\dfrac{x}{y}\,\dfrac{dx}{dt} = -\dfrac{${fmt(x, 2)}}{${fmt(y, 2)}} \cdot ${fmt(speed, 2)}`}</Tex> ={' '}
        <b className="font-mono">{fmt(dydt, 3)}</b>
        <p className="mt-1 text-slate-600">
          {tr('꼭대기가 내려오는 속력 |y′| 은 바닥이 벽에서 멀어질수록 커집니다 (y → 0 이면 발산).')}
        </p>
      </div>
    </div>
  );
}
