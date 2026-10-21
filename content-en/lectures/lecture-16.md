---
course: MATH 1X03
instructor: Carlos Miguel Cordoba Caycedo
topic: Sample Problems (Limits, Differentiation, Applications of Derivatives)
tags:
  - math1x03
  - calculus
  - sample-problems
  - lecture-note
---

# [[MATH 1X03]] Sample Problems (Exam Prep)

> [!tip] How to use this document
> These are the **Sample Problems** the professor put at the end of each chapter. The professor said to use them for exam preparation and review, and **solutions are not provided.** Use the hints below and the **checkpoints** from earlier lectures to solve them yourself. For problems you can't do, find the corresponding lecture number and review it.
> * The "theory questions" (true/false) are practice in writing **a reason (proof) if true, and a counterexample if false**.

## 1. Chapter 1: Limits of Functions — Practice Problems

> [!tip] In plain words
> For each problem type, first think about which tool to use. (See Lectures 1–5.)
> - **Prove by definition** → the 3 steps of ε–δ (work backward from ε to find δ). Problem 4 is ε–N, and problem 3 is the definition of "divergence to $\infty$."
> - **Computing limits** → limit laws, the Squeeze Theorem (oscillating term × $0$), left/right limits.
> - **Theory questions** → for building counterexamples the **indicator function** ($\chi_A$) is handy (like the product-continuity examples in Lecture 3).
> - **Continuity** → algebra and composition properties of continuous functions. **Roots of equations** → the 4 steps of the IVT (Lecture 4).

### Formal definition of limits
Using the definition, prove that the following limits are correct.
1. $\displaystyle\lim_{x \to 1}(x^2 - 1) = 0$
2. $\displaystyle\lim_{x \to 1}(x^3 - 1) = 0$
3. $\displaystyle\lim_{x \to 0^+}\frac{1}{x^2} = \infty$
4. $\displaystyle\lim_{x \to \infty}\frac{1}{x} = 0$

### Limit computation
Compute them using a graph or the properties we have learned so far.
5. $\displaystyle\lim_{x \to \infty} e^{-x}$
6. $\displaystyle\lim_{x \to 0} x^2 e^{\cos^2(\pi/x)}$
7. $\displaystyle\lim_{x \to 0}\chi_{\mathbb{Q}}(x)$ ($\chi_{\mathbb{Q}}$ = the indicator function of the rationals)
8. $\displaystyle\lim_{x \to \infty}(x - \sqrt{x})$

### Theory questions
If the following claims are true, give a reason; if false, give a counterexample.
9. If $f(x) + g(x)$ is a continuous function, then either $f(x)$ or $g(x)$ is continuous.
10. If $f(x)g(x) = 0$, then one of the two functions is identically $0$ on its whole domain.
11. **(Converse of the IVT)** Suppose a function $f(x)$ has the following property: with $A = \min\{f(a), f(b)\}$ and $B = \max\{f(a), f(b)\}$, for every $c \in [A, B]$ there is an $x_0 \in [a, b]$ with $f(x_0) = c$. Then $f(x)$ must be continuous on $[a, b]$.

### Continuity
Find the values of $x$ at which the following functions are continuous. For points where they are not continuous, explain why and compute the limit at that point.
12. $f(x) = \dfrac{x^2 + 1}{\cos(x)}$
13. $g(x) = \ln|x|$
14. $h(x) = \tan(x^2)$
15. $p(x) = e^x \sin^2(x)$

### Applications of continuity
Answer using the properties of continuous functions.
16. Find $\displaystyle\lim_{x \to 0}\ln\left(\frac{\cos(\pi x)}{x^2 + 1}\right)$.
17. Find $\displaystyle\lim_{t \to 0}\frac{\cos(t^2)}{1 + e^t}$.
18. Show that the equation $\sin(x) + \frac{1}{10}e^{x^2} = 0$ has **exactly two solutions**. *Hint: show there are two roots in $[-2, 0]$, and argue that there are no roots outside that interval. Use a graph for the last argument.*
19. Show that $e^x + x^2\cos(x)$ has **at least two distinct roots** in $[-2\pi, 0]$.

### Peculiar example
$$\psi(x) = \begin{cases} x, & x \text{ is rational} \\ 0, & x \text{ is irrational} \end{cases}$$
20. Show that $\psi(x)$ is continuous at $x = 0$.
21. Is $\psi(x)$ **perhaps not discontinuous at other points either**? Use a graph to reach a conclusion.

---

## 2. Chapter 2: Differentiation — Practice Problems

> [!tip] In plain words
> - **Tangent-line problems** are always 3 steps: point of tangency → slope from $f'$ → $y - y_0 = m(x - x_0)$. For problems 3 and 4, first find $y'$ by **implicit differentiation**.
> - **Theory problems 5 and 6**: keep the **direction** of "differentiable" and "continuous" straight (Lecture 7). Even if a product/composition is differentiable, **each factor need not be differentiable** (try modifying the product-continuity counterexample from Lecture 3).
> - **Related rates 16–18**: equation → differentiate in $t$ → (later) substitute values. No numerical computation is needed; **just set up the formula**.
> - **19–23 (recursive formula)**: repeatedly differentiating $g(x) = e^{x^2}$ always gives the form "**polynomial × $e^{x^2}$**." The problem is to find by what rule the polynomial changes.

### Computing tangent lines
Find the equation of the tangent line to the given curve.
1. $y = \sqrt{1 + 4\sin(x)}$, at the point $(0, 1)$.
2. $y = (2 + x)e^{-x}$, at the point $(0, 2)$.
3. $x^2 + 4xy + y^2 = 13$, at the point $(2, 1)$.
4. $e^{y/x} = \sin(x) + 2x$, at $x = \pi$. *(The PDF notation was ambiguous, so I transcribed it as $e^{y/x}$. Check against the original.)*

### Theoretical examples
If true, explain the reason (even give a proof if you can); if false, give a counterexample.
5. $f(x), g(x)$ are continuous at $x = a$. If $f(x)\cdot g(x)$ is differentiable at $x = a$, then $f(x)$ or $g(x)$ is differentiable at $x = a$.
6. $f(x), g(x)$ are continuous at $x = a$. If $f(g(x))$ is differentiable at $x = a$, then $f(x)$ is differentiable at $x = g(a)$ or $g(x)$ is differentiable at $x = a$.
7. The derivative of a polynomial is a polynomial.
8. The derivative of a trigonometric function is another trigonometric function.

### Computing derivatives
Find the derivative of the following functions.
9. $y = \sqrt{\sin(\sqrt{x})}$
10. $y = \sqrt{x\ln(x^4)}$
11. $y + \ln(y) = xy^2$
12. $y = \sec(1 + x^2)$

### Slope computation
13. Find the points on the ellipse $x^2 + 2y^2 = 1$ where the tangent slope is $1$.
14. Find the points on the curve $y = \sin(x) + \cos(x)$ ($0 \le x \le 2\pi$) where the tangent is **horizontal**.
15. (We write the $n$-th derivative as $f^{(n)}(x)$.) For $f(x) = \sin(x)$, find a **general formula** for $f^{(n)}(x)$.

### Related rates
No numerical computation is needed; having the **formula** for the requested rate is enough.
16. The equation of motion of a damped oscillator is $x(t) = Ae^{-ct}\cos(\omega t + \delta)$ ($A, c, \omega, \delta$ constants with respect to $t$). Find the expression for the **velocity**. *Hint: velocity is the derivative of position with respect to time.*
17. The volume of a right circular cone is $V = \frac{1}{3}\pi r^2 h$. When the radius is constant, find **the rate of change of the volume with respect to the height**.
18. The radius of a sphere is increasing at $4\text{ mm/s}$. **How fast is the volume increasing** when the diameter is $80\text{ mm}$?

### Finding one recursive formula
The goal is to find a general formula for the $n$-th derivative $g^{(n)}(x)$ of $g(x) = e^{x^2}$.
19. Compute $g'(x)$ and $g''(x)$.
20. Write $g(x)$ in the form $P_0(x)e^{x^2}$ ($P_0$ a polynomial).
21. Write $g'(x)$ and $g''(x)$ in the same form, $P_1(x)e^{x^2}$ and $P_2(x)e^{x^2}$.
22. Find two polynomials $a(x)$ and $b(x)$ such that $P_2(x) = a(x)P_1(x) + b(x)P_0(x)$.
23. Generalize this relation: assume $g^{(n)}(x) = P_n(x)e^{x^2}$ and write a formula for $P_n$. Check that the formula is right by computing $g^{(3)}(x)$ and $g^{(4)}(x)$ directly.

---

## 3. Chapter 3: Applications of Derivatives — Practice Problems

> [!tip] In plain words
> - **Max/min (1–4)**: on a closed interval, **compare critical numbers + endpoints** (Lecture 9). Problems 3 and 4, with no interval, are over **all of $\mathbb{R}$**, so the EVT cannot be used. Decide from the sign changes of $f'$, and check whether there are cases where **no maximum/minimum exists at all** (as in Example 3.1.11).
> - **L'Hospital (5–8)**: ⚠️ "Not all of them need L'Hospital" — first check whether it is indeterminate; some problems end with **cancellation or factoring** (problem 5). Problem 7 is of type $\infty - \infty$ and problem 8 of type $0^0$, so they need rewriting (Lecture 13).
> - **Curve sketching (9–10)**: follow the 8-step checklist of Lecture 14 exactly and **write out your work.**
> - **More applications (11–14)**: 11 is **IVT (existence) + Rolle (uniqueness)**, 12 and 14 are the **MVT**, 13 is the **inflection-point condition** (two conditions: $f''=0$ and passing through the point).
> - **Theory questions (15–19)**: a counterexample or a proof. Try the MVT for 15, and the MVT together with $f'$ being nonzero for 17.

### Maximum and minimum values
Find the maximum and minimum values (both local and global) of the following functions on the given interval. If no interval is specified, find them on all of $\mathbb{R}$.
1. $f(x) = x^2e^{-x}$, $[-1, 3]$.
2. $g(x) = x\sqrt{1 - x}$, $[-1, 1]$.
3. $h(x) = 3x^2 + x - 2$.
4. $k(x) = \dfrac{x - 1}{x^2 + 4}$.

### L'Hospital's Rule
Find the following limits. **Careful: not all of them require L'Hospital's Rule.**
5. $\displaystyle\lim_{x \to 4}\frac{x^2 - 2x - 8}{x - 4}$
6. $\displaystyle\lim_{x \to 0}\frac{8^x - 5^x}{x}$
7. $\displaystyle\lim_{x \to \infty}(x - \ln(x))$
8. $\displaystyle\lim_{x \to 0^+} x^{\sqrt{x}}$

### Curve sketching
Sketch the graphs of the following functions. Make sure to identify the important points and describe your work.
9. $y = e^x\sin(x)$ on the interval $[-\pi, \pi]$.
10. $y = \dfrac{x}{1 - x^2}$.

### More applications
11. Show that the equation $3x + 2\cos(x) + 5 = 0$ has **exactly one real solution**.
12. Suppose $f$ is continuous on $[0, 4]$, $f(0) = 1$, and $2 \le f'(x) \le 5$ for all $x \in (0, 4)$. Show that $9 \le f(4) \le 21$.
13. For what values of $a$ and $b$ is $(1, 3)$ a **point of inflection** of the curve $y = ax^3 + bx^2$?
14. Show that for $x > 0$, $\dfrac{x}{1 + x^2} < \arctan(x) < x$. *Hint: use the Mean Value Theorem (MVT).*

### Theoretical questions
Determine whether the following statements are correct. If false, give a counterexample or a reason it is impossible; if true, write a proof.
15. There is a function $f$ with $f(1) = -2$, $f(3) = 0$, and $f'(x) > 1$ for all $x$.
16. If $f$ and $g$ are increasing on an interval $I$, then $fg$ is also increasing on $I$.
17. If $f'(x)$ exists and is nonzero for all $x$, then $f(1) \ne f(0)$.
18. If $f$ is continuous on $(a, b)$, then $f$ attains an absolute maximum and minimum at some points in $(a, b)$.
19. Recall that a function $f(x)$ is **even** if $f(-x) = f(x)$ and **odd** if $f(-x) = -f(x)$. If $f$ is a differentiable even/odd function, then $f'$ is odd/even. (Differentiating **flips** the symmetry.)

### Proving the Mean Value Theorem
The goal of this set of problems is to **prove the MVT yourself**. Let $f(x)$ be defined on $[0, 1]$, continuous on $[0, 1]$ and differentiable on $(0, 1)$.
20. Write a function $g(x)$ with $g(0) = 0$, $g(1) = 0$ of the form $g(x) = Ax + f(x) + B$ ($A$, $B$ constants).
21. Using **Rolle's theorem** (Theorem 3.3.1), show that there is a $c \in (0, 1)$ with $f'(c) = f(1) - f(0)$.
22. Generalize the previous analysis, as in the statement of the MVT, to **any function $f(x)$ and interval $[a, b]$**.

> [!note] Note
> Chapter 4 (Integration) begins in the newer version of this PDF (the October 21 version) and is covered in Lectures 17–19. There are no Sample Problems for Chapter 4 in the PDF yet.
