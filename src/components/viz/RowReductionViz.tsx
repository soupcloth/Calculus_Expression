import { useMemo, useState } from 'react';
import type { RowReductionExample, VizProps } from '../../types/visualization';
import { rowReduce, type Solution } from '../../lib/rref';
import { toTex, type Frac } from '../../lib/fraction';
import { Tex } from '../common/Tex';
import { StatusBanner } from '../common/Legend';
import { ExampleTabs, initialTab } from '../common/ExampleTabs';
import { useI18n } from '../../i18n';

const bmatrix = (col: string[]) => String.raw`\begin{bmatrix} ${col.join(String.raw` \\ `)} \end{bmatrix}`;

function SolutionView({ solution, vars }: { solution: Solution; vars: string[] }) {
  const { tr } = useI18n();
  if (solution.kind === 'none') {
    return (
      <StatusBanner ok={false}>
        {tr('해가 없습니다 (inconsistent). 기약 사다리꼴에')} <Tex>{String.raw`[\,0\ \cdots\ 0 \mid b\,]`}</Tex> (<Tex>{String.raw`b \ne 0`}</Tex>{tr(') 꼴의 행이 있는데, 이는')}{' '}
        <Tex>{String.raw`0 = b`}</Tex> {tr('이라는 모순된 식입니다.')}
      </StatusBanner>
    );
  }
  if (solution.kind === 'unique') {
    return (
      <StatusBanner ok>
        {tr('유일해 — 자유변수가 없고 모든 열이 피벗 열입니다:')} <Tex>{String.raw`\mathbf{x} = ${bmatrix(solution.values.map(toTex))}`}</Tex>
      </StatusBanner>
    );
  }
  const homogeneous = solution.particular.every((f) => f.n === 0);
  const terms = solution.directions.map((d) => `${vars[d.freeCol]}\\, ${bmatrix(d.vec.map(toTex))}`);
  const tex = homogeneous
    ? String.raw`\mathbf{x} = ${terms.join(' + ')}`
    : String.raw`\mathbf{x} = ${bmatrix(solution.particular.map(toTex))} + ${terms.join(' + ')}`;
  return (
    <StatusBanner ok>
      {tr('무한히 많은 해 — 자유변수')}{' '}
      {solution.directions.map((d, i) => (
        <span key={d.freeCol}>
          {i > 0 && ', '}
          <Tex>{vars[d.freeCol]}</Tex>
        </span>
      ))}{' '}
      {tr('(아무 값이나 가능). 매개변수 벡터 형태:')}
      <div className="mt-1 overflow-x-auto">
        <Tex display>{tex}</Tex>
      </div>
    </StatusBanner>
  );
}

/** 첨가행렬을 기본행연산으로 한 단계씩 줄여 나가며 피벗·자유변수·해를 확인한다 (가우스-조던 소거법). */
export function RowReductionViz({ info, options }: VizProps<'row-reduction'>) {
  const { tr } = useI18n();
  const { examples, initialExampleId } = info.params;
  const [activeId, setActiveId] = useState(() => initialTab(examples, options.example, initialExampleId));
  const ex = examples.find((e) => e.id === activeId) ?? examples[0];
  return (
    <div className="space-y-4">
      <ExampleTabs items={examples} activeId={ex.id} onChange={setActiveId} ariaLabel={tr('행 소거 예제')} />
      <Panel key={ex.id} ex={ex} />
    </div>
  );
}

const PHASE_LABEL = { start: '시작', forward: '전진 단계 (아래를 0 으로)', backward: '후진 단계 (피벗 위를 0 으로)', done: '완료' } as const;

function Panel({ ex }: { ex: RowReductionExample }) {
  const { tr } = useI18n();
  const nUnknowns = ex.matrix[0].length - 1;
  const vars = ex.vars ?? Array.from({ length: nUnknowns }, (_, i) => `x_{${i + 1}}`);
  const result = useMemo(() => rowReduce(ex.matrix, nUnknowns), [ex.matrix, nUnknowns]);
  const last = result.steps.length - 1;
  const [k, setK] = useState(0);
  const step = result.steps[k];

  const isPivot = (r: number, c: number) => step.pivots.some(([pr, pc]) => pr === r && pc === c);
  const cell = (f: Frac, r: number, c: number) => {
    const pivot = isPivot(r, c);
    const changed = step.changedRows.includes(r);
    return (
      <td
        key={c}
        className={`px-3 py-1.5 text-center ${c === nUnknowns ? 'border-l-2 border-slate-400' : ''} ${
          pivot ? 'rounded bg-indigo-100 font-semibold text-indigo-900 ring-1 ring-indigo-300' : changed ? 'bg-amber-50' : ''
        }`}
      >
        <Tex>{toTex(f)}</Tex>
      </td>
    );
  };

  return (
    <div className="space-y-4">
      {ex.problemLatex && (
        <div className="overflow-x-auto text-sm text-slate-700">
          <Tex display>{ex.problemLatex}</Tex>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl bg-white p-3 ring-1 ring-slate-200">
        <table className="mx-auto border-separate border-spacing-y-1 text-base">
          <thead>
            <tr className="text-xs text-slate-500">
              {vars.map((v, c) => (
                <th key={c} className={`px-3 pb-1 font-normal ${result.pivotCols.includes(c) && k === last ? 'text-indigo-700' : k === last && result.freeCols.includes(c) ? 'text-emerald-700' : ''}`}>
                  <Tex>{v}</Tex>
                </th>
              ))}
              <th className="border-l-2 border-transparent px-3 pb-1 font-normal">b</th>
            </tr>
          </thead>
          <tbody>
            {step.matrix.map((row, r) => (
              <tr key={r}>
                <td className="pr-2 text-xs text-slate-400">R{r + 1}</td>
                {row.map((f, c) => cell(f, r, c))}
              </tr>
            ))}
          </tbody>
        </table>
        {k === last && (
          <p className="mt-2 text-center text-xs text-slate-500">
            {tr('피벗 열:')} {result.pivotCols.map((c) => c + 1).join(', ') || tr('없음')} {tr('· 자유변수:')}{' '}
            {result.freeCols.length ? result.freeCols.map((c) => `${tr('열')} ${c + 1}`).join(', ') : tr('없음')}
          </p>
        )}
      </div>

      <div className="rounded-lg bg-slate-50 p-3 text-sm ring-1 ring-slate-200">
        <p className="text-xs font-semibold text-slate-500">
          {tr('단계')} {k} / {last} · {tr(PHASE_LABEL[step.phase])}
        </p>
        {step.opTex && (
          <p className="mt-1">
            <Tex>{step.opTex}</Tex>
          </p>
        )}
        <p className="mt-1 text-slate-700">{step.explain}</p>
      </div>

      <div className="flex items-center gap-3">
        <button type="button" onClick={() => setK(Math.max(0, k - 1))} disabled={k === 0} className="rounded-lg bg-white px-3 py-1.5 text-sm ring-1 ring-slate-200 enabled:hover:bg-slate-50 disabled:opacity-40">
          {tr('◀ 이전')}
        </button>
        <button type="button" onClick={() => setK(Math.min(last, k + 1))} disabled={k === last} className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white enabled:hover:bg-indigo-500 disabled:opacity-40">
          {tr('다음 ▶')}
        </button>
        <input type="range" min={0} max={last} step={1} value={k} onChange={(e) => setK(Number(e.target.value))} aria-label={tr('행 소거 단계')} className="flex-1 accent-indigo-600" />
        <button type="button" onClick={() => setK(0)} className="rounded-lg px-2 py-1.5 text-sm text-slate-600 hover:bg-slate-100">
          {tr('처음으로')}
        </button>
      </div>

      {k === last ? <SolutionView solution={result.solution} vars={vars} /> : <p className="text-sm text-slate-500">{tr('끝까지 진행하면 해의 종류(유일해 · 무해 · 무한해)가 나타납니다.')}</p>}
      <p className="text-sm text-slate-600">{ex.note}</p>
    </div>
  );
}
