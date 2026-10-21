---
course: MATH 1X03
lecture_date: 2026-10-19
instructor: Carlos Miguel Cordoba Caycedo
topic: Approximating Area with Rectangles
tags:
  - math1x03
  - calculus
  - integration
  - riemann-sum
  - lecture-note
---

# [[MATH 1X03]] 4.1 Approximating Area with Rectangles (Oct 19 lecture)

## 1. The Area Problem and Rectangle Approximation (Intuition)

> [!tip] In plain words
> - There are formulas for the area of **shapes bounded by straight lines**, such as rectangles and triangles, but there is no formula to get the area of a **region bounded by a curve** directly.
> - The fix is the same **"approximate → take a limit"** as with derivatives. Covering the region with **thin rectangles** lets you add up the area, and making the rectangles **arbitrarily thin and numerous** makes the approximation converge to the true area.
> - The derivative was "the tangent (the limit of secants)," and the integral is "the limit of sums of rectangle areas."

* Computing the area of polygons (rectangles, triangles, and shapes built from them) is elementary geometry, but a **region bounded by a curved graph** has no straight edges at all, so there is no elementary formula to compute its area directly.
* The strategy is to **approximate**, just as for the derivative: cover the region with **thin rectangles**, whose areas we certainly know how to add, and then take the **limit as the rectangles become arbitrarily thin and numerous**.

---

## 2. Example: The Area Under $f(x) = x$

### [Example 4.1.1] The Answer from Geometry
* Let $f(x) = x$, and let $R$ be the region bounded by the graph of $f$, the $x$-axis, and the vertical line $x = 1$ ($0 \le x \le 1$). Find its area $A$.
* $R$ is a **right triangle** with base $1$ and height $f(1) = 1$, so
  $$A = \frac{1}{2}\cdot b \cdot h = \frac{1}{2}(1)(1) = \frac{1}{2}$$

> [!note] Goal
> We check whether this answer can also be obtained by **the methods of calculus** (rectangle approximation + a limit). Below, we set each rectangle's **height by the function value at its right endpoint**.

### [Example 4.1.2] Approximating with a Single Rectangle
* A single rectangle of width $1$ and height $f(1) = 1$ (the right endpoint): $R_1 = (1)(1) = 1$.

### [Example 4.1.3] Approximating with Two Rectangles of Width $\frac{1}{2}$
* The first rectangle: width $\frac12$, height $f\!\left(\frac12\right) = \frac12$. The second: width $\frac12$, height $f(1) = 1$.
  $$R_2 = \frac{1}{2}\cdot\frac{1}{2} + \frac{1}{2}\cdot 1 = \frac{1}{4} + \frac{1}{2} = \frac{3}{4}$$

> [!note] Remark 4.1.4: Overestimates
> Since $f(x) = x$ is **increasing**, the right-endpoint height $f(x_i)$ of each rectangle is **at least** $f(x)$ for every $x$ over its base. So each rectangle **entirely contains** the part of the region $R$ above its base, and $R_1, R_2$ are **overestimates** of the true area $A = \frac12$.
> Indeed $R_1 = 1 > \frac12$, $R_2 = \frac34 > \frac12$, and $R_2 < R_1$: **the approximation improves as the rectangles become thinner and more numerous.**

---

## 3. $n$ Rectangles in General: $R_n$ and Its Limit

> [!tip] In plain words
> - Increasing $n$ produces a sequence of numbers $R_1, R_2, R_3, \dots$, and **where this sequence is heading** is exactly the area.
> - General $n$: dividing $[0, 1]$ into $n$ pieces of width $\frac1n$, the $i$-th rectangle has height $f\!\left(\frac in\right) = \frac in$ and area $\frac1n\cdot\frac in = \frac{i}{n^2}$. Add these up for $i = 1, \dots, n$.
> - Using the formula $1 + 2 + \cdots + n = \frac{n(n+1)}{2}$ (proved in Section 4.2) gives $R_n = \frac12 + \frac1{2n}$, which goes to **exactly $\frac12$** as $n \to \infty$.

* Dividing $[0, 1]$ into $n$ subintervals of width $\frac{1}{n}$, the right endpoints are $\frac{1}{n}, \frac{2}{n}, \dots, \frac{n}{n} = 1$.
* For a fixed $n$, the $i$-th rectangle has width $\frac{1}{n}$ and height $f\!\left(\frac{i}{n}\right) = \frac{i}{n}$, so its area is $\left(\frac{1}{n}\right)\left(\frac{i}{n}\right) = \frac{i}{n^2}$.
* Adding all $n$ of them,
  $$R_n = \frac{1}{n^2} + \frac{2}{n^2} + \cdots + \frac{n}{n^2} = \frac{1}{n^2}\left(1 + 2 + \cdots + n\right)$$

> [!warning] Remark 4.1.5: Don't cancel the $n$ in the last term early
> If you cancel the $n$ in the last term $\frac{n}{n^2}$ **before summing**, you silently change **the number of terms** being added (not just their individual sizes).

* Using $1 + 2 + \cdots + n = \frac{n(n+1)}{2}$ (a complete proof of this identity is in Proposition 4.2.4 below),
  $$R_n = \frac{1}{n^2}\cdot\frac{n(n+1)}{2} = \frac{n+1}{2n} = \frac{1}{2} + \frac{1}{2n}$$
* Therefore
  $$\lim_{n \to \infty} R_n = \frac{1}{2}$$
  This **matches exactly the true area found by elementary geometry (Example 4.1.1)**.

> [!note] Remark 4.1.6: What about left endpoints?
> What happens if we set the rectangle heights by the **left endpoint** instead? It is worth working out by hand as an exercise. In Example 4.2.10 we carry out the analogous, more involved computation for the curved example $f(x) = x^2$ and show that **the two choices agree in the limit**.

> [!summary] Conclusion of the Oct 19 lecture
> The area under a curve is approximated by **the sum $R_n$ of rectangle areas**, and the limit as $n \to \infty$ is the area. For $f(x) = x$, $R_n = \frac12 + \frac1{2n} \to \frac12$, matching the area of the triangle. (Ends at lecture-note p. 90: "This is where we ended on October 19th, 2026")
