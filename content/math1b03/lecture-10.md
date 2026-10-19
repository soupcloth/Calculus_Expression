---
course: MATH 1B03
topic: Section 2.1 - Matrix Operations
source: 1B03_section2.1.pdf
tags:
  - math1b03
  - linear-algebra
  - matrix-operations
  - matrix-multiplication
  - transpose
  - lecture-note
---

# Section 2.1 Matrix Operations (강의 슬라이드 정리)

> [!warning] 이 노트에 대하여
> 슬라이드 `1B03_section2.1.pdf`(16장)의 순서를 따랐습니다. 슬라이드의 **"Example:" 칸 네 곳**(합·스칼라배, 행렬 곱 두 곳, 전치)은 **PDF 에 내용이 비어 있어서** 제가 예제를 직접 만들어 넣었습니다 (계산은 검산했습니다). 실제 수업의 예제와는 다를 수 있습니다.

## 1. 행렬 용어 (Matrix Terminology)

> [!abstract] Definition
> **행렬(matrix)** 은 **성분(entries)** 이라 부르는 수들의 직사각형 배열입니다.
> * $a_{ij}$ 는 행렬 $A$ 의 **$i$ 번째 행, $j$ 번째 열**에 있는 수입니다.
> * 행렬의 **크기(size)** 는 **행의 수 × 열의 수** 로 씁니다.
> * 일반적인 $m \times n$ 행렬:
> $$A = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix}$$

> [!tip] 쉽게 말하면
> 첨자는 **"행 먼저, 열 나중"** 입니다. $a_{23}$ 은 2행 3열. 크기도 "행 × 열" 순서라서 $2 \times 3$ 행렬은 행이 2개, 열이 3개입니다.

## 2. 특수한 행렬 (Special Matrices)

* **정사각행렬 (Square matrix)**: $n \times n$ 행렬 (행과 열의 수가 같음).
* **대각행렬 (Diagonal matrix)**: **모든 $i \neq j$ 에 대해 $a_{ij} = 0$** 인 정사각행렬.
* **단위행렬 (Identity matrix)**: **주대각선이 모두 1** 인 대각행렬. $I_n$ 으로 씀.
* **영행렬 (Zero matrix)**: 모든 성분이 0 인 행렬 (**정사각일 필요 없음**).

## 3. 합과 스칼라배 (Sums and Scalar Multiples)

> [!abstract] Definition
> $A = [a_{ij}]$, $B = [b_{ij}]$ 가 **같은 크기**의 행렬이고 $r \in \mathbb{R}$ 이면
> * $A + B = [\,a_{ij} + b_{ij}\,]$
> * $rA = [\,r\,a_{ij}\,]$

> [!tip] Key Idea
> 행렬의 덧셈은 **성분끼리(component-wise)** 하고, 스칼라배는 **모든 성분에 똑같이 곱합니다.** 크기가 다른 행렬끼리는 더할 수 없습니다.

> [!example] 예제 (제가 만든 예제)
> $A = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}$, $B = \begin{bmatrix} 0 & -1 & 2 \\ 3 & 1 & -2 \end{bmatrix}$ 일 때
> $$A + B = \begin{bmatrix} 1 & 1 & 5 \\ 7 & 6 & 4 \end{bmatrix}, \qquad 2A = \begin{bmatrix} 2 & 4 & 6 \\ 8 & 10 & 12 \end{bmatrix}, \qquad A - 3B = \begin{bmatrix} 1 & 5 & -3 \\ -5 & 2 & 12 \end{bmatrix}$$

### 합과 스칼라배의 성질 (Properties)

> [!summary] Theorem
> $A, B, C$ 가 같은 크기의 행렬이고 $r, s \in \mathbb{R}$ 이면
> * (a) $A + B = B + A$
> * (b) $(A + B) + C = A + (B + C)$
> * (c) $A + 0 = A$
> * (d) $r(A + B) = rA + rB$
> * (e) $(r + s)A = rA + sA$
> * (f) $r(sA) = (rs)A$

## 4. 행렬의 곱 (Matrix Multiplication)

> [!abstract] Definition
> $A$ 가 $m \times n$ 행렬, $B$ 가 $n \times p$ 행렬이고 $B = [\,\mathbf{b}_1\ \cdots\ \mathbf{b}_p\,]$ 이면, **곱 $AB$ 는 $m \times p$ 행렬**
> $$AB = A\,[\,\mathbf{b}_1\ \cdots\ \mathbf{b}_p\,] = [\,A\mathbf{b}_1\ \cdots\ A\mathbf{b}_p\,]$$

> [!tip] Key Idea
> 행렬 곱은 **$AB\mathbf{x} = A(B\mathbf{x})$** 가 되도록 정의됩니다. 즉 $\mathbf{x}$ 에 **먼저 $B$ 를 곱하고, 그 결과 $B\mathbf{x}$ 에 $A$ 를 곱하는** 것과 같습니다. (곱을 **"$B$ 의 각 열에 $A$ 를 적용한 것"** 으로 본 것입니다.)

> [!warning] 크기 조건
> $AB$ 가 정의되려면 **$A$ 의 열의 수 = $B$ 의 행의 수** 여야 합니다 ($m \times \underline{n}$ 과 $\underline{n} \times p$). 결과는 $m \times p$.

> [!example] 예제 (제가 만든 예제 — 열 단위로 계산)
> $A = \begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix}$, $B = \begin{bmatrix} 1 & 4 \\ 2 & -1 \end{bmatrix}$ 이면 $\mathbf{b}_1 = (1, 2)$, $\mathbf{b}_2 = (4, -1)$.
> $$A\mathbf{b}_1 = 1\begin{bmatrix} 2 \\ 0 \end{bmatrix} + 2\begin{bmatrix} 1 \\ 3 \end{bmatrix} = \begin{bmatrix} 4 \\ 6 \end{bmatrix}, \qquad A\mathbf{b}_2 = 4\begin{bmatrix} 2 \\ 0 \end{bmatrix} - 1\begin{bmatrix} 1 \\ 3 \end{bmatrix} = \begin{bmatrix} 7 \\ -3 \end{bmatrix}$$
> $$AB = \begin{bmatrix} 4 & 7 \\ 6 & -3 \end{bmatrix}$$

### 행-열 규칙 (Row-Column Rule)

> [!abstract] Row-Column Rule
> $A$ 가 $m \times n$, $B$ 가 $n \times p$ 일 때, $AB$ 의 **$(i, j)$ 성분**은
> $$a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{in}b_{nj}$$

> [!note] Note
> $(i, j)$ 성분은 **$A$ 의 $i$ 번째 행과 $B$ 의 $j$ 번째 열의 내적(dot product)** 입니다.

> [!example] 예제 (제가 만든 예제)
> $A = \begin{bmatrix} 1 & 2 & 0 \\ -1 & 3 & 1 \end{bmatrix}$ ($2 \times 3$), $B = \begin{bmatrix} 2 & 1 \\ 0 & -1 \\ 4 & 5 \end{bmatrix}$ ($3 \times 2$) 이면 $AB$ 는 $2 \times 2$:
> * $(1,1)$: $1\cdot 2 + 2\cdot 0 + 0\cdot 4 = 2$
> * $(1,2)$: $1\cdot 1 + 2\cdot(-1) + 0\cdot 5 = -1$
> * $(2,1)$: $(-1)\cdot 2 + 3\cdot 0 + 1\cdot 4 = 2$
> * $(2,2)$: $(-1)\cdot 1 + 3\cdot(-1) + 1\cdot 5 = 1$
>
> $$AB = \begin{bmatrix} 2 & -1 \\ 2 & 1 \end{bmatrix}$$
> (같은 두 행렬로 $BA$ 도 정의되지만 크기가 $3 \times 3$ 이라서 $AB$ 와 비교조차 되지 않습니다.)

## 5. 행렬과 선형변환 (Matrices and Linear Transformations)

> [!summary] Fact
> $T_A : \mathbb{R}^n \to \mathbb{R}^m$, $T_B : \mathbb{R}^p \to \mathbb{R}^n$ 이 선형변환이고 $T_A(\mathbf{x}) = A\mathbf{x}$, $T_B(\mathbf{x}) = B\mathbf{x}$ 라 하자. 그러면 **행렬 곱 $AB$ 는 두 변환의 합성(composition)** 인 선형변환 $T_{AB} : \mathbb{R}^p \to \mathbb{R}^m$ 을 정의한다:
> $$T_{AB}(\mathbf{x}) = (T_A \circ T_B)(\mathbf{x}) = T_A(T_B(\mathbf{x})) = A(B\mathbf{x}) = (AB)\mathbf{x}$$

> [!tip] Key Idea
> **행렬 곱 = 변환의 합성** 입니다. 합성은 **오른쪽 변환 $B$ 가 먼저** 적용되므로 $AB$ 는 "먼저 $B$, 그다음 $A$" 입니다. 이것이 곱의 순서가 중요한(교환이 안 되는) 이유입니다.

> [!example] 예제 (제가 만든 예제)
> $B = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ (밀기: $(x_1, x_2) \mapsto (x_1 + x_2, x_2)$), $A = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ (반시계 $90°$ 회전) 이면
> $$AB = \begin{bmatrix} 0 & -1 \\ 1 & 1 \end{bmatrix}$$
> 검산: $\mathbf{e}_2 = (0, 1)$ → $B\mathbf{e}_2 = (1, 1)$ → $A(1, 1) = (-1, 1)$ 이고 $AB$ 의 둘째 열이 $(-1, 1)$ ✓.

## 6. 행렬 곱의 성질 (Properties of Matrix Multiplication)

> [!summary] Theorem
> $A$ 가 $m \times n$ 행렬이고, $B, C$ 가 아래 식의 합과 곱이 정의되는 적당한 크기일 때
> * (a) $A(BC) = (AB)C$ (결합법칙)
> * (b) $A(B + C) = AB + AC$ (왼쪽 분배법칙)
> * (c) $(B + C)A = BA + CA$ (오른쪽 분배법칙)
> * (d) $r(AB) = (rA)B = A(rB)$, 임의의 $r \in \mathbb{R}$
> * (e) $I_m A = A = A I_n$

### 주의할 점 (Warnings) ⚠️

> [!danger] 일반적으로
> 1. **$AB \neq BA$** (교환법칙이 성립하지 않음).
> 2. **$AB = AC$ 라고 해서 $B = C$ 는 아님** (약분 불가).
> 3. **$AB = 0$ 이라고 해서 $A = 0$ 또는 $B = 0$ 은 아님.**

> [!example] 반례 (제가 만든 예제)
> * **1.** $A = \begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix}$, $B = \begin{bmatrix} 1 & 4 \\ 2 & -1 \end{bmatrix}$: $AB = \begin{bmatrix} 4 & 7 \\ 6 & -3 \end{bmatrix}$ 인데 $BA = \begin{bmatrix} 2 & 13 \\ 4 & -1 \end{bmatrix}$.
> * **2.** $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$, $C = \begin{bmatrix} 1 & 2 \\ 5 & 6 \end{bmatrix}$: $AB = AC = \begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}$ 이지만 $B \neq C$.
> * **3.** $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$: $AB = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ 인데 $A \neq 0$, $B \neq 0$.

## 7. 전치행렬 (Transpose)

> [!abstract] Definition
> $A = [a_{ij}]$ 가 $m \times n$ 행렬이면, **전치행렬(transpose) $A^T$** 는 $A$ 의 **행과 열을 맞바꾼 $n \times m$ 행렬**입니다:
> $$A^T = [\,a_{ji}\,]$$

> [!example] 예제 (제가 만든 예제)
> $$A = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix} \ \Longrightarrow\ A^T = \begin{bmatrix} 1 & 4 \\ 2 & 5 \\ 3 & 6 \end{bmatrix}$$
> ($A$ 의 첫 행 $(1, 2, 3)$ 이 $A^T$ 의 첫 열이 됩니다.)

### 전치의 성질 (Properties of Transpose)

> [!summary] Theorem
> $A, B$ 가 아래 식의 합과 곱이 정의되는 적당한 크기일 때
> * (a) $(A^T)^T = A$
> * (b) $(A + B)^T = A^T + B^T$
> * (c) $(cA)^T = c(A^T)$, 모든 $c \in \mathbb{R}$
> * (d) $(AB)^T = B^T A^T$

> [!warning] (d) 에서 순서가 뒤집힙니다
> $(AB)^T = A^T B^T$ **가 아닙니다.** 곱의 전치는 **순서를 뒤집어서** 각각을 전치한 것의 곱입니다.
> 검산: 위의 $A, B$ ($AB = \begin{bmatrix} 4 & 7 \\ 6 & -3 \end{bmatrix}$) 에 대해 $B^T A^T = \begin{bmatrix} 1 & 2 \\ 4 & -1 \end{bmatrix}\begin{bmatrix} 2 & 0 \\ 1 & 3 \end{bmatrix} = \begin{bmatrix} 4 & 6 \\ 7 & -3 \end{bmatrix} = (AB)^T$ ✓.
