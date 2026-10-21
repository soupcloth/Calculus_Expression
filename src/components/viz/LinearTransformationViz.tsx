import { useRef, useState } from 'react';
import type { Vec2, VizProps } from '../../types/visualization';
import { applyMatrix } from '../../lib/linalg2d';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Arrow } from './Arrow';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { StatusBanner } from '../common/Legend';
import { useI18n } from '../../i18n';

type M4 = [number, number, number, number];
const I: M4 = [1, 0, 0, 1];
const lerpM = (A: M4, s: number): M4 => A.map((v, i) => (1 - s) * I[i] + s * v) as M4;

/**
 * T(x) = Ax. 표준행렬의 열은 T(e₁), T(e₂) — 기저벡터가 어디로 가는지만 알면 T 가 정해진다.
 * "변환 진행도" 슬라이더로 항등변환에서 A 까지 부드럽게 변형시켜 볼 수 있다.
 */
export function LinearTransformationViz({ info, options }: VizProps<'linear-transformation'>) {
  const { tr } = useI18n();
  const { presets, viewport } = info.params;
  // 본문 링크의 ?preset=<id> 로 특정 예제에서 시작할 수 있다
  const [A, setA] = useState<M4>(() => presets.find((p) => p.id === options.preset)?.m ?? info.params.initial);
  const [s, setS] = useState(1);
  const [x, setX] = useState<Vec2>(info.params.vector);
  const dragging = useRef(false);

  const M = lerpM(A, s);
  const [a, b, c, d] = A;
  const det = a * d - b * c;
  const img = (u: Vec2) => applyMatrix(M, u);
  const Tx = img(x);

  const onPointer = (kind: 'down' | 'move' | 'up', p: { x: number; y: number }) => {
    if (kind === 'down') dragging.current = true;
    if (kind === 'up') dragging.current = false;
    if (dragging.current && kind !== 'up') setX([Math.round(p.x * 4) / 4, Math.round(p.y * 4) / 4]);
  };

  const grid = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
  const L = 6;

  const setEntry = (i: number) => (val: number) => setA((prev) => prev.map((v, k) => (k === i ? val : v)) as M4);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <button key={p.id} type="button" onClick={() => { setA(p.m); setS(1); }} className="rounded-lg bg-white px-3 py-1.5 text-sm ring-1 ring-slate-200 hover:bg-slate-50">
            {p.label}
          </button>
        ))}
        <span className="self-center text-xs text-slate-500">{tr('그래프를 클릭/드래그하면 입력 벡터 x 가 이동합니다')}</span>
      </div>

      <div className="mx-auto max-w-[520px]">
        <Plot viewport={viewport} width={500} height={480} ariaLabel={tr('선형변환')} onPlotPointer={onPointer}>
          {({ x: sx, y: sy, path }) => {
            const pt = (u: Vec2): [number, number] => img(u);
            const base = pt([0, 0]);
            const e1 = pt([1, 0]);
            const e2 = pt([0, 1]);
            const P = (u: Vec2) => ({ x: sx(u[0]), y: sy(u[1]) });
            const o = P(base), p1 = P(e1), p2 = P(e2), px = P(x), pT = P(Tx);
            return (
              <>
                {/* 원래 격자 (연한 회색) */}
                <path d={grid.map((k) => path([[k, -L], [k, L]])).join('') + grid.map((k) => path([[-L, k], [L, k]])).join('')} className="fill-none stroke-slate-200" strokeWidth={1} />
                {/* 변환된 격자 */}
                <path
                  d={grid.map((k) => path([pt([k, -L]), pt([k, L])])).join('') + grid.map((k) => path([pt([-L, k]), pt([L, k])])).join('')}
                  className="fill-none stroke-indigo-300"
                  strokeWidth={1.2}
                />
                {/* 단위 정사각형의 상 */}
                <polygon points={[[0, 0], [1, 0], [1, 1], [0, 1]].map((u) => { const q = P(pt(u as Vec2)); return `${q.x},${q.y}`; }).join(' ')} className="fill-amber-300/40 stroke-amber-500" strokeWidth={1.5} />
                <Arrow x1={o.x} y1={o.y} x2={p1.x} y2={p1.y} className="text-indigo-600" width={3} />
                <Arrow x1={o.x} y1={o.y} x2={p2.x} y2={p2.y} className="text-rose-600" width={3} />
                <text x={p1.x + 6} y={p1.y - 6} className="fill-indigo-700 text-[12px] font-semibold">T(e₁)</text>
                <text x={p2.x + 6} y={p2.y - 6} className="fill-rose-700 text-[12px] font-semibold">T(e₂)</text>
                <Arrow x1={o.x} y1={o.y} x2={px.x} y2={px.y} className="text-slate-400" width={2} dashed />
                <circle cx={px.x} cy={px.y} r={5} className="fill-slate-500" />
                <text x={px.x + 7} y={px.y + 14} className="fill-slate-600 text-[11px]">x</text>
                <Arrow x1={o.x} y1={o.y} x2={pT.x} y2={pT.y} className="text-emerald-600" width={2.6} />
                <circle cx={pT.x} cy={pT.y} r={6} className="fill-emerald-500" />
                <text x={pT.x + 7} y={pT.y - 7} className="fill-emerald-700 text-[12px] font-semibold">T(x)</text>
              </>
            );
          }}
        </Plot>
      </div>

      <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
        <Slider label={<Tex>a</Tex>} value={a} onChange={setEntry(0)} min={-3} max={3} step={0.1} />
        <Slider label={<Tex>b</Tex>} value={b} onChange={setEntry(1)} min={-3} max={3} step={0.1} />
        <Slider label={<Tex>c</Tex>} value={c} onChange={setEntry(2)} min={-3} max={3} step={0.1} />
        <Slider label={<Tex>d</Tex>} value={d} onChange={setEntry(3)} min={-3} max={3} step={0.1} />
      </div>
      <Slider label={tr('변환 진행도 (0 = 항등변환 → 1 = A)')} value={s} onChange={setS} min={0} max={1} step={0.01} accentClass="accent-amber-500" />

      <div className="space-y-1 rounded-lg bg-slate-50 p-3 text-sm ring-1 ring-slate-200">
        <div className="overflow-x-auto">
          <Tex>{String.raw`A = \begin{bmatrix} ${fmt(a, 2)} & ${fmt(b, 2)} \\ ${fmt(c, 2)} & ${fmt(d, 2)} \end{bmatrix} = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) \end{bmatrix},\quad A\begin{bmatrix} ${fmt(x[0], 2)} \\ ${fmt(x[1], 2)} \end{bmatrix} = ${fmt(x[0], 2)}\begin{bmatrix} ${fmt(a, 2)} \\ ${fmt(c, 2)} \end{bmatrix} + ${fmt(x[1], 2)}\begin{bmatrix} ${fmt(b, 2)} \\ ${fmt(d, 2)} \end{bmatrix} = \begin{bmatrix} ${fmt(applyMatrix(A, x)[0], 2)} \\ ${fmt(applyMatrix(A, x)[1], 2)} \end{bmatrix}`}</Tex>
        </div>
        <p>
          <Tex>{String.raw`\det A = ad - bc =`}</Tex> <span className="font-mono">{fmt(det, 3)}</span> {tr('→ 단위 정사각형의 넓이가')} <span className="font-mono">{fmt(Math.abs(det), 3)}</span> {tr('배')}{det < 0 && tr(' (방향 반전)')}
        </p>
      </div>

      <StatusBanner ok={Math.abs(det) > 1e-9}>
        {Math.abs(det) > 1e-9 ? (
          <>{tr('두 열이 일차독립 →')} <Tex>{String.raw`A\mathbf{x} = \mathbf{0}`}</Tex> {tr('은 자명해뿐(')}<b>{tr('일대일, one-to-one')}</b>{tr(')이고 두 열이 ℝ² 를 생성(')}<b>{tr('전사, onto')}</b>{tr(')합니다.')}</>
        ) : (
          <>{tr('두 열이 일차종속 → 평면이 직선(또는 점)으로 찌그러집니다. 일대일도 전사도 아닙니다 (같은 곳으로 가는 x 가 여러 개, ℝ² 전체를 채우지 못함).')}</>
        )}
      </StatusBanner>
    </div>
  );
}
