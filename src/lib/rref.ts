import { div, frac, isOne, isZero, mul, neg, sub, toTex, type Frac } from './fraction';

export type Phase = 'start' | 'forward' | 'backward' | 'done';

export interface RowStep {
  matrix: Frac[][];
  /** 이번 단계에서 한 기본행연산 (LaTeX). 처음 상태는 빈 문자열 */
  opTex: string;
  explain: string;
  phase: Phase;
  /** 이 시점까지 확정된 피벗 위치 [행, 열] */
  pivots: [number, number][];
  /** 이번 단계에서 바뀐 행 */
  changedRows: number[];
}

export type Solution =
  | { kind: 'none' }
  | { kind: 'unique'; values: Frac[] }
  | { kind: 'infinite'; particular: Frac[]; directions: { freeCol: number; vec: Frac[] }[] };

export interface RrefResult {
  steps: RowStep[];
  rref: Frac[][];
  pivotCols: number[];
  freeCols: number[];
  solution: Solution;
}

const cloneM = (M: Frac[][]) => M.map((r) => r.map((x) => ({ ...x })));

/** "R_i ← R_i + c R_j" 의 계수 표기 (c = 1 이면 생략) */
function coefTex(c: Frac): string {
  const abs = c.n < 0 ? neg(c) : c;
  return isOne(abs) ? '' : abs.d === 1 ? String(abs.n) : `\\left(${toTex(abs)}\\right)`;
}

const replaceTex = (i: number, j: number, factor: Frac) =>
  `R_{${i + 1}} \\leftarrow R_{${i + 1}} ${factor.n < 0 ? '+' : '-'} ${coefTex(factor)}R_{${j + 1}}`;

/**
 * 첨가행렬 [A | b] (A 는 nUnknowns 개의 열) 을 가우스-조던 소거법으로 기약 사다리꼴(RREF)까지 줄이며
 * 모든 기본행연산을 단계별로 기록한다.
 *  전진 단계: 피벗을 찾고 그 아래를 0 으로 (사다리꼴)
 *  후진 단계: 피벗을 1 로 만들고 그 위를 0 으로 (기약 사다리꼴)
 */
export function rowReduce(input: number[][], nUnknowns: number): RrefResult {
  const M: Frac[][] = input.map((row) => row.map((x) => frac(x)));
  const rows = M.length;
  const steps: RowStep[] = [];
  const pivots: [number, number][] = [];
  const snap = (opTex: string, explain: string, phase: Phase, changedRows: number[]) =>
    steps.push({ matrix: cloneM(M), opTex, explain, phase, pivots: pivots.map((p) => [...p] as [number, number]), changedRows });

  snap('', '처음 첨가행렬 [A | b] 입니다.', 'start', []);

  // ── 전진 단계 ──
  let r = 0;
  for (let c = 0; c < nUnknowns && r < rows; c++) {
    let p = -1;
    for (let i = r; i < rows; i++) {
      if (!isZero(M[i][c])) {
        p = i;
        break;
      }
    }
    if (p === -1) continue; // 이 열에는 피벗이 없다 → 자유변수 후보
    if (p !== r) {
      [M[r], M[p]] = [M[p], M[r]];
      pivots.push([r, c]);
      snap(`R_{${r + 1}} \\leftrightarrow R_{${p + 1}}`, `${c + 1}번째 열의 피벗 위치(맨 위 0 이 아닌 수)를 ${r + 1}행으로 올립니다.`, 'forward', [r, p]);
    } else {
      pivots.push([r, c]);
    }
    for (let i = r + 1; i < rows; i++) {
      if (isZero(M[i][c])) continue;
      const factor = div(M[i][c], M[r][c]);
      M[i] = M[i].map((x, k) => sub(x, mul(factor, M[r][k])));
      snap(replaceTex(i, r, factor), `${c + 1}번째 열의 피벗 아래(${i + 1}행)를 0 으로 만듭니다.`, 'forward', [i]);
    }
    r++;
  }
  snap('', '사다리꼴(echelon form)이 되었습니다. 이제 후진 단계로 피벗을 1 로 만들고 피벗 위를 0 으로 만듭니다.', 'forward', []);

  // ── 후진 단계 ──
  for (let k = pivots.length - 1; k >= 0; k--) {
    const [pr, pc] = pivots[k];
    if (!isOne(M[pr][pc])) {
      const factor = div(frac(1), M[pr][pc]);
      M[pr] = M[pr].map((x) => mul(factor, x));
      snap(`R_{${pr + 1}} \\leftarrow ${factor.d === 1 && factor.n < 0 ? `(${factor.n})` : toTex(factor)}\\,R_{${pr + 1}}`, `${pr + 1}행의 피벗을 1 로 만듭니다 (스케일링).`, 'backward', [pr]);
    }
    for (let i = 0; i < pr; i++) {
      if (isZero(M[i][pc])) continue;
      const factor = M[i][pc];
      M[i] = M[i].map((x, kk) => sub(x, mul(factor, M[pr][kk])));
      snap(replaceTex(i, pr, factor), `${pc + 1}번째 열의 피벗 위(${i + 1}행)를 0 으로 만듭니다.`, 'backward', [i]);
    }
  }
  snap('', '기약 사다리꼴(RREF)입니다.', 'done', []);

  // ── 해 분석 ──
  const pivotCols = pivots.map(([, c]) => c);
  const freeCols = Array.from({ length: nUnknowns }, (_, c) => c).filter((c) => !pivotCols.includes(c));
  const inconsistent = M.some((row) => row.slice(0, nUnknowns).every(isZero) && !isZero(row[nUnknowns]));

  let solution: Solution;
  if (inconsistent) {
    solution = { kind: 'none' };
  } else if (freeCols.length === 0) {
    const values = Array.from({ length: nUnknowns }, () => frac(0));
    pivots.forEach(([pr, pc]) => (values[pc] = M[pr][nUnknowns]));
    solution = { kind: 'unique', values };
  } else {
    const particular = Array.from({ length: nUnknowns }, () => frac(0));
    pivots.forEach(([pr, pc]) => (particular[pc] = M[pr][nUnknowns]));
    const directions = freeCols.map((f) => {
      const vec = Array.from({ length: nUnknowns }, () => frac(0));
      vec[f] = frac(1);
      pivots.forEach(([pr, pc]) => (vec[pc] = neg(M[pr][f])));
      return { freeCol: f, vec };
    });
    solution = { kind: 'infinite', particular, directions };
  }

  return { steps, rref: M, pivotCols, freeCols, solution };
}

