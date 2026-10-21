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

# [[MATH 1X03]] 1.1 ~ 1.2 Limit Laws & Squeeze Theorem (Sept 11 lecture)

## 1. Vertical Asymptotes

> [!tip] In plain words
> - As $x$ gets closer to $0$, $\frac{1}{x}$ grows without bound (right side $+\infty$) or falls without bound (left side $-\infty$). This is called **blow-up**.
> - **Vertical asymptote**: if **either** the left-hand or right-hand limit is $\pm\infty$, the line $x = a$ is a vertical asymptote.
> - ⚠️ "$= \infty$" is only a **descriptive notation** meaning "the value grows without bound"; it does not mean $\infty$ is a limit value in the real numbers.


### (1) Divergence and Infinite Limits (Example 1.1.13: Divergence to Infinity)
* Observing the limits of $f(x) = \frac{1}{x}$ near $x = 0$:
  * Right-hand limit: as $x \to 0^+$, $f(x)$ diverges to positive infinity
    $$\lim_{x \to 0^+} \frac{1}{x} = \infty$$
  * Left-hand limit: as $x \to 0^-$, $f(x)$ diverges to negative infinity
    $$\lim_{x \to 0^-} \frac{1}{x} = -\infty$$
* This phenomenon, where the function value grows or shrinks without bound, is called "divergence / blow-up".

### (2) Definition of a Vertical Asymptote (Definition 1.1.14: Vertical Asymptote)
* If, as $x \to a$, the two-sided limit or either one-sided limit becomes $\pm\infty$:
  $$\lim_{x \to a} f(x) = \pm\infty \quad \text{or} \quad \lim_{x \to a^{\pm}} f(x) = \pm\infty$$
  then the line **$x = a$** is called a **vertical asymptote** of $f(x)$.

---

## 2. Limit Laws (1.2 Limit Laws)

> [!tip] In plain words
> - **Limit laws**: rules so that you don't have to prove every complicated limit with $\epsilon$-$\delta$; instead you **find the limits of the pieces and assemble them**.
>   - Basic building blocks: $\lim c = c$, $\lim_{x\to a} x = a$.
>   - Sum, difference, product, constant multiple: find each limit, then add, subtract or multiply them directly.
>   - Quotient: **only when the limit of the denominator is not $0$**. Roots: for an even root, the limit inside must be $>0$.
> - 🚨 **Always check the conditions**: a law may be used only "when **each limit exists**". If even one is DNE, you must not split things up (see the Squeeze Theorem example below).
> - **Idea of the sum-law proof**: allow each function an error of only $\epsilon/2$ → together they make $\epsilon$. Since both conditions (two $\delta$'s) must hold **at the same time**, take the narrower one, $\delta = \min\{\delta_f, \delta_g\}$.


> [!tip] Why we learn the limit laws
> Proving every complicated limit from the $\epsilon$-$\delta$ definition is very inefficient. With a few limits of basic functions and the algebraic rules, even limits of complicated expressions can be computed mechanically.

### (1) Limits of Basic Functions (Proposition 1.2.1: Limits of Constants and Linear Variables)
For a constant $c \in \mathbb{R}$:
1. **Limit of a constant**:
   $$\lim_{x \to a} c = c$$
2. **Limit of a linear variable**:
   $$\lim_{x \to a} x = a$$

---

### (2) Sum, Difference, Product and Constant-Multiple Laws (Proposition 1.2.2: Sum and Product Limit Laws)
When $\lim_{x \to a} f(x)$ and $\lim_{x \to a} g(x)$ **both exist** and $c \in \mathbb{R}$ is a constant:
1. **Sum/Difference Law**:
   $$\lim_{x \to a} [f(x) \pm g(x)] = \lim_{x \to a} f(x) \pm \lim_{x \to a} g(x)$$
2. **Product Law**:
   $$\lim_{x \to a} [f(x) \cdot g(x)] = \left(\lim_{x \to a} f(x)\right) \cdot \left(\lim_{x \to a} g(x)\right)$$
3. **Constant Multiple Law**:
   $$\lim_{x \to a} [c \cdot f(x)] = c \cdot \lim_{x \to a} f(x)$$

> [!note] Idea of a rigorous proof of the Sum Law
> * Assume the limits are $L = \lim_{x \to a} f(x)$ and $M = \lim_{x \to a} g(x)$.
> * Goal: find $\delta > 0$ such that $|(f(x) + g(x)) - (L + M)| < \epsilon$.
> * Group the terms and apply the **Triangle Inequality ($|A + B| \le |A| + |B|$)**:
>   $$|(f(x) + g(x)) - (L + M)| \le |f(x) - L| + |g(x) - M|$$
> * Set $\tilde{\epsilon} = \frac{\epsilon}{2}$ and find $\delta_f, \delta_g$ that make each function's error less than $\frac{\epsilon}{2}$.
> * Choose the narrower of the two radii: **$\delta = \min\{\delta_f, \delta_g\}$**
> * Then for $|x - a| < \delta$ both inequalities hold simultaneously, so the total error is less than $\frac{\epsilon}{2} + \frac{\epsilon}{2} = \epsilon$.

---

### (3) Quotient and Power Laws (Propositions 1.2.3 & 1.2.4)
* **Quotient Law**:
  It can be split only when the limit of the denominator is not $0$:
  $$\lim_{x \to a} \frac{f(x)}{g(x)} = \frac{\lim_{x \to a} f(x)}{\lim_{x \to a} g(x)} \quad \left(\text{provided } \lim_{x \to a} g(x) \ne 0\right)$$

* **Power Rule & Root Rule** ($n \in \mathbb{N}$):
  1. Power:
     $$\lim_{x \to a} [f(x)]^n = \left[\lim_{x \to a} f(x)\right]^n$$
  2. Root:
     $$\lim_{x \to a} \sqrt[n]{f(x)} = \sqrt[n]{\lim_{x \to a} f(x)}$$
     *(if $n$ is even, we need $\lim_{x \to a} f(x) > 0$)*

---

## 3. Worked Examples

> [!tip] In plain words
> - $\frac{|x|}{x}$: $-1$ on the left, $+1$ on the right → left and right differ, so **DNE**.
> - Rational-function example: the limit of the denominator is $3 \ne 0$, so the Quotient Law applies → just **substitute** to get $\frac{9}{3} = 3$.


### [Example 1.2.5] The Absolute-Value Function and Non-Existence of a Limit
* **Problem**: Decide whether $\lim_{x \to 0} \frac{|x|}{x}$ exists.
* **Solution**:
  * By the definition of absolute value, split into left and right limits:
    $$\lim_{x \to 0^-} \frac{|x|}{x} = \lim_{x \to 0^-} \frac{-x}{x} = \lim_{x \to 0^-} (-1) = -1$$
    $$\lim_{x \to 0^+} \frac{|x|}{x} = \lim_{x \to 0^+} \frac{x}{x} = \lim_{x \to 0^+} (1) = 1$$
  * The left and right limits do not agree, so by Proposition 1.1.9 the **limit does not exist (Does Not Exist, DNE)**.

### [Example 1.2.6] Computing a Rational Function's Limit by Substitution
* **Problem**: $\lim_{x \to 1} \frac{3x^2 + 7x - 1}{x^2 + 2}$
* **Solution**:
  * Since the limit of the denominator is $\lim_{x \to 1}(x^2 + 2) = 1^2 + 2 = 3 \ne 0$, the Quotient Law and the polynomial rules apply:
    $$\frac{3(1)^2 + 7(1) - 1}{1^2 + 2} = \frac{3 + 7 - 1}{1 + 2} = \frac{9}{3} = 3$$

---

## 4. The Squeeze Theorem (where Sept 11 ended)

> [!tip] In plain words
> - **Squeeze Theorem = a sandwich**: if $g_1 \le f \le g_2$ and both slices of bread head to the same value $L$, the filling $f$ has no choice but to head to $L$ too.
> - Classic example $x^2\sin(1/x)$:
>   - $\sin(1/x)$ oscillates wildly near $0$ → it has no limit, so **the Product Law cannot be used**.
>   - Still, $-1 \le \sin(1/x) \le 1$, so multiplying by $x^2$ gives $-x^2 \le x^2\sin(1/x) \le x^2$.
>   - Both ends go to $0$ → **so does the middle**.
> - 💡 **Pattern to remember**: "something that oscillates but is bounded" $\times$ "something that goes to $0$" $\Rightarrow$ $0$.


### (1) Statement (Theorem 1.2.7: Squeeze Theorem / Sandwich Theorem)
Suppose that near $x = a$ the three functions satisfy the inequality
$$g_1(x) \le f(x) \le g_2(x)$$
and the two outer bounding functions converge to $L$. Then
$$\lim_{x \to a} g_1(x) = \lim_{x \to a} g_2(x) = L$$
the limit of the squeezed function $f(x)$ in the middle is necessarily $L$ too:
$$\lim_{x \to a} f(x) = L$$

> [!abstract] Sandwich Intuition
> If the two slices of bread ($g_1, g_2$) close in on the same position ($L$), the patty ($f$) caught between them is squeezed to the same value and has no choice but to be pushed there.

---

### (2) Classic Example: The Limit of an Oscillating Function (Example 1.2.8) ⭐⭐⭐

* **Problem**: Find the following limit.
  $$\lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right)$$

* **Common misconception (why the Product Law cannot be applied)**:
  * To apply the Product Law, the limits of both factors must exist.
  * But as $x \to 0$, $\sin(1/x)$ oscillates infinitely often between $-1$ and $1$, so $\lim_{x \to 0} \sin(1/x)$ **does not exist (DNE)**. Hence splitting by the Product Law is impossible.

* **The standard solution via the Squeeze Theorem**:
  1. Boundedness of the trigonometric function: for every real $x \ne 0$,
     $$-1 \le \sin\left(\frac{1}{x}\right) \le 1$$
  2. Multiply both sides by the non-negative term $x^2 \ge 0$ (the inequality direction is preserved):
     $$-x^2 \le x^2 \sin\left(\frac{1}{x}\right) \le x^2$$
  3. Compute the limits of the two outer functions:
     $$\lim_{x \to 0} (-x^2) = 0$$
     $$\lim_{x \to 0} (x^2) = 0$$
  4. By the **Squeeze Theorem**, the middle function also converges to $0$:
     $$\lim_{x \to 0} x^2 \sin\left(\frac{1}{x}\right) = 0$$

> [!summary] Key conclusion of the Sept 11 lecture
> Even for a term that has no limit and oscillates violently, if its upper and lower bounds are bounded, multiplying by a term that converges to $0$ ($x^2$) squeezes the whole limit to $0$ (ends at lecture-note p. 16).