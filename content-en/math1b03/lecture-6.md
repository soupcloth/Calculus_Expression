---
course: MATH 1B03
week: 3
topic: Section 1.7 - Linear Independence
source: 1B03_section1.71.pdf
tags:
  - math1b03
  - linear-algebra
  - linear-independence
  - lecture-note
---

# Section 1.7 Linear Independence (lecture slide notes)

> [!warning] About this note
> This follows the order of the slides `1B03_section1.71.pdf` (14 slides, Section 1.7). The slides for this section **give the example data directly** (vectors $(1,0), (1,2), (3,4)$, etc.), so I included their solutions in this note. The working is mine.

## 1. Linear Independence

> [!abstract] Definition
> A set of vectors $\{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_p\}$ in $\mathbb{R}^n$ is **linearly independent** if the vector equation
> $$x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + \cdots + x_p\mathbf{v}_p = \mathbf{0}$$
> has **only the trivial solution**.
>
> The set $\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ is **linearly dependent** if there exist weights $c_1, \dots, c_p$, **not all zero**, such that
> $$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_p\mathbf{v}_p = \mathbf{0}$$
> holds.

> [!example] Slide example 1: Show that $\mathbf{v}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$ are linearly independent
> $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 = \mathbf{0}$ is $\begin{cases} x_1 + x_2 = 0 \\ 2x_2 = 0 \end{cases}$, so $x_2 = 0$, and then $x_1 = 0$. **Only the trivial solution** → linearly independent. $\blacksquare$

> [!example] Slide example 2: Show that $\mathbf{v}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$, $\mathbf{v}_3 = \begin{bmatrix} 3 \\ 4 \end{bmatrix}$ are linearly dependent
> $x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + x_3\mathbf{v}_3 = \mathbf{0}$ is $\begin{cases} x_1 + x_2 + 3x_3 = 0 \\ 2x_2 + 4x_3 = 0 \end{cases}$.
> With 3 unknowns and 2 equations, **there is a free variable.** Taking $x_3 = 1$ gives $x_2 = -2$, $x_1 = -x_2 - 3x_3 = 2 - 3 = -1$.
> Hence $-\mathbf{v}_1 - 2\mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$ (i.e. $\mathbf{v}_3 = \mathbf{v}_1 + 2\mathbf{v}_2$). Check: $-(1,0) - 2(1,2) + (3,4) = (-1-2+3,\ 0-4+4) = (0, 0)$ ✓. There is a nontrivial solution, so **linearly dependent.** $\blacksquare$
> (In the figure below, if you join the three vectors head to tail, you can see the weights for which the triangle closes.)

## 2. Testing with a Matrix (Note)

> [!note] Note
> Deciding whether a set of vectors $\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ in $\mathbb{R}^n$ is linearly independent is the same as deciding whether the **homogeneous system**
> $$\big[\,\mathbf{v}_1\ \ \mathbf{v}_2\ \ \cdots\ \ \mathbf{v}_p\,\big]\mathbf{x} = \mathbf{0}$$
> has **only the trivial solution**.

### Linear Independence of Matrix Columns

> [!abstract] Definition
> Given a matrix $A = [\,\mathbf{a}_1\ \mathbf{a}_2\ \cdots\ \mathbf{a}_n\,]$, if the set $\{\mathbf{a}_1, \dots, \mathbf{a}_n\}$ is linearly independent we say **the columns of $A$ are linearly independent**.

> [!summary] Note
> The columns of $A$ are linearly independent ⇔ the system represented by the augmented matrix $[\,\mathbf{a}_1\ \mathbf{a}_2\ \cdots\ \mathbf{a}_n\ |\ \mathbf{0}\,]$ has **only the trivial solution** ⇔ the equation $A\mathbf{x} = \mathbf{0}$ has **only the trivial solution**.
> (From the facts of Section 1.5: only the trivial solution ⇔ **no free variables** ⇔ **every column is a pivot column**.)

## 3. Sets with One or Two Vectors

> [!summary] Fact
> * A set $\{\mathbf{v}\}$ with **only one vector** is linearly independent ⇔ $\mathbf{v} \ne \mathbf{0}$.
> * A set $\{\mathbf{u}, \mathbf{v}\}$ of **two vectors** is **linearly dependent if one vector is a scalar multiple of the other**, and is linearly independent ⇔ **neither vector is a scalar multiple of the other.**

## 4. Geometric Interpretation in ℝ² or ℝ³

**Two vectors**
* If $\mathbf{u}, \mathbf{v}$ are **linearly dependent**, they lie **on the same line** — that is, they point in the **same or opposite directions**.
* If $\mathbf{u}, \mathbf{v}$ are **linearly independent**, they are **not parallel and point in different directions**.

**Three vectors**
* If $\mathbf{u}, \mathbf{v}, \mathbf{w}$ are **linearly dependent**, they lie **in the same plane**.
* If $\mathbf{u}, \mathbf{v}, \mathbf{w}$ are **linearly independent**, they **do not all lie in the same plane.**

## 5. Theorems About Linear Dependence

> [!abstract] Theorem 1
> If a set $S = \{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ **contains the zero vector**, then $S$ is **linearly dependent**.

> [!abstract] Theorem 2
> A set $S = \{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ of **two or more** vectors is **linearly dependent ⇔ at least one vector of $S$ can be written as a linear combination of the others.**
> If $S$ is linearly dependent and $\mathbf{v}_1 \ne \mathbf{0}$, then **some $\mathbf{v}_j$ ($j > 1$) can be written as a linear combination of the preceding vectors $\mathbf{v}_1, \dots, \mathbf{v}_{j-1}$.**

> [!abstract] Theorem 3
> A set in which **the number of vectors exceeds the number of entries in each vector** is **linearly dependent**.
> That is, a set $\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ in $\mathbb{R}^n$ is **linearly dependent if $p > n$**.

> [!example] Slide example
> The vectors $\mathbf{v}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$, $\mathbf{v}_3 = \begin{bmatrix} 3 \\ 4 \end{bmatrix}$ have $p = 3$, $n = 2$, and $p > n$, so they are **linearly dependent**.

### The Case $p \le n$ (Note)

> [!danger] Note
> If a set $S = \{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ in $\mathbb{R}^n$ has $p \le n$, then $S$ may or **may not** be linearly independent.

> [!example] Slide example
> $\mathbf{v}_1 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} 3 \\ 6 \end{bmatrix}$ are **linearly dependent** even though $p = 2$, $n = 2$. Since $\mathbf{v}_2 = 3\mathbf{v}_1$, we have $3\mathbf{v}_1 - \mathbf{v}_2 = \mathbf{0}$.

## 6. Common Mistakes

* "Taking them two at a time, they're not parallel, so they're independent" — **wrong.** One of three vectors can be a linear combination of the other two (above, $(1,0), (1,2), (3,4)$ have no two parallel, yet are dependent).
* Independence is decided by **whether every column of the coefficient matrix $A$ is a pivot column**. The augmented column on the right-hand side, which is $\mathbf{0}$, stays 0 under row reduction and so has no effect on the decision.
* The $p > n$ theorem is a theorem that **tells you dependence**; $p \le n$ does not guarantee independence.
