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
# [[MATH 1X03]] 2.3 One-Sided Derivatives and the Chain Rule (Sept 25 lecture)
## 1. Left-Hand and Right-Hand Derivatives (One-Sided Derivatives)

> [!tip] In plain words
> - At a point where the rule changes (the seam of a piecewise function), compute the left slope and the right slope **separately**: the left-hand derivative $f'_-$ and the right-hand derivative $f'_+$.
> - **Condition for differentiability**: both must exist and be **equal** (the same logic as "left = right" for limits).
> - Example: at $x=0$ both left and right are $2$ → joined smoothly, so **differentiable**. At $x=2$ the left is $-2$ and the right is $-1$ → a corner, **not differentiable**.


When a function's rule changes at a particular point, as with a piecewise function, the tangent slope can differ by direction. To check this we define one-sided derivatives.

### (1) Definition (Definition 2.3.2)
For a function $f(x)$, the **left-hand derivative** and **right-hand derivative** at $x = a$ are as follows.
* **Left-hand derivative**: $f'_-(a) = \lim_{h \to 0^-} \frac{f(a+h) - f(a)}{h}$
* **Right-hand derivative**: $f'_+(a) = \lim_{h \to 0^+} \frac{f(a+h) - f(a)}{h}$

### (2) Testing Differentiability (Remark 2.3.3)
Just as with the existence condition for limits, **for a function $f$ to be differentiable at $x = a$, both the left-hand and right-hand derivatives must exist and be equal.**

> [!example] [Example 2.3.1] Differentiability of a Piecewise Function
> $$g(x) = \begin{cases} 2x, & x \le 0 \\ 2x - x^2, & 0 < x < 2 \\ 2 - x, & x \ge 2 \end{cases}$$
> * **Check at $x = 0$**: 
>   The left-hand derivative is $2$ and the right-hand derivative is $\lim_{h \to 0^+} (2 - h) = 2$; they agree. Hence $g'(0) = 2$, so it is **differentiable**. (Joined smoothly.)
> * **Check at $x = 2$**:
>   The left-hand derivative is $-2$ and the right-hand derivative is $-1$; they differ. Hence $g'(2)$ does not exist and it is **not differentiable**. (A sharp corner appears in the graph.)

---

## 2. The Derivative of a Composition (The Chain Rule)

> [!tip] In plain words
> - **Chain rule**: $\frac{d}{dx}\,g(f(x)) = g'(f(x)) \cdot f'(x)$ → **outer derivative × inner derivative**.
>   1. Differentiate the outer function but **leave the inside as is**.
>   2. **Multiply** by the derivative of the inner function.
> - Example: $e^{\sin x}$ → the outer $e^{(\cdot)}$ stays $e^{\sin x}$, the inner $\sin x$ differentiates to $\cos x$ → $e^{\sin x}\cos x$.
> - The tangent-line problem then follows the same 3 steps as Lecture 7: point $(0,1)$, slope $1$ → $y = x + 1$.


The earlier sum, product and quotient rules alone cannot differentiate a composition of the form $g(f(x))$. The key formula that solves this is the Chain Rule.

### (1) The Chain Rule Formula (Proposition 2.3.4)
When $f$ is differentiable at $x = a$ and $g$ is differentiable at $x = f(a)$, the composition $g(f(x))$ is differentiable at $x = a$ and its derivative is as follows.
$$\frac{d}{dx} (g(f(x)))\Big|_{x=a} = g'(f(a)) \cdot f'(a)$$
*(outer derivative $\times$ inner derivative)*

### (2) Using the Chain Rule (Example 2.3.6)
* **Problem**: Find the equation of the tangent line to $f(x) = e^{\sin(x)}$ at $x = 0$.
* **Solution**:
  1. **Point of tangency**: $f(0) = e^{\sin(0)} = e^0 = 1 \implies (0, 1)$
  2. **Slope (Chain Rule)**: outer function $e^x$, inner function $\sin(x)$
     $$f'(x) = (e^{\sin(x)})' = e^{\sin(x)} \cdot \cos(x)$$
     $$m = f'(0) = e^{\sin(0)} \cdot \cos(0) = 1 \cdot 1 = 1$$
  3. **Tangent line equation**: $y - 1 = 1(x - 0) \implies y = x + 1$

---

## 3. The Derivative of an Inverse Function

> [!tip] In plain words
> - **Idea**: differentiate both sides of $f(f^{-1}(x)) = x$. The left side, by the chain rule, is $f'(f^{-1}(x)) \cdot (f^{-1})'(x)$; the right side is $1$. Solving gives $(f^{-1})'(x) = \frac{1}{f'(f^{-1}(x))}$.
> - **Derivative of $\ln x$**: $\ln$ is the inverse of $e^x$. Since $f' = e^x$, we get $\frac{1}{e^{\ln x}} = \frac1x$.
> - Usable only when the denominator $f'(\cdot)$ is not $0$.


If you know the derivative of the original function $f(x)$, you can also easily find the derivative of its inverse $f^{-1}(x)$ using the chain rule.

### (1) Formula and Idea of the Proof (Proposition 2.3.7)
* **Formula**: 
  $$(f^{-1})'(x) = \frac{1}{f'(f^{-1}(x))}$$
  (provided the denominator is not $0$)
* **Proof**:
  By the definition of the inverse, $f(f^{-1}(x)) = x$ holds. Differentiating both sides with respect to $x$ and applying the chain rule gives:
  $$f'(f^{-1}(x)) \cdot (f^{-1})'(x) = 1$$
  Solving for $(f^{-1})'(x)$ gives the formula.

### (2) The Derivative of the Natural Logarithm (Example 2.3.8)
* **Problem**: Find the derivative of $\ln(x)$.
* **Solution**:
  $\ln(x)$ is the inverse of the exponential function $f(x) = e^x$. Since $f'(x) = e^x$, substitute into the inverse-derivative formula.
  $$\frac{d}{dx}(\ln(x)) = \frac{1}{f'(\ln(x))} = \frac{1}{e^{\ln(x)}} = \frac{1}{x}$$
  *(This formally proves that the derivative of $\ln(x)$ is $1/x$.)*

*(Where lecture-note p. 43 stopped: "This is where we ended on September 25th, 2026")*