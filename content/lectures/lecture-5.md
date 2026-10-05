---
course: MATH 1X03
lecture_date: 2026-09-18
instructor: Carlos Miguel Cordoba Caycedo
topic: Limits at Infinity and Horizontal Asymptotes
tags:
  - math1x03
  - calculus
  - limits
  - horizontal-asymptotes
  - lecture-note
---

# [[MATH 1X03]] 1.5 Limits at Infinity (9월 18일 강의)

## 1. 무한대에서의 극한 개념 (Motivation & Concept)

> [!tip] 쉽게 풀어보기
> - **두 가지 극한을 구분하세요.**
>   - 수직점근선: **$x$ 가 유한한 값 $a$** 로 갈 때 $f(x)$ 가 폭발.
>   - 무한대에서의 극한: **$x$ 자체가 한없이 커질 때**($x \to \pm\infty$) $f(x)$ 가 **어떤 값에 안착**하는가.
> - 안착하는 값이 $a$ 이면 그래프가 직선 $y = a$ 에 바싹 붙어 가는데, 이 선이 **수평점근선**입니다.


* **수직점근선과의 방향 비교**:
  * 앞서 배운 수직점근선(Vertical Asymptote, Definition 1.1.14): 입력 $x$가 유한한 값 $a$로 갈 때 출력값 $f(x)$가 $\pm\infty$로 폭발(Blow-up).
  * **무한대에서의 극한(Limits at Infinity)**: 입력 $x$ 자체가 한없이 커지거나($x \to \infty$) 작아질 때($x \to -\infty$), 출력값 $f(x)$가 어떤 일정한 값으로 안정화(settle toward)되는지를 관찰.

> [!abstract] 직관 (Intuition)
> 수평점근선(Horizontal Asymptote)은 $x$가 양 또는 음의 방향으로 무한히 커질 때 그래프가 수평으로 수렴하며 다가가는 기준선 역할을 합니다.

---

## 2. 수평점근선의 정의 및 역탄젠트 함수 예제

> [!tip] 쉽게 풀어보기
> - $\tan^{-1}(x)$: $x \to \infty$ 면 $\frac{\pi}{2}$, $x \to -\infty$ 면 $-\frac{\pi}{2}$ → 수평점근선이 **둘**입니다 (양쪽 끝이 서로 다를 수 있음).
> - **엄밀한 정의 (ε–N)**: 아무리 작은 오차 $\epsilon$ 을 요구해도, **기준선 $N$ 보다 오른쪽은 전부** 오차 $\epsilon$ 안에 들어오게 하는 $N$ 이 있다. ($\epsilon$-$\delta$ 에서 "$a$ 에 가깝다" 가 "$N$ 보다 크다" 로 바뀐 것)


### [예제 1.5.1] 역탄젠트 함수 $f(x) = \tan^{-1}(x)$
* 탄젠트의 역함수 정의: $\tan^{-1}(x) = y \iff x = \tan(y)$
* 거동 관찰:
  * $x$가 양의 무한대로 갈 때: $y = \frac{\pi}{2}$에 한없이 접근
    $$\lim_{x \to \infty} \tan^{-1}(x) = \frac{\pi}{2}$$
  * $x$가 음의 무한대로 갈 때: $y = -\frac{\pi}{2}$에 한없이 접근
    $$\lim_{x \to -\infty} \tan^{-1}(x) = -\frac{\pi}{2}$$
* 따라서 $y = \frac{\pi}{2}$와 $y = -\frac{\pi}{2}$는 함수 $\tan^{-1}(x)$의 두 수평점근선이 됩니다.

---

### (1) 무한대 극한의 엄밀한 정의 (Remark 1.5.2: Formal Definition)
* **$\lim_{x \to \infty} f(x) = L$의 엄밀한 정의**:
  $$\forall \epsilon > 0, \; \exists N > 0 \quad \text{such that} \quad x > N \implies |f(x) - L| < \epsilon$$
  *(직관: 아무리 작은 오차 $\epsilon$을 잡아도, $x$를 어떤 기준선 $N$보다만 크게 밀어붙이면 오차 범위 안으로 들어옴)*
* **$\lim_{x \to -\infty} f(x) = L$의 정의**:
  * 위 조건에서 $x > N$ 대신 **$x < -N$**으로 대체.

---

### (2) 수평점근선의 정의 (Definition 1.5.3: Horizontal Asymptote)
함수 $f(x)$와 실수 $a \in \mathbb{R}$에 대하여 다음 중 하나라도 만족하면:
$$\lim_{x \to \infty} f(x) = a \quad \text{또는} \quad \lim_{x \to -\infty} f(x) = a$$
직선 **$y = a$**를 $f(x)$의 **수평점근선(Horizontal Asymptote)**이라고 부릅니다.

---

## 3. 대표 예제 및 주의할 개념 구분

> [!tip] 쉽게 풀어보기
> - $e^x$: $x \to -\infty$ 에서 $0$ 에 붙으므로 **$y = 0$** 이 수평점근선. $x \to \infty$ 에서는 그냥 무한히 커짐(발산).
>   - ⚠️ "$x = \infty$ 가 수직점근선" 같은 말은 틀립니다. $\infty$ 는 실수가 아니라서 수직점근선의 $a$ 가 될 수 없어요.
> - $\cos x$: 값이 $[-1, 1]$ 에 **갇혀 있어도**(유계) 영원히 진동하므로 $x \to \pm\infty$ 극한이 **DNE** → 수평점근선 없음.
> - ⭐ **"유계(갇혀 있음) $\ne$ 점근선(수렴)"**


### [예제 1.5.4] 지수함수 $f(x) = e^x$
* $x \to \infty$일 때: $e^x \to \infty$ (무한대로 발산)
  * ⚠️ **주의**: "직선 $x = \infty$가 수직점근선이다"라는 표현은 성립하지 않습니다. 수직점근선의 정의(Definition 1.1.14)는 유한한 실수 $a \in \mathbb{R}$에 대해서만 적용되며, $\infty$는 실수가 아니기 때문입니다.
* $x \to -\infty$일 때:
  $$\lim_{x \to -\infty} e^x = 0$$
* **결론**: 직선 **$y = 0$**은 $e^x$의 수평점근선입니다.

---

### [예제 1.5.5 & Remark 1.5.6] 유계(Bounded)와 점근선의 차이 ⭐
* 함수 $f(x) = \cos(x)$:
  * 치역은 $[-1, 1]$로 완벽히 유계(Bounded)되어 있습니다.
  * 하지만 $x \to \pm\infty$로 갈 때 $-1$과 $1$ 사이를 영원히 진동하므로, $\lim_{x \to \infty} \cos(x)$와 $\lim_{x \to -\infty} \cos(x)$ 모두 **존재하지 않습니다 (DNE)**.
* **핵심 결론**: 함수가 상하로 갇혀 있다(Bounded)고 해서 수평점근선(Horizontal Asymptote)을 가진다는 뜻은 아닙니다!

---

## 4. 무한대 극한의 대수적 계산 테크닉

> [!tip] 쉽게 풀어보기
> - 기본 사실: $r > 0$ 이면 $\frac{1}{x^r} \to 0$ ($x \to \pm\infty$). **분모가 커지면 분수는 $0$ 으로**.
> - **유리식 요령**: 분모·분자를 **분모의 최고차항**(여기선 $x^3$)으로 나눕니다. 그러면 남는 항이 전부 $\frac{1}{x^r}$ 꼴이 되어 $0$ 으로 사라집니다. → $\frac{0}{1} = 0$.
> - (참고) 이 예제처럼 분자 차수 < 분모 차수이면 극한은 $0$, 차수가 같으면 최고차항 계수의 비, 분자가 더 크면 발산합니다.


### (1) 기본 수렴 사실 (Fact 1.5.7)
양수 $r > 0$에 대하여 다음이 성립합니다:
$$\lim_{x \to \infty} \frac{1}{x^r} = 0, \quad \lim_{x \to -\infty} \frac{1}{x^r} = 0$$

---

### (2) [예제 1.5.8] 유리식의 무한대 극한 계산 (9월 18일 종료 지점)
* **문제**: 다음 극한을 구하라.
  $$\lim_{x \to \infty} \frac{3x^2 + 2x - 1}{x^3 + 1}$$
* **풀이 테크닉**: 분모와 분자 전체를 통틀어 가장 높은 차수인 **$x^3$**으로 분모·분자를 각각 나눕니다:
  $$\frac{3x^2 + 2x - 1}{x^3 + 1} = \frac{\frac{3}{x} + \frac{2}{x^2} - \frac{1}{x^3}}{1 + \frac{1}{x^3}} \quad (x \ne 0)$$
* Fact 1.5.7을 적용하면 $x \to \infty$일 때 분모·분자의 모든 $1/x^r$ 항이 $0$으로 수렴합니다:
  $$\lim_{x \to \infty} \frac{3x^2 + 2x - 1}{x^3 + 1} = \frac{3(0) + 2(0) - 0}{1 + 0} = \frac{0}{1} = 0$$

> [!summary] 9월 18일 강의 최종 결론
> 수평점근선은 $x \to \pm\infty$일 때의 수렴값을 통해 구하며, 유리식 형태는 최고차항으로 분모·분자를 나누어 $\frac{1}{x^r} \to 0$ 성질을 적용해 계산합니다 (강의 노트 p. 27 상단 종료).