---
course: MATH 1B03
week: 1-2
topic: Section 1.2 - Row Reduction and Echelon Forms
source: 1B03_section1.2.pdf
tags:
  - math1b03
  - linear-algebra
  - echelon-form
  - row-reduction
  - lecture-note
---

# Section 1.2 Row Reduction and Echelon Forms (lecture slide notes)

> [!warning] About this note
> This follows the order of the slides `1B03_section1.2.pdf` (17 slides). **Six "Example:" boxes were blank** (they seem to be filled in during class), so I put in examples I made and marked them **[blank slide → my example]**.

> [!info] To do this week (per the schedule, week 2)
> * **Intro to Matlab** (install Matlab). Open *Matlab Lab 1* in Childsmath, finish **Tutorial 1**, then start the Lab 1 problems.
> * Read textbook 1.2, 1.3. Recommended exercises: Section 1.2 problems 1–4, 7–14, 21–34 / Section 1.3 problems 5, 6, 9–14, 17, 18, 21, 23–32
> * **Assignment 1 due: Saturday Sept 19, 11:59pm.** Then start Assignment 2.

## 1. Row Echelon Form

> [!abstract] Definition
> A rectangular matrix is in **echelon form (row echelon form)** if it satisfies the following three conditions.
> 1. All nonzero rows are **above any all-zero rows**.
> 2. The **leading entry (the first nonzero entry from the left)** of each row is in a **column to the right of the leading entry of the row above it**.
> 3. All entries **in the same column below** a leading entry are zero.

* *echelon* means "staircase-like".

## 2. Reduced Row Echelon Form (RREF)

> [!abstract] Definition
> An echelon form is in **reduced row echelon form** if it **additionally** satisfies the following two conditions.
> 4. The leading entry of each nonzero row is **1**.
> 5. Each leading 1 is **the only nonzero entry in its column**.

## 3. Pivot Positions

> [!abstract] Definitions
> * A **pivot position** in a matrix $A$ is **a position corresponding to a leading 1 in the reduced echelon form of $A$**.
> * A **pivot column** is a column of $A$ that contains a pivot position.
> * A **pivot** is a **nonzero number** in a pivot position.

## 4. The Row Reduction Algorithm — Gaussian Elimination

### Forward Phase: Producing Echelon Form
*A procedure for turning any matrix into echelon form*

> **Step 1.** Begin with the leftmost nonzero column. This is a pivot column, and the pivot position is at the top of that column.
> **Step 2.** Choose a nonzero entry in the pivot column as the pivot. If necessary, **interchange rows** to move that entry into the pivot position.
> **Step 3.** Use elementary row operations to make **all positions below the pivot zero**.
> **Step 4.** Ignore the top row and apply Steps 1–3 to the remaining submatrix. Repeat **until the matrix is in echelon form**.

> [!example] [blank slide → my example] Gaussian Elimination
> $$A = \left[\begin{array}{ccccc} 0 & 3 & -6 & 6 & 4 \\ 3 & -7 & 8 & -5 & 8 \\ 3 & -9 & 12 & -9 & 6 \end{array}\right]$$
> The top of the leftmost column (column 1) is 0, so it cannot be the pivot as is; **interchange $R_1 \leftrightarrow R_2$** to make 3 the pivot, and use replacement operations to make the entries below it 0. Proceeding this way, the pivot columns turn out to be **columns 1, 2, 5**. Click each step to follow along.

### Backward Phase: Producing Reduced Echelon Form
*A procedure for turning an echelon form into reduced echelon form*

> **Step 5.** Starting with the **rightmost pivot** and moving **up and to the left**, make the entries **above** each pivot 0. If necessary, multiply rows by nonzero constants so that **all pivots are 1**.

> [!example] [blank slide → my example] Row Reduction Algorithm
> Continuing from the echelon form in the example above and reducing to RREF,
> $$\left[\begin{array}{ccccc|c} 1 & 0 & -2 & 3 & 0 & -24 \\ 0 & 1 & -2 & 2 & 0 & -7 \\ 0 & 0 & 0 & 0 & 1 & 4 \end{array}\right]$$
> (the result of reducing together with the augmented column $[-5, 9, 15]^T$ attached)

## 5. Uniqueness of the Reduced Row Echelon Form

> [!abstract] Theorem
> **Every matrix is row equivalent to a unique reduced row echelon matrix.**

> [!danger] Note
> **The echelon form is not unique!** Different echelon forms can arise depending on the order of the row operations; only **the reduced echelon form** is unique.

## 6. Solutions to Systems of Linear Equations

Applying the row reduction algorithm to the **augmented matrix of a system** lets us **describe the solution set explicitly**.

> [!example] [blank slide → my example] Three cases (the slide has 3 blank example boxes)
> 1. **Unique solution**: $\left[\begin{array}{ccc|c} 1 & -2 & 1 & 0 \\ 0 & 2 & -8 & 8 \\ -4 & 5 & 9 & -9 \end{array}\right]$ → solution $(29, 16, 3)$
> 2. **No solution**: $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 1 \\ 2 & 4 & 2 & 5 \\ 0 & 1 & 1 & 1 \end{array}\right]$ → $R_2 - 2R_1$ gives $[\,0\ 0\ 0\ |\ 3\,]$ ⇒ $0 = 3$, a contradiction
> 3. **Infinitely many solutions**: $\left[\begin{array}{ccccc|c} 1 & 6 & 2 & -5 & -2 & -4 \\ 0 & 0 & 2 & -8 & -1 & 3 \\ 0 & 0 & 0 & 0 & 1 & 7 \end{array}\right]$ → free variables $x_2, x_4$
>
> You can click through all three examples step by step.

### Basic and Free Variables

> [!note] Note
> * **Basic (leading) variables** correspond to **pivot columns**. They are **determined by the system** during row reduction.
> * **Free variables** correspond to **columns without a pivot**. They act as **parameters** and produce **families of solutions**.

The RREF of the infinite-solutions example above is
$$\left[\begin{array}{ccccc|c} 1 & 6 & 0 & 3 & 0 & 0 \\ 0 & 0 & 1 & -4 & 0 & 5 \\ 0 & 0 & 0 & 0 & 1 & 7 \end{array}\right]$$
so the basic variables are $x_1, x_3, x_5$ and the free variables are $x_2, x_4$, and
$$x_1 = -6x_2 - 3x_4,\quad x_2\ \text{free},\quad x_3 = 5 + 4x_4,\quad x_4\ \text{free},\quad x_5 = 7$$
Check: if $x_2 = 1,\ x_4 = 0$ then $(x_1, \dots, x_5) = (-6, 1, 5, 0, 7)$ → in the original first equation $-6 + 6 + 10 - 0 - 14 = -4$ ✓, in the second $10 - 0 - 7 = 3$ ✓, in the third $x_5 = 7$ ✓.

## 7. Review: Nature of Solutions

*Recall*: the solutions of a linear system are **none (no solution), exactly one, or infinitely many**.
**The "shape" of the echelon form of the augmented matrix** determines the nature of the solution set.

## 8. Existence and Uniqueness Theorem

> [!summary] Theorem
> A system is **consistent ⇔ the rightmost column of the augmented matrix is not a pivot column**
> ⇔ the echelon form of the augmented matrix has **no** row of the form $[\,0\ \cdots\ 0\ \ b\,]$ ($b \ne 0$).
>
> **If it is consistent**, the solution set contains one of the following.
> * (i) a **unique solution** — **when there are no free variables**
> * (ii) **infinitely many solutions** — **when there is at least one free variable**

## 9. Using Row Reduction to Solve a Linear System

1. Write the **augmented matrix** of the system.
2. Reduce to **echelon form** and decide whether it is **consistent**. If a **contradiction** arises (a pivot in the last column), there is **no solution, so stop here.**
3. Continue reducing to get the **reduced echelon form**.
4. Identify the **pivot columns (basic variables)** and the **free variables**.
5. Express each basic variable in terms of the free variables to get the **general solution**.

## 10. Common Mistakes

* Stopping at echelon form and not checking **whether the rightmost column is a pivot column** → missing that there is no solution.
* Echelon form is not unique, yet writing "the answer is this echelon form." Comparisons must be made with the **RREF**.
* Picking free variables from the **pivot columns**. The columns **without** a pivot are the free variables.
* Writing an answer without checking. Substitute the solution into the **original equations** to verify.
