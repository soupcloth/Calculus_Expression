---
course: MATH 1X03
lecture_date: 2026-09-09
instructor: Carlos Miguel Cordoba Caycedo
topic: Limits of Functions (Epsilon-Delta Definition & One-Sided Limits)
tags:
  - math1x03
  - calculus
  - limits
  - lecture-note
---

# [[MATH 1X03]] 1.1 The Limit of a Function (9월 9일 강의)

## 1. 함수의 극한: 직관적 개념 vs 엄밀한 정의

### (1) 직관적 설명 (Informal Description)
* 함수 $f(x)$에 대해 입력값 $x$가 특정 값 $a$에 한없이 가까워질 때 (단, $x \ne a$), 출력값 $f(x)$가 단 하나의 확정된 실수 $L$에 한없이 가까워지면 다음과 같이 표기합니다:
  $$\lim_{x \to a} f(x) = L$$
* **핵심 주의점**: $x=a$에서 함수값 $f(a)$가 실제로 정의되어 있는지, 혹은 존재하는지 여부는 극한값의 존재와 아무런 상관이 없습니다.

> [!danger] 수학적 엄밀성의 한계
> "한없이 가까워진다(approaching)", "충분히 가깝다(close to)"라는 일상적 표현은 정성적인 묘사일 뿐, 수학적 이론을 전개할 수 있는 엄밀한 논리가 되지 못합니다. 이를 정량적·논리적으로 규정하기 위해 **$\epsilon$-$\delta$ 정의**가 필요합니다.

---

### (2) 엄밀한 정의 (Definition 1.1.1: Limit of a Function)
실수 함수 $f(x)$와 $a, L \in \mathbb{R}$에 대하여, **$\lim_{x \to a} f(x) = L$**이라는 것은 다음 조건을 만족함을 의미합니다:

$$\forall \epsilon > 0, \; \exists \delta > 0 \quad \text{such that} \quad |x - a| < \delta \implies |f(x) - L| < \epsilon$$

* **기호의 직관적 해석**:
  * $\epsilon$ (입실론): 출력값 허용 오차 반경 ($f(x)$가 $L$로부터 벗어날 수 있는 최대 거리).
  * $\delta$ (델타): 입력값 제어 반경 ($x$가 $a$로부터 떨어져 있는 거리).
  * **수학적 의미**: 상대방이 아무리 터무니없이 작은 양수 $\epsilon$을 요구하더라도, 우리가 적절한 $\delta > 0$를 찾아내어 $x$를 $a$ 주변 $\delta$ 반경 안으로 가두기만 하면 항상 $f(x)$가 목표 오차 $\epsilon$ 안으로 들어오도록 만들 수 있다는 뜻입니다.

---

## 2. 기본 예제 및 증명 테크닉

### [예제 1.1.2] $\epsilon$-$\delta$ 엄밀한 증명 기본형

* **문제**: 정의를 사용하여 다음 극한을 증명하라.
  $$\lim_{x \to 1} (2x) = 2$$

* **증명 (Proof)**:
  1. 임의의 양수 $\epsilon > 0$가 주어졌다고 가정하자.
  2. 우리의 목표는 $|x - 1| < \delta$일 때 $|(2x) - 2| < \epsilon$이 성립하도록 하는 $\delta > 0$를 찾는 것이다.
  3. 목표 부등식을 대수적으로 정리하면:
     $$|2x - 2| = |2(x - 1)| = 2|x - 1|$$
     따라서 $2|x - 1| < \epsilon$이 되려면 다음이 성립해야 한다:
     $$|x - 1| < \frac{\epsilon}{2}$$
  4. 그러므로 **$\delta = \frac{\epsilon}{2}$** 로 잡는다.
  5. 실제로 $|x - 1| < \delta = \frac{\epsilon}{2}$이면:
     $$|2x - 2| = 2|x - 1| < 2 \cdot \left(\frac{\epsilon}{2}\right) = \epsilon$$
     이 성립하므로 정의에 의해 $\lim_{x \to 1} (2x) = 2$이다. $\blacksquare$

---

### [예제 1.1.3] 대수적 약분을 통한 극한 계산

* **문제**: $\lim_{x \to 1} \frac{x^2 - 1}{x - 1}$ 을 구하라.
* **풀이**:
  * 극한 계산 시 $x$는 $1$에 다가갈 뿐 $x \ne 1$이므로 분모는 $0$이 아닙니다.
  * 분자를 인수분해하여 약분합니다:
    $$\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = \lim_{x \to 1} \frac{(x - 1)(x + 1)}{x - 1} = \lim_{x \to 1} (x + 1) = 1 + 1 = 2$$

---

## 3. 지표 함수(Indicator Function)와 극한의 비존재성

### (1) 지표 함수의 정의 (Definition 1.1.4)
집합 $A \subseteq \mathbb{R}$에 대해, 어떤 원소 $x$가 $A$에 속하는지 여부를 판별해 주는 함수를 **지표 함수(Indicator function)** 또는 특성 함수(Characteristic function)라고 합니다:

$$\chi_A(x) = \begin{cases} 1, & x \in A \\ 0, & x \notin A \end{cases}$$

---

### (2) 접근 방향에 따른 극한 충돌 (Example 1.1.5)
* **문제**: $A = \mathbb{R}^{\ge 0} = \{x \in \mathbb{R} : x \ge 0\}$일 때, 다음 극한은 존재하는가?
  $$\lim_{x \to 0} \chi_{\mathbb{R}^{\ge 0}}(x)$$

* **분석**:
  * $x < 0$인 왼쪽에서 $0$으로 접근: 함수값은 항상 $0$을 유지하므로 목표값은 $0$임.
  * $x \ge 0$인 오른쪽에서 $0$으로 접근: 함수값은 항상 $1$을 유지하므로 목표값은 $1$임.
* **결론**: 접근하는 경로(좌/우)에 따라 다가가는 목표값이 서로 상충되므로, **$\lim_{x \to 0} \chi_{\mathbb{R}^{\ge 0}}(x)$는 존재하지 않는다 (Does Not Exist, DNE)**.

---

## 4. 극한의 유일성과 일방 극한 (One-Sided Limits)

### (1) 극한의 유일성 정리 (Proposition 1.1.6)
* 함수 $f(x)$에 대해 $x \to a$일 때의 극한값이 존재한다면, 그 극한값 $L$은 **유일(Unique)**합니다. (즉, 동시에 두 개 이상의 서로 다른 극한값을 가질 수 없음).

---

### (2) 일방 극한의 정의 (Definition 1.1.7)
* **좌극한 (Left-hand limit)**:
  * $x < a$를 유지하면서 $x$가 $a$에 다가갈 때 $f(x)$가 수렴하는 값.
  * 기호: $$\lim_{x \to a^-} f(x)$$
* **우극한 (Right-hand limit)**:
  * $x > a$를 유지하면서 $x$가 $a$에 다가갈 때 $f(x)$가 수렴하는 값.
  * 기호: $$\lim_{x \to a^+} f(x)$$

> [!note] Remark 1.1.10 (일방 극한의 $\epsilon$-$\delta$ 정의)
> 일반 극한의 조건 $|x - a| < \delta$에서:
> * 우극한은 **$0 < x - a < \delta$** 로 제한합니다.
> * 좌극한은 **$-\delta < x - a < 0$** (즉, $a - \delta < x < a$)로 제한합니다.

---

### (3) 극한 존재를 위한 필요충분조건 (Proposition 1.1.9) ⭐⭐⭐

양방향 극한의 존재는 좌극한과 우극한의 일치 여부와 완벽히 동치입니다:

$$\lim_{x \to a} f(x) = L \iff \left( \lim_{x \to a^-} f(x) = L \quad \text{and} \quad \lim_{x \to a^+} f(x) = L \right)$$

* **Example 1.1.8 재확인**:
  $$\lim_{x \to 0^-} \chi_{\mathbb{R}^{\ge 0}}(x) = 0 \quad \ne \quad 1 = \lim_{x \to 0^+} \chi_{\mathbb{R}^{\ge 0}}(x)$$
  좌우 극한이 서로 다르므로 Proposition 1.1.9에 의해 전체 극한은 존재하지 않습니다.

---

## 5. 극한값과 함수값의 괴리 (9월 9일 강의 종료 지점)

### [예제 1.1.11] 정수 지표 함수 $\chi_{\mathbb{Z}}(x)$의 극한
* **문제**: 정수 집합 $\mathbb{Z}$의 지표 함수에 대해 $\lim_{x \to 0} \chi_{\mathbb{Z}}(x)$를 구하라.
* **풀이**:
  * $x = 0$ 바로 근방(punctured neighborhood, 즉 $x \ne 0$)을 살펴보면, $x$는 정수가 아닌 소수/실수입니다.
  * 따라서 $x \ne 0$ 근방에서 함수값은 언제나 $\chi_{\mathbb{Z}}(x) = 0$입니다.
  * 좌극한 계산:
    $$\lim_{x \to 0^-} \chi_{\mathbb{Z}}(x) = 0$$
  * 우극한 계산:
    $$\lim_{x \to 0^+} \chi_{\mathbb{Z}}(x) = 0$$
  * 좌우 극한이 $0$으로 일치하므로:
    $$\lim_{x \to 0} \chi_{\mathbb{Z}}(x) = 0$$

---

### [핵심 시사점] Remark 1.1.12 $\rightarrow$ '연속성'의 필요성 대두

* 위 예제에서 $x=0$에서의 실제 함수값은:
  $$\chi_{\mathbb{Z}}(0) = 1 \quad (\because 0 \in \mathbb{Z})$$
* 따라서 다음 부일치가 관찰됩니다:
  $$\lim_{x \to 0} \chi_{\mathbb{Z}}(x) = 0 \quad \ne \quad 1 = \chi_{\mathbb{Z}}(0)$$

> [!summary] 9월 9일 강의 최종 결론 (Remark 1.1.12)
> 극한값이 존재한다고 해서 그 값이 반드시 그 지점에서의 실제 함수값 $f(a)$와 같아지는 것은 아닙니다.
> 
> "극한값 $\lim_{x \to a} f(x)$가 존재하는 것"과 "그 극한값이 실제 함수값 $f(a)$와 완벽히 일치하는 것" 사이의 논리적 틈(Gap)을 메우기 위해 정의되는 개념이 바로 다음 단원에서 배울 **'연속성(Continuity)'**입니다.