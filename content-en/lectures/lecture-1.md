---
course: MATH 1X03
lecture_date: 2026-09-09
instructor: Carlos Miguel Cordoba Caycedo
topic: Limits of Functions (Epsilon-Delta Definition & One-Sided Limits)
tags:
  - math1x03
  - calculus
  - limits
  - lecture-note
---

# [[MATH 1X03]] 1.1 The Limit of a Function (Sept 9 lecture)

## 1. The Limit of a Function: Intuitive Idea vs. Rigorous Definition

> [!tip] In plain words
> - **What is a limit?** As $x$ gets closer and closer to $a$ (with $x \ne a$), it asks **which single value $L$ $f(x)$ is approaching**.
> - **The most important point**: a limit only looks at "where does it go near $a$?" The value $f(a)$ at $a$ may be **missing or different** — it doesn't matter.
> - **Why do we need $\epsilon$-$\delta$?** Because "gets arbitrarily close" is far too vague mathematically. So we turn it into a game.
>   - Your opponent challenges you: "get the output within error $\epsilon$" ($\epsilon$ can be as small as they like).
>   - You answer: "then just keep the input within $\delta$ of $a$."
>   - **If you can always find a $\delta$ that wins, whatever $\epsilon$ they pick**, the limit is $L$.
> - ⚠️ Order matters: **$\epsilon$ is given first, and $\delta$ is chosen in response** ($\delta$ depends on $\epsilon$).


### (1) Informal Description
* For a function $f(x)$, when the input $x$ gets arbitrarily close to a value $a$ (with $x \ne a$) and the output $f(x)$ gets arbitrarily close to a single definite real number $L$, we write:
  $$\lim_{x \to a} f(x) = L$$
* **Key caution**: whether $f(a)$ is actually defined (or even exists) has nothing to do with whether the limit exists.

> [!danger] The limits of mathematical rigor
> Everyday phrases like "approaching" and "close to" are only qualitative descriptions; they are not rigorous logic on which a mathematical theory can be built. To pin this down quantitatively and logically we need the **$\epsilon$-$\delta$ definition**.

---

### (2) Rigorous Definition (Definition 1.1.1: Limit of a Function)
For a real function $f(x)$ and $a, L \in \mathbb{R}$, **$\lim_{x \to a} f(x) = L$** means that the following condition holds:

$$\forall \epsilon > 0, \; \exists \delta > 0 \quad \text{such that} \quad |x - a| < \delta \implies |f(x) - L| < \epsilon$$

* **Intuitive reading of the symbols**:
  * $\epsilon$ (epsilon): the tolerance radius for the output (the maximum distance $f(x)$ may stray from $L$).
  * $\delta$ (delta): the control radius for the input (how far $x$ is from $a$).
  * **Mathematical meaning**: no matter how absurdly small a positive $\epsilon$ your opponent demands, we can find a suitable $\delta > 0$ and, simply by confining $x$ to within $\delta$ of $a$, always force $f(x)$ to land within the target error $\epsilon$.

---

## 2. Basic Examples and Proof Technique

> [!tip] In plain words
> - **Proof recipe (think backwards)**: ① rewrite the goal $|f(x)-L| < \epsilon$ as an expression in $|x-a|$ → ② that expression suggests a candidate $\delta$ → ③ check that this $\delta$ really works.
> - Example 1.1.2: $|2x-2| = 2|x-1|$, so for $2|x-1| < \epsilon$ we need $|x-1| < \epsilon/2$ → **$\delta = \epsilon/2$**.
> - Example 1.1.3: in a limit, $x \ne 1$, so the denominator $x-1 \ne 0$. We can therefore safely **cancel** and get $x+1 \to 2$. (The graph is $y = x+1$ with a single point punched out.)


### [Example 1.1.2] The Basic Form of a Rigorous $\epsilon$-$\delta$ Proof

* **Problem**: Use the definition to prove the following limit.
  $$\lim_{x \to 1} (2x) = 2$$

* **Proof**:
  1. Suppose an arbitrary positive number $\epsilon > 0$ is given.
  2. Our goal is to find $\delta > 0$ such that $|x - 1| < \delta$ implies $|(2x) - 2| < \epsilon$.
  3. Simplifying the target inequality algebraically:
     $$|2x - 2| = |2(x - 1)| = 2|x - 1|$$
     So for $2|x - 1| < \epsilon$ to hold, we need:
     $$|x - 1| < \frac{\epsilon}{2}$$
  4. Therefore take **$\delta = \frac{\epsilon}{2}$**.
  5. Indeed, if $|x - 1| < \delta = \frac{\epsilon}{2}$, then:
     $$|2x - 2| = 2|x - 1| < 2 \cdot \left(\frac{\epsilon}{2}\right) = \epsilon$$
     holds, so by the definition $\lim_{x \to 1} (2x) = 2$. $\blacksquare$

---

### [Example 1.1.3] Computing a Limit by Algebraic Cancellation

* **Problem**: Find $\lim_{x \to 1} \frac{x^2 - 1}{x - 1}$.
* **Solution**:
  * In computing the limit, $x$ merely approaches $1$ and $x \ne 1$, so the denominator is not $0$.
  * Factor the numerator and cancel:
    $$\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = \lim_{x \to 1} \frac{(x - 1)(x + 1)}{x - 1} = \lim_{x \to 1} (x + 1) = 1 + 1 = 2$$

---

## 3. The Indicator Function and Non-Existence of Limits

> [!tip] In plain words
> - The **indicator function $\chi_A$** is a **switch function** that says "1 if you belong to the set $A$, 0 otherwise."
> - $\chi_{\mathbb{R}^{\ge 0}}$ stays $0$ to the left of $0$ and stays $1$ to the right, so the destination depends on which side you approach from. → **It does not settle on one value, so the limit does not exist (DNE)**.


### (1) Definition of the Indicator Function (Definition 1.1.4)
For a set $A \subseteq \mathbb{R}$, the function that tells whether an element $x$ belongs to $A$ is called the **indicator function** (or characteristic function):

$$\chi_A(x) = \begin{cases} 1, & x \in A \\ 0, & x \notin A \end{cases}$$

---

### (2) Limits Clashing by Direction of Approach (Example 1.1.5)
* **Problem**: For $A = \mathbb{R}^{\ge 0} = \{x \in \mathbb{R} : x \ge 0\}$, does the following limit exist?
  $$\lim_{x \to 0} \chi_{\mathbb{R}^{\ge 0}}(x)$$

* **Analysis**:
  * Approaching $0$ from the left ($x < 0$): the function value stays $0$, so the target value is $0$.
  * Approaching $0$ from the right ($x \ge 0$): the function value stays $1$, so the target value is $1$.
* **Conclusion**: the target values conflict depending on the path of approach (left/right), so **$\lim_{x \to 0} \chi_{\mathbb{R}^{\ge 0}}(x)$ does not exist (Does Not Exist, DNE)**.

---

## 4. Uniqueness of Limits and One-Sided Limits

> [!tip] In plain words
> - **Uniqueness**: if a limit exists, the destination is **exactly one**. It cannot be two values at once.
> - **Left-hand limit $a^-$** = approach from the left only; **right-hand limit $a^+$** = approach from the right only.
> - ⭐ **The most-used test**: the limit exists $\iff$ **left limit = right limit** (both exist and are equal). To show a limit is DNE, just show that left and right differ.


### (1) Uniqueness of Limits (Proposition 1.1.6)
* If the limit of $f(x)$ as $x \to a$ exists, that limit value $L$ is **unique**. (That is, it cannot have two or more different limit values at the same time.)

---

### (2) Definition of One-Sided Limits (Definition 1.1.7)
* **Left-hand limit**:
  * The value $f(x)$ converges to as $x$ approaches $a$ while staying $x < a$.
  * Notation: $$\lim_{x \to a^-} f(x)$$
* **Right-hand limit**:
  * The value $f(x)$ converges to as $x$ approaches $a$ while staying $x > a$.
  * Notation: $$\lim_{x \to a^+} f(x)$$

> [!note] Remark 1.1.10 ($\epsilon$-$\delta$ definition of one-sided limits)
> In the condition $|x - a| < \delta$ of the ordinary limit:
> * the right-hand limit restricts to **$0 < x - a < \delta$**;
> * the left-hand limit restricts to **$-\delta < x - a < 0$** (that is, $a - \delta < x < a$).

---

### (3) Necessary and Sufficient Condition for the Limit to Exist (Proposition 1.1.9) ⭐⭐⭐

The existence of the two-sided limit is exactly equivalent to the left and right limits agreeing:

$$\lim_{x \to a} f(x) = L \iff \left( \lim_{x \to a^-} f(x) = L \quad \text{and} \quad \lim_{x \to a^+} f(x) = L \right)$$

* **Revisiting Example 1.1.8**:
  $$\lim_{x \to 0^-} \chi_{\mathbb{R}^{\ge 0}}(x) = 0 \quad \ne \quad 1 = \lim_{x \to 0^+} \chi_{\mathbb{R}^{\ge 0}}(x)$$
  Since the left and right limits differ, by Proposition 1.1.9 the overall limit does not exist.

---

## 5. The Gap Between the Limit Value and the Function Value (where the Sept 9 lecture ended)

> [!tip] In plain words
> - The one-line takeaway of this lecture: **the "limit value" and the "function value" are separate things.**
>   - limit value = the **height the graph is heading toward** near $a$
>   - function value = the **height of the point actually plotted** at $a$
> - $\chi_{\mathbb{Z}}$ is $0$ everywhere near $0$ (limit $0$), yet at $0$ itself it is $1$. Demanding that these two **coincide** is what we will call **continuity** next.


### [Example 1.1.11] The Limit of the Integer Indicator Function $\chi_{\mathbb{Z}}(x)$
* **Problem**: For the indicator function of the integers $\mathbb{Z}$, find $\lim_{x \to 0} \chi_{\mathbb{Z}}(x)$.
* **Solution**:
  * Looking just around $x = 0$ (a punctured neighborhood, i.e. $x \ne 0$), $x$ is a non-integer real number.
  * So near $x \ne 0$ the function value is always $\chi_{\mathbb{Z}}(x) = 0$.
  * Left-hand limit:
    $$\lim_{x \to 0^-} \chi_{\mathbb{Z}}(x) = 0$$
  * Right-hand limit:
    $$\lim_{x \to 0^+} \chi_{\mathbb{Z}}(x) = 0$$
  * Since the left and right limits agree at $0$:
    $$\lim_{x \to 0} \chi_{\mathbb{Z}}(x) = 0$$

---

### [Key Implication] Remark 1.1.12 $\rightarrow$ The Need for "Continuity"

* In the example above, the actual function value at $x=0$ is:
  $$\chi_{\mathbb{Z}}(0) = 1 \quad (\because 0 \in \mathbb{Z})$$
* So the following mismatch is observed:
  $$\lim_{x \to 0} \chi_{\mathbb{Z}}(x) = 0 \quad \ne \quad 1 = \chi_{\mathbb{Z}}(0)$$

> [!summary] Final conclusion of the Sept 9 lecture (Remark 1.1.12)
> Even if the limit value exists, it is not necessarily equal to the actual function value $f(a)$ at that point.
> 
> The concept defined to bridge the logical gap between "the limit $\lim_{x \to a} f(x)$ existing" and "that limit value coinciding exactly with the actual function value $f(a)$" is precisely **"continuity"**, which we will study in the next unit.