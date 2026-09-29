---
course: MATH 1X03
lecture_date: 2026-09-25
instructor: Carlos Miguel Cordoba Caycedo
topic: One-Sided Derivatives, The Chain Rule, Inverse Functions
tags:
  - math1x03
  - calculus
  - one-sided-derivatives
  - chain-rule
  - inverse-derivative
  - lecture-note
---
# [[MATH 1X03]] 2.3 One-Sided Derivatives and the Chain Rule (9월 25일 강의)
## 1. 좌미분계수와 우미분계수 (One-Sided Derivatives)

조각함수(Piecewise function)처럼 특정 점에서 함수의 규칙이 바뀌는 경우, 좌우 방향에 따라 접선의 기울기가 다를 수 있습니다. 이를 확인하기 위해 일방 미분계수를 정의합니다.

### (1) 정의 (Definition 2.3.2)
함수 $f(x)$에 대하여 $x = a$에서의 **좌미분계수(Left-hand derivative)**와 **우미분계수(Right-hand derivative)**는 다음과 같습니다.
* **좌미분계수**: $f'_-(a) = \lim_{h \to 0^-} \frac{f(a+h) - f(a)}{h}$
* **우미분계수**: $f'_+(a) = \lim_{h \to 0^+} \frac{f(a+h) - f(a)}{h}$

### (2) 미분가능성 판별 (Remark 2.3.3)
극한의 존재 조건과 마찬가지로, **함수 $f$가 $x = a$에서 미분가능(Differentiable)하려면 좌미분계수와 우미분계수가 모두 존재하고 그 값이 서로 같아야 합니다.**

> [!example] [예제 2.3.1] 조각함수의 미분가능성
> $$g(x) = \begin{cases} 2x, & x \le 0 \\ 2x - x^2, & 0 < x < 2 \\ 2 - x, & x \ge 2 \end{cases}$$
> * **$x = 0$에서의 검사**: 
>   좌미분계수는 $2$, 우미분계수는 $\lim_{h \to 0^+} (2 - h) = 2$로 서로 일치합니다. 따라서 $g'(0) = 2$로 **미분가능**합니다. (부드럽게 이어짐)
> * **$x = 2$에서의 검사**:
>   좌미분계수는 $-2$, 우미분계수는 $-1$로 서로 다릅니다. 따라서 $g'(2)$는 존재하지 않으며 **미분 불가능**합니다. (그래프에 뾰족한 코너 발생)

---

## 2. 합성함수의 미분법 (The Chain Rule)

기존의 합, 곱, 몫의 미분법만으로는 $g(f(x))$ 형태의 합성함수를 미분할 수 없습니다. 이를 해결하는 핵심 공식이 바로 연쇄 법칙(Chain Rule)입니다.

### (1) 연쇄 법칙 공식 (Proposition 2.3.4)
함수 $f$가 $x = a$에서 미분가능하고, 함수 $g$가 $x = f(a)$에서 미분가능할 때, 합성함수 $g(f(x))$는 $x = a$에서 미분가능하며 그 도함수는 다음과 같습니다.
$$\frac{d}{dx} (g(f(x)))\Big|_{x=a} = g'(f(a)) \cdot f'(a)$$
*(겉미분 $\times$ 속미분)*

### (2) 연쇄 법칙 활용 (Example 2.3.6)
* **문제**: $f(x) = e^{\sin(x)}$의 $x = 0$에서의 접선 방정식을 구하라.
* **풀이**:
  1. **접점**: $f(0) = e^{\sin(0)} = e^0 = 1 \implies (0, 1)$
  2. **기울기 (Chain Rule)**: 겉함수 $e^x$, 속함수 $\sin(x)$
     $$f'(x) = (e^{\sin(x)})' = e^{\sin(x)} \cdot \cos(x)$$
     $$m = f'(0) = e^{\sin(0)} \cdot \cos(0) = 1 \cdot 1 = 1$$
  3. **접선 방정식**: $y - 1 = 1(x - 0) \implies y = x + 1$

---

## 3. 역함수의 미분법 (Derivative of an Inverse Function)

원래 함수 $f(x)$의 미분 결과를 알고 있다면, 연쇄 법칙을 이용해 그 역함수 $f^{-1}(x)$의 도함수도 쉽게 구해낼 수 있습니다.

### (1) 공식 및 증명 아이디어 (Proposition 2.3.7)
* **공식**: 
  $$(f^{-1})'(x) = \frac{1}{f'(f^{-1}(x))}$$
  (단, 분모가 $0$이 아닐 때)
* **증명 (Proof)**:
  역함수의 정의에 의해 $f(f^{-1}(x)) = x$가 성립합니다. 양변을 $x$에 대해 미분하고 연쇄 법칙을 적용하면:
  $$f'(f^{-1}(x)) \cdot (f^{-1})'(x) = 1$$
  이를 $(f^{-1})'(x)$에 대해 정리하면 공식이 유도됩니다.

### (2) 자연로그 함수의 미분 (Example 2.3.8)
* **문제**: $\ln(x)$의 도함수를 구하라.
* **풀이**:
  $\ln(x)$는 지수함수 $f(x) = e^x$의 역함수입니다. $f'(x) = e^x$이므로 역함수 미분법 공식을 대입합니다.
  $$\frac{d}{dx}(\ln(x)) = \frac{1}{f'(\ln(x))} = \frac{1}{e^{\ln(x)}} = \frac{1}{x}$$
  *(이로써 $\ln(x)$의 미분이 $1/x$ 임을 공식적으로 증명함)*

*(강의 노트 p. 43 중간 종료 지점: "This is where we ended on September 25th, 2026")*