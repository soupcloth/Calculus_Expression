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

# [[MATH 1X03]] 3.2 Hyperbolic Functions (Sept 30 lecture)

> [!note] Reading task
> Because the midterm cost us two lectures and there was the National Day for Truth and Reconciliation holiday, the professor designated this section as one that is **not covered in lecture but read by students on their own**. It is still a good unit for practicing derivatives and inverse functions.

## 1. Hyperbolas and the Definition of the Hyperbolic Functions (Definition 3.2.1)

> [!tip] In plain words
> - Just as $(\cos\theta, \sin\theta)$ describes points on a **circle**, the functions that describe points on the **hyperbola** $x^2 - y^2 = 1$ are $(\cosh x, \sinh x)$.
> - Only the names are unfamiliar; the definitions are just **combinations of the exponentials $e^x$ and $e^{-x}$**. $\cosh$ is their average and $\sinh$ is half their difference.
> - They behave **almost exactly like** the trigonometric functions, but with one minus sign different ($\cos^2 + \sin^2 = 1$ ↔ $\cosh^2 - \sinh^2 = 1$).

### (1) The Equation of a Hyperbola
* The equation of a hyperbola with vertices $(\pm a, 0)$:
  $$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$$
* If $a = b = 1$ it is $x^2 - y^2 = 1$, with vertices $(1, 0)$ and $(-1, 0)$.
* Just as points on the unit circle $x^2 + y^2 = 1$ are parametrized by $(\cos\theta, \sin\theta)$, points on the hyperbola are parametrized by $(\cosh(x), \sinh(x))$.

### (2) Definition (Definition 3.2.1: Hyperbolic Sine and Cosine)
$$\sinh(x) = \frac{e^x - e^{-x}}{2}, \qquad \cosh(x) = \frac{e^x + e^{-x}}{2}$$

* The graph of $\cosh(x)$ lies **exactly at the average** of $\frac{e^x}{2}$ and $\frac{e^{-x}}{2}$ (Figure 3.4).

### (3) Comparison with the Trigonometric Functions (Table 3.1)

| Trigonometric | Hyperbolic |
| :--- | :--- |
| $\sin(-x) = -\sin(x)$ | $\sinh(-x) = -\sinh(x)$ |
| $\cos(-x) = \cos(x)$ | $\cosh(-x) = \cosh(x)$ |
| $\sin^2(x) + \cos^2(x) = 1$ | $\cosh^2(x) - \sinh^2(x) = 1$ |

> [!info] The key difference
> The odd/even properties are the same ($\sinh$ is odd, $\cosh$ is even). **The big change is the sign in the last identity**: the plus becomes a minus.

---

## 2. Derivatives of the Hyperbolic Functions

> [!tip] In plain words
> - Since the definitions are combinations of $e^x$, you can compute right away once you know **the derivative of $e^x$** ($e^x$) and **the derivative of $e^{-x}$** ($-e^{-x}$, by the chain rule).
> - Result: $\sinh' = \cosh$, $\cosh' = \sinh$. Unlike the trigonometric $\cos' = -\sin$, **no minus sign appears.**

### [Example 3.2.2] The Derivative of $y = \sinh(x)$
$$y' = \frac{d}{dx}\left(\frac{1}{2}e^x - \frac{1}{2}e^{-x}\right) = \frac{1}{2}e^x - \frac{1}{2}\left(e^{-x}\cdot(-1)\right) = \frac{e^x + e^{-x}}{2} = \cosh(x)$$

### [Example 3.2.3] The Derivative of $y = \cosh(x)$
$$y' = \frac{1}{2}e^x - \frac{1}{2}e^{-x} = \frac{e^x - e^{-x}}{2} = \sinh(x)$$

> [!note] Remark 3.2.4
> Like the trigonometric functions, repeated differentiation **returns to the original every two steps.**
> $$\sinh' = \cosh, \qquad \cosh' = \sinh \quad (\text{no sign flip, unlike the trigonometric case})$$

---

## 3. Inverse Hyperbolic Functions

> [!tip] In plain words
> - For an inverse function to exist, the function must be **one-to-one**.
>   - $\sinh$ is one-to-one on all of $\mathbb{R}$, so it has an inverse as is.
>   - $\cosh$ is even ($\cosh(-x) = \cosh(x)$), so it is not one-to-one on all of $\mathbb{R}$. You must **restrict to $x \ge 0$** to build an inverse.
> - The trick for finding $\sinh^{-1}$: set $e^x = t$ to get a **quadratic in $t$**, then **discard the negative root** using the fact that $t = e^x > 0$.

### [Example 3.2.5] The Inverse of $f(x) = \sinh(x)$
1. Multiply both sides of $y = \sinh(x) = \frac{e^x - e^{-x}}{2}$ by $2$: $2y = e^x - e^{-x}$.
2. Multiply both sides by $e^x$: $2y\,e^x = e^{2x} - 1$.
3. Setting $t = e^x$: $2yt = t^2 - 1$, i.e. $t^2 - 2yt - 1 = 0$.
4. Quadratic formula: $t = \frac{2y \pm \sqrt{4y^2 + 4}}{2} = y \pm \sqrt{y^2 + 1}$.
5. We need $t = e^x > 0$. But $\sqrt{y^2+1} > |y| \ge y$, so $y - \sqrt{y^2+1}$ is **always negative** → discard it.
6. Hence $e^x = y + \sqrt{y^2 + 1}$, i.e. $x = \ln\left(y + \sqrt{y^2 + 1}\right)$.
7. Renaming the variable:
   $$f^{-1}(x) = \sinh^{-1}(x) = \ln\left(x + \sqrt{x^2 + 1}\right)$$

> [!note] Remark 3.2.6
> If $y = \sinh(x)$ then $\sinh^{-1}(y) = x$.

### [Example 3.2.7] The Derivative of $g(x) = \sinh^{-1}(x)$
* This is **exactly the same technique as Example 2.4.5 (the arcsin derivative)**. If $y = \sinh^{-1}(x)$ then $\sinh(y) = x$.
* Differentiating both sides with respect to $x$ (chain rule): $\cosh(y)\cdot y' = 1 \implies y' = \frac{1}{\cosh(y)}$.
* Since $\cosh^2(y) - \sinh^2(y) = 1$ and $\cosh(y) \ge 1 > 0$, we can take the positive root with no worry about sign:
  $$\cosh(y) = \sqrt{\sinh^2(y) + 1} = \sqrt{x^2 + 1} \quad (\because \sinh(y) = x)$$
* Therefore
  $$\frac{d}{dx}\sinh^{-1}(x) = \frac{1}{\sqrt{x^2 + 1}}$$

> [!summary] Conclusion of the Sept 30 lecture (ends at lecture-note p. 59)
> * $\sinh x = \frac{e^x - e^{-x}}{2}$, $\cosh x = \frac{e^x + e^{-x}}{2}$, with the identity $\cosh^2 - \sinh^2 = 1$.
> * $\sinh' = \cosh$, $\cosh' = \sinh$.
> * $\sinh^{-1}(x) = \ln(x + \sqrt{x^2+1})$, whose derivative is $\frac{1}{\sqrt{x^2+1}}$.
