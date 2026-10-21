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
# [[MATH 1X03]] 2.2 Properties of Derivatives (Sept 23 lecture)
## 1. Differentiability vs. Continuity

> [!tip] In plain words
> - Keep the **direction** of the two properties straight.
>   - **Differentiable $\Rightarrow$ continuous** ✅ (true)
>   - Continuous $\Rightarrow$ differentiable ❌ (false; counterexample $|x|$: not broken at $0$, but it bends with left slope $-1$ and right slope $+1$)
> - Idea of the proof of the true direction: from $f(x)-f(a) = \frac{f(x)-f(a)}{x-a}\cdot(x-a)$, taking the limit gives $f'(a)\cdot 0 = 0$ → $\lim f(x) = f(a)$.
> - One-line summary: **differentiable is a stronger (more demanding) condition than continuous.**


> [!question] "If a function is continuous at $x = a$, is it automatically differentiable?"
> $\rightarrow$ **No! (Continuity is not enough)**

### (1) The Classic Counterexample: Continuous but Not Differentiable (Example 2.2.1)
* Function: the absolute-value function $f(x) = |x|$
* Continuity and differentiability at $x = 0$:
  * The graph is not broken, so it is continuous at $x = 0$.
  * But computing the derivative at $0$ from the limit definition:
    $$f'(0) = \lim_{h \to 0} \frac{|0 + h| - |0|}{h} = \lim_{h \to 0} \frac{|h|}{h}$$
  * The right-hand limit ($h > 0$) is $1$ and the left-hand limit ($h < 0$) is $-1$; the one-sided limits disagree, so **$f'(0)$ does not exist**.
* **Conclusion (Remark 2.2.2)**: continuity alone is not enough to guarantee differentiability at a point.

---

### (2) Differentiable Implies Continuous (Theorem 2.2.3: Differentiability Implies Continuity) ⭐
However, the reverse direction is true. If a function $f(x)$ is **differentiable** at $x = a$, then $f(x)$ is necessarily **continuous** at $x = a$.

> [!note] Idea of the proof
> * For $x \ne a$, rewrite the expression:
>   $$f(x) - f(a) = \frac{f(x) - f(a)}{x - a} \cdot (x - a)$$
> * Taking the limit $\lim_{x \to a}$ of both sides:
>   $$\lim_{x \to a} (f(x) - f(a)) = f'(a) \cdot 0 = 0$$
> * That is, $\lim_{x \to a} f(x) = f(a)$, which fully satisfies the definition of continuity (Definition 1.3.2).

---

## 2. The Three Ways Differentiability Fails

> [!tip] In plain words
> - The **three ways a function fails to be differentiable** at a point:
>   1. **Discontinuity** (broken or jumping)
>   2. **Corner / sharp point** (left and right slopes differ, e.g. $|x|$)
>   3. **Vertical tangent** (the slope diverges to $\pm\infty$)


The geometric forms in which differentiability breaks at a point are these three (Figure 2.5):

1. **Discontinuous at $a$**: the graph is broken or jumps.
2. **Sharp corner**: the left and right tangent slopes differ and the graph bends, like $y = |x|$.
3. **Vertical tangent**: at $x = a$ the tangent stands vertical and the limit $f'(a) = \pm\infty$ diverges.

---

## 3. Standard Derivative Formulas (Table 2.1: Standard Derivatives)

> [!tip] In plain words
> - **Formulas to memorize** ($c$ is a constant):
>   - $(c)' = 0$, $(x^n)' = nx^{n-1}$, $(e^x)' = e^x$
>   - $(\sin x)' = \cos x$
>   - $(\cos x)' = -\sin x$ ← **mind the minus sign!**
> - All are results derived from the $\lim_{h\to0}$ definition. The derivation of $\sin$ uses the addition formula and $\frac{\sin h}{h}\to1$, $\frac{\cos h - 1}{h}\to0$.


These are the essential derivative formulas derived from the limit definition of the derivative ($\lim_{h \to 0}$) ($c$ is a constant):

* $\frac{d}{dx} (c) = 0$
* $\frac{d}{dx} (x^n) = n x^{n-1}$ (the power rule for polynomials)
* $\frac{d}{dx} (e^x) = e^x$
* **$\frac{d}{dx} (\sin(x)) = \cos(x)$**
* **$\frac{d}{dx} (\cos(x)) = -\sin(x)$**

> [!info] [Example 2.2.4] Deriving the Derivative of $\sin(x)$
> It follows by expanding the limit expression with the addition formula $\sin(a+h) = \sin(a)\cos(h) + \cos(a)\sin(h)$ and the basic trigonometric limits ($\lim_{h \to 0}\frac{\sin(h)}{h} = 1$, $\lim_{h \to 0}\frac{\cos(h)-1}{h} = 0$).

---

## 4. Basic Rules of Differentiation

> [!tip] In plain words
> - Rules that spare you from differentiating combined functions from the definition every time.
> - **Sum/difference**: differentiate each and add/subtract. Easy.
> - **Product rule**: $(fg)' = f'g + fg'$. (derivative of the first × second as is) **+** (first as is × derivative of the second). ⚠️ It is **not** $f'g'$.
> - **Quotient rule**: $\left(\frac fg\right)' = \frac{f'g - fg'}{g^2}$. Keep the **order and the minus sign** in the numerator (derivative of numerator × denominator − numerator × derivative of denominator). Condition: $g(a) \ne 0$.


Rules so that you don't have to use the limit definition each time you combine functions (sum, product, quotient).

### (1) Sum and Product Rules (Proposition 2.2.6: Sum and Product Rules)
When two functions $f, g$ are differentiable:
* **Sum Rule**:
  $$(f \pm g)'(a) = f'(a) \pm g'(a)$$
* **Product Rule ⭐**:
  $$(fg)'(a) = f'(a)g(a) + f(a)g'(a)$$
  *(derivative of the first, second as is + first as is, derivative of the second)*

### (2) Quotient Rule (Proposition 2.2.7: Quotient Rule)
When $g(a) \ne 0$:
* **Quotient Rule ⭐**:
  $$\left(\frac{f}{g}\right)'(a) = \frac{f'(a)g(a) - f(a)g'(a)}{(g(a))^2}$$
  *(derivative of numerator × denominator as is − numerator as is × derivative of denominator, all over the denominator squared)*

---

## 5. Examples Using the Differentiation Rules

> [!tip] In plain words
> - Write $\tan x = \frac{\sin x}{\cos x}$ and use the quotient rule → the numerator becomes $\cos^2 + \sin^2 = 1$, giving $\sec^2 x$.
> - **The 3 steps for a tangent-line equation** (common to all tangent problems): ① find the point of tangency $(a, f(a))$ → ② find the slope from $f'(a)$ → ③ $y - f(a) = f'(a)(x-a)$.
>   - e.g. for $xe^x$, the product rule gives $f' = e^x(1+x)$, $f'(0) = 1$, point $(0,0)$ → $y = x$.


### [Example 2.2.8] Finding the Derivative of $\tan(x)$
* Since $\tan(x) = \frac{\sin(x)}{\cos(x)}$, apply the quotient rule.
* Numerator $f(x) = \sin(x)$, denominator $g(x) = \cos(x)$
  $$\frac{d}{dx}(\tan(x)) = \frac{\cos(x)\cos(x) - \sin(x)(-\sin(x))}{\cos^2(x)} = \frac{\cos^2(x) + \sin^2(x)}{\cos^2(x)}$$
* Since $\sin^2(x) + \cos^2(x) = 1$:
  $$\frac{d}{dx}(\tan(x)) = \frac{1}{\cos^2(x)} = \sec^2(x)$$

### [Example 2.2.9] The Product Rule and a Tangent Line Equation
* **Problem**: Find the equation of the tangent line to $f(x) = x e^x$ at $x = 0$.
* **Solution**:
  1. Find the point of tangency: $f(0) = 0 \cdot e^0 = 0 \implies$ it passes through $(0, 0)$.
  2. Find the slope (apply the Product Rule):
     $$f'(x) = (x)' \cdot e^x + x \cdot (e^x)' = 1 \cdot e^x + x \cdot e^x = e^x(1 + x)$$
     $$m = f'(0) = e^0(1 + 0) = 1$$
  3. Complete the tangent line equation:
     $$y - 0 = 1(x - 0) \implies y = x$$

*(Where lecture-note p. 39 stopped: "This is where we ended on September 23rd, 2026")*