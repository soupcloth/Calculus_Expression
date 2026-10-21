import { useMemo, useState } from 'react';
import type { LHospitalExample, VizProps } from '../../types/visualization';
import { LHOSPITAL } from '../../lib/calculus3';
import { sampleSegments } from '../../lib/sampling';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { Legend } from '../common/Legend';
import { ExampleTabs, initialTab } from '../common/ExampleTabs';
import { useI18n } from '../../i18n';

/**
 * 로피탈: a 에 가까이 확대할수록 f, g 는 직선처럼 보이고, 두 직선의 기울기 비 f′/g′ 가
 * 몫 f/g 의 극한을 알려 준다. 슬라이더 h 는 a 로부터의 거리(로그 스케일).
 */
export function LHospitalViz({ info, options }: VizProps<'lhospital'>) {
  const { tr } = useI18n();
  const { examples, initialExampleId } = info.params;
  const [activeId, setActiveId] = useState(() => initialTab(examples, options.example, initialExampleId));
  const ex = examples.find((e) => e.id === activeId) ?? examples[0];
  return (
    <div className="space-y-4">
      <ExampleTabs items={examples} activeId={ex.id} onChange={setActiveId} ariaLabel={tr('로피탈 예제')} />
      <Panel key={ex.id} ex={ex} />
    </div>
  );
}

function Panel({ ex }: { ex: LHospitalExample }) {
  const { tr } = useI18n();
  const P = LHOSPITAL[ex.pair];
  const [e10, setE10] = useState(ex.h.initial);
  const h = 10 ** e10;
  const x = ex.a + h;
  const w = 3 * h;

  const lo = ex.a - w;
  const hi = ex.a + w;
  const fSegs = useMemo(() => sampleSegments(P.f, [lo, hi], { samples: 200 }), [P, lo, hi]);
  const gSegs = useMemo(() => sampleSegments(P.g, [lo, hi], { samples: 200 }), [P, lo, hi]);
  const yMax = useMemo(() => {
    let m = 0;
    for (const seg of [...fSegs, ...gSegs]) for (const [, py] of seg) m = Math.max(m, Math.abs(py));
    return m > 0 ? m * 1.15 : 1;
  }, [fSegs, gSegs]);

  const rows = [
    { name: <Tex>{String.raw`\frac{f(x)}{g(x)}`}</Tex>, v: P.f(x) / P.g(x), note: tr('원래 몫') },
    { name: <Tex>{String.raw`\frac{f'(x)}{g'(x)}`}</Tex>, v: P.df(x) / P.dg(x), note: tr('로피탈 1번') },
    { name: <Tex>{String.raw`\frac{f''(x)}{g''(x)}`}</Tex>, v: P.ddf(x) / P.ddg(x), note: tr('로피탈 2번') },
  ];

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600">
        <Tex>{String.raw`\lim_{x \to ${ex.aLatex}} \frac{${ex.fLatex}}{${ex.gLatex}}`}</Tex>
        {' '}— <Tex>{String.raw`x = a + h`}</Tex> {tr('에서 확대해 봅니다.')}
      </p>

      <Plot viewport={{ x: [lo, hi], y: [-yMax, yMax] }} height={260} ariaLabel={tr('a 근처로 확대한 f 와 g')}>
        {({ x: sx, y: sy, path, paths }) => (
          <>
            <path d={paths(fSegs)} className="fill-none stroke-blue-600" strokeWidth={2.4} />
            <path d={paths(gSegs)} className="fill-none stroke-rose-500" strokeWidth={2.4} />
            <path d={path([[x, -yMax], [x, yMax]])} className="fill-none stroke-amber-500" strokeDasharray="4 3" />
            <circle cx={sx(x)} cy={sy(P.f(x))} r={5} className="fill-blue-600" />
            <circle cx={sx(x)} cy={sy(P.g(x))} r={5} className="fill-rose-500" />
          </>
        )}
      </Plot>
      <Legend
        items={[
          { label: <><Tex>f(x)</Tex> {tr('(분자)')}</>, swatch: 'bg-blue-600' },
          { label: <><Tex>g(x)</Tex> {tr('(분모)')}</>, swatch: 'bg-rose-500' },
        ]}
      />

      <Slider
        label={<><Tex>{String.raw`h = x - a`}</Tex> {tr('(작을수록 확대)')}</>}
        value={e10}
        onChange={setE10}
        min={ex.h.min}
        max={ex.h.max}
        step={ex.h.step}
        format={() => `h = ${h.toExponential(1)}`}
      />

      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-500">
            <th className="py-1 font-medium">{tr('식')}</th>
            <th className="py-1 font-medium">{tr('x = a + h 에서의 값')}</th>
            <th className="py-1 font-medium">{tr('비고')}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-slate-200">
              <td className="py-1.5">{r.name}</td>
              <td className="py-1.5 font-mono">{Number.isFinite(r.v) ? fmt(r.v, 5) : tr('정의 안 됨')}</td>
              <td className="py-1.5 text-slate-500">{r.note}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="rounded-lg bg-emerald-50 p-2 text-sm text-emerald-900 ring-1 ring-emerald-200">
        {tr('극한값 =')} <Tex>{ex.limitLatex}</Tex> ≈ <span className="font-mono">{fmt(ex.limit, 5)}</span> {tr('— h 를 줄이면 위 세 줄 중')} <strong>{tr('부정형이 풀린 줄')}</strong>{tr('이 이 값에 수렴합니다.')}
      </p>
      <p className="text-sm text-slate-500">{ex.note}</p>
    </div>
  );
}
