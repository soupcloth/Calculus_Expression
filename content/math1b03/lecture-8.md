---
course: MATH 1B03
week: 4
topic: Section 1.9 - The Matrix of a Linear Transformation
source: 1B03_section1.9.pdf
tags:
  - math1b03
  - linear-algebra
  - standard-matrix
  - one-to-one
  - onto
  - lecture-note
---

# Section 1.9 The Matrix of a Linear Transformation (강의 슬라이드 정리)

> [!warning] 이 노트에 대하여
> 슬라이드 `1B03_section1.9.pdf`(14장)의 순서를 따랐습니다. 슬라이드에 **예제 데이터가 적혀 있어서** 그 풀이를 실었고(풀이 과정은 제가 쓴 것), 마지막 **"Example: Determine whether the linear transformation is one-to-one and onto."** 칸은 어떤 변환인지 비어 있어서 제가 예제를 넣었습니다.

## 1. 단위행렬 (Identity Matrix)

> [!abstract] Definition
> $n \times n$ (정사각) 행렬이 **단위행렬(identity matrix)** 이라는 것은
> * **주대각선이 모두 1**이고
> * **그 밖의 성분은 모두 0**이라는 뜻입니다.

## 2. ℝⁿ 의 표준기저 (Standard Basis of ℝⁿ)

> [!abstract] Definition
> 집합 $\{\mathbf{e}_1, \mathbf{e}_2, \dots, \mathbf{e}_n\}$ 를 **$\mathbb{R}^n$ 의 표준기저(standard basis)** 라 합니다. 여기서 $\mathbf{e}_j$ 는 **단위행렬 $I_n$ 의 $j$ 번째 열**입니다.

예: $\mathbb{R}^2$ 에서 $\mathbf{e}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$, $\mathbf{e}_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$.

## 3. 선형변환과 표준기저 (Linear Transformations and the Standard Basis)

> [!summary] Fact
> $T : \mathbb{R}^n \to \mathbb{R}^m$ 이 선형변환이면, $T$ 는 **$T$ 가 $\mathbf{e}_1, \mathbf{e}_2, \dots, \mathbf{e}_n$ 에 하는 일에 의해 완전히 결정됩니다.**

> [!tip] Key Idea
> $\mathbb{R}^n$ 의 모든 벡터 $\mathbf{x}$ 는 기저벡터 $\mathbf{e}_1, \dots, \mathbf{e}_n$ 의 일차결합으로 쓸 수 있으므로, 변환된 벡터 $T(\mathbf{x})$ 도 **변환된 기저벡터 $T(\mathbf{e}_1), \dots, T(\mathbf{e}_n)$ 의 같은 일차결합**으로 쓸 수 있습니다.
> $$\mathbf{x} = x_1\mathbf{e}_1 + \cdots + x_n\mathbf{e}_n \ \Longrightarrow\ T(\mathbf{x}) = x_1T(\mathbf{e}_1) + \cdots + x_nT(\mathbf{e}_n)$$

> [!example] 슬라이드 예제
> $T : \mathbb{R}^2 \to \mathbb{R}^3$ 가 선형변환이고 $T\!\left(\begin{bmatrix} 1 \\ 0 \end{bmatrix}\right) = \begin{bmatrix} 3 \\ 1 \\ 4 \end{bmatrix}$, $T\!\left(\begin{bmatrix} 0 \\ 1 \end{bmatrix}\right) = \begin{bmatrix} 2 \\ 7 \\ 1 \end{bmatrix}$ 이다. 임의의 $\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} \in \mathbb{R}^2$ 에 대한 $T$ 의 공식을 구하라.
> $$T\!\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = x_1\begin{bmatrix} 3 \\ 1 \\ 4 \end{bmatrix} + x_2\begin{bmatrix} 2 \\ 7 \\ 1 \end{bmatrix} = \begin{bmatrix} 3x_1 + 2x_2 \\ x_1 + 7x_2 \\ 4x_1 + x_2 \end{bmatrix}$$
> 검산: $x = (1, 0)$ 을 넣으면 $(3, 1, 4)$, $x = (0, 1)$ 을 넣으면 $(2, 7, 1)$ ✓.

## 4. 선형변환의 표준행렬 (Standard Matrix for the Linear Transformation T)

> [!summary] Theorem
> $T : \mathbb{R}^n \to \mathbb{R}^m$ 이 **선형변환**이라 하자. 그러면 모든 $\mathbf{x} \in \mathbb{R}^n$ 에 대해
> $$T(\mathbf{x}) = A\mathbf{x}$$
> 를 만족하는 **유일한** 행렬 $A$ 가 존재한다. 이 $A$ 를 **$T$ 의 표준행렬(standard matrix)** 이라 한다.

**$A$ 를 구성하는 방법 (To Construct $A$)**
1. $\mathbb{R}^n$ 의 표준기저벡터에 대해 $T(\mathbf{e}_1), T(\mathbf{e}_2), \dots, T(\mathbf{e}_n)$ 을 계산한다.
2. $m \times n$ 행렬 $A = \big[\,T(\mathbf{e}_1)\ \ T(\mathbf{e}_2)\ \ \cdots\ \ T(\mathbf{e}_n)\,\big]$ 을 만든다.

즉 **행렬의 $j$ 번째 열은 $\mathbf{e}_j$ 의 상**입니다.

> [!example] 슬라이드 예제
> $T : \mathbb{R}^2 \to \mathbb{R}^2$ 가 선형변환이고 $T\!\left(\begin{bmatrix} 1 \\ -1 \end{bmatrix}\right) = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$, $T\!\left(\begin{bmatrix} 1 \\ 2 \end{bmatrix}\right) = \begin{bmatrix} 5 \\ 4 \end{bmatrix}$ 이다. $T$ 의 표준행렬을 구하라.
>
> 주어진 것은 $\mathbf{e}_1, \mathbf{e}_2$ 가 **아닌** 벡터들의 상이므로, 먼저 $\mathbf{e}_1, \mathbf{e}_2$ 를 $\mathbf{u} = (1, -1)$, $\mathbf{v} = (1, 2)$ 의 일차결합으로 씁니다.
> * $\mathbf{e}_1 = a\mathbf{u} + b\mathbf{v}$: $a + b = 1$, $-a + 2b = 0$ → $a = 2b$, $3b = 1$ → $a = \tfrac23,\ b = \tfrac13$
> * $\mathbf{e}_2 = a\mathbf{u} + b\mathbf{v}$: $a + b = 0$, $-a + 2b = 1$ → $a = -b$, $3b = 1$ → $a = -\tfrac13,\ b = \tfrac13$
>
> 선형성으로
> * $T(\mathbf{e}_1) = \tfrac23\begin{bmatrix} 2 \\ 1 \end{bmatrix} + \tfrac13\begin{bmatrix} 5 \\ 4 \end{bmatrix} = \begin{bmatrix} 3 \\ 2 \end{bmatrix}$
> * $T(\mathbf{e}_2) = -\tfrac13\begin{bmatrix} 2 \\ 1 \end{bmatrix} + \tfrac13\begin{bmatrix} 5 \\ 4 \end{bmatrix} = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$
> $$A = \begin{bmatrix} 3 & 1 \\ 2 & 1 \end{bmatrix}$$
> 검산: $A\begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$ ✓, &nbsp; $A\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 5 \\ 4 \end{bmatrix}$ ✓. 아래 그림에서 이 변환을 선택하면 두 열이 어디로 가는지 볼 수 있습니다.

## 5. ℝ² 의 기하학적 선형변환 (Geometric Linear Transformations of ℝ²)

**반사(reflection), 회전(rotation), 확대·축소(dilation), 전단(shear)** 등 평면의 많은 기하학적 변환은 선형변환입니다.

> [!example] 슬라이드 예제 (수평 전단)
> $T : \mathbb{R}^2 \to \mathbb{R}^2$ 가 **$\mathbf{e}_1$ 은 그대로 두고 $\mathbf{e}_2$ 를 $\mathbf{e}_2 + 3\mathbf{e}_1$ 로 보내는 수평 전단**이다. 표준행렬을 구하라.
> $T(\mathbf{e}_1) = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$, $T(\mathbf{e}_2) = \mathbf{e}_2 + 3\mathbf{e}_1 = \begin{bmatrix} 3 \\ 1 \end{bmatrix}$ 이므로
> $$A = \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$$
> (일반적인 전단은 $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$, 여기서는 $k = 3$)

[제작 참고] 다른 대표적인 표준행렬 ($T(\mathbf{e}_1)$, $T(\mathbf{e}_2)$ 를 열로):

| 변환 | 표준행렬 |
| :--- | :--- |
| 항등변환 | $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ |
| $r$ 배 확대 | $\begin{bmatrix} r & 0 \\ 0 & r \end{bmatrix}$ |
| $x_1$축 대칭 | $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ |
| $x_1$축으로의 사영 | $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ |
| 반시계 $\theta$ 회전 | $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ |

## 6. 전사 (Onto)

> [!abstract] Definition
> 사상 $T : \mathbb{R}^n \to \mathbb{R}^m$ 이 **$\mathbb{R}^m$ 위로의 전사(onto, surjective)** 라는 것은 **모든** $\mathbf{b} \in \mathbb{R}^m$ 에 대해 $T(\mathbf{x}) = \mathbf{b}$ 인 $\mathbf{x} \in \mathbb{R}^n$ 이 **적어도 하나** 존재하는 것입니다. (치역 = 공역)

## 7. 일대일 (One-to-One)

> [!abstract] Definition
> 사상 $T : \mathbb{R}^n \to \mathbb{R}^m$ 이 **일대일(one-to-one)** 이라는 것은 $T$ 의 **치역에 속하는 모든** $\mathbf{b}$ 에 대해 $T(\mathbf{x}) = \mathbf{b}$ 인 $\mathbf{x} \in \mathbb{R}^n$ 이 **유일하게** 존재하는 것입니다.

### 존재성과 유일성 질문 (Existence and Uniqueness Questions)

| | 묻는 것 |
| :--- | :--- |
| **Onto** — 존재성 | 모든 $\mathbf{b}$ 에 대해 $T(\mathbf{x}) = \mathbf{b}$ 인 $\mathbf{x}$ 가 **존재하는가?** |
| **One-to-one** — 유일성 | 모든 $\mathbf{b}$ 에 대해 $T(\mathbf{x}) = \mathbf{b}$ 인 $\mathbf{x}$ 가 **많아야 하나인가?** |

## 8. 일대일과 전사의 판정 (One-to-One and Onto)

> [!summary] Theorem
> $T : \mathbb{R}^n \to \mathbb{R}^m$ 이 선형변환이고 $A$ 가 $T$ 의 표준행렬이라 하자. 그러면
>
> **(a)** $T$ 가 $\mathbb{R}^n$ 에서 $\mathbb{R}^m$ 위로의 **전사**
> ⇔ 모든 $\mathbf{b} \in \mathbb{R}^m$ 에 대해 $T(\mathbf{x}) = \mathbf{b}$ 가 해를 가진다
> ⇔ $A$ 의 **열들이 $\mathbb{R}^m$ 을 생성**한다
> ⇔ $A$ 가 **모든 행에 피벗**을 가진다.
>
> **(b)** $T$ 가 **일대일**
> ⇔ $T(\mathbf{x}) = \mathbf{0}$ 이 **자명해만** 가진다
> ⇔ $A$ 의 **열들이 일차독립**이다
> ⇔ $A$ 가 **모든 열에 피벗**을 가진다 (즉 $A\mathbf{x} = \mathbf{0}$ 에 자유변수가 없다).

이 정리는 **1.4절(존재성 ↔ 모든 행에 피벗)** 과 **1.7절(유일성 ↔ 열이 독립)** 을 그대로 옮긴 것입니다.

| 표준행렬의 모양 ($m \times n$) | 가능한 성질 |
| :--- | :--- |
| $n > m$ (열이 더 많음) | 전사일 수는 있지만 **일대일은 불가능** (열이 종속) |
| $n < m$ (행이 더 많음) | 일대일일 수는 있지만 **전사는 불가능** (열이 $\mathbb{R}^m$ 을 못 채움) |
| $n = m$ (정사각) | 전사 ⇔ 일대일 (피벗이 모든 행 ⇔ 모든 열) |

## 9. 예제: 일대일이며 전사인가?

슬라이드에는 "**Determine whether the linear transformation is one-to-one and onto.**" 와 빈 칸만 있어서, 아래 두 예제를 제가 만들어 넣었습니다.

> [!example] [슬라이드 빈칸 → 제작 예제 1] 위 4번의 $A = \begin{bmatrix} 3 & 1 \\ 2 & 1 \end{bmatrix}$
> $\det A = 3 - 2 = 1 \ne 0$. 소거하면 $\begin{bmatrix} 3 & 1 \\ 2 & 1 \end{bmatrix} \to \begin{bmatrix} 3 & 1 \\ 0 & \tfrac13 \end{bmatrix}$ 로 **모든 행·모든 열에 피벗** → **일대일이고 전사**입니다.

> [!example] [슬라이드 빈칸 → 제작 예제 2] 1.8절의 $A = \begin{bmatrix} 3 & 1 \\ 4 & 0 \\ 2 & 5 \end{bmatrix}$ ($T : \mathbb{R}^2 \to \mathbb{R}^3$)
> 두 열은 서로 스칼라배가 아니므로 **일차독립 → 일대일**. 그러나 열이 2개뿐이라 $\mathbb{R}^3$ 을 생성할 수 없어 (셋째 행에 피벗 없음) **전사가 아닙니다.**

> [!example] [제작 예제 3] $x_1$축으로의 사영 $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$
> 둘째 열이 $\mathbf{0}$ 이므로 열이 종속 → **일대일 아님** ($(3, 5)$ 와 $(3, -2)$ 가 같은 곳으로 감). 둘째 행에 피벗이 없으므로 **전사 아님.** 평면이 직선으로 찌그러집니다.

## 10. 자주 하는 실수

* **표준행렬의 열**을 $T$ 의 값이 주어진 아무 벡터로 착각한다 — 열은 반드시 **$T(\mathbf{e}_j)$** 입니다. 다른 벡터의 상이 주어지면 먼저 $\mathbf{e}_j$ 를 그 벡터들의 일차결합으로 써야 합니다.
* 일대일/전사 판정을 **첨가행렬**로 한다 — 표준행렬 $A$ 의 피벗만 봅니다.
* 정사각행렬이 아닐 때 "일대일 ⇔ 전사" 라고 쓴다. 두 성질은 $n = m$ 일 때만 서로 동치입니다.
