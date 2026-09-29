---
course: MATH 1B03
week: 3
topic: The Matrix Equation Ax = b
tags:
  - math1b03
  - linear-algebra
  - matrix-equation
  - lecture-note
---

# 1.4 The Matrix Equation Ax = b (3주차 · 강의 7)

> [!info] 이번 주 할 일 (일정표 기준)
> * 교재 1.4, 1.5, 1.7 읽기. 추천 연습문제: 1.4절 1–36 / 1.5절 1–36, 45–48 / 1.7절 1–44
> * **Assignment 2 마감: 9월 26일 토요일 11:59pm.** 이어서 Assignment 3 시작.
> * Matlab **Lab 1** 계속 진행.

## 1. 행렬과 벡터의 곱

> [!abstract] Definition (Matrix–vector product)
> $A$ 가 $m \times n$ 행렬이고 열이 $\mathbf{a}_1, \dots, \mathbf{a}_n \in \mathbb{R}^m$, $\mathbf{x} \in \mathbb{R}^n$ 일 때
> $$A\mathbf{x} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \cdots + x_n\mathbf{a}_n \in \mathbb{R}^m$$
> 즉 **$A\mathbf{x}$ 는 $A$ 의 열들을 $\mathbf{x}$ 의 성분으로 가중한 일차결합**입니다.

* **정의되는 조건**: $A$ 의 **열의 수 = $\mathbf{x}$ 의 성분 수**. 결과는 $A$ 의 **행의 수**만큼의 성분을 가진 벡터입니다. ($m \times n$ 곱하기 $n \times 1$ 은 $m \times 1$)

**예제**: $A = \begin{bmatrix} 1 & 2 & -1 \\ 0 & -5 & 3 \end{bmatrix},\ \mathbf{x} = \begin{bmatrix} 4 \\ 3 \\ 7 \end{bmatrix}$ 일 때
$$A\mathbf{x} = 4\begin{bmatrix} 1 \\ 0 \end{bmatrix} + 3\begin{bmatrix} 2 \\ -5 \end{bmatrix} + 7\begin{bmatrix} -1 \\ 3 \end{bmatrix} = \begin{bmatrix} 4 + 6 - 7 \\ 0 - 15 + 21 \end{bmatrix} = \begin{bmatrix} 3 \\ 6 \end{bmatrix}$$

### 행-벡터 규칙 (Row–Vector Rule)
계산할 때는 성분별로 **행과 $\mathbf{x}$ 의 내적**으로 계산하는 것이 빠릅니다.
$$(A\mathbf{x})_i = a_{i1}x_1 + a_{i2}x_2 + \cdots + a_{in}x_n$$
위 예제: 첫 성분 $1\cdot4 + 2\cdot3 + (-1)\cdot7 = 3$, 둘째 성분 $0\cdot4 + (-5)\cdot3 + 3\cdot7 = 6$ ✓ (두 방법의 결과가 같음)

## 2. 세 가지 표현은 모두 같은 문제

> [!summary] Theorem
> $A$ 가 $m \times n$ 행렬, 열이 $\mathbf{a}_1, \dots, \mathbf{a}_n$, $\mathbf{b} \in \mathbb{R}^m$ 일 때 다음 세 방정식은 **같은 해집합**을 가집니다.
> 1. **행렬방정식** $A\mathbf{x} = \mathbf{b}$
> 2. **벡터방정식** $x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n = \mathbf{b}$
> 3. 첨가행렬 $[\,A \mid \mathbf{b}\,] = [\,\mathbf{a}_1\ \cdots\ \mathbf{a}_n\ \mathbf{b}\,]$ 를 가진 **연립방정식**

* 특히 **$A\mathbf{x} = \mathbf{b}$ 가 해를 가진다 ⇔ $\mathbf{b}$ 가 $A$ 의 열들의 일차결합이다 ⇔ $\mathbf{b} \in \operatorname{Span}\{\mathbf{a}_1, \dots, \mathbf{a}_n\}$.**
* 목표 $\mathbf{b}$ 에 도달할 수 있는지를 직접 그림으로 확인해 보세요 (열이 종속이면 도달 가능한 영역이 직선으로 줄어듭니다).

## 3. 존재성: 모든 b 에 대해 풀리는가?

> [!abstract] Theorem (열이 R^m 을 채우는 조건)
> $A$ 가 $m \times n$ 행렬일 때 다음 네 명제는 **모두 참이거나 모두 거짓**입니다 (동치).
> 1. 모든 $\mathbf{b} \in \mathbb{R}^m$ 에 대해 $A\mathbf{x} = \mathbf{b}$ 가 **해를 가진다.**
> 2. 모든 $\mathbf{b} \in \mathbb{R}^m$ 이 $A$ 의 열들의 **일차결합**이다.
> 3. $A$ 의 열들이 $\mathbb{R}^m$ 을 **생성(span)** 한다.
> 4. $A$ 는 **모든 행에 피벗 위치**를 가진다.

* **주의**: 이 정리는 **계수행렬 $A$** 에 관한 말이지, 첨가행렬 $[\,A \mid \mathbf{b}\,]$ 에 관한 말이 아닙니다.
* 왜 4번인가? 어떤 행에 피벗이 없으면 그 행은 사다리꼴에서 0 행이 되고, $\mathbf{b}$ 를 적당히 골랐을 때 $[\,0\ \cdots\ 0\ |\ b\,]$ ($b \ne 0$) 이 생겨 inconsistent 가 됩니다.

**예제**: $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ — 두 열이 평행 ($\mathbf{a}_2 = 2\mathbf{a}_1$)이라 $\operatorname{Span}$ 은 직선 $y = 2x$. 둘째 행에 피벗이 없으므로 $A\mathbf{x} = \mathbf{b}$ 는 **$b_2 = 2b_1$ 일 때만** 풀립니다. 예를 들어 $\mathbf{b} = (1, 3)$ 이면 해가 없습니다.

## 4. Ax 의 성질 (선형성)

$A$ 가 $m \times n$, $\mathbf{u}, \mathbf{v} \in \mathbb{R}^n$, $c$ 가 스칼라일 때
$$A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}, \qquad A(c\mathbf{u}) = c(A\mathbf{u})$$

* 이 두 성질이 **선형변환**(1.8절)의 정의가 됩니다. 이 성질 덕분에 "해 두 개를 더해도 동차식의 해" 같은 논증이 가능합니다.
* **단위행렬 $I_n$**: 대각선이 1, 나머지가 0 인 $n \times n$ 행렬. 모든 $\mathbf{x} \in \mathbb{R}^n$ 에 대해 $I_n \mathbf{x} = \mathbf{x}$.

## 5. 자주 하는 실수

* $A\mathbf{x}$ 의 크기 조건을 무시한다. $2 \times 3$ 행렬에 성분이 2개인 $\mathbf{x}$ 를 곱할 수 **없습니다**.
* 존재성 정리를 첨가행렬에 적용한다. 모든 행에 피벗이 있는지는 **$A$ 만** 봅니다.
* "$A\mathbf{x} = \mathbf{b}$ 가 해를 가진다" 를 "모든 $\mathbf{b}$ 에 대해 해를 가진다" 로 착각한다. 하나의 $\mathbf{b}$ 에 대한 것이냐, 모든 $\mathbf{b}$ 에 대한 것이냐는 완전히 다른 질문입니다.
