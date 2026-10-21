---
course: MATH 1B03
week: 1
topic: Section 1.1 - Systems of Linear Equations
source: 1B03_section1.1.pdf
tags:
  - math1b03
  - linear-algebra
  - linear-systems
  - lecture-note
---

# Section 1.1 Systems of Linear Equations (lecture slide notes)

> [!warning] About this note
> This note follows the order and definitions of the **lecture slides (`1B03_section1.1.pdf`, 14 slides)** as they are. **Most of the slides' "Example:" boxes are blank** (they seem to be filled in during class), so I put examples I made in those spots and marked them **[blank slide → my example]**. They may differ from the examples covered in class.

> [!info] To do this week (per the schedule)
> * Read textbook 1.1, 1.2
> * Recommended exercises: Section 1.1 problems 1–42 (as many as needed), Section 1.2 problems 1–4, 7–14, 21–34
> * Start Childsmath **Assignment 1** (due: Saturday Sept 19, 11:59pm). Childsmath is an online grading system, and the *System Tutorial* lets you practice entering answers in symbolic form.

## 1. Why Do We Study Systems of Equations?

The real world has many **problems of finding unknowns** under several constraints at once.

* **Allocating a budget** between competing needs
* Managing **traffic flow** at intersections
* **Production planning** under limits of materials, time and storage space

## 2. Linear Equations

A **linear equation** in the variables $x_1, \dots, x_n$ is an equation that can be written in the following form.
$$a_1 x_1 + a_2 x_2 + \cdots + a_n x_n = b$$
Here $b$ and the **coefficients** $a_1, \dots, a_n$ are real or complex numbers.

* "Linear" means each variable appears **to the first power, only as a constant multiple**.

| Equation | Linear? |
| :--- | :--- |
| $2x_1 - 3x_2 = 5$ | linear |
| $x_1 + 5x_2 - x_3 = 2\sqrt{6}$ | linear (coefficients and constants can be any real numbers) |
| $x_1 x_2 = 3$ | **nonlinear** (a product of variables) |
| $x_1^2 + x_2 = 1$ | **nonlinear** (a square) |

## 3. Systems of Linear Equations

> [!abstract] Definition
> A **system of linear equations (linear system)** is a collection of one or more linear equations involving **the same variables**.

## 4. Solutions of a Linear System

> [!abstract] Definition (Solution)
> A **solution** of a system is a list of numbers, an **$n$-tuple** $(s_1, s_2, \dots, s_n)$, that makes **every equation true** when $s_1, \dots, s_n$ are substituted for $x_1, \dots, x_n$.

> [!abstract] Definition (Solution set, Equivalent)
> The set of all possible solutions of a system is called its **solution set**.
> * Two systems with the **same solution set** are called **equivalent**.

> [!example] [blank slide → my example] Solutions of a Linear System
> $$\begin{cases} x_1 + x_2 = 3 \\ x_1 - x_2 = 1 \end{cases}$$
> has $(x_1, x_2) = (2, 1)$ as a solution. Check: $2 + 1 = 3$ ✓, &nbsp; $2 - 1 = 1$ ✓. The other ordered pair $(3, 0)$ satisfies the first equation but $3 - 0 = 3 \ne 1$ in the second, so it **is not a solution** — a solution must satisfy **all equations simultaneously**.

## 5. Nature of Solutions

The solutions of a linear system are one of the following.
1. **No solution**
2. **Exactly one solution**
3. **Infinitely many solutions**

**consistent / inconsistent**: if there is **at least one** solution the system is *consistent*; otherwise it is *inconsistent*.

* A system of two unknowns is **two lines** in the plane, and a solution is a point the two lines share. If they meet at one point there is a unique solution, if they are parallel there is no solution, and if they coincide there are infinitely many solutions. Change the coefficients in the figure below to move between the three cases.
* "Exactly 2" is impossible. (If there are two distinct solutions, every point on the line between them is also a solution — this comes up again in Section 1.5.)

## 6. Matrix Notation

The **essential information** of a system can be captured compactly in a rectangular array of just the numbers, called a **matrix**.

> An **$m \times n$ matrix** is a matrix with **$m$ rows** and **$n$ columns**.

[blank slide → my example]
$$\begin{cases} x_1 - 2x_2 + x_3 = 0 \\ 2x_2 - 8x_3 = 8 \\ -4x_1 + 5x_2 + 9x_3 = -9 \end{cases}$$
* **Coefficient matrix** ($3 \times 3$): $\begin{bmatrix} 1 & -2 & 1 \\ 0 & 2 & -8 \\ -4 & 5 & 9 \end{bmatrix}$
* **Augmented matrix** ($3 \times 4$): $\left[\begin{array}{ccc|c} 1 & -2 & 1 & 0 \\ 0 & 2 & -8 & 8 \\ -4 & 5 & 9 & -9 \end{array}\right]$

## 7. Solving a Linear System

Solving means transforming the given system into **an equivalent system that is easier to solve**. The basic operations used are three.

1. **Replace** one equation by the sum of itself and a multiple of another equation.
2. **Interchange** two equations.
3. **Multiply** all terms of an equation by a **nonzero constant**.

## 8. Elementary Row Operations

Applying the basic operations above to the **rows of a matrix** gives the elementary row operations.

| Name | Description |
| :--- | :--- |
| **1. Replacement** | Replace a row by the **sum of itself and a multiple of another row** |
| **2. Interchange** | Swap two rows |
| **3. Scaling** | Multiply all entries of a row by a **nonzero constant** |

> [!example] [blank slide → my example] Solving the 3×3 system above with row operations
> 1. $R_3 \leftarrow R_3 + 4R_1$ → third row $[\,0\ \ {-3}\ \ 13\ |\ {-9}\,]$
> 2. $R_2 \leftarrow \tfrac{1}{2}R_2$ → second row $[\,0\ \ 1\ \ {-4}\ |\ 4\,]$
> 3. $R_3 \leftarrow R_3 + 3R_2$ → third row $[\,0\ \ 0\ \ 1\ |\ 3\,]$ ($x_3 = 3$)
> 4. Working back up: $x_2 = 4 + 4x_3 = 16$, $x_1 = 2x_2 - x_3 = 29$
>
> Solution: $(x_1, x_2, x_3) = (29, 16, 3)$. Check: $29 - 32 + 3 = 0$ ✓, $32 - 24 = 8$ ✓, $-116 + 80 + 27 = -9$ ✓. Click each step one by one to follow along.

## 9. Notes

* If there is a sequence of **elementary row operations** that turns one matrix into another, the two matrices are **row equivalent**.
* If the **augmented matrices of two systems are row equivalent, the two systems have the same solution set**.

> [!note] Why doesn't the solution set change?
> Because all three operations are **reversible** (an interchange is undone by interchanging again, scaling by $c$ by multiplying by $1/c$, and a replacement by subtracting the same multiple again). So every solution of the original system is a solution of the new one, and vice versa. This is also why the scaling constant **must be nonzero** — multiplying by 0 cannot be undone.

## 10. Existence and Uniqueness Questions

These are **two fundamental questions** about a linear system.

1. Is the system **consistent**? That is, does **at least one solution exist**?
2. If a solution exists, is it **the only one (unique)**?

A systematic way to answer these two questions is the echelon form of the next lecture (Section 1.2).
