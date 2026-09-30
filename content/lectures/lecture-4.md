---
course: MATH 1X03
lecture_date: 2026-09-16
instructor: Carlos Miguel Cordoba Caycedo
topic: Types of Discontinuity, Intermediate Value Theorem (IVT)
tags:
  - math1x03
  - calculus
  - continuity
  - discontinuity
  - IVT
  - lecture-note
---

# [[MATH 1X03]] 1.3 ~ 1.4 Discontinuity & Intermediate Value Theorem (9월 16일 강의)

## 1. 불연속의 정의 및 유형 분류 (Types of Discontinuity)

### (1) 불연속의 정의 (Definition 1.3.13: Discontinuous at a Point)
* 함수 $f(x)$가 $x = a$에서 연속이 아닐 때(즉, $\lim_{x \to a} f(x) = f(a)$를 만족하지 못할 때), 함수 $f(x)$는 **$x = a$에서 불연속(discontinuous at $a$)**이라고 합니다.
* 불연속이 발생하는 원인은 극한값 부재, 함숫값 부재, 혹은 양측의 불일치 등 다양하므로 형태별로 3가지로 분류합니다.

---

### (2) 불연속의 세 가지 유형 (Definition 1.3.14: Types of Discontinuity) ⭐

| 불연속 유형 | 수학적 판정 조건 | 직관적 기하학적 형태 |
| :--- | :--- | :--- |
| **제거 가능한 불연속 (Removable discontinuity)** | $\lim_{x \to a} f(x) = L$ (극한값 존재)이지만, $L \ne f(a)$인 경우 | 그래프 선 자체는 이어져 있으나, 특정 점 하나만 뻥 뚫려 있거나(Hole) 다른 위치에 점이 찍힌 형태 |
| **도약 불연속 (Jump discontinuity)** | 좌극한과 우극한이 모두 존재하지만 서로 다른 경우:<br>$\lim_{x \to a^+} f(x) \ne \lim_{x \to a^-} f(x)$ | 좌우 그래프가 서로 다른 높이에서 단절되어 계단처럼 뚝 끊겨 점프하는 형태 |
| **본질적 불연속 (Essential discontinuity)** | 좌극한이나 우극한 중 **최소 하나 이상이 존재하지 않는** 경우 | 함수가 무한대로 폭발(Blow-up/점근선)하거나 극심하게 진동(Oscillation)하여 수렴하지 않는 형태 |

*(강의 노트 p. 20 중간 종료 지점: "This is where we ended on September 16th, 2026")*

---

## 2. 중간값 정리 (1.4 The Intermediate Value Theorem, IVT)

> [!abstract] 직관적 동기 (Motivation & Intuition)
> "연속함수의 그래프는 종이에서 펜을 떼지 않고 한 번에 그릴 수 있다."
> 즉, 양 끝점을 연결하는 과정에서 그 사이에 있는 모든 높이(함숫값)를 빠짐없이 통과해야 합니다.

### (1) 정리 내용 (Theorem 1.4.1: Intermediate Value Theorem)
* 함수 $f(x)$가 **닫힌구간 $[a, b]$에서 연속(continuous on $[a, b]$)**이라고 하자.
* 양 끝점 함숫값의 최솟값과 최댓값을 각각 다음과 같이 두자:
  $$A = \min\{f(a), f(b)\}, \quad B = \max\{f(a), f(b)\}$$
* 그러면 $A$와 $B$ 사이의 임의의 실수 $C \in [A, B]$에 대하여, 다음을 만족하는 **$x_0 \in [a, b]$가 적어도 하나 존재**한다:
  $$f(x_0) = C$$

---

### (2) 실수의 완비성과 유리수 집합에서의 반례 (Remark 1.4.2 & Example 1.4.3) ⚠️

* **실수의 완비성 (Completeness of $\mathbb{R}$)**:
  * 중간값 정리(IVT)의 성립 기반은 **실수 체계에 빈틈(Hole)이 없다는 '완비성(Completeness)'** 공리 덕분입니다.
  * 따라서 유리수 집합 $\mathbb{Q}$ 위에서는 중간값 정리가 성립하지 않습니다!

* **[예제 1.4.3] 유리수 집합 $\mathbb{Q}$에서의 IVT 실패 반례**:
  * 함수: 닫힌구간 $[0, 1]$ 위의 $f(x) = x^2$
  * $f(0) = 0$, $f(1) = 1$이므로 $C = \frac{1}{2} \in [0, 1]$을 택함.
  * 만약 유리수 집합 위에서도 IVT가 성립한다면 $f(x_0) = x_0^2 = \frac{1}{2}$를 만족하는 **유리수 $x_0 \in \mathbb{Q}$**가 존재해야 함.
  * 그러나 $x_0 = \frac{1}{\sqrt{2}} \notin \mathbb{Q}$이므로 유리수 해는 존재하지 않음.
  * **결론**: IVT는 실수의 완비성이 보장되는 실수 집합 $\mathbb{R}$ 위에서만 온전히 작동합니다.

---

## 3. 중간값 정리의 활용: 방정식의 실근 존재 증명 (Example 1.4.4) ⭐⭐⭐

중간값 정리는 복잡한 초월방정식의 정확한 근을 직접 구하기 어려울 때, **근이 특정 구간 내에 적어도 하나 존재함(Existence of a root)**을 보이는 가장 강력한 도구입니다.

* **문제**: 다음 방정식이 구간 $[-\pi, 0]$ 내에서 적어도 하나의 해(Solution)를 가짐을 증명하라.
  $$e^x + x^2 \cos(x) = 0$$

* **증명 (Proof)**:
  1. 함수 정의:
     $$f(x) = e^x + x^2 \cos(x)$$
  2. **연속성 확인**:
     * $e^x$, $x^2$, $\cos(x)$는 모두 연속함수이므로, 연속함수의 합과 곱으로 이루어진 $f(x)$ 역시 닫힌구간 $[-\pi, 0]$에서 연속이다.
  3. **양 끝점의 함숫값 부호 계산**:
     * $x = -\pi$ 대입:
       $$f(-\pi) = e^{-\pi} + (-\pi)^2 \cos(-\pi) = e^{-\pi} + \pi^2(-1) = e^{-\pi} - \pi^2$$
       *(여기서 $e^{-\pi} \approx 0.043$이고 $\pi^2 \approx 9.87$이므로, $f(-\pi) < 0$ 음수)*
     * $x = 0$ 대입:
       $$f(0) = e^0 + 0^2 \cdot \cos(0) = 1 + 0 = 1 > 0 \quad (\text{양수})$$
  4. **IVT 적용 및 결론**:
     * $f(-\pi) < 0 < f(0)$이므로, $0$은 $f(-\pi)$와 $f(0)$ 사이의 중간값이다.
     * 따라서 **중간값 정리(Intermediate Value Theorem)**에 의해 다음을 만족하는 $x_0 \in [-\pi, 0]$가 적어도 하나 존재한다:
       $$f(x_0) = 0 \iff e^{x_0} + x_0^2 \cos(x_0) = 0$$
     * 즉, 주어진 방정식은 구간 $[-\pi, 0]$에서 반드시 실근을 가진다. $\blacksquare$

---

> [!summary] 9월 16일 강의 최종 요약
> 1. 불연속은 **제거 가능(좌우극한 일치하나 함숫값 불일치)**, **도약(좌우극한 불일치)**, **본질적(극한값 발산/진동으로 부재)**의 세 종류가 있다.
> 2. **중간값 정리(IVT)**는 실수의 완비성 위에서 작동하며, 양 끝점 함숫값의 부호가 반대($f(a) < 0 < f(b)$)임을 보여 **근의 존재성(Existence)**을 증명하는 표준 테크닉으로 활용된다. (강의 노트 p. 22 종료)