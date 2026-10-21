---
course: MATH 1X03
lecture_date: 2026-10-23
instructor: Carlos Miguel Cordoba Caycedo
topic: The Definite Integral, Signed Area, Properties of the Definite Integral
tags:
  - math1x03
  - calculus
  - integration
  - definite-integral
  - lecture-note
---

# [[MATH 1X03]] 4.3 The Definite Integral (Oct 23 lecture)

## 1. Definition of the Definite Integral (Definition 4.3.1)

> [!tip] In plain words
> - **The definite integral is the limit of Riemann sums.** It is the same as the area definition of Section 4.2, except that now $f$ is **allowed to be negative**.
> - If the limit exists and does not depend on the choice of sample points, $f$ is **integrable** on $[a, b]$.
> - Which functions are integrable? A function that is **continuous**, or whose discontinuities are only **finitely many jumps**, will do (the Integrability Theorem). The proof needs uniform continuity and is beyond this course.

> [!abstract] Definition 4.3.1 (Definite Integral)
> Let $f(x)$ be a function on $[a, b]$ (not necessarily nonnegative), and divide $[a, b]$ into $n$ subintervals of equal width with sample points $x_i^*$ as in Definition 4.2.8. The **definite integral** of $f$ from $a$ to $b$ is
> $$\int_a^b f(x)\,dx = \lim_{n \to \infty}\left(\sum_{i=1}^{n} f(x_i^*)\,\Delta x\right)$$
> (provided this limit exists and does not depend on the choice of $x_i^*$). When this limit exists, we say $f$ is **integrable** on $[a, b]$.

> [!info] Theorem 4.3.2 (Integrability Theorem)
> If $f$ is **continuous** on $[a, b]$, or has **only finitely many jump discontinuities** on $[a, b]$, then $f$ is integrable on $[a, b]$.

> [!note] Remark 4.3.3
> The proof of this theorem requires a careful treatment of **uniform continuity** and is beyond the scope of this course.

---

## 2. Signed Area

> [!tip] In plain words
> - Where $f$ is **above** the $x$-axis the area is **added (+)**, and where it is **below** the area is **subtracted (−)**. So the definite integral is not "area" but **signed area**.
> - $\int_a^b f\,dx = A_+ - A_-$ ($A_+$: the area where $f \ge 0$, $A_-$: the area where $f \le 0$, both positive).
> - If a graph is given, you can compute it from the areas of **basic shapes such as triangles and quarter-circles**.

> [!note] Remark 4.3.4 (Signed Area)
> Definition 4.3.1 **does not require** $f(x) \ge 0$. If $f$ changes sign on $[a, b]$, the definite integral computes a **signed area**:
> $$\int_a^b f(x)\,dx = A_+ - A_-$$
> Here $A_+$ is the area of the part of the region between the graph and the $x$-axis where $f(x) \ge 0$, and $A_-$ is the area of the part where $f(x) \le 0$.

### [Example 4.3.5] Finding a Definite Integral from a Graph
* Let $f(x)$ be the graph in Figure 4.9 (a line segment on $[0, \frac12]$ and a quarter-circle arc on $[\frac12, 1]$). Find $\int_0^1 f(x)\,dx$.
* By Remark 4.3.4, $\int_0^1 f(x)\,dx = A_+ - A_-$.
* The region contributing to $A_+$ is a **right triangle** with base $\frac12$ and height $2$, so
  $$A_+ = \frac{bh}{2} = \frac{\left(\frac12\right)(2)}{2} = \frac12.$$
* The region contributing to $A_-$ is **exactly one quarter** of a disk of radius $r = \frac12$, so
  $$A_- = \frac14\pi r^2 = \frac14\pi\left(\frac12\right)^2 = \frac{\pi}{16}.$$
* Therefore
  $$\int_0^1 f(x)\,dx = \frac12 - \frac{\pi}{16}.$$

> [!note] Remark 4.3.6 (Choosing Sample Points)
> Besides right and left endpoints, another common choice is the **midpoint rule**: $x_i^* = \frac{x_{i-1} + x_i}{2}$, the **midpoint** of each subinterval.

---

## 3. Properties of the Definite Integral (Proposition 4.3.7)

> [!tip] In plain words
> - Read the five properties **intuitively** first.
>   1. **Reversed direction**: flipping the interval changes the sign.
>   2. **Empty interval**: if the width is $0$, so is the area.
>   3. **Integral of a constant**: the area $c(b-a)$ of a rectangle of height $c$ and width $b-a$.
>   4. **Splitting the interval**: splitting at an intermediate point $c$ and adding gives the whole.
>   5. **Comparison**: if $g \le f$, the integral of $g$ is the smaller or equal one. In particular, if $m \le f \le M$ then $m(b-a) \le \int_a^b f \le M(b-a)$: a way of **bounding the integral from above and below by rectangles**.

> [!info] Proposition 4.3.7 (Properties of the Definite Integral)
> Let $f, g$ be integrable on the relevant intervals below, and let $c, m, M \in \mathbb{R}$.
> 1. **Anti-symmetry**: $\displaystyle\int_a^b f(x)\,dx = -\int_b^a f(x)\,dx$.
> 2. **Empty interval**: $\displaystyle\int_a^a f(x)\,dx = 0$.
> 3. **Constant integral**: $\displaystyle\int_a^b c\,dx = c(b-a)$.
> 4. **Combining intervals**: if $a < c < b$, then $\displaystyle\int_a^c f(x)\,dx + \int_c^b f(x)\,dx = \int_a^b f(x)\,dx$.
> 5. **Comparison**: if $g(x) \le f(x)$ for all $x \in [a, b]$, then $\displaystyle\int_a^b g(x)\,dx \le \int_a^b f(x)\,dx$. In particular, if $m \le f(x) \le M$ for all $x \in [a, b]$, then
>    $$m(b-a) \le \int_a^b f(x)\,dx \le M(b-a).$$

* **Proof (2)**: If $a = b$, every subinterval has width $\Delta x = \frac{b-a}{n} = 0$, so **every Riemann sum is $0$ regardless of $n$**, and the limit is $0$.
* **Proof (3)**: Every Riemann sum for the constant function $f(x) = c$ is
  $$\sum_{i=1}^{n} c\cdot\Delta x = c\cdot n\cdot\Delta x = c\cdot n\cdot\frac{b-a}{n} = c(b-a),$$
  independent of $n$, so the limit — and hence the integral — equals $c(b-a)$.
* **Proof (5)**: If $g(x) \le f(x)$ for every $x \in [a, b]$, then for every choice of sample points and every $n$, $g(x_i^*) \le f(x_i^*)$, so, since $\Delta x > 0$,
  $$\sum_{i=1}^{n} g(x_i^*)\,\Delta x \le \sum_{i=1}^{n} f(x_i^*)\,\Delta x.$$
  Taking $n \to \infty$ preserves this (non-strict) inequality, giving $\int_a^b g\,dx \le \int_a^b f\,dx$. Applying this comparison with $g$, $f$ replaced by the constant functions $m$, $M$ and using (3),
  $$m(b-a) = \int_a^b m\,dx \le \int_a^b f(x)\,dx \le \int_a^b M\,dx = M(b-a).$$
* Parts (1) and (4) are proved by a direct (if more technical) manipulation of the Riemann sum definition.

### [Example 4.3.8] Using Combining Intervals
* Suppose $\displaystyle\int_0^2 f(x)\,dx = \pi$ and $\displaystyle\int_{1/2}^2 f(x)\,dx = 1$. Find $\displaystyle\int_0^{1/2} f(x)\,dx$.
* Since $[0, 2] = [0, \frac12] \cup [\frac12, 2]$, the Combining Intervals property (4) gives
  $$\pi = \int_0^2 f(x)\,dx = \int_0^{1/2} f(x)\,dx + \int_{1/2}^2 f(x)\,dx = \int_0^{1/2} f(x)\,dx + 1.$$
* Therefore
  $$\int_0^{1/2} f(x)\,dx = \pi - 1.$$

> [!note] Remark 4.3.9 (Dummy Variable)
> As the notation suggests, $\int_a^b f(x)\,dx$ **does not depend on the name of the integration variable**:
> $$\int_a^b f(x)\,dx = \int_a^b f(t)\,dt = \int_a^b f(u)\,du.$$
> Here $x$ is a **"dummy" variable**, exactly like the index $i$ in $\sum_{i=m}^{n} a_i$.

### [Example 4.3.10] Bounding an Integral with the Comparison Property
* **Problem**: Use the Comparison property to find bounds on $\displaystyle\int_0^1 e^{-x^2}\,dx$.
* By the Comparison property (Proposition 4.3.7 (5)), it suffices to find $m$, $M$ with $m \le e^{-x^2} \le M$ for every $x \in [0, 1]$ ($m = \min\{e^{-x^2} : x \in [0, 1]\}$, $M = \max\{e^{-x^2} : x \in [0, 1]\}$).
* Let $h(x) = e^{-x^2}$. By the chain rule, $h'(x) = e^{-x^2}\cdot(-2x) = -2xe^{-x^2}$.
* Since $e^{-x^2} > 0$, $h'(x) = 0$ only at $x = 0$, and $h'(x) < 0$ for $x > 0$. So by the Monotonicity Theorem (Proposition 3.4.1), $h$ is **decreasing** on $[0, 1]$.
* In particular, on $[0, 1]$ the maximum occurs at the **left endpoint** and the minimum at the **right endpoint** (Figure 4.10):
  $$M = h(0) = e^{-0^2} = e^0 = 1, \qquad m = h(1) = e^{-1^2} = e^{-1} = \frac1e.$$
* By the Comparison property,
  $$\frac1e(1 - 0) \le \int_0^1 e^{-x^2}\,dx \le 1\cdot(1 - 0), \quad \text{i.e.} \quad \frac1e \le \int_0^1 e^{-x^2}\,dx \le 1.$$

> [!tip] In plain words
> $e^{-x^2}$ has no antiderivative in elementary functions, so its exact value is hard to find, but since it is a **decreasing function** you can squeeze it from above and below by "largest value × width" and "smallest value × width" and pin down the range with certainty.

### [Example 4.3.11] Expressing a Limit as a Definite Integral
* **Problem**: Express $\displaystyle\lim_{n \to \infty}\left(\sum_{i=1}^{n}\frac{e^{x_i}}{1 + x_i}\,\Delta x\right)$ on $[0, 1]$ as a definite integral.
* This is exactly the form of Definition 4.3.1, with the sample points $x_i^*$ taken to be the **right endpoints $x_i$** and $f(x) = \frac{e^x}{1 + x}$. Therefore
  $$\lim_{n \to \infty}\left(\sum_{i=1}^{n}\frac{e^{x_i}}{1 + x_i}\,\Delta x\right) = \int_0^1\frac{e^x}{1 + x}\,dx.$$

> [!tip] In plain words
> When you see the shape **"add (function value) × $\Delta x$ and let $n \to \infty$,"** read it as a definite integral: the function is $f(x_i)$ with $x_i$ replaced by $x$, and the interval is the range over which $x_i$ moves.

> [!summary] Conclusion of the Oct 23 lecture
> The definite integral $\int_a^b f\,dx$ is defined as a limit of Riemann sums, need not have $f \ge 0$, and gives the **signed area** $A_+ - A_-$. It is integrable when continuous (or with finitely many jumps), and the five properties — **anti-symmetry, empty interval, constant, combining intervals, comparison** — are used to compute integrals or bound them. (Ends at lecture-note p. 101: "This is where we ended on October 23rd, 2026")
