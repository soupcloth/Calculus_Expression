import { useState } from 'react';
import type { Vec2, VizProps } from '../../types/visualization';
import { det2, dot, isZeroVec } from '../../lib/linalg2d';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Arrow } from './Arrow';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { StatusBanner } from '../common/Legend';
import { useI18n } from '../../i18n';

const COLORS = ['text-indigo-600', 'text-rose-600', 'text-emerald-600'];
const TAGS = ['v₁', 'v₂', 'v₃'];

/** c1 v1 + c2 v2 + c3 v3 = 0 의 자명하지 않은 해 (R² 의 벡터 3개는 항상 존재) */
function dependenceRelation(v: Vec2[]): [number, number, number] {
  const c: [number, number, number] = [det2(v[1], v[2]), det2(v[2], v[0]), det2(v[0], v[1])];
  if (c.some((x) => Math.abs(x) > 1e-9)) return c;
  // 세 벡터가 모두 한 직선 위 (rank ≤ 1)
  if (isZeroVec(v[0])) return [1, 0, 0];
  const k = dot(v[1], v[0]) / dot(v[0], v[0]);
  return [-k, 1, 0];
}

/**
 * 일차독립: x1 v1 + … + xp vp = 0 의 해가 자명해 (0, …, 0) 뿐인가?
 *   ℝ² 에서 벡터 2개 → 독립 ⇔ 평행하지 않음.  벡터 3개 이상 → 항상 종속 (벡터 수 > 차원).
 * 종속이면 계수를 맞춰 "머리-꼬리" 로 이어 붙인 화살표가 원점으로 되돌아온다.
 */
export function LinearDependenceViz({ info }: VizProps<'linear-dependence'>) {
  const { tr } = useI18n();
  const { viewport } = info.params;
  const [vs, setVs] = useState<Vec2[]>(info.params.vectors);
  const [count, setCount] = useState<2 | 3>(2);
  const [trial, setTrial] = useState<[number, number]>([0, 0]);

  const setEntry = (i: number, j: 0 | 1) => (val: number) =>
    setVs((prev) => prev.map((v, k) => (k === i ? (j === 0 ? [val, v[1]] : [v[0], val]) : v)) as Vec2[]);

  const used = vs.slice(0, count);
  const D = det2(vs[0], vs[1]);
  const dependent = count === 3 ? true : Math.abs(D) < 1e-9;

  let coeffs: number[];
  if (count === 3) {
    const rel = dependenceRelation(vs);
    const m = Math.max(...rel.map(Math.abs)) || 1;
    coeffs = rel.map((c) => c / m);
  } else if (dependent) {
    const rel = dependenceRelation([vs[0], vs[1], [0, 0]]);
    const m = Math.max(Math.abs(rel[0]), Math.abs(rel[1])) || 1;
    coeffs = [rel[0] / m, rel[1] / m];
  } else {
    coeffs = trial; // 독립이면 시험해 볼 수 있는 계수는 어떤 것도 원점에 돌아오지 못한다
  }

  // 머리-꼬리 경로
  const pts: Vec2[] = [[0, 0]];
  used.forEach((v, i) => {
    const p = pts[pts.length - 1];
    pts.push([p[0] + coeffs[i] * v[0], p[1] + coeffs[i] * v[1]]);
  });
  const end = pts[pts.length - 1];
  const closed = Math.hypot(end[0], end[1]) < 1e-6;
  const nonTrivial = coeffs.some((c) => Math.abs(c) > 1e-6);

  const slider = (i: number, j: 0 | 1) => (
    <Slider key={`${i}${j}`} label={<Tex>{`v_${i + 1}${j === 0 ? '\\ (x)' : '\\ (y)'}`}</Tex>} value={vs[i][j]} onChange={setEntry(i, j)} min={-4} max={4} step={0.5} />
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {([2, 3] as const).map((n) => (
          <button key={n} type="button" onClick={() => setCount(n)} className={`rounded-lg px-3 py-1.5 text-sm ring-1 ${count === n ? 'bg-slate-900 text-white ring-slate-900' : 'bg-white ring-slate-200 hover:bg-slate-50'}`}>
            {tr('벡터')} {n}{tr('개')}
          </button>
        ))}
        {count === 2 && (
          <>
            <button type="button" onClick={() => setVs((p) => [[1, 0], [1, 2], p[2]])} className="rounded-lg bg-white px-3 py-1.5 text-sm ring-1 ring-slate-200 hover:bg-slate-50">
              {tr('슬라이드 예: (1,0), (1,2) — 독립')}
            </button>
            <button type="button" onClick={() => setVs((p) => [[1, 2], [1.5, 3], p[2]])} className="rounded-lg bg-white px-3 py-1.5 text-sm ring-1 ring-slate-200 hover:bg-slate-50">
              {tr('(1,2)와 평행한 벡터 — 종속 ((1,2), (3,6) 같은 경우)')}
            </button>
          </>
        )}
        {count === 3 && (
          <button type="button" onClick={() => setVs([[1, 0], [1, 2], [3, 4]])} className="rounded-lg bg-white px-3 py-1.5 text-sm ring-1 ring-slate-200 hover:bg-slate-50">
            {tr('슬라이드 예: (1,0), (1,2), (3,4)')}
          </button>
        )}
      </div>

      <Plot viewport={viewport} width={520} height={388} ariaLabel={tr('일차독립 · 일차종속')}>
        {({ x, y }) => (
          <>
            {pts.slice(0, -1).map((p, i) => {
              const q = pts[i + 1];
              return <Arrow key={i} x1={x(p[0])} y1={y(p[1])} x2={x(q[0])} y2={y(q[1])} className={COLORS[i]} width={3} />;
            })}
            {used.map((v, i) => (
              <g key={`v${i}`}>
                <Arrow x1={x(0)} y1={y(0)} x2={x(v[0])} y2={y(v[1])} className={`${COLORS[i]}`} width={1.4} dashed />
                <text x={x(v[0]) + 5} y={y(v[1]) - 5} className="fill-slate-600 text-[11px]">{TAGS[i]}</text>
              </g>
            ))}
            <circle cx={x(0)} cy={y(0)} r={4} className="fill-slate-800" />
            <circle cx={x(end[0])} cy={y(end[1])} r={6} className={closed && nonTrivial ? 'fill-emerald-400 stroke-emerald-700' : 'fill-amber-300 stroke-amber-600'} strokeWidth={2} />
          </>
        )}
      </Plot>

      <p className="text-xs text-slate-500">{tr('점선 = 원래 벡터, 굵은 화살표 = 계수를 곱해 머리-꼬리로 이어 붙인 c₁v₁, c₂v₂, …. 마지막 점이 원점이면 그 계수가 일차종속의 증거입니다.')}</p>

      <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {used.flatMap((_, i) => [slider(i, 0), slider(i, 1)])}
      </div>

      {count === 2 && !dependent && (
        <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          <Slider label={<Tex>c_1</Tex>} value={trial[0]} onChange={(v) => setTrial([v, trial[1]])} min={-4} max={4} step={0.1} />
          <Slider label={<Tex>c_2</Tex>} value={trial[1]} onChange={(v) => setTrial([trial[0], v])} min={-4} max={4} step={0.1} />
        </div>
      )}

      <div className="rounded-lg bg-slate-50 p-3 text-sm ring-1 ring-slate-200">
        {dependent ? (
          <Tex>
            {`${coeffs
              .map((c, i) => `${i === 0 ? (c < 0 ? '-' : '') : c < 0 ? ' - ' : ' + '}${fmt(Math.abs(c), 2)}\\,\\mathbf{v}_${i + 1}`)
              .join('')} = \\mathbf{0}`}
          </Tex>
        ) : (
          <>
            <Tex>{String.raw`\det[\mathbf{v}_1\ \mathbf{v}_2]`}</Tex> = <span className="font-mono">{fmt(D, 3)}</span>
          </>
        )}
      </div>

      <StatusBanner ok={!dependent}>
        {count === 3 ? (
          <>{tr('ℝ² 에서 벡터 3개는 항상')} <b>{tr('일차종속')}</b>{tr('입니다 (벡터의 개수 3 > 차원 2). 위의 계수로 이어 붙이면 원점으로 돌아옵니다.')}</>
        ) : dependent ? (
          <>{tr('v₁, v₂ 가 평행합니다 →')} <b>{tr('일차종속')}</b>{tr('. 자명하지 않은 계수')} {'('}c₁, c₂{')'} {tr('≠ (0, 0) 로 c₁v₁ + c₂v₂ = 0 을 만들 수 있습니다.')}</>
        ) : (
          <>{tr('v₁, v₂ 가 평행하지 않습니다 →')} <b>{tr('일차독립')}</b>{tr('. c₁v₁ + c₂v₂ = 0 을 만족하는 것은 c₁ = c₂ = 0 뿐이라, 위 슬라이더를 어떻게 움직여도 끝점이 원점(자명해 제외)에 돌아오지 못합니다.')}</>
        )}
      </StatusBanner>
    </div>
  );
}
