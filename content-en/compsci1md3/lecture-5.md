---
course: COMPSCI 1MD3
lecture_date: 2026-09-16
instructor: Vincent Maccio
topic: Functions in Python, return vs print, Maintainability
tags:
  - compsci1md3
  - python
  - function
  - lecture-note
---

# [[COMPSCI 1MD3]] Lecture - Python Functions (Sept 16 lecture)

The core topic for the rest of the semester, starting with this lecture, is **functions**. All assessments and assignments take the form of implementing and modifying functions that achieve a given goal.

## 1. Defining Python Functions and the Basic Structure

### Creating a Function
* In Python you create a function with the `def` (define) keyword.
* After the function name, open parentheses `()`, list the needed **parameters** separated by commas (`,`), and finish the header with a colon `:`.
* The code inside the function (the body) must be **indented**; unlike other languages, in Python indentation is not just for readability but a core part of the syntax.

### Execution Flow and Dynamic Typing
* The code inside a function does not run all at once; it runs sequentially, one line at a time.
* **Dynamic typing**: Python does not enforce the data types of parameters or return values. If you pass a string to a function expecting an integer, Python itself does not complain, but if an unsupported operation is attempted inside (e.g. adding a string and an integer), a runtime error (crash) occurs.

---

## 2. The Role and Characteristics of the `return` Keyword

> [!important] `return` vs `print`
> This is what beginners most often confuse. In the assignment (Assignment 0) you must not use `print` statements; you must use `return`.
> * **`print`**: only displays the result on the screen (console); if you try to store it in a variable, it stores the empty value `None` (NoneType).
> * **`return`**: converts the result into an actual value and throws it back to the caller, so it can be stored in a variable and reused later.

### The 2 Key Behaviors of `return`
1. **Returning a value (throw back)**: it gives the evaluated result back to the place where the function was called.
2. **Exiting the function immediately (get out of the function)**: as soon as a `return` statement is hit, function execution ends and it exits. So code written after `return` in a single execution flow is ignored.

---

## 3. Comments

* **Single-line comments**: use the hash (`#`) symbol.
* **Multi-line comments (docstrings)**: enclose the text in triple quotes (`""" ... """`) above and below the code.
* Commented-out code is ignored by the computer (or interpreter) and is used only for documentation for humans.

---

## 4. The 3 Key Reasons for Using Functions ⭐

The reasons to bother defining and using a function, instead of writing a simple formula directly into a variable, are as follows.

1. **Reusability**:
   * When you must do a complicated computation (e.g. tax calculation) thousands of times across a program, you don't have to rewrite the code each time; you just call the function you built.
1. **Readability**:
   * It makes the code explain itself (self-commenting).
   * Calling a function named `calc_tax(income)` conveys much more intuitive meaning to the reader than listing the formula `income * 0.45`. You no longer need to comment every line.
1. **Maintainability**:
   * **This is the most important reason in a real-world setting.** 
   * Suppose the government's tax system changes from a single rate (flat tax) to a progressive (marginal) tax and the calculation logic grows to 10 lines. 
   * If you had hard-coded the formula you'd have to find and fix thousands of pieces of code one by one, but if you used a function you only need to **change the logic in one single place inside the function**, and it applies automatically to the whole program, making updates fast and safe.

### 💡 Practice Example: Writing a Tax-Calculation Function
```python
# 1. Define a basic tax-calculation function to reuse (applying a 45% flat tax)
def calc_tax(income):
    return income * 0.45

# 2. Function to compute the remaining tax owed
def get_amount_owed(income, tax_paid):
    # Bad example: return (income * 0.45) - tax_paid
    # Good example: reuse the existing calc_tax() function (gaining maintainability/readability)
    return calc_tax(income) - tax_paid