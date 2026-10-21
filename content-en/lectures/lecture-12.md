---
course: MATH 1X03
lecture_date: 2026-10-05
instructor: Carlos Miguel Cordoba Caycedo
topic: Mean Value Theorem, First Derivative Test, Concavity and the Second Derivative Test
tags:
  - math1x03
  - calculus
  - mean-value-theorem
  - first-derivative-test
  - concavity
  - lecture-note
---

# [[MATH 1X03]] 3.3 ~ 3.5 MVT · Sign Tables · Concavity (Oct 5 lecture)

## 1. The Mean Value Theorem (Theorem 3.3.3: Mean Value Theorem, MVT)

> [!tip] In plain words
> - Joining the two points $(a, f(a))$ and $(b, f(b))$ by a line (a secant) gives the **average slope**. The MVT says "on a smooth curve there is always a point whose **tangent slope equals that average slope**."
> - If you drove 120 km in 2 hours, your average speed is 60 km/h. It means **at some instant the speedometer read exactly 60**.
> - Rolle's theorem is the special case of the MVT where $f(a) = f(b)$ (average slope $0$).
> - The conditions are the same as Rolle's but **just drop $f(a) = f(b)$**: ① continuous on $[a,b]$ ② differentiable on $(a,b)$.

> [!info] Theorem 3.3.3 (Mean Value Theorem)
> If $f(x)$ is continuous on $[a, b]$ and differentiable on $(a, b)$, there exists a $c \in (a, b)$ such that
> $$f'(c) = \frac{f(b) - f(a)}{b - a}, \qquad \text{i.e.} \quad f(b) - f(a) = f'(c)(b - a)$$

> [!note] Remark 3.3.4
> * The MVT is what you get by dropping assumption (3) $f(a) = f(b)$ from Rolle's theorem and replacing the $0$ in the conclusion by the average rate of change. Conversely, putting $f(a) = f(b)$ into the MVT's conclusion gives Rolle's theorem.
> * (The standard proof applies Rolle's theorem to an auxiliary function obtained by subtracting the secant line from $f$. We omit it in this lecture. You can try it yourself in practice problems 20–22 below.)
> * Geometrically: the tangent line at $c$ is **parallel** to the secant line joining the two endpoints (Figure 3.6).

### [Example 3.3.5] Bounding a Function Value by a Bound on the Derivative
* **Problem**: $f(3) = 4$ and $f'(x) \le 1$ for all $x$. What is the largest $f(6)$ can be?
* **Solution**: Applying the MVT on $[3, 6]$, there is a $c \in (3, 6)$ such that
  $$f(6) - f(3) = f'(c)(6 - 3) = 3f'(c)$$
  So $f(6) = 3f'(c) + 4$. Since $f'(c) \le 1$,
  $$f(6) \le 3(1) + 4 = 7$$

---

### (1) A Consequence of the MVT: Equal Derivatives Mean the Functions Differ by a Constant (Proposition 3.3.6)

> [!tip] In plain words
> - It says "if the velocity is always $0$, the position does not change." **If the derivative is $0$, the function is constant**.
> - By the same logic, if two functions have the same derivative, **they are vertical translates of each other** (differing by a constant $C$).

> [!info] Proposition 3.3.6
> When $f(x), g(x)$ are differentiable on $(a, b)$,
> 1. If $f'(x) = 0$ for all $x$ in $(a, b)$, then $f$ is **constant** on $(a, b)$.
> 2. If $f'(x) = g'(x)$ for all $x$ in $(a, b)$, then $f(x) - g(x) = C$ (a constant $C \in \mathbb{R}$).

* **Proof of (1)**: Let $x_1 < x_2$ be any two points of $(a, b)$. Applying the MVT on $[x_1, x_2]$, for some $c \in (x_1, x_2)$
  $$f(x_2) - f(x_1) = f'(c)(x_2 - x_1) = 0 \cdot (x_2 - x_1) = 0$$
  that is $f(x_2) = f(x_1)$. Since $x_1, x_2$ were arbitrary, $f$ is constant.
* **Proof of (2)**: Let $h(x) = f(x) - g(x)$. Then $h'(x) = f'(x) - g'(x) = 0$. By (1), $h$ is constant, i.e. $f(x) - g(x) = C$.

### [Example 3.3.7] Proving $\arctan(x) + \arctan(1/x) = \frac{\pi}{2}$ for $x > 0$
* **Strategy**: call the left side $f(x)$, **show $f' = 0$ to prove it is constant**, then find the value of the constant at one point.
1. $f(x) = \arctan(x) + \arctan\left(\frac{1}{x}\right)$.
2. Chain rule ($g(x) = 1/x$, $g'(x) = -1/x^2$):
   $$f'(x) = \frac{1}{1 + x^2} + \frac{1}{1 + (1/x)^2}\cdot\left(-\frac{1}{x^2}\right)$$
   Since $1 + \frac{1}{x^2} = \frac{x^2 + 1}{x^2}$, its reciprocal is $\frac{x^2}{x^2 + 1}$:
   $$f'(x) = \frac{1}{1 + x^2} + \frac{x^2}{x^2 + 1}\cdot\left(-\frac{1}{x^2}\right) = \frac{1}{1+x^2} - \frac{1}{1+x^2} = 0 \quad (x > 0)$$
3. By Proposition 3.3.6 (1), on the interval $(0, \infty)$ we have $f(x) = C$ (a constant).
4. Find $C$: substitute $x = 1$.
   $$f(1) = \arctan(1) + \arctan(1) = 2\arctan(1) = 2\cdot\frac{\pi}{4} = \frac{\pi}{2}$$
   ($\arctan(1) = \theta$ is the $\theta \in (-\frac{\pi}{2}, \frac{\pi}{2})$ with $\tan\theta = 1$, so $\theta = \frac{\pi}{4}$.)
5. Therefore $\arctan(x) + \arctan(1/x) = \frac{\pi}{2}$ ($x > 0$). $\blacksquare$

---

## 2. Sign Tables and the First Derivative Test (3.4 The First Derivative Test)

> [!tip] In plain words
> - When a graph goes **uphill** the tangent points up so $f' > 0$; when **downhill**, $f' < 0$. This is obvious by eye, but now we can **prove it with the MVT**.
> - Recipe for finding extrema: **an extremum is where the sign of $f'$ changes.**
>   - Changing $+ \to -$ means rising then falling → **local maximum**
>   - Changing $- \to +$ means falling then rising → **local minimum**
>   - If the sign does not change, no extremum (e.g. $x = 0$ for $x^3$)
> - Method: ① find $f'$ and factor it → ② make a **sign table** → ③ read off the sign changes.

### (1) Monotonicity Theorem (Proposition 3.4.1: Monotonicity Theorem)
Let $f(x)$ be continuous on an interval $I$ and differentiable on the interior of $I$.
1. If $f'(x) > 0$ at every interior point of $I$, then $f$ is **increasing** on $I$.
2. If $f'(x) < 0$ at every interior point of $I$, then $f$ is **decreasing** on $I$.

* **Proof of (1)**: Let $x_1 < x_2$ be any two points of $I$. Applying the MVT on $[x_1, x_2]$, for some $c \in (x_1, x_2)$, $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$. Since $c$ is an interior point, $f'(c) > 0$, and $x_2 - x_1 > 0$, so $f(x_2) > f(x_1)$. (2) is proved the same way with the inequality reversed.

### [Example 3.4.2] The Intervals Where $f(x) = x^3 - 3x + 2$ Is Increasing
* $f'(x) = 3x^2 - 3 = 3(x+1)(x-1)$. The sign changes at $x = -1$ and $x = 1$.

| | $(-\infty, -1)$ | $(-1, 1)$ | $(1, \infty)$ |
| :--- | :---: | :---: | :---: |
| $x + 1$ | $-$ | $+$ | $+$ |
| $x - 1$ | $-$ | $-$ | $+$ |
| $f'(x)$ | $+$ | $-$ | $+$ |

* So $f$ is **increasing** on $(-\infty, -1) \cup (1, \infty)$ and **decreasing** on $(-1, 1)$.

### (2) The First Derivative Test (Theorem 3.4.3: First Derivative Test)
Let $c$ be a critical number of $f$, where $f$ is continuous at $c$ and differentiable on an open interval containing $c$ (except possibly at $c$ itself).
1. If $f'$ changes from **positive to negative** at $c$, then $f$ has a **local maximum** at $c$.
2. If $f'$ changes from **negative to positive** at $c$, then $f$ has a **local minimum** at $c$.
3. If $f'$ **does not change sign** at $c$, then $f$ has neither a local maximum nor a local minimum there.

> [!note] Remark 3.4.4
> (1) follows directly from the monotonicity theorem: if $f' > 0$ to the left of $c$ (increasing) and $f' < 0$ to its right (decreasing), then $f(c)$ is the largest value nearby.
> * Applying it to Example 3.4.2: at $x = -1$, $+ \to -$ → **local maximum** $f(-1) = 4$. At $x = 1$, $- \to +$ → **local minimum** $f(1) = 0$.

---

## 3. Concavity and the Second Derivative Test (3.5 Concavity and the Second Derivative Test)

> [!tip] In plain words
> - $f'$ tells you "is it rising or falling," and $f''$ tells you **"how is it bending."**
> - **concave up (∪, like a smile)**: the graph lies **above** its tangent lines ↔ $f'' > 0$.
>   **concave down (∩, like a frown)**: the graph lies **below** its tangent lines ↔ $f'' < 0$.
> - $f'' > 0$ means $f'$ is **increasing** (the tangent slope keeps getting larger) → the curve bends upward. It is the monotonicity theorem applied **one level up**.
> - **Inflection point**: a point where the concavity **changes**.
> - **How to use the second derivative test**: at a point with $f'(c) = 0$, $f''(c) > 0$ → minimum (∪), $f''(c) < 0$ → maximum (∩). ⚠️ If $f''(c) = 0$ the test is **inconclusive** → go back to the first derivative test.

### (1) Definition and the Concavity Test (Definition 3.5.1, Theorem 3.5.2)
* **Concavity (Definition 3.5.1)**: when $f$ is differentiable on an interval $I$, if the graph lies **above** all its tangent lines then $f$ is **concave up** on $I$; if **below**, **concave down**.
* **Concavity Test (Theorem 3.5.2)**: when $f$ is twice differentiable on $I$,
  1. If $f''(x) > 0$ for all $x \in I$ → concave up.
  2. If $f''(x) < 0$ for all $x \in I$ → concave down.
* **Inflection Point (Definition 3.5.4)**: a point $P = (c, f(c))$ on the graph is called an inflection point if **the concavity changes** at $P$.

> [!note] Remark 3.5.3
> The concavity test is the monotonicity theorem raised one level. Since $f''$ is the derivative of $f'$, $f'' > 0$ means $f'$ is increasing, which means the tangent slope keeps growing = a curve bending upward.

### (2) The Second Derivative Test (Theorem 3.5.5: Second Derivative Test)
Suppose $f''$ is continuous near $c$ and $f'(c) = 0$.
1. If $f''(c) > 0$, then $f$ has a **local minimum** at $c$.
2. If $f''(c) < 0$, then $f$ has a **local maximum**.

* **Proof of (1)**: Since $f''$ is continuous at $c$ and $f''(c) > 0$, we have $f'' > 0$ on some open interval containing $c$. By the concavity test, $f'$ is increasing on that interval. Since $f'(c) = 0$, we get $f' < 0$ to the left of $c$ and $f' > 0$ to the right. That is, $f'$ changes from negative to positive, so by the first derivative test $f$ has a local minimum at $c$. (2) is the same with the inequalities reversed.

> [!danger] Remark 3.5.6: If $f''(c) = 0$ the test is inconclusive
> * $f(x) = x^4$: $f'(0) = f''(0) = 0$ and $x = 0$ is a **minimum**.
> * $f(x) = x^3$: $f'(0) = f''(0) = 0$ but $x = 0$ is **not an extremum** (Figure 3.2).
> * The same values $f'(c) = f''(c) = 0$ are compatible with different outcomes, so in this case you must go back to the **first derivative test**.

### [Example 3.5.7] Describing the Shape of $y = x^3 - 3x + 2$ by Concavity
* From Example 3.4.2, $y' = 3x^2 - 3$. Hence $y'' = 6x$.
* $y'' < 0$ for $x < 0$ (concave down), $y'' > 0$ for $x > 0$ (concave up), $y''(0) = 0$. The concavity changes at $x = 0$, so $(0, 2)$ is an **inflection point**.
* **Re-checking the extrema with the second derivative test**:
  * $y'(-1) = 0$, $y''(-1) = -6 < 0$ → $x = -1$ is a local maximum.
  * $y'(1) = 0$, $y''(1) = 6 > 0$ → $x = 1$ is a local minimum.
  * This agrees with the first derivative test result (Example 3.4.2).

> [!summary] Conclusion of the Oct 5 lecture (ends at lecture-note p. 67)
> 1. **MVT**: there is a point whose tangent slope equals the average slope. As a result $f' = 0 \Rightarrow f$ is constant, and $f' = g' \Rightarrow f - g$ is constant.
> 2. **Monotonicity**: $f' > 0$ increasing, $f' < 0$ decreasing. **First derivative test**: decide local extrema from the sign change of $f'$.
> 3. **Concavity**: $f'' > 0$ concave up, $f'' < 0$ concave down, and the point where it changes is an inflection point. **Second derivative test**: decide from the sign of $f''(c)$ at $f'(c) = 0$ (inconclusive when $f''(c) = 0$).
