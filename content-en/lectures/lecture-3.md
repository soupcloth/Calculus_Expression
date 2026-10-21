---
course: MATH 1X03
lecture_date: 2026-09-14
instructor: Carlos Miguel Cordoba Caycedo
topic: Continuous Functions (Definition, Properties, Algebra of Continuity)
tags:
  - math1x03
  - calculus
  - continuity
  - lecture-note
---

# [[MATH 1X03]] 1.3 Continuous Functions

## 1. Motivation and Definition of Continuity

> [!tip] In plain words
> - **Continuous = you can draw it without lifting your pen**, written as a formula: $\lim_{x \to a} f(x) = f(a)$.
> - This one line contains **three things**: ① $f(a)$ exists ② the limit exists (left = right) ③ the two are equal. **If any one fails, the function is discontinuous.**
> - It is the condition that filters out points where "limit value $\ne$ function value", like $\chi_{\mathbb{Z}}$ last time.


### (1) Why We Need Continuity (Motivation)
* As we saw in the integer indicator function example, even when a limit exists it can differ from the actual function value at that point:
  $$\lim_{x \to 0} \chi_{\mathbb{Z}}(x) = 0 \quad \ne \quad 1 = \chi_{\mathbb{Z}}(0)$$
* From the graph's point of view, if the limit value and function value disagree, the graph "jumps" at that point or "skips" a single point.
* To handle the well-behaved functions where such breaks do not occur, we define **continuity**.

---

### (2) Continuity at a Point (Definition 1.3.2: Continuity at a Point)
For a function $f(x)$ and a real number $a \in \mathbb{R}$, $f(x)$ is said to be **continuous at $x = a$** when the following holds:

$$\lim_{x \to a} f(x) = f(a)$$

> [!info] The three detailed conditions for continuity
> That the equality above holds implies that all three of the following are satisfied:
> 1. $f(a)$ must be defined (the function value exists).
> 2. $\lim_{x \to a} f(x)$ must exist (left and right limits agree).
> 3. The two values must coincide exactly ($\lim_{x \to a} f(x) = f(a)$).

* **Continuity on all of the real numbers (Remark 1.3.3)**:
  If a function is continuous at every real number $a \in \mathbb{R}$, it is called a **continuous function**.

---

## 2. Continuity of Basic Functions

> [!tip] In plain words
> - The **basic building blocks** we will use: polynomials, $e^x$, $\sin x$ and $\cos x$ are all continuous (on their domains).
> - Why polynomials are continuous: applying the limit laws gives $\lim_{x\to b} f(x) = f(b)$ directly.


### (1) Continuity of Polynomials (Proposition 1.3.4: Continuity of Polynomials)
Every polynomial is continuous on all of $\mathbb{R}$.

> [!note] Idea of the proof
> * For a polynomial $f(x) = a_n x^n + \dots + a_1 x + a_0$, applying the sum, product and power Limit Laws gives:
>   $$\lim_{x \to b} f(x) = a_n b^n + \dots + a_1 b + a_0 = f(b)$$
> * At any $b \in \mathbb{R}$ the limit value always equals the substituted value, so polynomials are continuous.

### (2) Basic Continuous Functions We Use Often (Fact 1.3.5)
Most of the transcendental functions in calculus are continuous on their respective domains:
* Exponential functions: $e^x, 2^x, 3^x$
* Trigonometric functions: $\sin(x), \cos(x)$

---

## 3. Algebra of Continuous Functions (Proposition 1.3.6)

> [!tip] In plain words
> - **If you build with continuous functions using sums, differences, products, quotients, powers and roots, the result is continuous too** (like Lego, joining pieces doesn't break them).
> - Mind the conditions: for a quotient, **the denominator $g(a) \ne 0$**; for an even root, the inside value $f(a) > 0$.


If two functions $f(x)$ and $g(x)$ are continuous at $x = a$, then the functions built by the following operations are also continuous at $x = a$:

1. **Sum & Difference**:
   $$f(x) \pm g(x)$$
2. **Product**:
   $$f(x) \cdot g(x)$$
3. **Quotient**:
   $$\frac{f(x)}{g(x)} \quad (\text{provided } g(a) \ne 0)$$
4. **Power**:
   $$[f(x)]^n \quad (n \in \mathbb{N})$$
5. **Root**:
   $$\sqrt[n]{f(x)} \quad (\text{provided } f(a) > 0 \text{ when } n \text{ is even})$$

---

## 4. Continuity of Compositions and Computing Limits (Proposition 1.3.7 & Example 1.3.8)

> [!tip] In plain words
> - **A composition of continuous functions is continuous**: if $f$ is continuous at $a$ and $g$ is continuous at $f(a)$, then $g(f(x))$ is continuous at $a$.
> - The biggest payoff: for continuous functions **the limit can be moved inside the function** → that is, **you can simply substitute**: $\lim g(f(x)) = g(f(a))$.
> - Procedure: ① check continuity (especially denominator $\ne 0$) → ② substitute. In the example the denominator $6-\cos\pi = 7 \ne 0$, so substituting gives $\frac{0}{7} = 0$.


### (1) Continuity of Compositions (Proposition 1.3.7: Continuity of Compositions)
* If $f(x)$ is continuous at $x = a$ and $g(x)$ is continuous at $f(a)$, then:
  the composition **$(g \circ f)(x) = g(f(x))$ is also continuous at $x = a$**.
* **Key property**: if a function is continuous, you can swap the order of the limit symbol and the function symbol (the limit burrows inside the function):
  $$\lim_{x \to a} g(f(x)) = g\left(\lim_{x \to a} f(x)\right) = g(f(a))$$

---

### (2) [Example 1.3.8] Computing a Limit by Direct Substitution Using Continuity
* **Problem**: Find the following limit.
  $$\lim_{x \to \pi} \left( \frac{\sin(x)}{6 - \cos(x)} \right)$$
* **Solution**:
  1. The numerator $\sin(x)$ is a continuous function.
  2. The denominator $6 - \cos(x)$ is also continuous, and at $x = \pi$ its value is $6 - \cos(\pi) = 6 - (-1) = 7 \ne 0$.
  3. Hence by Proposition 1.3.6 the whole function $f(x)$ is continuous at $x = \pi$.
  4. By the definition of a continuous function, compute the limit by **direct substitution**:
     $$\lim_{x \to \pi} \left( \frac{\sin(x)}{6 - \cos(x)} \right) = \frac{\sin(\pi)}{6 - \cos(\pi)} = \frac{0}{6 - (-1)} = \frac{0}{7} = 0$$

---

## 5. Does the Converse Hold for Products? (Examples 1.3.9 & 1.3.11)

> [!tip] In plain words
> - Don't mix up the direction. "continuous $\times$ continuous = continuous" is true, but **the converse "if the product is continuous then each factor is continuous" is false.**
> - Counterexample 1: $x \cdot \chi_{\{0\}}(x)$ — one factor is discontinuous at $0$, yet the product is always $0$, hence continuous.
> - Counterexample 2: $\chi_{\mathbb{Z}} \cdot \tilde\chi_{\mathbb{Z}}$ — both are discontinuous at every integer, yet the product is always $0$, hence continuous.
> - Lesson: continuity is **delicate**; it can be broken or restored by manipulation.


> [!question] Question
> If the product $f(x)g(x)$ of two functions is continuous at $x = a$, must each of $f(x)$ and $g(x)$ be continuous too?
> $\rightarrow$ **No! (The converse fails)**

### (1) One Continuous, One Discontinuous, but the Product Continuous (Example 1.3.9)
* $f(x) = x$ (a continuous function)
* $g(x) = \chi_{\{0\}}(x) = \begin{cases} 1, & x = 0 \\ 0, & x \ne 0 \end{cases}$ (discontinuous at $x = 0$)
* Computing the product $f(x)g(x)$:
  * When $x = 0$: $0 \cdot 1 = 0$
  * When $x \ne 0$: $x \cdot 0 = 0$
  * That is, $f(x)g(x) \equiv 0$ (the constant function $0$)
* The product is the zero function, which is continuous everywhere.

### (2) The Extreme Case: Both Discontinuous, Yet the Product Continuous (Example 1.3.11)
* $\chi_{\mathbb{Z}}(x)$: $1$ at integers, $0$ at non-integers
* $\tilde{\chi}_{\mathbb{Z}}(x)$: $0$ at integers, $1$ at non-integers
* Both functions are discontinuous at every integer point.
* But when you multiply them, one of the two is always $0$, so:
  $$\chi_{\mathbb{Z}}(x) \cdot \tilde{\chi}_{\mathbb{Z}}(x) \equiv 0$$
* The product function is perfectly continuous on all of the real numbers.

> [!summary] Key implication (Remark 1.3.12)
> Continuity is a very delicate and fragile property: it can easily be broken by algebraic manipulation, yet it can also be restored in reverse by multiplying discontinuous functions together.