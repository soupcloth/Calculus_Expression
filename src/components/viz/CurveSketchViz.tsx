import { useMemo, useState } from 'react';
import type { VizProps } from '../../types/visualization';
import { sampleSegments, splitByPredicate } from '../../lib/sampling';
import { Plot } from './Plot';
import { Tex } from '../common/Tex';
import { useI18n } from '../../i18n';

const f = (x: number) => (2 * x * x) / (x * x - 1);
const df = (x: number) => (-4 * x) / (x * x - 1) ** 2;
const ddf = (x: number) => (12 * x * x + 4) / (x * x - 1) ** 3;

interface Step {
  title: string;
  body: string;
}

const STEPS: Step[] = [
  { title: '1. 정의역', body: '분모 x² − 1 = 0 인 x = ±1 은 정의역에서 빠집니다. 그래프는 세 조각(−∞,−1), (−1,1), (1,∞)으로 나뉩니다.' },
  { title: '2. 절편', body: 'f(x) = 0 은 x = 0 뿐이고 f(0) = 0/(−1) = 0 이므로, 절편은 원점 하나입니다.' },
  { title: '3. 대칭성', body: 'f(−x) = f(x) 이므로 짝함수. y 축 대칭이라서 x ≥ 0 쪽만 분석해도 됩니다.' },
  { title: '4. 점근선', body: '수직: x = ±1 (분모 0, 분자 ≠ 0). 수평: x → ±∞ 에서 f → 2 이므로 y = 2.' },
  { title: '5. 증가 / 감소', body: "f′(x) = −4x / (x²−1)². 분모는 양수이므로 부호는 −4x: x < 0 에서 증가(초록), x > 0 에서 감소(빨강)." },
  { title: '6. 지역 극값', body: 'f′ 가 x = 0 에서 + → − 로 바뀌므로 지역 최댓값 f(0) = 0 (1계 판정법).' },
  { title: '7. 오목성', body: "f″(x) = (12x²+4)/(x²−1)³ 의 부호는 x² − 1 의 부호: |x| > 1 에서 concave up(파랑), |x| < 1 에서 concave down(주황). x = ±1 은 정의역 밖이라 변곡점은 없습니다." },
  { title: '8. 스케치', body: '앞의 정보를 모두 겹쳐 완성한 그래프입니다. 각 점근선 근처의 행동까지 한눈에 확인하세요.' },
];

/** y = 2x²/(x²−1) 를 8단계 체크리스트대로 한 겹씩 쌓아 그린다 */
export function CurveSketchViz({ info }: VizProps<'curve-sketch'>) {
  const { tr } = useI18n();
  const { viewport } = info.params;
  const [step, setStep] = useState(1);

  const segs = useMemo(() => sampleSegments(f, viewport.x, { samples: 800, breaks: [-1, 1], yClip: 40 }), [viewport.x]);
  const byInc = useMemo(() => splitByPredicate(segs, ([px]) => df(px) > 0), [segs]);
  const byUp = useMemo(() => splitByPredicate(segs, ([px]) => ddf(px) > 0), [segs]);

  const s = STEPS[step - 1];
  const show = (n: number) => step >= n;

  return (
    <div className="space-y-4">
      <ol className="flex flex-wrap gap-1.5" aria-label={tr('단계')}>
        {STEPS.map((st, i) => (
          <li key={st.title}>
            <button
              type="button"
              onClick={() => setStep(i + 1)}
              aria-current={step === i + 1 ? 'step' : undefined}
              className={`rounded-lg px-2.5 py-1 text-sm ring-1 ${
                step === i + 1 ? 'bg-slate-900 text-white ring-slate-900' : step > i + 1 ? 'bg-indigo-50 ring-indigo-200' : 'bg-white ring-slate-200 hover:bg-slate-50'
              }`}
            >
              {i + 1}
            </button>
          </li>
        ))}
      </ol>

      <p className="text-sm text-slate-600">
        <Tex>{String.raw`y = \frac{2x^2}{x^2 - 1}`}</Tex>
      </p>

      <Plot viewport={viewport} height={340} ariaLabel={tr('곡선 그리기 단계별 그래프')}>
        {({ x, y, path, paths }) => (
          <>
            {show(4) && (
              <>
                <path d={path([[viewport.x[0], 2], [viewport.x[1], 2]])} className="fill-none stroke-amber-500" strokeDasharray="6 4" strokeWidth={1.8} />
                <path d={path([[-1, viewport.y[0]], [-1, viewport.y[1]]])} className="fill-none stroke-amber-500" strokeDasharray="6 4" strokeWidth={1.8} />
                <path d={path([[1, viewport.y[0]], [1, viewport.y[1]]])} className="fill-none stroke-amber-500" strokeDasharray="6 4" strokeWidth={1.8} />
              </>
            )}
            {step === 1 && (
              <>
                <path d={path([[-1, viewport.y[0]], [-1, viewport.y[1]]])} className="fill-none stroke-rose-400" strokeDasharray="3 3" strokeWidth={1.8} />
                <path d={path([[1, viewport.y[0]], [1, viewport.y[1]]])} className="fill-none stroke-rose-400" strokeDasharray="3 3" strokeWidth={1.8} />
              </>
            )}
            {show(3) && <path d={path([[0, viewport.y[0]], [0, viewport.y[1]]])} className="fill-none stroke-indigo-400" strokeWidth={1.4} strokeDasharray="2 3" />}

            {show(5) && step < 7 && (
              <>
                <path d={paths(byInc.pass)} className="fill-none stroke-emerald-600" strokeWidth={3} />
                <path d={paths(byInc.fail)} className="fill-none stroke-rose-500" strokeWidth={3} />
              </>
            )}
            {step >= 7 && step < 8 && (
              <>
                <path d={paths(byUp.pass)} className="fill-none stroke-sky-600" strokeWidth={3} />
                <path d={paths(byUp.fail)} className="fill-none stroke-orange-500" strokeWidth={3} />
              </>
            )}
            {(step < 5 || step === 8) && step >= 2 && <path d={paths(segs)} className="fill-none stroke-slate-700" strokeWidth={step === 8 ? 3 : 2} />}

            {show(2) && <circle cx={x(0)} cy={y(0)} r={5.5} className="fill-slate-900" />}
            {show(6) && <circle cx={x(0)} cy={y(0)} r={8} className="fill-none stroke-emerald-600" strokeWidth={2.5} />}
          </>
        )}
      </Plot>

      <div className="rounded-lg bg-slate-50 p-3 ring-1 ring-slate-200">
        <p className="text-sm font-semibold text-slate-900">{tr(s.title)}</p>
        <p className="mt-1 text-sm text-slate-700">{tr(s.body)}</p>
      </div>

      <div className="flex gap-2">
        <button type="button" disabled={step === 1} onClick={() => setStep(step - 1)} className="rounded-lg bg-white px-3 py-1.5 text-sm ring-1 ring-slate-200 hover:bg-slate-50 disabled:opacity-40">
          {tr('← 이전 단계')}
        </button>
        <button type="button" disabled={step === STEPS.length} onClick={() => setStep(step + 1)} className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-40">
          {tr('다음 단계 →')}
        </button>
      </div>
    </div>
  );
}
