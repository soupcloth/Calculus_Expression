---
course: MATH 1X03
lecture_date: 2026-09-21
instructor: Carlos Miguel Cordoba Caycedo
topic: Tangent Lines, Definition of the Derivative, Derivative Function
tags:
  - math1x03
  - calculus
  - differentiation
  - tangent-lines
  - derivative
  - lecture-note
---

# [[MATH 1X03]] 2.1 Finding Tangent Lines & The Derivative (9월 21일 강의)

## 1. 접선의 기울기와 할선 (Finding Tangent Lines)

### (1) 접선 방정식의 문제 의식
* 곡선 $y = f(x)$ 위의 점 $(a, f(a))$에서 접선(Tangent line)의 방정식을 구하려면 **한 점과 기울기(Slope)**가 필요합니다.
* 한 점 $(a, f(a))$는 알고 있지만, 점 하나만으로는 직선의 기울기를 결정할 수 없습니다.

### (2) 할선(Secant Line)을 통한 근사
* 그래프 위의 이웃한 다른 점 $(x, f(x))$를 잡고 두 점을 잇는 직선을 **할선(Secant line)**이라 부릅니다.
* 할선의 기울기는 두 점 사이의 평균변화율입니다:
  $$m_{\text{sec}} = \frac{f(x) - f(a)}{x - a}$$

### (3) 접선 기울기의 극한 정의
* 이웃한 점 $x$를 $a$를 향해 한없이 접근시키면($x \to a$), 할선은 점점 회전하여 마침내 $x = a$에서의 **접선(Tangent line)**에 수렴합니다.
* 따라서 접선의 기울기 $m$은 다음과 같은 극한으로 정의됩니다:
  $$m = \lim_{x \to a} \frac{f(x) - f(a)}{x - a}$$

---

## 2. 미분계수의 일반화와 도함수의 탄생

### [예제 2.1.1 & 2.1.2] $f(x) = x^2$의 접선 기울기 일반화
* 임의의 실수 $a$에 대해 접선의 기울기 계산:
  $$\lim_{x \to a} \frac{x^2 - a^2}{x - a} = \lim_{x \to a} \frac{(x - a)(x + a)}{x - a} = \lim_{x \to a} (x + a) = a + a = 2a$$
* **시사점**: 임의의 점 $a$를 넣으면 그 점에서의 접선 기울기 $2a$가 출력되는 새로운 대응 관계($a \mapsto 2a$)를 얻을 수 있으며, 이를 원래 함수의 **도함수(Derivative)**라고 부릅니다.

---

## 3. 한 점에서의 미분계수와 도함수의 엄밀한 정의

### (1) 한 점에서의 미분계수 (Definition 2.1.3: Derivative at a Point)
함수 $f(x)$의 $x = a$에서의 **미분계수(Derivative at $a$)** $f'(a)$는 다음과 같이 정의됩니다:
$$f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a}$$
* 이 극한값이 존재할 때, 함수 $f(x)$가 **$x = a$에서 미분가능(differentiable at $a$)**하다고 합니다.
* 정의역 내의 모든 점에서 미분가능하면, 그 함수를 **미분가능 함수(differentiable function)**라고 합니다.

### (2) $h$를 사용한 대체 표현 (Remark 2.1.4: Alternate Form)
변위 $x - a = h$ (즉, $x = a + h$)로 치환하면, $x \to a$는 $h \to 0$과 같으므로 다음과 같이 쓸 수 있습니다:
$$f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$$

---

## 4. 지수함수의 도함수 계산 (Fact 2.1.5 & Example 2.1.6)

* **주어진 기본 극한 (Fact 2.1.5)**:
  $$\lim_{h \to 0} \frac{e^h - 1}{h} = 1$$
* **$f(x) = e^x$의 도함수 유도 (Example 2.1.6)**:
  $$f'(a) = \lim_{h \to 0} \frac{e^{a+h} - e^a}{h} = \lim_{h \to 0} \frac{e^a(e^h - 1)}{h} = e^a \cdot \lim_{h \to 0} \frac{e^h - 1}{h} = e^a \cdot 1 = e^a$$
* **결론**: 지수함수 $e^x$의 도함수는 **자기 자신($e^x$)** 입니다!

---

## 5. 도함수(The Derivative Function)와 원래 함수의 관계 (9월 21일 종료 지점)

### (1) 도함수 정의 (Definition 2.1.7: The Derivative Function)
함수 $f(x)$의 도함수 $f'$는 각 점 $x$에 그 점의 순간변화율을 대응시키는 **함수**입니다:
$$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$$

---

### (2) [예제 2.1.8] $f(x) = x^2$와 $f'(x) = 2x$의 기하학적 비교 ⭐⭐⭐

도함수의 부호(Sign)는 원래 함수 $f(x)$의 증가·감소 및 극값 상태를 완벽하게 추적합니다:

| 구간 / 지점     | 도함수의 부호 ($f'(x) = 2x$) | 원래 함수의 거동 ($f(x) = x^2$) | 기하학적 의미             |
| :---------- | :--------------------- | :----------------------- | :------------------ |
| **$x < 0$** | $f'(x) < 0$ (음수)       | **감소(Decreasing)**       | 오른쪽 아래로 내려가는 접선 기울기 |
| **$x > 0$** | $f'(x) > 0$ (양수)       | **증가(Increasing)**       | 오른쪽 위로 올라가는 접선 기울기  |
| **$x = 0$** | **$f'(0) = 0$**        | **최솟값(Minimum)** 달성      | 수평 접선 ($m = 0$)     |

> [!summary]9월 21일 강의 최종 결론
> 접선의 기울기에서 출발한 미분계수는 일반화되어 새로운 함수인 **도함수 $f'(x)$**를 형성하며, **도함수의 부호는 원래 함수가 증가하는지, 감소하는지, 또는 최솟값/극값을 갖는지를 결정하는 핵심 도구**가 됩니다 (강의 노트 p. 33 종료).