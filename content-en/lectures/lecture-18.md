---
course: MATH 1X03
lecture_date: 2026-10-21
instructor: Carlos Miguel Cordoba Caycedo
topic: Sigma Notation, Summation Formulas, Area under a Curve (Riemann Sums)
tags:
  - math1x03
  - calculus
  - integration
  - sigma-notation
  - riemann-sum
  - lecture-note
---

# [[MATH 1X03]] 4.2 Sigma Notation (Sigma Notation and Riemann Sums, Oct 21 lecture)

## 1. Sigma Notation (Definition 4.2.1)

> [!tip] In plain words
> - To handle sums with very many terms we need **efficient notation** and **rigorously proved formulas**. That is sigma ($\sum$) notation.
> - $\sum_{i=m}^{n} a_i$ says "let $i$ run from $m$ to $n$ and **add up all** the $a_i$."
>   - $m$ = the start, $n$ = the end, $i$ = the **index** (a dummy variable that **cannot be used outside** the sum), $a_i$ = the $i$-th term (which may contain $i$).

> [!abstract] Definition 4.2.1 (Sigma Notation)
> For integers $m \le n$ and real numbers $a_m, a_{m+1}, \dots, a_n$,
> $$\sum_{i=m}^{n} a_i = a_m + a_{m+1} + \cdots + a_n$$
> Here $n$ is the **end** of the summation, $m$ is the **start**, $i$ is the **index** and cannot appear outside the sum, and $a_i$ is the $i$-th term, which may depend on $i$.

---

## 2. Linearity of Sums and Telescoping Sums

> [!tip] In plain words
> - **Linearity**: a constant can be **pulled out of** the sigma, and the sigma of a sum/difference can be **split into the sum/difference of sigmas**. (Another way of saying the distributive law.)
> - **Telescoping**: a sum like $(a_2 - a_1) + (a_3 - a_2) + \cdots$ where neighboring terms **cancel in pairs** and **only the first and last remain**, like a telescope collapsing.

### (1) Linearity (Proposition 4.2.2: Linearity of Summation)
Let $a_m, \dots, a_n$ and $b_m, \dots, b_n$ be real numbers and let $c \in \mathbb{R}$ be a constant not depending on the index $i$. Then
$$\sum_{i=m}^{n} c\,a_i = c\sum_{i=m}^{n} a_i, \qquad \sum_{i=m}^{n}(a_i \pm b_i) = \sum_{i=m}^{n} a_i \pm \sum_{i=m}^{n} b_i$$

* **Proof**: Both are simply the **distributive law** and the **associativity and commutativity** of addition, applied to a sum with finitely many terms. Writing out each sum,
  $$\sum_{i=m}^{n} c\,a_i = ca_m + ca_{m+1} + \cdots + ca_n = c\left(a_m + a_{m+1} + \cdots + a_n\right) = c\sum_{i=m}^{n} a_i,$$
  $$\sum_{i=m}^{n}(a_i \pm b_i) = (a_m \pm b_m) + \cdots + (a_n \pm b_n) = (a_m + \cdots + a_n) \pm (b_m + \cdots + b_n) = \sum_{i=m}^{n} a_i \pm \sum_{i=m}^{n} b_i.$$

### (2) Telescoping Sums (Lemma 4.2.3: Telescoping Sums)
If $a_1, a_2, \dots, a_{n+1}$ are real numbers, then
$$\sum_{i=1}^{n}(a_{i+1} - a_i) = a_{n+1} - a_1$$

* **Proof**: Writing out the sum, neighboring terms cancel in pairs.
  $$\sum_{i=1}^{n}(a_{i+1} - a_i) = (a_2 - a_1) + (a_3 - a_2) + \cdots + (a_n - a_{n-1}) + (a_{n+1} - a_n).$$
  Each of $a_2, a_3, \dots, a_n$ appears **exactly once with a $+$ sign** (from the parenthesis just to its left) and **exactly once with a $-$ sign** (from the parenthesis just to its right), so all of them cancel, leaving only $a_{n+1}$ from the last parenthesis and $-a_1$ from the first.

---

## 3. Summation Formulas (Proposition 4.2.4: Summation Formulas)

> [!tip] In plain words
> - Three handy formulas to memorize: $\sum 1 = n$, $\sum i = \frac{n(n+1)}{2}$, $\sum i^2 = \frac{n(n+1)(2n+1)}{6}$.
> - **Proof recipe**: apply the telescoping sum to an expression whose difference is easy, such as $(i+1)^2 - i^2 = 2i + 1$. The left side is computed at once as $(n+1)^2 - 1$; then write the same sum out **a different way** by linearity and set the two equal, and $\sum i$ falls out. For $\sum i^2$, the same method with $(i+1)^3 - i^3$.

> [!info] Proposition 4.2.4
> For every $n \in \mathbb{N}$
> $$\sum_{i=1}^{n} 1 = n, \qquad \sum_{i=1}^{n} i = \frac{n(n+1)}{2}, \qquad \sum_{i=1}^{n} i^2 = \frac{n(n+1)(2n+1)}{6}$$

* **Proof (first)**: it is a sum of $n$ copies of $1$, so it is obvious.
* **Proof (second)**: apply the telescoping lemma with $a_i = i^2$. Since $(i+1)^2 - i^2 = 2i + 1$,
  $$\sum_{i=1}^{n}(2i+1) = \sum_{i=1}^{n}\left[(i+1)^2 - i^2\right] = (n+1)^2 - 1^2 = n^2 + 2n.$$
  On the other hand, by linearity and the first formula,
  $$\sum_{i=1}^{n}(2i+1) = 2\sum_{i=1}^{n} i + \sum_{i=1}^{n} 1 = 2\sum_{i=1}^{n} i + n.$$
  Setting the two expressions for the same sum equal,
  $$2\sum_{i=1}^{n} i + n = n^2 + 2n \implies \sum_{i=1}^{n} i = \frac{n^2 + n}{2} = \frac{n(n+1)}{2}.$$
* **Proof (third)**: apply it with $a_i = i^3$. Since $(i+1)^3 - i^3 = 3i^2 + 3i + 1$,
  $$\sum_{i=1}^{n}(3i^2 + 3i + 1) = \sum_{i=1}^{n}\left[(i+1)^3 - i^3\right] = (n+1)^3 - 1^3 = n^3 + 3n^2 + 3n.$$
  On the other hand, by linearity and the first two formulas,
  $$\sum_{i=1}^{n}(3i^2 + 3i + 1) = 3\sum_{i=1}^{n} i^2 + 3\sum_{i=1}^{n} i + \sum_{i=1}^{n} 1 = 3\sum_{i=1}^{n} i^2 + \frac{3n(n+1)}{2} + n.$$
  Setting the two expressions equal and solving for $\sum i^2$,
  $$3\sum_{i=1}^{n} i^2 = n^3 + 3n^2 + 3n - n - \frac{3n(n+1)}{2} = n^3 + 3n^2 + 2n - \frac{3n^2 + 3n}{2} = \frac{2n^3 + 3n^2 + n}{2},$$
  so
  $$\sum_{i=1}^{n} i^2 = \frac{2n^3 + 3n^2 + n}{6} = \frac{n(2n^2 + 3n + 1)}{6} = \frac{n(n+1)(2n+1)}{6} \quad (\because 2n^2 + 3n + 1 = (n+1)(2n+1)).$$

---

## 4. From Sums to Limits: Examples

> [!tip] In plain words
> - The **order** for finding the limit of a sum: ① for a fixed $n$, turn **the sum into closed form** (a formula) → ② take the limit of that expression as $n \to \infty$.
> - ⚠️ **Do not take the limit before reducing the sum to closed form.** As $n \to \infty$ the sum has more and more terms, so there is no such thing as a "term-by-term limit," and adding infinitely many (generally nonzero) numbers **may not even converge**.

### [Example 4.2.5] $\displaystyle\lim_{n \to \infty}\sum_{i=1}^{n}\frac{3}{n}\left[\left(\frac{i}{n}\right)^2 + 1\right]$
* Simplifying the sum for a fixed $n$: expanding and using linearity,
  $$\sum_{i=1}^{n}\frac{3}{n}\left[\left(\frac{i}{n}\right)^2 + 1\right] = \sum_{i=1}^{n}\left(\frac{3i^2}{n^3} + \frac{3}{n}\right) = \sum_{i=1}^{n}\frac{3i^2}{n^3} + \sum_{i=1}^{n}\frac{3}{n}.$$
* $\frac{3}{n^3}$ and $\frac{3}{n}$ do not depend on $i$, so they come out of the sums:
  $$= \frac{3}{n^3}\sum_{i=1}^{n} i^2 + \frac{3}{n}\sum_{i=1}^{n} 1.$$
* By the summation formulas (Proposition 4.2.4),
  $$= \frac{3}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} + \frac{3}{n}\cdot n = \frac{(n+1)(2n+1)}{2n^2} + 3 = \frac{2n^2 + 3n + 1}{2n^2} + 3.$$
* Therefore
  $$\lim_{n \to \infty}\sum_{i=1}^{n}\frac{3}{n}\left[\left(\frac{i}{n}\right)^2 + 1\right] = \lim_{n \to \infty}\left(\frac{2n^2 + 3n + 1}{2n^2} + 3\right) = 1 + 3 = 4,$$
  (since $\frac{2n^2 + 3n + 1}{2n^2} = 1 + \frac{3}{2n} + \frac{1}{2n^2} \to 1$.)

### [Example 4.2.7] The Value of $\displaystyle\sum_{i=1}^{n}\left[(1+i)^3 - i^3\right]$ (Two Methods)
We compute the same value **two ways**, checking the summation formulas and the telescoping lemma against each other.

* **Direct computation**: by the binomial theorem, $(1+i)^3 - i^3 = (1 + 3i + 3i^2 + i^3) - i^3 = 1 + 3i + 3i^2$. By linearity and the summation formulas,
  $$\sum_{i=1}^{n}(1 + 3i + 3i^2) = n + 3\cdot\frac{n(n+1)}{2} + 3\cdot\frac{n(n+1)(2n+1)}{6} = n + \frac{3n(n+1)}{2} + \frac{n(n+1)(2n+1)}{2}.$$
  Over a common denominator this is $\frac{2n + 3n(n+1) + n(n+1)(2n+1)}{2}$. Expanding the numerator: $3n(n+1) = 3n^2 + 3n$ and $n(n+1)(2n+1) = 2n^3 + 3n^2 + n$, so the numerator is $2n + (3n^2 + 3n) + (2n^3 + 3n^2 + n) = 2n^3 + 6n^2 + 6n$. Dividing by $2$,
  $$\sum_{i=1}^{n}(1 + 3i + 3i^2) = n^3 + 3n^2 + 3n.$$
* **Telescoping**: applying Lemma 4.2.3 with $a_i = i^3$,
  $$\sum_{i=1}^{n}\left[(1+i)^3 - i^3\right] = (n+1)^3 - 1^3 = (n^3 + 3n^2 + 3n + 1) - 1 = n^3 + 3n^2 + 3n.$$
* The results of the two methods **agree**.

---

## 5. The Definition of Area Under a Curve: Riemann Sums (Definition 4.2.8)

> [!tip] In plain words
> - With the tools for finite sums ready, we return to a general curve.
> - Divide $[a, b]$ into $n$ pieces of width $\Delta x = \frac{b-a}{n}$, pick one **sample point** (the place where the height is measured) in each piece, and **add up (height × width)**: that is the **Riemann sum**. The limit as $n \to \infty$ is the area under the curve.
> - This limit must exist and give **the same value however the sample points are chosen**. For ordinary well-behaved functions, right endpoints, left endpoints and midpoints all give the same limit (Remark 4.2.9).

> [!abstract] Definition 4.2.8 (Area Under a Curve)
> Suppose $f(x) \ge 0$ on $[a, b]$. Fix $n \in \mathbb{N}$ and divide $[a, b]$ into $n$ subintervals of equal width $\Delta x = \frac{b-a}{n}$ using the points $x_i = a + i\,\Delta x$ ($i = 0, 1, \dots, n$, i.e. $x_0 = a$, $x_n = b$), and in each subinterval $[x_{i-1}, x_i]$ choose a **sample point** $x_i^* \in [x_{i-1}, x_i]$. The **area** under the graph of $f$ on $[a, b]$ is
> $$A = \lim_{n \to \infty}\left(\sum_{i=1}^{n} f(x_i^*)\,\Delta x\right)$$
> (provided this limit exists and does not depend on the choice of the sample points $x_i^*$). This kind of sum is called a **Riemann sum**.

> [!note] Remark 4.2.9
> If $f$ is "well-behaved" on $[a, b]$, the choice of sample points $x_i^*$ turns out not to matter: right endpoints, left endpoints, midpoints, or **any other choice gives the same limit**. We verify this directly for both endpoint choices in Example 4.2.10 below.

### [Example 4.2.10] The Area Under $f(x) = x^2$ on $[0, 1]$: (a) Right Endpoints, (b) Left Endpoints
* Since $a = 0$, $b = 1$, $\Delta x = \frac{1-0}{n} = \frac1n$ and $x_i = 0 + i\cdot\frac1n = \frac in$.

**(a) Right endpoints** ($x_i^* = x_i = \frac in$):
$$R_n = \sum_{i=1}^{n} f(x_i)\Delta x = \sum_{i=1}^{n}\left(\frac in\right)^2\cdot\frac1n = \frac{1}{n^3}\sum_{i=1}^{n} i^2 = \frac{1}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} = \frac{(n+1)(2n+1)}{6n^2}$$
(using the summation formulas). Expanding the numerator,
$$R_n = \frac{2n^2 + 3n + 1}{6n^2} = \frac13 + \frac{1}{2n} + \frac{1}{6n^2}, \quad \text{so} \quad \lim_{n \to \infty} R_n = \frac13.$$

**(b) Left endpoints** ($x_i^* = x_{i-1} = \frac{i-1}{n}$):
$$L_n = \sum_{i=1}^{n} f(x_{i-1})\Delta x = \sum_{i=1}^{n}\left(\frac{i-1}{n}\right)^2\cdot\frac1n = \frac{1}{n^3}\sum_{i=1}^{n}(i-1)^2.$$
Expanding $(i-1)^2 = i^2 - 2i + 1$ and using linearity,
$$L_n = \frac{1}{n^3}\left[\sum_{i=1}^{n} i^2 - 2\sum_{i=1}^{n} i + \sum_{i=1}^{n} 1\right] = \frac{1}{n^3}\left[\frac{n(n+1)(2n+1)}{6} - 2\cdot\frac{n(n+1)}{2} + n\right].$$
The last two terms combine as $-n(n+1) + n = -n^2 - n + n = -n^2$, so
$$L_n = \frac{1}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} - \frac{n^2}{n^3} = R_n - \frac1n.$$
Therefore
$$\lim_{n \to \infty} L_n = \lim_{n \to \infty}\left(R_n - \frac1n\right) = \frac13 - 0 = \frac13.$$

* **Both endpoint choices give the same area $A = \frac13$**, consistent with Definition 4.2.8 (since $f(x) = x^2$ is continuous).
* (Figure 4.8: for $n = 5$, with **right endpoints** every rectangle lies **above** the curve, and with **left endpoints** every rectangle lies **below** the curve. The first left-endpoint rectangle has height $f(0) = 0$ and degenerates to a segment.)

> [!summary] Conclusion of the Oct 21 lecture
> Using the **linearity** and **telescoping** of sigma notation, we proved the formulas for $\sum 1, \sum i, \sum i^2$, and with them **reduced the Riemann sum to closed form and then took the limit** to find the area $\frac13$ corresponding to $\int_0^1 x^2\,dx$. (Ends at lecture-note p. 96: "This is where we ended on October 21st, 2026")
