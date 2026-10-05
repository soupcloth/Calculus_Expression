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

> [!tip] 쉽게 풀어보기
> - 두 성질의 **방향**을 구분하세요.
>   - **미분가능 $\Rightarrow$ 연속** ✅ (참)
>   - 연속 $\Rightarrow$ 미분가능 ❌ (거짓, 반례 $|x|$: $0$ 에서 안 끊겼지만 좌기울기 $-1$, 우기울기 $+1$ 로 꺾임)
> - 참인 방향의 증명 아이디어: $f(x)-f(a) = \frac{f(x)-f(a)}{x-a}\cdot(x-a)$ 에서 극한을 잡으면 $f'(a)\cdot 0 = 0$ → $\lim f(x) = f(a)$.
> - 한 줄 요약: **미분가능은 연속보다 더 강한(까다로운) 조건**입니다.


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

> [!tip] 쉽게 풀어보기
> - 한 점에서 **미분이 안 되는 세 가지 경우**:
>   1. **불연속** (끊겨 있거나 점프)
>   2. **뾰족점/꺾임** (좌우 기울기가 다름, 예: $|x|$)
>   3. **수직 접선** (기울기가 $\pm\infty$ 로 발산)


한 점에서 함수의 미분가능성이 깨지는 기하학적 형태는 다음 3가지입니다 (Figure 2.5):

1. **불연속 (Discontinuous at $a$)**: 그래프가 끊어져 있거나 점프하는 경우.
2. **뾰족점/첨점 (Sharp corner)**: $y = |x|$처럼 좌우 접선의 기울기가 다르게 꺾이는 경우.
3. **수직 접선 (Vertical tangent)**: $x = a$에서 접선의 기울기가 수직으로 서서 극한값 $f'(a) = \pm\infty$로 발산하는 경우.

---

## 3. 기본 도함수 공식 (Table 2.1: Standard Derivatives)

> [!tip] 쉽게 풀어보기
> - **외워야 하는 공식** ($c$ 는 상수):
>   - $(c)' = 0$, $(x^n)' = nx^{n-1}$, $(e^x)' = e^x$
>   - $(\sin x)' = \cos x$
>   - $(\cos x)' = -\sin x$ ← **마이너스 부호 주의!**
> - 모두 $\lim_{h\to0}$ 정의에서 유도된 결과입니다. $\sin$ 의 유도에는 덧셈정리와 $\frac{\sin h}{h}\to1$, $\frac{\cos h - 1}{h}\to0$ 를 씁니다.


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

> [!tip] 쉽게 풀어보기
> - 조합된 함수를 매번 정의로 미분하지 않게 해 주는 규칙입니다.
> - **합·차**: 각자 미분해서 더하고/빼면 끝. 쉬워요.
> - **곱의 법칙**: $(fg)' = f'g + fg'$. 앞 미분 × 뒤 그대로 **+** 앞 그대로 × 뒤 미분. ⚠️ $f'g'$ 가 **아닙니다**.
> - **몫의 법칙**: $\left(\frac fg\right)' = \frac{f'g - fg'}{g^2}$. 분자의 **순서와 마이너스**를 지키세요 (미분한 분자 × 분모 − 분자 × 미분한 분모). 조건 $g(a) \ne 0$.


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

> [!tip] 쉽게 풀어보기
> - $\tan x = \frac{\sin x}{\cos x}$ 로 보고 몫의 법칙 → 분자가 $\cos^2 + \sin^2 = 1$ 이 되어 $\sec^2 x$.
> - **접선 방정식 3단계** (모든 접선 문제 공통): ① 접점 $(a, f(a))$ 구하기 → ② $f'(a)$ 로 기울기 구하기 → ③ $y - f(a) = f'(a)(x-a)$.
>   - 예: $xe^x$ 는 곱의 법칙으로 $f' = e^x(1+x)$, $f'(0) = 1$, 접점 $(0,0)$ → $y = x$.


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