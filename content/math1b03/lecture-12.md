---
course: MATH 1B03
topic: Section 2.3 - Characterizations of Invertible Matrices
source: 1B03_section2.3.pdf
tags:
  - math1b03
  - linear-algebra
  - invertible-matrix-theorem
  - triangular-matrix
  - lecture-note
---

# Section 2.3 Characterizations of Invertible Matrices (강의 슬라이드 정리)

> [!warning] 이 노트에 대하여
> 슬라이드 `1B03_section2.3.pdf`(10장)의 순서를 따랐습니다. 슬라이드의 **"Example:" 두 칸(가역 행렬 정리 예제, 삼각행렬의 $k$ 값 예제)은 PDF 에 행렬이 비어 있어서** 제가 예제를 직접 만들었습니다 (계산은 검산했습니다). 실제 수업의 예제와는 다를 수 있습니다.

## 1. 가역행렬 정리 (The Invertible Matrix Theorem) ⭐⭐⭐

> [!summary] Theorem (IMT)
> $A$ 가 **정사각 $n \times n$ 행렬**이라 하자. 그러면 다음 명제들은 **모두 동치**이다 (하나가 참이면 전부 참, 하나가 거짓이면 전부 거짓).
> * **(a)** $A$ 는 가역행렬이다.
> * **(b)** $A$ 는 $I_n$ 과 행동치이다.
> * **(c)** $A$ 는 **$n$ 개의 피벗 위치**를 가진다.
> * **(d)** 방정식 $A\mathbf{x} = \mathbf{0}$ 은 **자명해만** 가진다.
> * **(e)** $A$ 의 열들은 **일차독립**이다.
> * **(f)** 선형변환 $\mathbf{x} \mapsto A\mathbf{x}$ 는 **일대일(one-to-one)** 이다.
> * **(g)** 방정식 $A\mathbf{x} = \mathbf{b}$ 는 **모든 $\mathbf{b} \in \mathbb{R}^n$ 에 대해 적어도 하나의 해**를 가진다.
> * **(h)** $A$ 의 열들은 **$\mathbb{R}^n$ 을 생성(span)** 한다.
> * **(i)** 선형변환 $\mathbf{x} \mapsto A\mathbf{x}$ 는 **$\mathbb{R}^n$ 위로(onto)** 사상한다.
> * **(j)** $CA = I$ 인 $n \times n$ 행렬 $C$ 가 존재한다.
> * **(k)** $AD = I$ 인 $n \times n$ 행렬 $D$ 가 존재한다.
> * **(l)** $A^T$ 는 가역행렬이다.

> [!tip] 쉽게 말하면
> 정사각행렬에서는 **"일대일(단사)"과 "위로(전사)"가 서로 같은 말**이 됩니다 (보통 함수에서는 별개입니다). 그래서 지금까지 배운 거의 모든 개념 —**피벗, 일차독립, 생성, 해의 존재·유일성, 선형변환의 성질**— 이 하나의 질문 "**$A$ 가 가역인가?**" 로 묶입니다. 이 목록 중 하나만 확인하면 나머지는 공짜입니다.

> [!note] 외우는 요령 (제가 정리한 묶음)
> * **피벗·소거 관점**: (b), (c) — $n$ 개의 피벗, $I_n$ 으로 소거됨
> * **일차독립 관점**: (d), (e), (f) — 자명해뿐, 열이 일차독립, 일대일
> * **생성/존재 관점**: (g), (h), (i) — 모든 $\mathbf{b}$ 가 풀림, 열이 $\mathbb{R}^n$ 생성, 위로
> * **역행렬 관점**: (a), (j), (k), (l) — 역행렬 존재, 좌/우 역행렬, 전치도 가역

> [!example] 예제 (제가 만든 예제)
> $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ 은 가역인가?
> * 둘째 열 $(2, 4) = 2 \cdot (1, 2)$ 이므로 **열들이 일차종속**입니다 (IMT (e) 가 거짓).
> * IMT 에 의해 **모든 명제가 거짓**입니다. 즉 $A$ 는 가역이 아니고, 피벗은 1 개뿐이며, $A\mathbf{x} = \mathbf{0}$ 은 비자명해(예: $(2, -1)$ )를 가지고, $A\mathbf{x} = \mathbf{b}$ 는 **어떤 $\mathbf{b}$ 에 대해서는 해가 없고**, $\mathbf{x} \mapsto A\mathbf{x}$ 는 일대일도 위로도 아닙니다.
> * 검산: $A\begin{bmatrix} 2 \\ -1 \end{bmatrix} = \begin{bmatrix} 2 - 2 \\ 4 - 4 \end{bmatrix} = \mathbf{0}$ ✓. (또 $\det A = 4 - 4 = 0$ 이라 2.2절의 판정과도 일치합니다.)

## 2. 한쪽 역행렬 (One-Sided Inverses)

> [!summary] Theorem
> $A$ 와 $B$ 가 **정사각행렬**이고 $AB = I$ 이면, $A$ 와 $B$ 는 **둘 다 가역**이며 $B = A^{-1}$, $A = B^{-1}$ 이다.

> [!tip] Key Idea
> **정사각행렬에서는 $AB = I$ 와 $BA = I$ 중 하나만 확인하면 충분합니다.** 나머지 하나는 자동으로 따라옵니다. (IMT 의 (j), (k) 가 동치라는 뜻이기도 합니다.) 정사각이 아닌 행렬에서는 이 말이 성립하지 않습니다.

## 3. 삼각행렬 (Triangular Matrices)

> [!abstract] Definition
> $A$ 가 정사각행렬일 때
> * **상삼각행렬(upper triangular)**: 0 이 아닌 성분이 **모두 주대각선 위 또는 그 위쪽**에 있다.
> * **하삼각행렬(lower triangular)**: 0 이 아닌 성분이 **모두 주대각선 위 또는 그 아래쪽**에 있다.

> [!summary] Fact
> **삼각행렬이 가역 $\iff$ 대각 성분이 모두 0 이 아니다.**

> [!example] 예제 (제가 만든 예제)
> $A = \begin{bmatrix} 2 & 5 & 1 \\ 0 & k-3 & 4 \\ 0 & 0 & 7 \end{bmatrix}$ 이 가역이 되는 $k$ 의 값은?
> * 상삼각행렬이므로 **대각 성분 $2,\ k-3,\ 7$ 이 모두 0 이 아니어야** 합니다.
> * $2 \neq 0$, $7 \neq 0$ 이므로 조건은 $k - 3 \neq 0$, 즉 **$k \neq 3$**.
> * 이유(IMT (c)): 삼각행렬은 이미 사다리꼴이라 **대각 성분이 피벗**이 됩니다. 대각 성분이 모두 0 이 아니면 피벗이 3 개이고, $k = 3$ 이면 둘째 열에 피벗이 없습니다.

## 4. 가역 선형변환 (Invertible Linear Transformations)

> [!abstract] Definition
> 선형변환 $T : \mathbb{R}^n \to \mathbb{R}^n$ 이 **가역(invertible)** 이라는 것은, 함수 $S : \mathbb{R}^n \to \mathbb{R}^n$ 가 존재하여
> $$S(T(\mathbf{x})) = \mathbf{x} \quad \text{and} \quad T(S(\mathbf{x})) = \mathbf{x} \qquad \text{for all } \mathbf{x} \in \mathbb{R}^n$$
> 를 만족한다는 뜻입니다. 이때 $S$ 를 $T$ 의 **역변환(inverse)** 이라 하고 $T^{-1}$ 로 씁니다.

> [!summary] Theorem
> $T : \mathbb{R}^n \to \mathbb{R}^n$ 이 선형변환이고 $A$ 가 $T$ 의 **표준행렬**이면
> $$T \text{ 가 가역} \iff A \text{ 가 가역행렬}$$
> $T$ 가 가역이면 **$T^{-1}$ 의 표준행렬은 $A^{-1}$** 이다. 즉
> $$T^{-1}(\mathbf{x}) = A^{-1}\mathbf{x}$$

> [!tip] Key Idea
> **선형변환과 그 행렬 표현은 가역성이 같습니다.** 변환을 되돌리는 것은 행렬의 역행렬을 곱하는 것과 같습니다.

> [!example] 예제 (2.2절 예제를 변환으로 다시 보기)
> $T(\mathbf{x}) = A\mathbf{x}$, $A = \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$ (가로 방향으로 미는 **밀기 변환**: $(x_1, x_2) \mapsto (x_1 + 3x_2,\ x_2)$) 이면 $A^{-1} = \begin{bmatrix} 1 & -3 \\ 0 & 1 \end{bmatrix}$ 이므로
> $$T^{-1}(x_1, x_2) = (x_1 - 3x_2,\ x_2)$$
> 즉 **반대 방향으로 같은 만큼 밀면** 원래대로 돌아옵니다.
