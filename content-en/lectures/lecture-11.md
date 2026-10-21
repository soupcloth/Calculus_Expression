---
course: MATH 1X03
lecture_date: 2026-10-02
instructor: Carlos Miguel Cordoba Caycedo
topic: Rolle's Theorem, Existence and Uniqueness of Roots
tags:
  - math1x03
  - calculus
  - rolles-theorem
  - lecture-note
---

# [[MATH 1X03]] 3.3 Rolle's Theorem (Oct 2 lecture)

## 1. Rolle's Theorem (Theorem 3.3.1: Rolle's Theorem)

> [!tip] In plain words
> - From here on we extend the story of extrema to **the overall shape of differentiable functions**. The first tool is Rolle's theorem.
> - In words: **a smooth path that starts at some height and returns to the same height** must, somewhere in between, hit a **peak (a top or a valley)**, and there the tangent is **horizontal**. It is like climbing a hill and coming back down to the same height: there is a flat moment at the top.
> - All three conditions must hold: ① continuous on $[a,b]$ ② differentiable on $(a,b)$ ③ $f(a) = f(b)$. If any one is missing, the conclusion is not guaranteed.

> [!info] Theorem 3.3.1 (Rolle's Theorem)
> Suppose a function $f(x)$ satisfies the following.
> 1. $f$ is **continuous** on $[a, b]$.
> 2. $f$ is **differentiable** on $(a, b)$.
> 3. $f(a) = f(b)$.
>
> Then there exists **at least one** $c \in (a, b)$ with $f'(c) = 0$.

* **The three cases of Figure 3.5** (situations satisfying Rolle's hypotheses):
  * $f$ is a **constant function** → $f'(c) = 0$ everywhere.
  * There is a **local maximum** (a top) in between → $f'(c) = 0$ at that top.
  * There is a **local minimum** (a valley) in between → $f'(c) = 0$ at that valley.
* These three cases are all there is, and all connect to Fermat's theorem (Theorem 3.1.4).

---

## 2. Application: Proving an Equation Has Exactly One Root (Example 3.3.2) ⭐⭐⭐

> [!tip] In plain words
> "**Exactly one** root" requires proving two things separately.
> 1. **Existence**: by the Intermediate Value Theorem (IVT) — show the endpoint signs are opposite.
> 2. **Uniqueness**: by Rolle's theorem — if there were two roots, there would have to be **a point between them where $f' = 0$**, but $f'$ is actually never $0$, a **contradiction**.
>
> This "IVT (existence) + Rolle (uniqueness)" combination is a pattern that shows up on exams all the time.

* **Problem**: Prove that $x^3 + x - 1 = 0$ has **exactly one real root**.
* **Proof**: Split into two steps.

  **[Existence]**
  * Let $f(x) = x^3 + x - 1$.
  * $f(0) = -1 < 0$, $f(1) = 1 + 1 - 1 = 1 > 0$.
  * $f$ is a polynomial, hence continuous, and changes sign on $[0, 1]$, so by the **IVT** there is a root in $(0, 1)$.

  **[Uniqueness]**
  * Suppose there were two distinct roots $a_1 \neq a_2$ ($f(a_1) = f(a_2) = 0$).
  * By **Rolle's theorem** there is a $c$ between $a_1$ and $a_2$ with $f'(c) = 0$.
  * But $f'(x) = 3x^2 + 1$, so $f'(c) = 0$ would require $c^2 = -\frac{1}{3}$, which is impossible for a real $c$.
  * By contradiction there are no two distinct roots, and the root found above is **unique**. $\blacksquare$

> [!summary] Conclusion of the Oct 2 lecture
> Rolle's theorem: if continuous + differentiable + $f(a) = f(b)$, there is a $c$ with $f'(c) = 0$. When dealing with the number of roots of an equation, show **existence with the IVT and uniqueness with Rolle's theorem** (ends at lecture-note p. 60).
