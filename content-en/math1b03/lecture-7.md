---
course: MATH 1B03
week: 4
topic: Section 1.8 - Introduction to Linear Transformations
source: 1B03_section1.8.pdf
tags:
  - math1b03
  - linear-algebra
  - linear-transformation
  - lecture-note
---

# Section 1.8 Introduction to Linear Transformations (lecture slide notes)

> [!warning] About this note
> This follows the order of the slides `1B03_section1.8.pdf` (14 slides). The slides for this section **give the examples directly** (the transformation definitions, the matrix $A$, etc.), so I included their solutions; the working is mine.

> [!info] To do this week (per the schedule, week 4)
> * Read textbook 1.8, 1.9, 1.6+1.10. Recommended exercises: Section 1.8 problems 1–17, 19–30, 40, 41 / Section 1.9 problems 1–10, 15–32
> * **Assignment 3 due: Saturday Oct 3, 11:59pm.** Then start Assignment 4.
> * **Lab 1 due: Tuesday Sept 29, 11:59pm.**
> * Wednesday Sept 30 is the *National Day for Truth and Reconciliation* — no class.

## 1. Transformations

> [!abstract] Definition
> A **transformation (function, mapping)** $T$ from $\mathbb{R}^n$ to $\mathbb{R}^m$ is a rule that assigns to each vector $\mathbf{x}$ in $\mathbb{R}^n$ a **unique** vector $T(\mathbf{x})$ in $\mathbb{R}^m$. That is, it is a **mapping from $n$-space to $m$-space**.

> [!example] Slide example
> Define $T : \mathbb{R}^3 \to \mathbb{R}^2$ by $T\!\left(\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}\right) = \begin{bmatrix} x_1 x_2 \\ x_2 + x_3 \end{bmatrix}$.
> e.g. $T(1, 2, 3) = (1\cdot 2,\ 2 + 3) = (2, 5)$. 3 input entries → 2 output entries. (Because the first entry has a **product** $x_1x_2$, this transformation is not linear — we check this later.)

### Terminology
For $T : \mathbb{R}^n \to \mathbb{R}^m$

| Term | Meaning |
| :--- | :--- |
| **Domain** | $\mathbb{R}^n$ — all possible input vectors |
| **Codomain** | $\mathbb{R}^m$ — the set containing all possible outputs |
| **Image** | for $\mathbf{x} \in \mathbb{R}^n$, the vector $T(\mathbf{x})$ is called the image of $\mathbf{x}$ |
| **Range** | $\{T(\mathbf{x}) : \mathbf{x} \in \mathbb{R}^n\}$ — the set of **all outputs actually produced** |

## 2. Matrix Transformations

> [!summary] Fact
> Every $m \times n$ matrix $A$ defines a transformation $T : \mathbb{R}^n \to \mathbb{R}^m$, $\;T(\mathbf{x}) = A\mathbf{x}$.

> [!abstract] Definition
> If $T : \mathbb{R}^n \to \mathbb{R}^m$ can be given by an $m \times n$ matrix $A$, i.e. $T(\mathbf{x}) = A\mathbf{x}$, then $T$ is called a **matrix transformation**.
> Other notation: $\mathbf{x} \mapsto A\mathbf{x}$.
> * **Domain**: $\mathbb{R}^n$ &nbsp; **Codomain**: $\mathbb{R}^m$ &nbsp; **Range**: $\operatorname{Span}\{\mathbf{a}_1, \dots, \mathbf{a}_n\}$ (the Span of the columns)

> [!example] Slide example: $T : \mathbb{R}^2 \to \mathbb{R}^3$, $T(\mathbf{x}) = A\mathbf{x}$ with $A = \begin{bmatrix} 3 & 1 \\ 4 & 0 \\ 2 & 5 \end{bmatrix}$
> $$T\!\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = x_1\begin{bmatrix} 3 \\ 4 \\ 2 \end{bmatrix} + x_2\begin{bmatrix} 1 \\ 0 \\ 5 \end{bmatrix} = \begin{bmatrix} 3x_1 + x_2 \\ 4x_1 \\ 2x_1 + 5x_2 \end{bmatrix}$$
> e.g. for $\mathbf{u} = (2, -1)$, $T(\mathbf{u}) = (6 - 1,\ 8,\ 4 - 5) = (5, 8, -1)$. The range is the **plane** in $\mathbb{R}^3$ spanned by the two columns.

> [!example] Slide example: Is $T\!\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = \begin{bmatrix} 3x_1 + x_2 \\ 4x_1 \\ 2x_1 + 5x_2 \end{bmatrix}$ a matrix transformation?
> **Yes.** Each entry is a **linear expression** in $x_1, x_2$, so gathering the coefficients of $x_1$ and of $x_2$ into columns as above gives $A = \begin{bmatrix} 3 & 1 \\ 4 & 0 \\ 2 & 5 \end{bmatrix}$, and $T(\mathbf{x}) = A\mathbf{x}$.

> [!example] Slide example: Is $T : \mathbb{R}^2 \to \mathbb{R}^1$, $\;T\!\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = [\,x_1 x_2\,]$ a matrix transformation?
> **No.** If it were a matrix transformation we would need $T(c\mathbf{x}) = cT(\mathbf{x})$, but $T(2, 2) = [\,4\,]$ while $2\,T(1, 1) = 2[\,1\,] = [\,2\,]$; they differ. (This is because the entry contains a **product** $x_1x_2$.)

## 3. Linear Transformations

> [!abstract] Definition
> A transformation (mapping) $T$ is **linear** if
> a. $T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v})$ &nbsp; (for all $\mathbf{u}, \mathbf{v}$ in the domain of $T$)
> b. $T(c\mathbf{u}) = c\,T(\mathbf{u})$ &nbsp; (for all scalars $c$ and all $\mathbf{u}$ in the domain of $T$)
> hold.

> [!example] Slide example: Show that $T : \mathbb{R}^2 \to \mathbb{R}^2$, $\;T\!\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = \begin{bmatrix} x_1 + x_2 \\ 2x_2 \end{bmatrix}$ is linear
> Let $\mathbf{u} = (u_1, u_2)$, $\mathbf{v} = (v_1, v_2)$ and let $c$ be a scalar.
> a. $T(\mathbf{u} + \mathbf{v}) = \begin{bmatrix} (u_1 + v_1) + (u_2 + v_2) \\ 2(u_2 + v_2) \end{bmatrix} = \begin{bmatrix} u_1 + u_2 \\ 2u_2 \end{bmatrix} + \begin{bmatrix} v_1 + v_2 \\ 2v_2 \end{bmatrix} = T(\mathbf{u}) + T(\mathbf{v})$
> b. $T(c\mathbf{u}) = \begin{bmatrix} cu_1 + cu_2 \\ 2cu_2 \end{bmatrix} = c\begin{bmatrix} u_1 + u_2 \\ 2u_2 \end{bmatrix} = c\,T(\mathbf{u})$
> Both conditions hold, so $T$ is **linear**. $\blacksquare$

### Linear Transformations and Matrix Transformations

> [!summary] Theorem
> A transformation $T : \mathbb{R}^n \to \mathbb{R}^m$ is **linear ⇔ $T$ is a matrix transformation**.

* (⇐) The properties $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}$ and $A(c\mathbf{u}) = cA\mathbf{u}$ from Section 1.4 are exactly a and b of the definition above.
* (⇒) Which matrix $A$ it is will be constructed in the next lecture (Section 1.9, the standard matrix).
* A tip for spotting **non-linear** ones with the theorem above: if an entry has a **product** (e.g. $x_1x_2$), a **square**, or a **constant term** (e.g. $x_1 + 1$), it cannot be written with a matrix, so it is not linear.

## 4. Linear Systems and Matrix Transformations (Equivalent Representations)

*Recall*: when $A$ is an $m \times n$ matrix (columns $\mathbf{a}_1, \dots, \mathbf{a}_n$) and $\mathbf{b} \in \mathbb{R}^m$, the following are all **the same problem**.

* Solve the matrix equation $A\mathbf{x} = \mathbf{b}$
* Solve the vector equation $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \cdots + x_n\mathbf{a}_n = \mathbf{b}$
* Solve the system corresponding to the augmented matrix $[\,\mathbf{a}_1\ \mathbf{a}_2\ \cdots\ \mathbf{a}_n\ \mathbf{b}\,]$

> [!summary] Linear Systems and Matrix Transformations
> Consider $T : \mathbb{R}^n \to \mathbb{R}^m$, $T(\mathbf{x}) = A\mathbf{x}$. For a vector $\mathbf{b}$ in $\mathbb{R}^m$, solving the matrix equation $A\mathbf{x} = \mathbf{b}$ is the same as
> **finding the vectors $\mathbf{x}$ in $\mathbb{R}^n$ that $T$ sends to $\mathbf{b}$**.

> [!example] [mine] Finding preimages with the slide's $A = \begin{bmatrix} 3 & 1 \\ 4 & 0 \\ 2 & 5 \end{bmatrix}$
> For $\mathbf{b} = (5, 8, -1)$, the augmented matrix of $A\mathbf{x} = \mathbf{b}$ is $\left[\begin{array}{cc|c} 3 & 1 & 5 \\ 4 & 0 & 8 \\ 2 & 5 & -1 \end{array}\right]$ → from the second row $x_1 = 2$, from the first row $x_2 = 5 - 6 = -1$, and the third row checks: $4 - 5 = -1$ ✓. **$\mathbf{x} = (2, -1)$ is the only input that goes to $\mathbf{b}$.** On the other hand, for $\mathbf{b} = (1, 1, 1)$, the second row gives $x_1 = \tfrac14$, the first row gives $x_2 = \tfrac14$, and the third row gives $\tfrac12 + \tfrac54 = \tfrac74 \ne 1$, a contradiction → it is outside the range (the plane), so it **has no preimage.**

## 5. Seeing It

By changing the $2 \times 2$ matrix $A$ you can see how $T(\mathbf{x}) = A\mathbf{x}$ deforms the plane. A linear transformation sends **lines to lines**, **the origin to the origin**, and preserves parallelism. (In the next lecture, the columns of the standard matrix = the images of the basis vectors show up directly in the picture.)

## 6. Common Mistakes

* A transformation with $T(\mathbf{0}) \ne \mathbf{0}$ (e.g. a translation $\mathbf{x} \mapsto \mathbf{x} + \mathbf{b}$) is **not linear.** (If linear, $T(\mathbf{0}) = T(0\cdot\mathbf{0}) = 0\cdot T(\mathbf{0}) = \mathbf{0}$.)
* Mixing up the **domain / codomain / range** — the range is a **subset** of the codomain, the set of only what is actually reached.
