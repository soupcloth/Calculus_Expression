---
course: COMPSCI 1MD3
lecture_date: 2026-10-02
instructor: Vincent Maccio
topic: If Statements Logic Simplification, Code Optimization
tags:
  - compsci1md3
  - python
  - control-flow
  - if-statements
  - lecture-note
---
## 1. Class Opening and Schedule Notice
* **The professor apologized for being late**: because of a major accident on the highway, the commute was badly congested and took over 50 minutes longer. Rather than cancel class, he rushed to the classroom as fast as he could for the students.
* **Learning goal**: analyze the complicated logic structures inside conditionals (`if` statements) and practice intensively how to reduce and simplify the number of lines of code while keeping the program's behavior (output) the same (logical simplification).

---

## 2. Practice Simplifying Conditional Logic (If Statement Puzzles)

Revisiting the conditional puzzles covered last time, we went through the process of removing unnecessarily complicated branches and optimizing the code.

### (1) Analyzing and Simplifying the First Puzzle
* **Key idea**: 
  * Reaching an `elif` or `else` branch means we start from the firm premise that the `if` conditions above it are **False**.
  * By removing unnecessary condition checks and making active use of `return` statements, the code can be cut down greatly.
  * Some students even proposed optimizing it into a very short one-liner by combining Python's boolean properties with `return`.

### (2) Analyzing the Second Puzzle (Removing Contradictory Conditions)
* **Impossible condition (contradiction)**:
  * If the code has a branch that runs only when `n < 50` and simultaneously `n > 100`, this is a **contradiction (False)** that can never happen mathematically.
  * So that branch and its code become **unreachable code** that will never run, and the whole block can be boldly deleted.
* **State propagation**:
  * Entering a particular `if` block already guarantees that a particular condition (e.g. `m == 0` or `x > 100`) is true, so code on a line below that checks a condition contradicting it is useless.

### (3) The Third Puzzle (Algebraic Reduction of a Complicated Block)
* Using **De Morgan's Laws**:
  * A complicated conditional containing negation (`not`) is easier to grasp intuitively once you convert its form by applying De Morgan's laws.
  * e.g. `not (A and B)` $\rightarrow$ `not A or not B`
* **Flipping and cancelling inequalities**:
  * `100 >= x` is the same as `x <= 100`, and if the flow of the code has already established that `x > 100` is false, the opposite condition is forced.
  * Cancelling the tangled conditions one after another, we confirmed that the whole long, complicated `if-elif-else` structure finally collapses neatly into a simple **`return A`**.

---

## 3. Key Takeaways
* **Readability and maintainability**: the logical simplification covered here is not just a quiz about making code short, but training in the practical mindset of removing a program's unnecessary complexity to raise **maintainability**.
* **Correctness**: you must always verify that it returns **exactly the same result (output)** as the original code for the input values.