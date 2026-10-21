---
course: COMPSCI 1MD3
lecture_date: 2026-09-11
instructor: Vincent Maccio
tags:
  - compsci1md3
  - python
  - lecture-note
  - boolean-logic
---


## 1. Writing & Running Python Programs

### Shell (Interpreter) vs. Editor
* The shell is suited to immediately evaluating a single expression (e.g. `3 + 5` $\rightarrow$ `8`).
* A real program is written in the IDE's editor (New File) and saved and managed as a file (`.py`).

### Three Ways to Run a Program
1. **Run inside the IDE editor**:
   * In an editor window such as IDLE, click `Run` $\rightarrow$ `Run Module`.
2. **Run the script file directly (double-click)**:
   * On Windows and similar, you can run a `.py` file by double-clicking it.
   * **Problem**: after the code runs the program ends immediately, so the console window flashes and closes.
   * **Fix**: add `input("Press enter to quit")` at the end of the script to pause and wait for user input.
3. **Command prompt / terminal (CLI)**:
   * Move to the directory where the file is located (`cd OneDrive\Desktop`) and type the run command (`py hello.py` or `python hello.py`).

---

## 2. User Input & Type Casting

### Characteristics of the `input()` Function
* Python's built-in function `input()` pauses execution until it receives input from the user.
* **Important**: data received with `input()` is stored by default as a **string (`str`)**.

### String Concatenation vs. Integer Addition
* If you add inputs without type conversion, string concatenation occurs instead of numeric addition.
  * e.g. entering `5` and `3` and adding them gives `'5' + '3'`, which prints `'53'`.
* To perform mathematical addition you must cast to integers with the `int()` function.
  * `int('5') + int('3')` $\rightarrow$ `8`

### Type-Error Cautions & Dynamic Typing
* **Dynamic typing**: unlike C or Java, Python does not require you to declare a variable's type in advance.
* **No string-integer concatenation**: Python cannot directly join a string and an integer with the `+` operator (`TypeError: can only concatenate str (not "int") to str`).
* To join them in output, you must convert the number back to a string with `str()`.

### 💡 Practice Example: The Adder Program
```python
# adder.py
print("************************")
print("*** Adder Program v2 ***")
print("************************")

# Take two integers from the user
x = input("Please enter your first number: ")
y = input("Please enter your second number: ")

# Convert the strings to integers and compute the sum
total = int(x) + int(y)

# Convert the result back to a string and print it
print("The sum of those numbers is " + str(total))

# Prevent the console window from closing automatically
input("Press enter to quit")
```

## 3. Boolean Logic & Relations

### Properties of the Boolean Type

- Unlike infinite sets such as integers or reals, a boolean has **only 2 finite values, `True` and `False`**.
    

### Relations

These compare non-boolean values (numbers, etc.) and return a boolean (`True`/`False`) value.

- Size comparison: `<`, `>`, `<=`, `>=`
    
    [cite: 1]
    
- Equality comparison: `==` (must be distinguished from the single equals sign `=`, which means assignment)[cite: 1]
    
- Inequality comparison: `!=`
    
    [cite: 1]
    

> [!warning] Floating-point comparison caution: because of the computer's floating-point error, `0.1 + 0.1 + 0.1 == 0.3` is `False` in Python, and `0.1 + 0.1 + 0.1 != 0.3` evaluates to `True`[cite: 1].
> 
> When comparing real numbers, do not use equality (`==`) directly; instead check whether the difference of the two values is smaller than an error bound (epsilon, $\epsilon$) (`abs(a - b) < epsilon`)[cite: 1].

### Boolean Operators

The 3 basic operators treated in CS/logic (NAND, NOR, XOR, etc. can be built from these 3)[cite: 1]:

- **`not`** (unary operator): inverts the value (`not True` $\rightarrow$ `False`, `not False` $\rightarrow$ `True`)[cite: 1].
    
- **`or`**: `True` if either operand is `True`, `False` only when both are `False`[cite: 1].
    
- **`and`**: `True` only when both operands are `True`, `False` if either is `False`[cite: 1].
    

## 4. Boolean Simplification

Just as in ordinary algebra ($x + 0 = x$, $x \times 0 = 0$), expressions can be simplified for a boolean variable $A$ too[cite: 1].

|**Boolean expression**|**Simplified result**|**Explanation and algebraic property**|
|---|---|---|
|`A or True`|`True`|Always true regardless of the value of $A$ (True is the annihilator of OR)[cite: 1]|
|`A or False`|`A`|Determined by the value of $A$ (False is the identity of OR)[cite: 1]|
|`A and True`|`A`|Determined by the value of $A$ (True is the identity of AND)[cite: 1]|
|`A and False`|`False`|Always false regardless of the value of $A$ (False is the annihilator of AND)[cite: 1]|
|`A or not A`|`True`|Law of Excluded Middle: exactly one of the two must be true[cite: 1]|
|`A and not A`|`False`|Law of Contradiction: they cannot both be true at once[cite: 1]|