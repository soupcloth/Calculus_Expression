---
course: MATH 1X03
lecture_date: 2026-09-23
instructor: Carlos Miguel Cordoba Caycedo
topic: Properties of Derivatives (Continuity vs Differentiability, Differentiation Rules)
tags:
  - math1x03
  - calculus
  - differentiation
  - derivative-rules
  - continuity
  - lecture-note
---
# [[MATH 1X03]] 2.2 Properties of Derivatives (9월 23일 강의)
## 1. 미분가능성과 연속성의 관계 (Differentiability vs Continuity)

> [!question] "함수가 $x = a$에서 연속이면, 무조건 미분가능(differentiable)할까?"
> $\rightarrow$ **아니다! (Continuity is not enough)**

### (1) 연속이지만 미분 불가능한 대표적 반례 (Example 2.2.1)
* 함수: 절댓값 함수 $f(x) = |x|$
* $x = 0$에서의 연속성과 미분가능성:
  * 그래프가 끊어지지 않았으므로 $x = 0$에서 연속입니다.
  * 하지만 $0$에서의 미분계수를 극한 정의로 계산해 보면:
    $$f'(0) = \lim_{h \to 0} \frac{|0 + h| - |0|}{h} = \lim_{h \to 0} \frac{|h|}{h}$$
  * 우극한($h > 0$)은 $1$, 좌극한($h < 0$)은 $-1$로 일방극한(One-sided limits)이 불일치하므로 **$f'(0)$은 존재하지 않습니다**.
* **결론 (Remark 2.2.2)**: 연속성 자체만으로는 어떤 점에서 미분가능함을 보장하기에 부족합니다.

---

### (2) 미분가능하면 연속이다 (Theorem 2.2.3: Differentiability Implies Continuity) ⭐
하지만 역방향은 참입니다. 함수 $f(x)$가 $x = a$에서 **미분가능(differentiable)**하다면, $f(x)$는 반드시 $x = a$에서 **연속(continuous)**입니다.

> [!note] 증명 아이디어 (Proof)
> * $x \ne a$일 때 식을 변형:
>   $$f(x) - f(a) = \frac{f(x) - f(a)}{x - a} \cdot (x - a)$$
> * 양변에 극한 $\lim_{x \to a}$를 취하면:
>   $$\lim_{x \to a} (f(x) - f(a)) = f'(a) \cdot 0 = 0$$
> * 즉, $\lim_{x \to a} f(x) = f(a)$가 되어 연속의 정의(Definition 1.3.2)를 완벽히 만족합니다.

---

## 2. 미분 불가능한 3가지 경우 (How Differentiability Fails)

한 점에서 함수의 미분가능성이 깨지는 기하학적 형태는 다음 3가지입니다 (Figure 2.5):

1. **불연속 (Discontinuous at $a$)**: 그래프가 끊어져 있거나 점프하는 경우.
2. **뾰족점/첨점 (Sharp corner)**: $y = |x|$처럼 좌우 접선의 기울기가 다르게 꺾이는 경우.
3. **수직 접선 (Vertical tangent)**: $x = a$에서 접선의 기울기가 수직으로 서서 극한값 $f'(a) = \pm\infty$로 발산하는 경우.

---

## 3. 기본 도함수 공식 (Table 2.1: Standard Derivatives)

앞서 배운 미분계수 극한 정의($\lim_{h \to 0}$)를 통해 유도된 필수 미분 공식입니다 ($c$는 상수):

* $\frac{d}{dx} (c) = 0$
* $\frac{d}{dx} (x^n) = n x^{n-1}$ (다항함수의 거듭제곱 법칙)
* $\frac{d}{dx} (e^x) = e^x$
* **$\frac{d}{dx} (\sin(x)) = \cos(x)$**
* **$\frac{d}{dx} (\cos(x)) = -\sin(x)$**

> [!info] [예제 2.2.4] $\sin(x)$의 미분 유도
> 덧셈정리 $\sin(a+h) = \sin(a)\cos(h) + \cos(a)\sin(h)$와 삼각함수의 기본 극한($\lim_{h \to 0}\frac{\sin(h)}{h} = 1$, $\lim_{h \to 0}\frac{\cos(h)-1}{h} = 0$)을 이용하여 극한식을 전개하면 유도됩니다.

---

## 4. 미분법의 기본 성질 (Differentiation Rules)

함수들을 조합(합, 곱, 몫)할 때마다 매번 극한 정의를 쓰지 않기 위한 규칙입니다.

### (1) 합과 곱의 미분법 (Proposition 2.2.6: Sum and Product Rules)
두 함수 $f, g$가 미분가능할 때:
* **합의 법칙 (Sum Rule)**:
  $$(f \pm g)'(a) = f'(a) \pm g'(a)$$
* **곱의 법칙 (Product Rule) ⭐**:
  $$(fg)'(a) = f'(a)g(a) + f(a)g'(a)$$
  *(앞 미분 뒤 그대로 + 앞 그대로 뒤 미분)*

### (2) 몫의 미분법 (Proposition 2.2.7: Quotient Rule)
$g(a) \ne 0$일 때:
* **몫의 법칙 (Quotient Rule) ⭐**:
  $$\left(\frac{f}{g}\right)'(a) = \frac{f'(a)g(a) - f(a)g'(a)}{(g(a))^2}$$
  *(분자 미분 분모 그대로 - 분자 그대로 분모 미분 / 분모 전체의 제곱)*

---

## 5. 미분법칙 활용 예제

### [예제 2.2.8] $\tan(x)$의 도함수 구하기
* $\tan(x) = \frac{\sin(x)}{\cos(x)}$ 이므로 몫의 미분법을 적용합니다.
* 분자 $f(x) = \sin(x)$, 분모 $g(x) = \cos(x)$
  $$\frac{d}{dx}(\tan(x)) = \frac{\cos(x)\cos(x) - \sin(x)(-\sin(x))}{\cos^2(x)} = \frac{\cos^2(x) + \sin^2(x)}{\cos^2(x)}$$
* $\sin^2(x) + \cos^2(x) = 1$이므로:
  $$\frac{d}{dx}(\tan(x)) = \frac{1}{\cos^2(x)} = \sec^2(x)$$

### [예제 2.2.9] 곱의 미분법과 접선의 방정식
* **문제**: $f(x) = x e^x$ 의 $x = 0$에서의 접선 방정식을 구하라.
* **풀이**:
  1. 접점 구하기: $f(0) = 0 \cdot e^0 = 0 \implies$ 지나는 점은 $(0, 0)$.
  2. 기울기 구하기 (Product Rule 적용):
     $$f'(x) = (x)' \cdot e^x + x \cdot (e^x)' = 1 \cdot e^x + x \cdot e^x = e^x(1 + x)$$
     $$m = f'(0) = e^0(1 + 0) = 1$$
  3. 접선의 방정식 완성:
     $$y - 0 = 1(x - 0) \implies y = x$$

*(강의 노트 p. 39 중간 종료 지점: "This is where we ended on September 23rd, 2026")*