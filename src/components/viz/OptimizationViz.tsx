import { useMemo, useState, type ReactNode } from 'react';
import type { OptimizationExample, OptimizationKind, Viewport, VizProps } from '../../types/visualization';
import type { Pt } from '../../lib/sampling';
import type { PlotScales } from './Plot';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { ExampleTabs, initialTab } from '../common/ExampleTabs';
import { useI18n } from '../../i18n';

interface Model {
  /** 최적화할 양 (x 의 함수) */
  obj: (x: number) => number;
  goal: 'max' | 'min';
  objName: string;
  xName: string;
  setupLatex: string;
  optimalLatex: string;
  geoViewport: Viewport;
  objViewport: Viewport;
  geometry: (x: number, s: PlotScales, tr: (ko: string) => string) => ReactNode;
  /** 슬라이더 값에서 보여 줄 판독값 */
  readouts: (x: number) => { label: ReactNode; value: string }[];
}

const circlePts = (r: number): Pt[] => Array.from({ length: 181 }, (_, i) => [r * Math.cos((2 * Math.PI * i) / 180), r * Math.sin((2 * Math.PI * i) / 180)]);

const MODELS: Record<OptimizationKind, Model> = {
  farmer: {
    obj: (x) => 2 * x * (1200 - 4 * x),
    goal: 'max',
    objName: 'A(x)',
    xName: 'x',
    setupLatex: String.raw`A = 2xy,\quad 4x + y = 1200 \;\Rightarrow\; A(x) = 2400x - 8x^2`,
    optimalLatex: String.raw`A'(x) = 2400 - 16x = 0 \Rightarrow x = 150,\; A = 180{,}000`,
    geoViewport: { x: [-100, 1300], y: [-60, 960] },
    objViewport: { x: [0, 300], y: [0, 200000] },
    geometry: (x, { x: sx, y: sy, path }, tr) => {
      const w = 1200 - 4 * x;
      const poly: Pt[] = [[0, 0], [w, 0], [w, x], [0, 3 * x], [0, 0]];
      return (
        <>
          <path d={path(poly)} className="fill-indigo-100 stroke-indigo-600" strokeWidth={2.2} />
          <path d={path([[0, 3 * x], [w, x]])} className="fill-none stroke-sky-500" strokeWidth={4} />
          <text x={sx(w / 2)} y={sy(3 * x) - 6} textAnchor="middle" className="fill-sky-700 text-[11px] font-medium">{tr('강 (울타리 없음)')}</text>
        </>
      );
    },
    readouts: (x) => [
      { label: <Tex>y = 1200 - 4x</Tex>, value: fmt(1200 - 4 * x, 1) },
      { label: '넓이 A', value: fmt(2 * x * (1200 - 4 * x), 0) },
    ],
  },
  closest: {
    obj: (x) => (x - 3) ** 2 + x,
    goal: 'min',
    objName: 'd²(x)',
    xName: 'x',
    setupLatex: String.raw`d^2 = (x-3)^2 + (\sqrt{x})^2 = (x-3)^2 + x`,
    optimalLatex: String.raw`f'(x) = 2x - 5 = 0 \Rightarrow x = \tfrac{5}{2}`,
    geoViewport: { x: [-0.5, 7], y: [-1, 3.2] },
    objViewport: { x: [0, 6], y: [0, 12] },
    geometry: (x, { x: sx, y: sy, path }) => {
      const curve: Pt[] = Array.from({ length: 200 }, (_, i) => [(7 * i) / 199, Math.sqrt((7 * i) / 199)]);
      return (
        <>
          <path d={path(curve)} className="fill-none stroke-slate-600" strokeWidth={2.2} />
          <path d={path([[3, 0], [x, Math.sqrt(x)]])} className="fill-none stroke-violet-600" strokeWidth={2.4} />
          <circle cx={sx(3)} cy={sy(0)} r={5.5} className="fill-slate-900" />
          <text x={sx(3)} y={sy(0) - 9} textAnchor="middle" className="fill-slate-700 text-[11px] font-medium">(3, 0)</text>
          <circle cx={sx(x)} cy={sy(Math.sqrt(x))} r={6} className="fill-amber-500 stroke-white" strokeWidth={1.5} />
        </>
      );
    },
    readouts: (x) => [
      { label: <Tex>{String.raw`(x,\sqrt{x})`}</Tex>, value: `(${fmt(x, 2)}, ${fmt(Math.sqrt(x), 3)})` },
      { label: '거리 d', value: fmt(Math.sqrt((x - 3) ** 2 + x), 4) },
    ],
  },
  rectangle: {
    obj: (h) => h * Math.sqrt(Math.max(0, 4 - h * h)),
    goal: 'max',
    objName: 'A(h)',
    xName: 'h',
    setupLatex: String.raw`b = \sqrt{4r^2 - h^2},\; A(h) = h\sqrt{4r^2 - h^2}\quad (r = 1)`,
    optimalLatex: String.raw`A'(h) = 0 \Rightarrow h = \sqrt{2}\,r = b : \text{정사각형}`,
    geoViewport: { x: [-1.6, 1.6], y: [-1.3, 1.3] },
    objViewport: { x: [0, 2], y: [0, 2.3] },
    geometry: (h, { path }) => {
      const b = Math.sqrt(Math.max(0, 4 - h * h));
      const rect: Pt[] = [[-b / 2, -h / 2], [b / 2, -h / 2], [b / 2, h / 2], [-b / 2, h / 2], [-b / 2, -h / 2]];
      return (
        <>
          <path d={path(circlePts(1))} className="fill-none stroke-slate-600" strokeWidth={2.2} />
          <path d={path(rect)} className="fill-indigo-100 stroke-indigo-600" strokeWidth={2.2} />
        </>
      );
    },
    readouts: (h) => [
      { label: <Tex>{String.raw`b = \sqrt{4 - h^2}`}</Tex>, value: fmt(Math.sqrt(Math.max(0, 4 - h * h)), 4) },
      { label: '넓이 A', value: fmt(h * Math.sqrt(Math.max(0, 4 - h * h)), 4) },
    ],
  },
};

/** 최적화: 슬라이더로 변수를 움직이며 그림(왼쪽)과 목적함수 그래프(오른쪽)의 극값이 일치하는 모습을 본다 */
export function OptimizationViz({ info, options }: VizProps<'optimization'>) {
  const { tr } = useI18n();
  const { examples, initialExampleId } = info.params;
  const [activeId, setActiveId] = useState(() => initialTab(examples, options.example, initialExampleId));
  const ex = examples.find((e) => e.id === activeId) ?? examples[0];
  return (
    <div className="space-y-4">
      <ExampleTabs items={examples} activeId={ex.id} onChange={setActiveId} ariaLabel={tr('최적화 예제')} />
      <Panel key={ex.id} ex={ex} />
    </div>
  );
}

function Panel({ ex }: { ex: OptimizationExample }) {
  const { tr } = useI18n();
  const m = MODELS[ex.kind];
  const [x, setX] = useState(ex.x.initial);

  const curve = useMemo<Pt[]>(() => {
    const [lo, hi] = m.objViewport.x;
    return Array.from({ length: 300 }, (_, i) => {
      const t = lo + ((hi - lo) * i) / 299;
      return [t, m.obj(t)] as Pt;
    });
  }, [m]);
  const best = useMemo(() => {
    let bx = ex.x.min;
    let bv = m.obj(bx);
    for (let t = ex.x.min; t <= ex.x.max; t += (ex.x.max - ex.x.min) / 2000) {
      const v = m.obj(t);
      if (m.goal === 'max' ? v > bv : v < bv) {
        bx = t;
        bv = v;
      }
    }
    return { x: bx, v: bv };
  }, [m, ex.x.min, ex.x.max]);

  const v = m.obj(x);
  const gap = Math.abs(x - best.x) < (ex.x.max - ex.x.min) * 0.01;

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600">
        <Tex>{m.setupLatex}</Tex>
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        <Plot viewport={m.geoViewport} height={300} ariaLabel={tr('문제 상황 그림')} xTicks={[]} yTicks={[]}>
          {(s) => m.geometry(x, s, tr)}
        </Plot>
        <Plot viewport={m.objViewport} height={300} ariaLabel={`${m.objName} ${tr('그래프')}`}>
          {({ x: sx, y: sy, path }) => (
            <>
              <path d={path(curve)} className="fill-none stroke-slate-600" strokeWidth={2.2} />
              <circle cx={sx(best.x)} cy={sy(best.v)} r={7} className="fill-none stroke-emerald-600" strokeWidth={2.2} />
              <circle cx={sx(x)} cy={sy(v)} r={5.5} className="fill-amber-500 stroke-white" strokeWidth={1.5} />
            </>
          )}
        </Plot>
      </div>

      <Slider label={<><Tex>{m.xName}</Tex> {tr('의 값')}</>} value={x} onChange={setX} min={ex.x.min} max={ex.x.max} step={ex.x.step} />

      <div className="grid gap-2 text-sm sm:grid-cols-3">
        {m.readouts(x).map((r, i) => (
          <div key={i} className="rounded-lg bg-slate-50 p-2 ring-1 ring-slate-200">
            {typeof r.label === 'string' ? tr(r.label) : r.label} = <span className="font-mono">{r.value}</span>
          </div>
        ))}
        <div className={`rounded-lg p-2 ring-1 ${gap ? 'bg-emerald-50 ring-emerald-200' : 'bg-amber-50 ring-amber-200'}`}>
          {m.objName} = <span className="font-mono">{fmt(v, 3)}</span> {gap ? tr('← 최적!') : ''}
        </div>
      </div>
      <p className="text-sm text-slate-700">
        {m.goal === 'max' ? tr('최댓값') : tr('최솟값')}: <Tex>{tr(m.optimalLatex)}</Tex>
      </p>
      <p className="text-sm text-slate-500">{ex.note}</p>
    </div>
  );
}
