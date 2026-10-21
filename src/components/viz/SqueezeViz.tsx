import { useCallback, useMemo, useState } from 'react';
import type { VizProps } from '../../types/visualization';
import { FUNCTIONS } from '../../lib/functions';
import { sampleSegments, type Pt } from '../../lib/sampling';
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
 * 조임 정리: 경계 b_t(x) = (1 − t)·1 + t·envelope(x) 를 애니메이션으로 줄여
 * sin(1/x) (±1 사이 진동) 이 x² sin(1/x) (±x² 사이) 로 눌려 0 에 수렴하는 과정을 보여준다.
 */
export function SqueezeViz({ info }: VizProps<'squeeze'>) {
  const { tr } = useI18n();
  const { envelope, oscillator, a, window: win, durationMs, viewport } = info.params;
  const env = FUNCTIONS[envelope];
  const osc = FUNCTIONS[oscillator];

  const pb = usePlayback(durationMs);
  const s = easeInOutCubic(pb.t);
  const [r, setR] = useState(win.initial);

  const bound = useCallback((x: number) => 1 - s + s * env.f(x), [s, env]);
  const h = useCallback((x: number) => bound(x) * osc.f(x), [bound, osc]);

  const curve = useMemo(
    () => sampleSegments(h, viewport.x, { breaks: [a], oscillateNear: a, samples: 900 }),
    [h, viewport.x, a],
  );
  const upper = useMemo(() => sampleSegments(bound, viewport.x, { samples: 200 })[0] ?? [], [bound, viewport.x]);
  const lower = useMemo(() => upper.map(([x, y]): Pt => [x, -y]), [upper]);

  // |x − a| < r 에서 |h(x)| 의 상한 = 경계 함수의 최댓값
  const windowBound = useMemo(() => {
    let m = 0;
    for (let i = 0; i <= 64; i++) m = Math.max(m, Math.abs(bound(a - r + (2 * r * i) / 64)));
    return m;
  }, [a, r, bound]);

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        <Tex>{String.raw`h_t(x) = \big((1-t)\cdot 1 + t\cdot ${env.latex}\big)\,${osc.latex}`}</Tex>
      </p>

      <Plot viewport={viewport} ariaLabel={tr('조임 정리 애니메이션')}>
        {({ x, y, inner, path, paths, band }) => (
          <>
            <path d={band(upper, lower)} className="fill-violet-300/20" />
            {/* 관찰 창 |x − a| < r */}
            <rect x={x(a - r)} width={x(a + r) - x(a - r)} y={inner.top} height={inner.height} className="fill-amber-200/30" />
            <rect
              x={x(a - r)}
              width={x(a + r) - x(a - r)}
              y={y(windowBound)}
              height={y(-windowBound) - y(windowBound)}
              className="fill-none stroke-amber-500"
              strokeDasharray="4 3"
            />
            <path d={paths(curve)} className="fill-none stroke-slate-800" strokeWidth={0.9} />
            <path d={path(upper)} className="fill-none stroke-violet-600" strokeWidth={2.5} />
            <path d={path(lower)} className="fill-none stroke-violet-600" strokeWidth={2.5} />
            <circle cx={x(a)} cy={y(0)} r={4} className="fill-rose-500" />
          </>
        )}
      </Plot>

      <Legend
        items={[
          { label: <>{tr('경계')} <Tex>{String.raw`\pm b_t(x)`}</Tex></>, swatch: 'bg-violet-600' },
          { label: <>{tr('진동 함수')} <Tex>{'h_t(x)'}</Tex></>, swatch: 'bg-slate-800' },
          { label: <>{tr('관찰 창')} <Tex>{String.raw`|x-a|<r`}</Tex></>, swatch: 'bg-amber-200' },
        ]}
      />

      <PlaybackBar pb={pb} />

      <Slider
        label={<>{tr('관찰 창 반경')} <Tex>r</Tex></>}
        value={r}
        onChange={setR}
        min={win.min}
        max={win.max}
        step={win.step}
        accentClass="accent-amber-500"
      />

      <div className="rounded-lg bg-slate-50 p-3 text-sm leading-relaxed text-slate-700 ring-1 ring-slate-200">
        <p>
          <Tex>{String.raw`|x - ${a}| < r`}</Tex> {tr('이면')} <Tex>{String.raw`|h_t(x)| \le`}</Tex>{' '}
          <span className="font-mono font-semibold">{fmt(windowBound, 4)}</span>
        </p>
        <p className="mt-1 text-slate-600">
          {s < 0.02
            ? tr('sin(1/x) 는 ±1 사이를 무한히 진동합니다. r 을 줄여도 상한이 1 에서 줄지 않으니 극한이 존재하지 않습니다 (DNE).')
            : s > 0.98
              ? tr('이제 경계가 ±x² 입니다. r 을 줄이면 상한 r² 이 0 으로 가므로, 조임 정리에 의해 lim x² sin(1/x) = 0.')
              : tr('경계 함수가 1 에서 x² 로 조여지는 중…')}
        </p>
      </div>
    </div>
  );
}
