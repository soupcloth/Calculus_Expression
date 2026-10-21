---
course: MATH 1B03
topic: Section 2.3 - Characterizations of Invertible Matrices
source: 1B03_section2.3.pdf
tags:
  - math1b03
  - linear-algebra
  - invertible-matrix-theorem
  - triangular-matrix
  - lecture-note
---

# Section 2.3 Characterizations of Invertible Matrices (lecture slide notes)

> [!warning] About this note
> This follows the order of the slides `1B03_section2.3.pdf` (10 slides). **Two "Example:" boxes (the invertible matrix theorem example and the value-of-$k$ example for a triangular matrix) had empty matrices in the PDF**, so I made up the examples myself (the computations were verified). They may differ from the examples in actual class.

## 1. The Invertible Matrix Theorem ⭐⭐⭐

> [!summary] Theorem (IMT)
> Let $A$ be a **square $n \times n$ matrix**. Then the following statements are **all equivalent** (if one is true they are all true; if one is false they are all false).
> * **(a)** $A$ is an invertible matrix.
> * **(b)** $A$ is row equivalent to $I_n$.
> * **(c)** $A$ has **$n$ pivot positions**.
> * **(d)** The equation $A\mathbf{x} = \mathbf{0}$ has **only the trivial solution**.
> * **(e)** The columns of $A$ are **linearly independent**.
> * **(f)** The linear transformation $\mathbf{x} \mapsto A\mathbf{x}$ is **one-to-one**.
> * **(g)** The equation $A\mathbf{x} = \mathbf{b}$ has **at least one solution for every $\mathbf{b} \in \mathbb{R}^n$**.
> * **(h)** The columns of $A$ **span $\mathbb{R}^n$**.
> * **(i)** The linear transformation $\mathbf{x} \mapsto A\mathbf{x}$ maps $\mathbb{R}^n$ **onto $\mathbb{R}^n$**.
> * **(j)** There is an $n \times n$ matrix $C$ such that $CA = I$.
> * **(k)** There is an $n \times n$ matrix $D$ such that $AD = I$.
> * **(l)** $A^T$ is an invertible matrix.

> [!tip] In plain words
> For a square matrix, **"one-to-one (injective)" and "onto (surjective)" become the same thing** (for ordinary functions they are separate). So almost every concept we have learned so far — **pivots, linear independence, span, existence and uniqueness of solutions, properties of linear transformations** — is tied together by the single question "**Is $A$ invertible?**" Check just one item on this list and you get the rest for free.

> [!note] How to remember it (a grouping I made)
> * **Pivot/elimination view**: (b), (c) — $n$ pivots, reduces to $I_n$
> * **Linear-independence view**: (d), (e), (f) — only the trivial solution, independent columns, one-to-one
> * **Span/existence view**: (g), (h), (i) — every $\mathbf{b}$ is solvable, the columns span $\mathbb{R}^n$, onto
> * **Inverse view**: (a), (j), (k), (l) — an inverse exists, left/right inverses, the transpose is invertible too

> [!example] Example (one I made)
> Is $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ invertible?
> * The second column $(2, 4) = 2 \cdot (1, 2)$, so **the columns are linearly dependent** (IMT (e) is false).
> * By the IMT, **all the statements are false**. That is, $A$ is not invertible, has only 1 pivot, $A\mathbf{x} = \mathbf{0}$ has a nontrivial solution (e.g. $(2, -1)$), $A\mathbf{x} = \mathbf{b}$ **has no solution for some $\mathbf{b}$**, and $\mathbf{x} \mapsto A\mathbf{x}$ is neither one-to-one nor onto.
> * Check: $A\begin{bmatrix} 2 \\ -1 \end{bmatrix} = \begin{bmatrix} 2 - 2 \\ 4 - 4 \end{bmatrix} = \mathbf{0}$ ✓. (Also $\det A = 4 - 4 = 0$, which agrees with the test of Section 2.2.)

## 2. One-Sided Inverses

> [!summary] Theorem
> If $A$ and $B$ are **square matrices** and $AB = I$, then $A$ and $B$ are **both invertible** with $B = A^{-1}$ and $A = B^{-1}$.

> [!tip] Key Idea
> **For square matrices, checking just one of $AB = I$ and $BA = I$ is enough.** The other follows automatically. (This also means that (j) and (k) of the IMT are equivalent.) For non-square matrices this statement does not hold.

## 3. Triangular Matrices

> [!abstract] Definition
> Let $A$ be a square matrix.
> * **Upper triangular**: all nonzero entries are **on or above the main diagonal**.
> * **Lower triangular**: all nonzero entries are **on or below the main diagonal**.

> [!summary] Fact
> **A triangular matrix is invertible $\iff$ all its diagonal entries are nonzero.**

> [!example] Example (one I made)
> For what value of $k$ is $A = \begin{bmatrix} 2 & 5 & 1 \\ 0 & k-3 & 4 \\ 0 & 0 & 7 \end{bmatrix}$ invertible?
> * It is upper triangular, so **the diagonal entries $2,\ k-3,\ 7$ must all be nonzero.**
> * Since $2 \neq 0$ and $7 \neq 0$, the condition is $k - 3 \neq 0$, i.e. **$k \neq 3$**.
> * Reason (IMT (c)): a triangular matrix is already in echelon form, so **the diagonal entries are the pivots**. If all the diagonal entries are nonzero there are 3 pivots, and if $k = 3$ there is no pivot in the second column.

## 4. Invertible Linear Transformations

> [!abstract] Definition
> A linear transformation $T : \mathbb{R}^n \to \mathbb{R}^n$ is **invertible** if there is a function $S : \mathbb{R}^n \to \mathbb{R}^n$ such that
> $$S(T(\mathbf{x})) = \mathbf{x} \quad \text{and} \quad T(S(\mathbf{x})) = \mathbf{x} \qquad \text{for all } \mathbf{x} \in \mathbb{R}^n$$
> holds. In this case $S$ is called the **inverse** of $T$ and is written $T^{-1}$.

> [!summary] Theorem
> Let $T : \mathbb{R}^n \to \mathbb{R}^n$ be a linear transformation with **standard matrix** $A$. Then
> $$T \text{ is invertible} \iff A \text{ is an invertible matrix}$$
> If $T$ is invertible, **the standard matrix of $T^{-1}$ is $A^{-1}$**, i.e.
> $$T^{-1}(\mathbf{x}) = A^{-1}\mathbf{x}$$

> [!tip] Key Idea
> **A linear transformation and its matrix representation have the same invertibility.** Undoing the transformation is the same as multiplying by the matrix's inverse.

> [!example] Example (Section 2.2's example seen again as a transformation)
> For $T(\mathbf{x}) = A\mathbf{x}$ with $A = \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$ (a **shear** pushing horizontally: $(x_1, x_2) \mapsto (x_1 + 3x_2,\ x_2)$), $A^{-1} = \begin{bmatrix} 1 & -3 \\ 0 & 1 \end{bmatrix}$, so
> $$T^{-1}(x_1, x_2) = (x_1 - 3x_2,\ x_2)$$
> that is, **pushing the same amount in the opposite direction** brings it back to the original.
