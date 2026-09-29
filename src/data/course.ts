import type { Course } from '../types/course';
import { md } from '../lib/markdown';
import { visualizations } from './visualizations';

/**
 * MATH 1X03 강의 노트 더미 데이터.
 * 본문 안의 [라벨](viz:<vizId>) 링크가 인라인 [시각화 실행] 버튼이 된다.
 * 쿼리로 초기 상태를 넘길 수도 있다: viz:discontinuity-types?example=jump
 */
export const course: Course = {
  id: 'math-1x03-2026f',
  code: 'MATH 1X03',
  title: 'Calculus for Math and Stats I',
  instructor: 'Carlos Miguel Cordoba Caycedo',
  term: '2026 Fall',
  visualizations,
  lectures: [
    // ────────────────────────────────────────────────────────────
    {
      id: 'lec-01',
      number: 1,
      date: '2026-09-09',
      title: '함수의 극한과 ε-δ 정의',
      topics: [{ code: '1.1', title: 'The Limit of a Function' }],
      sections: [
        {
          id: 'lec-01-intuition',
          heading: '직관적 개념 vs 엄밀한 정의',
          markdown: md`
            입력값 $x$ 가 $a$ 에 한없이 가까워질 때 ($x \ne a$) 출력값 $f(x)$ 가 하나의 실수 $L$ 에 한없이 가까워지면
            $$\lim_{x \to a} f(x) = L$$
            로 씁니다. **$x = a$ 에서 $f(a)$ 가 정의되어 있는지는 극한의 존재와 무관합니다.**

            > **수학적 엄밀성의 한계** — "한없이 가까워진다"는 정성적 표현일 뿐입니다. 이를 정량적으로 규정한 것이 $\epsilon$-$\delta$ 정의입니다.

            ### Definition 1.1.1 (Limit of a Function)
            $$\forall \epsilon > 0,\; \exists \delta > 0 \ \text{ such that } \ 0 < |x - a| < \delta \implies |f(x) - L| < \epsilon$$

            - $\epsilon$ : 출력값 허용 오차 반경 — $f(x)$ 가 $L$ 에서 벗어날 수 있는 최대 거리
            - $\delta$ : 입력값 제어 반경 — $x$ 가 $a$ 에서 떨어져 있는 거리

            상대방이 아무리 작은 $\epsilon$ 을 요구해도, 우리가 적절한 $\delta$ 를 찾아 $x$ 를 가두기만 하면 $f(x)$ 가 항상 오차 안에 들어온다는 뜻입니다. [ε 띠를 좁히며 δ 찾기](viz:epsilon-delta-2x)
          `,
        },
        {
          id: 'lec-01-proof',
          heading: '예제 1.1.2 — ε-δ 증명 기본형',
          markdown: md`
            **문제.** 정의를 사용하여 $\lim_{x \to 1} 2x = 2$ 를 증명하라.

            1. 임의의 $\epsilon > 0$ 이 주어졌다고 하자.
            2. 목표 부등식을 정리하면 $|2x - 2| = 2|x - 1|$ 이므로, $2|x-1| < \epsilon \iff |x - 1| < \frac{\epsilon}{2}$.
            3. 따라서 **$\delta = \frac{\epsilon}{2}$** 로 잡는다.
            4. $|x - 1| < \delta$ 이면 $|2x - 2| = 2|x-1| < 2 \cdot \frac{\epsilon}{2} = \epsilon$. $\blacksquare$

            슬라이더로 $\epsilon$ 을 바꿔가며 "가장 큰 δ" 가 항상 $\epsilon/2$ 인지 확인해 보세요. [δ = ε/2 확인하기](viz:epsilon-delta-2x)
          `,
        },
        {
          id: 'lec-01-cancel',
          heading: '예제 1.1.3 — 대수적 약분',
          markdown: md`
            $$\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = \lim_{x \to 1} \frac{(x-1)(x+1)}{x-1} = \lim_{x \to 1} (x + 1) = 2$$

            극한 계산에서 $x \ne 1$ 이므로 약분이 허용됩니다. 설령 $x = 1$ 에서 함숫값을 엉뚱하게 $3$ 으로 정해도 극한은 여전히 $2$ 입니다. [f(a) 를 무시하는 ε-δ](viz:epsilon-delta-hole)
          `,
        },
        {
          id: 'lec-01-one-sided',
          heading: '지표 함수와 일방 극한',
          markdown: md`
            집합 $A \subseteq \mathbb{R}$ 의 **지표 함수**
            $$\chi_A(x) = \begin{cases} 1, & x \in A \\ 0, & x \notin A \end{cases}$$

            $A = \mathbb{R}^{\ge 0}$ 일 때 왼쪽에서는 $0$, 오른쪽에서는 $1$ 로 다가가므로 $\lim_{x \to 0} \chi_{\mathbb{R}^{\ge 0}}(x)$ 는 **존재하지 않습니다 (DNE)**. [좌우 극한 비교](viz:discontinuity-types?example=jump)

            ### Proposition 1.1.9 ⭐
            $$\lim_{x \to a} f(x) = L \iff \lim_{x \to a^-} f(x) = L \ \text{ and } \ \lim_{x \to a^+} f(x) = L$$

            > **Remark 1.1.10** — 우극한은 $0 < x - a < \delta$, 좌극한은 $-\delta < x - a < 0$ 으로 제한한 $\epsilon$-$\delta$ 정의입니다.
          `,
        },
        {
          id: 'lec-01-integer',
          heading: '예제 1.1.11 — 극한값과 함숫값의 괴리',
          markdown: md`
            $x = 0$ 근방($x \ne 0$)에서는 정수가 아니므로 $\chi_{\mathbb{Z}}(x) = 0$, 따라서 $\lim_{x \to 0} \chi_{\mathbb{Z}}(x) = 0$.
            그러나 $\chi_{\mathbb{Z}}(0) = 1$ 입니다.

            $$\lim_{x \to 0} \chi_{\mathbb{Z}}(x) = 0 \ne 1 = \chi_{\mathbb{Z}}(0)$$

            이 괴리가 바로 다음 주제인 **연속성**의 필요성으로 이어집니다.
          `,
        },
      ],
    },

    // ────────────────────────────────────────────────────────────
    {
      id: 'lec-02',
      number: 2,
      date: '2026-09-11',
      title: '수직점근선, 극한 법칙, 조임 정리',
      topics: [
        { code: '1.1', title: 'The Limit of a Function' },
        { code: '1.2', title: 'Limit Laws' },
      ],
      sections: [
        {
          id: 'lec-02-asymptote',
          heading: '수직점근선 (Definition 1.1.14)',
          markdown: md`
            $\lim_{x \to a^\pm} f(x) = \pm\infty$ 중 하나라도 성립하면 직선 $x = a$ 를 $f$ 의 **수직점근선**이라 합니다.
            예: $f(x) = \frac{1}{x}$ 는 $x \to 0^+$ 에서 $+\infty$, $x \to 0^-$ 에서 $-\infty$ 로 발산합니다. [1/x 그래프 보기](viz:discontinuity-types?example=essential-blowup)
          `,
        },
        {
          id: 'lec-02-laws',
          heading: '극한 법칙 (Propositions 1.2.1 – 1.2.4)',
          markdown: md`
            $\lim_{x\to a} f(x) = L$, $\lim_{x \to a} g(x) = M$ 이 **모두 존재할 때**:

            | 법칙 | 식 |
            | :--- | :--- |
            | 합·차 | $\lim (f \pm g) = L \pm M$ |
            | 곱 | $\lim (f g) = L M$ |
            | 상수배 | $\lim (c f) = c L$ |
            | 몫 ($M \ne 0$) | $\lim \frac{f}{g} = \frac{L}{M}$ |
            | 거듭제곱 | $\lim f^n = L^n$ |

            > 전제 조건 "두 극한이 모두 존재" 를 잊으면 안 됩니다 — 조임 정리가 필요한 이유입니다.
          `,
        },
        {
          id: 'lec-02-squeeze',
          heading: '조임 정리 (Theorem 1.2.7)',
          markdown: md`
            $a$ 근방에서 $g(x) \le f(x) \le h(x)$ 이고 $\lim_{x \to a} g(x) = \lim_{x \to a} h(x) = L$ 이면
            $$\lim_{x \to a} f(x) = L.$$

            ### 예제 1.2.8 ⭐⭐⭐ — $\lim_{x \to 0} x^2 \sin(1/x)$
            $\sin(1/x)$ 는 $x \to 0$ 에서 $-1$ 과 $1$ 사이를 무한히 진동하므로 극한이 **없고**, 곱 법칙을 쓸 수 없습니다. 대신

            $$-1 \le \sin\!\left(\tfrac{1}{x}\right) \le 1 \quad\Longrightarrow\quad -x^2 \le x^2 \sin\!\left(\tfrac{1}{x}\right) \le x^2$$

            양 끝이 모두 $0$ 으로 가므로 조임 정리에 의해 극한은 $0$ 입니다. [샌드위치 압축 애니메이션](viz:squeeze-x2-sin)
          `,
        },
      ],
    },

    // ────────────────────────────────────────────────────────────
    {
      id: 'lec-03',
      number: 3,
      date: '2026-09-14',
      title: '연속 함수',
      topics: [{ code: '1.3', title: 'Continuous Functions' }],
      sections: [
        {
          id: 'lec-03-definition',
          heading: '한 점에서의 연속성 (Definition 1.3.2)',
          markdown: md`
            $f$ 가 $x = a$ 에서 **연속**이라는 것은
            $$\lim_{x \to a} f(x) = f(a)$$
            즉 ① $f(a)$ 가 정의되고 ② 극한이 존재하며 ③ 둘이 같다는 세 조건을 모두 만족하는 것입니다. 하나라도 깨지는 모습은 [불연속 갤러리](viz:discontinuity-types) 에서 비교할 수 있습니다.
          `,
        },
        {
          id: 'lec-03-algebra',
          heading: '연속 함수의 대수와 합성 (Propositions 1.3.4 – 1.3.8)',
          markdown: md`
            - 다항함수, $e^x$, $\sin x$, $\cos x$, $|x|$ 등은 정의역 전체에서 연속 (Fact 1.3.5).
            - 연속 함수의 합·차·곱·몫(분모 $\ne 0$)은 연속.
            - $g$ 가 $a$ 에서, $f$ 가 $g(a)$ 에서 연속이면 $f \circ g$ 도 $a$ 에서 연속 → **직접 대입**으로 극한 계산 가능.

            > **Example 1.3.11** — 두 함수가 모든 곳에서 불연속이어도 곱은 연속일 수 있습니다. 곱의 연속성에 대한 역은 성립하지 않습니다.
          `,
        },
      ],
    },

    // ────────────────────────────────────────────────────────────
    {
      id: 'lec-04',
      number: 4,
      date: '2026-09-16',
      title: '불연속의 유형과 중간값 정리',
      topics: [
        { code: '1.3', title: 'Continuous Functions' },
        { code: '1.4', title: 'The Intermediate Value Theorem' },
      ],
      sections: [
        {
          id: 'lec-04-types',
          heading: '불연속의 세 가지 유형 (Definition 1.3.14) ⭐',
          markdown: md`
            | 유형 | 조건 | 그래프 모양 |
            | :--- | :--- | :--- |
            | **제거 가능** | 극한 $L$ 은 존재하지만 $L \ne f(a)$ | 한 점만 뚫려 있거나 다른 곳에 찍힘 |
            | **도약** | 좌·우극한이 존재하지만 서로 다름 | 계단처럼 뚝 끊김 |
            | **본질적** | 일방 극한 중 적어도 하나가 없음 | 무한대로 폭발하거나 극심하게 진동 |

            [세 유형 탭으로 비교하기](viz:discontinuity-types)
          `,
        },
        {
          id: 'lec-04-ivt',
          heading: '중간값 정리 (Theorem 1.4.1)',
          markdown: md`
            > **직관** — 연속함수의 그래프는 종이에서 펜을 떼지 않고 그릴 수 있다. 따라서 양 끝점 사이의 모든 높이를 빠짐없이 지난다.

            $f$ 가 $[a, b]$ 에서 연속이고 $A = \min\{f(a), f(b)\}$, $B = \max\{f(a), f(b)\}$ 이면, 임의의 $C \in [A, B]$ 에 대해
            $$\exists\, x_0 \in [a, b] \ \text{ such that } \ f(x_0) = C.$$

            **Remark 1.4.2** — IVT 는 실수의 **완비성** 덕분에 성립합니다. $\mathbb{Q}$ 위에서는 $f(x) = x^2$, $C = \tfrac12$ 에 대해 $x_0 = \tfrac{1}{\sqrt2} \notin \mathbb{Q}$ 이므로 실패합니다.
          `,
        },
        {
          id: 'lec-04-root',
          heading: '예제 1.4.4 ⭐⭐⭐ — 방정식의 실근 존재',
          markdown: md`
            **문제.** $e^x + x^2 \cos(x) = 0$ 이 $[-\pi, 0]$ 에서 해를 가짐을 보여라.

            1. $f(x) = e^x + x^2 \cos x$ 는 연속함수의 합과 곱이므로 $[-\pi, 0]$ 에서 연속.
            2. $f(-\pi) = e^{-\pi} - \pi^2 \approx 0.043 - 9.87 < 0$
            3. $f(0) = 1 > 0$
            4. $f(-\pi) < 0 < f(0)$ 이므로 IVT 에 의해 $f(x_0) = 0$ 인 $x_0 \in [-\pi, 0]$ 가 존재한다. $\blacksquare$

            [펜 드로잉으로 근 찾기](viz:ivt-root)
          `,
        },
      ],
    },

    // ── 이후 강의: 텍스트만 (시각화는 추후 추가) ─────────────────────
    {
      id: 'lec-05',
      number: 5,
      date: '2026-09-18',
      title: '무한대에서의 극한과 수평점근선',
      topics: [{ code: '1.5', title: 'Limits at Infinity' }],
      sections: [
        {
          id: 'lec-05-main',
          heading: '수평점근선 (Definition 1.5.3)',
          markdown: md`
            $\lim_{x \to \infty} f(x) = L$ 또는 $\lim_{x \to -\infty} f(x) = L$ 이면 $y = L$ 을 **수평점근선**이라 합니다.
            예: $\tan^{-1}(x)$ 는 $y = \pm\frac{\pi}{2}$ 를 수평점근선으로 가집니다.

            > **Remark 1.5.6** — 유계(bounded)라고 해서 점근선이 있는 것은 아닙니다 ($\sin x$).
          `,
        },
      ],
    },
    {
      id: 'lec-06',
      number: 6,
      date: '2026-09-21',
      title: '접선과 도함수의 정의',
      topics: [{ code: '2.1', title: 'Derivatives and Rates of Change' }],
      sections: [
        {
          id: 'lec-06-main',
          heading: '한 점에서의 미분계수 (Definition 2.1.3)',
          markdown: md`
            할선의 기울기의 극한으로 접선의 기울기를 정의합니다.
            $$f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a} = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$$
          `,
        },
      ],
    },
    {
      id: 'lec-07',
      number: 7,
      date: '2026-09-23',
      title: '미분가능성과 미분 법칙',
      topics: [{ code: '2.2', title: 'Properties of Derivatives' }],
      sections: [
        {
          id: 'lec-07-main',
          heading: '미분가능하면 연속이다 (Theorem 2.2.3)',
          markdown: md`
            역은 성립하지 않습니다: $|x|$ 는 $x = 0$ 에서 연속이지만 미분 불가능합니다 (Example 2.2.1).
            곱의 법칙 $(fg)' = f'g + fg'$, 몫의 법칙 $\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}$.
          `,
        },
      ],
    },
    {
      id: 'lec-08',
      number: 8,
      date: '2026-09-25',
      title: '일방 미분계수와 연쇄 법칙',
      topics: [{ code: '2.3', title: 'One-Sided Derivatives and the Chain Rule' }],
      sections: [
        {
          id: 'lec-08-main',
          heading: '연쇄 법칙 (Proposition 2.3.4)',
          markdown: md`
            $$(f \circ g)'(x) = f'(g(x))\, g'(x)$$
            역함수의 미분: $(f^{-1})'(y) = \dfrac{1}{f'(f^{-1}(y))}$ — 예: $(\ln x)' = \frac{1}{x}$.
          `,
        },
      ],
    },
    {
      id: 'lec-09',
      number: 9,
      date: '2026-09-28',
      title: '음함수 미분과 극값',
      topics: [
        { code: '2.4', title: 'Implicit Differentiation' },
        { code: '3.1', title: 'Maximum and Minimum Values' },
      ],
      sections: [
        {
          id: 'lec-09-main',
          heading: '페르마 정리와 최대·최소 정리',
          markdown: md`
            - **Fermat (Theorem 3.1.4)**: $f$ 가 $c$ 에서 극값을 갖고 $f'(c)$ 가 존재하면 $f'(c) = 0$.
            - **EVT (Theorem 3.1.8)**: 닫힌구간 $[a, b]$ 에서 연속인 $f$ 는 최댓값과 최솟값을 가진다.
          `,
        },
      ],
    },
  ],
};
