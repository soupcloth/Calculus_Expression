---
course: MATH 1B03
week: 3
topic: Section 1.5 - Solution Sets of Linear Systems
source: 1B03_section1.5.pdf
tags:
  - math1b03
  - linear-algebra
  - homogeneous
  - parametric-vector-form
  - lecture-note
---

# Section 1.5 Solution Sets of Linear Systems (강의 슬라이드 정리)

> [!warning] 이 노트에 대하여
> 슬라이드 `1B03_section1.5.pdf`(11장)의 순서를 따랐습니다. **"Example:" 칸이 4곳 비어 있어서** 제가 만든 예제를 넣었고 **[슬라이드 빈칸 → 제작 예제]** 로 표시했습니다.

## 1. 동차 연립방정식 (Homogeneous Linear Systems)

> [!abstract] Definition
> 연립방정식이 **동차(homogeneous)** 라는 것은 $A\mathbf{x} = \mathbf{0}$ 꼴로 쓸 수 있다는 뜻입니다. 여기서 $A$ 는 $m \times n$ 행렬이고 $\mathbf{0}$ 은 $\mathbb{R}^m$ 의 영벡터입니다.

> [!note] Note
> $A\mathbf{x} = \mathbf{0}$ 은 **항상 적어도 하나의 해 $\mathbf{x} = \mathbf{0}$** 을 가지며, 이를 **자명해(trivial solution)** 라고 부릅니다. 즉 동차 연립방정식은 **절대 inconsistent 하지 않습니다.**

> [!example] [슬라이드 빈칸 → 제작 예제] Homogeneous Linear Systems
> $$\begin{cases} 3x_1 + 5x_2 - 4x_3 = 0 \\ -3x_1 - 2x_2 + 4x_3 = 0 \\ 6x_1 + x_2 - 8x_3 = 0 \end{cases}$$
> 첨가행렬을 소거합니다.
> * $R_2 \leftarrow R_2 + R_1$ → $[\,0\ \ 3\ \ 0\ |\ 0\,]$, &nbsp; $R_3 \leftarrow R_3 - 2R_1$ → $[\,0\ \ {-9}\ \ 0\ |\ 0\,]$
> * $R_3 \leftarrow R_3 + 3R_2$ → 0 행. 피벗 열은 1, 2 열 → **$x_3$ 이 자유변수.**
> * 둘째 행에서 $x_2 = 0$, 첫째 행에서 $3x_1 - 4x_3 = 0$ → $x_1 = \tfrac43 x_3$.
> $$\mathbf{x} = x_3\begin{bmatrix} \tfrac43 \\ 0 \\ 1 \end{bmatrix}$$
> 해집합은 원점을 지나는 **직선**입니다.

### 근본 질문 (Fundamental Question)
동차 연립방정식은 **자명해만** 가지는가, 아니면 **무수히 많은 해**를 가지는가?

> [!summary] Fact
> $A\mathbf{x} = \mathbf{0}$ 이 **자명하지 않은 해(nontrivial solution)** 를 갖는다 ⇔ 연립방정식에 **자유변수가 하나 이상** 있다.

## 2. 비동차 연립방정식 (Nonhomogeneous Linear Systems)

> [!abstract] Definition
> 연립방정식이 **비동차(nonhomogeneous)** 라는 것은 $A\mathbf{x} = \mathbf{b}$ 꼴 ($A$ 는 $m \times n$, $\mathbf{b} \in \mathbb{R}^m$, **$\mathbf{b} \ne \mathbf{0}$**)로 쓸 수 있다는 뜻입니다.

> [!example] [슬라이드 빈칸 → 제작 예제] Nonhomogeneous Linear Systems
> 위 예제의 계수행렬에 우변 $\mathbf{b} = (7, -1, -4)$ 를 붙인 연립방정식은 특수해 $\mathbf{p} = (-1, 2, 0)$ 을 가집니다.
> 검산: $3(-1) + 5(2) = 7$ ✓, &nbsp; $-3(-1) - 2(2) = -1$ ✓, &nbsp; $6(-1) + 2 = -4$ ✓.
> 계수행렬이 같으므로 동차해도 앞과 같은 $x_3\left(\tfrac43, 0, 1\right)$ 이고 일반해는
> $$\mathbf{x} = \begin{bmatrix} -1 \\ 2 \\ 0 \end{bmatrix} + x_3\begin{bmatrix} \tfrac43 \\ 0 \\ 1 \end{bmatrix}$$

## 3. $A\mathbf{x} = \mathbf{0}$ 과 $A\mathbf{x} = \mathbf{b}$ 의 해의 관계 (Relationship Between Solutions)

> [!summary] Theorem
> 방정식 $A\mathbf{x} = \mathbf{b}$ 가 **consistent** 하고 $\mathbf{p}$ 가 그 해 중 하나라고 하자. 그러면 $A\mathbf{x} = \mathbf{b}$ 의 **모든 해**는
> $$\mathbf{w} = \mathbf{p} + \mathbf{v}_h$$
> 꼴로 쓸 수 있다. 여기서 $\mathbf{v}_h$ 는 **동차 방정식 $A\mathbf{x} = \mathbf{0}$ 의 임의의 해**이다.

> [!tip] Key Idea (슬라이드)
> 비동차 연립방정식의 **모든 해를 찾으려면**, 먼저 **해 하나**를 찾고, 거기에 **대응하는 동차 연립방정식의 일반해**를 더한다.

**왜 그런가 (증명 아이디어)**
* $\mathbf{p} + \mathbf{v}_h$ 가 해: $A(\mathbf{p} + \mathbf{v}_h) = A\mathbf{p} + A\mathbf{v}_h = \mathbf{b} + \mathbf{0} = \mathbf{b}$.
* 반대로 $\mathbf{w}$ 가 해이면 $A(\mathbf{w} - \mathbf{p}) = \mathbf{b} - \mathbf{b} = \mathbf{0}$ 이므로 $\mathbf{v}_h := \mathbf{w} - \mathbf{p}$ 는 동차 방정식의 해이고 $\mathbf{w} = \mathbf{p} + \mathbf{v}_h$.

**기하학적 의미**: 비동차 해집합은 동차 해집합(원점을 지나는 직선·평면)을 **$\mathbf{p}$ 만큼 평행이동**한 것입니다. 계수를 바꿔 보며 두 직선이 항상 평행함을 확인하세요.

> [!example] [제작] 식이 하나인 경우
> $x_1 - 2x_2 = 4$. $x_2 = t$ 로 두면 $x_1 = 4 + 2t$ 이므로
> $$\mathbf{x} = \begin{bmatrix} 4 \\ 0 \end{bmatrix} + t\begin{bmatrix} 2 \\ 1 \end{bmatrix}$$
> 특수해 $\mathbf{p} = (4, 0)$, 동차해의 방향 $\mathbf{v}_h = (2, 1)$ ($x_1 - 2x_2 = 0$ 의 해).

## 4. 매개변수 벡터 형태 (Solution Sets in Parametric Vector Form)

> [!summary] Summary — 연립방정식의 해집합을 **매개변수 벡터 형태**로 기술하는 순서
> 1. 첨가행렬을 **기약 사다리꼴**로 줄인다.
> 2. **기본변수와 자유변수**를 찾는다.
> 3. **기본변수를 자유변수로** 푼다.
> 4. 일반해를 **벡터 형태**로 쓴다.
> 5. 해를 **벡터들의 일차결합**으로 나타낸다.

> [!example] [슬라이드 빈칸 → 제작 예제] Solution Sets in Parametric Vector Form
> 앞 강의의 RREF 예제 (기본변수 $x_1, x_3, x_5$ / 자유변수 $x_2, x_4$)
> $$x_1 = -6x_2 - 3x_4,\ \ x_3 = 5 + 4x_4,\ \ x_5 = 7$$
> $$\mathbf{x} = \begin{bmatrix} 0 \\ 0 \\ 5 \\ 0 \\ 7 \end{bmatrix} + x_2\begin{bmatrix} -6 \\ 1 \\ 0 \\ 0 \\ 0 \end{bmatrix} + x_4\begin{bmatrix} -3 \\ 0 \\ 4 \\ 1 \\ 0 \end{bmatrix}$$
> 앞의 벡터가 특수해 $\mathbf{p}$, 뒤의 두 벡터가 동차 방정식의 해를 생성합니다. 행 소거 도구에서 자유변수 예제를 끝까지 진행하면 같은 결과가 나옵니다.

## 5. 흔한 실수

* 비동차 방정식의 해집합을 $\operatorname{Span}$ 이라고 쓰기 — $\mathbf{p} \ne \mathbf{0}$ 이면 **원점을 지나지 않으므로** Span 이 아닙니다 (특수해 + Span).
* 동차 방정식의 해집합이 **비어 있다**고 쓰기 — 항상 $\mathbf{0}$ 이 있습니다.
