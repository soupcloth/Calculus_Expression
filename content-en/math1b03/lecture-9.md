---
course: MATH 1B03
week: 4
source: none (no slides provided)
topic: Applications of Linear Systems and Linear Models
tags:
  - math1b03
  - linear-algebra
  - applications
  - network-flow
  - chemical-equations
  - lecture-note
---

# Sections 1.6 + 1.10 Applications of Linear Systems (supplement)

> [!warning] About this note — a supplementary note with no lecture slides
> The materials I received **do not include slides for 1.6 and 1.10.** Going only by the title "1.6+1.10 Applications of Linear Systems" in the schedule, I compiled **three common applications** that use the row-reduction techniques of Sections 1.1–1.2. They may differ from the applications covered in actual class, so **replace this with the slides when they are available.** (This note is different in nature from the notes for Sections 1.1–1.9.)

## 1. The Basic Framework of Modeling

Most application problems are solved in the same order.

1. **Choose the unknowns.** (amounts of flow, numbers of atoms, currents, etc.) — define units and sign directions too.
2. **Write the conservation/balance law** as equations. (inflow = outflow, conservation of atoms, voltage law, …)
3. Write the system **as a matrix** and reduce it to **RREF**.
4. Check whether the solution satisfies the **real-world constraints** (nonnegative, integer, etc.) and interpret it.

## 2. Traffic and Network Flow

A network consists of **intersections (nodes)** and **roads (branches)**. The key law:

> **At each intersection, (the sum of the inflows) = (the sum of the outflows).**

**Example**: three intersections A, B, C. The external inflow is 100 into A and 20 into B, and the external outflow is 50 from B and 70 from C. Road $x_1$: A→B, $x_2$: A→C, $x_3$: B→C.

$$\begin{cases} \text{A}: & x_1 + x_2 = 100 \\ \text{B}: & x_1 + 20 = x_3 + 50 \ \Rightarrow\ x_1 - x_3 = 30 \\ \text{C}: & x_2 + x_3 = 70 \end{cases}$$

* Row reducing the augmented matrix, the third equation is (first − second), so a **zero row** appears. One free variable → infinitely many solutions.
* General solution: $x_1 = 30 + x_3,\ x_2 = 70 - x_3,\ x_3$ free → $\;\mathbf{x} = \begin{bmatrix} 30 \\ 70 \\ 0 \end{bmatrix} + x_3\begin{bmatrix} 1 \\ -1 \\ 1 \end{bmatrix}$
* **Real-world constraint**: flow cannot be negative, so $x_1, x_2, x_3 \ge 0$ → $0 \le x_3 \le 70$.
* Interpretation: if you measure and control the traffic on one road (e.g. $x_3$), all the others are determined. Move $x_3$ with the slider to check.

> [!note] Conservation of the total
> For the whole network, **total inflow = total outflow** (here $100 + 20 = 50 + 70$) is needed for the system to be consistent.

## 3. Balancing Chemical Equations

In a chemical equation, **the number of atoms of each element must be the same before and after the reaction**. Taking the coefficient of each substance as an unknown gives a **homogeneous system**.

**Example (combustion of propane)**: $\;x_1\,\mathrm{C_3H_8} + x_2\,\mathrm{O_2} \to x_3\,\mathrm{CO_2} + x_4\,\mathrm{H_2O}$

| Element | Equation (left = right) |
| :--- | :--- |
| C | $3x_1 = x_3$ |
| H | $8x_1 = 2x_4$ |
| O | $2x_2 = 2x_3 + x_4$ |

Moving terms across: $\begin{bmatrix} 3 & 0 & -1 & 0 \\ 8 & 0 & 0 & -2 \\ 0 & 2 & -2 & -1 \end{bmatrix}\mathbf{x} = \mathbf{0}$. Row reducing, $x_4$ is a free variable and
$$\mathbf{x} = x_4\begin{bmatrix} \tfrac14 \\ \tfrac54 \\ \tfrac34 \\ 1 \end{bmatrix}$$
We choose the coefficients as **the smallest positive integers**, so $x_4 = 4$ : $(x_1, x_2, x_3, x_4) = (1, 5, 3, 4)$, i.e.
$$\mathrm{C_3H_8} + 5\,\mathrm{O_2} \to 3\,\mathrm{CO_2} + 4\,\mathrm{H_2O}$$

* Since it is a homogeneous system there is always the trivial solution, but we need a **nontrivial solution**. So a free variable must exist, and we scale it to integers.
* Check: C: $3 = 3$, H: $8 = 8$, O: $10 = 6 + 4$ ✓.

**Example (oxidation of iron)**: $\;x_1\,\mathrm{Fe} + x_2\,\mathrm{O_2} \to x_3\,\mathrm{Fe_2O_3}$. Fe: $x_1 = 2x_3$, O: $2x_2 = 3x_3$. Taking $x_3 = 2$ gives $(x_1, x_2, x_3) = (4, 3, 2)$, i.e. $4\,\mathrm{Fe} + 3\,\mathrm{O_2} \to 2\,\mathrm{Fe_2O_3}$.

## 4. Electrical Networks — A Linear Model

* **Ohm's law**: the voltage drop across a resistor $R$ is $V = IR$.
* **Kirchhoff's voltage law**: going once around a closed circuit, **the sum of the voltage drops = the sum of the source voltages**.
* Defining a **loop current** $I_1, I_2, \dots$ for each loop, a shared resistor carries the difference of the two currents.

**Example**: Loop 1 has a resistor of $4\,\Omega$ and a shared resistor of $2\,\Omega$, with a source of $14\,\mathrm{V}$. Loop 2 has a resistor of $3\,\Omega$ and a shared resistor of $2\,\Omega$, with a source of $4\,\mathrm{V}$.

$$
\begin{cases} (4 + 2)I_1 - 2I_2 = 14 \\ -2I_1 + (3 + 2)I_2 = 4 \end{cases}
\quad\Longleftrightarrow\quad
\begin{bmatrix} 6 & -2 \\ -2 & 5 \end{bmatrix}\begin{bmatrix} I_1 \\ I_2 \end{bmatrix} = \begin{bmatrix} 14 \\ 4 \end{bmatrix}
$$

* $R_2 \leftarrow R_2 + \tfrac13 R_1$ → $\left[\,0\ \ \tfrac{13}{3}\ |\ \tfrac{26}{3}\,\right]$ → $I_2 = 2\,\mathrm{A}$, then $6I_1 = 14 + 4$ → $I_1 = 3\,\mathrm{A}$.
* Check: $6(3) - 2(2) = 14$ ✓, &nbsp; $-2(3) + 5(2) = 4$ ✓.

## 5. Summary: What the Three Applications Have in Common

| Application | Unknowns | Law | Character of the solution set |
| :--- | :--- | :--- | :--- |
| Traffic flow | the traffic on each road | inflow = outflow | free variables exist (nonhomogeneous), nonnegativity constraint |
| Chemical equations | the coefficient of each substance | conservation of atoms | homogeneous, scale the free variable to integers |
| Electrical circuits | loop currents | Kirchhoff · Ohm | usually a unique solution (square coefficient matrix) |

> [!summary] Summary for this week
> 1.8–1.9: the linear transformation $T(\mathbf{x}) = A\mathbf{x}$, the columns of the standard matrix are the images of the basis vectors, onto ⇔ a pivot in every row, one-to-one ⇔ a pivot in every column.
> 1.6/1.10: real-world problems are also solved in the same framework: **"set the unknowns → balance law → system of equations → RREF → interpretation."**
