import { useMemo, useState } from 'react';
import type { DifferentiabilityExample, VizProps } from '../../types/visualization';
import { FUNCTIONS } from '../../lib/functions';
import { sampleSegments } from '../../lib/sampling';
import { lineThrough } from '../../lib/geometry';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { Legend, StatusBanner } from '../common/Legend';
import { ExampleTabs, initialTab } from '../common/ExampleTabs';
import { useI18n } from '../../i18n';

type Verdict = { ok: boolean; text: string };

function judge(left: number, right: number, tr: (ko: string, vars?: Record<string, string | number>) => string): Verdict {
  const big = 50;
  if (Math.abs(left) > big && Math.abs(right) > big && Math.sign(left) === Math.sign(right)) {
    return { ok: false, text: tr('양쪽 기울기가 모두 {s} 로 발산 → 수직 접선, f′(a) 가 존재하지 않음', { s: left > 0 ? '+∞' : '−∞' }) };
  }
  if (Math.abs(left - right) < 0.05 * Math.max(1, Math.abs(left))) {
    return { ok: true, text: tr('좌·우 기울기가 ≈ {v} 로 일치 → 미분가능', { v: fmt((left + right) / 2, 3) }) };
  }
  return { ok: false, text: tr('좌미분계수 ≠ 우미분계수 (또는 발산) → 이 점에서 미분 불가능') };
}

/**
 * 좌·우 할선의 기울기가 같은 값으로 수렴해야 미분가능 (Remark 2.3.3).
 * 뾰족점, 불연속, 수직 접선에서는 두 기울기가 갈라지거나 발산한다.
 */
export function DifferentiabilityViz({ info, options }: VizProps<'differentiability'>) {
  const { tr } = useI18n();
  const { examples, initialExampleId } = info.params;
  const [activeId, setActiveId] = useState(() => initialTab(examples, options.example, initialExampleId));
  const ex = examples.find((e) => e.id === activeId) ?? examples[0];
  return (
    <div className="space-y-4">
      <ExampleTabs items={examples} activeId={ex.id} onChange={setActiveId} ariaLabel={tr('미분가능성 예제')} />
      <Panel key={ex.id} ex={ex} />
    </div>
  );
}

function Panel({ ex }: { ex: DifferentiabilityExample }) {
  const { tr } = useI18n();
  const { f } = FUNCTIONS[ex.fn];
  const { a, viewport } = ex;
  const [k, setK] = useState(0.2);
  const hMax = (viewport.x[1] - viewport.x[0]) / 6;
  const h = hMax * 10 ** (-3 * k);

  const curve = useMemo(
    () => sampleSegments(f, viewport.x, { samples: 800, yClip: 1e3, breaks: ex.breakAtA ? [a] : [] }),
    [f, viewport.x, a, ex.breakAtA],
  );

  const fa = f(a);
  const right = (f(a + h) - fa) / h;
  const left = (f(a - h) - fa) / -h;
  const verdict = judge(left, right, tr);

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        <Tex>{ex.fnLatex}</Tex>
        <span className="mx-2 text-slate-300">|</span>
        <Tex>{`a = ${a}`}</Tex>
      </p>

      <Plot viewport={viewport} ariaLabel={`${ex.label} ${tr('그래프')}`}>
        {({ x, y, path, paths }) => (
          <>
            <path d={path(lineThrough(a, fa, left, viewport.x, viewport.y))} className="fill-none stroke-sky-500" strokeWidth={2} />
            <path d={path(lineThrough(a, fa, right, viewport.x, viewport.y))} className="fill-none stroke-fuchsia-500" strokeWidth={2} />
            <path d={paths(curve)} className="fill-none stroke-slate-800" strokeWidth={2.4} />
            {ex.markers?.map((m, i) => (
              <circle key={i} cx={x(m.x)} cy={y(m.y)} r={5} strokeWidth={2} className={m.filled ? 'fill-slate-800 stroke-slate-800' : 'fill-white stroke-slate-800'} />
            ))}
            <circle cx={x(a - h)} cy={y(f(a - h))} r={5} className="fill-sky-500" />
            <circle cx={x(a + h)} cy={y(f(a + h))} r={5} className="fill-fuchsia-500" />
            <circle cx={x(a)} cy={y(fa)} r={5.5} className="fill-slate-900" />
          </>
        )}
      </Plot>

      <Legend
        items={[
          { label: tr('왼쪽 할선'), swatch: 'bg-sky-500' },
          { label: tr('오른쪽 할선'), swatch: 'bg-fuchsia-500' },
        ]}
      />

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
          {tr('좌:')} <Tex>{String.raw`\frac{f(a-h)-f(a)}{-h}`}</Tex> = <span className="font-mono">{fmt(left, 3)}</span>
        </div>
        <div className="rounded-lg bg-fuchsia-50 p-2 ring-1 ring-fuchsia-200">
          {tr('우:')} <Tex>{String.raw`\frac{f(a+h)-f(a)}{h}`}</Tex> = <span className="font-mono">{fmt(right, 3)}</span>
        </div>
      </div>

      <StatusBanner ok={verdict.ok}>{verdict.text}</StatusBanner>
      <p className="text-sm text-slate-600">{ex.note}</p>
    </div>
  );
}
