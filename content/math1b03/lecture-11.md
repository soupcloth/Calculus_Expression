---
course: MATH 1B03
topic: Section 2.2 - The Inverse of a Matrix
source: 1B03_section2.2.pdf
tags:
  - math1b03
  - linear-algebra
  - inverse-matrix
  - determinant
  - lecture-note
---

# Section 2.2 The Inverse of a Matrix (강의 슬라이드 정리)

> [!warning] 이 노트에 대하여
> 슬라이드 `1B03_section2.2 .pdf`(15장)의 순서를 따랐습니다. 슬라이드의 **"Example:" 가운데 알고리즘 예제(12번 슬라이드)는 내용이 비어 있어서** 제가 $3 \times 3$ 예제를 직접 만들어 풀었습니다. 나머지 예제(4, 5, 8, 14번 슬라이드)는 슬라이드에 데이터가 있어 그 풀이를 실었고, **풀이 과정은 제가 썼습니다.**

## 1. 역행렬 (The Inverse of a Matrix)

> [!abstract] Definition
> $n \times n$ 행렬 $A$ 가 **가역(invertible)** 이라는 것은
> $$CA = I \quad \text{and} \quad AC = I$$
> 를 만족하는 $n \times n$ 행렬 $C$ 가 존재한다는 뜻입니다 ($I = I_n$). 이때 $C$ 를 $A$ 의 **역행렬(inverse)** 이라 하고 $A^{-1}$ 로 씁니다.

> [!tip] Key Idea
> **$A^{-1}$ 은 $A$ 의 작용을 "되돌립니다(undoes)."** $A$ 를 곱하고 $A^{-1}$ 을 곱하면 원래대로 돌아옵니다.

> [!note] 직관 (Intuitively)
> * $A$ 의 작용이 **정보를 충분히 보존해서** 유일하게 되돌릴 수 있으면 $A$ 는 **가역(invertible, 또는 nonsingular)** 입니다.
> * $A$ 의 작용이 **되찾을 수 없게 정보를 잃으면** $A$ 는 **가역이 아니며 특이행렬(singular)** 이라 부릅니다.

> [!example] 슬라이드 예제 1
> $A = \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$ 은 가역이고 역행렬은 $C = \begin{bmatrix} 1 & -3 \\ 0 & 1 \end{bmatrix}$.
> 검산: $AC = \begin{bmatrix} 1 & -3 + 3 \\ 0 & 1 \end{bmatrix} = I$ ✓ (그리고 $CA = I$ 도 마찬가지).

> [!example] 슬라이드 예제 2
> $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ 은 **가역이 아닙니다.**
> 이유: 어떤 $C$ 를 곱해도 $AC$ 의 **둘째 행은 항상 $(0, 0)$** 이라서 $I$ 가 될 수 없습니다. (직관: $A$ 는 $(x_1, x_2) \mapsto (x_1, 0)$ 이라 $x_2$ 정보를 지워 버려서 되돌릴 수 없습니다.)

## 2. 2×2 행렬의 행렬식 (The Determinant of a 2 × 2 Matrix)

> [!abstract] Definition
> $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ 의 **행렬식(determinant)** 은 수
> $$\det A = ad - bc$$

> [!tip] Key Idea
> 행렬식은 정사각행렬에 대응되는 **하나의 수**로, 그 행렬에 관한 중요한 정보를 알려 줍니다.

## 3. 2×2 행렬의 역행렬 (The Inverse of a 2 × 2 Matrix)

> [!summary] Theorem
> $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ 이고 $\det A \neq 0$ 이면 $A$ 는 가역이고
> $$A^{-1} = \frac{1}{\det A}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$$

> [!tip] Key Idea
> **$2 \times 2$ 행렬 $A$ 가 가역 $\iff$ $\det A \neq 0$.**
> 외우는 법: 대각선 성분 $a, d$ 는 **자리를 바꾸고**, 다른 두 성분 $b, c$ 는 **부호를 바꾸고**, 전체를 $\det A$ 로 나눕니다.

> [!example] 슬라이드 예제
> $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ 이 가역인지 판단하고, 가역이면 역행렬을 구하라.
> * $\det A = 1\cdot 4 - 2\cdot 3 = -2 \neq 0$ → **가역**.
> * $A^{-1} = \dfrac{1}{-2}\begin{bmatrix} 4 & -2 \\ -3 & 1 \end{bmatrix} = \begin{bmatrix} -2 & 1 \\ \tfrac{3}{2} & -\tfrac{1}{2} \end{bmatrix}$
> * 검산: $AA^{-1} = \begin{bmatrix} -2 + 3 & 1 - 1 \\ -6 + 6 & 3 - 2 \end{bmatrix} = I$ ✓

## 4. 가역행렬의 성질 (Properties of Invertible Matrices)

> [!summary] Theorem
> $A$ 와 $B$ 가 가역이면
> 1. $A^{-1}$ 도 가역이고 $(A^{-1})^{-1} = A$.
> 2. $A^T$ 도 가역이고 $(A^T)^{-1} = (A^{-1})^T$.
> 3. 0 이 아닌 스칼라 $c$ 에 대해 $cA$ 도 가역이고 $(cA)^{-1} = c^{-1}A^{-1}$.
> 4. $AB$ 도 가역이고 $(AB)^{-1} = B^{-1}A^{-1}$.
> 5. $A^{-1}$ 은 **유일**하다.

> [!warning] 4번에서 순서가 뒤집힙니다
> $(AB)^{-1} = B^{-1}A^{-1}$. 전치와 마찬가지로 **순서가 뒤집힙니다.** 직관: 양말을 신고 신발을 신었다면, 되돌릴 때는 **신발을 먼저 벗고** 양말을 벗어야 합니다 ($B$ 를 먼저 적용했으니 $B^{-1}$ 을 **마지막에** 적용).

## 5. 역행렬 구하기 (Finding A⁻¹)

> [!summary] Theorem
> $n \times n$ 행렬 $A$ 가 가역 $\iff$ **$A$ 가 $I_n$ 과 행동치(row equivalent)**.
> 이때 $A$ 를 $I_n$ 으로 만드는 **기본 행 연산(elementary row operations)의 같은 순서**가 $I_n$ 을 $A^{-1}$ 로 바꿉니다.

### 알고리즘 (Algorithm for Finding $A^{-1}$)

> [!abstract] Procedure
> 1. **첨가행렬 $[\,A \mid I\,]$** 를 만든다.
> 2. 기본 행 연산으로 이 첨가행렬을 **행 소거**한다.
> 3. **왼쪽이 단위행렬이 되면** $[\,A \mid I\,] \sim [\,I \mid A^{-1}\,]$ 이므로 $A$ 는 가역이고 **오른쪽이 $A^{-1}$**.
> 4. 왼쪽이 $I$ 가 **되지 않으면** $A$ 는 가역이 아니다.

> [!example] 예제 (제가 만든 예제)
> $A = \begin{bmatrix} 0 & 1 & 2 \\ 1 & 0 & 3 \\ 4 & -3 & 8 \end{bmatrix}$ 의 역행렬을 구하라.
>
> $$[\,A \mid I\,] = \left[\begin{array}{ccc|ccc} 0 & 1 & 2 & 1 & 0 & 0 \\ 1 & 0 & 3 & 0 & 1 & 0 \\ 4 & -3 & 8 & 0 & 0 & 1 \end{array}\right]$$
> 1. $R_1 \leftrightarrow R_2$ (피벗을 1행 1열에): 행 1 = $(1, 0, 3 \mid 0, 1, 0)$, 행 2 = $(0, 1, 2 \mid 1, 0, 0)$.
> 2. $R_3 \to R_3 - 4R_1$: 행 3 = $(0, -3, -4 \mid 0, -4, 1)$.
> 3. $R_3 \to R_3 + 3R_2$: 행 3 = $(0, 0, 2 \mid 3, -4, 1)$.
> 4. $R_3 \to \tfrac{1}{2}R_3$: 행 3 = $(0, 0, 1 \mid \tfrac{3}{2}, -2, \tfrac{1}{2})$.
> 5. $R_1 \to R_1 - 3R_3$: 행 1 = $(1, 0, 0 \mid -\tfrac{9}{2}, 7, -\tfrac{3}{2})$.
> 6. $R_2 \to R_2 - 2R_3$: 행 2 = $(0, 1, 0 \mid -2, 4, -1)$.
>
> 왼쪽이 $I$ 가 되었으므로 $A$ 는 가역이고
> $$A^{-1} = \begin{bmatrix} -\tfrac{9}{2} & 7 & -\tfrac{3}{2} \\ -2 & 4 & -1 \\ \tfrac{3}{2} & -2 & \tfrac{1}{2} \end{bmatrix}$$
> 검산: $AA^{-1} = I$ ✓ (직접 곱해서 확인했습니다).

## 6. 역행렬과 Ax = b 의 해

> [!summary] Theorem
> $A$ 가 **가역인 $n \times n$ 행렬**이면, **모든 $\mathbf{b} \in \mathbb{R}^n$ 에 대해** 방정식 $A\mathbf{x} = \mathbf{b}$ 는 **유일한 해**
> $$\mathbf{x} = A^{-1}\mathbf{b}$$
> 를 가진다.

> [!example] 슬라이드 예제
> 다음을 풀어라.
> $$\begin{aligned} x_1 + 2x_2 &= 10 \\ 2x_1 + 5x_2 &= 12 \end{aligned}$$
> * $A = \begin{bmatrix} 1 & 2 \\ 2 & 5 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 10 \\ 12 \end{bmatrix}$. $\det A = 5 - 4 = 1$ 이므로 $A^{-1} = \begin{bmatrix} 5 & -2 \\ -2 & 1 \end{bmatrix}$.
> * $\mathbf{x} = A^{-1}\mathbf{b} = \begin{bmatrix} 5\cdot 10 - 2\cdot 12 \\ -2\cdot 10 + 12 \end{bmatrix} = \begin{bmatrix} 26 \\ -8 \end{bmatrix}$
> * 검산: $26 + 2(-8) = 10$ ✓, $2(26) + 5(-8) = 12$ ✓.

> [!tip] Key Idea
> 선형연립방정식의 해의 개수는 **계수행렬의 가역성**과 연결됩니다. **$n$ 개의 식, $n$ 개의 미지수인 연립방정식이 정확히 하나의 해를 가진다 $\iff$ 계수행렬이 $I_n$ 으로 행 소거된다 $\iff$ 계수행렬이 가역이다.**

> [!note] 실전 팁
> 해 하나만 구할 때는 $A^{-1}$ 을 구하는 것보다 **$[\,A \mid \mathbf{b}\,]$ 를 바로 행 소거**하는 것이 보통 더 빠릅니다. 역행렬 공식은 $2 \times 2$ 나 이론적 증명에 유용합니다.
