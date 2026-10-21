---
course: MATH 1B03
topic: Section 2.2 - The Inverse of a Matrix
source: 1B03_section2.2.pdf
tags:
  - math1b03
  - linear-algebra
  - inverse-matrix
  - determinant
  - lecture-note
---

# Section 2.2 The Inverse of a Matrix (lecture slide notes)

> [!warning] About this note
> This follows the order of the slides `1B03_section2.2 .pdf` (15 slides). Among the "Example:" boxes, **the algorithm example in the middle (slide 12) was blank**, so I made up and solved a $3 \times 3$ example myself. The other examples (slides 4, 5, 8, 14) have data on the slides, so I included their solutions, and **the working is mine.**

## 1. The Inverse of a Matrix

> [!abstract] Definition
> An $n \times n$ matrix $A$ is **invertible** if
> $$CA = I \quad \text{and} \quad AC = I$$
> there exists an $n \times n$ matrix $C$ satisfying this ($I = I_n$). In that case $C$ is called the **inverse** of $A$ and written $A^{-1}$.

> [!tip] Key Idea
> **$A^{-1}$ "undoes" the action of $A$.** Multiplying by $A$ and then by $A^{-1}$ takes you back to where you started.

> [!note] Intuitively
> * If the action of $A$ **preserves enough information** that it can be uniquely undone, $A$ is **invertible (or nonsingular)**.
> * If the action of $A$ **loses information that cannot be recovered**, $A$ is **not invertible and is called singular**.

> [!example] Slide example 1
> $A = \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$ is invertible with inverse $C = \begin{bmatrix} 1 & -3 \\ 0 & 1 \end{bmatrix}$.
> Check: $AC = \begin{bmatrix} 1 & -3 + 3 \\ 0 & 1 \end{bmatrix} = I$ ✓ (and likewise $CA = I$).

> [!example] Slide example 2
> $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ is **not invertible.**
> Reason: whatever $C$ you multiply by, **the second row of $AC$ is always $(0, 0)$**, so it can never be $I$. (Intuition: $A$ is $(x_1, x_2) \mapsto (x_1, 0)$, which erases the information in $x_2$ and so cannot be undone.)

## 2. The Determinant of a 2 × 2 Matrix

> [!abstract] Definition
> The **determinant** of $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ is the number
> $$\det A = ad - bc$$

> [!tip] Key Idea
> The determinant is **a single number** associated with a square matrix that reveals important information about the matrix.

## 3. The Inverse of a 2 × 2 Matrix

> [!summary] Theorem
> If $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ and $\det A \neq 0$, then $A$ is invertible and
> $$A^{-1} = \frac{1}{\det A}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$$

> [!tip] Key Idea
> **A $2 \times 2$ matrix $A$ is invertible $\iff$ $\det A \neq 0$.**
> How to remember: **swap** the diagonal entries $a, d$, **change the sign** of the other two entries $b, c$, and divide everything by $\det A$.

> [!example] Slide example
> Determine whether $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ is invertible, and if so find its inverse.
> * $\det A = 1\cdot 4 - 2\cdot 3 = -2 \neq 0$ → **invertible**.
> * $A^{-1} = \dfrac{1}{-2}\begin{bmatrix} 4 & -2 \\ -3 & 1 \end{bmatrix} = \begin{bmatrix} -2 & 1 \\ \tfrac{3}{2} & -\tfrac{1}{2} \end{bmatrix}$
> * Check: $AA^{-1} = \begin{bmatrix} -2 + 3 & 1 - 1 \\ -6 + 6 & 3 - 2 \end{bmatrix} = I$ ✓

## 4. Properties of Invertible Matrices

> [!summary] Theorem
> If $A$ and $B$ are invertible, then
> 1. $A^{-1}$ is invertible and $(A^{-1})^{-1} = A$.
> 2. $A^T$ is invertible and $(A^T)^{-1} = (A^{-1})^T$.
> 3. For a nonzero scalar $c$, $cA$ is invertible and $(cA)^{-1} = c^{-1}A^{-1}$.
> 4. $AB$ is invertible and $(AB)^{-1} = B^{-1}A^{-1}$.
> 5. $A^{-1}$ is **unique**.

> [!warning] The order reverses in item 4
> $(AB)^{-1} = B^{-1}A^{-1}$. As with the transpose, **the order reverses.** Intuition: if you put on socks and then shoes, to undo it you must **take off the shoes first** and then the socks (since $B$ was applied first, $B^{-1}$ is applied **last**).

## 5. Finding A⁻¹

> [!summary] Theorem
> An $n \times n$ matrix $A$ is invertible $\iff$ **$A$ is row equivalent to $I_n$**.
> In that case, **the same sequence of elementary row operations** that reduces $A$ to $I_n$ transforms $I_n$ into $A^{-1}$.

### Algorithm for Finding $A^{-1}$

> [!abstract] Procedure
> 1. Form the **augmented matrix $[\,A \mid I\,]$**.
> 2. **Row reduce** this augmented matrix using elementary row operations.
> 3. If **the left side becomes the identity matrix**, then $[\,A \mid I\,] \sim [\,I \mid A^{-1}\,]$, so $A$ is invertible and **the right side is $A^{-1}$**.
> 4. If the left side **does not become** $I$, then $A$ is not invertible.

> [!example] Example (one I made)
> Find the inverse of $A = \begin{bmatrix} 0 & 1 & 2 \\ 1 & 0 & 3 \\ 4 & -3 & 8 \end{bmatrix}$.
>
> $$[\,A \mid I\,] = \left[\begin{array}{ccc|ccc} 0 & 1 & 2 & 1 & 0 & 0 \\ 1 & 0 & 3 & 0 & 1 & 0 \\ 4 & -3 & 8 & 0 & 0 & 1 \end{array}\right]$$
> 1. $R_1 \leftrightarrow R_2$ (put the pivot at row 1, column 1): row 1 = $(1, 0, 3 \mid 0, 1, 0)$, row 2 = $(0, 1, 2 \mid 1, 0, 0)$.
> 2. $R_3 \to R_3 - 4R_1$: row 3 = $(0, -3, -4 \mid 0, -4, 1)$.
> 3. $R_3 \to R_3 + 3R_2$: row 3 = $(0, 0, 2 \mid 3, -4, 1)$.
> 4. $R_3 \to \tfrac{1}{2}R_3$: row 3 = $(0, 0, 1 \mid \tfrac{3}{2}, -2, \tfrac{1}{2})$.
> 5. $R_1 \to R_1 - 3R_3$: row 1 = $(1, 0, 0 \mid -\tfrac{9}{2}, 7, -\tfrac{3}{2})$.
> 6. $R_2 \to R_2 - 2R_3$: row 2 = $(0, 1, 0 \mid -2, 4, -1)$.
>
> The left side has become $I$, so $A$ is invertible and
> $$A^{-1} = \begin{bmatrix} -\tfrac{9}{2} & 7 & -\tfrac{3}{2} \\ -2 & 4 & -1 \\ \tfrac{3}{2} & -2 & \tfrac{1}{2} \end{bmatrix}$$
> Check: $AA^{-1} = I$ ✓ (verified by multiplying out).

## 6. The Inverse and the Solutions of Ax = b

> [!summary] Theorem
> If $A$ is an **invertible $n \times n$ matrix**, then **for every $\mathbf{b} \in \mathbb{R}^n$** the equation $A\mathbf{x} = \mathbf{b}$ has the **unique solution**
> $$\mathbf{x} = A^{-1}\mathbf{b}$$
> .

> [!example] Slide example
> Solve the following.
> $$\begin{aligned} x_1 + 2x_2 &= 10 \\ 2x_1 + 5x_2 &= 12 \end{aligned}$$
> * $A = \begin{bmatrix} 1 & 2 \\ 2 & 5 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} 10 \\ 12 \end{bmatrix}$. Since $\det A = 5 - 4 = 1$, $A^{-1} = \begin{bmatrix} 5 & -2 \\ -2 & 1 \end{bmatrix}$.
> * $\mathbf{x} = A^{-1}\mathbf{b} = \begin{bmatrix} 5\cdot 10 - 2\cdot 12 \\ -2\cdot 10 + 12 \end{bmatrix} = \begin{bmatrix} 26 \\ -8 \end{bmatrix}$
> * Check: $26 + 2(-8) = 10$ ✓, $2(26) + 5(-8) = 12$ ✓.

> [!tip] Key Idea
> The number of solutions of a linear system is tied to **the invertibility of the coefficient matrix**. **A system with $n$ equations and $n$ unknowns has exactly one solution $\iff$ the coefficient matrix row reduces to $I_n$ $\iff$ the coefficient matrix is invertible.**

> [!note] Practical tip
> When you need just one solution, **row reducing $[\,A \mid \mathbf{b}\,]$ directly** is usually faster than finding $A^{-1}$. The inverse formula is useful for $2 \times 2$ and for theoretical proofs.
