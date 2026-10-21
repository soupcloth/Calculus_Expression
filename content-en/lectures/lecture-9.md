---
course: MATH 1X03
lecture_date: 2026-09-28
instructor: Carlos Miguel Cordoba Caycedo
topic: Implicit Differentiation, Related Rates, Maximum and Minimum Values
tags:
  - math1x03
  - calculus
  - implicit-differentiation
  - related-rates
  - extreme-values
  - lecture-note
---
# [[MATH 1X03]] 2.4 Implicit Differentiation & 3.1 Finding Extreme Values (Sept 28 lecture)
## 1. Implicit Differentiation and Other Differentiation Techniques

> [!tip] In plain words
> - **Implicit differentiation**: treat $y$ as "a function of $x$" and differentiate both sides with respect to $x$. The key is that **every time you differentiate a term containing $y$, you multiply by $y'$ via the chain rule** (e.g. $y^3 \to 3y^2\,y'$). Then gather the terms containing $y'$ on one side and **solve for $y'$**.
> - **Logarithmic differentiation**: for an expression tangled up with products, quotients and powers, take $\ln$ of both sides to **break it into sums and constant multiples**, then differentiate. The left side gives $\frac{y'}{y}$, so multiply by $y$ at the end.
> - **Inverse trigonometric functions**: rewrite $y = \arcsin x \iff x = \sin y$ and differentiate implicitly → $\frac{1}{\sqrt{1-x^2}}$. $\arctan$ works the same way → $\frac{1}{1+x^2}$.


This is a method for finding tangent slopes for equations that cannot be neatly written in the explicit form $y = f(x)$ (e.g. circles, the folium of Descartes).

### (1) Implicit Differentiation
* **Key idea**: treat $y$ not as a mere letter but as **a function of $x$**. When differentiating both sides with respect to $x$, apply the Chain Rule to terms containing $y$ and multiply by $y'$ (or $\frac{dy}{dx}$) at the end.
* **Example**: differentiating $x^3 + y^3 = 6xy$
  * Left side: $3x^2 + 3y^2 \cdot y'$
  * Right side (product rule): $6(1 \cdot y + x \cdot y') = 6y + 6xy'$
  * Solve for $y'$ and plug in a specific point $(x_0, y_0)$ to get the slope.

### (2) Logarithmic Differentiation
* Used to differentiate functions made of complicated products, quotients and powers.
* **Procedure**: 
  1. Take the natural log ($\ln$) of both sides to split the expression into sums/differences/constant multiples. (e.g. $\ln(ab^c) = \ln(a) + c\ln(b)$)
  2. Differentiate both sides with respect to $x$ by implicit differentiation. The left side is always $\frac{1}{y} \cdot y'$.
  3. Solve for $y'$ and, at the end, substitute the original expression for $y$.

### (3) Derivatives of Inverse Trigonometric Functions
Use implicit differentiation to derive the derivatives of the inverse trigonometric functions.
* **Arcsine**: $y = \arcsin(x) \implies x = \sin(y)$
  $$\frac{d}{dx}(\arcsin(x)) = \frac{1}{\sqrt{1-x^2}}$$
* **Arctangent**: $y = \arctan(x) \implies x = \tan(y)$
  $$\frac{d}{dx}(\arctan(x)) = \frac{1}{1+x^2}$$

---

## 2. Related Rates

> [!tip] In plain words
> - **Related rates**: when quantities that change together over time (a ladder's length and height, etc.) are tied by one equation, **differentiating that equation with respect to $t$** gives the relationship between the rates of change.
> - **4 steps**: ① treat the variables as functions of $t$ → ② set up the relation between the variables (Pythagoras, etc.) → ③ differentiate the whole equation with respect to $t$ (implicit differentiation) → ④ **only after differentiating**, substitute the values at the given instant.
> - ⚠️ Common mistake: do not substitute values before differentiating (a changing quantity would be frozen into a constant).


We analyze, through differentiation, the relationships among two or more variables (e.g. length, area, volume) that change with time $t$.

* **Solution strategy**:
  1. Treat all given variables as functions of time $t$ (e.g. $x(t), y(t)$).
  2. Use the Pythagorean theorem, trigonometric ratios, etc. to set up a relation among the variables (e.g. $x^2 + y^2 = 100$).
  3. **Differentiate both sides implicitly with respect to time $t$** to get an equation containing the rates ($\frac{dx}{dt}, \frac{dy}{dt}$).
  4. Substitute the values at the specific instant given in the problem to find the desired rate.

---

## 3. Maximum and Minimum Values of a Function (Chapter 3.1)

> [!tip] In plain words
> - **Kinds of extrema**: absolute (largest/smallest overall) vs. local (largest/smallest only nearby).
> - **Fermat's theorem**: an **interior point** + **differentiable** + a **local extremum** gives $f'(c) = 0$. But ⚠️
>   - The converse is false: $x^3$ has $f'(0)=0$ but no extremum.
>   - Extrema can occur at non-differentiable points: $x=0$ for $|x|$.
> - **Critical number** = a **candidate** for an extremum: a point where $f'(c) = 0$ or $f'(c)$ is undefined. (Just a candidate; an extremum is not guaranteed.)
> - **EVT (Extreme Value Theorem)**: if $f$ is **continuous** on $[a,b]$, a maximum and a minimum **necessarily exist**.
> - ⭐ **The 3 steps for max/min on a closed interval**: ① the values of $f$ at interior critical numbers → ② the values of $f$ at the two endpoints → ③ compare everything: the largest is the maximum and the smallest is the minimum.


### (1) Definition of Extreme Values (Definition 3.1.1: Extreme Values)
* **Absolute (Global) extremum**: the largest or smallest value over the whole domain.
* **Local extremum**: the largest or smallest value relative to a neighborhood (an open interval) of a particular point.

### (2) Fermat's Theorem (Theorem 3.1.4: Fermat's Theorem)
* If a function $f$ is **differentiable** at an interior point $x = c$ and has a local extremum there, the tangent slope is horizontal.
  $$f'(c) = 0$$
* **⚠️ Points to watch**:
  * **The converse is false**: $f'(c) = 0$ does not by itself mean an extremum. (Counterexample: $f(x) = x^3$ has derivative $0$ at $x = 0$ but keeps increasing.)
  * **Extrema at non-differentiable points**: Fermat's theorem presupposes differentiability. $f(x) = |x|$ has a sharp point at $x = 0$ and is not differentiable there, yet clearly has a minimum.

### (3) Critical Numbers (Definition 3.1.6: Critical Number)
* These are the "candidates" that can be extrema of a function.
* They are the points $x = c$ in the domain where $f'(c) = 0$ or $f'(c)$ is **undefined**.

### (4) Extreme Value Theorem (Theorem 3.1.8: Extreme Value Theorem, EVT)
* If a function $f(x)$ is **continuous on a closed interval $[a, b]$**, the function necessarily attains an absolute maximum and an absolute minimum within that interval.
* **The standard 3-step procedure for finding the maximum/minimum on a closed interval**:
  1. Find all **critical numbers** in the open interval $(a, b)$ and compute the values $f(c)$.
  2. Compute the values $f(a)$ and $f(b)$ at the two **endpoints**.
  3. Compare all the values from steps 1 and 2: **the largest is the maximum and the smallest is the minimum**.

---

## 4. Supplementary Examples (Worked Examples from the Reading Week PDF)

> [!note] Supplement
> A collection of the **professor's PDF worked examples** for the techniques in the summary above (notes pp. 43–47, 54–55). See how the earlier concepts are used in actual computation.

### [Example 2.4.1] Implicit Differentiation and a Tangent Line: the tangent to $x^3 + y^3 = 6xy$ at $(3, 3)$
* Treat $y = f(x)$ and differentiate both sides with respect to $x$.
  * Left side: chain rule on $(f(x))^3$ → $3x^2 + 3y^2 y'$.
  * Right side: product rule → $6\,\frac{d}{dx}(x f(x)) = 6y + 6xy'$.
* Setting them equal, $3x^2 + 3y^2y' = 6y + 6xy'$. Gather the $y'$ terms:
  $$3x^2 - 6y = y'(6x - 3y^2) \implies y' = \frac{3x^2 - 6y}{6x - 3y^2}$$
* Plug in $(3, 3)$: $y' = \frac{27 - 18}{18 - 27} = \frac{9}{-9} = -1$.
* Tangent: $y - 3 = -(x - 3) \implies y = 6 - x$.
* (Note) This curve is the **folium of Descartes**.

### [Example 2.4.3] Logarithmic Differentiation: $y'$ for $y = \sqrt{x}\,e^{x^2 - x}(x+1)^{2/3}$
1. Take $\ln$ of both sides: $\ln y = \frac{1}{2}\ln x + (x^2 - x) + \frac{2}{3}\ln(x+1)$ (using the log rules $\ln(a^r) = r\ln a$, $\ln e = 1$).
2. Differentiate with respect to $x$: left side $\frac{1}{y}y'$, right side $\frac{1}{2x} + 2x - 1 + \frac{2}{3(x+1)}$.
3. To get $y'$, multiply by $y$:
   $$y' = \left(\frac{1}{2x} + 2x - 1 + \frac{2}{3(x+1)}\right)\cdot\sqrt{x}\,e^{x^2-x}(x+1)^{2/3}$$

### [Examples 2.4.5, 2.4.6] Derivatives of Inverse Trigonometric Functions (including the choice of sign)
* If $y = \arcsin(x)$ then $x = \sin y$. Differentiating gives $1 = \cos(y)\,y'$, i.e. $y' = \frac{1}{\cos y}$.
  * $\cos^2 y = 1 - \sin^2 y = 1 - x^2$. For $y \in [-\frac{\pi}{2}, \frac{\pi}{2}]$, $\cos y \ge 0$, so take the **positive square root**: $\cos y = \sqrt{1 - x^2}$.
  * Therefore $\frac{d}{dx}\arcsin x = \frac{1}{\sqrt{1 - x^2}}$.
* If $y = \arctan(x)$ then $x = \tan y$. $1 = \sec^2(y)\,y'$ and $\sec^2 y = 1 + \tan^2 y = 1 + x^2$ (no sign issue), so $\frac{d}{dx}\arctan x = \frac{1}{1 + x^2}$.

### [Example 2.4.7] Related Rates: The Ladder Problem
* **Problem**: A $10\text{ m}$ ladder leans against a wall. The bottom end moves away from the wall at $4\text{ m/s}$. When the bottom end is $6\text{ m}$ from the wall, how fast is **the top end coming down**?
* $x(t)$ = distance from the wall to the bottom end, $y(t)$ = height of the top end. Pythagoras: $x^2 + y^2 = 100$.
* Given: $\frac{dx}{dt} = 4$. Find: $\frac{dy}{dt}$ when $x = 6$.
* Differentiate with respect to $t$: $0 = 2x\frac{dx}{dt} + 2y\frac{dy}{dt} \implies \frac{dy}{dt} = -\frac{x}{y}\frac{dx}{dt}$.
* **After differentiating**, substitute: if $x = 6$ then $y^2 = 100 - 36 = 64$, $y = 8$ (positive, being a height).
  $$\frac{dy}{dt} = -\frac{6}{8}\cdot 4 = -3 \text{ m/s}$$
* The negative sign means the height $y$ is **decreasing**, i.e. the top end is **coming down** at $3\text{ m}$ per second.

### [Example 3.1.10] Max and Min on a Closed Interval: $f(x) = \ln(x^2 + x + 1)$, $[-1, 1]$
* **Step 1 (critical numbers)**: by the chain rule $f'(x) = \frac{2x + 1}{x^2 + x + 1}$. The discriminant of the denominator $x^2 + x + 1$ is $1 - 4 = -3 < 0$, so it is **never $0$** and there is no point where $f'$ is undefined. Numerator $2x + 1 = 0 \implies x = -\frac{1}{2}$.
  $$f\left(-\tfrac{1}{2}\right) = \ln\left(\tfrac{1}{4} - \tfrac{1}{2} + 1\right) = \ln\tfrac{3}{4}$$
* **Step 2 (endpoints)**: $f(-1) = \ln(1 - 1 + 1) = \ln 1 = 0$, $f(1) = \ln 3$.
* **Step 3 (compare)**: $\ln$ is increasing and $\frac{3}{4} < 1 < 3$, so $\ln\frac{3}{4} < \ln 1 < \ln 3$.
* **Conclusion**: **minimum $\ln\frac{3}{4}$** (at $x = -\frac{1}{2}$), **maximum $\ln 3$** (at $x = 1$).

### [Example 3.1.11] Showing There Is No Maximum: $f(x) = x^{101} + x^{51} + x + \pi$ on $\mathbb{R}$
* Suppose a maximum is attained at some $a \in \mathbb{R}$. $f$ is a polynomial and so differentiable everywhere, hence by **Fermat's theorem** $f'(a) = 0$.
* But $f'(x) = 101x^{100} + 51x^{50} + 1 \ge 1 > 0$ ($x^{100}$ and $x^{50}$ are even powers, hence $\ge 0$). This **contradicts** $f'(a) = 0$.
* Therefore the maximum **does not exist**.
* ⚠️ (Remark 3.1.12) Here $f$ is defined on all of $\mathbb{R}$, which is **not a closed bounded interval, so the EVT does not apply.** So there is no guarantee that "a maximum exists" — and indeed there is none.
