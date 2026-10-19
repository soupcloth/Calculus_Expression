---
course: MATH 1X03
lecture_date: 2026-09-30
instructor: Carlos Miguel Cordoba Caycedo
topic: Hyperbolic Functions (sinh, cosh), Inverse Hyperbolic Functions
tags:
  - math1x03
  - calculus
  - hyperbolic-functions
  - lecture-note
---

# [[MATH 1X03]] 3.2 Hyperbolic Functions (쌍곡함수, 9월 30일 강의)

> [!note] 읽기 과제 (Reading task)
> 중간고사로 강의 2회가 줄고 National Day for Truth and Reconciliation 휴일이 있어서, 교수님이 이 절은 **강의 시간에 다루지 않고 학생이 직접 읽는 절**로 지정했습니다. 그래도 미분·역함수 계산 연습으로 좋은 단원입니다.

## 1. 쌍곡선과 쌍곡함수의 정의 (Definition 3.2.1)

> [!tip] 쉽게 풀어보기
> - 삼각함수 $(\cos\theta, \sin\theta)$ 가 **원** 위의 점을 나타내듯이, **쌍곡선** $x^2 - y^2 = 1$ 위의 점을 나타내는 함수가 $(\cosh x, \sinh x)$ 입니다.
> - 이름만 낯설 뿐 정의는 **지수함수 $e^x$ 와 $e^{-x}$ 의 조합**일 뿐입니다. $\cosh$ 는 둘의 평균, $\sinh$ 는 둘의 차의 절반이에요.
> - 삼각함수와 **거의 똑같이 행동**하지만, 마이너스 부호가 하나 다릅니다 ($\cos^2 + \sin^2 = 1$ ↔ $\cosh^2 - \sinh^2 = 1$).

### (1) 쌍곡선의 방정식
* 꼭짓점이 $(\pm a, 0)$ 인 쌍곡선(hyperbola)의 방정식:
  $$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$$
* $a = b = 1$ 이면 $x^2 - y^2 = 1$ 이고, 꼭짓점은 $(1, 0)$, $(-1, 0)$ 입니다.
* 단위원 $x^2 + y^2 = 1$ 위의 점을 $(\cos\theta, \sin\theta)$ 로 매개화(parametrize)하듯이, 쌍곡선 위의 점은 $(\cosh(x), \sinh(x))$ 로 매개화됩니다.

### (2) 정의 (Definition 3.2.1: Hyperbolic Sine and Cosine)
$$\sinh(x) = \frac{e^x - e^{-x}}{2}, \qquad \cosh(x) = \frac{e^x + e^{-x}}{2}$$

* $\cosh(x)$ 의 그래프는 $\frac{e^x}{2}$ 와 $\frac{e^{-x}}{2}$ 를 **정확히 평균 낸 위치**에 있습니다 (Figure 3.4).

### (3) 삼각함수와의 비교 (Table 3.1)

| 삼각함수 (Trigonometric) | 쌍곡함수 (Hyperbolic) |
| :--- | :--- |
| $\sin(-x) = -\sin(x)$ | $\sinh(-x) = -\sinh(x)$ |
| $\cos(-x) = \cos(x)$ | $\cosh(-x) = \cosh(x)$ |
| $\sin^2(x) + \cos^2(x) = 1$ | $\cosh^2(x) - \sinh^2(x) = 1$ |

> [!info] 핵심 차이
> 홀수/짝수 성질은 같습니다 ($\sinh$ 는 홀함수, $\cosh$ 는 짝함수). **큰 변화는 마지막 항등식의 부호**입니다: 더하기가 빼기로 바뀝니다.

---

## 2. 쌍곡함수의 도함수

> [!tip] 쉽게 풀어보기
> - 정의가 $e^x$ 의 조합이라서, **$e^x$ 의 미분**($e^x$)과 **$e^{-x}$ 의 미분**($-e^{-x}$, 연쇄 법칙)만 알면 바로 계산됩니다.
> - 결과: $\sinh' = \cosh$, $\cosh' = \sinh$. 삼각함수의 $\cos' = -\sin$ 과 달리 **마이너스 부호가 안 붙습니다.**

### [예제 3.2.2] $y = \sinh(x)$ 의 도함수
$$y' = \frac{d}{dx}\left(\frac{1}{2}e^x - \frac{1}{2}e^{-x}\right) = \frac{1}{2}e^x - \frac{1}{2}\left(e^{-x}\cdot(-1)\right) = \frac{e^x + e^{-x}}{2} = \cosh(x)$$

### [예제 3.2.3] $y = \cosh(x)$ 의 도함수
$$y' = \frac{1}{2}e^x - \frac{1}{2}e^{-x} = \frac{e^x - e^{-x}}{2} = \sinh(x)$$

> [!note] Remark 3.2.4
> 삼각함수처럼 미분을 반복하면 **두 번마다 원래대로 돌아옵니다.**
> $$\sinh' = \cosh, \qquad \cosh' = \sinh \quad (\text{부호 반전 없음, 삼각함수와 다름})$$

---

## 3. 역쌍곡함수 (Inverse Hyperbolic Functions)

> [!tip] 쉽게 풀어보기
> - 역함수가 존재하려면 함수가 **일대일(one-to-one)** 이어야 합니다.
>   - $\sinh$ 는 $\mathbb{R}$ 전체에서 일대일이라 그대로 역함수가 있습니다.
>   - $\cosh$ 는 짝함수($\cosh(-x) = \cosh(x)$)라서 전체에서는 일대일이 아닙니다. **$x \ge 0$ 으로 제한해야** 역함수를 만들 수 있어요.
> - $\sinh^{-1}$ 을 구하는 요령: $e^x = t$ 로 놓으면 **$t$ 에 대한 이차방정식**이 되고, $t = e^x > 0$ 이라는 사실로 **음수 근을 버립니다.**

### [예제 3.2.5] $f(x) = \sinh(x)$ 의 역함수
1. $y = \sinh(x) = \frac{e^x - e^{-x}}{2}$ 의 양변에 $2$ 를 곱함: $2y = e^x - e^{-x}$.
2. 양변에 $e^x$ 를 곱함: $2y\,e^x = e^{2x} - 1$.
3. $t = e^x$ 로 놓으면: $2yt = t^2 - 1$, 즉 $t^2 - 2yt - 1 = 0$.
4. 근의 공식: $t = \frac{2y \pm \sqrt{4y^2 + 4}}{2} = y \pm \sqrt{y^2 + 1}$.
5. $t = e^x > 0$ 이어야 합니다. 그런데 $\sqrt{y^2+1} > |y| \ge y$ 이므로 $y - \sqrt{y^2+1}$ 은 **항상 음수** → 버립니다.
6. 따라서 $e^x = y + \sqrt{y^2 + 1}$, 즉 $x = \ln\left(y + \sqrt{y^2 + 1}\right)$.
7. 변수 이름을 바꾸면:
   $$f^{-1}(x) = \sinh^{-1}(x) = \ln\left(x + \sqrt{x^2 + 1}\right)$$

> [!note] Remark 3.2.6
> $y = \sinh(x)$ 이면 $\sinh^{-1}(y) = x$ 입니다.

### [예제 3.2.7] $g(x) = \sinh^{-1}(x)$ 의 도함수
* **Example 2.4.5 (arcsin 미분)과 똑같은 기법**입니다. $y = \sinh^{-1}(x)$ 이면 $\sinh(y) = x$.
* 양변을 $x$ 로 미분하면 (연쇄 법칙): $\cosh(y)\cdot y' = 1 \implies y' = \frac{1}{\cosh(y)}$.
* $\cosh^2(y) - \sinh^2(y) = 1$ 이고 $\cosh(y) \ge 1 > 0$ 이므로 부호 걱정 없이 양의 근을 택합니다:
  $$\cosh(y) = \sqrt{\sinh^2(y) + 1} = \sqrt{x^2 + 1} \quad (\because \sinh(y) = x)$$
* 따라서
  $$\frac{d}{dx}\sinh^{-1}(x) = \frac{1}{\sqrt{x^2 + 1}}$$

> [!summary] 9월 30일 강의 결론 (노트 p. 59 종료)
> * $\sinh x = \frac{e^x - e^{-x}}{2}$, $\cosh x = \frac{e^x + e^{-x}}{2}$, 항등식 $\cosh^2 - \sinh^2 = 1$.
> * $\sinh' = \cosh$, $\cosh' = \sinh$.
> * $\sinh^{-1}(x) = \ln(x + \sqrt{x^2+1})$, 그 도함수는 $\frac{1}{\sqrt{x^2+1}}$.
