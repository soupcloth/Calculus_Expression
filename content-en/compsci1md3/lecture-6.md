---
course: COMPSCI 1MD3
lecture_date: 2026-09-17
instructor: Vincent Maccio
topic: Functions, Reusability, Maintainability, return vs print
tags:
  - compsci1md3
  - python
  - function
  - lecture-note
---

# [[COMPSCI 1MD3]] Lecture - Python Functions & Maintainability (Sept 17 lecture)

Continuing from the previous lecture, this lecture again goes deep into the importance and workings of **functions**. It is the core topic for the rest of the semester.

## 1. Function Review and the Properties of `return`

* **Defining a function**: in Python a function has a header made of the `def` keyword, the function name and the parameters, and after the colon (`:`) you write the body with indentation.
* **The 2 key roles of `return`**:
  1. It returns (throws back) the evaluated result to where the function was called.
  2. **It stops the function immediately (stop executing)**: as soon as a `return` statement is reached the function ends, and the code written below it (e.g. `print`) is never executed and is ignored.

## 2. Using Comments

* **Single-line comment**: use `#` (hash).
* **Multi-line comment**: write it enclosed in triple quotes (`""" ... """`).
* Comments are ignored by the Python interpreter and exist only for human readability.
* When you want to temporarily disable some code, you can use commenting out.
* **Note**: whether you write comments is not graded in this course's assignments or exams.

## 3. The 3 Key Reasons for Using Functions ⭐

The reasons to make and use a function instead of writing a simple formula directly are as follows.

1. **Reusability**: 
   * You don't have to write the same code repeatedly; bundle it once into a function and call it whenever needed. (the DRY principle)
1. **Readability**: 
   * If you name functions and parameters intuitively (e.g. `calc_tax(income)` instead of `f(x)`), the code reads like English words and becomes **self-commenting** code that explains itself without separate comments.
1. **Maintainability** (the most important reason): 
   * For example, when the tax system changes from a flat tax to a progressive tax, if you had hard-coded the formula throughout the code, you'd have to find and fix hundreds of pieces of code one by one, with a high risk of bugs.
   * If you used a function, on the other hand, you only need to **modify the logic in one place inside the function**, and the change propagates automatically to the whole application, so updating is very fast and safe.

## 4. `print` vs `return` (An Exam Favorite)

This is the part students confuse most under exam stress. 

* **Returning `None`**: if a function has no `return` statement or has just the bare `return` keyword, Python returns **`None`** (NoneType, similar to Null in other languages), meaning "nothing."
* **Example of the difference in behavior**:
  * If `print` comes before `return`, it is printed to the console when the function runs.
  * If `print` comes after `return`, it is ignored because the function has already ended.
  * If you assign a function that only does `print` and has no `return` value to a variable, as in `X = F1(1)`, it is printed on screen but the variable `X` holds `None`, i.e. no value.

## 5. Avoiding Hard-Coding and Introducing Scope

* Hard-coding a particular tax rate such as `0.53` directly inside a function is not a good habit. 
* For future maintenance it is better to declare a variable outside the function, such as `tax_rate = 0.53`, and reuse it, which leads to the next lecture's topic, **function scope**.