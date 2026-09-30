---
course: MATH 1B03
week: 4
topic: Section 1.8 - Introduction to Linear Transformations
source: 1B03_section1.8.pdf
tags:
  - math1b03
  - linear-algebra
  - linear-transformation
  - lecture-note
---

# Section 1.8 Introduction to Linear Transformations (강의 슬라이드 정리)

> [!warning] 이 노트에 대하여
> 슬라이드 `1B03_section1.8.pdf`(14장)의 순서를 따랐습니다. 이 절의 슬라이드에는 **예제가 직접 적혀 있어서**(변환 정의, 행렬 $A$ 등) 그 풀이를 실었고, 풀이 과정은 제가 쓴 것입니다.

> [!info] 이번 주 할 일 (일정표 기준, 4주차)
> * 교재 1.8, 1.9, 1.6+1.10 읽기. 추천 연습문제: 1.8절 1–17, 19–30, 40, 41 / 1.9절 1–10, 15–32
> * **Assignment 3 마감: 10월 3일 토요일 11:59pm.** 이어서 Assignment 4 시작.
> * **Lab 1 마감: 9월 29일 화요일 11:59pm.**
> * 9월 30일(수) *National Day for Truth and Reconciliation* — 수업 없음.

## 1. 변환 (Transformations)

> [!abstract] Definition
> $\mathbb{R}^n$ 에서 $\mathbb{R}^m$ 으로의 **변환(transformation, 함수 function, 사상 mapping)** $T$ 는 $\mathbb{R}^n$ 의 각 벡터 $\mathbf{x}$ 에 $\mathbb{R}^m$ 의 **유일한** 벡터 $T(\mathbf{x})$ 를 대응시키는 규칙입니다. 즉 **$n$-공간에서 $m$-공간으로의 사상**입니다.

> [!example] 슬라이드 예제
> $T : \mathbb{R}^3 \to \mathbb{R}^2$ 를 $T\!\left(\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}\right) = \begin{bmatrix} x_1 x_2 \\ x_2 + x_3 \end{bmatrix}$ 로 정의한다.
> 예: $T(1, 2, 3) = (1\cdot 2,\ 2 + 3) = (2, 5)$. 입력 3개 성분 → 출력 2개 성분. (첫 성분에 $x_1x_2$ 라는 **곱**이 있으므로 이 변환은 선형이 아닙니다 — 뒤에서 확인합니다.)

### 용어 (Terminology)
$T : \mathbb{R}^n \to \mathbb{R}^m$ 에 대해

| 용어 | 뜻 |
| :--- | :--- |
| **정의역 (Domain)** | $\mathbb{R}^n$ — 가능한 모든 입력 벡터 |
| **공역 (Codomain)** | $\mathbb{R}^m$ — 가능한 모든 출력을 포함하는 집합 |
| **상 (Image)** | $\mathbf{x} \in \mathbb{R}^n$ 에 대해 벡터 $T(\mathbf{x})$ 를 $\mathbf{x}$ 의 상이라 함 |
| **치역 (Range)** | $\{T(\mathbf{x}) : \mathbf{x} \in \mathbb{R}^n\}$ — **실제로 나오는 모든 출력**의 집합 |

## 2. 행렬 변환 (Matrix Transformations)

> [!summary] Fact
> 모든 $m \times n$ 행렬 $A$ 는 변환 $T : \mathbb{R}^n \to \mathbb{R}^m$, $\;T(\mathbf{x}) = A\mathbf{x}$ 를 정의합니다.

> [!abstract] Definition
> $T : \mathbb{R}^n \to \mathbb{R}^m$ 이 $m \times n$ 행렬 $A$ 로 주어질 수 있으면, 즉 $T(\mathbf{x}) = A\mathbf{x}$ 이면 $T$ 를 **행렬 변환(matrix transformation)** 이라 합니다.
> 다른 표기: $\mathbf{x} \mapsto A\mathbf{x}$.
> * **정의역**: $\mathbb{R}^n$ &nbsp; **공역**: $\mathbb{R}^m$ &nbsp; **치역**: $\operatorname{Span}\{\mathbf{a}_1, \dots, \mathbf{a}_n\}$ (열들의 Span)

> [!example] 슬라이드 예제: $A = \begin{bmatrix} 3 & 1 \\ 4 & 0 \\ 2 & 5 \end{bmatrix}$ 로 $T : \mathbb{R}^2 \to \mathbb{R}^3$, $T(\mathbf{x}) = A\mathbf{x}$
> $$T\!\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = x_1\begin{bmatrix} 3 \\ 4 \\ 2 \end{bmatrix} + x_2\begin{bmatrix} 1 \\ 0 \\ 5 \end{bmatrix} = \begin{bmatrix} 3x_1 + x_2 \\ 4x_1 \\ 2x_1 + 5x_2 \end{bmatrix}$$
> 예: $\mathbf{u} = (2, -1)$ 이면 $T(\mathbf{u}) = (6 - 1,\ 8,\ 4 - 5) = (5, 8, -1)$. 치역은 두 열이 생성하는 $\mathbb{R}^3$ 안의 **평면**입니다.

> [!example] 슬라이드 예제: $T\!\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = \begin{bmatrix} 3x_1 + x_2 \\ 4x_1 \\ 2x_1 + 5x_2 \end{bmatrix}$ 는 행렬 변환인가?
> **그렇습니다.** 각 성분이 $x_1, x_2$ 의 **일차식**이므로 위처럼 $x_1$ 의 계수들과 $x_2$ 의 계수들을 열로 모으면 $A = \begin{bmatrix} 3 & 1 \\ 4 & 0 \\ 2 & 5 \end{bmatrix}$ 가 되어 $T(\mathbf{x}) = A\mathbf{x}$ 입니다.

> [!example] 슬라이드 예제: $T : \mathbb{R}^2 \to \mathbb{R}^1$, $\;T\!\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = [\,x_1 x_2\,]$ 는 행렬 변환인가?
> **아닙니다.** 행렬 변환이라면 $T(c\mathbf{x}) = cT(\mathbf{x})$ 여야 하는데, $T(2, 2) = [\,4\,]$ 이고 $2\,T(1, 1) = 2[\,1\,] = [\,2\,]$ 로 서로 다릅니다. (성분에 $x_1x_2$ 라는 **곱**이 있기 때문입니다.)

## 3. 선형변환 (Linear Transformations)

> [!abstract] Definition
> 변환(사상) $T$ 가 **선형(linear)** 이라는 것은
> a. $T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v})$ &nbsp; ($T$ 의 정의역의 모든 $\mathbf{u}, \mathbf{v}$)
> b. $T(c\mathbf{u}) = c\,T(\mathbf{u})$ &nbsp; (모든 스칼라 $c$ 와 $T$ 의 정의역의 모든 $\mathbf{u}$)
> 가 성립하는 것입니다.

> [!example] 슬라이드 예제: $T : \mathbb{R}^2 \to \mathbb{R}^2$, $\;T\!\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = \begin{bmatrix} x_1 + x_2 \\ 2x_2 \end{bmatrix}$ 이 선형임을 보여라
> $\mathbf{u} = (u_1, u_2)$, $\mathbf{v} = (v_1, v_2)$, 스칼라 $c$ 라 하자.
> a. $T(\mathbf{u} + \mathbf{v}) = \begin{bmatrix} (u_1 + v_1) + (u_2 + v_2) \\ 2(u_2 + v_2) \end{bmatrix} = \begin{bmatrix} u_1 + u_2 \\ 2u_2 \end{bmatrix} + \begin{bmatrix} v_1 + v_2 \\ 2v_2 \end{bmatrix} = T(\mathbf{u}) + T(\mathbf{v})$
> b. $T(c\mathbf{u}) = \begin{bmatrix} cu_1 + cu_2 \\ 2cu_2 \end{bmatrix} = c\begin{bmatrix} u_1 + u_2 \\ 2u_2 \end{bmatrix} = c\,T(\mathbf{u})$
> 두 조건이 모두 성립하므로 $T$ 는 **선형**입니다. $\blacksquare$

### 선형변환과 행렬 변환

> [!summary] Theorem
> $T : \mathbb{R}^n \to \mathbb{R}^m$ 이 **선형변환 ⇔ $T$ 가 행렬 변환**이다.

* (⇐) 1.4절의 성질 $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}$, $A(c\mathbf{u}) = cA\mathbf{u}$ 가 바로 위 정의의 a, b 입니다.
* (⇒) 어떤 행렬 $A$ 인지는 다음 강의(1.9절, 표준행렬)에서 구성합니다.
* 위 정리에서 **선형이 아닌** 것을 판별하는 요령: 성분에 **곱**(예: $x_1x_2$), **제곱**, **상수항**(예: $x_1 + 1$)이 있으면 행렬로 쓸 수 없으므로 선형이 아닙니다.

## 4. 선형연립방정식과 행렬 변환 (Equivalent Representations)

*Recall*: $A$ 가 $m \times n$ 행렬 (열 $\mathbf{a}_1, \dots, \mathbf{a}_n$), $\mathbf{b} \in \mathbb{R}^m$ 일 때 다음은 모두 **같은 문제**입니다.

* 행렬방정식 $A\mathbf{x} = \mathbf{b}$ 를 푼다
* 벡터방정식 $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \cdots + x_n\mathbf{a}_n = \mathbf{b}$ 를 푼다
* 첨가행렬 $[\,\mathbf{a}_1\ \mathbf{a}_2\ \cdots\ \mathbf{a}_n\ \mathbf{b}\,]$ 에 대응하는 연립방정식을 푼다

> [!summary] 선형연립방정식과 행렬 변환
> $T : \mathbb{R}^n \to \mathbb{R}^m$, $T(\mathbf{x}) = A\mathbf{x}$ 를 생각하자. $\mathbb{R}^m$ 의 벡터 $\mathbf{b}$ 에 대해 행렬방정식 $A\mathbf{x} = \mathbf{b}$ 를 푸는 것은
> **$T$ 에 의해 $\mathbf{b}$ 로 가는 $\mathbb{R}^n$ 의 벡터 $\mathbf{x}$ 를 찾는 것**과 같습니다.

> [!example] [제작] 슬라이드의 $A = \begin{bmatrix} 3 & 1 \\ 4 & 0 \\ 2 & 5 \end{bmatrix}$ 로 원상 찾기
> $\mathbf{b} = (5, 8, -1)$ 이면 $A\mathbf{x} = \mathbf{b}$ 의 첨가행렬 $\left[\begin{array}{cc|c} 3 & 1 & 5 \\ 4 & 0 & 8 \\ 2 & 5 & -1 \end{array}\right]$ → 둘째 행에서 $x_1 = 2$, 첫째 행에서 $x_2 = 5 - 6 = -1$, 셋째 행 검산 $4 - 5 = -1$ ✓. **$\mathbf{x} = (2, -1)$ 이 $\mathbf{b}$ 로 가는 유일한 입력**입니다. 반면 $\mathbf{b} = (1, 1, 1)$ 은 둘째 행에서 $x_1 = \tfrac14$, 첫째 행에서 $x_2 = \tfrac14$, 셋째 행 $\tfrac12 + \tfrac54 = \tfrac74 \ne 1$ 이라 모순 → 치역(평면) 밖이라 **원상이 없습니다.**

## 5. 눈으로 확인하기

2×2 행렬 $A$ 를 바꿔 보면 $T(\mathbf{x}) = A\mathbf{x}$ 가 평면을 어떻게 변형하는지 볼 수 있습니다. 선형변환은 **직선을 직선으로**, **원점을 원점으로** 보내고 평행성을 유지합니다. (다음 강의의 표준행렬의 열 = 기저벡터의 상이 그림에서 그대로 나타납니다.)

## 6. 자주 하는 실수

* $T(\mathbf{0}) = \mathbf{0}$ 이 아닌 변환(예: 평행이동 $\mathbf{x} \mapsto \mathbf{x} + \mathbf{b}$)은 **선형이 아닙니다.** (선형이면 $T(\mathbf{0}) = T(0\cdot\mathbf{0}) = 0\cdot T(\mathbf{0}) = \mathbf{0}$)
* **정의역/공역/치역**을 혼동한다 — 치역은 공역의 **부분집합**이며 실제로 도달하는 것만 모은 집합입니다.
