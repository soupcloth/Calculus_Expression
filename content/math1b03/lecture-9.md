---
course: MATH 1B03
week: 3
topic: Linear Independence
tags:
  - math1b03
  - linear-algebra
  - linear-independence
  - lecture-note
---

# 1.7 Linear Independence (3주차 · 강의 9)

## 1. 정의

> [!abstract] Definition (Linear independence)
> $\mathbb{R}^n$ 의 벡터 집합 $\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ 에 대해 벡터방정식
> $$x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + \cdots + x_p\mathbf{v}_p = \mathbf{0}$$
> * 해가 **자명해 $x_1 = \cdots = x_p = 0$ 뿐**이면 **일차독립(linearly independent)**
> * **자명하지 않은 해**(가중치가 모두 0 은 아닌 해)가 있으면 **일차종속(linearly dependent)**. 그런 가중치들이 주는 식을 **일차종속 관계(linear dependence relation)** 라고 합니다.

* 독립 = "**중복되는 벡터가 없다**"(어느 것도 다른 것들로 만들어지지 않는다), 종속 = "**군더더기가 있다**".
* $\mathbf{x} = \mathbf{0}$ 은 언제나 해이므로 (자명해), 질문은 **다른 해가 있는가** 입니다.

## 2. 행렬로 판정하기

$A = [\,\mathbf{v}_1\ \cdots\ \mathbf{v}_p\,]$ 라 하면 위 방정식은 $A\mathbf{x} = \mathbf{0}$ 입니다.

> [!summary] Column test
> $A$ 의 열들이 **일차독립 ⇔ $A\mathbf{x} = \mathbf{0}$ 이 자명해뿐 ⇔ 자유변수가 없다 ⇔ $A$ 의 모든 열이 피벗 열이다.**

**예제**: $\mathbf{v}_1 = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix},\ \mathbf{v}_2 = \begin{bmatrix} 4 \\ 5 \\ 6 \end{bmatrix},\ \mathbf{v}_3 = \begin{bmatrix} 2 \\ 1 \\ 0 \end{bmatrix}$ 는 독립인가?

$$\left[\begin{array}{ccc|c} 1 & 4 & 2 & 0 \\ 2 & 5 & 1 & 0 \\ 3 & 6 & 0 & 0 \end{array}\right] \xrightarrow{R_2 - 2R_1,\ R_3 - 3R_1} \left[\begin{array}{ccc|c} 1 & 4 & 2 & 0 \\ 0 & -3 & -3 & 0 \\ 0 & -6 & -6 & 0 \end{array}\right] \xrightarrow{R_3 - 2R_2} \left[\begin{array}{ccc|c} 1 & 4 & 2 & 0 \\ 0 & -3 & -3 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

* 3열에 피벗이 없다 → $x_3$ 가 **자유변수** → 자명하지 않은 해가 있다 → **일차종속.**
* 구체적인 관계식: $x_3 = 1$ 로 두면 $x_2 = -1$, $x_1 = 2$, 즉 $\;2\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$.
  검산: $2(1,2,3) - (4,5,6) + (2,1,0) = (2-4+2,\ 4-5+1,\ 6-6+0) = (0,0,0)$ ✓
* 같은 말: $\mathbf{v}_3 = -2\mathbf{v}_1 + \mathbf{v}_2$ 처럼 하나가 나머지의 일차결합.

## 3. 작은 집합들의 판정

| 집합 | 일차독립 조건 |
| :--- | :--- |
| 벡터 하나 $\{\mathbf{v}\}$ | $\mathbf{v} \ne \mathbf{0}$ 일 때 독립 ($\{\mathbf{0}\}$ 는 종속) |
| 벡터 둘 $\{\mathbf{v}_1, \mathbf{v}_2\}$ | 한 벡터가 다른 벡터의 **스칼라배가 아닐 때** 독립 (기하적으로 **평행하지 않음**) |
| 영벡터를 포함한 집합 | **항상 종속** ($1\cdot\mathbf{0} + 0\cdot\mathbf{v}_2 + \cdots = \mathbf{0}$) |

* $\mathbb{R}^2$ 의 두 벡터는 평행하면 종속, 아니면 독립. $\mathbb{R}^3$ 의 세 벡터는 **한 평면 위에 있으면 종속**, 아니면 독립입니다.

## 4. 종속성에 관한 정리들

> [!abstract] Theorem (종속의 특징)
> $p \ge 2$ 개의 벡터 $\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ 가 **일차종속 ⇔ 적어도 한 벡터가 나머지 벡터들의 일차결합**이다.
> (더 정확히는 $\mathbf{v}_1 \ne \mathbf{0}$ 일 때, 종속이면 어떤 $\mathbf{v}_j$ ($j \ge 2$)가 **앞선** 벡터들 $\mathbf{v}_1, \dots, \mathbf{v}_{j-1}$ 의 일차결합.)

> [!abstract] Theorem (벡터가 너무 많으면)
> $\mathbb{R}^n$ 에서 벡터의 **개수 $p$ 가 성분 수 $n$ 보다 크면**($p > n$) 집합은 **항상 일차종속**입니다.
> 이유: $A = [\,\mathbf{v}_1 \cdots \mathbf{v}_p\,]$ 는 $n \times p$ 이고 열이 행보다 많으므로 자유변수가 반드시 생깁니다.

* 위 정리로 $\mathbb{R}^2$ 의 벡터 3개는 항상 종속입니다. 벡터를 머리-꼬리로 이어 붙이면 **닫힌 삼각형**이 만들어지는 가중치가 존재한다는 뜻입니다. 슬라이더로 직접 확인해 보세요.

## 5. Span 과의 관계 (1.3, 1.4절과 연결)

* 종속 집합에서 군더더기 벡터를 하나 빼도 **Span 은 그대로**입니다.
* 독립 집합은 **더 줄이면 Span 이 작아집니다.** 즉 "Span 을 만들어 내는 데 필요한 최소한의 벡터" 가 독립 집합입니다.
* $A\mathbf{x} = \mathbf{b}$ 가 해를 가질 때, 열이 독립이면 그 해는 **유일**합니다 (동차 방정식의 자명해뿐이므로 $\mathbf{p} + \mathbf{0}$).

## 6. 흔한 실수

* "세 벡터 중 **두 벡터씩 짝을 지어** 평행하지 않으니 독립" — 틀립니다. 셋 중 하나가 **나머지 둘의 일차결합**일 수 있습니다 (예: 위의 $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ 는 어느 두 개도 평행하지 않지만 종속).
* 독립성 판정은 **계수행렬 $A$ 의 각 열이 피벗 열인지**로 합니다. 우변이 $\mathbf{0}$ 인 첨가열은 소거해도 계속 0 이라 판정에 아무 영향이 없으니 신경 쓰지 않아도 됩니다.
* 종속과 "$\mathbf{0}$ 이 Span 에 있음" 을 혼동함. $\mathbf{0}$ 은 언제나 Span 에 있습니다.
