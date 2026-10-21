---
course: MATH 1X03
lecture_date: 2026-10-07
instructor: Carlos Miguel Cordoba Caycedo
topic: Indeterminate Forms and L'Hospital's Rule
tags:
  - math1x03
  - calculus
  - lhospital
  - indeterminate-forms
  - lecture-note
---

# [[MATH 1X03]] 3.6 Indeterminate Forms and L'Hospital's Rule (Oct 7 lecture)

## 1. Indeterminate Forms and L'Hospital's Rule (Definition 3.6.1, Theorem 3.6.2)

> [!tip] In plain words
> - We used the **quotient law** of limits only when the limit of the denominator is not $0$. But if in $\frac{f}{g}$ the **numerator and denominator both go to $0$** or **both go to $\pm\infty$**, the limit values alone cannot tell you the result. Such a shape is called an **indeterminate form** and is written $\frac{0}{0}$ or $\frac{\infty}{\infty}$.
> - What matters then is **which one goes to $0$ (or $\infty$) faster**, and the tool that measures that "speed" is the **derivative**.
> - **L'Hospital's rule**: if it is an indeterminate form, **differentiate the numerator and denominator separately** (it is not the quotient rule!) and find the limit again. If that limit exists, it equals the original limit.
> - 🚨 **Always check first that it really is an indeterminate form ($\frac{0}{0}$ or $\frac{\infty}{\infty}$)**. Using it on a non-indeterminate form gives a wrong answer.

### (1) Definition of Indeterminate Forms (Definition 3.6.1)
* If $\lim_{x \to a} f(x) = \lim_{x \to a} g(x) = 0$, then $\lim_{x \to a} \frac{f(x)}{g(x)}$ is an **indeterminate form of type $\frac{0}{0}$**.
* If $f(x) \to \pm\infty$ and $g(x) \to \pm\infty$ ($x \to a$), it is an **indeterminate form of type $\frac{\infty}{\infty}$**.
* In either case, the limits of $f$ and $g$ alone cannot give the limit of the quotient.

### (2) L'Hospital's Rule (Theorem 3.6.2: L'Hospital's Rule)
Suppose $f, g$ are differentiable on an open interval containing $a$ (except possibly at $a$ itself), $g'(x) \ne 0$ on that interval (except possibly at $a$), and $\lim_{x \to a} \frac{f(x)}{g(x)}$ is of type $\frac{0}{0}$ or $\frac{\infty}{\infty}$. If $\lim_{x \to a} \frac{f'(x)}{g'(x)}$ **exists** (as a finite number or $\pm\infty$), 
$$\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}$$

> [!note] Remark 3.6.3
> * The proof needs a generalization of the MVT, the **Cauchy Mean Value Theorem**, and is beyond the scope of this lecture.
> * It holds equally for one-sided limits and for limits as $x \to \pm\infty$.
> * ⚠️ **Before applying the rule you must check that the limit really is $\frac{0}{0}$ or $\frac{\infty}{\infty}$.** Differentiating numerator and denominator separately for a limit that is not indeterminate is **simply wrong**.

---

## 2. Basic Examples: $\frac{\infty}{\infty}$ and $\frac{0}{0}$

### [Example 3.6.4] $\lim_{x \to \infty} \frac{\sqrt{x}}{1 + e^x}$
* As $x \to \infty$, $\sqrt{x} \to \infty$ and $1 + e^x \to \infty$ → **type $\frac{\infty}{\infty}$**.
* $f(x) = \sqrt{x}$, $g(x) = 1 + e^x$: $f'(x) = \frac{1}{2\sqrt{x}}$, $g'(x) = e^x$.
* L'Hospital:
  $$\lim_{x \to \infty} \frac{\sqrt{x}}{1 + e^x} = \lim_{x \to \infty} \frac{1/(2\sqrt{x})}{e^x} = \lim_{x \to \infty} \frac{1}{2\sqrt{x}\,e^x} = 0$$
  (since the denominator $2\sqrt{x}\,e^x \to \infty$)

### [Example 3.6.5] $\lim_{x \to \pi/4} \frac{\sin(x) - \cos(x)}{\tan(x) - 1}$
* At $x = \frac{\pi}{4}$ the numerator is $\frac{\sqrt{2}}{2} - \frac{\sqrt{2}}{2} = 0$ and the denominator is $1 - 1 = 0$ → **type $\frac{0}{0}$**.
* $f' = \cos(x) + \sin(x)$, $g' = \sec^2(x)$.
* L'Hospital:
  $$\lim_{x \to \pi/4} \frac{\cos(x) + \sin(x)}{\sec^2(x)} = \frac{\cos(\pi/4) + \sin(\pi/4)}{\sec^2(\pi/4)}$$
  * Numerator: $\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2} = \sqrt{2}$
  * Denominator: $\sec(\pi/4) = \frac{1}{\cos(\pi/4)} = \frac{2}{\sqrt{2}} = \sqrt{2}$, so $\sec^2(\pi/4) = 2$
  * So the limit is $\frac{\sqrt{2}}{2}$.

---

## 3. Indeterminate Forms That Need Rewriting: $\infty - \infty$, $\infty \cdot 0$, $1^\infty$

> [!tip] In plain words
> L'Hospital applies **only to fraction forms** ($\frac{0}{0}$, $\frac{\infty}{\infty}$). Other indeterminate forms are **first turned into a fraction** and then used.
> - $\infty - \infty$ → **combine over a common denominator** into one fraction.
> - $\infty \cdot 0$ → move one factor into the denominator (like $x = \frac{1}{1/x}$) to make a fraction.
> - $1^\infty$, $0^0$, $\infty^0$ → **take $\ln$ of both sides** to make a product ($\infty \cdot 0$), turn it into a fraction, and at the end **undo it with $e^{(\cdot)}$.**

### [Example 3.6.6] $\lim_{x \to 0^+}\left(\frac{1}{x} - \frac{1}{e^x - 1}\right)$ — type $\infty - \infty$
1. L'Hospital cannot be used directly, so **combine over a common denominator**:
   $$\frac{1}{x} - \frac{1}{e^x - 1} = \frac{(e^x - 1) - x}{x(e^x - 1)} = \frac{e^x - x - 1}{xe^x - x}$$
2. As $x \to 0^+$ both numerator and denominator go to $0$ → **type $\frac{0}{0}$**.
3. With $f = e^x - x - 1$ and $g = xe^x - x$, $f' = e^x - 1$ and $g' = e^x + xe^x - 1 = e^x(1 + x) - 1$ (product rule). L'Hospital, first time:
   $$\lim_{x \to 0^+} \frac{e^x - 1}{e^x(1+x) - 1}$$
4. Substituting $x = 0$ gives $\frac{1-1}{1\cdot 1 - 1} = \frac{0}{0}$ → **L'Hospital once more**. $f_2 = e^x - 1 \Rightarrow f_2' = e^x$, $g_2 = e^x(1+x) - 1 \Rightarrow g_2' = e^x(1+x) + e^x = e^x(2 + x)$.
   $$\lim_{x \to 0^+} \frac{e^x}{e^x(2 + x)} = \lim_{x \to 0^+} \frac{1}{2 + x} = \frac{1}{2}$$

### [Example 3.6.7] $\lim_{x \to \infty} x\sin\left(\frac{\pi}{x}\right)$ — type $\infty \cdot 0$
1. As $x \to \infty$, $x \to \infty$ and $\sin(\pi/x) \to \sin 0 = 0$ → type $\infty \cdot 0$.
2. Write $x = \frac{1}{1/x}$ to make a fraction:
   $$x\sin\left(\frac{\pi}{x}\right) = \frac{\sin(\pi/x)}{1/x}$$
3. Numerator and denominator both $\to 0$: **type $\frac{0}{0}$**. With $f = \sin(\pi/x)$ and $g = 1/x$, the chain rule gives $f' = \cos(\pi/x)\cdot\left(-\frac{\pi}{x^2}\right)$ and $g' = -\frac{1}{x^2}$.
4. L'Hospital:
   $$\lim_{x \to \infty} \frac{\cos(\pi/x)\cdot(-\pi/x^2)}{-1/x^2} = \lim_{x \to \infty} \pi\cos\left(\frac{\pi}{x}\right) = \pi\cos(0) = \pi$$

### [Example 3.6.8] $\lim_{x \to 0^+} (4x + 1)^{\cot(x)}$ — type $1^\infty$
1. As $x \to 0^+$, the base $4x + 1 \to 1$ and the exponent $\cot(x) \to \infty$ → **type $1^\infty$**.
2. Let $y = (4x+1)^{\cot(x)}$ and **take $\ln$ of both sides**:
   $$\ln(y) = \cot(x)\cdot\ln(4x + 1)$$
3. This is type $\infty \cdot 0$. Write $\cot(x) = \frac{1}{\tan(x)}$ to get
   $$\lim_{x \to 0^+} \ln(y) = \lim_{x \to 0^+} \frac{\ln(4x+1)}{\tan(x)}$$
   → at $x = 0$ numerator and denominator both vanish: **type $\frac{0}{0}$**.
4. L'Hospital: $f = \ln(4x+1) \Rightarrow f' = \frac{4}{4x+1}$, $g = \tan(x) \Rightarrow g' = \sec^2(x)$.
   $$\lim_{x \to 0^+} \frac{4/(4x+1)}{\sec^2(x)} = \frac{4/1}{\sec^2(0)} = \frac{4}{1} = 4$$
5. So $\lim \ln(y) = 4$. Since $e^x$ is continuous, we can pass the limit inside:
   $$\lim_{x \to 0^+} y = \lim_{x \to 0^+} e^{\ln(y)} = e^{\lim \ln(y)} = e^4$$

> [!note] Remark 3.6.9: The Three Families of Indeterminate Forms
> 1. **Quotients**: $\frac{0}{0}$, $\pm\frac{\infty}{\infty}$ → apply L'Hospital **directly**.
> 2. **Products and differences**: $0 \cdot \infty$, $\infty - \infty$ → **rewrite** as a fraction, then apply.
> 3. **Exponentials**: $0^0$, $\infty^0$, $1^\infty$ → take $\ln$ to make a product, rewrite, and at the end $e^{(\cdot)}$.

> [!summary] Conclusion of the Oct 7 lecture (ends at lecture-note p. 70)
> If an indeterminate form is a fraction ($\frac{0}{0}$, $\frac{\infty}{\infty}$), differentiate numerator and denominator separately to find the limit (repeatable if once is not enough). Other indeterminate forms are turned into fractions by combining fractions, taking reciprocals, or taking $\ln$. **Always check that it is indeterminate before applying.**
