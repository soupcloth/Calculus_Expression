---
course: MATH 1X03
instructor: Carlos Miguel Cordoba Caycedo
topic: Newton's Method, Optimization Problems (extra sections)
tags:
  - math1x03
  - calculus
  - newtons-method
  - optimization
  - lecture-note
---

# [[MATH 1X03]] 3.8 Newton's Method · 3.9 Optimization Problems (extra reading sections)

> [!note] Extra Sections
> The professor designated these two sections as **extra sections outside of class**. Students were told to read them on their own and focus on **"how to solve this problem with derivatives."**

## 1. Newton's Method (3.8 Newton's Method)

> [!tip] In plain words
> - When the equation $f(x) = 0$ you want to solve has **no closed-form solution**, the IVT only tells you "a root **exists** in this interval." Newton's method is the way to **narrow down the root numerically**.
> - Idea: start from any point $x_0$ near the root, ① draw the **tangent line** at that point, ② take the **point where the tangent meets the $x$-axis** as the new estimate $x_1$, ③ repeat. Near the root the curve is almost the same as its tangent, so the root of the tangent gets closer and closer to the actual root.
> - Recurrence: $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$.
> - ⚠️ **It does not always work.** Depending on the starting point it may go to a different root; if $f'(x_n) = 0$ it stops because the denominator is $0$; or it may not converge at all (see the examples below).

### (1) Definition and Recurrence (Definition 3.8.1)
* For a differentiable $f$ and a root we want ($f(a) = 0$), start from an initial guess $x_0$. At $x_n$, follow the **tangent line at $(x_n, f(x_n))$ down to where it meets the $x$-axis** and call that point $x_{n+1}$.
* The tangent line at $x_0$ is $y - f(x_0) = f'(x_0)(x - x_0)$. Since it passes through $(x_1, 0)$,
  $$0 - f(x_0) = f'(x_0)(x_1 - x_0) \implies x_1 = x_0 - \frac{f(x_0)}{f'(x_0)}$$
* Repeating the same computation from $x_1$ gives the general recurrence:
  $$\boxed{x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}}$$

> [!note] Remark 3.8.2: Is it always a good method?
> Not unconditionally. The four examples below (3.8.3–3.8.6) show in turn that: **depending on the starting point it finds one of two different roots**, **the number of iterations needed depends heavily on $x_0$**, **if some $x_n$ has $f'(x_n) = 0$ it fails completely**, and **it may not converge at all**.

### [Example 3.8.3] More Than One Root: $f(x) = x^3 - e^x + \sin(x)$
* Show that there are **at least two roots**.
* $f(0) = 0 - 1 + 0 = -1 < 0$, $f(\pi) = \pi^3 - e^\pi + 0 \approx 31.01 - 23.14 = 7.86 > 0$, $f(2\pi) = 8\pi^3 - e^{2\pi} \approx 248.05 - 535.49 = -287.44 < 0$.
* $f$ is continuous and changes sign on $[0, \pi]$, so by the IVT there is a root in $(0, \pi)$; it also changes sign on $[\pi, 2\pi]$, so there is another root in $(\pi, 2\pi)$.
* Newton's method converges to a different one of the two roots depending on **which interval you pick $x_0$ from**.

### [Example 3.8.4] Locating a Root of $g(x) = x^3 - x - 1$
* $g(0) = -1 < 0$, $g(2) = 5 > 0$ → by the IVT there is a root in $(0, 2)$.
* **The number of iterations Newton's method needs to reach a desired accuracy depends heavily on how close $x_0$ is to the root.**

### [Example 3.8.5] Failure Case 1: $h(x) = x^3 - 3x + 6$, $x_0 = -3$
* $h(0) = 6 > 0$, $h(-3) = -27 + 9 + 6 = -12 < 0$ → by the IVT there is a root in $(-3, 0)$.
* But $h'(x) = 3x^2 - 3 = 3(x-1)(x+1)$ is $0$ at $x = \pm 1$.
* If some $x_n$ lands exactly on $1$ or $-1$, the denominator of the recurrence $x_{n+1} = x_n - h(x_n)/h'(x_n)$ becomes $0$ and **the method breaks down.** Since $x_0 = -3$ has $x = -1$ on the same side as the root, this danger is real.

### [Example 3.8.6] Failure Case 2 (Does Not Converge): $p(x) = \sqrt[3]{x}$
* The only root is $x = 0$. Show that **Newton's method does not converge from any $x_0 \ne 0$**.
* Since $p(x) = x^{1/3}$ and $p'(x) = \frac{1}{3}x^{-2/3}$,
  $$\frac{p(x_n)}{p'(x_n)} = \frac{x_n^{1/3}}{\frac{1}{3}x_n^{-2/3}} = 3x_n^{1/3 + 2/3} = 3x_n$$
* The recurrence is $x_{n+1} = x_n - 3x_n = -2x_n$. Hence $x_n = (-2)^n x_0$.
* Since $|-2| > 1$, $|x_n| = 2^n|x_0| \to \infty$. **Far from approaching the root, the iterates keep moving away, alternating sign.**

> [!note] Remark 3.8.7: When to Stop
> Without a computer you need a **concrete stopping rule**. If you want $m$-digit accuracy, stop **when two consecutive iterates $x_n$ and $x_{n+1}$ first agree in their first $m$ digits**.

### [Example 3.8.8] Approximating $\sqrt{2}$ to 3-Digit Accuracy with Newton's Method ($x_0 = 1$)
* $\sqrt{2}$ is a root of $x^2 = 2$, i.e. of $f(x) = x^2 - 2$ ($f'(x) = 2x$). The recurrence:
  $$x_{n+1} = x_n - \frac{x_n^2 - 2}{2x_n}$$
* Starting from $x_0 = 1$:
  * $x_1 = 1 - \frac{1 - 2}{2} = 1.5$
  * $x_2 = 1.5 - \frac{1.5^2 - 2}{3} \approx 1.41667$
  * $x_3 \approx 1.414216$
  * $x_4 \approx 1.414214$
* Since $x_3$ and $x_4$ agree in the first 3 digits (1.414…), stop: $\sqrt{2} \approx 1.41421$.
* (The professor's notes write $x_2$ as $1.416$, shortening the decimals, but the final value is the same.)

---

## 2. Optimization Problems (3.9 Optimization Problems)

> [!tip] In plain words
> - An optimization problem = **"find the value that makes some quantity as large (or as small) as possible."** 80% of the solution is **setting up the equation**; once you write it as a function $f(x)$ of one variable, the rest is the **finding of extrema** you learned in 3.1–3.5.
> - **The 3-step procedure**:
>   1. **Draw a picture** and name the quantities.
>   2. Write the quantity to optimize as a **function $f(x)$ of one variable** (eliminate the other variables using the given **constraint**).
>   3. Find the **extremum** of $f(x)$ with the first or second derivative test (find critical numbers → classify). Also write down the **allowed range of $x$ (e.g. $0 < x < 300$)**.

### [Example 3.9.1] A Trapezoidal Fence by the River
* **Problem**: With $1200$ ft of fencing, enclose a **trapezoidal field** along a river (no fence is needed on the river side). What is the **largest area** you can enclose?
* **Setup (Figure 3.14)**: a rectangle (height $x$, width $y$) topped by a triangle (height $2x$, base $y$). The full height of the left side is $3x$, the height of the right side is $x$, and the width is $y$.
* **Area**: rectangle $A_\square = xy$, triangle $A_\triangle = \frac{1}{2}(2x)(y) = xy$, so
  $$A = xy + xy = 2xy$$
* **Constraint**: the fence covers the left ($3x$) + right ($x$) + bottom ($y$), so
  $$1200 = 3x + x + y = 4x + y \implies y = 1200 - 4x$$
  Since $y > 0$ we need $0 < x < 300$.
* **One-variable function**: $A(x) = 2x(1200 - 4x) = 2400x - 8x^2$.
* **Extremum**: $A'(x) = 2400 - 16x = 0 \implies x = 150$. Since $A''(x) = -16 < 0$, by the second derivative test it is a **maximum** (the only critical number, hence the absolute maximum on $(0, 300)$).
* If $x = 150$ then $y = 1200 - 600 = 600$, and the maximum area is
  $$A(150) = 2(150)(600) = 180{,}000 \text{ ft}^2$$

### [Example 3.9.2] The Point on the Curve $y = \sqrt{x}$ Closest to $(3, 0)$
* A point on the curve is $(x, \sqrt{x})$ ($x \ge 0$). The **squared distance** to $(3, 0)$ is
  $$d^2 = (x - 3)^2 + (\sqrt{x})^2 = (x-3)^2 + x$$
* **Why minimize $d^2$ instead of $d$?** Because $t \mapsto \sqrt{t}$ is increasing, $d$ and $d^2$ are **minimized at the same $x$**, and $d^2$ is much easier to differentiate (the square root disappears).
* $f(x) = (x-3)^2 + x$. $f'(x) = 2(x-3) + 1 = 2x - 5 = 0 \implies x = \frac{5}{2}$. Since $f''(x) = 2 > 0$ it is a **minimum**.
* So the closest point is $\left(\dfrac{5}{2}, \sqrt{\dfrac{5}{2}}\right)$.

### [Example 3.9.3] The Rectangle of Largest Area Inscribed in a Circle
* Let $b$ and $h$ be the base and height of a rectangle inscribed in a circle of radius $r$. Since the diagonal is a **diameter** of the circle, by the Pythagorean theorem
  $$(2r)^2 = b^2 + h^2 \implies b = \sqrt{4r^2 - h^2}$$
* Area: $A(h) = bh = h\sqrt{4r^2 - h^2}$.
* Product rule and chain rule:
  $$A'(h) = \sqrt{4r^2 - h^2} + h\cdot\frac{-2h}{2\sqrt{4r^2 - h^2}} = \sqrt{4r^2 - h^2} - \frac{h^2}{\sqrt{4r^2 - h^2}}$$
* From $A'(h) = 0$, multiplying both sides by $\sqrt{4r^2 - h^2}$ gives $(4r^2 - h^2) - h^2 = 0 \implies h^2 = 2r^2 \implies h = \sqrt{2}\,r$.
* Then $b^2 = 4r^2 - 2r^2 = 2r^2$, $b = \sqrt{2}\,r$. Since $b = h$, the rectangle of largest area is a **square** (side $\sqrt{2}\,r$).

> [!note] Note
> The professor's notes skip the second-derivative check that $h = \sqrt{2}\,r$ is a **maximum**. Check it yourself (exercise: the sign of $A''$, or use the fact that $A = 0$ at $h = 0$ and $h = 2r$).

> [!summary] Summary
> * **Newton's method**: $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$. It approximates a root by the root of the tangent line, and **can fail** if $f'(x_n) = 0$ or depending on the shape of the function.
> * **Optimization**: picture → one-variable function → find critical numbers and classify. Setting up the equation is the key.
