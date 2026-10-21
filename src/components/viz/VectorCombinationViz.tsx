import { useRef, useState } from 'react';
import type { Vec2, VizProps } from '../../types/visualization';
import { combinationOf, isZeroVec } from '../../lib/linalg2d';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Arrow } from './Arrow';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { StatusBanner } from '../common/Legend';
import { useI18n } from '../../i18n';

const PRESETS: { label: string; v1: Vec2; v2: Vec2 }[] = [
  { label: '독립 (Span = ℝ²)', v1: [2, 1], v2: [-1, 2] },
  { label: '종속 (Span = 직선)', v1: [2, 1], v2: [-4, -2] },
  { label: '표준기저 e₁, e₂', v1: [1, 0], v2: [0, 1] },
];

/**
 * A = [v1 v2] 의 열들의 일차결합 c1·v1 + c2·v2 로 목표 b 에 도달할 수 있는가?
 *   b ∈ Span{v1, v2}  ⇔  벡터방정식 c1 v1 + c2 v2 = b 가 해를 가짐  ⇔  Ax = b 가 consistent.
 * 그래프를 클릭(드래그)하면 b 를 옮길 수 있다.
 */
export function VectorCombinationViz({ info }: VizProps<'vector-combination'>) {
  const { tr } = useI18n();
  const { viewport } = info.params;
  const [v1, setV1] = useState<Vec2>(info.params.v1);
  const [v2, setV2] = useState<Vec2>(info.params.v2);
  const [b, setB] = useState<Vec2>(info.params.b);
  const [c1, setC1] = useState(0);
  const [c2, setC2] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const dragging = useRef(false);

  const res = combinationOf(v1, v2, b);
  const tip1: Vec2 = [c1 * v1[0], c1 * v1[1]];
  const sum: Vec2 = [tip1[0] + c2 * v2[0], tip1[1] + c2 * v2[1]];
  const reached = Math.hypot(sum[0] - b[0], sum[1] - b[1]) < 0.12;
  const round = (v: number) => Math.round(v * 2) / 2;

  const onPointer = (kind: 'down' | 'move' | 'up', p: { x: number; y: number }) => {
    if (kind === 'down') dragging.current = true;
    if (kind === 'up') dragging.current = false;
    if (dragging.current && kind !== 'up') setB([round(p.x), round(p.y)]);
  };

  const dir = !isZeroVec(v1) ? v1 : v2;
  const R = 50; // 직선을 화면 끝까지 그리기 위한 배율

  const vecSlider = (label: string, value: number, on: (v: number) => void) => (
    <Slider key={label} label={<Tex>{label}</Tex>} value={value} onChange={on} min={-4} max={4} step={0.5} />
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button key={p.label} type="button" onClick={() => { setV1(p.v1); setV2(p.v2); setC1(0); setC2(0); }} className="rounded-lg bg-white px-3 py-1.5 text-sm ring-1 ring-slate-200 hover:bg-slate-50">
            {tr(p.label)}
          </button>
        ))}
        <span className="self-center text-xs text-slate-500">{tr('그래프를 클릭/드래그하면 목표 b 가 이동합니다')}</span>
      </div>

      <Plot viewport={viewport} width={520} height={388} ariaLabel={tr('벡터의 일차결합')} onPlotPointer={onPointer}>
        {({ x, y, inner }) => {
          const O = { x: x(0), y: y(0) };
          const P = (v: Vec2) => ({ x: x(v[0]), y: y(v[1]) });
          const a = P(v1), bb = P(v2), t1 = P(tip1), s = P(sum), tb = P(b);
          return (
            <>
              {res.independent ? (
                <rect x={inner.left} y={inner.top} width={inner.width} height={inner.height} className="fill-emerald-200/25" />
              ) : (
                !isZeroVec(dir) && <line x1={x(-R * dir[0])} y1={y(-R * dir[1])} x2={x(R * dir[0])} y2={y(R * dir[1])} className="stroke-emerald-400" strokeWidth={8} strokeOpacity={0.35} />
              )}
              {/* c1 v1 + c2 v2 를 이어 붙인 경로 */}
              <line x1={t1.x} y1={t1.y} x2={s.x} y2={s.y} className="stroke-rose-300" strokeWidth={2} strokeDasharray="4 3" />
              <Arrow x1={O.x} y1={O.y} x2={t1.x} y2={t1.y} className="text-indigo-300" width={2.6} />
              <Arrow x1={O.x} y1={O.y} x2={a.x} y2={a.y} className="text-indigo-600" />
              <Arrow x1={O.x} y1={O.y} x2={bb.x} y2={bb.y} className="text-rose-600" />
              <text x={a.x + 6} y={a.y - 6} className="fill-indigo-700 text-[12px] font-semibold">v₁</text>
              <text x={bb.x + 6} y={bb.y - 6} className="fill-rose-700 text-[12px] font-semibold">v₂</text>
              <circle cx={s.x} cy={s.y} r={5} className="fill-slate-800" />
              <rect x={tb.x - 7} y={tb.y - 7} width={14} height={14} transform={`rotate(45 ${tb.x} ${tb.y})`} className={reached ? 'fill-emerald-400 stroke-emerald-700' : 'fill-amber-300 stroke-amber-600'} strokeWidth={2} />
              <text x={tb.x + 10} y={tb.y - 8} className="fill-amber-700 text-[12px] font-semibold">b</text>
            </>
          );
        }}
      </Plot>

      <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {vecSlider(tr('v_1 의 x'), v1[0], (v) => setV1([v, v1[1]]))}
        {vecSlider(tr('v_1 의 y'), v1[1], (v) => setV1([v1[0], v]))}
        {vecSlider(tr('v_2 의 x'), v2[0], (v) => setV2([v, v2[1]]))}
        {vecSlider(tr('v_2 의 y'), v2[1], (v) => setV2([v2[0], v]))}
        <Slider label={<Tex>c_1</Tex>} value={c1} onChange={setC1} min={-4} max={4} step={0.1} accentClass="accent-indigo-500" />
        <Slider label={<Tex>c_2</Tex>} value={c2} onChange={setC2} min={-4} max={4} step={0.1} accentClass="accent-rose-500" />
      </div>

      <div className="rounded-lg bg-slate-50 p-3 text-sm ring-1 ring-slate-200">
        <div className="overflow-x-auto">
          <Tex>{String.raw`A = \begin{bmatrix} ${fmt(v1[0], 2)} & ${fmt(v2[0], 2)} \\ ${fmt(v1[1], 2)} & ${fmt(v2[1], 2)} \end{bmatrix},\quad \mathbf{b} = \begin{bmatrix} ${fmt(b[0], 2)} \\ ${fmt(b[1], 2)} \end{bmatrix},\quad c_1\mathbf{v}_1 + c_2\mathbf{v}_2 = \begin{bmatrix} ${fmt(sum[0], 2)} \\ ${fmt(sum[1], 2)} \end{bmatrix}`}</Tex>
        </div>
      </div>

      <StatusBanner ok={res.inSpan}>
        {res.inSpan ? (
          <>
            b ∈ Span{'{'}v₁, v₂{'}'} — <Tex>{String.raw`A\mathbf{x} = \mathbf{b}`}</Tex> {tr('는 해가')} {res.independent ? tr('유일하게') : tr('무수히 많이')} {tr('있습니다.')}
            {reached && tr(' 지금 c₁, c₂ 로 b 에 정확히 도달했습니다!')}
          </>
        ) : (
          <>b ∉ Span{'{'}v₁, v₂{'}'} {tr('— v₁, v₂ 의 어떤 일차결합으로도 b 에 닿을 수 없으므로')} <Tex>{String.raw`A\mathbf{x} = \mathbf{b}`}</Tex> {tr('는 해가 없습니다 (inconsistent).')}</>
        )}
      </StatusBanner>

      <label className="flex items-center gap-2 text-sm text-slate-600">
        <input type="checkbox" checked={showAnswer} onChange={(e) => setShowAnswer(e.target.checked)} className="accent-indigo-600" />
        {tr('정답 계수 보기')}
      </label>
      {showAnswer && (
        <p className="text-sm text-slate-700">
          {res.coeffs ? <Tex>{`(c_1, c_2) = (${fmt(res.coeffs[0], 3)},\\ ${fmt(res.coeffs[1], 3)})`}</Tex> : tr('해가 없으므로 맞는 계수가 없습니다.')}
          {res.coeffs && !res.independent && tr(' (여러 답 중 하나)')}
        </p>
      )}
    </div>
  );
}
