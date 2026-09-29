---
course: MATH 1B03
week: 4
topic: The Matrix of a Linear Transformation
tags:
  - math1b03
  - linear-algebra
  - standard-matrix
  - one-to-one
  - onto
  - lecture-note
---

# 1.9 The Matrix of a Linear Transformation (4주차 · 강의 11)

## 1. 표준행렬 (Standard Matrix)

> [!summary] Theorem
> $T : \mathbb{R}^n \to \mathbb{R}^m$ 이 **선형변환**이면 **유일한** $m \times n$ 행렬 $A$ 가 존재하여 모든 $\mathbf{x} \in \mathbb{R}^n$ 에 대해
> $$T(\mathbf{x}) = A\mathbf{x}$$
> 이고, 그 행렬은
> $$A = \big[\ T(\mathbf{e}_1)\ \ T(\mathbf{e}_2)\ \ \cdots\ \ T(\mathbf{e}_n)\ \big]$$
> ($\mathbf{e}_j$ 는 $\mathbb{R}^n$ 의 표준기저벡터). 이 $A$ 를 $T$ 의 **표준행렬(standard matrix)** 이라 합니다.

**증명 아이디어**: 모든 $\mathbf{x}$ 는 $\mathbf{x} = x_1\mathbf{e}_1 + \cdots + x_n\mathbf{e}_n$ 이므로 선형성으로
$$T(\mathbf{x}) = x_1T(\mathbf{e}_1) + \cdots + x_nT(\mathbf{e}_n) = \big[\,T(\mathbf{e}_1)\ \cdots\ T(\mathbf{e}_n)\,\big]\mathbf{x} = A\mathbf{x}.$$

**의미**: 선형변환은 "기저벡터가 어디로 가는가" 만으로 완전히 정해집니다. **행렬의 $j$ 번째 열 = $\mathbf{e}_j$ 의 상.**

## 2. ℝ² 의 대표적인 선형변환과 표준행렬

각 변환에서 $T(\mathbf{e}_1)$, $T(\mathbf{e}_2)$ 를 그려 보고 열로 적으면 됩니다.

| 변환 | $T(\mathbf{e}_1),\ T(\mathbf{e}_2)$ | 표준행렬 |
| :--- | :--- | :--- |
| 항등변환 | $(1,0),\ (0,1)$ | $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ |
| $r$ 배 확대 | $(r,0),\ (0,r)$ | $\begin{bmatrix} r & 0 \\ 0 & r \end{bmatrix}$ |
| $x_1$축 대칭 | $(1,0),\ (0,-1)$ | $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ |
| $x_2$축 대칭 | $(-1,0),\ (0,1)$ | $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$ |
| 직선 $x_2 = x_1$ 대칭 | $(0,1),\ (1,0)$ | $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ |
| $x_1$축으로의 사영 | $(1,0),\ (0,0)$ | $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ |
| 수평 전단 (shear, 크기 $k$) | $(1,0),\ (k,1)$ | $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$ |
| **반시계 $\theta$ 회전** | $(\cos\theta, \sin\theta),\ (-\sin\theta, \cos\theta)$ | $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ |

* 회전의 열은 단위원 위의 점입니다: $\mathbf{e}_1$ 은 각 $\theta$, $\mathbf{e}_2$ 는 각 $\theta + 90^\circ$ 로 이동. 예: $\theta = 90^\circ$ 이면 $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$.
* 프리셋을 눌러 열이 어디로 가는지, 그리고 임의의 벡터 $\mathbf{x}$ 의 상이 열의 일차결합 $x_1T(\mathbf{e}_1) + x_2T(\mathbf{e}_2)$ 로 나오는지 확인해 보세요.

## 3. 전사와 일대일 (Onto and One-to-One)

> [!abstract] Definition
> $T : \mathbb{R}^n \to \mathbb{R}^m$ 에 대해
> * **전사(onto, surjective)**: 공역의 **모든** $\mathbf{b} \in \mathbb{R}^m$ 에 대해 $T(\mathbf{x}) = \mathbf{b}$ 인 $\mathbf{x}$ 가 **적어도 하나** 있다. (치역 = 공역)
> * **일대일(one-to-one, injective)**: 공역의 각 $\mathbf{b}$ 에 대해 $T(\mathbf{x}) = \mathbf{b}$ 인 $\mathbf{x}$ 가 **많아야 하나**. (서로 다른 입력은 서로 다른 출력)

이 두 성질은 **1.4절(존재성)과 1.7절(유일성)의 언어를 그대로 옮긴 것**입니다.

> [!summary] Theorem (선형변환의 일대일 판정)
> 선형변환 $T$ 가 일대일 ⇔ $T(\mathbf{x}) = \mathbf{0}$ 이 **자명해뿐**.

> [!summary] Theorem (표준행렬로 판정하기) — $A$ 를 $T$ 의 표준행렬이라 하자.
> * $T$ 가 **전사** ⇔ $A$ 의 **열들이 $\mathbb{R}^m$ 을 생성** ⇔ $A$ 가 **모든 행에 피벗**을 가진다.
> * $T$ 가 **일대일** ⇔ $A$ 의 **열들이 일차독립** ⇔ $A$ 가 **모든 열에 피벗**을 가진다.

| 행렬의 모양 ($m \times n$) | 가능한 성질 |
| :--- | :--- |
| $n > m$ (열이 더 많다, 옆으로 넓은 행렬) | 전사일 수는 있지만 **일대일은 불가능** (열이 종속) |
| $n < m$ (행이 더 많다, 세로로 긴 행렬) | 일대일일 수는 있지만 **전사는 불가능** (열이 $\mathbb{R}^m$ 을 못 채움) |
| $n = m$ (정사각) | 전사 ⇔ 일대일 (피벗이 모든 행 ⇔ 모든 열) |

## 4. 예제

**예제 1**: $T(x_1, x_2) = (3x_1 + x_2,\ 5x_1 + 7x_2,\ x_1 + 3x_2)$.
* 표준행렬 $A = \begin{bmatrix} 3 & 1 \\ 5 & 7 \\ 1 & 3 \end{bmatrix}$ ($3 \times 2$). 두 열은 서로 스칼라배가 아니므로 **일차독립 → 일대일.**
* 그러나 열이 2개뿐이라 $\mathbb{R}^3$ 을 생성할 수 없으므로 **전사가 아닙니다.**

**예제 2**: 반시계 $90^\circ$ 회전 $A = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$. 두 열이 독립이고 $\mathbb{R}^2$ 를 생성하므로 **일대일이자 전사** — 모든 점이 정확히 한 점의 상입니다.

**예제 3**: $x_1$축으로의 사영 $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$. 둘째 열이 $\mathbf{0}$ 이므로 열이 종속 → **일대일 아님** ($(3,5)$ 와 $(3,-2)$ 가 같은 곳으로 감). 또 둘째 행에 피벗이 없으므로 **전사 아님** (상은 $x_1$축 위뿐). 넓이도 0 으로 찌그러집니다.

## 5. 행렬식과 기하 (2×2 미리보기)

$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ 에서 $ad - bc$ 는 단위 정사각형의 상이 이루는 평행사변형의 **부호 있는 넓이**입니다. 이 값이 $0$ 이면 두 열이 종속(평행)이라 일대일도 전사도 아닙니다. (행렬식은 이후 강의에서 정식으로 다룹니다.)
