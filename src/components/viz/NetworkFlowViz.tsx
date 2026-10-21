import { useState } from 'react';
import type { VizProps } from '../../types/visualization';
import { fmt } from '../../lib/format';
import { Arrow } from './Arrow';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { StatusBanner } from '../common/Legend';
import { useI18n } from '../../i18n';

const NODE = { A: { x: 260, y: 60 }, B: { x: 110, y: 230 }, C: { x: 410, y: 230 } };
const R = 24;

/** 두 노드 사이의 화살표(노드 원 가장자리에서 시작·끝) */
function edge(from: { x: number; y: number }, to: { x: number; y: number }) {
  const len = Math.hypot(to.x - from.x, to.y - from.y);
  const ux = (to.x - from.x) / len;
  const uy = (to.y - from.y) / len;
  return { x1: from.x + ux * R, y1: from.y + uy * R, x2: to.x - ux * (R + 2), y2: to.y - uy * (R + 2), mx: (from.x + to.x) / 2, my: (from.y + to.y) / 2 };
}

/**
 * 교통 흐름: 각 교차로에서 (들어오는 양) = (나가는 양).  미지수 3개, 독립인 식 2개 → 자유변수 1개.
 * 자유변수 x₃ 를 슬라이더로 정하면 나머지 흐름이 연쇄적으로 정해진다 (음수 흐름은 현실에서 불가능).
 */
export function NetworkFlowViz({ info }: VizProps<'network-flow'>) {
  const { tr } = useI18n();
  const { external: e, t: tParam } = info.params;
  const [t, setT] = useState(tParam.initial);

  const x3 = t;
  const x1 = t + e.bOut - e.bIn;
  const x2 = e.aIn - x1;
  const flows = [x1, x2, x3];
  const valid = flows.every((f) => f >= -1e-9);
  const hi = e.aIn + e.bIn - e.bOut;
  const lo = Math.max(0, e.bIn - e.bOut);

  const width = (f: number) => 3 + Math.max(0, f) * 0.12;
  const color = (f: number) => (f < -1e-9 ? 'text-rose-500' : 'text-sky-600');
  const E = [
    { label: 'x₁', v: x1, ...edge(NODE.A, NODE.B) },
    { label: 'x₂', v: x2, ...edge(NODE.A, NODE.C) },
    { label: 'x₃', v: x3, ...edge(NODE.B, NODE.C) },
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-white p-2 ring-1 ring-slate-200">
        <svg viewBox="0 0 520 300" role="img" aria-label={tr('교통 흐름 네트워크')} className="h-auto w-full">
          {E.map((ed, i) => (
            <g key={i}>
              <Arrow x1={ed.x1} y1={ed.y1} x2={ed.x2} y2={ed.y2} className={color(ed.v)} width={width(ed.v)} />
              <rect x={ed.mx - 26} y={ed.my - 12} width={52} height={22} rx={6} className="fill-white stroke-slate-200" />
              <text x={ed.mx} y={ed.my + 4} textAnchor="middle" className={`text-[12px] font-semibold ${ed.v < -1e-9 ? 'fill-rose-600' : 'fill-slate-800'}`}>
                {ed.label}={fmt(ed.v, 1)}
              </text>
            </g>
          ))}
          {/* 외부 유입·유출 */}
          <Arrow x1={NODE.A.x} y1={4} x2={NODE.A.x} y2={NODE.A.y - R - 2} className="text-emerald-600" width={3} />
          <text x={NODE.A.x + 10} y={22} className="fill-emerald-700 text-[12px] font-semibold">{tr('유입')} {e.aIn}</text>
          <Arrow x1={20} y1={NODE.B.y - 30} x2={NODE.B.x - R * 0.8} y2={NODE.B.y - R * 0.6} className="text-emerald-600" width={3} />
          <text x={6} y={NODE.B.y - 38} className="fill-emerald-700 text-[12px] font-semibold">{tr('유입')} {e.bIn}</text>
          <Arrow x1={NODE.B.x} y1={NODE.B.y + R + 2} x2={NODE.B.x} y2={292} className="text-amber-600" width={3} />
          <text x={NODE.B.x + 10} y={282} className="fill-amber-700 text-[12px] font-semibold">{tr('유출')} {e.bOut}</text>
          <Arrow x1={NODE.C.x + R + 2} y1={NODE.C.y} x2={512} y2={NODE.C.y} className="text-amber-600" width={3} />
          <text x={440} y={NODE.C.y - 12} className="fill-amber-700 text-[12px] font-semibold">{tr('유출')} {e.cOut}</text>

          {(['A', 'B', 'C'] as const).map((k) => (
            <g key={k}>
              <circle cx={NODE[k].x} cy={NODE[k].y} r={R} className="fill-slate-900" />
              <text x={NODE[k].x} y={NODE[k].y + 6} textAnchor="middle" className="fill-white text-[18px] font-bold">{k}</text>
            </g>
          ))}
        </svg>
      </div>

      <Slider
        label={<>{tr('자유변수')} <Tex>x_3</Tex> {tr('(B→C 흐름)')}</>}
        value={t}
        onChange={setT}
        min={tParam.min}
        max={tParam.max}
        step={tParam.step}
        format={(v) => fmt(v, 0)}
      />

      <div className="grid gap-2 text-sm sm:grid-cols-3">
        <div className="rounded-lg bg-slate-50 p-2 ring-1 ring-slate-200">
          A: <Tex>{`x_1 + x_2 = ${e.aIn}`}</Tex>
          <div className="font-mono text-xs text-slate-500">{fmt(x1, 1)} + {fmt(x2, 1)} = {fmt(x1 + x2, 1)}</div>
        </div>
        <div className="rounded-lg bg-slate-50 p-2 ring-1 ring-slate-200">
          B: <Tex>{`x_1 + ${e.bIn} = x_3 + ${e.bOut}`}</Tex>
          <div className="font-mono text-xs text-slate-500">{fmt(x1 + e.bIn, 1)} = {fmt(x3 + e.bOut, 1)}</div>
        </div>
        <div className="rounded-lg bg-slate-50 p-2 ring-1 ring-slate-200">
          C: <Tex>{`x_2 + x_3 = ${e.cOut}`}</Tex>
          <div className="font-mono text-xs text-slate-500">{fmt(x2, 1)} + {fmt(x3, 1)} = {fmt(x2 + x3, 1)}</div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg bg-slate-50 p-3 text-sm ring-1 ring-slate-200">
        <Tex>{String.raw`\begin{cases} x_1 = x_3 + ${e.bOut - e.bIn} \\ x_2 = ${e.aIn - (e.bOut - e.bIn)} - x_3 \\ x_3 \text{ ${tr('자유')}} \end{cases}\quad\Longleftrightarrow\quad \mathbf{x} = \begin{bmatrix} ${e.bOut - e.bIn} \\ ${e.aIn - (e.bOut - e.bIn)} \\ 0 \end{bmatrix} + x_3\begin{bmatrix} 1 \\ -1 \\ 1 \end{bmatrix}`}</Tex>
      </div>

      <StatusBanner ok={valid}>
        {valid ? tr('모든 흐름이 0 이상 — 현실적인 교통 흐름입니다.') : tr('음수 흐름이 있습니다 — 도로의 방향을 거슬러 흐를 수 없으므로 현실에서는 불가능한 해입니다. ')}
        {' '}{tr('현실적인 범위:')} <Tex>{`${lo} \\le x_3 \\le ${hi}`}</Tex>
      </StatusBanner>
    </div>
  );
}
