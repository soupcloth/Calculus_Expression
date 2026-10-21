---
course: MATH 1B03
week: 3
topic: Section 1.4 - The Matrix Equation Ax = b
source: 1B03_section1.4.pdf
tags:
  - math1b03
  - linear-algebra
  - matrix-equation
  - lecture-note
---

# Section 1.4 The Matrix Equation Ax = b (lecture slide notes)

> [!warning] About this note
> This follows the order of the slides `1B03_section1.4.pdf` (12 slides). **Five "Example(s):" boxes were blank**, so I put in examples I made and marked them **[blank slide → my example]**.

> [!info] To do this week (per the schedule, week 3)
> * Read textbook 1.4, 1.5, 1.7. Recommended exercises: Section 1.4 problems 1–36 / Section 1.5 problems 1–36, 45–48 / Section 1.7 problems 1–44
> * **Assignment 2 due: Saturday Sept 26, 11:59pm.** Then start Assignment 3.
> * Continue Matlab **Lab 1**.

## 1. Product of a Matrix and a Vector

> [!abstract] Definition
> If $A$ is an **$m \times n$ matrix** with columns $\mathbf{a}_1, \dots, \mathbf{a}_n$ and $\mathbf{x} \in \mathbb{R}^n$, the **product** $A\mathbf{x}$ of $A$ and $\mathbf{x}$ is **the linear combination of the columns of $A$ using the corresponding entries of $\mathbf{x}$ as weights**.
> $$A\mathbf{x} = \big[\,\mathbf{a}_1\ \ \mathbf{a}_2\ \ \cdots\ \ \mathbf{a}_n\,\big]\begin{bmatrix} x_1 \\ \vdots \\ x_n \end{bmatrix} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \cdots + x_n\mathbf{a}_n$$

* For $A\mathbf{x}$ to be **defined**, the **number of columns of $A$ = the number of entries of $\mathbf{x}$**. The result is a vector in $\mathbb{R}^m$.

> [!example] [blank slide → my examples 1, 2] Product of a Matrix and a Vector
> $$A = \begin{bmatrix} 1 & 2 & -1 \\ 0 & -5 & 3 \end{bmatrix},\quad \mathbf{x} = \begin{bmatrix} 4 \\ 3 \\ 7 \end{bmatrix}: \quad A\mathbf{x} = 4\begin{bmatrix} 1 \\ 0 \end{bmatrix} + 3\begin{bmatrix} 2 \\ -5 \end{bmatrix} + 7\begin{bmatrix} -1 \\ 3 \end{bmatrix} = \begin{bmatrix} 4 + 6 - 7 \\ 0 - 15 + 21 \end{bmatrix} = \begin{bmatrix} 3 \\ 6 \end{bmatrix}$$
> Compare the two ways of computing (linear combination of columns vs. the row-vector rule).
>
> Example 2 (checking the size condition): multiplying a $2 \times 3$ matrix $A$ by a vector with **2 entries** is **not defined** — there are 3 columns, so $\mathbf{x}$ must have 3 entries.

## 2. Equivalent Representations

> [!summary] Theorem
> When $A$ is an $m \times n$ matrix with columns $\mathbf{a}_1, \dots, \mathbf{a}_n$ and $\mathbf{b} \in \mathbb{R}^m$, the following **three all have the same solution set**.
> 1. The **matrix equation** $A\mathbf{x} = \mathbf{b}$
> 2. The **vector equation** $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \cdots + x_n\mathbf{a}_n = \mathbf{b}$
> 3. The **system of linear equations** with augmented matrix $[\,\mathbf{a}_1\ \ \mathbf{a}_2\ \ \cdots\ \ \mathbf{a}_n\ \ \mathbf{b}\,]$

## 3. Existence of Solutions

> [!summary] Fact
> The equation $A\mathbf{x} = \mathbf{b}$ has a solution **if and only if $\mathbf{b}$ is a linear combination of the columns of $A$**.

> [!example] [blank slide → my example] Existence of Solutions
> In $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ the second column is twice the first ($\mathbf{a}_2 = 2\mathbf{a}_1$), so every linear combination of the columns lies on the line $y = 2x$. Hence for $\mathbf{b} = (1, 2)$ the equation $A\mathbf{x} = \mathbf{b}$ **has a solution**, and for $\mathbf{b} = (1, 3)$ it **has no solution.**

> [!abstract] Theorem
> For an $m \times n$ matrix $A$ the following four statements are **logically equivalent** (all true or all false).
> a. For **each** $\mathbf{b} \in \mathbb{R}^m$, the equation $A\mathbf{x} = \mathbf{b}$ **has a solution**.
> b. **Each** $\mathbf{b} \in \mathbb{R}^m$ is a **linear combination** of the columns of $A$.
> c. The columns of $A$ **span** $\mathbb{R}^m$.
> d. $A$ has a **pivot position in every row**.

> [!danger] Note (emphasized on the slide)
> This theorem is about the **coefficient matrix $A$**, **not the augmented matrix!**

> [!example] [blank slide → my examples] Examples
> * $A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 1 & 1 \end{bmatrix}$ ($3 \times 2$): with only 2 columns it cannot span $\mathbb{R}^3$. There is no pivot in the third row (d fails), so it is not solvable for every $\mathbf{b}$.
> * $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ ($2 \times 2$): $\det = 4 - 6 = -2 \ne 0$, so the two columns are independent → a pivot in every row → there is a solution for every $\mathbf{b}$.

## 4. Computation of Ax

> [!abstract] Row–Vector Rule for Computing $A\mathbf{x}$
> When the product $A\mathbf{x}$ is defined, the **$i$-th entry** of $A\mathbf{x}$ is **the sum of the products of the entries of the $i$-th row of $A$ with the corresponding entries of the vector $\mathbf{x}$**.
> $$(A\mathbf{x})_i = a_{i1}x_1 + a_{i2}x_2 + \cdots + a_{in}x_n$$

> [!example] [blank slide → my example] Computation of Ax
> First entry of the example above: $1\cdot 4 + 2\cdot 3 + (-1)\cdot 7 = 3$, second entry: $0\cdot 4 + (-5)\cdot 3 + 3\cdot 7 = 6$. **This equals the result $(3, 6)$ computed as a linear combination of columns.**

## 5. Properties of the Matrix-Vector Product

> [!abstract] Theorem
> When $A$ is an $m \times n$ matrix, $\mathbf{u}, \mathbf{v} \in \mathbb{R}^n$, and $c$ is a scalar
> a. $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}$
> b. $A(c\mathbf{u}) = c\,A(\mathbf{u})$

These two properties become the **definition of a linear transformation** in Section 1.8.

## 6. Common Mistakes

* Ignoring the **size condition** of $A\mathbf{x}$ ($m \times n$ times $n \times 1$).
* Applying the existence theorem to the **augmented matrix** — whether there is a pivot in every row depends on **$A$ only**.
* Confusing "$A\mathbf{x} = \mathbf{b}$ has a solution (for some particular $\mathbf{b}$)" with "has a solution for **every** $\mathbf{b}$."
