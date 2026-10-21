---
course: COMPSCI 1MD3
lecture_date: 2026-09-15
instructor: Vincent Maccio
topic: Boolean Simplification, Lazy Evaluation, Truthiness, Logic Gates
tags:
  - compsci1md3
  - python
  - boolean-logic
  - short-circuit
  - lecture-note
---
## 1. Admin Announcements
* **Practice problems**: weekly practice problems and problems made by past TAs have been uploaded to Avenue (the learning system).
* **Assignment 0**:
  * It must be submitted by midnight next Wednesday.
  * It is **meant for getting familiar with and testing the file-submission process**, not for assessing programming skill, so there is no need to stress.
  * By the end of this week's lectures you will have all the knowledge needed to do the assignment.

---

## 2. Boolean Simplification and Logic Terminology

### (1) Simplifying with the Commutative Property
* When working out a complicated boolean expression, `or` is **commutative**, so you can reorder the terms for the calculation.
* e.g. if you rearrange so that the expression contains `B or not B`, that part always simplifies to `True`.
* Also, a `not False` inside the expression can be simplified straight to `True`.

### (2) Tautology & Contradiction
* **Tautology**: a **boolean expression that always evaluates to `True`** regardless of the truth values of the variables (e.g. `A or not A`).
* **Contradiction**: a **boolean expression that always evaluates to `False`** regardless of the values of the variables.

---

## 3. Short-Circuit / Lazy Evaluation ⭐

> [!important] Python's Lazy Evaluation
> When evaluating a boolean expression, Python **runs only the minimum code (short-circuit evaluation)** to avoid unnecessary operations.

### (1) Lazy OR
* If the first (left) operand of `or` is `True`, it returns `True` for the whole expression without even looking at the second operand.
* **Example (avoiding a ZeroDivisionError)**:
  * What happens if you run `(5 > 3/2) or (3/0 > 8)`?
  * Normally `3/0` should raise a division-by-zero error.
  * But since the left side `5 > 3/2` is `True`, Python does not run the error-raising code on the right at all and evaluates the whole thing as `True`.
  * Conversely, if you put the error-raising code on the left (e.g. `(3/0 > 8) or ...`), it runs from the left, so the program throws the error and crashes.

### (2) Lazy AND
* If the first (left) operand of `and` is `False`, it returns `False` for the whole expression without evaluating the right operand.
* Because if the left is `False`, the whole can never be true anyway.

### (3) Code Optimization Using Lazy Evaluation (Efficiency)
* **Fast Code vs Slow Code**:
  * When there is slow code such as a complex database query and fast code such as a simple comparison, the order of placement decides performance.
  * `Fast or Slow`: if the fast code returns `True`, the slow code is never run at all, so there is a **massive speedup**.
  * Efficiency itself is not graded in this course, but an exam may ask for the return value (or whether there is an error) of a particular expression.

---

## 4. Truthiness of Non-Booleans

> [!warning] General Evaluation (Dynamic Typing Consequences)
> Python also performs logical evaluation on numbers and strings that are not `True`/`False` (outside the course scope, but commonly met in practice and debugging).

* **Numbers**: `0` is treated as `False`, and every nonzero number (e.g. `1`, `6`) is treated as `True`.
* **Strings**: an empty string is `False`, and every non-empty string (`"hi"`, `"hello"`, etc.) is `True`.
* **Other objects**: all objects are `True` by default, and `None` (the equivalent of Java's null) is `False`.

---

## 5. Logic Gates and Operators (XOR, NAND, NOR)

### (1) Exclusive OR (XOR) and the Not-Equal Operator (`!=`)
* `XOR` returns `True` only when its two parameters differ, and `False` when both are true or both are false (mutually exclusive).
* **Key point**: from a mathematical/logical standpoint, **the `XOR` operation behaves exactly the same as Python's `!=` (not equals) operator**.
  * `True != True` $\rightarrow$ `False` (same as XOR)
  * `True != False` $\rightarrow$ `True` (same as XOR)
* The reason Python has no explicit `XOR` boolean operator keyword is that `!=` fully takes over that role.

### (2) The Difference Between the Hardware and Software Viewpoints (NAND / NOR)
* At the level of computer engineering and hardware chips (chip/breadboard), the **NAND gate is the cheapest to make** from transistors, so all circuits are designed based on it.
* In software (Python and other programming environments), on the other hand, there is no need to care about the physical cost of a chip, so the human-friendly, readable `and`, `or`, `not` are used as the basic logical operators.