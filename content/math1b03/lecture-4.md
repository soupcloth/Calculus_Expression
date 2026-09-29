---
course: MATH 1B03
week: 3
topic: Section 1.4 - The Matrix Equation Ax = b
source: 1B03_section1.4.pdf
tags:
  - math1b03
  - linear-algebra
  - matrix-equation
  - lecture-note
---

# Section 1.4 The Matrix Equation Ax = b (강의 슬라이드 정리)

> [!warning] 이 노트에 대하여
> 슬라이드 `1B03_section1.4.pdf`(12장)의 순서를 따랐습니다. **"Example(s):" 칸이 5곳 비어 있어서** 제가 만든 예제를 넣었고 **[슬라이드 빈칸 → 제작 예제]** 로 표시했습니다.

> [!info] 이번 주 할 일 (일정표 기준, 3주차)
> * 교재 1.4, 1.5, 1.7 읽기. 추천 연습문제: 1.4절 1–36 / 1.5절 1–36, 45–48 / 1.7절 1–44
> * **Assignment 2 마감: 9월 26일 토요일 11:59pm.** 이어서 Assignment 3 시작.
> * Matlab **Lab 1** 계속 진행.

## 1. 행렬과 벡터의 곱 (Product of a Matrix and a Vector)

> [!abstract] Definition
> $A$ 가 **$m \times n$ 행렬**이고 열이 $\mathbf{a}_1, \dots, \mathbf{a}_n$ 이며 $\mathbf{x} \in \mathbb{R}^n$ 일 때, $A$ 와 $\mathbf{x}$ 의 **곱** $A\mathbf{x}$ 는 **$A$ 의 열들의 일차결합이며, $\mathbf{x}$ 의 대응하는 성분이 가중치**입니다.
> $$A\mathbf{x} = \big[\,\mathbf{a}_1\ \ \mathbf{a}_2\ \ \cdots\ \ \mathbf{a}_n\,\big]\begin{bmatrix} x_1 \\ \vdots \\ x_n \end{bmatrix} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \cdots + x_n\mathbf{a}_n$$

* $A\mathbf{x}$ 가 **정의되려면** $A$ 의 **열의 수 = $\mathbf{x}$ 의 성분 수** 여야 합니다. 결과는 $\mathbb{R}^m$ 의 벡터입니다.

> [!example] [슬라이드 빈칸 → 제작 예제 1, 2] Product of a Matrix and a Vector
> $$A = \begin{bmatrix} 1 & 2 & -1 \\ 0 & -5 & 3 \end{bmatrix},\quad \mathbf{x} = \begin{bmatrix} 4 \\ 3 \\ 7 \end{bmatrix}: \quad A\mathbf{x} = 4\begin{bmatrix} 1 \\ 0 \end{bmatrix} + 3\begin{bmatrix} 2 \\ -5 \end{bmatrix} + 7\begin{bmatrix} -1 \\ 3 \end{bmatrix} = \begin{bmatrix} 4 + 6 - 7 \\ 0 - 15 + 21 \end{bmatrix} = \begin{bmatrix} 3 \\ 6 \end{bmatrix}$$
> 계산 방식을 두 가지로 비교해 보세요(열의 일차결합 vs 행-벡터 규칙).
>
> 예제 2 (크기 조건 확인): $2 \times 3$ 행렬 $A$ 에 성분이 **2개**인 벡터를 곱하는 것은 **정의되지 않습니다** — 열이 3개이므로 $\mathbf{x}$ 의 성분도 3개여야 합니다.

## 2. 동치인 표현 (Equivalent Representations)

> [!summary] Theorem
> $A$ 가 $m \times n$ 행렬이고 열이 $\mathbf{a}_1, \dots, \mathbf{a}_n$, $\mathbf{b} \in \mathbb{R}^m$ 일 때, 다음 **세 개는 모두 같은 해집합**을 가집니다.
> 1. **행렬방정식** $A\mathbf{x} = \mathbf{b}$
> 2. **벡터방정식** $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \cdots + x_n\mathbf{a}_n = \mathbf{b}$
> 3. **첨가행렬** $[\,\mathbf{a}_1\ \ \mathbf{a}_2\ \ \cdots\ \ \mathbf{a}_n\ \ \mathbf{b}\,]$ 를 가진 **연립방정식**

## 3. 해의 존재성 (Existence of Solutions)

> [!summary] Fact
> 방정식 $A\mathbf{x} = \mathbf{b}$ 는 **$\mathbf{b}$ 가 $A$ 의 열들의 일차결합일 때, 그리고 그때에만** 해를 가집니다.

> [!example] [슬라이드 빈칸 → 제작 예제] Existence of Solutions
> $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ 은 둘째 열이 첫 열의 2배($\mathbf{a}_2 = 2\mathbf{a}_1$)라서 열들의 일차결합은 모두 직선 $y = 2x$ 위에 있습니다. 따라서 $\mathbf{b} = (1, 2)$ 는 $A\mathbf{x} = \mathbf{b}$ 가 **해를 가지고**, $\mathbf{b} = (1, 3)$ 은 **해가 없습니다.**

> [!abstract] Theorem
> $A$ 가 $m \times n$ 행렬일 때 다음 네 명제는 **논리적으로 동치**입니다 (모두 참이거나 모두 거짓).
> a. **각** $\mathbf{b} \in \mathbb{R}^m$ 에 대해 방정식 $A\mathbf{x} = \mathbf{b}$ 가 **해를 가진다**.
> b. **각** $\mathbf{b} \in \mathbb{R}^m$ 이 $A$ 의 열들의 **일차결합**이다.
> c. $A$ 의 열들이 $\mathbb{R}^m$ 을 **생성(span)** 한다.
> d. $A$ 가 **모든 행에 피벗 위치**를 가진다.

> [!danger] Note (슬라이드 강조)
> 이 정리는 **계수행렬 $A$** 에 관한 것이지 **첨가행렬이 아닙니다!**

> [!example] [슬라이드 빈칸 → 제작 예제] Examples
> * $A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 1 & 1 \end{bmatrix}$ ($3 \times 2$): 열이 2개뿐이라 $\mathbb{R}^3$ 을 생성할 수 없습니다. 셋째 행에 피벗이 없으므로(d 실패) 모든 $\mathbf{b}$ 에 대해 풀리지는 않습니다.
> * $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ ($2 \times 2$): $\det = 4 - 6 = -2 \ne 0$ 이라 두 열이 독립 → 모든 행에 피벗 → 모든 $\mathbf{b}$ 에 대해 해가 있습니다.

## 4. Ax 의 계산 (Computation of Ax)

> [!abstract] Row–Vector Rule for Computing $A\mathbf{x}$
> 곱 $A\mathbf{x}$ 가 정의될 때, $A\mathbf{x}$ 의 **$i$ 번째 성분**은 **$A$ 의 $i$ 번째 행의 성분들과 벡터 $\mathbf{x}$ 의 대응하는 성분들의 곱의 합**입니다.
> $$(A\mathbf{x})_i = a_{i1}x_1 + a_{i2}x_2 + \cdots + a_{in}x_n$$

> [!example] [슬라이드 빈칸 → 제작 예제] Computation of Ax
> 위 예제의 첫 성분: $1\cdot 4 + 2\cdot 3 + (-1)\cdot 7 = 3$, 둘째 성분: $0\cdot 4 + (-5)\cdot 3 + 3\cdot 7 = 6$. **열의 일차결합으로 계산한 결과 $(3, 6)$ 과 같습니다.**

## 5. Ax 의 성질 (Properties of the Matrix-Vector Product)

> [!abstract] Theorem
> $A$ 가 $m \times n$ 행렬, $\mathbf{u}, \mathbf{v} \in \mathbb{R}^n$, $c$ 가 스칼라일 때
> a. $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}$
> b. $A(c\mathbf{u}) = c\,A(\mathbf{u})$

이 두 성질이 1.8절에서 **선형변환의 정의**가 됩니다.

## 6. 자주 하는 실수

* $A\mathbf{x}$ 의 **크기 조건**을 무시한다 ($m \times n$ 곱하기 $n \times 1$).
* 존재성 정리를 **첨가행렬**에 적용한다 — 모든 행에 피벗이 있는지는 **$A$ 만** 봅니다.
* "$A\mathbf{x} = \mathbf{b}$ 가 (어떤 하나의 $\mathbf{b}$ 에 대해) 해를 갖는다" 와 "**모든** $\mathbf{b}$ 에 대해 해를 갖는다" 를 혼동한다.
