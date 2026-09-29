---
course: MATH 1B03
week: 2
topic: Section 1.3 - Vector Equations
source: 1B03_section1.3.pdf
tags:
  - math1b03
  - linear-algebra
  - vectors
  - span
  - lecture-note
---

# Section 1.3 Vector Equations (강의 슬라이드 정리)

> [!warning] 이 노트에 대하여
> 슬라이드 `1B03_section1.3.pdf`(15장)의 순서를 따랐습니다. **"Example:" 두 칸과 Span 의 "Notes: 1. 2. 3." 칸이 비어 있어서** 제가 채웠고 **[슬라이드 빈칸 → 제작]** 으로 표시했습니다.

## 1. ℝⁿ 의 벡터 (Vectors in ℝⁿ)

* 열이 **하나뿐인 행렬**을 **열벡터(column vector)**, 줄여서 **벡터(vector)** 라고 합니다.
* 두 벡터가 **같다** ⇔ **대응하는 성분이 모두 같다**.
* $n$ 이 양의 정수일 때 **$\mathbb{R}^n$** 은 $n$ 개의 실수의 모든 나열(**순서 있는 $n$-튜플**)의 모임이며, 보통 **$n \times 1$ 열행렬**로 씁니다.
* **영벡터(zero vector)** 는 모든 성분이 0 인 $\mathbb{R}^n$ 의 벡터입니다.

### 벡터의 연산
* **덧셈 (Vector Addition)**: 두 벡터의 합은 **대응하는 성분끼리 더해서** 얻는다.
* **스칼라배 (Scalar Multiplication)**: 벡터에 스칼라를 곱하는 것은 **각 성분에 그 스칼라를 곱하는** 것이다.

$$\begin{bmatrix} 1 \\ -2 \end{bmatrix} + \begin{bmatrix} 2 \\ 5 \end{bmatrix} = \begin{bmatrix} 3 \\ 3 \end{bmatrix}, \qquad 3\begin{bmatrix} 1 \\ -2 \end{bmatrix} = \begin{bmatrix} 3 \\ -6 \end{bmatrix}$$

## 2. ℝⁿ 의 대수적 성질 (Algebraic Properties of ℝⁿ)

모든 $\mathbf{u}, \mathbf{v}, \mathbf{w} \in \mathbb{R}^n$ 과 모든 스칼라 $c, d$ 에 대해

| | |
| :--- | :--- |
| (i) $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$ | (v) $c(\mathbf{u} + \mathbf{v}) = c\mathbf{u} + c\mathbf{v}$ |
| (ii) $(\mathbf{u} + \mathbf{v}) + \mathbf{w} = \mathbf{u} + (\mathbf{v} + \mathbf{w})$ | (vi) $(c + d)\mathbf{u} = c\mathbf{u} + d\mathbf{u}$ |
| (iii) $\mathbf{u} + \mathbf{0} = \mathbf{0} + \mathbf{u} = \mathbf{u}$ | (vii) $c(d\mathbf{u}) = (cd)\mathbf{u}$ |
| (iv) $\mathbf{u} + (-\mathbf{u}) = -\mathbf{u} + \mathbf{u} = \mathbf{0}$ | (viii) $1\mathbf{u} = \mathbf{u}$ |

## 3. ℝ² 의 기하학적 설명 (Geometric Descriptions of ℝ²)

* 평면의 각 점 $P(a, b)$ 에 벡터 $\overrightarrow{OP} = \begin{bmatrix} a \\ b \end{bmatrix}$ 를 대응시킬 수 있습니다. **꼬리(tail)는 원점**, **머리(head)는 점 $P$** 에 놓습니다.
* **평행사변형 법칙 (Parallelogram Law for Vector Addition)**: $\mathbf{u}, \mathbf{v} \in \mathbb{R}^2$ 를 평면의 점으로 보면, $\mathbf{u} + \mathbf{v}$ 는 나머지 꼭짓점이 $\mathbf{u}$, $\mathbf{0}$, $\mathbf{v}$ 인 **평행사변형의 넷째 꼭짓점**입니다.
* **스칼라배 (Scalar Multiplication)**: $\mathbf{u}$ 를 평면의 점으로 보면 $c\mathbf{u}$ 는 **$\mathbf{0}$ 과 $\mathbf{u}$ 를 지나는 직선을 따라** 점을 옮기는 것입니다. 원점에서의 **거리가 변하고**, 방향이 **뒤집힐 수도** 있습니다 ($c < 0$).

## 4. 일차결합 (Linear Combinations)

> [!abstract] Definition
> $\mathbb{R}^n$ 의 벡터 $\mathbf{v}_1, \dots, \mathbf{v}_p$ 와 스칼라 $c_1, \dots, c_p$ 가 주어질 때
> $$\mathbf{y} = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_p\mathbf{v}_p$$
> 를 $\mathbf{v}_1, \dots, \mathbf{v}_p$ 의 **일차결합(linear combination)** 이라 하고, $c_1, \dots, c_p$ 를 **가중치(weights)** 라 합니다.

> [!example] [슬라이드 빈칸 → 제작 예제 1] 일차결합 계산
> $\mathbf{v}_1 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} -1 \\ 2 \end{bmatrix}$ 일 때 $2\mathbf{v}_1 + \mathbf{v}_2 = \begin{bmatrix} 4 - 1 \\ 2 + 2 \end{bmatrix} = \begin{bmatrix} 3 \\ 4 \end{bmatrix}$.
> 가중치 $(c_1, c_2) = (2, 1)$ 을 슬라이더로 맞추면 목표점 $\mathbf{b} = (3, 4)$ 에 정확히 도달합니다.

> [!example] [슬라이드 빈칸 → 제작 예제 2] $\mathbf{b}$ 는 $\mathbf{a}_1, \mathbf{a}_2$ 의 일차결합인가?
> $\mathbf{a}_1 = \begin{bmatrix} 1 \\ -2 \\ -5 \end{bmatrix}$, $\mathbf{a}_2 = \begin{bmatrix} 2 \\ 5 \\ 6 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 7 \\ 4 \\ -3 \end{bmatrix}$ 이면
> $$\left[\begin{array}{cc|c} 1 & 2 & 7 \\ -2 & 5 & 4 \\ -5 & 6 & -3 \end{array}\right]$$
> $R_2 + 2R_1$ → $[\,0\ 9\ |\ 18\,]$, $R_3 + 5R_1$ → $[\,0\ 16\ |\ 32\,]$ 이므로 $x_2 = 2$ (두 식이 일치), $x_1 = 7 - 2(2) = 3$.
> 따라서 $\mathbf{b} = 3\mathbf{a}_1 + 2\mathbf{a}_2$. 검산: $3\mathbf{a}_1 = (3, -6, -15)$, $2\mathbf{a}_2 = (4, 10, 12)$, 합 $= (7, 4, -3)$ ✓.

## 5. 동치인 표현 (Equivalent Representations)

> [!summary] Fact
> **벡터방정식**
> $$x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \cdots + x_n\mathbf{a}_n = \mathbf{b}$$
> 은 **첨가행렬**이 $\big[\,\mathbf{a}_1\ \ \mathbf{a}_2\ \ \cdots\ \ \mathbf{a}_n\ \ \mathbf{b}\,\big]$ 인 연립방정식과 **같은 해집합**을 가집니다.
> 특히 $\mathbf{b}$ 가 $\mathbf{a}_1, \dots, \mathbf{a}_n$ 의 일차결합으로 만들어질 수 있다 ⇔ 위 첨가행렬의 연립방정식에 **해가 존재한다.**

## 6. Span

> [!abstract] Definition
> $\mathbb{R}^n$ 의 벡터 $\mathbf{v}_1, \dots, \mathbf{v}_p$ 의 **모든 일차결합의 집합**을 $\operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ 라 쓰고, $\mathbf{v}_1, \dots, \mathbf{v}_p$ 가 **생성하는(spanned/generated)** $\mathbb{R}^n$ 의 **부분집합**이라 합니다.
> $\operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ 는 $c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p$ ($c_i$ 는 스칼라) 꼴로 쓸 수 있는 **모든 벡터의 모임**입니다.

> [!example] [슬라이드 빈칸 → 제작] Span 의 Notes (슬라이드에 1. 2. 3. 이 비어 있음)
> 1. $\mathbf{0} \in \operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ — 모든 가중치를 0 으로 잡으면 됩니다.
> 2. 각 $\mathbf{v}_j \in \operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ — $c_j = 1$, 나머지는 0.
> 3. Span 의 두 벡터의 합, 그리고 Span 의 벡터의 스칼라배도 다시 Span 안에 있습니다 (닫혀 있다).

### 기하학적 설명: Span{v} 와 Span{u, v}
$\mathbf{u}, \mathbf{v}$ 가 $\mathbb{R}^3$ 의 벡터일 때
* $\operatorname{Span}\{\mathbf{u}\}$ 는 **원점과 벡터 $\mathbf{u}$ 를 지나는 $\mathbb{R}^3$ 의 직선**.
* $\operatorname{Span}\{\mathbf{u}, \mathbf{v}\}$ 는 **원점과 $\mathbf{u}$, $\mathbf{v}$ 를 지나는 $\mathbb{R}^3$ 의 평면** — 단, **$\mathbf{v}$ 가 $\mathbf{u}$ 의 스칼라배가 아닐 때**.

$\mathbf{v}_1, \mathbf{v}_2$ 를 고정하고 가중치를 바꾸면 $c_1\mathbf{v}_1 + c_2\mathbf{v}_2$ 는 어디까지 도달할까요? 평행하지 않으면 평면 전체(ℝ² 라면 전부)를 덮고, 평행하면 직선에 머뭅니다. 벡터를 바꿔 가며 확인해 보세요.

## 7. 동치인 표현 (Equivalent Representations, 두 번째 Fact)

> [!summary] Fact
> $$x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \cdots + x_n\mathbf{a}_n = \mathbf{b}$$
> 의 해를 찾는 것은 대응하는 **첨가행렬** $[\,\mathbf{a}_1\ \cdots\ \mathbf{a}_n\ \ \mathbf{b}\,]$ 를 푸는 것과 같고, 이것은 다음이 성립하는지 판단하는 것과 같습니다.
> $$\mathbf{b} \in \operatorname{Span}\{\mathbf{a}_1, \dots, \mathbf{a}_n\}$$

**네 가지 질문은 모두 같은 질문입니다.**

| 질문 |
| :--- |
| $\mathbf{b}$ 는 $\mathbf{a}_1, \dots, \mathbf{a}_n$ 의 일차결합인가? |
| $\mathbf{b} \in \operatorname{Span}\{\mathbf{a}_1, \dots, \mathbf{a}_n\}$ 인가? |
| $x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n = \mathbf{b}$ 가 해를 갖는가? |
| 첨가행렬 $[\,\mathbf{a}_1 \cdots \mathbf{a}_n\ \mathbf{b}\,]$ 의 연립방정식이 consistent 한가? |

> [!example] [제작] Span 안/밖 판정 (ℝ³)
> $\mathbf{a}_1 = (1, 0, 1)$, $\mathbf{a}_2 = (0, 1, 1)$ 이면 $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$ 는 평면 $z = x + y$ 입니다 (일차결합 $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = (x_1, x_2, x_1 + x_2)$).
> * $\mathbf{b} = (2, 3, 5)$: $5 = 2 + 3$ → **Span 안**, $\mathbf{b} = 2\mathbf{a}_1 + 3\mathbf{a}_2$
> * $\mathbf{c} = (1, 1, 3)$: $3 \ne 1 + 1$ → **Span 밖**. 소거하면 $[\,0\ 0\ |\ 1\,]$ 꼴의 행이 나옵니다.

## 8. 주의

* $\operatorname{Span}$ 은 **집합**입니다. "$\mathbf{b} = \operatorname{Span}\{\dots\}$" 처럼 등호로 쓰지 말고 "$\mathbf{b} \in \operatorname{Span}\{\dots\}$" 로 씁니다.
* 이미 Span 안에 있는 벡터를 추가해도 Span 은 그대로입니다.
