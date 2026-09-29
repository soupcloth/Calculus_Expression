---
course: MATH 1B03
week: 1-2
topic: Section 1.2 - Row Reduction and Echelon Forms
source: 1B03_section1.2.pdf
tags:
  - math1b03
  - linear-algebra
  - echelon-form
  - row-reduction
  - lecture-note
---

# Section 1.2 Row Reduction and Echelon Forms (강의 슬라이드 정리)

> [!warning] 이 노트에 대하여
> 슬라이드 `1B03_section1.2.pdf`(17장)의 순서를 따랐습니다. **"Example:" 칸이 6곳 비어 있어서**(수업 중에 채우는 부분으로 보입니다) 제가 만든 예제를 넣었고 **[슬라이드 빈칸 → 제작 예제]** 로 표시했습니다.

> [!info] 이번 주 할 일 (일정표 기준, 2주차)
> * **Matlab 소개** (Matlab 설치). Childsmath 의 *Matlab Lab 1* 을 열어 **Tutorial 1** 을 끝낸 뒤 Lab 1 문제를 시작합니다.
> * 교재 1.2, 1.3 읽기. 추천 연습문제: 1.2절 1–4, 7–14, 21–34 / 1.3절 5, 6, 9–14, 17, 18, 21, 23–32
> * **Assignment 1 마감: 9월 19일 토요일 11:59pm.** 이어서 Assignment 2 시작.

## 1. 사다리꼴 (Row Echelon Form)

> [!abstract] Definition
> 직사각형 행렬이 **사다리꼴(echelon form, row echelon form)** 이라는 것은 다음 세 조건을 만족하는 것입니다.
> 1. 0이 아닌 행은 **모두 0 행보다 위**에 있다.
> 2. 각 행의 **선행 성분(leading entry, 왼쪽에서 처음으로 나오는 0이 아닌 성분)** 은 **바로 윗행의 선행 성분보다 오른쪽 열**에 있다.
> 3. 선행 성분 **아래의 같은 열**은 모두 0 이다.

* *echelon* = "계단 모양(staircase-like)" 이라는 뜻입니다.

## 2. 기약 사다리꼴 (Reduced Row Echelon Form, RREF)

> [!abstract] Definition
> 사다리꼴이 다음 두 조건을 **추가로** 만족하면 **기약 사다리꼴(reduced row echelon form)** 입니다.
> 4. 0이 아닌 각 행의 선행 성분은 **1** 이다.
> 5. 각 선행 1 은 **자기 열에서 유일하게 0이 아닌 성분**이다.

## 3. 피벗 위치 (Pivot Positions)

> [!abstract] Definitions
> * 행렬 $A$ 의 **피벗 위치(pivot position)** 는 $A$ 의 **기약 사다리꼴에서 선행 1 에 해당하는 위치**입니다.
> * **피벗 열(pivot column)** 은 피벗 위치를 포함하는 $A$ 의 열입니다.
> * **피벗(pivot)** 은 피벗 위치에 있는 **0이 아닌 수**입니다.

## 4. 행 소거 알고리즘 — 가우스 소거법 (Row Reduction Algorithm)

### 전진 단계 (Forward Phase): 사다리꼴 만들기
*임의의 행렬을 사다리꼴로 만드는 절차*

> **Step 1.** 가장 왼쪽의 0이 아닌 열에서 시작한다. 이것이 피벗 열이고, 피벗 위치는 그 열의 맨 위이다.
> **Step 2.** 피벗 열에서 0이 아닌 성분 하나를 피벗으로 고른다. 필요하면 **행을 교환**해서 그 성분을 피벗 위치로 옮긴다.
> **Step 3.** 기본행연산으로 **피벗 아래의 모든 위치를 0**으로 만든다.
> **Step 4.** 맨 윗행을 무시하고 남은 부분행렬에 Step 1–3 을 적용한다. **행렬이 사다리꼴이 될 때까지** 반복한다.

> [!example] [슬라이드 빈칸 → 제작 예제] Gaussian Elimination
> $$A = \left[\begin{array}{ccccc} 0 & 3 & -6 & 6 & 4 \\ 3 & -7 & 8 & -5 & 8 \\ 3 & -9 & 12 & -9 & 6 \end{array}\right]$$
> 가장 왼쪽 열(1열)의 맨 위가 0 이라 그대로는 피벗이 될 수 없으므로 **$R_1 \leftrightarrow R_2$** 로 교환해 3 을 피벗으로 삼고, 대체 연산으로 그 아래를 0 으로 만듭니다. 이런 방식으로 진행하면 피벗 열이 **1, 2, 5 열**로 정해집니다. 단계 하나하나를 눌러 확인해 보세요.

### 후진 단계 (Backward Phase): 기약 사다리꼴 만들기
*사다리꼴을 기약 사다리꼴로 만드는 절차*

> **Step 5.** **가장 오른쪽 피벗**부터 시작해 **위쪽·왼쪽으로** 이동하며 각 피벗 **위**를 0 으로 만든다. 필요하면 행에 0이 아닌 상수를 곱해 **모든 피벗이 1** 이 되게 한다.

> [!example] [슬라이드 빈칸 → 제작 예제] Row Reduction Algorithm
> 위 예제의 사다리꼴에서 계속해서 RREF 로 줄이면
> $$\left[\begin{array}{ccccc|c} 1 & 0 & -2 & 3 & 0 & -24 \\ 0 & 1 & -2 & 2 & 0 & -7 \\ 0 & 0 & 0 & 0 & 1 & 4 \end{array}\right]$$
> (첨가열 $[-5, 9, 15]^T$ 를 붙여 함께 소거한 결과)

## 5. RREF 의 유일성 (Uniqueness of the Reduced Row Echelon Form)

> [!abstract] Theorem
> **모든 행렬은 유일한 기약 사다리꼴 행렬과 행 동치**입니다.

> [!danger] Note
> **사다리꼴(echelon form) 은 유일하지 않습니다!** 행연산의 순서에 따라 서로 다른 사다리꼴이 나올 수 있고, 오직 **기약 사다리꼴만** 유일합니다.

## 6. 연립방정식의 해 (Solutions to Systems of Linear Equations)

행 소거 알고리즘을 **연립방정식의 첨가행렬**에 적용하면 **해집합을 명시적으로 기술**할 수 있습니다.

> [!example] [슬라이드 빈칸 → 제작 예제] 세 가지 경우 (슬라이드에 3개의 빈 예제 칸)
> 1. **유일해**: $\left[\begin{array}{ccc|c} 1 & -2 & 1 & 0 \\ 0 & 2 & -8 & 8 \\ -4 & 5 & 9 & -9 \end{array}\right]$ → 해 $(29, 16, 3)$
> 2. **해 없음**: $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 1 \\ 2 & 4 & 2 & 5 \\ 0 & 1 & 1 & 1 \end{array}\right]$ → $R_2 - 2R_1$ 이 $[\,0\ 0\ 0\ |\ 3\,]$ ⇒ $0 = 3$ 모순
> 3. **무수히 많은 해**: $\left[\begin{array}{ccccc|c} 1 & 6 & 2 & -5 & -2 & -4 \\ 0 & 0 & 2 & -8 & -1 & 3 \\ 0 & 0 & 0 & 0 & 1 & 7 \end{array}\right]$ → 자유변수 $x_2, x_4$
>
> 예제 셋을 모두 단계별로 눌러 볼 수 있습니다.

### 기본변수와 자유변수 (Basic and Free Variables)

> [!note] Note
> * **기본(선행) 변수(basic/leading variables)** 는 **피벗 열**에 대응합니다. 행 소거 과정에서 **연립방정식에 의해 결정**됩니다.
> * **자유변수(free variables)** 는 **피벗이 없는 열**에 대응합니다. **매개변수**로 작용하여 **해의 가족(families of solutions)** 을 만듭니다.

위의 무한해 예제의 RREF 는
$$\left[\begin{array}{ccccc|c} 1 & 6 & 0 & 3 & 0 & 0 \\ 0 & 0 & 1 & -4 & 0 & 5 \\ 0 & 0 & 0 & 0 & 1 & 7 \end{array}\right]$$
이므로 기본변수 $x_1, x_3, x_5$, 자유변수 $x_2, x_4$ 이고
$$x_1 = -6x_2 - 3x_4,\quad x_2\ \text{자유},\quad x_3 = 5 + 4x_4,\quad x_4\ \text{자유},\quad x_5 = 7$$
검산: $x_2 = 1,\ x_4 = 0$ 이면 $(x_1, \dots, x_5) = (-6, 1, 5, 0, 7)$ → 원래 첫 식 $-6 + 6 + 10 - 0 - 14 = -4$ ✓, 둘째 식 $10 - 0 - 7 = 3$ ✓, 셋째 식 $x_5 = 7$ ✓.

## 7. 해의 성질 복습 (Nature of Solutions)

*Recall*: 연립방정식의 해는 **없거나(no solution), 정확히 하나이거나(exactly one), 무수히 많습니다(infinitely many)**.
**첨가행렬의 사다리꼴의 "모양(shape)"** 이 해집합의 성질을 결정합니다.

## 8. 존재성과 유일성 정리 (Existence and Uniqueness Theorem)

> [!summary] Theorem
> 연립방정식이 **consistent ⇔ 첨가행렬의 맨 오른쪽 열이 피벗 열이 아니다**
> ⇔ 첨가행렬의 사다리꼴에 $[\,0\ \cdots\ 0\ \ b\,]$ ($b \ne 0$) 꼴의 행이 **없다**.
>
> **consistent 이면**, 해집합은 다음 중 하나를 포함합니다.
> * (i) **유일한 해** — **자유변수가 없을 때**
> * (ii) **무수히 많은 해** — **자유변수가 하나 이상 있을 때**

## 9. 행 소거법으로 연립방정식 풀기 (Using Row Reduction to Solve a Linear System)

1. 연립방정식의 **첨가행렬**을 쓴다.
2. **사다리꼴**로 줄이고 **consistent 한지** 판단한다. **모순**(마지막 열에 피벗)이 생기면 **해가 없으므로 여기서 멈춘다.**
3. 계속 줄여서 **기약 사다리꼴**을 얻는다.
4. **피벗 열(기본변수)** 과 **자유변수**를 찾는다.
5. 각 기본변수를 자유변수로 표현하여 **일반해(general solution)** 를 얻는다.

## 10. 자주 하는 실수

* 사다리꼴에서 멈추고 **맨 오른쪽 열이 피벗 열인지** 확인하지 않는다 → 해 없음을 놓침.
* 사다리꼴은 유일하지 않은데 "정답은 이 사다리꼴" 이라고 쓴다. 비교는 **RREF** 로 해야 합니다.
* 자유변수를 **피벗 열**에서 고른다. 피벗이 **없는** 열이 자유변수입니다.
* 검산 없이 답을 쓴다. 해를 **원래 식**에 대입해 확인하세요.
