---
course: COMPSCI 1MD3
lecture_date: 2026-09-22
instructor: Vincent Maccio
topic: Scope in Nested Calls, Parameter Passing, Docstrings & Type Contracts
tags:
  - compsci1md3
  - python
  - scope
  - docstring
  - lecture-note
---

# [[COMPSCI 1MD3]] Lecture - Scope Tracing & Docstrings (Sept 22 lecture)

This lecture covers in detail advanced examples of **scope tracing**, which will definitely appear on the midterm, and **docstrings**, the standard for documenting functions.

## 1. Scope Lookup Rules in Nested Function Calls (Key)

Python's variable lookup basically proceeds in the order **its own local scope $\rightarrow$ the global scope**. 

**The most confusing trap:**
When function `F` calls function `G` and `G` lacks a needed variable (e.g. `x`) inside, how does Python behave?
* Python **does not climb back through the local scope of the parent function `F` that called it (no cascading).**
* `G` checks only its own local scope and, if the variable is missing, skips all intermediate levels and **goes straight to the global scope of the whole file**.

---

## 2. 📝 Detailed Scope-Tracing Examples for the Midterm

These are two detailed examples the professor strongly hinted would appear on the midterm. The key is not to be fooled by variable name tags but to follow the 'values' themselves.

### Example 1: Appropriate Midterm Difficulty
**[Setup]**
* Global variable: `x = 2`
* Call: `F(1, 2)`

**[Tracing steps]**
1. **Enter `F(1, 2)`**
   * Create the local scope according to parameter order: `x = 1`, `y = 2`. (Unrelated to the global variable `x=2`.)
   * Compute the local `z` inside `F`: `z = (2 * x) + y` $\rightarrow$ `(2 * 1) + 2 = 4`.
   * `F` calls and returns `G(z, x)`. That is, substituting values only, it calls **`G(4, 1)`**.
1. **Enter `G(4, 1)`**
   * Supposing `G`'s parameter order is `(y, z)`, put in the passed values 4 and 1 in order.
   * Local scope: `y = 4`, `z = 1`.
   * `G`'s return expression: `x + z`.
   * **[Watch out for the trap]** `G` has no local variable `x`. `F`, which called it, has `x=1`, but it doesn't even glance at it and goes straight to the **global scope** to fetch the global variable `x = 2`.
3. **Final computation**
   * `x + z` $\rightarrow$ `2 + 1` = **final answer 3**

### Example 2: Advanced Difficulty for Full Marks (The Monster)
**[Setup]**
* No global variables. 
* Call: `F(1, 2)`

**[Tracing steps]**
1. **Enter `F(1, 2)`**
   * Local scope: `x = 1`, `y = 2`, `z = 3` (`z` is declared as 3 inside the function).
   * `F` returns `G(z, y)`. Substituting values, it calls **`G(3, 2)`**.
2. **Enter `G(3, 2)`**
   * Since `G`'s parameters are in the order `(y, z)`, the values 3 and 2 go in and the local scope has its name tags changed to **`y = 3`, `z = 2`**. (This is where people most often slip.)
   * Compute the local `x`: the expression `(2 * z) - 3` $\rightarrow$ `(2 * 2) - 3 = 1`. (local `x = 1`)
   * `G` returns the sum of the results of two `H` calls: `H(x - 3, -2, z) + H(z, y, y)`
3. **Compute the first `H` call: `H(-2, 2, 3)`**
   * Substituting: `x - 3` is `1 - 3 = -2`. The middle value is `-2`. `z` is `3`. So it calls `H(-2, 2, 3)` (correcting the calculation in the transcript).
   * `H`'s internal expression: `x + 3 * y - z`.
   * Substituting: `-2 + (3 * 2) - 3` = `-2 + 6 - 3` = **1**.
4. **Compute the second `H` call: `H(2, 3, 3)`**
   * Substituting: `z` is `2` and `y` is `3`, so it calls `H(2, 3, 3)`.
   * Substituting: `2 + (3 * 3) - 3` = `2 + 9 - 3` = **8**.
5. **Final computation**
   * Sum of the two results: `1 + 8` = **final answer 9**

---

## 3. Passing Parameters

This is the most important principle in the scope-tracing examples above.
* What you put in parentheses when calling a function is not the variable's **name** but its **value**.
* Calling `G(z, y)` does not map by the parameter names inside `G`. Python ignores variable name tags and assigns **only in the order passed**: the 1st value to the 1st parameter, the 2nd value to the 2nd parameter.

---

## 4. Docstrings and Type Contracts

This is the official documentation style, written with `"""` directly beneath the function header (`def ... :`), so that both the person designing the code and the person using it can clearly understand the function's purpose.

### (1) Type Contract (Type Hinting)
State the expected types of the parameters and the return type.
```python
# Example: expects cGPA as float, year as int, inCS as bool, and returns a bool
def is_eligible(cGPA: float, year: int, inCS: bool) -> bool:
    """ ... """
```

**[Note]** Unlike Java or C, **Python's type annotations are not enforced.** Even if you put a string where an integer belongs, Python itself raises no error. It is just a "strong suggestion" and a comment.

### (2) The "Good Input -> Good Output" Assumption

In this course we assume the user supplies only valid inputs matching the type contract. You do not have to write complicated exception-handling logic for wrong types.

### (3) What Makes a Great Docstring

1. **Type contract**: state the input and output types in the function header.
    
2. **Description**: describe the function's purpose concisely, but **the names of all the parameters the function takes must be explicitly included in the description**. (e.g. not just "returns eligibility" but "returns whether the student is eligible for co-op based on the CGPA, the year, and inCS")
    
3. **Doc tests**: concrete examples of the function working. (To be covered in detail in the next lecture.)