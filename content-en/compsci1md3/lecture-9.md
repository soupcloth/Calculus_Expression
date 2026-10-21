---
course: COMPSCI 1MD3
lecture_date: 2026-09-23
instructor: Vincent Maccio
topic: Docstrings Deep Dive, Intro to Strings & Escape Characters
tags:
  - compsci1md3
  - python
  - docstring
  - string
  - lecture-note
---
## 1. Docstrings in Depth

We covered the details of writing docstrings, which state a function's design purpose and usage.

### (1) Type Contract
* Stating the types of parameters and return values in Python (e.g. `cGPA: float`, `-> bool`) is **only a suggestion and a comment**; Python does not force the input types.
* **Good input $\rightarrow$ Good output**: we assume the user gives valid input matching the stated types, and the function need not handle exceptional input.

### (2) How to Write a Clear Description
* **Mention all parameters**: the description must include the names of all the function's parameters.
* **Logical rigor (if and only if)**: if you merely write "returns True if the condition is met (if)," it is unclear what to do when the condition is not met. You must write "returns True **only** when the condition is met (**if and only if**)" for a logically complete description.
* **Capitalization**: in Python, boolean values must be written with a capital first letter (`True`, `False`).

### (3) Doc Test Strategy
Repeating tests that give the same result is meaningless. You must verify a variety of scenarios.
* **Boundary cases**: if the cutoff is 6.0, test boundary values such as `6.0` and `5.99` to show the logic is exact.
* **Verifying a variety of branches**: a good test set includes, evenly, a case where just one condition is wrong and gives `False`, and a case where all conditions are wrong and give `False` (the worst-student case).

---

## 2. Basics of Strings

A string is an **ordered sequence of characters** of text. (Unlike a set, order matters a great deal.)

### Characteristics of Strings
* Both double quotes (`"..."`) and single quotes (`'...'`) create strings in the same way.
* **No char type**: unlike C or Java, Python has no `char` type for a single character. Even one character is treated as a "string" of length 1.
* **Empty string (`""`)**: the only string of length 0. Concatenating the empty string to any string leaves the original string unchanged. It plays the same role as `0` in mathematical addition.

### Escape Characters
Characters containing a backslash (`\`) signal Python to do a "special action." An escape character is treated as a **single character (length 1)**.

| Escape character | Meaning | Description and behavior |
| :--- | :--- | :--- |
| `\n` | New line | Performs a line break (Enter) when printed. |
| `\t` | Tab | Performs a tab space when printed. |
| `\\` | Backslash | Used when you want to print the backslash itself inside a string. |

* Note: if an unrecognized character follows, as in `\c`, Python does not treat it as a special character and recognizes `\c` itself as an ordinary string of length 2.