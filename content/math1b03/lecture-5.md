---
course: MATH 1B03
week: 2
topic: Vector Equations (I)
tags:
  - math1b03
  - linear-algebra
  - vectors
  - linear-combination
  - lecture-note
---

# 1.3 Vector Equations (2주차 · 강의 5)

## 1. ℝ² 의 벡터

$\mathbb{R}^2$ 의 **벡터**는 두 실수를 세로로 쌓은 **열벡터**입니다.
$$\mathbf{u} = \begin{bmatrix} u_1 \\ u_2 \end{bmatrix}$$

* **같음**: 대응하는 성분이 모두 같을 때만 같다. $\begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} c \\ d \end{bmatrix} \iff a = c,\ b = d$
* **덧셈**: 성분끼리 더한다. $\begin{bmatrix} 1 \\ -2 \end{bmatrix} + \begin{bmatrix} 2 \\ 5 \end{bmatrix} = \begin{bmatrix} 3 \\ 3 \end{bmatrix}$
* **스칼라배**: 모든 성분에 상수를 곱한다. $c\begin{bmatrix} u_1 \\ u_2 \end{bmatrix} = \begin{bmatrix} cu_1 \\ cu_2 \end{bmatrix}$

**기하학적 의미** — 벡터 $\begin{bmatrix} a \\ b \end{bmatrix}$ 는 원점에서 점 $(a, b)$ 로 향하는 화살표로 그릴 수 있습니다.
* $\mathbf{u} + \mathbf{v}$ 는 $\mathbf{u}, \mathbf{v}$ 가 이루는 **평행사변형의 대각선**(원점에서 시작하는 쪽)입니다 (또는 머리-꼬리를 이어 붙인 것).
* $c\mathbf{u}$ 는 $\mathbf{u}$ 를 **$c$ 배로 늘이거나 줄인** 화살표이며, $c<0$ 이면 방향이 뒤집힙니다.

## 2. ℝⁿ

$\mathbb{R}^n$ 은 **$n$ 개의 성분을 가진 열벡터 전체**의 집합입니다. 모든 성분이 0 인 벡터가 **영벡터** $\mathbf{0}$ 입니다.

> [!abstract] ℝⁿ 의 대수적 성질 (모든 $\mathbf{u}, \mathbf{v}, \mathbf{w} \in \mathbb{R}^n$ 과 스칼라 $c, d$ 에 대해)
> 1. $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$ &nbsp;&nbsp; 2. $(\mathbf{u} + \mathbf{v}) + \mathbf{w} = \mathbf{u} + (\mathbf{v} + \mathbf{w})$
> 3. $\mathbf{u} + \mathbf{0} = \mathbf{u}$ &nbsp;&nbsp; 4. $\mathbf{u} + (-\mathbf{u}) = \mathbf{0}$
> 5. $c(\mathbf{u} + \mathbf{v}) = c\mathbf{u} + c\mathbf{v}$ &nbsp;&nbsp; 6. $(c + d)\mathbf{u} = c\mathbf{u} + d\mathbf{u}$
> 7. $c(d\mathbf{u}) = (cd)\mathbf{u}$ &nbsp;&nbsp; 8. $1\mathbf{u} = \mathbf{u}$

이 8가지 성질을 이용하면 벡터를 **숫자처럼** 정리(분배, 이항 등)할 수 있습니다.

## 3. 일차결합 (Linear Combination)

$\mathbb{R}^n$ 의 벡터 $\mathbf{v}_1, \dots, \mathbf{v}_p$ 와 스칼라 $c_1, \dots, c_p$ (**가중치, weights**) 에 대해
$$\mathbf{y} = c_1 \mathbf{v}_1 + c_2 \mathbf{v}_2 + \cdots + c_p \mathbf{v}_p$$
를 $\mathbf{v}_1, \dots, \mathbf{v}_p$ 의 **일차결합**이라 합니다. 가중치는 $0$ 이어도 됩니다 (예: $\mathbf{0} = 0\mathbf{v}_1 + \cdots + 0\mathbf{v}_p$ 는 항상 일차결합).

## 4. 벡터방정식과 연립방정식은 같은 문제다

$$x_1 \mathbf{a}_1 + x_2 \mathbf{a}_2 + \cdots + x_n \mathbf{a}_n = \mathbf{b}$$
를 **벡터방정식**이라 하고, 이는 다음 **첨가행렬을 가진 연립방정식과 같은 해집합**을 가집니다.
$$\big[\ \mathbf{a}_1\ \ \mathbf{a}_2\ \ \cdots\ \ \mathbf{a}_n\ \ \mathbf{b}\ \big]$$

> [!summary] 번역 사전
> "**$\mathbf{b}$ 는 $\mathbf{a}_1, \dots, \mathbf{a}_n$ 의 일차결합인가?**" $\iff$ "**첨가행렬 $[\,\mathbf{a}_1 \cdots \mathbf{a}_n\ \mathbf{b}\,]$ 의 연립방정식이 해를 갖는가?**"
> 그리고 그 해 $(x_1, \dots, x_n)$ 이 곧 **가중치**입니다.

**예제**: $\mathbf{a}_1 = \begin{bmatrix} 1 \\ -2 \\ -5 \end{bmatrix},\ \mathbf{a}_2 = \begin{bmatrix} 2 \\ 5 \\ 6 \end{bmatrix},\ \mathbf{b} = \begin{bmatrix} 7 \\ 4 \\ -3 \end{bmatrix}$ 일 때 $\mathbf{b}$ 는 $\mathbf{a}_1, \mathbf{a}_2$ 의 일차결합인가?

$$\left[\begin{array}{cc|c} 1 & 2 & 7 \\ -2 & 5 & 4 \\ -5 & 6 & -3 \end{array}\right]$$
* $R_2 \leftarrow R_2 + 2R_1$ → $[\,0\ 9\ |\ 18\,]$, &nbsp; $R_3 \leftarrow R_3 + 5R_1$ → $[\,0\ 16\ |\ 32\,]$
* 둘째 행에서 $x_2 = 2$, 셋째 행에서도 $16 x_2 = 32$ → 일관됨(모순 없음). 첫째 행에서 $x_1 = 7 - 2(2) = 3$.
* 따라서 $\mathbf{b} = 3\mathbf{a}_1 + 2\mathbf{a}_2$. 검산: $3\mathbf{a}_1 = (3, -6, -15)$, &nbsp; $2\mathbf{a}_2 = (4, 10, 12)$ 이므로 합은 $(7, 4, -3) = \mathbf{b}$ ✓.

## 5. 2차원에서 직접 만져보기

$\mathbf{v}_1, \mathbf{v}_2$ 를 고정하고 가중치 $c_1, c_2$ 를 바꾸면 $c_1\mathbf{v}_1 + c_2\mathbf{v}_2$ 는 어디까지 도달할까요? 목표 $\mathbf{b}$ 를 옮겨 가며, $\mathbf{b}$ 에 도달하는 $(c_1, c_2)$ 를 찾아 보세요. (다음 강의에서 이 "도달 가능한 모든 곳" 을 **Span** 이라 부릅니다.)
