---
course: MATH 1B03
week: 3
topic: Solution Sets of Linear Systems
tags:
  - math1b03
  - linear-algebra
  - homogeneous
  - parametric-vector-form
  - lecture-note
---

# 1.5 Solution Sets of Linear Systems (3주차 · 강의 8)

## 1. 동차 연립방정식 (Homogeneous System)

> [!abstract] Definition
> $A\mathbf{x} = \mathbf{0}$ 꼴의 방정식을 **동차(homogeneous)** 라고 합니다. 우변이 영벡터입니다.

* **항상 해를 가집니다**: $\mathbf{x} = \mathbf{0}$ (**자명해, trivial solution**). 따라서 동차 방정식은 절대 inconsistent 가 아닙니다.
* 진짜 관심사는 **자명하지 않은 해(nontrivial solution)** — $\mathbf{x} \ne \mathbf{0}$ 인 해 — 가 있는가입니다.

> [!summary] Theorem
> $A\mathbf{x} = \mathbf{0}$ 이 **자명하지 않은 해를 갖는다 ⇔ 자유변수가 적어도 하나 있다 ⇔ $A$ 에 피벗이 없는 열이 있다.**

## 2. 예제: 동차 방정식의 해집합과 매개변수 벡터 형태

$$\begin{cases} 3x_1 + 5x_2 - 4x_3 = 0 \\ -3x_1 - 2x_2 + 4x_3 = 0 \\ 6x_1 + x_2 - 8x_3 = 0 \end{cases}$$

첨가행렬 $\left[\begin{array}{ccc|c} 3 & 5 & -4 & 0 \\ -3 & -2 & 4 & 0 \\ 6 & 1 & -8 & 0 \end{array}\right]$ 를 소거합니다.

* $R_2 \leftarrow R_2 + R_1$ → $[\,0\ \ 3\ \ 0\ |\ 0\,]$, &nbsp; $R_3 \leftarrow R_3 - 2R_1$ → $[\,0\ \ {-9}\ \ 0\ |\ 0\,]$
* $R_3 \leftarrow R_3 + 3R_2$ → 0 행. 사다리꼴에서 피벗 열은 1, 2 열 → **$x_3$ 이 자유변수.**
* 둘째 행에서 $x_2 = 0$, 첫째 행에서 $3x_1 - 4x_3 = 0$ → $x_1 = \tfrac43 x_3$.

$$\mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} \tfrac43 x_3 \\ 0 \\ x_3 \end{bmatrix} = x_3 \begin{bmatrix} \tfrac43 \\ 0 \\ 1 \end{bmatrix} = x_3 \mathbf{v}$$

이것이 **매개변수 벡터 형태(parametric vector form)** 입니다. 해집합 = $\operatorname{Span}\{\mathbf{v}\}$ = 원점을 지나는 **직선**.

> [!note] 매개변수 벡터 형태 만드는 법
> 1. RREF 를 구한다.
> 2. 기본변수를 자유변수로 표현한다.
> 3. $\mathbf{x}$ 를 성분별로 쓰고 **자유변수마다 묶어서** (자유변수) × (벡터) 의 합으로 정리한다.
> 자유변수가 $k$ 개면 **해집합은 $\operatorname{Span}$ 의 $k$ 개 생성자**로 표현됩니다 (직선 → 평면 → …).

## 3. 비동차 연립방정식 (Nonhomogeneous System)

$A\mathbf{x} = \mathbf{b}$ ($\mathbf{b} \ne \mathbf{0}$) 의 해집합은 어떻게 생겼을까요?

> [!summary] Theorem (해의 구조)
> $A\mathbf{x} = \mathbf{b}$ 가 consistent 하고 $\mathbf{p}$ 를 그 해 중 **하나(특수해, particular solution)** 라 하자. 그러면 $A\mathbf{x} = \mathbf{b}$ 의 해집합은
> $$\{\, \mathbf{w} = \mathbf{p} + \mathbf{v}_h : A\mathbf{v}_h = \mathbf{0} \,\}$$
> 즉 **(특수해) + (동차 방정식 $A\mathbf{x} = \mathbf{0}$ 의 모든 해)** 입니다.

**증명 아이디어**
* $\mathbf{p} + \mathbf{v}_h$ 가 해: $A(\mathbf{p} + \mathbf{v}_h) = A\mathbf{p} + A\mathbf{v}_h = \mathbf{b} + \mathbf{0} = \mathbf{b}$
* 반대로 $\mathbf{w}$ 가 해이면 $A(\mathbf{w} - \mathbf{p}) = \mathbf{b} - \mathbf{b} = \mathbf{0}$ 이므로 $\mathbf{v}_h := \mathbf{w} - \mathbf{p}$ 는 동차 방정식의 해이고 $\mathbf{w} = \mathbf{p} + \mathbf{v}_h$.

**기하학적 의미**: 비동차 해집합은 동차 해집합(원점을 지나는 직선·평면)을 **$\mathbf{p}$ 만큼 평행이동**한 것입니다. $\mathbf{b} \ne \mathbf{0}$ 이면 원점을 지나지 않습니다. 계수를 바꿔 보며 두 직선이 항상 평행함을 확인하세요.

**예제 1 (한 식)**: $x_1 - 2x_2 = 4$. $x_2 = t$ 로 두면 $x_1 = 4 + 2t$ 이므로
$$\mathbf{x} = \begin{bmatrix} 4 \\ 0 \end{bmatrix} + t\begin{bmatrix} 2 \\ 1 \end{bmatrix}$$
특수해 $\mathbf{p} = (4, 0)$, 동차해의 방향 $\mathbf{v}_h = (2, 1)$ ($x_1 - 2x_2 = 0$ 의 해).

**예제 2 (세 식)**: 앞 예제의 계수행렬에 우변 $\mathbf{b} = (7, -1, -4)$ 를 붙인 연립방정식
$$\begin{cases} 3x_1 + 5x_2 - 4x_3 = 7 \\ -3x_1 - 2x_2 + 4x_3 = -1 \\ 6x_1 + x_2 - 8x_3 = -4 \end{cases}$$
는 특수해 $\mathbf{p} = (-1, 2, 0)$ 을 가집니다. 검산: $3(-1) + 5(2) = 7$ ✓, &nbsp; $-3(-1) - 2(2) = -1$ ✓, &nbsp; $6(-1) + 2 = -4$ ✓. 계수행렬이 같으므로 동차해도 앞과 같은 $x_3\left(\tfrac43, 0, 1\right)$ 이고
$$\mathbf{x} = \begin{bmatrix} -1 \\ 2 \\ 0 \end{bmatrix} + x_3\begin{bmatrix} \tfrac43 \\ 0 \\ 1 \end{bmatrix}$$

## 4. 요약: 해집합을 쓰는 순서

1. 첨가행렬을 **RREF** 로 줄인다. (inconsistent 이면 "해 없음")
2. 기본변수를 자유변수로 표현한다.
3. **매개변수 벡터 형태** $\mathbf{x} = \mathbf{p} + x_{f_1}\mathbf{v}_1 + \cdots + x_{f_k}\mathbf{v}_k$ 로 정리한다. 동차이면 $\mathbf{p} = \mathbf{0}$.
4. 검산: $\mathbf{p}$ 가 $A\mathbf{x} = \mathbf{b}$ 를, 각 $\mathbf{v}_i$ 가 $A\mathbf{x} = \mathbf{0}$ 을 만족하는지 확인.

> [!danger] 흔한 실수
> * 비동차 방정식의 해집합을 $\operatorname{Span}$ 이라고 쓰는 것 — $\mathbf{p} \ne \mathbf{0}$ 이면 **원점을 지나지 않으므로** Span 이 아닙니다. (특수해 + Span)
> * 동차 방정식의 해집합이 **비어 있다**고 쓰는 것 — 항상 $\mathbf{0}$ 이 있습니다.
