---
course: MATH 1X03
lecture_date: 2026-10-23
instructor: Carlos Miguel Cordoba Caycedo
topic: The Definite Integral, Signed Area, Properties of the Definite Integral
tags:
  - math1x03
  - calculus
  - integration
  - definite-integral
  - lecture-note
---

# [[MATH 1X03]] 4.3 The Definite Integral (정적분, 10월 23일 강의)

## 1. 정적분의 정의 (Definition 4.3.1)

> [!tip] 쉽게 풀어보기
> - **정적분은 리만 합의 극한**입니다. 4.2절의 넓이 정의와 같은데, 이제 $f$ 가 **음수가 될 수 있다**는 점만 다릅니다.
> - 극한이 존재하고 표본점 선택에 의존하지 않으면 $f$ 는 $[a, b]$ 에서 **적분 가능(integrable)** 합니다.
> - 어떤 함수가 적분 가능한가? **연속**이거나, 불연속이 **유한 개의 도약**뿐이면 됩니다 (Integrability Theorem). 증명은 균등연속성이 필요해서 이 과목 범위를 넘습니다.

> [!abstract] Definition 4.3.1 (Definite Integral)
> $f(x)$ 가 $[a, b]$ 위의 함수 (반드시 음이 아닐 필요는 없음) 이고, 정의 4.2.8 처럼 $[a, b]$ 를 $n$ 개의 같은 폭의 부분구간으로 나누어 표본점 $x_i^*$ 를 잡았다고 하자. $a$ 에서 $b$ 까지 $f$ 의 **정적분(definite integral)** 은
> $$\int_a^b f(x)\,dx = \lim_{n \to \infty}\left(\sum_{i=1}^{n} f(x_i^*)\,\Delta x\right)$$
> (이 극한이 존재하고 $x_i^*$ 의 선택에 의존하지 않을 때). 이 극한이 존재하면 $f$ 가 $[a, b]$ 에서 **적분 가능(integrable)** 하다고 한다.

> [!info] Theorem 4.3.2 (Integrability Theorem)
> $f$ 가 $[a, b]$ 에서 **연속**이거나, $[a, b]$ 에서 **도약 불연속이 유한 개뿐**이면 $f$ 는 $[a, b]$ 에서 적분 가능하다.

> [!note] Remark 4.3.3
> 이 정리의 증명은 **균등연속성(uniform continuity)** 에 대한 주의 깊은 처리가 필요하며 이 과목의 범위를 벗어납니다.

---

## 2. 부호 있는 넓이 (Signed Area)

> [!tip] 쉽게 풀어보기
> - $f$ 가 $x$ 축 **위**에 있으면 넓이가 **더해지고(+)**, **아래**에 있으면 **빼집니다(−)**. 그래서 정적분은 "넓이"가 아니라 **부호 있는 넓이**입니다.
> - $\int_a^b f\,dx = A_+ - A_-$ ($A_+$: $f \ge 0$ 인 부분의 넓이, $A_-$: $f \le 0$ 인 부분의 넓이, 둘 다 양수).
> - 그래프가 주어지면 **삼각형, 사분원 같은 기본 도형의 넓이**로 계산할 수 있습니다.

> [!note] Remark 4.3.4 (Signed Area)
> 정의 4.3.1 은 $f(x) \ge 0$ 을 **요구하지 않습니다.** $f$ 가 $[a, b]$ 에서 부호를 바꾸면 정적분은 **부호 있는 넓이**를 계산합니다:
> $$\int_a^b f(x)\,dx = A_+ - A_-$$
> 여기서 $A_+$ 는 그래프와 $x$ 축 사이의 영역 중 $f(x) \ge 0$ 인 부분의 넓이, $A_-$ 는 $f(x) \le 0$ 인 부분의 넓이입니다.

### [예제 4.3.5] 그래프로 정적분 구하기
* $f(x)$ 가 Figure 4.9 의 그래프라 하자 ($[0, \frac12]$ 에서는 선분, $[\frac12, 1]$ 에서는 사분원 호). $\int_0^1 f(x)\,dx$ 를 구하라.
* Remark 4.3.4 에 의해 $\int_0^1 f(x)\,dx = A_+ - A_-$.
* $A_+$ 에 기여하는 영역은 밑변 $\frac12$, 높이 $2$ 인 **직각삼각형**이므로
  $$A_+ = \frac{bh}{2} = \frac{\left(\frac12\right)(2)}{2} = \frac12.$$
* $A_-$ 에 기여하는 영역은 반지름 $r = \frac12$ 인 원판의 **정확히 4분의 1** 이므로
  $$A_- = \frac14\pi r^2 = \frac14\pi\left(\frac12\right)^2 = \frac{\pi}{16}.$$
* 따라서
  $$\int_0^1 f(x)\,dx = \frac12 - \frac{\pi}{16}.$$

> [!note] Remark 4.3.6 (표본점 고르기)
> 오른쪽·왼쪽 끝점 외에 또 하나의 흔한 선택이 **중점 규칙(midpoint rule)** 입니다: $x_i^* = \frac{x_{i-1} + x_i}{2}$, 즉 각 부분구간의 **중점**.

---

## 3. 정적분의 성질 (Proposition 4.3.7)

> [!tip] 쉽게 풀어보기
> - 다섯 가지를 **직관**으로 먼저 읽으세요.
>   1. **반대 방향**: 구간을 뒤집으면 부호가 바뀝니다.
>   2. **빈 구간**: 폭이 $0$ 이면 넓이도 $0$.
>   3. **상수의 적분**: 높이 $c$, 폭 $b-a$ 인 직사각형의 넓이 $c(b-a)$.
>   4. **구간 쪼개기**: 중간점 $c$ 에서 둘로 쪼개 더하면 전체.
>   5. **비교**: $g \le f$ 이면 적분도 $g$ 쪽이 작거나 같습니다. 특히 $m \le f \le M$ 이면 $m(b-a) \le \int_a^b f \le M(b-a)$: **적분을 위·아래에서 직사각형으로 감싸는** 방법입니다.

> [!info] Proposition 4.3.7 (Properties of the Definite Integral)
> $f, g$ 가 아래 구간에서 적분 가능하고 $c, m, M \in \mathbb{R}$ 라 하자.
> 1. **반대칭(Anti-symmetry)**: $\displaystyle\int_a^b f(x)\,dx = -\int_b^a f(x)\,dx$.
> 2. **빈 구간(Empty interval)**: $\displaystyle\int_a^a f(x)\,dx = 0$.
> 3. **상수의 적분(Constant integral)**: $\displaystyle\int_a^b c\,dx = c(b-a)$.
> 4. **구간 합치기(Combining intervals)**: $a < c < b$ 이면 $\displaystyle\int_a^c f(x)\,dx + \int_c^b f(x)\,dx = \int_a^b f(x)\,dx$.
> 5. **비교(Comparison)**: 모든 $x \in [a, b]$ 에서 $g(x) \le f(x)$ 이면 $\displaystyle\int_a^b g(x)\,dx \le \int_a^b f(x)\,dx$. 특히 모든 $x \in [a, b]$ 에서 $m \le f(x) \le M$ 이면
>    $$m(b-a) \le \int_a^b f(x)\,dx \le M(b-a).$$

* **증명 (2)**: $a = b$ 이면 모든 부분구간의 폭이 $\Delta x = \frac{b-a}{n} = 0$ 이라 **모든 리만 합이 $n$ 에 상관없이 $0$** 이고, 극한도 $0$.
* **증명 (3)**: 상수함수 $f(x) = c$ 의 리만 합은 모두
  $$\sum_{i=1}^{n} c\cdot\Delta x = c\cdot n\cdot\Delta x = c\cdot n\cdot\frac{b-a}{n} = c(b-a),$$
  $n$ 에 무관하므로 극한 — 곧 적분 — 이 $c(b-a)$.
* **증명 (5)**: 모든 $x \in [a, b]$ 에서 $g(x) \le f(x)$ 이면, 모든 표본점 선택과 모든 $n$ 에 대해 $g(x_i^*) \le f(x_i^*)$ 이고 $\Delta x > 0$ 이므로
  $$\sum_{i=1}^{n} g(x_i^*)\,\Delta x \le \sum_{i=1}^{n} f(x_i^*)\,\Delta x.$$
  $n \to \infty$ 의 극한은 (등호 포함) 부등식을 보존하므로 $\int_a^b g\,dx \le \int_a^b f\,dx$. 이 비교를 $g$, $f$ 를 상수함수 $m$, $M$ 으로 바꿔 적용하고 (3) 을 쓰면
  $$m(b-a) = \int_a^b m\,dx \le \int_a^b f(x)\,dx \le \int_a^b M\,dx = M(b-a).$$
* (1) 과 (4) 는 리만 합의 정의를 직접 (조금 기술적으로) 다루어 증명합니다.

### [예제 4.3.8] 구간 합치기 활용
* $\displaystyle\int_0^2 f(x)\,dx = \pi$, $\displaystyle\int_{1/2}^2 f(x)\,dx = 1$ 일 때 $\displaystyle\int_0^{1/2} f(x)\,dx$ 를 구하라.
* $[0, 2] = [0, \frac12] \cup [\frac12, 2]$ 이므로 구간 합치기 성질 (4) 에 의해
  $$\pi = \int_0^2 f(x)\,dx = \int_0^{1/2} f(x)\,dx + \int_{1/2}^2 f(x)\,dx = \int_0^{1/2} f(x)\,dx + 1.$$
* 따라서
  $$\int_0^{1/2} f(x)\,dx = \pi - 1.$$

> [!note] Remark 4.3.9 (더미 변수)
> 표기가 암시하듯 $\int_a^b f(x)\,dx$ 는 **적분 변수의 이름에 의존하지 않습니다**:
> $$\int_a^b f(x)\,dx = \int_a^b f(t)\,dt = \int_a^b f(u)\,du.$$
> 여기서 $x$ 는 $\sum_{i=m}^{n} a_i$ 의 인덱스 $i$ 처럼 **"가짜(dummy) 변수"** 입니다.

### [예제 4.3.10] 비교 성질로 적분의 상·하한 잡기
* **문제**: 비교 성질을 이용해 $\displaystyle\int_0^1 e^{-x^2}\,dx$ 의 범위를 구하라.
* 비교 성질 (Proposition 4.3.7 (5)) 에 의해 모든 $x \in [0, 1]$ 에서 $m \le e^{-x^2} \le M$ 인 $m$, $M$ 을 찾으면 충분하다 ($m = \min\{e^{-x^2} : x \in [0, 1]\}$, $M = \max\{e^{-x^2} : x \in [0, 1]\}$).
* $h(x) = e^{-x^2}$ 이라 하자. 연쇄 법칙으로 $h'(x) = e^{-x^2}\cdot(-2x) = -2xe^{-x^2}$.
* $e^{-x^2} > 0$ 이므로 $h'(x) = 0$ 은 $x = 0$ 에서만이고 $x > 0$ 에서 $h'(x) < 0$. 따라서 단조성 정리(Proposition 3.4.1) 에 의해 $h$ 는 $[0, 1]$ 에서 **감소**한다.
* 즉 $[0, 1]$ 에서 최댓값은 **왼쪽 끝점**, 최솟값은 **오른쪽 끝점**에서 나온다 (Figure 4.10):
  $$M = h(0) = e^{-0^2} = e^0 = 1, \qquad m = h(1) = e^{-1^2} = e^{-1} = \frac1e.$$
* 비교 성질에 의해
  $$\frac1e(1 - 0) \le \int_0^1 e^{-x^2}\,dx \le 1\cdot(1 - 0), \quad \text{즉} \quad \frac1e \le \int_0^1 e^{-x^2}\,dx \le 1.$$

> [!tip] 쉽게 풀어보기
> $e^{-x^2}$ 은 원시함수를 초등함수로 쓸 수 없어서 정확한 값은 구하기 어렵지만, **감소함수**이므로 "가장 큰 값 × 폭"과 "가장 작은 값 × 폭"으로 위·아래에서 눌러 범위만 확실히 잡을 수 있습니다.

### [예제 4.3.11] 극한을 정적분으로 표현하기
* **문제**: $[0, 1]$ 에서 $\displaystyle\lim_{n \to \infty}\left(\sum_{i=1}^{n}\frac{e^{x_i}}{1 + x_i}\,\Delta x\right)$ 를 정적분으로 나타내라.
* 이것은 표본점 $x_i^*$ 를 **오른쪽 끝점 $x_i$** 로 잡고 $f(x) = \frac{e^x}{1 + x}$ 로 놓은 정의 4.3.1 의 꼴 그대로이다. 따라서
  $$\lim_{n \to \infty}\left(\sum_{i=1}^{n}\frac{e^{x_i}}{1 + x_i}\,\Delta x\right) = \int_0^1\frac{e^x}{1 + x}\,dx.$$

> [!tip] 쉽게 풀어보기
> **"(함수값) × $\Delta x$ 를 더하고 $n \to \infty$"** 의 모양을 보면 정적분으로 읽습니다: 함수는 $f(x_i)$ 의 $x_i$ 를 $x$ 로 바꾼 것, 구간은 $x_i$ 가 움직이는 범위.

> [!summary] 10월 23일 강의 결론
> 정적분 $\int_a^b f\,dx$ 는 리만 합의 극한으로 정의되고 $f \ge 0$ 이 아니어도 되며 **부호 있는 넓이** $A_+ - A_-$ 를 줍니다. 연속(또는 유한 개의 도약)이면 적분 가능하고, **반대칭·빈 구간·상수·구간 합치기·비교** 다섯 성질로 적분을 계산하거나 범위를 잡습니다. (강의 노트 p. 101 종료: "This is where we ended on October 23rd, 2026")
