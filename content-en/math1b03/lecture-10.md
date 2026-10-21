---
course: MATH 1B03
topic: Section 2.1 - Matrix Operations
source: 1B03_section2.1.pdf
tags:
  - math1b03
  - linear-algebra
  - matrix-operations
  - matrix-multiplication
  - transpose
  - lecture-note
---

# Section 2.1 Matrix Operations (lecture slide notes)

> [!warning] About this note
> This follows the order of the slides `1B03_section2.1.pdf` (16 slides). **Four "Example:" boxes** (sums/scalar multiples, two for matrix multiplication, transpose) **were blank in the PDF**, so I made up the examples myself (the computations were verified). They may differ from the examples in actual class.

## 1. Matrix Terminology

> [!abstract] Definition
> A **matrix** is a rectangular array of numbers called **entries**.
> * $a_{ij}$ is the number in **row $i$, column $j$** of the matrix $A$.
> * The **size** of a matrix is written as **number of rows × number of columns**.
> * A general $m \times n$ matrix:
> $$A = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix}$$

> [!tip] In plain words
> The subscripts are **"row first, column second."** $a_{23}$ is row 2, column 3. The size is also in "rows × columns" order, so a $2 \times 3$ matrix has 2 rows and 3 columns.

## 2. Special Matrices

* **Square matrix**: an $n \times n$ matrix (the number of rows equals the number of columns).
* **Diagonal matrix**: a square matrix with **$a_{ij} = 0$ for all $i \neq j$**.
* **Identity matrix**: a diagonal matrix with **1's on the main diagonal**. Written $I_n$.
* **Zero matrix**: a matrix whose entries are all 0 (**it need not be square**).

## 3. Sums and Scalar Multiples

> [!abstract] Definition
> If $A = [a_{ij}]$, $B = [b_{ij}]$ are matrices of the **same size** and $r \in \mathbb{R}$, then
> * $A + B = [\,a_{ij} + b_{ij}\,]$
> * $rA = [\,r\,a_{ij}\,]$

> [!tip] Key Idea
> Matrix addition is done **component-wise**, and scalar multiplication **multiplies every entry by the same number.** You cannot add matrices of different sizes.

> [!example] Example (one I made)
> For $A = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}$, $B = \begin{bmatrix} 0 & -1 & 2 \\ 3 & 1 & -2 \end{bmatrix}$
> $$A + B = \begin{bmatrix} 1 & 1 & 5 \\ 7 & 6 & 4 \end{bmatrix}, \qquad 2A = \begin{bmatrix} 2 & 4 & 6 \\ 8 & 10 & 12 \end{bmatrix}, \qquad A - 3B = \begin{bmatrix} 1 & 5 & -3 \\ -5 & 2 & 12 \end{bmatrix}$$

### Properties of Sums and Scalar Multiples

> [!summary] Theorem
> If $A, B, C$ are matrices of the same size and $r, s \in \mathbb{R}$, then
> * (a) $A + B = B + A$
> * (b) $(A + B) + C = A + (B + C)$
> * (c) $A + 0 = A$
> * (d) $r(A + B) = rA + rB$
> * (e) $(r + s)A = rA + sA$
> * (f) $r(sA) = (rs)A$

## 4. Matrix Multiplication

> [!abstract] Definition
> If $A$ is an $m \times n$ matrix and $B$ is an $n \times p$ matrix with $B = [\,\mathbf{b}_1\ \cdots\ \mathbf{b}_p\,]$, then **the product $AB$ is the $m \times p$ matrix**
> $$AB = A\,[\,\mathbf{b}_1\ \cdots\ \mathbf{b}_p\,] = [\,A\mathbf{b}_1\ \cdots\ A\mathbf{b}_p\,]$$

> [!tip] Key Idea
> Matrix multiplication is defined so that **$AB\mathbf{x} = A(B\mathbf{x})$**. That is, it is the same as **first multiplying $\mathbf{x}$ by $B$, then multiplying the result $B\mathbf{x}$ by $A$.** (The product is viewed as **"$A$ applied to each column of $B$."**)

> [!warning] Size condition
> For $AB$ to be defined, **the number of columns of $A$ = the number of rows of $B$** ($m \times \underline{n}$ and $\underline{n} \times p$). The result is $m \times p$.

> [!example] Example (one I made — computed column by column)
> For $A = \begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix}$, $B = \begin{bmatrix} 1 & 4 \\ 2 & -1 \end{bmatrix}$, we have $\mathbf{b}_1 = (1, 2)$, $\mathbf{b}_2 = (4, -1)$.
> $$A\mathbf{b}_1 = 1\begin{bmatrix} 2 \\ 0 \end{bmatrix} + 2\begin{bmatrix} 1 \\ 3 \end{bmatrix} = \begin{bmatrix} 4 \\ 6 \end{bmatrix}, \qquad A\mathbf{b}_2 = 4\begin{bmatrix} 2 \\ 0 \end{bmatrix} - 1\begin{bmatrix} 1 \\ 3 \end{bmatrix} = \begin{bmatrix} 7 \\ -3 \end{bmatrix}$$
> $$AB = \begin{bmatrix} 4 & 7 \\ 6 & -3 \end{bmatrix}$$

### Row-Column Rule

> [!abstract] Row-Column Rule
> If $A$ is $m \times n$ and $B$ is $n \times p$, the **$(i, j)$ entry** of $AB$ is
> $$a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{in}b_{nj}$$

> [!note] Note
> The $(i, j)$ entry is **the dot product of the $i$-th row of $A$ and the $j$-th column of $B$**.

> [!example] Example (one I made)
> For $A = \begin{bmatrix} 1 & 2 & 0 \\ -1 & 3 & 1 \end{bmatrix}$ ($2 \times 3$), $B = \begin{bmatrix} 2 & 1 \\ 0 & -1 \\ 4 & 5 \end{bmatrix}$ ($3 \times 2$), $AB$ is $2 \times 2$:
> * $(1,1)$: $1\cdot 2 + 2\cdot 0 + 0\cdot 4 = 2$
> * $(1,2)$: $1\cdot 1 + 2\cdot(-1) + 0\cdot 5 = -1$
> * $(2,1)$: $(-1)\cdot 2 + 3\cdot 0 + 1\cdot 4 = 2$
> * $(2,2)$: $(-1)\cdot 1 + 3\cdot(-1) + 1\cdot 5 = 1$
>
> $$AB = \begin{bmatrix} 2 & -1 \\ 2 & 1 \end{bmatrix}$$
> (With the same two matrices $BA$ is also defined, but it is $3 \times 3$, so it can't even be compared with $AB$.)

## 5. Matrices and Linear Transformations

> [!summary] Fact
> Suppose $T_A : \mathbb{R}^n \to \mathbb{R}^m$ and $T_B : \mathbb{R}^p \to \mathbb{R}^n$ are linear transformations with $T_A(\mathbf{x}) = A\mathbf{x}$ and $T_B(\mathbf{x}) = B\mathbf{x}$. Then **the matrix product $AB$ defines the linear transformation $T_{AB} : \mathbb{R}^p \to \mathbb{R}^m$, the composition of the two transformations**:
> $$T_{AB}(\mathbf{x}) = (T_A \circ T_B)(\mathbf{x}) = T_A(T_B(\mathbf{x})) = A(B\mathbf{x}) = (AB)\mathbf{x}$$

> [!tip] Key Idea
> **Matrix product = composition of transformations.** In a composition **the right-hand transformation $B$ is applied first**, so $AB$ means "first $B$, then $A$." This is why the order of multiplication matters (it is not commutative).

> [!example] Example (one I made)
> For $B = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ (a shear: $(x_1, x_2) \mapsto (x_1 + x_2, x_2)$) and $A = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ (a counterclockwise $90°$ rotation)
> $$AB = \begin{bmatrix} 0 & -1 \\ 1 & 1 \end{bmatrix}$$
> Check: $\mathbf{e}_2 = (0, 1)$ → $B\mathbf{e}_2 = (1, 1)$ → $A(1, 1) = (-1, 1)$, and the second column of $AB$ is $(-1, 1)$ ✓.

## 6. Properties of Matrix Multiplication

> [!summary] Theorem
> If $A$ is an $m \times n$ matrix and $B, C$ are of suitable sizes so that the sums and products below are defined
> * (a) $A(BC) = (AB)C$ (associativity)
> * (b) $A(B + C) = AB + AC$ (left distributive law)
> * (c) $(B + C)A = BA + CA$ (right distributive law)
> * (d) $r(AB) = (rA)B = A(rB)$, for any $r \in \mathbb{R}$
> * (e) $I_m A = A = A I_n$

### Warnings ⚠️

> [!danger] In general
> 1. **$AB \neq BA$** (the commutative law does not hold).
> 2. **$AB = AC$ does not mean $B = C$** (no cancellation).
> 3. **$AB = 0$ does not mean $A = 0$ or $B = 0$.**

> [!example] Counterexamples (ones I made)
> * **1.** $A = \begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix}$, $B = \begin{bmatrix} 1 & 4 \\ 2 & -1 \end{bmatrix}$: $AB = \begin{bmatrix} 4 & 7 \\ 6 & -3 \end{bmatrix}$ but $BA = \begin{bmatrix} 2 & 13 \\ 4 & -1 \end{bmatrix}$.
> * **2.** $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$, $C = \begin{bmatrix} 1 & 2 \\ 5 & 6 \end{bmatrix}$: $AB = AC = \begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}$ but $B \neq C$.
> * **3.** $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$: $AB = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ though $A \neq 0$, $B \neq 0$.

## 7. Transpose

> [!abstract] Definition
> If $A = [a_{ij}]$ is an $m \times n$ matrix, its **transpose $A^T$** is the **$n \times m$ matrix obtained by interchanging the rows and columns** of $A$:
> $$A^T = [\,a_{ji}\,]$$

> [!example] Example (one I made)
> $$A = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix} \ \Longrightarrow\ A^T = \begin{bmatrix} 1 & 4 \\ 2 & 5 \\ 3 & 6 \end{bmatrix}$$
> (The first row $(1, 2, 3)$ of $A$ becomes the first column of $A^T$.)

### Properties of Transpose

> [!summary] Theorem
> If $A, B$ are of suitable sizes so that the sums and products below are defined
> * (a) $(A^T)^T = A$
> * (b) $(A + B)^T = A^T + B^T$
> * (c) $(cA)^T = c(A^T)$, for all $c \in \mathbb{R}$
> * (d) $(AB)^T = B^T A^T$

> [!warning] The order reverses in (d)
> It is **not** $(AB)^T = A^T B^T$. The transpose of a product is the product of the transposes **in reversed order**.
> Check: for the $A, B$ above ($AB = \begin{bmatrix} 4 & 7 \\ 6 & -3 \end{bmatrix}$), $B^T A^T = \begin{bmatrix} 1 & 2 \\ 4 & -1 \end{bmatrix}\begin{bmatrix} 2 & 0 \\ 1 & 3 \end{bmatrix} = \begin{bmatrix} 4 & 6 \\ 7 & -3 \end{bmatrix} = (AB)^T$ ✓.
