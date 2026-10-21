---
course: MATH 1X03
lecture_date: 2026-10-09
instructor: Carlos Miguel Cordoba Caycedo
topic: Curve Sketching (Reading Graphs, Sketching Checklist)
tags:
  - math1x03
  - calculus
  - curve-sketching
  - lecture-note
---

# [[MATH 1X03]] 3.7 Curve Sketching (Oct 9 lecture)

## 1. What Is Curve Sketching?

> [!tip] In plain words
> - We now have **three** sources of information about a function: **$f$ itself**, **$f'$** (rising and falling), and **$f''$** (bending). Putting these three together lets you draw a **rough shape** of the graph by hand, with no computer.
> - The goal is that, even without an exact curve, you can capture **the important points (intercepts, asymptotes, extrema, inflection points) and the shape**.

---

## 2. Reading Graphs: Drawing the Graphs of $f'$ and $f''$ from $f$ (3.7.1 Reading one graph off another)

> [!tip] In plain words
> Practice in reading **just from the picture**, with no formula.
> - Graph of $f'$: where $f$ rises, $f' > 0$; where it falls, $f' < 0$; at **tops and valleys**, $f' = 0$.
> - Graph of $f''$: where $f$ **bends upward (concave up)**, $f'' > 0$; where it **bends downward (concave down)**, $f'' < 0$; at **inflection points**, $f'' = 0$.

### [Example 3.7.1] Drawing $f'$ from the Graph of $f$
* Rule for reading slopes: where $f$ decreases, $f' < 0$; where it increases, $f' > 0$; at local extrema, $f' = 0$.
* Reading Figure 3.10 from left to right:
  * $f$ increases up to $x = -1$ → $f' > 0$.
  * Local maximum at $x = -1$ → $f'(-1) = 0$.
  * Decreases up to $x = 1$ → $f' < 0$.
  * Local minimum at $x = 1$ → $f'(1) = 0$.
  * Increases afterwards → $f' > 0$.
* So $f'$ becomes a curve that crosses the $x$-axis at $x = -1$ and $x = 1$.

> [!note] Remark 3.7.2: Corners
> The graph of $f$ need not be smooth everywhere; this reading applies **only where $f$ is differentiable**. At a **corner**, a point where the left and right tangent directions differ, $f'$ has **no value**, and in the graph of $f'$ it shows up as a **jump discontinuity** or an **open circle** (like the piecewise examples in Section 1.7).

### [Example 3.7.3] Drawing $f''$ for the Same $f$ (Figure 3.11)
* $f''$ records the **concavity** of $f$: concave up gives $f'' > 0$, concave down gives $f'' < 0$, and at an inflection point $f'' = 0$.
* The function in Figure 3.11 is **concave down** near its local maximum at $x = -1$ and becomes **concave up** just before its local minimum at $x = 1$, with an **inflection point** in between.
* This is Theorem 3.5.2 and Definition 3.5.4 **read off the picture** rather than computed from a formula.

---

## 3. A Checklist for Curve Sketching (3.7.2 A checklist for sketching $y = f(x)$) ⭐⭐⭐

> [!tip] In plain words
> You **gather information in order through 8 steps and assemble it into a picture all at once at the end**. Don't draw while you're gathering information. Just overlay the points, lines and intervals collected at each step on one picture.

1. **Domain**: where is $f(x)$ defined?
2. **Intercepts**: solve $f(x) = 0$ for the **$x$-intercepts** and compute $f(0)$ for the **$y$-intercept**.
3. **Symmetry**:
   * **Even** $f(-x) = f(x)$: symmetric about the $y$-axis ($\cos x$, $x^2$)
   * **Odd** $f(-x) = -f(x)$: symmetric about the origin ($\sin x$, $x$)
   * **Periodic** $f(x + p) = f(x)$.
   * Any of these **cuts the remaining work roughly in half**.
4. **Asymptotes**: **horizontal** from $\lim_{x \to \infty} f(x)$ and $\lim_{x \to -\infty} f(x)$; **vertical** where $\lim_{x \to a} f(x) = \pm\infty$ (usually where the denominator becomes $0$).
5. **Intervals of increase/decrease**: find $f'(x)$ and study its sign (Proposition 3.4.1).
6. **Local extrema**: classify the points with $f'(c) = 0$ by the first or second derivative test.
7. **Concavity and inflection points**: find $f''(x)$ and study its sign (Theorem 3.5.2).
8. **Sketch**: assemble all the pieces above into one picture.

### [Example 3.7.4] Sketching the Graph of $y = \dfrac{2x^2}{x^2 - 1}$

**1. Domain**: $x^2 - 1 \ne 0$, i.e. $x \ne \pm 1$.
$$\text{dom}(f) = (-\infty, -1) \cup (-1, 1) \cup (1, \infty)$$

**2. Intercepts**: the $x$-intercept is $x = 0$ from $0 = \frac{2x^2}{x^2-1}$. The $y$-intercept is $f(0) = \frac{0}{-1} = 0$. So **the only intercept is the origin**.

**3. Symmetry**: $f(-x) = \frac{2(-x)^2}{(-x)^2 - 1} = \frac{2x^2}{x^2-1} = f(x)$ → **even**, symmetric about the $y$-axis.

**4. Asymptotes**
* **Vertical**: at $x = \pm 1$ the denominator is $0$ and the numerator is $2 \ne 0$ → $x = 1$ and $x = -1$ are **vertical asymptotes**.
  * $x \to 1^+$: denominator $x^2 - 1 \to 0^+$, numerator $\to 2$ → $f \to +\infty$.
  * $x \to 1^-$: denominator $\to 0^-$ → $f \to -\infty$.
  * By symmetry (3), at $x = -1$ it is the reverse: $f \to +\infty$ as $x \to -1^-$, and $f \to -\infty$ as $x \to -1^+$.
* **Horizontal**: $\lim_{x \to \infty} \frac{2x^2}{x^2-1} = \lim_{x \to \infty} \frac{2}{1 - 1/x^2} = \frac{2}{1-0} = 2$. Since it is even, the same value holds as $x \to -\infty$. **$y = 2$ is a horizontal asymptote in both directions**.

**5. Increasing/decreasing**: by the quotient rule
$$f'(x) = \frac{4x(x^2-1) - 2x^2(2x)}{(x^2-1)^2} = \frac{4x^3 - 4x - 4x^3}{(x^2-1)^2} = \frac{-4x}{(x^2-1)^2}$$
The denominator is always positive on the domain, so the sign of $f'$ matches the sign of $-4x$.
* For $x < 0$ ($x \ne -1$), $f' > 0$ → **increasing**: $(-\infty, -1) \cup (-1, 0)$
* For $x > 0$ ($x \ne 1$), $f' < 0$ → **decreasing**: $(0, 1) \cup (1, \infty)$

**6. Local extrema**: the only critical number in the domain is $x = 0$ ($f'(0) = 0$). Since $f'$ changes $+ \to -$, by the first derivative test there is a **local maximum** $f(0) = 0$ at $x = 0$.

**7. Concavity**: applying the quotient rule again,
$$f''(x) = \frac{-4(x^2-1)^2 - (-4x)\cdot 2(x^2-1)(2x)}{(x^2-1)^4} = \frac{-4(x^2-1)^2 + 16x^2(x^2-1)}{(x^2-1)^4}$$
Factoring $(x^2 - 1)$ out of the numerator,
$$f''(x) = \frac{(x^2-1)\left[-4(x^2-1) + 16x^2\right]}{(x^2-1)^4} = \frac{12x^2 + 4}{(x^2-1)^3}$$
Since $12x^2 + 4 > 0$, the sign of $f''$ matches the sign of $(x^2-1)^3$, that is, of $x^2 - 1$.
* $|x| > 1$: $f'' > 0$ → **concave up**.
* $|x| < 1$: $f'' < 0$ → **concave down**.
* $x = \pm 1$ are not in the domain, so **there are no inflection points.**

**8. Sketch (Figure 3.12)**: a curve symmetric about the $y$-axis with
* a local maximum $0$ at the origin (concave down on $(-1, 1)$),
* falling to $-\infty$ in the middle interval as $x \to \pm 1$,
* and on the outside ($|x| > 1$), coming down from $+\infty$ just past each asymptote and approaching $y = 2$ ever more closely while concave up.

> [!note] Note
> This procedure can be applied to **any function we study in this course**. Even if it cannot recover the exact original function, it gives a feel for its shape and its important properties.

> [!summary] Conclusion of the Oct 9 lecture (ends at lecture-note p. 75)
> Organize the three pieces of information $f$, $f'$, $f''$ into the **8-step checklist** (domain → intercepts → symmetry → asymptotes → monotonicity → extrema → concavity → assembly) to sketch the graph. We also practice reading the graphs of $f'$ and $f''$ from the graph of $f$.
