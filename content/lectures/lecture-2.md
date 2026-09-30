---
course: MATH 1X03
lecture_date: 2026-09-11
instructor: Carlos Miguel Cordoba Caycedo
topic: Vertical Asymptotes, Limit Laws, Squeeze Theorem
tags:
  - math1x03
  - calculus
  - limits
  - limit-laws
  - squeeze-theorem
  - lecture-note
---

# [[MATH 1X03]] 1.1 ~ 1.2 Limit Laws & Squeeze Theorem (9월 11일 강의)

## 1. 수직점근선 (Vertical Asymptotes)

### (1) 발산과 무한대 극한 (Example 1.1.13: Divergence to Infinity)
* 함수 $f(x) = \frac{1}{x}$의 $x = 0$ 근방 극한 관찰:
  * 우극한(Right-hand limit): $x \to 0^+$일 때 $f(x)$는 양의 무한대로 발산함
    $$\lim_{x \to 0^+} \frac{1}{x} = \infty$$
  * 좌극한(Left-hand limit): $x \to 0^-$일 때 $f(x)$는 음의 무한대로 발산함
    $$\lim_{x \to 0^-} \frac{1}{x} = -\infty$$
* 이처럼 함수값이 한없이 커지거나 작아져 폭발하는 현상을 '발산/폭발(blow-up)'이라 부릅니다.

### (2) 수직점근선의 정의 (Definition 1.1.14: Vertical Asymptote)
* $x \to a$로 갈 때 양방향 극한 또는 한쪽 방향 극한(One-sided limit) 중 하나라도 $\pm\infty$가 되면:
  $$\lim_{x \to a} f(x) = \pm\infty \quad \text{또는} \quad \lim_{x \to a^{\pm}} f(x) = \pm\infty$$
  직선 **$x = a$**를 함수 $f(x)$의 **수직점근선(Vertical Asymptote)**이라고 부릅니다.

---

## 2. 극한 법칙 (1.2 Limit Laws)

> [!tip] 극한 법칙(Limit Laws)을 배우는 이유
> 매번 복잡한 극한을 $\epsilon$-$\delta$ 정의로 증명하는 것은 매우 비효율적입니다. 기본 함수의 극한 몇 가지와 대수적 연산 법칙(Algebraic rules)을 이용하면, 복잡한 식의 극한도 기계적으로 계산할 수 있습니다.

### (1) 기본 함수의 극한 (Proposition 1.2.1: Limits of Constants and Linear Variables)
상수(Constant) $c \in \mathbb{R}$에 대하여:
1. **상수함수의 극한 (Limit of a constant)**:
   $$\lim_{x \to a} c = c$$
2. **1차 항등함수의 극한 (Limit of a linear variable)**:
   $$\lim_{x \to a} x = a$$

---

### (2) 합·차·곱·상수배 법칙 (Proposition 1.2.2: Sum and Product Limit Laws)
$\lim_{x \to a} f(x)$와 $\lim_{x \to a} g(x)$가 **모두 존재(Exist)**하고, $c \in \mathbb{R}$가 상수일 때:
1. **합/차 법칙 (Sum/Difference Law)**:
   $$\lim_{x \to a} [f(x) \pm g(x)] = \lim_{x \to a} f(x) \pm \lim_{x \to a} g(x)$$
2. **곱 법칙 (Product Law)**:
   $$\lim_{x \to a} [f(x) \cdot g(x)] = \left(\lim_{x \to a} f(x)\right) \cdot \left(\lim_{x \to a} g(x)\right)$$
3. **상수배 법칙 (Constant Multiple Law)**:
   $$\lim_{x \to a} [c \cdot f(x)] = c \cdot \lim_{x \to a} f(x)$$

> [!note] 합 법칙의 엄밀한 증명 아이디어 (Proof of Sum Law)
> * 극한값을 각각 $L = \lim_{x \to a} f(x)$, $M = \lim_{x \to a} g(x)$라 가정.
> * 목표: $|(f(x) + g(x)) - (L + M)| < \epsilon$을 만족하는 $\delta > 0$ 찾기.
> * 식을 묶고 **삼각부등식(Triangle Inequality: $|A + B| \le |A| + |B|$)** 적용:
>   $$|(f(x) + g(x)) - (L + M)| \le |f(x) - L| + |g(x) - M|$$
> * $\tilde{\epsilon} = \frac{\epsilon}{2}$로 설정하여 각 함수의 오차를 $\frac{\epsilon}{2}$ 미만으로 만드는 $\delta_f, \delta_g$를 구함.
> * 둘 중 더 좁은 반경을 선택: **$\delta = \min\{\delta_f, \delta_g\}$**
> * 그러면 $|x - a| < \delta$일 때 두 부등식이 동시에 성립하여 총 오차가 $\frac{\epsilon}{2} + \frac{\epsilon}{2} = \epsilon$ 미만이 됨.

---

### (3) 나눗셈 및 거듭제곱 법칙 (Propositions 1.2.3 & 1.2.4)
* **나눗셈 법칙 (Quotient Law)**:
  분모의 극한값이 $0$이 아닐 때만 분리 가능:
  $$\lim_{x \to a} \frac{f(x)}{g(x)} = \frac{\lim_{x \to a} f(x)}{\lim_{x \to a} g(x)} \quad \left(\text{단, } \lim_{x \to a} g(x) \ne 0\right)$$

* **거듭제곱 및 거듭제곱근 법칙 (Power Rule & Root Rule)** ($n \in \mathbb{N}$):
  1. 거듭제곱(Power):
     $$\lim_{x \to a} [f(x)]^n = \left[\lim_{x \to a} f(x)\right]^n$$
  2. 거듭제곱근(Root):
     $$\lim_{x \to a} \sqrt[n]{f(x)} = \sqrt[n]{\lim_{x \to a} f(x)}$$
     *(단, $n$이 짝수(even)일 때는 $\lim_{x \to a} f(x) > 0$이어야 함)*

---

## 3. 예제 풀이 (Examples)

### [예제 1.2.5] 절댓값 함수와 극한의 비존재성
* **문제**: $\lim_{x \to 0} \frac{|x|}{x}$ 의 존재 여부를 판정하라.
* **풀이**:
  * 절댓값(Absolute Value)의 정의에 따라 좌극한과 우극한으로 분리:
    $$\lim_{x \to 0^-} \frac{|x|}{x} = \lim_{x \to 0^-} \frac{-x}{x} = \lim_{x \to 0^-} (-1) = -1$$
    $$\lim_{x \to 0^+} \frac{|x|}{x} = \lim_{x \to 0^+} \frac{x}{x} = \lim_{x \to 0^+} (1) = 1$$
  * 좌우극한이 일치하지 않으므로, Proposition 1.1.9에 의해 **극한값은 존재하지 않는다 (Does Not Exist, DNE)**.

### [예제 1.2.6] 유리함수의 극한 대입 계산
* **문제**: $\lim_{x \to 1} \frac{3x^2 + 7x - 1}{x^2 + 2}$
* **풀이**:
  * 분모의 극한이 $\lim_{x \to 1}(x^2 + 2) = 1^2 + 2 = 3 \ne 0$이므로 나눗셈 법칙 및 다항식 연산 법칙 적용 가능:
    $$\frac{3(1)^2 + 7(1) - 1}{1^2 + 2} = \frac{3 + 7 - 1}{1 + 2} = \frac{9}{3} = 3$$

---

## 4. 조임 정리 (The Squeeze Theorem, 9월 11일 종료 지점)

### (1) 정리 내용 (Theorem 1.2.7: Squeeze Theorem / Sandwich Theorem)
$x = a$ 근방에서 세 함수가 다음과 같은 대소 관계(부등식)를 만족하고,
$$g_1(x) \le f(x) \le g_2(x)$$
양 끝 경계 함수의 극한값이 $L$로 수렴한다면:
$$\lim_{x \to a} g_1(x) = \lim_{x \to a} g_2(x) = L$$
가운데 갇힌 $f(x)$의 극한값 역시 반드시 $L$이 된다:
$$\lim_{x \to a} f(x) = L$$

> [!abstract] 직관적 개념 (Sandwich Intuition)
> 양쪽의 빵($g_1, g_2$)이 모두 동일한 위치($L$)로 닫히면, 그 사이에 갇혀 있는 패티($f$) 역시 같은 값으로 압축되어 밀려갈 수밖에 없습니다.

---

### (2) 대표 예제: 진동하는 함수의 극한 (Example 1.2.8) ⭐⭐⭐

* **문제**: 다음 극한을 구하라.
  $$\lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right)$$

* **오개념 주의 (곱 법칙을 적용할 수 없는 이유)**:
  * 곱 법칙(Product Law)을 적용하려면 두 인수의 극한이 모두 존재해야 함.
  * 하지만 $x \to 0$일 때 $\sin(1/x)$는 $-1$과 $1$ 사이를 무한히 진동(Oscillate)하므로 $\lim_{x \to 0} \sin(1/x)$는 **존재하지 않음 (DNE)**. 따라서 곱 법칙 분리가 불가능.

* **조임 정리(Squeeze Theorem)를 통한 정석 풀이**:
  1. 삼각함수의 유계성(Boundedness): $x \ne 0$인 모든 실수에 대해,
     $$-1 \le \sin\left(\frac{1}{x}\right) \le 1$$
  2. 양변에 음수가 아닌 항 $x^2 \ge 0$을 곱함 (부등호 방향 유지):
     $$-x^2 \le x^2 \sin\left(\frac{1}{x}\right) \le x^2$$
  3. 양 끝 함수의 극한값 계산:
     $$\lim_{x \to 0} (-x^2) = 0$$
     $$\lim_{x \to 0} (x^2) = 0$$
  4. **조임 정리(Squeeze Theorem)**에 의해 가운데 함수도 $0$으로 수렴함:
     $$\lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right) = 0$$

> [!summary] 9월 11일 강의 핵심 결론
> 극한이 존재하지 않고 격렬하게 진동하는 항이라도, 상하한 경계가 유계(Bounded)되어 있다면 $0$으로 수렴하는 항($x^2$)을 곱해 눌러줌으로써 전체 극한값을 $0$으로 수렴시킬 수 있습니다 (강의 노트 p. 16 종료).