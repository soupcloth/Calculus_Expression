---
course: MATH 1B03
topic: Section 2.4 - Partitioned Matrices
source: 1B03_section2.4.pdf
tags:
  - math1b03
  - linear-algebra
  - partitioned-matrices
  - block-multiplication
  - lecture-note
---

# Section 2.4 Partitioned Matrices (lecture slide notes)

> [!warning] About this note
> This follows the order of the slides `1B03_section2.4.pdf` (8 slides). **Two "Example:" boxes (an example of a partition and an example of block multiplication) were blank in the PDF**, so I made up the examples myself (the computations were verified). They may differ from the examples in actual class.

## 1. Partitions of a Matrix A

> [!note] Recall
> If $A$ is an $m \times n$ matrix, we can view $A$ as **a collection of column vectors**:
> $$A = [\,\mathbf{a}_1\ \ \mathbf{a}_2\ \ \cdots\ \ \mathbf{a}_n\,], \qquad \mathbf{a}_i \in \mathbb{R}^m$$
> This is a partition of $A$ into **column blocks**.

> [!abstract] Definition
> A **partitioned matrix (or block matrix)** is a matrix divided into **blocks** to highlight its structure. The blocks may be **columns, rows, or larger submatrices**.

> [!warning] Conditions for a valid partition
> * **Blocks in the same row (horizontal strip) must have the same number of rows.**
> * **Blocks in the same column (vertical strip) must have the same number of columns.**
> (In short, **cut it neatly into a rectangular grid.**)

> [!example] Example (one I made)
> Partition $A = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 3 \end{bmatrix}$ with **rows $2 + 1$ and columns $2 + 1$**:
> $$A = \left[\begin{array}{cc|c} 1 & 0 & 1 \\ 0 & 1 & 2 \\ \hline 0 & 0 & 3 \end{array}\right] = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}$$
> $A_{11} = I_2$, $A_{12} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$, $A_{21} = \begin{bmatrix} 0 & 0 \end{bmatrix}$, $A_{22} = [\,3\,]$.
> The blocks $A_{11}, A_{12}$ both have 2 rows, $A_{21}, A_{22}$ both have 1 row, $A_{11}, A_{21}$ both have 2 columns, and $A_{12}, A_{22}$ both have 1 column, so this is a valid partition.

## 2. Addition and Scalar Multiplication

* **Addition**: if $A$ and $B$ are **the same size and partitioned the same way**, $A + B$ is obtained by **adding corresponding blocks**.
* **Scalar multiplication**: if $A$ is partitioned into blocks, $cA$ is obtained by **multiplying each block by $c$**.

## 3. Multiplication of Partitioned Matrices

> [!summary] Rule
> Partitioned matrices can be multiplied **using the usual row-column rule, treating each block as a single entry**.
> $$\begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}\begin{bmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{bmatrix} = \begin{bmatrix} A_{11}B_{11} + A_{12}B_{21} & A_{11}B_{12} + A_{12}B_{22} \\ A_{21}B_{11} + A_{22}B_{21} & A_{21}B_{12} + A_{22}B_{22} \end{bmatrix}$$

> [!warning] Condition (conformable)
> **The column partition of $A$ must match the row partition of $B$** (since all the block products $A_{ik}B_{kj}$ must be defined). This is called the block partitions being **conformable**. **You must not change the order of the block products** ($A_{ik}B_{kj}$, not $B_{kj}A_{ik}$).

> [!example] Example (one I made)
> Multiply the $A$ above by $B = \left[\begin{array}{cc|c} 2 & 1 & 0 \\ -1 & 3 & 1 \\ \hline 4 & 0 & 2 \end{array}\right]$ ($B_{11} = \begin{bmatrix} 2 & 1 \\ -1 & 3 \end{bmatrix}$, $B_{12} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$, $B_{21} = [\,4\ \ 0\,]$, $B_{22} = [\,2\,]$). The column partition of $A$ ($2 + 1$) matches the row partition of $B$ ($2 + 1$).
> * $A_{11}B_{11} + A_{12}B_{21} = \begin{bmatrix} 2 & 1 \\ -1 & 3 \end{bmatrix} + \begin{bmatrix} 1 \\ 2 \end{bmatrix}[\,4\ \ 0\,] = \begin{bmatrix} 2 & 1 \\ -1 & 3 \end{bmatrix} + \begin{bmatrix} 4 & 0 \\ 8 & 0 \end{bmatrix} = \begin{bmatrix} 6 & 1 \\ 7 & 3 \end{bmatrix}$
> * $A_{11}B_{12} + A_{12}B_{22} = \begin{bmatrix} 0 \\ 1 \end{bmatrix} + \begin{bmatrix} 1 \\ 2 \end{bmatrix}[\,2\,] = \begin{bmatrix} 2 \\ 5 \end{bmatrix}$
> * $A_{21}B_{11} + A_{22}B_{21} = [\,0\ \ 0\,] + 3\,[\,4\ \ 0\,] = [\,12\ \ 0\,]$
> * $A_{21}B_{12} + A_{22}B_{22} = 0 + 3\cdot 2 = 6$
>
> $$AB = \begin{bmatrix} 6 & 1 & 2 \\ 7 & 3 & 5 \\ 12 & 0 & 6 \end{bmatrix}$$
> Check: multiplying directly by the row-column rule without partitioning gives the same matrix ✓.

> [!tip] Why use it?
> When there are **identity or zero blocks**, such as $A_{11} = I$, $A_{21} = 0$, the computation shrinks a lot. It is a tool for handling a big matrix by splitting it into **meaningful chunks**. Section 2.1's "$AB$ is $A$ times each column of $B$" is also a special case of block multiplication, **partitioning $B$ into column blocks**.

## 4. Application: Organizing Utility Data

> [!abstract] Application
> A utility company manages **large amounts of data** related to several services. Instead of putting all the information in one big matrix, the data can be organized into **meaningful blocks**:
> $$A = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}$$
> * $A_{11}$ : **water** usage data
> * $A_{12}$ : **heating** data
> * $A_{21}$ : **electricity** data
> * $A_{22}$ : **natural gas** data

> [!note] Interpretation (an explanation I added)
> Organized by service like this, you can **add two months of data partitioned the same way, block by block**, to get totals, or multiply by a rate matrix with block multiplication to compute **the charge for each service** all at once (using the rules of items 2 and 3 above exactly). The slide introduces only **the idea** of the application and gives no numbers.
