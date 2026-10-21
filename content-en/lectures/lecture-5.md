---
course: MATH 1X03
lecture_date: 2026-09-18
instructor: Carlos Miguel Cordoba Caycedo
topic: Limits at Infinity and Horizontal Asymptotes
tags:
  - math1x03
  - calculus
  - limits
  - horizontal-asymptotes
  - lecture-note
---

# [[MATH 1X03]] 1.5 Limits at Infinity (Sept 18 lecture)

## 1. The Concept of Limits at Infinity (Motivation & Concept)

> [!tip] In plain words
> - **Tell the two kinds of limit apart.**
>   - Vertical asymptote: $f(x)$ blows up when **$x$ goes to a finite value $a$**.
>   - Limit at infinity: when **$x$ itself grows without bound** ($x \to \pm\infty$), does $f(x)$ **settle down to some value**?
> - If the value it settles to is $a$, the graph hugs the line $y = a$, and that line is a **horizontal asymptote**.


* **Comparing with vertical asymptotes**:
  * The vertical asymptote we learned earlier (Definition 1.1.14): the output $f(x)$ blows up to $\pm\infty$ as the input $x$ goes to a finite value $a$.
  * **Limits at infinity**: observe whether the output $f(x)$ settles toward some fixed value as the input $x$ itself grows without bound ($x \to \infty$) or decreases without bound ($x \to -\infty$).

> [!abstract] Intuition
> A horizontal asymptote acts as a reference line that the graph approaches, converging horizontally, as $x$ grows without bound in the positive or negative direction.

---

## 2. Definition of Horizontal Asymptotes and the Inverse Tangent Example

> [!tip] In plain words
> - $\tan^{-1}(x)$: $\frac{\pi}{2}$ as $x \to \infty$ and $-\frac{\pi}{2}$ as $x \to -\infty$ → there are **two** horizontal asymptotes (the two ends may differ).
> - **Rigorous definition (ε–N)**: however small an error $\epsilon$ is demanded, there is an $N$ such that **everything to the right of the line $N$** lands within error $\epsilon$. (It is $\epsilon$-$\delta$ with "close to $a$" replaced by "greater than $N$".)


### [Example 1.5.1] The Inverse Tangent Function $f(x) = \tan^{-1}(x)$
* Definition of the inverse of tangent: $\tan^{-1}(x) = y \iff x = \tan(y)$
* Observing the behavior:
  * As $x$ goes to positive infinity: it approaches $y = \frac{\pi}{2}$ without bound
    $$\lim_{x \to \infty} \tan^{-1}(x) = \frac{\pi}{2}$$
  * As $x$ goes to negative infinity: it approaches $y = -\frac{\pi}{2}$ without bound
    $$\lim_{x \to -\infty} \tan^{-1}(x) = -\frac{\pi}{2}$$
* Hence $y = \frac{\pi}{2}$ and $y = -\frac{\pi}{2}$ are the two horizontal asymptotes of $\tan^{-1}(x)$.

---

### (1) Rigorous Definition of Limits at Infinity (Remark 1.5.2: Formal Definition)
* **Rigorous definition of $\lim_{x \to \infty} f(x) = L$**:
  $$\forall \epsilon > 0, \; \exists N > 0 \quad \text{such that} \quad x > N \implies |f(x) - L| < \epsilon$$
  *(Intuition: however small an error $\epsilon$ you choose, pushing $x$ beyond some reference line $N$ brings the output within the error range.)*
* **Definition of $\lim_{x \to -\infty} f(x) = L$**:
  * Replace $x > N$ in the above condition by **$x < -N$**.

---

### (2) Definition of a Horizontal Asymptote (Definition 1.5.3: Horizontal Asymptote)
For a function $f(x)$ and a real number $a \in \mathbb{R}$, if either of the following holds:
$$\lim_{x \to \infty} f(x) = a \quad \text{or} \quad \lim_{x \to -\infty} f(x) = a$$
the line **$y = a$** is called a **horizontal asymptote** of $f(x)$.

---

## 3. Representative Examples and Concepts to Keep Apart

> [!tip] In plain words
> - $e^x$: it hugs $0$ as $x \to -\infty$, so **$y = 0$** is a horizontal asymptote. As $x \to \infty$ it simply grows without bound (diverges).
>   - ⚠️ A statement like "$x = \infty$ is a vertical asymptote" is wrong. $\infty$ is not a real number, so it cannot be the $a$ of a vertical asymptote.
> - $\cos x$: even though its values are **trapped** in $[-1, 1]$ (bounded), it oscillates forever, so the limits as $x \to \pm\infty$ are **DNE** → no horizontal asymptote.
> - ⭐ **"Bounded (trapped) $\ne$ asymptote (converges)"**


### [Example 1.5.4] The Exponential Function $f(x) = e^x$
* As $x \to \infty$: $e^x \to \infty$ (diverges to infinity)
  * ⚠️ **Caution**: the statement "the line $x = \infty$ is a vertical asymptote" does not make sense. The definition of vertical asymptote (Definition 1.1.14) applies only to finite real numbers $a \in \mathbb{R}$, because $\infty$ is not a real number.
* As $x \to -\infty$:
  $$\lim_{x \to -\infty} e^x = 0$$
* **Conclusion**: the line **$y = 0$** is a horizontal asymptote of $e^x$.

---

### [Example 1.5.5 & Remark 1.5.6] The Difference Between Bounded and Asymptote ⭐
* The function $f(x) = \cos(x)$:
  * Its range $[-1, 1]$ is perfectly bounded.
  * But as $x \to \pm\infty$ it oscillates forever between $-1$ and $1$, so both $\lim_{x \to \infty} \cos(x)$ and $\lim_{x \to -\infty} \cos(x)$ **do not exist (DNE)**.
* **Key conclusion**: a function being trapped above and below (bounded) does not mean it has a horizontal asymptote!

---

## 4. Algebraic Techniques for Limits at Infinity

> [!tip] In plain words
> - Basic fact: if $r > 0$ then $\frac{1}{x^r} \to 0$ ($x \to \pm\infty$). **As the denominator grows, the fraction goes to $0$**.
> - **Rational-function recipe**: divide numerator and denominator by the **highest power in the denominator** (here $x^3$). Then every remaining term has the form $\frac{1}{x^r}$ and vanishes to $0$. → $\frac{0}{1} = 0$.
> - (Note) As in this example, if the numerator's degree < the denominator's degree the limit is $0$; if the degrees are equal it is the ratio of leading coefficients; if the numerator's degree is larger it diverges.


### (1) Basic Convergence Fact (Fact 1.5.7)
For a positive number $r > 0$ the following holds:
$$\lim_{x \to \infty} \frac{1}{x^r} = 0, \quad \lim_{x \to -\infty} \frac{1}{x^r} = 0$$

---

### (2) [Example 1.5.8] Computing the Limit at Infinity of a Rational Expression (where Sept 18 ended)
* **Problem**: Find the following limit.
  $$\lim_{x \to \infty} \frac{3x^2 + 2x - 1}{x^3 + 1}$$
* **Technique**: divide numerator and denominator by **$x^3$**, the highest power appearing in the whole fraction:
  $$\frac{3x^2 + 2x - 1}{x^3 + 1} = \frac{\frac{3}{x} + \frac{2}{x^2} - \frac{1}{x^3}}{1 + \frac{1}{x^3}} \quad (x \ne 0)$$
* Applying Fact 1.5.7, as $x \to \infty$ every $1/x^r$ term in the numerator and denominator converges to $0$:
  $$\lim_{x \to \infty} \frac{3x^2 + 2x - 1}{x^3 + 1} = \frac{3(0) + 2(0) - 0}{1 + 0} = \frac{0}{1} = 0$$

> [!summary] Final conclusion of the Sept 18 lecture
> A horizontal asymptote is found from the convergence value as $x \to \pm\infty$; for rational expressions, divide numerator and denominator by the highest power and apply $\frac{1}{x^r} \to 0$ (ends at the top of lecture-note p. 27).