---
course: MATH 1B03
week: 2
topic: Section 1.3 - Vector Equations
source: 1B03_section1.3.pdf
tags:
  - math1b03
  - linear-algebra
  - vectors
  - span
  - lecture-note
---

# Section 1.3 Vector Equations (lecture slide notes)

> [!warning] About this note
> This follows the order of the slides `1B03_section1.3.pdf` (15 slides). **Two "Example:" boxes and the "Notes: 1. 2. 3." box of Span were blank**, so I filled them in and marked them **[blank slide → mine]**.

## 1. Vectors in ℝⁿ

* A matrix with **only one column** is called a **column vector**, or simply a **vector**.
* Two vectors are **equal** ⇔ **all corresponding entries are equal**.
* For a positive integer $n$, **$\mathbb{R}^n$** is the collection of all lists of $n$ real numbers (**ordered $n$-tuples**), usually written as **$n \times 1$ column matrices**.
* The **zero vector** is the vector in $\mathbb{R}^n$ whose entries are all 0.

### Operations on Vectors
* **Vector addition**: the sum of two vectors is obtained by **adding corresponding entries**.
* **Scalar multiplication**: multiplying a vector by a scalar means **multiplying each entry by that scalar**.

$$\begin{bmatrix} 1 \\ -2 \end{bmatrix} + \begin{bmatrix} 2 \\ 5 \end{bmatrix} = \begin{bmatrix} 3 \\ 3 \end{bmatrix}, \qquad 3\begin{bmatrix} 1 \\ -2 \end{bmatrix} = \begin{bmatrix} 3 \\ -6 \end{bmatrix}$$

## 2. Algebraic Properties of ℝⁿ

For all $\mathbf{u}, \mathbf{v}, \mathbf{w} \in \mathbb{R}^n$ and all scalars $c, d$

| | |
| :--- | :--- |
| (i) $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$ | (v) $c(\mathbf{u} + \mathbf{v}) = c\mathbf{u} + c\mathbf{v}$ |
| (ii) $(\mathbf{u} + \mathbf{v}) + \mathbf{w} = \mathbf{u} + (\mathbf{v} + \mathbf{w})$ | (vi) $(c + d)\mathbf{u} = c\mathbf{u} + d\mathbf{u}$ |
| (iii) $\mathbf{u} + \mathbf{0} = \mathbf{0} + \mathbf{u} = \mathbf{u}$ | (vii) $c(d\mathbf{u}) = (cd)\mathbf{u}$ |
| (iv) $\mathbf{u} + (-\mathbf{u}) = -\mathbf{u} + \mathbf{u} = \mathbf{0}$ | (viii) $1\mathbf{u} = \mathbf{u}$ |

## 3. Geometric Descriptions of ℝ²

* To each point $P(a, b)$ in the plane we can assign a vector $\overrightarrow{OP} = \begin{bmatrix} a \\ b \end{bmatrix}$, with its **tail at the origin** and its **head at the point $P$**.
* **Parallelogram Law for Vector Addition**: viewing $\mathbf{u}, \mathbf{v} \in \mathbb{R}^2$ as points in the plane, $\mathbf{u} + \mathbf{v}$ is **the fourth vertex of the parallelogram** whose other vertices are $\mathbf{u}$, $\mathbf{0}$ and $\mathbf{v}$.
* **Scalar multiplication**: viewing $\mathbf{u}$ as a point in the plane, $c\mathbf{u}$ moves the point **along the line through $\mathbf{0}$ and $\mathbf{u}$**. The **distance from the origin changes** and the direction may **flip** ($c < 0$).

## 4. Linear Combinations

> [!abstract] Definition
> Given vectors $\mathbf{v}_1, \dots, \mathbf{v}_p$ in $\mathbb{R}^n$ and scalars $c_1, \dots, c_p$,
> $$\mathbf{y} = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_p\mathbf{v}_p$$
> is called a **linear combination** of $\mathbf{v}_1, \dots, \mathbf{v}_p$, and $c_1, \dots, c_p$ are called the **weights**.

> [!example] [blank slide → my example 1] Computing a linear combination
> For $\mathbf{v}_1 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} -1 \\ 2 \end{bmatrix}$ we get $2\mathbf{v}_1 + \mathbf{v}_2 = \begin{bmatrix} 4 - 1 \\ 2 + 2 \end{bmatrix} = \begin{bmatrix} 3 \\ 4 \end{bmatrix}$.
> Setting the weights $(c_1, c_2) = (2, 1)$ with the sliders reaches the target $\mathbf{b} = (3, 4)$ exactly.

> [!example] [blank slide → my example 2] Is $\mathbf{b}$ a linear combination of $\mathbf{a}_1, \mathbf{a}_2$?
> For $\mathbf{a}_1 = \begin{bmatrix} 1 \\ -2 \\ -5 \end{bmatrix}$, $\mathbf{a}_2 = \begin{bmatrix} 2 \\ 5 \\ 6 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 7 \\ 4 \\ -3 \end{bmatrix}$,
> $$\left[\begin{array}{cc|c} 1 & 2 & 7 \\ -2 & 5 & 4 \\ -5 & 6 & -3 \end{array}\right]$$
> $R_2 + 2R_1$ → $[\,0\ 9\ |\ 18\,]$ and $R_3 + 5R_1$ → $[\,0\ 16\ |\ 32\,]$, so $x_2 = 2$ (the two equations agree), $x_1 = 7 - 2(2) = 3$.
> Hence $\mathbf{b} = 3\mathbf{a}_1 + 2\mathbf{a}_2$. Check: $3\mathbf{a}_1 = (3, -6, -15)$, $2\mathbf{a}_2 = (4, 10, 12)$, sum $= (7, 4, -3)$ ✓.

## 5. Equivalent Representations

> [!summary] Fact
> **A vector equation**
> $$x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \cdots + x_n\mathbf{a}_n = \mathbf{b}$$
> has **the same solution set** as the linear system whose **augmented matrix** is $\big[\,\mathbf{a}_1\ \ \mathbf{a}_2\ \ \cdots\ \ \mathbf{a}_n\ \ \mathbf{b}\,\big]$.
> In particular, $\mathbf{b}$ can be formed as a linear combination of $\mathbf{a}_1, \dots, \mathbf{a}_n$ ⇔ the system with the augmented matrix above **has a solution.**

## 6. Span

> [!abstract] Definition
> The **set of all linear combinations** of vectors $\mathbf{v}_1, \dots, \mathbf{v}_p$ in $\mathbb{R}^n$ is written $\operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ and is called the **subset of $\mathbb{R}^n$ spanned (generated) by** $\mathbf{v}_1, \dots, \mathbf{v}_p$.
> $\operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ is the **collection of all vectors** that can be written in the form $c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p$ ($c_i$ scalars).

> [!example] [blank slide → mine] Notes on Span (the slide has 1. 2. 3. blank)
> 1. $\mathbf{0} \in \operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ — take all the weights to be 0.
> 2. Each $\mathbf{v}_j \in \operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ — take $c_j = 1$ and the others 0.
> 3. The sum of two vectors in the Span, and a scalar multiple of a vector in the Span, are again in the Span (it is closed).

### Geometric Description: Span{v} and Span{u, v}
When $\mathbf{u}, \mathbf{v}$ are vectors in $\mathbb{R}^3$
* $\operatorname{Span}\{\mathbf{u}\}$ is **the line in $\mathbb{R}^3$ through the origin and the vector $\mathbf{u}$**.
* $\operatorname{Span}\{\mathbf{u}, \mathbf{v}\}$ is **the plane in $\mathbb{R}^3$ through the origin, $\mathbf{u}$ and $\mathbf{v}$** — provided **$\mathbf{v}$ is not a scalar multiple of $\mathbf{u}$**.

Fix $\mathbf{v}_1, \mathbf{v}_2$ and vary the weights: how far can $c_1\mathbf{v}_1 + c_2\mathbf{v}_2$ reach? If they are not parallel it covers the whole plane (everything, if in ℝ²); if parallel it stays on a line. Change the vectors and check.

## 7. Equivalent Representations (the second Fact)

> [!summary] Fact
> $$x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \cdots + x_n\mathbf{a}_n = \mathbf{b}$$
> Finding a solution of this is the same as solving the corresponding **augmented matrix** $[\,\mathbf{a}_1\ \cdots\ \mathbf{a}_n\ \ \mathbf{b}\,]$, which is the same as deciding whether the following holds.
> $$\mathbf{b} \in \operatorname{Span}\{\mathbf{a}_1, \dots, \mathbf{a}_n\}$$

**All four questions are the same question.**

| Question |
| :--- |
| Is $\mathbf{b}$ a linear combination of $\mathbf{a}_1, \dots, \mathbf{a}_n$? |
| Is $\mathbf{b} \in \operatorname{Span}\{\mathbf{a}_1, \dots, \mathbf{a}_n\}$? |
| Does $x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n = \mathbf{b}$ have a solution? |
| Is the system with augmented matrix $[\,\mathbf{a}_1 \cdots \mathbf{a}_n\ \mathbf{b}\,]$ consistent? |

> [!example] [mine] Deciding inside/outside the Span (ℝ³)
> For $\mathbf{a}_1 = (1, 0, 1)$, $\mathbf{a}_2 = (0, 1, 1)$, $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$ is the plane $z = x + y$ (the linear combination $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 = (x_1, x_2, x_1 + x_2)$).
> * $\mathbf{b} = (2, 3, 5)$: $5 = 2 + 3$ → **inside the Span**, $\mathbf{b} = 2\mathbf{a}_1 + 3\mathbf{a}_2$
> * $\mathbf{c} = (1, 1, 3)$: $3 \ne 1 + 1$ → **outside the Span**. Row reduction produces a row of the form $[\,0\ 0\ |\ 1\,]$.

## 8. Cautions

* $\operatorname{Span}$ is a **set**. Don't write an equals sign as in "$\mathbf{b} = \operatorname{Span}\{\dots\}$"; write "$\mathbf{b} \in \operatorname{Span}\{\dots\}$".
* Adding a vector that is already in the Span leaves the Span unchanged.
