---
course: MATH 1B03
week: 4
topic: Introduction to Linear Transformations
tags:
  - math1b03
  - linear-algebra
  - linear-transformation
  - lecture-note
---

# 1.8 Introduction to Linear Transformations (4주차 · 강의 10)

> [!info] 이번 주 할 일 (일정표 기준)
> * 교재 1.8, 1.9, 1.6+1.10 읽기. 추천 연습문제: 1.8절 1–17, 19–30, 40, 41 / 1.9절 1–10, 15–32
> * **Assignment 3 마감: 10월 3일 토요일 11:59pm.** 이어서 Assignment 4 시작.
> * **Lab 1 마감: 9월 29일 화요일 11:59pm.**
> * 9월 30일(수) *National Day for Truth and Reconciliation* — 수업 없음.

## 1. 변환(함수)의 언어

> [!abstract] Definition (Transformation)
> $\mathbb{R}^n$ 에서 $\mathbb{R}^m$ 으로의 **변환(transformation, 함수, 사상)** $T : \mathbb{R}^n \to \mathbb{R}^m$ 은 각 $\mathbf{x} \in \mathbb{R}^n$ 에 벡터 $T(\mathbf{x}) \in \mathbb{R}^m$ 를 하나 대응시키는 규칙입니다.

| 용어 | 뜻 |
| :--- | :--- |
| **정의역 (domain)** | 입력들의 집합 $\mathbb{R}^n$ |
| **공역 (codomain)** | 출력이 사는 곳 $\mathbb{R}^m$ |
| **상 (image)** | 입력 $\mathbf{x}$ 의 출력 $T(\mathbf{x})$ |
| **치역 (range)** | 실제로 나오는 모든 상들의 집합 (공역의 부분집합) |

## 2. 행렬 변환 (Matrix Transformation)

$m \times n$ 행렬 $A$ 에 대해
$$T : \mathbb{R}^n \to \mathbb{R}^m,\qquad T(\mathbf{x}) = A\mathbf{x}$$
* 정의역은 $\mathbb{R}^n$ ($A$ 의 열의 수), 공역은 $\mathbb{R}^m$ ($A$ 의 행의 수).
* **치역 = $A$ 의 열들의 Span** ($A\mathbf{x}$ 는 열들의 일차결합이므로).

**예제**: $A = \begin{bmatrix} 1 & -3 \\ 3 & 5 \\ -1 & 7 \end{bmatrix}$, $\mathbf{u} = \begin{bmatrix} 2 \\ -1 \end{bmatrix}$.
* **상 구하기**: $T(\mathbf{u}) = 2\begin{bmatrix} 1 \\ 3 \\ -1 \end{bmatrix} - \begin{bmatrix} -3 \\ 5 \\ 7 \end{bmatrix} = \begin{bmatrix} 5 \\ 1 \\ -9 \end{bmatrix}$
* **원상 구하기**: $T(\mathbf{x}) = \mathbf{b}$ 인 $\mathbf{x}$ 를 찾으려면 $A\mathbf{x} = \mathbf{b}$ 를 풉니다. 예를 들어 $\mathbf{b} = (3, 2, -5)$ :
  $\left[\begin{array}{cc|c} 1 & -3 & 3 \\ 3 & 5 & 2 \\ -1 & 7 & -5 \end{array}\right]$ → $R_2 - 3R_1$: $[\,0\ 14\ |\ {-7}\,]$, &nbsp; $R_3 + R_1$: $[\,0\ 4\ |\ {-2}\,]$ → $x_2 = -\tfrac12$ (두 식이 일치), $x_1 = 3 + 3x_2 = \tfrac32$.
  즉 $\mathbf{x} = \left(\tfrac32, -\tfrac12\right)$ 이 $\mathbf{b}$ 로 가는 유일한 입력.

## 3. 선형변환 (Linear Transformation)

> [!abstract] Definition
> 변환 $T$ 가 **선형(linear)** 이라는 것은 모든 $\mathbf{u}, \mathbf{v}$ (정의역)와 모든 스칼라 $c$ 에 대해
> 1. $T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v})$ &nbsp; (덧셈 보존)
> 2. $T(c\mathbf{u}) = cT(\mathbf{u})$ &nbsp; (스칼라배 보존)
>
> 이 성립하는 것입니다.

* **모든 행렬 변환은 선형**입니다. 1.4절의 $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}$, $A(c\mathbf{u}) = cA\mathbf{u}$ 가 바로 위 두 조건이기 때문입니다. (다음 강의에서 **역**도 참임을 봅니다 — 모든 선형변환은 행렬 변환.)

### 선형변환의 즉각적인 결과
* $T(\mathbf{0}) = \mathbf{0}$. 증명: $T(\mathbf{0}) = T(0\cdot\mathbf{0}) = 0\cdot T(\mathbf{0}) = \mathbf{0}$.
* $T(c\mathbf{u} + d\mathbf{v}) = cT(\mathbf{u}) + dT(\mathbf{v})$ (두 조건을 합친 것). 더 일반적으로 **일차결합을 보존**합니다:
  $$T(c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p) = c_1T(\mathbf{v}_1) + \cdots + c_pT(\mathbf{v}_p)$$

> [!summary] 핵심 아이디어
> 선형변환은 $\mathbf{v}_1, \dots, \mathbf{v}_p$ 에서의 값만 알면 그 **Span 전체의 값이 결정**됩니다. 그래서 기저벡터의 상만 알면 변환 전체가 정해집니다 (1.9절).

## 4. 선형이 아닌 변환의 예

| 변환 | 왜 선형이 아닌가 |
| :--- | :--- |
| $T(\mathbf{x}) = \mathbf{x} + \mathbf{b}$, $\mathbf{b} \ne \mathbf{0}$ (평행이동) | $T(\mathbf{0}) = \mathbf{b} \ne \mathbf{0}$ 이므로 선형이 될 수 없음 |
| $T(x) = x^2$ | $T(2\cdot 1) = 4 \ne 2\,T(1) = 2$ (스칼라배 보존 실패) |
| $T(x_1, x_2) = (x_1 x_2,\, x_2)$ | 변수끼리의 곱 → $T(c\mathbf{u}) \ne cT(\mathbf{u})$ |

* 판별 요령: 먼저 $T(\mathbf{0}) = \mathbf{0}$ 인지 본다 (아니면 즉시 비선형). 그다음 두 조건을 확인하거나 $T(\mathbf{x}) = A\mathbf{x}$ 꼴로 쓸 수 있는지 본다.

## 5. 기하학적 예

* **확대·축소 (dilation/contraction)** $T(\mathbf{x}) = r\mathbf{x}$
* **회전**, **반사(대칭)**, **전단(shear)**, **사영(projection)** — 모두 선형변환입니다. 행렬 $A$ 를 직접 바꾸며 격자가 어떻게 변하는지 살펴보세요. 선형변환은 **직선을 직선으로**, **원점을 원점으로** 보내고, 평행한 직선의 평행함을 유지합니다.
