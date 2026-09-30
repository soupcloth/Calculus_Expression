---
course: MATH 1B03
week: 3
topic: Section 1.7 - Linear Independence
source: 1B03_section1.71.pdf
tags:
  - math1b03
  - linear-algebra
  - linear-independence
  - lecture-note
---

# Section 1.7 Linear Independence (강의 슬라이드 정리)

> [!warning] 이 노트에 대하여
> 슬라이드 `1B03_section1.71.pdf`(14장, 1.7절)의 순서를 따랐습니다. 이 절의 슬라이드에는 **예제 데이터가 직접 적혀 있어서**(벡터 $(1,0), (1,2), (3,4)$ 등) 그 풀이를 이 노트에 실었습니다. 풀이 과정은 제가 쓴 것입니다.

## 1. 일차독립의 정의 (Linear Independence)

> [!abstract] Definition
> $\mathbb{R}^n$ 의 벡터 집합 $\{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_p\}$ 가 **일차독립(linearly independent)** 이라는 것은 벡터방정식
> $$x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + \cdots + x_p\mathbf{v}_p = \mathbf{0}$$
> 이 **자명해만** 가진다는 뜻입니다.
>
> 집합 $\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ 가 **일차종속(linearly dependent)** 이라는 것은 **모두 0은 아닌** 가중치 $c_1, \dots, c_p$ 가 존재하여
> $$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_p\mathbf{v}_p = \mathbf{0}$$
> 이 되는 것입니다.

> [!example] 슬라이드 예제 1: $\mathbf{v}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$ 이 일차독립임을 보여라
> $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 = \mathbf{0}$ 은 $\begin{cases} x_1 + x_2 = 0 \\ 2x_2 = 0 \end{cases}$ 이므로 $x_2 = 0$, 이어서 $x_1 = 0$. **자명해뿐** → 일차독립. $\blacksquare$

> [!example] 슬라이드 예제 2: $\mathbf{v}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$, $\mathbf{v}_3 = \begin{bmatrix} 3 \\ 4 \end{bmatrix}$ 이 일차종속임을 보여라
> $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$ 은 $\begin{cases} x_1 + x_2 + 3x_3 = 0 \\ 2x_2 + 4x_3 = 0 \end{cases}$ 입니다.
> 미지수 3개, 식 2개이므로 **자유변수가 생깁니다.** $x_3 = 1$ 로 두면 $x_2 = -2$, $x_1 = -x_2 - 3x_3 = 2 - 3 = -1$.
> 따라서 $-\mathbf{v}_1 - 2\mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$ (즉 $\mathbf{v}_3 = \mathbf{v}_1 + 2\mathbf{v}_2$). 검산: $-(1,0) - 2(1,2) + (3,4) = (-1-2+3,\ 0-4+4) = (0, 0)$ ✓. 자명하지 않은 해가 있으므로 **일차종속.** $\blacksquare$
> (아래 그림에서 세 벡터를 머리-꼬리로 이으면 삼각형이 닫히는 가중치를 직접 볼 수 있습니다.)

## 2. 행렬로 판정하기 (Note)

> [!note] Note
> $\mathbb{R}^n$ 의 벡터 집합 $\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ 가 일차독립인지 판단하는 것은 **동차 연립방정식**
> $$\big[\,\mathbf{v}_1\ \ \mathbf{v}_2\ \ \cdots\ \ \mathbf{v}_p\,\big]\mathbf{x} = \mathbf{0}$$
> 이 **자명해만** 가지는지 판단하는 것과 같습니다.

### 행렬의 열의 일차독립 (Linear Independence of Matrix Columns)

> [!abstract] Definition
> 행렬 $A = [\,\mathbf{a}_1\ \mathbf{a}_2\ \cdots\ \mathbf{a}_n\,]$ 가 주어질 때, 집합 $\{\mathbf{a}_1, \dots, \mathbf{a}_n\}$ 이 일차독립이면 **$A$ 의 열들이 일차독립**이라고 합니다.

> [!summary] Note
> 행렬 $A$ 의 열들이 일차독립 ⇔ 첨가행렬 $[\,\mathbf{a}_1\ \mathbf{a}_2\ \cdots\ \mathbf{a}_n\ |\ \mathbf{0}\,]$ 이 나타내는 연립방정식이 **자명해만** 가진다 ⇔ 방정식 $A\mathbf{x} = \mathbf{0}$ 이 **자명해만** 가진다.
> (1.5절의 사실로부터: 자명해만 가진다 ⇔ **자유변수가 없다** ⇔ **모든 열이 피벗 열**.)

## 3. 벡터가 하나 또는 둘인 집합 (Sets with One or Two Vectors)

> [!summary] Fact
> * **벡터가 하나뿐인** 집합 $\{\mathbf{v}\}$ 가 일차독립 ⇔ $\mathbf{v} \ne \mathbf{0}$.
> * **두 벡터** 집합 $\{\mathbf{u}, \mathbf{v}\}$ 는 **한 벡터가 다른 벡터의 스칼라배이면 일차종속**이고, 일차독립 ⇔ **어느 벡터도 다른 벡터의 스칼라배가 아니다.**

## 4. 기하학적 해석 (Geometric Interpretation in ℝ² or ℝ³)

**두 벡터 (Two vectors)**
* $\mathbf{u}, \mathbf{v}$ 가 **일차종속**이면 **같은 직선 위에** 놓인다 — 즉 **같은 방향이거나 반대 방향**을 가리킨다.
* $\mathbf{u}, \mathbf{v}$ 가 **일차독립**이면 **평행하지 않고 서로 다른 방향**을 가리킨다.

**세 벡터 (Three vectors)**
* $\mathbf{u}, \mathbf{v}, \mathbf{w}$ 가 **일차종속**이면 **같은 평면 위에** 놓인다.
* $\mathbf{u}, \mathbf{v}, \mathbf{w}$ 가 **일차독립**이면 **모두 같은 평면 위에 있지는 않다.**

## 5. 일차종속에 관한 정리들 (Linear Dependence)

> [!abstract] Theorem 1
> 집합 $S = \{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ 가 **영벡터를 포함하면** $S$ 는 **일차종속**이다.

> [!abstract] Theorem 2
> **두 개 이상**의 벡터로 이루어진 집합 $S = \{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ 가 **일차종속 ⇔ $S$ 의 적어도 한 벡터가 나머지 벡터들의 일차결합으로 쓸 수 있다.**
> $S$ 가 일차종속이고 $\mathbf{v}_1 \ne \mathbf{0}$ 이면, **어떤 $\mathbf{v}_j$ ($j > 1$)가 앞선 벡터들 $\mathbf{v}_1, \dots, \mathbf{v}_{j-1}$ 의 일차결합**으로 쓸 수 있다.

> [!abstract] Theorem 3
> 각 벡터의 **성분 수보다 벡터의 개수가 더 많은** 집합은 **일차종속**이다.
> 즉 $\mathbb{R}^n$ 의 집합 $\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ 는 **$p > n$ 이면 일차종속**이다.

> [!example] 슬라이드 예제
> 벡터 $\mathbf{v}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$, $\mathbf{v}_3 = \begin{bmatrix} 3 \\ 4 \end{bmatrix}$ 은 $p = 3$, $n = 2$ 이고 $p > n$ 이므로 **일차종속**입니다.

### $p \le n$ 인 경우 (Note)

> [!danger] Note
> 집합 $S = \{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ 가 $\mathbb{R}^n$ 에서 $p \le n$ 이면 $S$ 는 일차독립일 수도, **아닐 수도** 있습니다.

> [!example] 슬라이드 예제
> $\mathbf{v}_1 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} 3 \\ 6 \end{bmatrix}$ 은 $p = 2$, $n = 2$ 인데도 **일차종속**입니다. $\mathbf{v}_2 = 3\mathbf{v}_1$ 이므로 $3\mathbf{v}_1 - \mathbf{v}_2 = \mathbf{0}$ 입니다.

## 6. 흔한 실수

* "두 벡터씩 짝지어 보면 평행하지 않으니 독립" — **틀립니다.** 세 벡터 중 하나가 나머지 둘의 일차결합일 수 있습니다 (위 $(1,0), (1,2), (3,4)$ 는 어느 두 개도 평행하지 않지만 종속).
* 독립성은 **계수행렬 $A$ 의 열이 모두 피벗 열인가**로 판정합니다. 우변이 $\mathbf{0}$ 인 첨가열은 소거해도 계속 0 이므로 판정에 아무 영향이 없습니다.
* $p > n$ 정리는 **종속임을 알려 주는** 정리이지, $p \le n$ 이 독립을 보장하지는 않습니다.
