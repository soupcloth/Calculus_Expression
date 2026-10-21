---
course: MATH 1B03
week: 3
topic: Section 1.5 - Solution Sets of Linear Systems
source: 1B03_section1.5.pdf
tags:
  - math1b03
  - linear-algebra
  - homogeneous
  - parametric-vector-form
  - lecture-note
---

# Section 1.5 Solution Sets of Linear Systems (lecture slide notes)

> [!warning] About this note
> This follows the order of the slides `1B03_section1.5.pdf` (11 slides). **Four "Example:" boxes were blank**, so I put in examples I made and marked them **[blank slide → my example]**.

## 1. Homogeneous Linear Systems

> [!abstract] Definition
> A system is **homogeneous** if it can be written in the form $A\mathbf{x} = \mathbf{0}$, where $A$ is an $m \times n$ matrix and $\mathbf{0}$ is the zero vector in $\mathbb{R}^m$.

> [!note] Note
> $A\mathbf{x} = \mathbf{0}$ **always has at least the solution $\mathbf{x} = \mathbf{0}$**, called the **trivial solution**. That is, a homogeneous system is **never inconsistent.**

> [!example] [blank slide → my example] Homogeneous Linear Systems
> $$\begin{cases} 3x_1 + 5x_2 - 4x_3 = 0 \\ -3x_1 - 2x_2 + 4x_3 = 0 \\ 6x_1 + x_2 - 8x_3 = 0 \end{cases}$$
> Row reduce the augmented matrix.
> * $R_2 \leftarrow R_2 + R_1$ → $[\,0\ \ 3\ \ 0\ |\ 0\,]$, &nbsp; $R_3 \leftarrow R_3 - 2R_1$ → $[\,0\ \ {-9}\ \ 0\ |\ 0\,]$
> * $R_3 \leftarrow R_3 + 3R_2$ → a zero row. The pivot columns are 1 and 2 → **$x_3$ is a free variable.**
> * From the second row $x_2 = 0$, and from the first row $3x_1 - 4x_3 = 0$ → $x_1 = \tfrac43 x_3$.
> $$\mathbf{x} = x_3\begin{bmatrix} \tfrac43 \\ 0 \\ 1 \end{bmatrix}$$
> The solution set is a **line** through the origin.

### Fundamental Question
Does a homogeneous system have **only the trivial solution**, or **infinitely many solutions**?

> [!summary] Fact
> $A\mathbf{x} = \mathbf{0}$ has a **nontrivial solution** ⇔ the system has **at least one free variable**.

## 2. Nonhomogeneous Linear Systems

> [!abstract] Definition
> A system is **nonhomogeneous** if it can be written in the form $A\mathbf{x} = \mathbf{b}$ ($A$ is $m \times n$, $\mathbf{b} \in \mathbb{R}^m$, **$\mathbf{b} \ne \mathbf{0}$**).

> [!example] [blank slide → my example] Nonhomogeneous Linear Systems
> The system formed by attaching the right-hand side $\mathbf{b} = (7, -1, -4)$ to the coefficient matrix of the example above has the particular solution $\mathbf{p} = (-1, 2, 0)$.
> Check: $3(-1) + 5(2) = 7$ ✓, &nbsp; $-3(-1) - 2(2) = -1$ ✓, &nbsp; $6(-1) + 2 = -4$ ✓.
> Since the coefficient matrix is the same, the homogeneous solution is the same $x_3\left(\tfrac43, 0, 1\right)$ as before, and the general solution is
> $$\mathbf{x} = \begin{bmatrix} -1 \\ 2 \\ 0 \end{bmatrix} + x_3\begin{bmatrix} \tfrac43 \\ 0 \\ 1 \end{bmatrix}$$

## 3. Relationship Between the Solutions of $A\mathbf{x} = \mathbf{0}$ and $A\mathbf{x} = \mathbf{b}$

> [!summary] Theorem
> Suppose the equation $A\mathbf{x} = \mathbf{b}$ is **consistent** and $\mathbf{p}$ is one of its solutions. Then **every solution** of $A\mathbf{x} = \mathbf{b}$ can be written in the form
> $$\mathbf{w} = \mathbf{p} + \mathbf{v}_h$$
> where $\mathbf{v}_h$ is **any solution of the homogeneous equation $A\mathbf{x} = \mathbf{0}$**.

> [!tip] Key Idea (slide)
> To **find all solutions** of a nonhomogeneous system, first find **one solution**, and add to it **the general solution of the corresponding homogeneous system**.

**Why is this true (idea of the proof)**
* $\mathbf{p} + \mathbf{v}_h$ is a solution: $A(\mathbf{p} + \mathbf{v}_h) = A\mathbf{p} + A\mathbf{v}_h = \mathbf{b} + \mathbf{0} = \mathbf{b}$.
* Conversely, if $\mathbf{w}$ is a solution then $A(\mathbf{w} - \mathbf{p}) = \mathbf{b} - \mathbf{b} = \mathbf{0}$, so $\mathbf{v}_h := \mathbf{w} - \mathbf{p}$ is a solution of the homogeneous equation and $\mathbf{w} = \mathbf{p} + \mathbf{v}_h$.

**Geometric meaning**: the nonhomogeneous solution set is the homogeneous solution set (a line or plane through the origin) **translated by $\mathbf{p}$**. Change the coefficients and check that the two lines are always parallel.

> [!example] [mine] The case of a single equation
> $x_1 - 2x_2 = 4$. Setting $x_2 = t$ gives $x_1 = 4 + 2t$, so
> $$\mathbf{x} = \begin{bmatrix} 4 \\ 0 \end{bmatrix} + t\begin{bmatrix} 2 \\ 1 \end{bmatrix}$$
> a particular solution $\mathbf{p} = (4, 0)$ and the direction of the homogeneous solutions $\mathbf{v}_h = (2, 1)$ (a solution of $x_1 - 2x_2 = 0$).

## 4. Solution Sets in Parametric Vector Form

> [!summary] Summary — the steps for describing the solution set of a system in **parametric vector form**
> 1. Reduce the augmented matrix to **reduced echelon form**.
> 2. Find the **basic and free variables**.
> 3. Solve for the **basic variables in terms of the free variables**.
> 4. Write the general solution in **vector form**.
> 5. Express the solution as a **linear combination of vectors**.

> [!example] [blank slide → my example] Solution Sets in Parametric Vector Form
> The RREF example from the previous lecture (basic variables $x_1, x_3, x_5$ / free variables $x_2, x_4$)
> $$x_1 = -6x_2 - 3x_4,\ \ x_3 = 5 + 4x_4,\ \ x_5 = 7$$
> $$\mathbf{x} = \begin{bmatrix} 0 \\ 0 \\ 5 \\ 0 \\ 7 \end{bmatrix} + x_2\begin{bmatrix} -6 \\ 1 \\ 0 \\ 0 \\ 0 \end{bmatrix} + x_4\begin{bmatrix} -3 \\ 0 \\ 4 \\ 1 \\ 0 \end{bmatrix}$$
> The first vector is the particular solution $\mathbf{p}$, and the last two vectors span the solutions of the homogeneous equation. If you run the free-variable example in the row-reduction tool to the end, you get the same result.

## 5. Common Mistakes

* Writing the solution set of a nonhomogeneous equation as a $\operatorname{Span}$ — if $\mathbf{p} \ne \mathbf{0}$ it **does not pass through the origin**, so it is not a Span (it is a particular solution + a Span).
* Writing that the solution set of a homogeneous equation is **empty** — $\mathbf{0}$ is always there.
