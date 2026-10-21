import { useMemo, useState } from 'react';
import type { ImplicitBranch, Viewport, VizProps } from '../../types/visualization';
import { lineThrough } from '../../lib/geometry';
import { fmt } from '../../lib/format';
import type { Pt } from '../../lib/sampling';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { ExampleTabs } from '../common/ExampleTabs';
import { useI18n } from '../../i18n';

const pointAt = (t: number): Pt => [(6 * t) / (1 + t ** 3), (6 * t * t) / (1 + t ** 3)];

/** 매개변수 t 로 데카르트의 잎사귀 전체를 그린다 (t = −1 + eᵘ 와 t = −1 − eᵘ 두 가지 팔) */
function buildCurve(): Pt[][] {
  const segs: Pt[][] = [];
  for (const dir of [1, -1]) {
    const seg: Pt[] = [];
    for (let i = 0; i <= 1600; i++) {
      const u = -7 + (16 * i) / 1600;
      const [px, py] = pointAt(-1 + dir * Math.exp(u));
      if (Number.isFinite(px) && Number.isFinite(py) && Math.abs(px) < 60 && Math.abs(py) < 60) seg.push([px, py]);
    }
    segs.push(seg);
  }
  return segs;
}

/**
 * x³ + y³ = 6xy 위의 점을 움직이며 음함수 미분으로 얻은 기울기
 *   y′ = (2y − x²) / (y² − 2x)
 * 가 실제 접선과 일치함을 확인한다. y² = 2x 인 점에서는 분모가 0 이 되어 수직 접선.
 */
export function ImplicitTangentViz({ info }: VizProps<'implicit-tangent'>) {
  const { tr } = useI18n();
  const { branches, viewport } = info.params;
  const [branchId, setBranchId] = useState(branches[0].id);
  const branch = branches.find((b) => b.id === branchId) ?? branches[0];
  return (
    <div className="space-y-4">
      <ExampleTabs items={branches} activeId={branch.id} onChange={setBranchId} ariaLabel={tr('곡선의 부분')} />
      <Panel key={branch.id} branch={branch} viewport={viewport} />
    </div>
  );
}

function Panel({ branch, viewport }: { branch: ImplicitBranch; viewport: Viewport }) {
  const { tr } = useI18n();
  const [t, setT] = useState(branch.t.initial);
  const curve = useMemo(buildCurve, []);

  const [px, py] = pointAt(t);
  const num = 2 * py - px * px;
  const den = py * py - 2 * px;
  const vertical = Math.abs(den) < 1e-6;
  const m = vertical ? Infinity : num / den;
  const residual = px ** 3 + py ** 3 - 6 * px * py;

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        <Tex>{String.raw`x^3 + y^3 = 6xy`}</Tex>
      </p>

      <div className="mx-auto max-w-[400px]">

        <Plot viewport={viewport} width={436} height={420} ariaLabel={tr('데카르트의 잎사귀와 접선')}>
        {({ x, y, path, paths }) => (
          <>
            <path d={paths(curve)} className="fill-none stroke-indigo-600" strokeWidth={2.4} />
            <path d={path(lineThrough(px, py, m, viewport.x, viewport.y))} className="fill-none stroke-amber-500" strokeWidth={2.2} />
            <circle cx={x(px)} cy={y(py)} r={6} className="fill-rose-500" />
          </>
        )}
      </Plot>

      </div>

      <Slider
        label={<>{tr('곡선 위의 위치 (매개변수')} <Tex>t</Tex>)</>}
        value={t}
        onChange={setT}
        min={branch.t.min}
        max={branch.t.max}
        step={branch.t.step}
        format={(v) => `t = ${fmt(v, 2)}`}
      />

      <div className="rounded-lg bg-slate-50 p-3 text-sm leading-relaxed text-slate-700 ring-1 ring-slate-200">
        <p>
          {tr('양변을 x 로 미분 (y 는 x 의 함수!):')} <Tex>{String.raw`3x^2 + 3y^2 y' = 6y + 6x y'`}</Tex>
        </p>
        <p className="mt-1">
          {tr('y′ 에 대해 정리:')} <Tex>{String.raw`y' = \dfrac{2y - x^2}{y^2 - 2x}`}</Tex>
        </p>
        <p className="mt-2">
          {tr('점')} <span className="font-mono">({fmt(px, 3)}, {fmt(py, 3)})</span> {tr('에서')}{' '}
          <Tex>{String.raw`y' = \dfrac{${fmt(num, 3)}}{${fmt(den, 3)}}`}</Tex> ={' '}
          <b className="font-mono">{vertical ? tr('수직 접선 (분모 = 0)') : fmt(m, 4)}</b>
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {tr('곡선 위에 있는지 확인:')} <Tex>{String.raw`x^3+y^3-6xy`}</Tex> = <span className="font-mono">{fmt(residual, 6)}</span>
        </p>
      </div>
    </div>
  );
}
