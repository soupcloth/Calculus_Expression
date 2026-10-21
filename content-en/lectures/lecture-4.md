---
course: MATH 1X03
lecture_date: 2026-09-16
instructor: Carlos Miguel Cordoba Caycedo
topic: Types of Discontinuity, Intermediate Value Theorem (IVT)
tags:
  - math1x03
  - calculus
  - continuity
  - discontinuity
  - IVT
  - lecture-note
---

# [[MATH 1X03]] 1.3 ~ 1.4 Discontinuity & Intermediate Value Theorem (Sept 16 lecture)

## 1. Definition and Classification of Discontinuities

> [!tip] In plain words
> - Discontinuous points are sorted into **three kinds** by their shape. Order of checks: **compute the left and right limits → do they exist? are they equal? → do they equal the function value?**
>   - **Removable**: the limit $L$ exists but $f(a) \ne L$ (or $f(a)$ is missing). Only **one point** is out of place → fixing the value at that point to $L$ makes it continuous.
>   - **Jump**: the left and right limits **both exist but differ**. A sudden break like a step.
>   - **Essential**: **at least one** of the left and right limits **does not exist** (blows up to infinity or oscillates).


### (1) Definition of Discontinuity (Definition 1.3.13: Discontinuous at a Point)
* When a function $f(x)$ is not continuous at $x = a$ (that is, it fails $\lim_{x \to a} f(x) = f(a)$), the function $f(x)$ is said to be **discontinuous at $x = a$**.
* Discontinuities arise for various reasons — a missing limit, a missing function value, or a mismatch between the two sides — so we classify them into 3 types by form.

---

### (2) The Three Types of Discontinuity (Definition 1.3.14: Types of Discontinuity) ⭐

| Type of discontinuity | Mathematical criterion | Intuitive geometric shape |
| :--- | :--- | :--- |
| **Removable discontinuity** | $\lim_{x \to a} f(x) = L$ (the limit exists) but $L \ne f(a)$ | The graph line itself is connected, but a single point is punched out (a hole) or a point is plotted at a different position |
| **Jump discontinuity** | The left and right limits both exist but differ:<br>$\lim_{x \to a^+} f(x) \ne \lim_{x \to a^-} f(x)$ | The left and right graphs break off at different heights and jump like a step |
| **Essential discontinuity** | **At least one** of the left and right limits **does not exist** | The function blows up to infinity (blow-up / asymptote) or oscillates so violently that it does not converge |

*(Where lecture-note p. 20 stopped: "This is where we ended on September 16th, 2026")*

---

## 2. The Intermediate Value Theorem (1.4 The Intermediate Value Theorem, IVT)

> [!tip] In plain words
> - **IVT**: for a continuous function to go from $a$ to $b$, it **must pass through every height between the two endpoint heights** (since you draw without lifting the pen, you cannot skip any).
> - Don't miss the condition: it must be **continuous on the closed interval $[a,b]$**.
> - The IVT only says such an $x_0$ **exists**; it **does not tell you where it is.**
> - Why only over the reals? Because the reals have **no gaps** (completeness). Over the rationals it fails: the solution $\frac{1}{\sqrt2}$ of $x^2 = \frac12$ is not rational.


> [!abstract] Motivation & Intuition
> "The graph of a continuous function can be drawn in one stroke without lifting the pen from the paper."
> That is, in joining the two endpoints it must pass through every height (function value) in between, leaving none out.

### (1) Statement (Theorem 1.4.1: Intermediate Value Theorem)
* Let $f(x)$ be **continuous on the closed interval $[a, b]$**.
* Let the minimum and maximum of the two endpoint values be, respectively:
  $$A = \min\{f(a), f(b)\}, \quad B = \max\{f(a), f(b)\}$$
* Then for any real number $C \in [A, B]$ between $A$ and $B$, there exists **at least one $x_0 \in [a, b]$** with:
  $$f(x_0) = C$$

---

### (2) Completeness of the Reals and a Counterexample over the Rationals (Remark 1.4.2 & Example 1.4.3) ⚠️

* **Completeness of $\mathbb{R}$**:
  * The IVT holds thanks to the axiom of **completeness: the real number system has no holes**.
  * Therefore the IVT does not hold over the set of rationals $\mathbb{Q}$!

* **[Example 1.4.3] A counterexample: the IVT fails over the rationals $\mathbb{Q}$**:
  * Function: $f(x) = x^2$ on the closed interval $[0, 1]$
  * Since $f(0) = 0$ and $f(1) = 1$, choose $C = \frac{1}{2} \in [0, 1]$.
  * If the IVT held over the rationals too, there would have to be a **rational $x_0 \in \mathbb{Q}$** with $f(x_0) = x_0^2 = \frac{1}{2}$.
  * But $x_0 = \frac{1}{\sqrt{2}} \notin \mathbb{Q}$, so no rational solution exists.
  * **Conclusion**: the IVT works fully only over the real numbers $\mathbb{R}$, where completeness is guaranteed.

---

## 3. Using the IVT: Proving a Real Root Exists (Example 1.4.4) ⭐⭐⭐

> [!tip] In plain words
> - **The standard 4 steps for showing "a root exists"** (an exam favorite):
>   1. Rearrange to $f(x) = $ (left side) $-$ (right side), turning it into a "root of $f(x) = 0$" problem.
>   2. Show that $f$ is **continuous** on the given interval (as a sum/product of continuous functions).
>   3. Compute the values at the two endpoints and show they have **opposite signs**. (e.g. $f(-\pi) < 0$, $f(0) = 1 > 0$)
>   4. Conclude: "$0$ lies between the two values → by the IVT there is an $x_0$ with $f(x_0) = 0$."
> - The strength is that even if you can't find the exact root, you can still guarantee that one **exists**.


When it is hard to find the exact root of a complicated transcendental equation directly, the IVT is the most powerful tool for showing that **a root exists at least once in a given interval**.

* **Problem**: Prove that the following equation has at least one solution in the interval $[-\pi, 0]$.
  $$e^x + x^2 \cos(x) = 0$$

* **Proof**:
  1. Define the function:
     $$f(x) = e^x + x^2 \cos(x)$$
  2. **Check continuity**:
     * $e^x$, $x^2$ and $\cos(x)$ are all continuous, so $f(x)$, built from sums and products of continuous functions, is also continuous on the closed interval $[-\pi, 0]$.
  3. **Compute the signs of the endpoint values**:
     * Substitute $x = -\pi$:
       $$f(-\pi) = e^{-\pi} + (-\pi)^2 \cos(-\pi) = e^{-\pi} + \pi^2(-1) = e^{-\pi} - \pi^2$$
       *(Here $e^{-\pi} \approx 0.043$ and $\pi^2 \approx 9.87$, so $f(-\pi) < 0$, negative.)*
     * Substitute $x = 0$:
       $$f(0) = e^0 + 0^2 \cdot \cos(0) = 1 + 0 = 1 > 0 \quad (\text{positive})$$
  4. **Apply the IVT and conclude**:
     * Since $f(-\pi) < 0 < f(0)$, $0$ is an intermediate value between $f(-\pi)$ and $f(0)$.
     * Therefore by the **Intermediate Value Theorem**, there exists at least one $x_0 \in [-\pi, 0]$ such that:
       $$f(x_0) = 0 \iff e^{x_0} + x_0^2 \cos(x_0) = 0$$
     * That is, the given equation necessarily has a real root in $[-\pi, 0]$. $\blacksquare$

---

> [!summary] Final summary of the Sept 16 lecture
> 1. There are three kinds of discontinuity: **removable (left and right limits agree but differ from the function value)**, **jump (left and right limits differ)**, and **essential (no limit because of divergence/oscillation)**.
> 2. The **IVT** works on the completeness of the reals and is used as the standard technique for proving the **existence** of a root by showing that the endpoint values have opposite signs ($f(a) < 0 < f(b)$). (Ends at lecture-note p. 22)