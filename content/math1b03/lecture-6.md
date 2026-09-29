---
course: MATH 1B03
week: 2
topic: Span and the Vector Equation (II)
tags:
  - math1b03
  - linear-algebra
  - span
  - lecture-note
---

# 1.3 Vector Equations (2주차 · 강의 6)

## 1. Span 의 정의

> [!abstract] Definition (Span)
> $\mathbf{v}_1, \dots, \mathbf{v}_p \in \mathbb{R}^n$ 일 때, 이 벡터들의 **모든 일차결합의 집합**을
> $$\operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_p\} = \{\, c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p : c_1, \dots, c_p \in \mathbb{R} \,\}$$
> 라 하고 "$\mathbf{v}_1, \dots, \mathbf{v}_p$ 가 **생성하는(span) 집합**" 이라 합니다.

* $\mathbf{y} \in \operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ 라는 말은 **"$x_1\mathbf{v}_1 + \cdots + x_p\mathbf{v}_p = \mathbf{y}$ 가 해를 가진다"** 는 말과 같습니다.
* 항상 $\mathbf{0} \in \operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ (모든 가중치를 0 으로), 그리고 각 $\mathbf{v}_i \in \operatorname{Span}$ (해당 가중치만 1).

## 2. 기하학적 그림

| Span | 모양 |
| :--- | :--- |
| $\operatorname{Span}\{\mathbf{0}\}$ | 원점 하나 $\{\mathbf{0}\}$ |
| $\operatorname{Span}\{\mathbf{v}\}$, $\mathbf{v} \ne \mathbf{0}$ | 원점을 지나는 **직선** |
| $\mathbb{R}^2$ 에서 평행하지 않은 $\mathbf{u}, \mathbf{v}$ | **$\mathbb{R}^2$ 전체** |
| $\mathbb{R}^2$ 에서 평행한 $\mathbf{u}, \mathbf{v}$ (하나는 다른 것의 배수) | 원점을 지나는 **직선** (평면을 못 채움) |
| $\mathbb{R}^3$ 에서 평행하지 않은 $\mathbf{u}, \mathbf{v}$ | 원점을 지나는 **평면** |

* 평행하지 않은 두 벡터를 늘이고 더해서 평면을 "덮는" 그림이 핵심입니다. 생성 벡터를 서로 평행하게 만들면 평면이 직선으로 무너지는 것을 확인해 보세요.
* Span 은 **항상 원점을 지납니다.** 원점을 지나지 않는 직선·평면은 Span 이 아닙니다.

## 3. "b 가 Span 안에 있나?" 판정하기

$\mathbf{b} \in \operatorname{Span}\{\mathbf{a}_1, \dots, \mathbf{a}_n\}$ 인지 알려면 첨가행렬 $[\,\mathbf{a}_1\ \cdots\ \mathbf{a}_n\ \mathbf{b}\,]$ 를 **행 소거**해서 consistent 한지 봅니다 (맨 오른쪽 열이 피벗 열이 아니면 Span 안).

**예제**: $\mathbf{a}_1 = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix},\ \mathbf{a}_2 = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$ 이라 하자. $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$ 는 $\mathbb{R}^3$ 의 평면 $z = x + y$ 입니다 (일차결합 $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = (x_1, x_2, x_1 + x_2)$).

* $\mathbf{b} = \begin{bmatrix} 2 \\ 3 \\ 5 \end{bmatrix}$ : $5 = 2 + 3$ 이므로 평면 위 → **Span 안**, $\mathbf{b} = 2\mathbf{a}_1 + 3\mathbf{a}_2$.
* $\mathbf{c} = \begin{bmatrix} 1 \\ 1 \\ 3 \end{bmatrix}$ : $3 \ne 1 + 1$ 이므로 평면 밖 → **Span 밖**. 행 소거를 하면 $[\,0\ 0\ |\ 1\,]$ 꼴의 행이 나옵니다.

## 4. 표준기저벡터와 Span

$\mathbb{R}^n$ 의 **표준기저벡터** $\mathbf{e}_1, \dots, \mathbf{e}_n$ 은 $i$ 번째 성분만 1 이고 나머지는 0 인 벡터입니다 ($\mathbf{e}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$, $\mathbf{e}_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$ 등).

* 모든 $\mathbf{x} = \begin{bmatrix} x_1 \\ \vdots \\ x_n \end{bmatrix}$ 는 $x_1\mathbf{e}_1 + \cdots + x_n\mathbf{e}_n$ 이므로 $\operatorname{Span}\{\mathbf{e}_1, \dots, \mathbf{e}_n\} = \mathbb{R}^n$.
* 이 사실은 1.9절의 "선형변환의 표준행렬" 에서 핵심 역할을 합니다.

## 5. 질문 유형 정리

| 질문 | 같은 뜻의 다른 질문 |
| :--- | :--- |
| $\mathbf{b}$ 는 $\mathbf{a}_1, \dots, \mathbf{a}_n$ 의 일차결합인가? | $\mathbf{b} \in \operatorname{Span}\{\mathbf{a}_1, \dots, \mathbf{a}_n\}$ 인가? |
| 〃 | $x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n = \mathbf{b}$ 가 해를 갖는가? |
| 〃 | 첨가행렬 $[\,\mathbf{a}_1 \cdots \mathbf{a}_n\ \mathbf{b}\,]$ 의 연립방정식이 consistent 한가? |
| 〃 | $A\mathbf{x} = \mathbf{b}$ ($A$ 는 $\mathbf{a}_i$ 를 열로 하는 행렬)가 해를 갖는가? (다음 강의) |

이 네 가지가 **모두 같은 질문**이라는 것을 자유자재로 오갈 수 있어야 합니다.

## 6. 주의

* $\operatorname{Span}$ 은 **집합**입니다. "$\mathbf{b} = \operatorname{Span}\{\dots\}$" 처럼 등호로 쓰지 말고 "$\mathbf{b} \in \operatorname{Span}\{\dots\}$" 로 씁니다.
* 벡터 개수가 늘어난다고 Span 이 반드시 커지는 것은 아닙니다. 이미 Span 안에 있는 벡터를 추가하면 Span 은 그대로입니다.
* 세 벡터가 $\mathbb{R}^3$ 을 채울 것 같아도, 하나가 나머지 둘의 일차결합이면 평면에 머뭅니다 (1.7절 일차독립과 연결).
