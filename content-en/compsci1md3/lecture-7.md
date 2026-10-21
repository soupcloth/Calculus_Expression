---
course: COMPSCI 1MD3
lecture_date: 2026-09-18
instructor: Vincent Maccio
topic: print vs return, Self-commenting code, Function Scope (Local vs Global)
tags:
  - compsci1md3
  - python
  - function-scope
  - lecture-note
---

# [[COMPSCI 1MD3]] Lecture - Function Scope & Code Readability (Sept 18 lecture)

To solidify understanding of how functions work, this lecture reviews the difference between `print` and `return` in depth and covers self-commenting techniques for writing good code and the scope rules of functions.

## 1. A Deeper Review of `print` vs `return`

We compare the difference between `print` and `return`, which beginners confuse most often, through 4 function scenarios.

* **Returning `None`**: if you give no value after the `return` keyword, or write `return` alone, Python **returns the `None` object**, a special value meaning "nothing."
  * e.g. if running `A = F(1)` makes the function return `None`, the variable `A` exists but its value is `None` (different from the error you get when calling a nonexistent variable).
* **Termination**: the moment a `return` statement executes inside a function, the function ends immediately, and any `print` statement below it is never executed.
* **Difference in output depending on how it is called**:
  * If you call the function alone in the shell (interpreter), as in `F(1)`, the `print` output inside the function is shown along with the final returned `return` value.
  * But if you assign it to a variable, as in `A = F(1)`, only the `print` output is visible on screen, and the `return` value is quietly stored in the variable `A` instead of being displayed.

## 2. Readability and Self-Commenting Code

To make code concise and easy to read, you should actively reuse boolean logic and existing functions.

* **Return the boolean expression directly**: when testing for evenness, instead of writing `if n % 2 == 0: return True`, returning the expression itself as `return n % 2 == 0` makes the code much more concise.
* **Self-commenting through function reuse**: 
  * When writing an odd-test function, rather than computing `n % 2 != 0`, it is better to **reuse the even-test function you already made and write `return not is_even(n)`**.
  * This makes the code read naturally like an English sentence without any separate comment (self-commenting), and ties the logic together to maximize maintainability.

## 3. Function Scope: Local vs Global ⭐

These are the key rules about how variables are looked up and modified inside a function (local) and outside (global).

### (1) Python's Variable Lookup Order
When a particular variable (e.g. `x`) is used inside a function, Python looks for its value in the following order.
1. **Local scope (inside the function)**: first it checks whether a local variable (or parameter) named `x` exists inside the function, and if so uses that value.
2. **Global scope (outside the function)**: if not inside, it checks whether `x` is declared outside the function (global), and if so reads and uses that value.
3. **Error**: if it is in neither local nor global, an error such as `NameError` is raised.

### (2) Creating Local Variables and Protecting Global Variables
* Inside a function you can read the value of a global variable, but **assigning a value to a variable inside the function (e.g. `y = y + 1`) does not modify the global variable**.
* The moment an assignment operator is used, Python **creates a new independent local variable `y` inside the function** with the same name as the global variable and stores the value there. 
* So if you check the value of the global variable `y` after the function ends, the original value is still intact. (In this course, for safety it is recommended not to forcibly manipulate global variables inside functions.)

### (3) Function Definition Time vs. Call Time
* At the moment you **define** a function with `def`, no error occurs even if the function contains a global variable that hasn't been assigned yet.
* But at the moment the function is actually **called** and the code runs, that global variable must already be assigned (defined) for there to be no error.

### A Case That Works
```python
def my_function(y):
    return y + x  # 1. Definition time: x doesn't exist yet but there is no error

x = 3             # 2. Assign 3 to the global variable x
my_function(1)    # 3. Call time: x now exists as 3, so it returns 4 normally
```

### A Case That Doesn't Work

```python
def my_function(y):
    return y + x  # 1. Definition time: still no error

my_function(1)    # 2. Call time: it has to find the value of x, but it was never declared, so an error occurs here!

x = 3             # 3. The program ended because of the error, so this line is never reached
```

