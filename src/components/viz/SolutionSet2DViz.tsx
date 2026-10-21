import { useState } from 'react';
import type { Vec2, VizProps } from '../../types/visualization';
import { fmt } from '../../lib/format';
import { Plot } from './Plot';
import { Arrow } from './Arrow';
import { Slider } from '../common/Slider';
import { Tex } from '../common/Tex';
import { Legend, StatusBanner } from '../common/Legend';
import { useI18n } from '../../i18n';

/**
 * 방정식 하나 a₁x + a₂y = c 의 해집합(직선)은 동차 방정식 a₁x + a₂y = 0 의 해집합(원점을 지나는 직선)을
 * 특수해 p 만큼 평행이동한 것이다:  x = p + t·v_h .  자유변수가 1개라 해집합은 직선.
 */
export function SolutionSet2DViz({ info }: VizProps<'solution-set-2d'>) {
  const { tr } = useI18n();
  const { viewport } = info.params;
  const [a1, setA1] = useState(info.params.a1);
  const [a2, setA2] = useState(info.params.a2);
  const [c, setC] = useState(info.params.c);
  const [t, setT] = useState(0.8);

  const norm2 = a1 * a1 + a2 * a2;
  const degenerate = norm2 < 1e-9;
  const p: Vec2 = degenerate ? [0, 0] : [(c * a1) / norm2, (c * a2) / norm2]; // 원점에서 가장 가까운 특수해
  const v: Vec2 = [-a2, a1]; // 동차해의 방향
  const R = 60;

  const q: Vec2 = [p[0] + t * v[0], p[1] + t * v[1]];
  const h: Vec2 = [t * v[0], t * v[1]];
  const rows = (u: Vec2) => a1 * u[0] + a2 * u[1];

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-700">
        <Tex>{String.raw`\left[\begin{array}{cc|c} ${fmt(a1, 2)} & ${fmt(a2, 2)} & ${fmt(c, 2)} \end{array}\right]`}</Tex>
        <span className="mx-2 text-slate-300">|</span>
        <Tex>{`${fmt(a1, 2)}x_1 ${a2 < 0 ? '-' : '+'} ${fmt(Math.abs(a2), 2)}x_2 = ${fmt(c, 2)}`}</Tex>
      </p>

      <Plot viewport={viewport} width={520} height={388} ariaLabel={tr('동차와 비동차 해집합')}>
        {({ x, y }) => {
          const P = (u: Vec2) => ({ x: x(u[0]), y: y(u[1]) });
          const O = P([0, 0]), pp = P(p), qq = P(q), hh = P(h);
          return degenerate ? null : (
            <>
              <line x1={x(-R * v[0])} y1={y(-R * v[1])} x2={x(R * v[0])} y2={y(R * v[1])} className="stroke-slate-400" strokeWidth={2} strokeDasharray="6 4" />
              <line x1={x(p[0] - R * v[0])} y1={y(p[1] - R * v[1])} x2={x(p[0] + R * v[0])} y2={y(p[1] + R * v[1])} className="stroke-indigo-500" strokeWidth={3} />
              <Arrow x1={O.x} y1={O.y} x2={pp.x} y2={pp.y} className="text-emerald-600" />
              <Arrow x1={pp.x} y1={pp.y} x2={qq.x} y2={qq.y} className="text-amber-600" width={2.6} />
              <Arrow x1={O.x} y1={O.y} x2={hh.x} y2={hh.y} className="text-amber-500" width={2} dashed />
              <circle cx={hh.x} cy={hh.y} r={5} className="fill-amber-400" />
              <circle cx={qq.x} cy={qq.y} r={6.5} className="fill-rose-500" />
              <text x={pp.x + 8} y={pp.y - 8} className="fill-emerald-700 text-[12px] font-semibold">p</text>
            </>
          );
        }}
      </Plot>

      <Legend
        items={[
          { label: <>{tr('동차해')} <Tex>{String.raw`A\mathbf{x}=\mathbf{0}`}</Tex></>, swatch: 'bg-slate-400' },
          { label: <>{tr('비동차해')} <Tex>{String.raw`A\mathbf{x}=\mathbf{b}`}</Tex></>, swatch: 'bg-indigo-500' },
          { label: tr('특수해 p'), swatch: 'bg-emerald-600' },
        ]}
      />

      <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
        <Slider label={<Tex>a_1</Tex>} value={a1} onChange={setA1} min={-4} max={4} step={0.5} />
        <Slider label={<Tex>a_2</Tex>} value={a2} onChange={setA2} min={-4} max={4} step={0.5} />
        <Slider label={<Tex>c</Tex>} value={c} onChange={setC} min={-6} max={6} step={0.5} />
        <Slider label={<>{tr('매개변수')} <Tex>t</Tex></>} value={t} onChange={setT} min={-3} max={3} step={0.05} accentClass="accent-rose-500" />
      </div>

      {degenerate ? (
        <StatusBanner ok={c === 0}>
          {c === 0 ? tr('0 = 0 : 모든 (x₁, x₂) 가 해입니다 (자유변수 2개).') : tr('0 = {c} ≠ 0 : 해가 없습니다.', { c: fmt(c, 2) })}
        </StatusBanner>
      ) : (
        <div className="space-y-1 rounded-lg bg-slate-50 p-3 text-sm ring-1 ring-slate-200">
          <Tex>{String.raw`\mathbf{x} = \underbrace{\begin{bmatrix} ${fmt(p[0], 3)} \\ ${fmt(p[1], 3)} \end{bmatrix}}_{\mathbf{p}} + t\underbrace{\begin{bmatrix} ${fmt(v[0], 2)} \\ ${fmt(v[1], 2)} \end{bmatrix}}_{\mathbf{v}_h}`}</Tex>
          <p>
            <Tex>{String.raw`A\mathbf{p} = `}</Tex> {fmt(rows(p), 3)} = c ✓ &nbsp;·&nbsp; <Tex>{String.raw`A(t\mathbf{v}_h) = `}</Tex> {fmt(rows(h), 3)} = 0 ✓ &nbsp;·&nbsp;{' '}
            <Tex>{String.raw`A(\mathbf{p} + t\mathbf{v}_h) = `}</Tex> {fmt(rows(q), 3)}
          </p>
          <p className="text-slate-600">{tr('비동차 해집합 = 특수해 p + 동차 해집합. 빨간 점을 얻으려면 동차해(노란 점)를 p 에 더하면 됩니다.')}</p>
        </div>
      )}
    </div>
  );
}
