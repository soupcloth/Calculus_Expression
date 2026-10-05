---
course: MATH 1X03
lecture_date: 2026-09-14
instructor: Carlos Miguel Cordoba Caycedo
topic: Continuous Functions (Definition, Properties, Algebra of Continuity)
tags:
  - math1x03
  - calculus
  - continuity
  - lecture-note
---

# [[MATH 1X03]] 1.3 Continuous Functions (연속 함수)

## 1. 연속성의 동기 및 정의 (Motivation & Definition)

> [!tip] 쉽게 풀어보기
> - **연속 = 펜을 떼지 않고 그릴 수 있다**를 수식으로 쓴 것: $\lim_{x \to a} f(x) = f(a)$.
> - 이 한 줄 안에 **세 가지**가 들어 있습니다: ① $f(a)$ 가 존재 ② 극한이 존재(좌=우) ③ 둘이 같다. **하나라도 깨지면 불연속**입니다.
> - 지난 시간의 $\chi_{\mathbb{Z}}$ 처럼 "극한값 $\ne$ 함수값" 인 점을 걸러 내는 조건이에요.


### (1) 연속성이 필요한 이유 (Motivation)
* 앞서 정수 지표 함수(Indicator function of integers) 예제에서 보았듯이, 극한값이 존재하더라도 그 점에서의 실제 함수값과 다를 수 있습니다:
  $$\lim_{x \to 0} \chi_{\mathbb{Z}}(x) = 0 \quad \ne \quad 1 = \chi_{\mathbb{Z}}(0)$$
* 그래프 관점에서는 극한값과 함수값이 일치하지 않으면 그래프가 그 지점에서 "도약(jump)"하거나 한 점을 "건너뛰는(skip)" 현상이 발생합니다.
* 이러한 끊어짐이 발생하지 않는 좋은 함수들을 다루기 위해 **연속(Continuity)**을 정의합니다.

---

### (2) 한 점에서의 연속성 정의 (Definition 1.3.2: Continuity at a Point)
함수 $f(x)$와 실수 $a \in \mathbb{R}$에 대하여, 다음 조건이 성립할 때 $f(x)$가 **$x = a$에서 연속(continuous at $a$)**이라고 합니다:

$$\lim_{x \to a} f(x) = f(a)$$

> [!info] 연속이 되기 위한 세부 3단계 조건
> 위 등식이 성립한다는 것은 내부적으로 다음 3가지가 모두 만족됨을 내포합니다:
> 1. $f(a)$가 정의되어 있어야 함 (함수값 존재).
> 2. $\lim_{x \to a} f(x)$가 존재해야 함 (좌우극한 일치).
> 3. 둘의 값이 정확히 일치해야 함 ($\lim_{x \to a} f(x) = f(a)$).

* **전체 실수 집합에서의 연속 (Remark 1.3.3)**:
  모든 실수 $a \in \mathbb{R}$에 대해 연속이면, 그 함수는 **연속 함수(continuous function)**라고 부릅니다.

---

## 2. 기본 함수들의 연속성 (Continuity of Basic Functions)

> [!tip] 쉽게 풀어보기
> - 앞으로 쓸 **기본 부품**: 다항함수, $e^x$, $\sin x$, $\cos x$ 는 (정의역에서) 모두 연속입니다.
> - 다항함수가 연속인 이유: 극한 법칙을 쓰면 $\lim_{x\to b} f(x) = f(b)$ 가 그대로 나오기 때문입니다.


### (1) 다항함수의 연속성 (Proposition 1.3.4: Continuity of Polynomials)
모든 다항함수(Polynomial)는 실수 전체 $\mathbb{R}$에서 연속입니다.

> [!note] 증명 아이디어 (Proof)
> * 다항식 $f(x) = a_n x^n + \dots + a_1 x + a_0$에 대해 극한의 합·곱·거듭제곱 법칙(Limit Laws)을 적용하면:
>   $$\lim_{x \to b} f(x) = a_n b^n + \dots + a_1 b + a_0 = f(b)$$
> * 임의의 $b \in \mathbb{R}$에서 극한값과 대입값이 항상 같으므로 다항함수는 연속입니다.

### (2) 우리가 자주 다루는 기본 연속 함수들 (Fact 1.3.5)
미적분학에서 다루는 대부분의 초월함수는 각자의 정의역에서 연속입니다:
* 지수함수 (Exponential functions): $e^x, 2^x, 3^x$
* 삼각함수 (Trigonometric functions): $\sin(x), \cos(x)$

---

## 3. 연속 함수의 대수적 성질 (Proposition 1.3.6: Algebra of Continuous Functions)

> [!tip] 쉽게 풀어보기
> - **연속인 함수끼리 합·차·곱·몫·거듭제곱·거듭제곱근으로 조립하면 그 결과도 연속**입니다 (레고처럼 이어 붙여도 안 끊김).
> - 단, 조건 주의: 몫은 **분모 $g(a) \ne 0$**, 짝수근은 안쪽 값 $f(a) > 0$.


두 함수 $f(x)$와 $g(x)$가 $x = a$에서 연속이면, 다음 연산으로 만들어진 함수들도 $x = a$에서 연속입니다:

1. **합과 차 (Sum & Difference)**:
   $$f(x) \pm g(x)$$
2. **곱 (Product)**:
   $$f(x) \cdot g(x)$$
3. **나눗셈 (Quotient)**:
   $$\frac{f(x)}{g(x)} \quad (\text{단, } g(a) \ne 0)$$
4. **거듭제곱 (Power)**:
   $$[f(x)]^n \quad (n \in \mathbb{N})$$
5. **거듭제곱근 (Root)**:
   $$\sqrt[n]{f(x)} \quad (\text{단, } n\text{이 짝수일 때는 } f(a) > 0)$$

---

## 4. 합성함수의 연속성과 극한 계산 (Propositions 1.3.7 & Example 1.3.8)

> [!tip] 쉽게 풀어보기
> - **합성함수도 연속**: $f$ 가 $a$ 에서, $g$ 가 $f(a)$ 에서 연속이면 $g(f(x))$ 는 $a$ 에서 연속.
> - 가장 큰 쓸모: 연속이면 **극한을 함수 안으로 넣을 수 있다** → 즉 **그냥 대입하면 됩니다**: $\lim g(f(x)) = g(f(a))$.
> - 풀이 절차: ① 연속임을 확인(특히 분모 $\ne 0$) → ② 대입. 예제에서 분모 $6-\cos\pi = 7 \ne 0$ 이므로 대입해서 $\frac{0}{7} = 0$.


### (1) 합성함수의 연속성 (Proposition 1.3.7: Continuity of Compositions)
* $f(x)$가 $x = a$에서 연속이고, $g(x)$가 $f(a)$에서 연속이면:
  합성함수 **$(g \circ f)(x) = g(f(x))$ 역시 $x = a$에서 연속**입니다.
* **핵심 성질**: 함수가 연속이면 극한 기호와 함수 기호의 순서를 바꿀 수 있습니다 (극한이 함수 안으로 파고듦):
  $$\lim_{x \to a} g(f(x)) = g\left(\lim_{x \to a} f(x)\right) = g(f(a))$$

---

### (2) [예제 1.3.8] 연속성을 이용한 직접 대입 극한 계산
* **문제**: 다음 극한을 구하라.
  $$\lim_{x \to \pi} \left( \frac{\sin(x)}{6 - \cos(x)} \right)$$
* **풀이**:
  1. 분자 $\sin(x)$는 연속함수임.
  2. 분모 $6 - \cos(x)$ 역시 연속함수이며, $x = \pi$일 때 분모값은 $6 - \cos(\pi) = 6 - (-1) = 7 \ne 0$임.
  3. 따라서 Proposition 1.3.6에 의해 전체 함수 $f(x)$는 $x = \pi$에서 연속임.
  4. 연속 함수의 정의에 따라 **단순 대입(Direct Substitution)**으로 극한값 계산:
     $$\lim_{x \to \pi} \left( \frac{\sin(x)}{6 - \cos(x)} \right) = \frac{\sin(\pi)}{6 - \cos(\pi)} = \frac{0}{6 - (-1)} = \frac{0}{7} = 0$$

---

## 5. 곱의 연속성에 대한 역(Converse)의 성립 여부 (Examples 1.3.9 & 1.3.11)

> [!tip] 쉽게 풀어보기
> - 방향을 헷갈리지 마세요. "연속 $\times$ 연속 = 연속" 은 맞지만, **거꾸로 "곱이 연속이면 각각도 연속"은 틀립니다.**
> - 반례 1: $x \cdot \chi_{\{0\}}(x)$ — 하나는 $0$ 에서 불연속인데, 곱은 항상 $0$ 이라 연속.
> - 반례 2: $\chi_{\mathbb{Z}} \cdot \tilde\chi_{\mathbb{Z}}$ — 둘 다 모든 정수에서 불연속인데, 곱은 항상 $0$ 이라 연속.
> - 교훈: 연속성은 **섬세**해서, 조작으로 깨질 수도 복원될 수도 있습니다.


> [!question] 질문
> 두 함수의 곱 $f(x)g(x)$가 $x = a$에서 연속이면, 각각의 함수 $f(x)$와 $g(x)$도 반드시 연속이어야 할까?
> $\rightarrow$ **아니다! (The converse fails)**

### (1) 하나는 연속이고 하나는 불연속인데 곱은 연속인 경우 (Example 1.3.9)
* $f(x) = x$ (연속함수)
* $g(x) = \chi_{\{0\}}(x) = \begin{cases} 1, & x = 0 \\ 0, & x \ne 0 \end{cases}$ ($x = 0$에서 불연속)
* 곱 함수 $f(x)g(x)$ 계산:
  * $x = 0$일 때: $0 \cdot 1 = 0$
  * $x \ne 0$일 때: $x \cdot 0 = 0$
  * 즉, $f(x)g(x) \equiv 0$ (상수함수 $0$)
* 곱한 결과는 모든 곳에서 연속인 영함수(zero function)가 됩니다.

### (2) 둘 다 모든 곳에서 불연속인데 곱은 연속인 극단적인 경우 (Example 1.3.11)
* $\chi_{\mathbb{Z}}(x)$: 정수에서 $1$, 비정수에서 $0$
* $\tilde{\chi}_{\mathbb{Z}}(x)$: 정수에서 $0$, 비정수에서 $1$
* 두 함수 모두 모든 정수점에서 불연속임.
* 하지만 두 식을 곱하면 항상 어느 한쪽이 $0$이 되므로:
  $$\chi_{\mathbb{Z}}(x) \cdot \tilde{\chi}_{\mathbb{Z}}(x) \equiv 0$$
* 곱 함수는 실수 전체에서 완벽히 연속이 됩니다.

> [!summary] 핵심 시사점 (Remark 1.3.12)
> 연속성(Continuity)은 대수적 조작에 의해 쉽게 깨질 수도 있지만, 불연속인 함수들끼리의 곱셈에 의해 역으로 연속성이 복원될 수도 있는 매우 섬세하고 취약한(fragile) 성질입니다.