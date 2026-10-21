# Foundations: Notation · Proofs · Mindset

## 0. How to Use This Tab

> [!abstract] Purpose
> MATH 1X03 is different from high-school calculus, where you "memorize formulas and compute." On exams, most of the marks come from **writing definitions exactly, checking the conditions of a theorem, and explaining in sentences why something is true**. This tab collects, in one place, what you should know before reading Lecture 1: (1) notation, (2) logic, (3) how to write up proofs, and (4) the shift in mindset.

* **You don't have to read in order.** At first, read only §1 (notation) and §6 (the changed mindset), and as you attend lectures, open §4 (the catalog of proof types) like a dictionary.
* The ▶ buttons in the text open visualizations where you can play with the concept directly.
* Examples in this tab marked **"from the notes"** are taken from the lecture notes; those without the mark are ones I added so you can practice the same technique. If the answer format the professor requires is different, **the professor's format takes priority**.

---

## 1. Dictionary of Mathematical Notation

### (1) Number Systems and Sets

| Symbol | How to read it | Meaning · example |
| :--- | :--- | :--- |
| $\mathbb{N}$ | natural numbers | $\{1, 2, 3, \dots\}$ (textbooks differ on whether $0$ is included — follow the definition in the notes) |
| $\mathbb{Z}$ | integers | $\{\dots, -2, -1, 0, 1, 2, \dots\}$ (German *Zahlen*) |
| $\mathbb{Q}$ | rational numbers | numbers of the form $\frac{p}{q}$ ($p, q \in \mathbb{Z},\ q \ne 0$) (*Quotient*) |
| $\mathbb{R}$ | real numbers | every number on the number line. **It has no gaps (completeness)** — why the Intermediate Value Theorem holds |
| $\mathbb{R}^{\ge 0}$ | non-negative reals | $\{x \in \mathbb{R} : x \ge 0\}$ (notes Example 1.1.5) |
| $\infty$ | infinity | **Not a number.** A symbol for the state of "growing without bound" |
| $\in$, $\notin$ | belongs to / does not belong to | $\sqrt{2} \in \mathbb{R}$, $\sqrt{2} \notin \mathbb{Q}$ |
| $\subseteq$, $\subset$ | subset | $\mathbb{Z} \subseteq \mathbb{Q} \subseteq \mathbb{R}$ |
| $\cup$, $\cap$ | union, intersection | $(-\infty, 0) \cup (0, \infty) = \mathbb{R} \setminus \{0\}$ |
| $A \setminus B$ | set difference | elements that belong to $A$ but not to $B$ |
| $\emptyset$ | empty set | the set with no elements |
| $\{x \in A : P(x)\}$ | set-builder notation | "those elements $x$ of $A$ that satisfy $P(x)$" |
| $[a, b]$ | closed interval | $\{x : a \le x \le b\}$, endpoints **included** |
| $(a, b)$ | open interval | $\{x : a < x < b\}$, endpoints **excluded** (don't confuse with the coordinate $(a, b)$) |
| $[a, b)$, $(a, b]$ | half-open interval | includes only one endpoint |
| $\mathbb{R}^2$ | the plane | all ordered pairs $(x, y)$ |

### (2) Logic Symbols

| Symbol | How to read it | Meaning · example |
| :--- | :--- | :--- |
| $\forall$ | for all | $\forall \epsilon > 0$ : for **every** positive $\epsilon$ |
| $\exists$ | there exists | $\exists \delta > 0$ : there is **at least one** positive $\delta$ satisfying the condition |
| $\exists!$ | there exists a unique | **exactly one** thing satisfies the condition |
| $\wedge$, $\vee$ | and / or | in mathematics $\vee$ is the **inclusive or** (true even if both hold) |
| $\neg$ | negation (not) | $\neg (x > 0) \iff x \le 0$ |
| $P \implies Q$ | if $P$ then $Q$ | when $P$ is true, $Q$ is true too. **If $P$ is false it claims nothing** |
| $P \iff Q$ | $P$ if and only if $Q$ | **both** $P \implies Q$ and $Q \implies P$ hold (iff) |
| $\therefore$ | therefore | a mark leading to the conclusion |
| $\because$ | because | a mark giving the reason |
| such that / s.t. | satisfying | $\exists \delta > 0$ such that $\dots$ means "there exists a $\delta > 0$ satisfying …" |
| $:=$ | is defined as | $f(x) := e^x + x^2 \cos x$ ("**define** $f$ by the right-hand expression") |
| $\blacksquare$ , $\square$ , QED | end of proof | placed at the end of the last line of a proof |
| $\text{WLOG}$ | without loss of generality | "the other cases work the same way, so we treat just one case" |
| $\text{iff}$ | if and only if | same meaning as $\iff$ |

### (3) Function · Limit · Inequality Symbols

| Symbol | Meaning · points to watch |
| :--- | :--- |
| $f : A \to B$ | a function assigning to each element of $A$ exactly one element of $B$. $A$ = the domain |
| $x \mapsto f(x)$ | "sends $x$ to $f(x)$" ($\to$ is between sets, $\mapsto$ is between elements) |
| $f \circ g$ | composition $(f \circ g)(x) = f(g(x))$. **The inner $g$ is applied first** |
| $f^{-1}$ | inverse function. It is not $\frac{1}{f}$ (e.g. $\tan^{-1}$ = arctan) |
| $\lim_{x \to a} f(x) = L$ | as $x \ne a$ approaches $a$, $f(x)$ approaches $L$. **Unrelated to $f(a)$** |
| $\lim_{x \to a^{+}}$, $\lim_{x \to a^{-}}$ | right-hand / left-hand limit (approaching only from the $x > a$ side / the $x < a$ side) |
| $\lim_{x \to \infty}$ | as $x$ grows without bound. There is no point $x = \infty$ |
| $\lvert x \rvert$ | absolute value. $\lvert x - a \rvert$ is **the distance between $x$ and $a$ on the number line** |
| $\lvert x - a \rvert < \delta$ | $a - \delta < x < a + \delta$ (an interval of radius $\delta$ centered at $a$) |
| $\epsilon$ , $\delta$ | conventional symbols for arbitrarily small positive numbers (ε = output tolerance, δ = input control radius) |
| $\min\{a, b\}$ , $\max\{a, b\}$ | the smaller / larger of the two. Often appears in proofs in the form $\delta = \min\{1, \frac{\epsilon}{5}\}$ |
| $f'(a)$ , $\frac{df}{dx}$ , $\frac{d}{dx}$ | the derivative (different notations for the same thing) |
| $f'_{+}(a)$ , $f'_{-}(a)$ | right-hand / left-hand derivative |
| $\approx$ vs $=$ | $\approx$ means approximation (not used in proofs). A limit value is **equality**, not an approximation |
| $\ne$ , $\le$ , $\ge$ | not equal / at most / at least. **Distinguish ≤ from <** |
| $\lfloor x \rfloor$ | floor function (if it appears in a lecture, follow the definition in the notes) |

> [!tip] The Triangle Inequality — the inequality used most often in proofs
> $$\lvert a + b \rvert \le \lvert a \rvert + \lvert b \rvert, \qquad \lvert a - c \rvert \le \lvert a - b \rvert + \lvert b - c \rvert$$
> The second form says "the distance from $a$ to $c$ cannot be longer than the distance going via $b$." It is used in the proof of uniqueness of limits, the sum law, etc., when you **add and subtract something in the middle** to split into two pieces.

### (4) English Phrases Often Used in Exam Answers

| Phrase | Meaning |
| :--- | :--- |
| Let $\epsilon > 0$ be arbitrary. | Take an arbitrary $\epsilon > 0$. (After this, no specific value of $\epsilon$ is used.) |
| Choose $\delta = \dots$ | **Choose** $\delta$ to be … |
| Suppose / Assume … | Let us assume … |
| Then … / It follows that … | Then … / Hence … |
| By definition / By Theorem … | By the definition / By Theorem … |
| Since … , we have … | Since …, … holds |
| Hence / Therefore / Thus | Therefore |
| Without loss of generality | Without loss of generality |
| Contradiction. | This is a contradiction |
| This completes the proof. | End of proof |
| counterexample | a counterexample |
| if and only if | necessary and sufficient condition |
| there exists at least one | at least one exists |

---

## 2. Reading and Writing Logical Statements

### (1) $\forall$ and $\exists$ — Order Changes the Meaning

* "Everyone has **some** birthday of their own" — $\forall$ person $\exists$ birthday. Different people may have different birthdays.
* "**One particular** day is **everyone's** birthday" — $\exists$ day $\forall$ person. Everyone must share the same day, so this is a much stronger claim.

**Swapping the order of quantifiers gives a different statement.** In the ε-δ definition

$$\forall \epsilon > 0,\ \exists \delta > 0 \ \text{s.t.}\ \lvert x - a \rvert < \delta \implies \lvert f(x) - L \rvert < \epsilon$$

* $\delta$ appears **after** $\epsilon$, so it **may depend on $\epsilon$** ($\delta$ is a function of $\epsilon$: like $\delta = \frac{\epsilon}{2}$).
* If it were $\exists \delta\ \forall \epsilon$, it would mean "a single $\delta$ works for every $\epsilon$," which is nearly impossible except for constant functions.

> [!note] On the notation in the notes
> Definition 1.1.1 of the notes is written with $\lvert x - a \rvert < \delta$, but as the notes' "key caution" says, **a limit is unrelated to $f(a)$**. So people sometimes write $0 < \lvert x - a \rvert < \delta$ to mean that only points $x \ne a$ are considered. On exams, follow the form used in lecture, but always remember **not to fall into the logic of substituting $x = a$ in limit problems**.

### (2) Negation — A Rule That Often Appears on Exams

$$\neg(\forall x,\ P(x)) \iff \exists x,\ \neg P(x) \qquad\qquad \neg(\exists x,\ P(x)) \iff \forall x,\ \neg P(x)$$

That is, **flip $\forall$ to $\exists$ and $\exists$ to $\forall$, and negate the last condition**. The negation of $P \implies Q$ is "$P$ holds and $Q$ does not" ($P \wedge \neg Q$).

**Writing "$\lim_{x \to a} f(x) = L$ is false":**

$$\exists \epsilon > 0\ \text{s.t.}\ \forall \delta > 0,\ \exists x\ \text{with}\ \lvert x - a \rvert < \delta\ \text{and}\ \lvert f(x) - L \rvert \ge \epsilon$$

In words: "there is some tolerance $\epsilon$ such that, however small you take $\delta$, there is always an $x$ inside it that escapes the tolerance." (Note that the last inequality changed from $<$ to $\ge$.)

### (3) The Real Meaning of $P \implies Q$: Converse · Inverse · Contrapositive

| Name | Form | Relation to the original statement |
| :--- | :--- | :--- |
| Original statement | $P \implies Q$ | — |
| **Converse** | $Q \implies P$ | **Truth is unrelated** (needs a separate proof) |
| Inverse | $\neg P \implies \neg Q$ | it is the contrapositive of the converse, so it shares the converse's fate |
| **Contrapositive** | $\neg Q \implies \neg P$ | **Always has the same truth value as the original** |

* Classic "the converse is false" cases in this course:
  * differentiable $\implies$ continuous is true, but **continuous $\implies$ differentiable is false** ($\lvert x \rvert$, Example 2.2.1)
  * "the product $fg$ is continuous $\implies$ $f, g$ are each continuous" is false (Examples 1.3.9, 1.3.11)
  * "$f'(c) = 0$ $\implies$ extremum" is false ($x^3$, the converse of Fermat's theorem)
* **Why the contrapositive is useful**: the contrapositive of "differentiable $\implies$ continuous" is "**discontinuous implies not differentiable**." You reach the conclusion immediately without computing whether a discontinuous function is differentiable.
* A statement "$P \implies Q$" with $P$ false is **always true** (vacuous truth). "If $1 = 2$, then I am the president" is true. So the habit of **checking first whether the hypothesis can hold** is important.

### (4) Reading ε-δ as a "Game"

$\forall \epsilon\ \exists \delta$ is a game between two people.

* **Rules of the game**: however small a positive $\epsilon$ the challenger shouts, the responder must find a suitable $\delta > 0$ and guarantee "if $x$ is within $\delta$ of $a$, then $f(x)$ is within $\epsilon$ of $L$." If the responder can answer **for every $\epsilon$**, the limit is $L$.
* The challenger is an opponent whose $\epsilon$ **I cannot choose at will**, so a proof always starts with "Let $\epsilon > 0$ be arbitrary."
* If you want to play this game yourself, shrink $\epsilon$ with the slider and see how small $\delta$ has to become.

---

## 3. What Is a Proof, and How Do You Write an Exam Answer?

### (1) The Basic Skeleton of a Proof

Every proof consists of the following three parts.

1. **Given** — the conditions assumed in the problem. (e.g. "$f$ is continuous on $[a, b]$")
2. **Claim** — the conclusion. Rewrite it as a **precise mathematical statement**. (e.g. "$\exists x_0 \in [a, b]$ s.t. $f(x_0) = C$")
3. **Argument** — step-by-step reasoning that starts from the Given and reaches the Claim using only definitions and theorems. Each line must **follow from the line just before it or from already known facts**.

> [!question] The difference between computation and proof
> A **computation** answers "what is the value?", and a **proof** answers "why must it necessarily be true?" When you see the words "prove / show / justify / verify" on an exam, **writing only the answer earns close to zero.** The reasoning is the body of the answer.

### (2) Separate Scratch Work from the Final Proof

Taking an ε-δ proof as an example, people usually find $\delta$ by thinking **backward from the conclusion**. But the **answer (final proof) must reverse the order and argue forward from the start**.

| | Scratch work (margin of the exam paper · need not appear in the answer) | Final proof (what you write in the answer) |
| :--- | :--- | :--- |
| Direction | backward from the conclusion: "for $\lvert f(x) - L \rvert < \epsilon$, how large can $\lvert x - a \rvert$ be?" | forward: "I **chose** $\delta$ like this, so if $\lvert x - a \rvert < \delta$ then …" |
| Content | trial and error, reverse-engineering inequalities | a clean chain of logic |
| Symbols | free to use $\Leftarrow$ all over | use only $\implies$ with the correct direction |

> [!danger] The most common fatal mistake
> Copying the scratch work's "$\lvert f(x) - L \rvert < \epsilon \iff \lvert x - a \rvert < \dots$" straight into the final proof, **starting while assuming the conclusion**. A final proof must go in the order: "choose $\delta$ → **assume** $\lvert x - a \rvert < \delta$ → then $\lvert f(x) - L \rvert < \epsilon$."

### (3) Write in Sentences — Don't Just List Formulas

A bad answer:

$$\lvert 2x - 2 \rvert = 2\lvert x - 1 \rvert < \epsilon \qquad \delta = \frac{\epsilon}{2}$$

A good answer:

> Let $\epsilon > 0$ be arbitrary. Choose $\delta = \frac{\epsilon}{2} > 0$. Suppose $\lvert x - 1 \rvert < \delta$. Then $\lvert 2x - 2 \rvert = 2\lvert x - 1 \rvert < 2\delta = \epsilon$. Hence $\lim_{x \to 1} 2x = 2$. $\blacksquare$

* Before and after each equality and inequality, write **why** (a definition, a theorem's name, arithmetic), even briefly.
* **Introduce every variable when it first appears** ("Let $\epsilon > 0$ …", "Define $f(x) = \dots$").
* Put just one logical step on each line.
* You may write in Korean (when the professor allows it), but if the **symbolic sentences keep the same order** (Let → Choose → Suppose → Then → Hence), grading is easier.

### (4) Typical Mistakes Graders Penalize

| Mistake | Why it is wrong | The right fix |
| :--- | :--- | :--- |
| **Proving "all cases" with a single example** | a $\forall$ statement cannot be proved by examples | Take an arbitrary element (Let $\epsilon > 0$ be arbitrary) and argue |
| **Starting by assuming the conclusion** | circular reasoning | The final proof goes forward |
| **Skipping the check of a theorem's conditions** | if the conditions fail, you can't use the theorem | **State explicitly**: "Since $f$ is continuous on $[a, b]$, we can use the IVT" |
| **Applying limit laws without checking that the limits exist** | the laws hold only "when both limits exist" | First show each limit exists, or use another tool such as the Squeeze Theorem |
| **Substituting into $0/0$ and concluding "undefined"** | a limit is not the substituted value | Change the form by factoring, cancelling, squeezing, etc., then take the limit (you can cancel since $x \ne a$) |
| **Mixing up $\implies$ and $\iff$** | proving one direction but claiming both | State the direction. For $\iff$, prove the two directions separately |
| **$\delta$ depends on $x$** | $\delta$ must depend only on $\epsilon$ (and $a$) | Handle a term like $\lvert x + 2 \rvert$ by bounding it above by a constant with $\delta \le 1$ |
| **Proof by graph** | a picture is only a hint, not a proof | Argue from the definition the idea you got from the picture |
| **Computing with $\infty$ like a number** | $\infty - \infty$ and $0 \cdot \infty$ are undefined | Describe it in the language of limits (divergence) |
| **Omitting the final concluding sentence** | unclear what was proved | At the end, restate the Claim and write $\blacksquare$ |

---

## 4. A Catalog of Proof Types for This Semester

Below are the proof and write-up types you will meet in this course. Rather than memorizing a **[template]**, understand why each line is needed.

### A. Proving Limits with ε-δ

**[Template]**

1. Let $\epsilon > 0$ be arbitrary.
2. Choose $\delta = (\text{a positive quantity expressed in terms of } \epsilon)$.
3. Suppose $0 < \lvert x - a \rvert < \delta$.
4. Then $\lvert f(x) - L \rvert = \dots < \epsilon$ (a chain of inequalities).
5. Hence $\lim_{x \to a} f(x) = L$. $\blacksquare$

**A-1. A linear function (notes Example 1.1.2)** — $\lim_{x \to 1} 2x = 2$

* Scratch: $\lvert 2x - 2 \rvert = 2\lvert x - 1 \rvert < \epsilon \iff \lvert x - 1 \rvert < \frac{\epsilon}{2}$.
* Final: choose $\delta = \frac{\epsilon}{2}$. If $\lvert x - 1 \rvert < \delta$ then $\lvert 2x - 2 \rvert = 2\lvert x - 1 \rvert < 2\delta = \epsilon$. $\blacksquare$
* **Pattern**: if $f(x) = mx + b$, then $\lvert f(x) - f(a) \rvert = \lvert m \rvert \lvert x - a \rvert$, so $\delta = \frac{\epsilon}{\lvert m \rvert}$.
* Change $\epsilon$ with the slider and check that $\delta$ is exactly $\frac{\epsilon}{2}$.

**A-2. A nonlinear function — "$\delta$ as the minimum of two upper bounds" (an example to practice the same technique)** — $\lim_{x \to 2} x^2 = 4$

* Scratch: $\lvert x^2 - 4 \rvert = \lvert x - 2 \rvert \cdot \lvert x + 2 \rvert$. The problem is that $\lvert x + 2 \rvert$ depends on $x$.
  * Fix: **first restrict** $\delta \le 1$, so $\lvert x - 2 \rvert < 1$, i.e. $1 < x < 3$, hence $3 < x + 2 < 5$, $\lvert x + 2 \rvert < 5$.
  * Then $\lvert x^2 - 4 \rvert < 5 \lvert x - 2 \rvert$. For this to be at most $\epsilon$ it is enough that $\lvert x - 2 \rvert < \frac{\epsilon}{5}$.
* Final:
  1. Let $\epsilon > 0$ be arbitrary. Choose $\delta = \min\{1, \frac{\epsilon}{5}\} > 0$.
  2. Suppose $0 < \lvert x - 2 \rvert < \delta$. Since $\delta \le 1$, we have $1 < x < 3$, so $\lvert x + 2 \rvert < 5$.
  3. Since $\delta \le \frac{\epsilon}{5}$, $\lvert x - 2 \rvert < \frac{\epsilon}{5}$.
  4. Therefore $\lvert x^2 - 4 \rvert = \lvert x - 2 \rvert \lvert x + 2 \rvert < \frac{\epsilon}{5} \cdot 5 = \epsilon$. $\blacksquare$
* **Pattern**: when a factor depending on $x$ appears → **bound that factor above by a constant** with "$\delta \le 1$" → $\delta = \min\{1, \frac{\epsilon}{\text{constant}}\}$.
* $\delta$ is **not unique.** A smaller $\delta$ always works too, so you don't need to find "the largest $\delta$"; **finding one** is enough.

**A-3. Using that the limit is unrelated to $f(a)$ (notes Example 1.1.3)** — when defining a limit we exclude $x = a$. For $x \ne 1$, $\frac{x^2 - 1}{x - 1} = x + 1$ cancels, so $\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = 2$. Even if you define the function value at $x = 1$ to be $3$, the limit stays $2$.

### B. Showing a Limit Does **Not** Exist

**[Template] The left and right limits differ (notes Example 1.1.5, Prop 1.1.9)**

1. Compute $\lim_{x \to a^{-}} f(x) = L_1$ (by approaching from the left).
2. Compute $\lim_{x \to a^{+}} f(x) = L_2$.
3. Since $L_1 \ne L_2$, by the **contrapositive** of Prop 1.1.9 ($\lim_{x \to a} f(x) = L \iff$ left limit $= L =$ right limit), $\lim_{x \to a} f(x)$ does not exist (DNE). $\blacksquare$

* Example: $\chi_{\mathbb{R}^{\ge 0}}$ is $0$ to the left of $0$ and $1$ to the right. Compare the two sides to show DNE.
* Other types: **oscillation** ($\sin(1/x)$ — two different sequences approaching give $1$ and $-1$), **divergence** ($1/x$ — $\pm\infty$).
* You can compare by eye whether the left and right limits agree.

### C. The Squeeze Theorem

**[Template] Notes Example 1.2.8** — $\lim_{x \to 0} x^2 \sin(1/x) = 0$

1. (**Why other methods fail**) The product law needs both limits to exist, but $\lim_{x \to 0} \sin(1/x)$ is DNE, so it cannot be used.
2. (**Boundedness**) For all $x \ne 0$, $-1 \le \sin(1/x) \le 1$.
3. (**Preserving the inequality**) Multiplying both sides by $x^2 \ge 0$ gives $-x^2 \le x^2 \sin(1/x) \le x^2$. *(If you multiplied by a negative number the inequality would flip. Always check the sign of what you multiply by!)*
4. (**Limits of the two ends**) $\lim_{x \to 0} (-x^2) = 0$, $\lim_{x \to 0} x^2 = 0$.
5. (**Apply the theorem**) By the Squeeze Theorem, $\lim_{x \to 0} x^2 \sin(1/x) = 0$. $\blacksquare$

* The skeleton of a Squeeze Theorem answer needs all three: "**(1) the inequality (2) the two end limits equal (3) citing the theorem**."
* Watch the animation of how the oscillating function is squeezed between the bounding functions. The sandwich closing in corresponds exactly to these three steps.

### D. Checking Continuity

**[Template] Show that $f$ is continuous at $x = a$**

Check **all three** items according to the definition (Def 1.3.2).

1. $f(a)$ is defined (the function value exists).
2. $\lim_{x \to a} f(x)$ exists (the left and right limits agree).
3. $\lim_{x \to a} f(x) = f(a)$.

Or **assemble from known continuous functions**: polynomials, $e^x$, $\sin x$ and $\cos x$ are continuous (Prop 1.3.4, Fact 1.3.5), and sums, differences, products, quotients (denominator $\ne 0$) and compositions of continuous functions are continuous (Prop 1.3.6, 1.3.7). In this case **always mention conditions such as "the denominator does not become $0$"** (notes Example 1.3.8: denominator $6 - \cos\pi = 7 \ne 0$).

**When classifying a discontinuity** (Def 1.3.14):

* the limit exists but $\ne f(a)$ → **removable**
* the left and right limits both exist but differ → **jump**
* at least one of the left/right limits does not exist (divergence or oscillation) → **essential**
* To see what the three types actually look like, compare the three types of discontinuity (removable, jump, essential) in the tabs.

### E. Existence Proofs — The Intermediate Value Theorem (IVT)

**[Template] Notes Example 1.4.4** — $e^x + x^2 \cos x = 0$ has a solution in $[-\pi, 0]$.

1. **Define a function**: $f(x) := e^x + x^2 \cos x$. (Turn the equation into "$f(x) = 0$".)
2. **Continuity**: each term is continuous, so the sum and product are too. → $f$ is continuous on $[-\pi, 0]$. *(IVT condition 1)*
3. **Signs at the endpoints**: $f(-\pi) = e^{-\pi} - \pi^2 < 0$, $f(0) = 1 > 0$. *(Always write the concrete computed values. $e^{-\pi} \approx 0.043$, $\pi^2 \approx 9.87$)*
4. **Apply the theorem**: since $f(-\pi) < 0 < f(0)$, $0$ is a value between the two function values. By the IVT there is **at least one** $x_0 \in [-\pi, 0]$ with $f(x_0) = 0$.
5. **Conclusion**: the original equation has a solution in $[-\pi, 0]$. $\blacksquare$

* What the IVT does is not to locate the root but to guarantee **the fact that a root exists**. It does not ask "exactly what is the solution."
* **Uniqueness is a separate matter.** The IVT guarantees only "at least one" (that there is only one needs another argument).
* Before using the theorem, always mention both conditions: **closed interval + continuous**. Omitting this costs points.

### F. Counterexamples

**[Template] Show that "if … then …" does not always hold**

1. Negating the claim gives "**there exists an example** where $P$ holds but $Q$ does not."
2. Present **one concrete example**.
3. Check that the example satisfies $P$,
4. and check that the example does **not** satisfy $Q$.
5. Therefore the claim is false. $\blacksquare$

* A case from the notes: check directly the function $f(x) = \lvert x \rvert$, continuous but not differentiable. It is continuous at $x = 0$, but the left limit of $\frac{\lvert h \rvert}{h}$ is $-1$ and the right limit is $+1$, so $f'(0)$ does not exist.
* A case from the notes: $f(x) = x$ is continuous and $g(x) = \chi_{\{0\}}(x)$ is discontinuous at $x = 0$, yet the product is $\equiv 0$, hence continuous.
* A case from the notes: $x^3$ ($c = 0$), where $f'(c) = 0$ yet there is no extremum.
* For a counterexample, **computing one example concretely and showing it** is everything. Conversely, a true claim **cannot** be proved by a few examples.

### G. Proof by Contradiction and the Contrapositive

**[Proof by contradiction template]** Assume the negation of the statement you want to show, and derive a contradiction.

* Example: uniqueness of limits (Prop 1.1.6). Suppose $\lim_{x \to a} f(x) = L_1$ and $= L_2$ with $L_1 \ne L_2$.
  * Take $\epsilon = \frac{\lvert L_1 - L_2 \rvert}{2} > 0$.
  * The definition of each limit yields $\delta_1, \delta_2$; take $\delta = \min\{\delta_1, \delta_2\}$ and pick one $x$ with $0 < \lvert x - a \rvert < \delta$.
  * Triangle inequality: $\lvert L_1 - L_2 \rvert \le \lvert L_1 - f(x) \rvert + \lvert f(x) - L_2 \rvert < \epsilon + \epsilon = \lvert L_1 - L_2 \rvert$.
  * $\lvert L_1 - L_2 \rvert < \lvert L_1 - L_2 \rvert$ is a contradiction. Hence $L_1 = L_2$. $\blacksquare$

**[Contrapositive template]** If "$P \implies Q$" is hard to prove directly, prove "$\neg Q \implies \neg P$".

* Example: using the fact that "discontinuous implies not differentiable" is the same statement as "differentiable implies continuous," when you meet a discontinuous function you can reach the conclusion immediately **without computing the derivative limit**.

**[The $\frac{\epsilon}{2}$ trick for the sum law]** (Lecture 2 notes, idea of the sum-law proof) If both limits exist, allow each error $\frac{\epsilon}{2}$ and combine them with the triangle inequality; the total error is then less than $\epsilon$.

### H. Computing Derivatives by Definition · Testing Differentiability

**[Template] Find $f'(a)$ by the definition (Def 2.1.3)**

$$f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$$

1. Substitute $f(a + h)$ and $f(a)$ into the defining expression.
2. Substituting gives the **form $\frac{0}{0}$**, so eliminate $h$ by cancelling, factoring out a common factor, etc. (possible since $h \ne 0$).
3. Take the limit of what remains (mention whether direct substitution is possible by continuity).
* Example (notes Example 2.1.6): $\frac{e^{a+h} - e^a}{h} = e^a \cdot \frac{e^h - 1}{h} \to e^a \cdot 1$ (using Fact 2.1.5).
* Example (notes Example 2.1.1): $\frac{x^2 - a^2}{x - a} = x + a \to 2a$.
* Check with the visualization how a secant converges to the tangent.

**[Template] Is it differentiable at a point?**

* Piecewise functions · absolute value → **compute the left-hand and right-hand derivatives separately** and compare (Remark 2.3.3): if equal and finite it is differentiable; if different it is not.
* Three ways it fails: ① discontinuity ② a corner (left and right slopes disagree) ③ a vertical tangent (Section 2.2).
* Notes Example 2.3.1: $g$ is differentiable at $x = 0$ because left and right are both $2$, and not at $x = 2$ because $-2 \ne -1$.

### I. Differentiable $\implies$ Continuous (Theorem 2.2.3) — The "Multiply and Divide" Trick

For $x \ne a$

$$f(x) - f(a) = \frac{f(x) - f(a)}{x - a} \cdot (x - a)$$

Taking $x \to a$ on both sides (the product law can be used since both factors have limits)

$$\lim_{x \to a} \big(f(x) - f(a)\big) = f'(a) \cdot 0 = 0$$

Hence $\lim_{x \to a} f(x) = f(a)$, i.e. $f$ is continuous at $a$. $\blacksquare$

* Lesson: when a proof gets stuck, **"multiply by $1$ or add $0$"** to produce a form you know (here, the definition of the derivative).
* Same trick: "subtract and add" (inserting a middle term in the triangle inequality), "rationalizing the numerator".

---

## 5. How to Write Up Computation Problems

Computation problems too require you to **justify each equality**. An answer with only the final value earns almost no partial credit.

### (1) Computing Limits

**[Template]**

* Continuous function → "**$f$ is continuous at $a$, so substitute directly**" (check the denominator $\ne 0$).
* Form $\frac{0}{0}$ → factor and cancel ("we can cancel since $x \ne a$"), rationalize and then take the limit.
* Oscillating × vanishing function → the Squeeze Theorem.
* Rational expression as $x \to \pm\infty$ → divide numerator and denominator by the **highest power of the denominator** (notes Example 1.5.8: divide by $x^3$), using Fact 1.5.7 ($\frac{1}{x^r} \to 0$).
* When using limit laws, state "since each $\lim$ exists."

### (2) Equation of a Tangent Line (notes Examples 2.2.9, 2.3.6)

1. **Point of tangency**: compute $f(a)$ at $x = a$ → the point $(a, f(a))$.
2. **Slope**: find $f'(x)$ (**say which rule you used** among the product, quotient and chain rules) and $m = f'(a)$.
3. **Tangent line**: simplify $y - f(a) = m (x - a)$.

### (3) Related Rates — 5 Steps

When the problem consists of quantities that change over time:

1. Draw a picture and name the changing quantities. Treat each as a **function of $t$**, $x(t), y(t)$.
2. Set up the relation that **does not change** (Pythagoras, similar triangles, volume formulas). e.g. $x^2 + y^2 = 100$.
3. **Differentiate both sides implicitly with respect to $t$**: $2x \frac{dx}{dt} + 2y \frac{dy}{dt} = 0$.
4. **After differentiating**, substitute the values at the instant given in the problem. *(If you substitute before differentiating, they become constants and vanish!)*
5. Solve for the requested rate and answer **including units and sign (increasing/decreasing)**.

### (4) Maximum and Minimum on a Closed Interval (EVT, notes Section 3.1) — 3 Steps

1. **Justification**: "Since $f$ is continuous on the closed interval $[a, b]$, by the Extreme Value Theorem an absolute maximum and minimum exist." *(Without this sentence, existence itself is not guaranteed.)*
2. **Collect candidates**: the **critical numbers** in the open interval $(a, b)$ (points where $f'(c) = 0$ or $f'(c)$ is undefined) and the **two endpoints**.
3. **Compare**: compute $f$ at all the candidates; the largest is the maximum and the smallest is the minimum.
* Practice organizing these 3 steps in a table.
* Note: a critical number is only a **candidate** for an extremum (there are cases where $f'(c) = 0$ yet it is not an extremum).

### (5) Implicit Differentiation

1. Treat $y$ as a function of $x$ and **differentiate both sides with respect to $x$**. For terms containing $y$, use the chain rule → multiply by $\frac{dy}{dx}$.
2. Gather the terms containing $\frac{dy}{dx}$ on one side and **factor and solve**.
3. Substitute the point of tangency $(x_0, y_0)$. (First check that the point lies on the curve!)

---

## 6. The Key Shifts in Thinking from High School

> [!summary] One-line summary
> High school: "**How do you compute it?**" → University: "**Why is it true, and under what conditions is it true?**"

**1. Intuition is the starting point; definitions are the standard.**
Expressions like "gets close," "the graph is connected," and "looks like a tangent" cannot be used in a proof. Everything reduces to definitions (the $\epsilon$-$\delta$ definition, the definition of continuity, the definition of the derivative).

**2. "Showing existence" over "finding."**
The IVT **does not find** the root; it only guarantees there is one. The EVT guarantees that a maximum **exists**, and only then does comparing candidates make sense. The sentence "there exists some $x_0$" is the core form of the conclusions in this course.

**3. Check the conditions before using a theorem.**
A theorem has the structure "hypothesis → conclusion." If even one hypothesis is missing, you cannot use the theorem.

| Theorem | Conditions you must check |
| :--- | :--- |
| Limit laws (sum, product, quotient) | each limit **exists** (for a quotient, the denominator's limit $\ne 0$) |
| Squeeze Theorem | the inequality holds **near $a$**, and the two end limits are **equal** |
| Direct substitution | the function is **continuous** at that point |
| Intermediate Value Theorem (IVT) | **continuous** on a **closed interval** |
| Extreme Value Theorem (EVT) | **continuous** on a **closed interval** |
| Fermat's theorem | **differentiable** at an interior point + an extremum |
| Derivative of an inverse | $f'(f^{-1}(x)) \ne 0$ |

**4. The converse is not free.**
The converse of a theorem must be proved separately, and it is mostly false. "Differentiable ⇒ continuous" but not the reverse; "$f'(c) = 0$" does not mean an extremum.

**5. A limit is "approaching," not "arriving."**
$\lim_{x \to a} f(x)$ is the result of looking only at points $x \ne a$. A limit can exist even if $f(a)$ is missing or different, and conversely a limit may fail to exist even if $f(a)$ is defined. This is why the concept of "continuity" has to be defined separately.

**6. $\infty$ is not a number.**
The statement "$x = \infty$ is a vertical asymptote" is wrong. The definition of a vertical asymptote can only be used with a finite real number $a$. Don't compute $\infty - \infty$ or $\frac{\infty}{\infty}$ as if they were numbers.

**7. One example cannot "prove," but one counterexample can "disprove."**
Checking a $\forall$ claim with many examples is not a proof, while a single $\exists$ counterexample brings the claim down.

**8. Think in inequalities — quantifying "sufficiently small."**
The essence of an $\epsilon$-$\delta$ proof is **putting an upper bound on an inequality**. Aim not for an exact value but for "at most so much" (e.g. $\lvert x + 2 \rvert < 5$); $\delta$ is not unique and anything smaller always works.

**9. The equals sign (=) and arrows (⇒, ⇔) are different things.**
Use $=$ for transforming expressions and $\implies$ for logical implication. When you square both sides while solving an equation, only $\implies$ holds and $\iff$ may not (extraneous solutions).

**10. Always be aware of the domain.**
Functions such as $\frac{1}{x}$, $\sqrt{x}$, $\ln x$, $\tan x$, $\tan^{-1}$ have restricted domains. "Is the function defined at that point?" is the first question.

**11. A graph is a hint; an argument is the proof.**
Visualizations are the best tool for gaining intuition, but on an exam "you can see it from the graph" is not a justification. **Translate what you saw in the picture into the language of definitions and theorems.**

**12. An answer is writing for a reader.**
The grader cannot see inside your head. Introducing variables, giving reasons, naming theorems, and a concluding sentence are all needed. The parts you "skipped as too obvious" are usually where points are lost.

**13. The completeness of the real number system lies in the background.**
The IVT does not hold in $\mathbb{Q}$ (Example 1.4.3). The fact that "the number line has no gaps" underpins the big theorems of calculus.

---

## 7. Problem-Type Lookup Table · Exam Strategy

### (1) Keywords in the Problem → Tool to Use

| If the problem says this | Tool to use | Opening sentence |
| :--- | :--- | :--- |
| "Prove using the definition / $\epsilon$-$\delta$" | ε-δ proof (A) | Let $\epsilon > 0$ be arbitrary. Choose $\delta = \dots$ |
| "Evaluate $\lim$" | substitution · cancelling · dividing by the highest power · squeeze | (if continuous) direct substitution / (if $\frac{0}{0}$) factoring |
| "oscillating like $\sin(1/x)$ × something going to 0" | Squeeze Theorem (C) | Since $-1 \le \sin(1/x) \le 1$, … |
| "Does the limit exist?" | compare left and right limits (B) | Compute the one-sided limits. |
| "Show that … is continuous at $a$" | the three conditions of continuity (D) | (1) $f(a)$ defined (2) limit exists (3) equal |
| "Classify the discontinuity" | the three types (D) | Compute $\lim_{x \to a^{\pm}} f(x)$ and $f(a)$. |
| "Show that the equation has a solution / root" | IVT (E) | Define $f$. It is continuous on $[a, b]$. $f(a) < 0 < f(b)$. |
| "Find / justify the horizontal asymptote" | limit as $x \to \pm\infty$ | Divide numerator and denominator by the highest power. |
| "Differentiate using the definition" | definition (H) | $f'(a) = \lim_{h \to 0} \dots$ |
| "Is $f$ differentiable at $a$?" | left/right derivatives, continuity | Compute $f'_{-}(a)$ and $f'_{+}(a)$. |
| "Find the tangent line" | point of tangency + slope | Point $(a, f(a))$, slope $f'(a)$. |
| "Find $\frac{dy}{dx}$ / implicit" | implicit differentiation | Differentiate both sides w.r.t. $x$. |
| "Find the rate of change of …" | related rates | Differentiate the relation w.r.t. $t$. |
| "Find the maximum / minimum on $[a, b]$" | the 3 steps of the EVT | $f$ is continuous on a closed interval, so… |

### (2) Exam-Day Checklist

1. **Read the problem twice and separate Given / Claim.** Write in one sentence "what am I being asked to show?"
2. **Write the definition beside it.** Writing the definition on the first line sets the direction.
3. Write **scratch work in the margin**, and write the final proof **from the beginning forward**.
4. Put the **name** and **conditions** of the theorem you use into the sentence.
5. Write a **concluding sentence on the last line** ("Therefore … $\blacksquare$").
6. **Check**: (a) signs and the direction of inequalities, (b) whether endpoints are included, (c) whether a denominator becomes $0$, (d) whether $\delta > 0$, (e) whether substituting the limit value back into the original expression gives no contradiction.
7. **When stuck**: for partial credit, write the definition, write as far as you know, and say where you got stuck. **A blank earns 0.**
8. If you have time left, re-check that no **condition-checking sentence** for each theorem was left out.

### (3) Common Computation Errors

* Signs: $\lvert x - a \rvert < \delta$ means $-\delta < x - a < \delta$ (including the negative side).
* **Multiplying an inequality by a negative number reverses its direction.**
* Ending with $\frac{0}{0}$ as "undefined" — for a limit you must change the form and look again.
* Distinguishing $\lvert x \rvert$ from $x$ when cancelling square roots and fractions (e.g. $\sqrt{x^2} = \lvert x \rvert$).
* **Forgetting the inner derivative** in the chain rule ($\left(e^{\sin x}\right)' = e^{\sin x} \cos x$).
* **Substituting values before differentiating** in related rates.
* Substituting $h = 0$ in a derivative-by-definition computation before cancelling $h$.

---

## 8. Check Yourself

Work each problem on paper, then open the answer to compare.

**Problem 1.** Write the **negation** of $\forall \epsilon > 0,\ \exists \delta > 0\ \text{s.t.}\ \lvert x - a \rvert < \delta \implies \lvert f(x) - L \rvert < \epsilon$.

<details>
<summary>Show answer</summary>

$\exists \epsilon > 0$ such that $\forall \delta > 0$, $\exists x$ with $\lvert x - a \rvert < \delta$ and $\lvert f(x) - L \rvert \ge \epsilon$.

Flip $\forall \leftrightarrow \exists$, and the final "$P \implies Q$" becomes "$P \wedge \neg Q$."

</details>

**Problem 2.** Write the **converse** and **contrapositive** of "if $f$ is differentiable at $a$, then it is continuous," and decide whether each is true.

<details>
<summary>Show answer</summary>

* Converse: "if $f$ is continuous at $a$, then it is differentiable" — **false** (counterexample $\lvert x \rvert$, $a = 0$).
* Contrapositive: "if $f$ is discontinuous at $a$, then it is not differentiable" — **true** (logically equivalent to the original statement).

</details>

**Problem 3.** Prove $\lim_{x \to 3} (4x - 1) = 11$ with $\epsilon$-$\delta$.

<details>
<summary>Show answer</summary>

Scratch: $\lvert (4x - 1) - 11 \rvert = 4\lvert x - 3 \rvert < \epsilon \iff \lvert x - 3 \rvert < \frac{\epsilon}{4}$.

Final: Let $\epsilon > 0$ be arbitrary. Choose $\delta = \frac{\epsilon}{4}$. Suppose $0 < \lvert x - 3 \rvert < \delta$. Then $\lvert (4x - 1) - 11 \rvert = 4\lvert x - 3 \rvert < 4\delta = \epsilon$. Hence the limit is $11$. $\blacksquare$

</details>

**Problem 4.** Find $\lim_{x \to 0} x \cos(1/x)$. Why can't the product law be used?

<details>
<summary>Show answer</summary>

The product law cannot be used because $\lim_{x \to 0} \cos(1/x)$ does not exist. Since $-1 \le \cos(1/x) \le 1$, we have $-\lvert x \rvert \le x\cos(1/x) \le \lvert x \rvert$. Both end limits are $0$, so by the Squeeze Theorem the limit is $0$.

(Note: since $x$ may be negative, set up the inequality by multiplying by $\lvert x \rvert$ so there is no sign error.)

</details>

**Problem 5.** Show that $x^3 + x - 1 = 0$ has a solution in the interval $[0, 1]$.

<details>
<summary>Show answer</summary>

$f(x) := x^3 + x - 1$ is a polynomial and hence continuous on $[0, 1]$. $f(0) = -1 < 0$, $f(1) = 1 > 0$. Since $f(0) < 0 < f(1)$, by the IVT there exists $x_0 \in [0, 1]$ with $f(x_0) = 0$. $\blacksquare$

</details>

**Problem 6.** Find the absolute maximum and minimum of $f(x) = x^2 - 4x$ on $[0, 5]$.

<details>
<summary>Show answer</summary>

$f$ is continuous on $[0, 5]$, so a maximum and minimum exist. $f'(x) = 2x - 4 = 0 \Rightarrow x = 2$ (a critical number, inside $(0, 5)$). Candidates: $f(0) = 0$, $f(2) = -4$, $f(5) = 5$. Maximum $5$ (at $x = 5$), minimum $-4$ (at $x = 2$).

</details>

**Problem 7.** Give a counterexample to the following claim: "If $f'(c) = 0$ then $f$ has an extremum at $c$."

<details>
<summary>Show answer</summary>

$f(x) = x^3$, $c = 0$. $f'(0) = 0$ but $f$ is increasing on all of $\mathbb{R}$, so $0$ is not an extremum. (The converse of Fermat's theorem is false.)

</details>

**Problem 8.** The ladder problem: a ladder of length $10$ leans against a wall, and its base moves away from the wall at speed $1$. At the instant the base is $6$ from the wall, how fast is the top coming down?

<details>
<summary>Show answer</summary>

$x^2 + y^2 = 100$, $\frac{dx}{dt} = 1$, $x = 6 \Rightarrow y = 8$. $2x x' + 2y y' = 0 \Rightarrow y' = -\frac{x}{y} x' = -\frac{6}{8} \cdot 1 = -\frac{3}{4}$. The top **comes down** at speed $\frac{3}{4}$ (the sign $-$ means decreasing).

</details>
