
# 1MD3 9/9 lecture: Basic Operations and Variables
- Python's operator rules differ from math. You must try them out yourself to confirm.

## 1. Interpreter vs. Script
- The `>>>` prompt: the interpreter (a sandbox for simple testing)
- File for homework submission: open `New File`, write, and save

## 2. Operators (Differences from Math)
```python
4 * 5 + 1  # 4(5+1) is not allowed; you must use *
3 ** 2     # exponentiation -> 9 
```

> [!WARNING] Never use `^`
> 
> `3 ^ 2` is not squaring but **Bitwise XOR**.
> 
> It gives a wrong integer with no error, which makes debugging hell.

- **Order of operations (BEDMAS)**: ignore whitespace; multiplication/division first.
    
    - `3 + 1 * 4` -> `7` (not 16)
        
- **Chained exponentiation**: `3 ** 4 ** 5` -> evaluated **right to left** ($3^{(4^5)}$).
    

## 3. Data Types & Division

- `int` (integer) / `float` (real number)
    
- If even a single decimal point is mixed into an expression, the result is always a `float` (`1.0 + 1` = `2.0`)
    
- Floating-point error: `0.1 + 0.2` = `0.30000000000000004` (a limit of binary)

```python
4 / 2   # -> 2.0 (ordinary division, always returns a float)
7 % 2   # -> 1 (remainder, modulo)
7 // 2  # -> 3 (quotient, floor division)
```

[!DANGER] 🚨 A midterm favorite trap: what is `-7 // 2`? From -3.5, it **always rounds down toward the left (smaller) side of the number line** -> **`-4`** (not -3)

## 4. Variable Assignment

- `=` is not the mathematical "equals" but **overwriting the left-hand variable with the result of the right-hand side**.
    
- Once overwritten, the previous value cannot be recovered.
    

### Swapping Variable Values

```python
# ❌ Wrong example (both end up overwritten with 10)
x = y
y = x

# ✅ Using a temporary variable (the standard way)
temp = x
x = y
y = temp

# ✅ Python simultaneous assignment (the cleanest)
x, y = y, x
```

## 5. Past-Exam Practice (End of Class)

```python
y = 4
x = 1 + y * 2
# Applying BEDMAS: 1 + (4 * 2) = 9
# Answer: 9
```



