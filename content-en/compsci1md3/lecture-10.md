---
course: COMPSCI 1MD3
lecture_date: 2026-09-24
instructor: Vincent Maccio
topic: String Operations, Indexing, Slicing, Immutability
tags:
  - compsci1md3
  - python
  - string-methods
  - slicing
  - lecture-note
---
We learned about indexing, slicing, and the immutability of strings, which are powerful tools for working with strings.

## 1. String Operations
* **Concatenation (`+`)**: joins two strings together.
* **Repetition (`*`)**: multiplying a string by an integer (scalar) repeats and joins the string that many times. (e.g. `"A" * 3` $\rightarrow$ `"AAA"`)

## 2. Indexing & Immutability

### 0-Based Indexing
* Python strings always **start at index 0**. (e.g. the $n$-th character is at index $n-1$.)
* **Negative indexing**:
  * Index `-1` refers to the **last character** of the string.
  * There is no need to write something awkward like `len(S) - 1`; you can access elegantly with `S[-1]`, `S[-2]` (second from the end), and so on.

> [!danger] Out of Range Error
> Trying to access an index beyond the actual length of the string (e.g. `S[10]` when the length is 9) raises `IndexError: string index out of range`. This applies to both positive and negative indices.

### Immutability ⭐
Once a Python string is created, its value can never be modified (read-only).
* Trying to change the value at a particular index directly, like a list/array (`S[1] = "Z"`), is **not allowed and raises an error**.
* If you want to change the value, you must build a **new string** using pieces of the existing string.

---

## 3. String Slicing

Python's powerful syntax for cutting out a part of a string (a substring).
* **Basic syntax**: `S[start:stop:step]`
  * `start`: the index at which to start extracting (inclusive)
  * `stop`: the index at which to stop extracting (**exclusive**)
  * `step`: the interval to skip (default: 1)

### Main Slicing Patterns and Examples
* `S[1:4]`: extracts indices 1, 2, 3
* `S[1:]`: extracts everything from index 1 to the end of the string
* `S[:5]`: extracts from the beginning to index 4 (same as `S[0:5]`)
* **Flexible handling of out-of-range**: unlike single indexing, slicing does not raise an error even if the range is far out of bounds, as in `S[1:77]`; it cleanly extracts only up to the end of the string.
* **Cases that return an empty string**: just as no $x$ satisfies both $x \ge 5$ and $x < 1$ in math, when an impossible constraint is given, as in `S[5:1]`, Python returns an **empty string (`""`)** instead of an error.

### Using the Step Parameter
* `S[2:-2:2]`: extracts from index 2 to the third character from the end, **skipping 2 at a time**.
* `S[::-1]`: **reverses the entire string**. A negative step (`-1`) reads the string from back to front.