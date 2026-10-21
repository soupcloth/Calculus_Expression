---
course: MATH 1B03
week: 4
topic: Section 1.9 - The Matrix of a Linear Transformation
source: 1B03_section1.9.pdf
tags:
  - math1b03
  - linear-algebra
  - standard-matrix
  - one-to-one
  - onto
  - lecture-note
---

# Section 1.9 The Matrix of a Linear Transformation (lecture slide notes)

> [!warning] About this note
> This follows the order of the slides `1B03_section1.9.pdf` (14 slides). The slides **give example data**, so I included their solutions (the working is mine); the last box, **"Example: Determine whether the linear transformation is one-to-one and onto."**, did not say which transformation, so I supplied examples.

## 1. Identity Matrix

> [!abstract] Definition
> An $n \times n$ (square) matrix is the **identity matrix** if
> * **all entries on the main diagonal are 1**, and
> * **all other entries are 0**.

## 2. Standard Basis of ℝⁿ

> [!abstract] Definition
> The set $\{\mathbf{e}_1, \mathbf{e}_2, \dots, \mathbf{e}_n\}$ is called the **standard basis of $\mathbb{R}^n$**. Here $\mathbf{e}_j$ is the **$j$-th column of the identity matrix $I_n$**.

For example, in $\mathbb{R}^2$, $\mathbf{e}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$, $\mathbf{e}_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$.

## 3. Linear Transformations and the Standard Basis

> [!summary] Fact
> If $T : \mathbb{R}^n \to \mathbb{R}^m$ is a linear transformation, then $T$ is **completely determined by what $T$ does to $\mathbf{e}_1, \mathbf{e}_2, \dots, \mathbf{e}_n$.**

> [!tip] Key Idea
> Every vector $\mathbf{x}$ in $\mathbb{R}^n$ can be written as a linear combination of the basis vectors $\mathbf{e}_1, \dots, \mathbf{e}_n$, so the transformed vector $T(\mathbf{x})$ can be written as **the same linear combination of the transformed basis vectors $T(\mathbf{e}_1), \dots, T(\mathbf{e}_n)$**.
> $$\mathbf{x} = x_1\mathbf{e}_1 + \cdots + x_n\mathbf{e}_n \ \Longrightarrow\ T(\mathbf{x}) = x_1T(\mathbf{e}_1) + \cdots + x_nT(\mathbf{e}_n)$$

> [!example] Slide example
> $T : \mathbb{R}^2 \to \mathbb{R}^3$ is a linear transformation with $T\!\left(\begin{bmatrix} 1 \\ 0 \end{bmatrix}\right) = \begin{bmatrix} 3 \\ 1 \\ 4 \end{bmatrix}$, $T\!\left(\begin{bmatrix} 0 \\ 1 \end{bmatrix}\right) = \begin{bmatrix} 2 \\ 7 \\ 1 \end{bmatrix}$. Find the formula for $T$ on an arbitrary $\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} \in \mathbb{R}^2$.
> $$T\!\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = x_1\begin{bmatrix} 3 \\ 1 \\ 4 \end{bmatrix} + x_2\begin{bmatrix} 2 \\ 7 \\ 1 \end{bmatrix} = \begin{bmatrix} 3x_1 + 2x_2 \\ x_1 + 7x_2 \\ 4x_1 + x_2 \end{bmatrix}$$
> Check: plugging in $x = (1, 0)$ gives $(3, 1, 4)$ and $x = (0, 1)$ gives $(2, 7, 1)$ ✓.

## 4. Standard Matrix for the Linear Transformation T

> [!summary] Theorem
> Let $T : \mathbb{R}^n \to \mathbb{R}^m$ be a **linear transformation**. Then there exists a **unique** matrix $A$ such that, for all $\mathbf{x} \in \mathbb{R}^n$,
> $$T(\mathbf{x}) = A\mathbf{x}$$
> This $A$ is called the **standard matrix of $T$**.

**How to Construct $A$**
1. Compute $T(\mathbf{e}_1), T(\mathbf{e}_2), \dots, T(\mathbf{e}_n)$ for the standard basis vectors of $\mathbb{R}^n$.
2. Form the $m \times n$ matrix $A = \big[\,T(\mathbf{e}_1)\ \ T(\mathbf{e}_2)\ \ \cdots\ \ T(\mathbf{e}_n)\,\big]$.

That is, **the $j$-th column of the matrix is the image of $\mathbf{e}_j$**.

> [!example] Slide example
> $T : \mathbb{R}^2 \to \mathbb{R}^2$ is a linear transformation with $T\!\left(\begin{bmatrix} 1 \\ -1 \end{bmatrix}\right) = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$, $T\!\left(\begin{bmatrix} 1 \\ 2 \end{bmatrix}\right) = \begin{bmatrix} 5 \\ 4 \end{bmatrix}$. Find the standard matrix of $T$.
>
> The given images are of vectors that are **not** $\mathbf{e}_1, \mathbf{e}_2$, so first write $\mathbf{e}_1, \mathbf{e}_2$ as linear combinations of $\mathbf{u} = (1, -1)$ and $\mathbf{v} = (1, 2)$.
> * $\mathbf{e}_1 = a\mathbf{u} + b\mathbf{v}$: $a + b = 1$, $-a + 2b = 0$ → $a = 2b$, $3b = 1$ → $a = \tfrac23,\ b = \tfrac13$
> * $\mathbf{e}_2 = a\mathbf{u} + b\mathbf{v}$: $a + b = 0$, $-a + 2b = 1$ → $a = -b$, $3b = 1$ → $a = -\tfrac13,\ b = \tfrac13$
>
> By linearity
> * $T(\mathbf{e}_1) = \tfrac23\begin{bmatrix} 2 \\ 1 \end{bmatrix} + \tfrac13\begin{bmatrix} 5 \\ 4 \end{bmatrix} = \begin{bmatrix} 3 \\ 2 \end{bmatrix}$
> * $T(\mathbf{e}_2) = -\tfrac13\begin{bmatrix} 2 \\ 1 \end{bmatrix} + \tfrac13\begin{bmatrix} 5 \\ 4 \end{bmatrix} = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$
> $$A = \begin{bmatrix} 3 & 1 \\ 2 & 1 \end{bmatrix}$$
> Check: $A\begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$ ✓, &nbsp; $A\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 5 \\ 4 \end{bmatrix}$ ✓. In the figure below, select this transformation to see where the two columns go.

## 5. Geometric Linear Transformations of ℝ²

Many geometric transformations of the plane, such as **reflection, rotation, dilation, and shear**, are linear transformations.

> [!example] Slide example (horizontal shear)
> $T : \mathbb{R}^2 \to \mathbb{R}^2$ is **a horizontal shear that leaves $\mathbf{e}_1$ fixed and sends $\mathbf{e}_2$ to $\mathbf{e}_2 + 3\mathbf{e}_1$**. Find the standard matrix.
> Since $T(\mathbf{e}_1) = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $T(\mathbf{e}_2) = \mathbf{e}_2 + 3\mathbf{e}_1 = \begin{bmatrix} 3 \\ 1 \end{bmatrix}$,
> $$A = \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$$
> (A general shear is $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$; here $k = 3$.)

[Note I added] Other standard matrices ($T(\mathbf{e}_1)$, $T(\mathbf{e}_2)$ as columns):

| Transformation | Standard matrix |
| :--- | :--- |
| identity | $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ |
| dilation by $r$ | $\begin{bmatrix} r & 0 \\ 0 & r \end{bmatrix}$ |
| reflection across the $x_1$-axis | $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ |
| projection onto the $x_1$-axis | $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ |
| counterclockwise rotation by $\theta$ | $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ |

## 6. Onto

> [!abstract] Definition
> A mapping $T : \mathbb{R}^n \to \mathbb{R}^m$ is **onto $\mathbb{R}^m$ (surjective)** if **for every** $\mathbf{b} \in \mathbb{R}^m$ there is **at least one** $\mathbf{x} \in \mathbb{R}^n$ with $T(\mathbf{x}) = \mathbf{b}$. (Range = codomain.)

## 7. One-to-One

> [!abstract] Definition
> A mapping $T : \mathbb{R}^n \to \mathbb{R}^m$ is **one-to-one** if **for every** $\mathbf{b}$ **in the range of $T$** there is **a unique** $\mathbf{x} \in \mathbb{R}^n$ with $T(\mathbf{x}) = \mathbf{b}$.

### Existence and Uniqueness Questions

| | What it asks |
| :--- | :--- |
| **Onto** — existence | For every $\mathbf{b}$, **does there exist** an $\mathbf{x}$ with $T(\mathbf{x}) = \mathbf{b}$? |
| **One-to-one** — uniqueness | For every $\mathbf{b}$, **is there at most one** $\mathbf{x}$ with $T(\mathbf{x}) = \mathbf{b}$? |

## 8. Testing One-to-One and Onto

> [!summary] Theorem
> Let $T : \mathbb{R}^n \to \mathbb{R}^m$ be a linear transformation and $A$ the standard matrix of $T$. Then
>
> **(a)** $T$ is **onto** $\mathbb{R}^m$ from $\mathbb{R}^n$
> ⇔ for every $\mathbf{b} \in \mathbb{R}^m$, $T(\mathbf{x}) = \mathbf{b}$ has a solution
> ⇔ the **columns of $A$ span $\mathbb{R}^m$**
> ⇔ $A$ has a **pivot in every row**.
>
> **(b)** $T$ is **one-to-one**
> ⇔ $T(\mathbf{x}) = \mathbf{0}$ has **only the trivial solution**
> ⇔ the **columns of $A$ are linearly independent**
> ⇔ $A$ has a **pivot in every column** (that is, $A\mathbf{x} = \mathbf{0}$ has no free variables).

This theorem is a direct transcription of **Section 1.4 (existence ↔ a pivot in every row)** and **Section 1.7 (uniqueness ↔ independent columns)**.

| Shape of the standard matrix ($m \times n$) | Possible properties |
| :--- | :--- |
| $n > m$ (more columns) | may be onto but **cannot be one-to-one** (columns dependent) |
| $n < m$ (more rows) | may be one-to-one but **cannot be onto** (the columns cannot fill $\mathbb{R}^m$) |
| $n = m$ (square) | onto ⇔ one-to-one (a pivot in every row ⇔ in every column) |

## 9. Examples: Is It One-to-One and Onto?

The slide has only "**Determine whether the linear transformation is one-to-one and onto.**" and a blank box, so I made up the two examples below.

> [!example] [blank slide → my example 1] $A = \begin{bmatrix} 3 & 1 \\ 2 & 1 \end{bmatrix}$ from item 4 above
> $\det A = 3 - 2 = 1 \ne 0$. Row reducing, $\begin{bmatrix} 3 & 1 \\ 2 & 1 \end{bmatrix} \to \begin{bmatrix} 3 & 1 \\ 0 & \tfrac13 \end{bmatrix}$ has a **pivot in every row and every column** → **one-to-one and onto**.

> [!example] [blank slide → my example 2] $A = \begin{bmatrix} 3 & 1 \\ 4 & 0 \\ 2 & 5 \end{bmatrix}$ from Section 1.8 ($T : \mathbb{R}^2 \to \mathbb{R}^3$)
> The two columns are not scalar multiples of each other, so **linearly independent → one-to-one**. But with only 2 columns they cannot span $\mathbb{R}^3$ (no pivot in the third row), so it is **not onto.**

> [!example] [my example 3] Projection onto the $x_1$-axis $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$
> The second column is $\mathbf{0}$, so the columns are dependent → **not one-to-one** ($(3, 5)$ and $(3, -2)$ go to the same place). There is no pivot in the second row, so it is **not onto.** The plane is squashed onto a line.

## 10. Common Mistakes

* Mistaking the **columns of the standard matrix** for any vectors on which the value of $T$ is given — the columns are always **$T(\mathbf{e}_j)$**. If the images of other vectors are given, first write $\mathbf{e}_j$ as a linear combination of those vectors.
* Testing one-to-one/onto with the **augmented matrix** — look only at the pivots of the standard matrix $A$.
* Writing "one-to-one ⇔ onto" when the matrix is not square. The two properties are equivalent only when $n = m$.
