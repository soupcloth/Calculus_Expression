---
course: COMPSCI 1MD3
lecture_date: 2026-09-25
instructor: Vincent Maccio
topic: Slicing Applications, Intro to if/else Statements
tags:
  - compsci1md3
  - python
  - string-methods
  - control-flow
  - lecture-note
---
We learned how to apply the slicing learned last time to implementing real functions, and introduced the basics of the `if/else` conditional, the first concept for handling the control flow of code.

## 1. Slicing Applications (String Slicing in Functions)

Since strings are immutable, to modify or delete a particular character you must use slicing to separate the **prefix** and the **suffix** and then concatenate them anew.

### Application 1: Replacing the Character at a Particular Index
When you want to replace the character at index `i` of string `S` with `char`:
* **Prefix**: from the start up to just before `i` $\rightarrow$ `S[:i]`
* **Suffix**: from just after `i` to the end $\rightarrow$ `S[i+1:]`
* **Assembly**: `return prefix + char + suffix`
> *Boundary check*: this code works fine even when `i = 0` or `i =` the last index, because `S[:0]` and the like return an empty string (`""`), which disappears naturally in concatenation. Error handling for an out-of-range `i` is outside the docstring's type contract (input conditions), so the function's implementer need not worry about it.

### Application 2: Deleting a Particular Range
When you want to delete from index `i` to `j` (inclusive) of string `S`:
* **Prefix**: `S[:i]`
* **Suffix**: `S[j+1:]` (start from `j+1`, since everything through index `j` must be deleted)
* **Assembly**: `return prefix + suffix`

---

## 2. A Taste of If Statements

When designing a function like "return the shorter of two strings, but return the second string if the lengths are equal," it is nearly impossible to implement without a conditional. That is why the `if` statement was introduced.

### Basic Structure and Behavior
```python
if x == 1:
    # Jump into this block and run it only when the condition (boolean) is True
    print("x is 1")
else:
    # Run this block only when the condition is False
    print("x is not 1")