---
course: MATH 1X03
lecture_date: 2026-09-21
instructor: Carlos Miguel Cordoba Caycedo
topic: Tangent Lines, Definition of the Derivative, Derivative Function
tags:
  - math1x03
  - calculus
  - differentiation
  - tangent-lines
  - derivative
  - lecture-note
---

# [[MATH 1X03]] 2.1 Finding Tangent Lines & The Derivative (Sept 21 lecture)

## 1. Slope of the Tangent Line and Secant Lines (Finding Tangent Lines)

> [!tip] In plain words
> - **Problem**: to draw a tangent line you need "a point + a slope", but a single point cannot tell you the slope.
> - **Fix**: pick another neighboring point on the graph and draw a **secant line** (the line through the two points); then you can compute the slope $\frac{f(x)-f(a)}{x-a}$ (the average rate of change).
> - If you **squeeze the neighboring point toward $a$ without bound**, the secant line converges to the tangent line. So **tangent slope = the limit of the secant slopes**.


### (1) The Problem of Finding a Tangent Line's Equation
* To find the equation of the tangent line at the point $(a, f(a))$ on the curve $y = f(x)$, you need **a point and a slope**.
* We know one point $(a, f(a))$, but one point alone cannot determine a line's slope.

### (2) Approximation by Secant Lines
* Take another neighboring point $(x, f(x))$ on the graph; the line through the two points is called a **secant line**.
* The slope of the secant line is the average rate of change between the two points:
  $$m_{\text{sec}} = \frac{f(x) - f(a)}{x - a}$$

### (3) The Limit Definition of the Tangent Slope
* As the neighboring point $x$ approaches $a$ without bound ($x \to a$), the secant line rotates gradually and finally converges to the **tangent line** at $x = a$.
* Therefore the tangent slope $m$ is defined by the following limit:
  $$m = \lim_{x \to a} \frac{f(x) - f(a)}{x - a}$$

---

## 2. Generalizing the Derivative at a Point: The Birth of the Derivative Function

> [!tip] In plain words
> - For $f(x) = x^2$, after cancellation the limit is $2a$. So we have a **new function** that "when you plug in a point $a$, returns the tangent slope $2a$ at that point."
> - This new function is precisely the **derivative**.


### [Examples 2.1.1 & 2.1.2] Generalizing the Tangent Slope of $f(x) = x^2$
* Compute the tangent slope at an arbitrary real number $a$:
  $$\lim_{x \to a} \frac{x^2 - a^2}{x - a} = \lim_{x \to a} \frac{(x - a)(x + a)}{x - a} = \lim_{x \to a} (x + a) = a + a = 2a$$
* **Implication**: plugging in any point $a$ outputs the tangent slope $2a$ at that point, giving a new correspondence ($a \mapsto 2a$), which we call the **derivative** of the original function.

---

## 3. The Derivative at a Point and the Rigorous Definition of the Derivative Function

> [!tip] In plain words
> - **Derivative $f'(a)$** = tangent slope at $a$ = $\lim_{x \to a}\frac{f(x)-f(a)}{x-a}$.
> - If this limit **exists**, "$f$ is differentiable at $a$."
> - The $h$ version: setting $x = a + h$, $x \to a$ becomes $h \to 0$, giving $\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$. It is **the same thing** written differently, so use whichever is handier.


### (1) The Derivative at a Point (Definition 2.1.3: Derivative at a Point)
The **derivative of $f(x)$ at $x = a$**, $f'(a)$, is defined as:
$$f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a}$$
* When this limit exists, the function $f(x)$ is said to be **differentiable at $x = a$**.
* If it is differentiable at every point of its domain, the function is called a **differentiable function**.

### (2) Alternate Expression Using $h$ (Remark 2.1.4: Alternate Form)
Substituting the displacement $x - a = h$ (that is, $x = a + h$), $x \to a$ is the same as $h \to 0$, so we can write:
$$f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$$

---

## 4. Derivative of the Exponential Function (Fact 2.1.5 & Example 2.1.6)

> [!tip] In plain words
> - Starting point: the given fact $\lim_{h\to0}\frac{e^h-1}{h} = 1$.
> - Pulling $e^a$ out using $e^{a+h} = e^a \cdot e^h$ gives $e^a \cdot \frac{e^h - 1}{h} \to e^a \cdot 1$.
> - **Conclusion: the derivative of $e^x$ is itself, $e^x$.** (A special function whose slope equals its height.)


* **The given basic limit (Fact 2.1.5)**:
  $$\lim_{h \to 0} \frac{e^h - 1}{h} = 1$$
* **Deriving the derivative of $f(x) = e^x$ (Example 2.1.6)**:
  $$f'(a) = \lim_{h \to 0} \frac{e^{a+h} - e^a}{h} = \lim_{h \to 0} \frac{e^a(e^h - 1)}{h} = e^a \cdot \lim_{h \to 0} \frac{e^h - 1}{h} = e^a \cdot 1 = e^a$$
* **Conclusion**: the derivative of the exponential function $e^x$ is **itself ($e^x$)**!

---

## 5. The Derivative Function and Its Relation to the Original Function (where Sept 21 ended)

> [!tip] In plain words
> - The **derivative $f'(x)$** is a **function** that returns, at each point $x$, "the instantaneous rate of change (tangent slope) at that point."
> - ⭐ **Read the shape of $f$ from the sign of $f'$**:
>   - $f' > 0$ → $f$ is **increasing** (rising to the right)
>   - $f' < 0$ → $f$ is **decreasing** (falling to the right)
>   - $f' = 0$ → **horizontal tangent** (a minimum in this example $x^2$; not always an extremum → Lecture 9)


### (1) Definition of the Derivative Function (Definition 2.1.7: The Derivative Function)
The derivative $f'$ of a function $f(x)$ is the **function** that assigns to each point $x$ the instantaneous rate of change at that point:
$$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$$

---

### (2) [Example 2.1.8] Geometric Comparison of $f(x) = x^2$ and $f'(x) = 2x$ ⭐⭐⭐

The sign of the derivative perfectly tracks whether the original function $f(x)$ is increasing, decreasing, or at an extremum:

| Interval / point | Sign of the derivative ($f'(x) = 2x$) | Behavior of the original function ($f(x) = x^2$) | Geometric meaning |
| :---------- | :--------------------- | :----------------------- | :------------------ |
| **$x < 0$** | $f'(x) < 0$ (negative) | **Decreasing** | tangent slope falling to the right |
| **$x > 0$** | $f'(x) > 0$ (positive) | **Increasing** | tangent slope rising to the right |
| **$x = 0$** | **$f'(0) = 0$** | attains a **minimum** | horizontal tangent ($m = 0$) |

> [!summary] Final conclusion of the Sept 21 lecture
> The derivative, which started from the tangent slope, is generalized into a new function, the **derivative function $f'(x)$**, and **the sign of the derivative is the key tool that decides whether the original function is increasing, decreasing, or has a minimum/extremum** (ends at lecture-note p. 33).