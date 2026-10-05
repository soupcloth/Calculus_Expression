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


## 1. 파이썬 프로그램 작성 및 실행 방식 (Writing & Running Programs)

### 셸(Shell/Interpreter) vs 에디터(Editor)
* 셸에서는 단일 표현식(예: `3 + 5` $\rightarrow$ `8`)을 즉시 평가하는 데 적합합니다.
* 실제 프로그램은 IDE의 에디터(New File)에서 작성하여 파일 단위(`.py`)로 저장하고 관리합니다.

### 프로그램 실행 방법 3가지
1. **IDE 에디터 내 실행**:
   * IDLE 등의 에디터 창에서 `Run` $\rightarrow$ `Run Module` 클릭.
2. **스크립트 파일 직접 실행 (더블 클릭)**:
   * 윈도우 등에서 `.py` 파일을 더블 클릭하여 실행할 수 있습니다.
   * **문제점**: 코드가 실행된 후 프로그램이 즉시 종료되어 콘솔 창이 깜빡이고 닫힙니다.
   * **해결법**: 스크립트 마지막에 `input("Press enter to quit")`을 추가하여 사용자의 입력을 대기하도록 일시 정지시킵니다.
3. **명령 프롬프트 / 터미널 (CLI)**:
   * 파일이 위치한 디렉토리로 이동(`cd OneDrive\Desktop`) 후 실행 명령어(`py hello.py` 또는 `python hello.py`)를 입력합니다.

---

## 2. 사용자 입력 및 형변환 (Input & Type Casting)

### `input()` 함수의 특징
* 파이썬의 내장 함수 `input()`은 사용자로부터 입력을 받을 때까지 실행을 일시 대기합니다.
* **중요**: `input()`으로 입력받은 데이터는 기본적으로 **문자열(String, `str`)** 타입으로 저장됩니다.

### 문자열 연결(Concatenation) vs 정수 덧셈
* 형변환 없이 입력을 더하면 수치 계산이 아닌 문자열 결합이 발생합니다.
  * 예: `5`와 `3`을 입력받아 더하면 `'5' + '3'`이 되어 `'53'`이 출력됩니다.
* 수학적 덧셈을 수행하려면 `int()` 함수를 사용하여 정수로 형변환(Casting)해야 합니다.
  * `int('5') + int('3')` $\rightarrow$ `8`

### 타입 에러 주의점 & 동적 타이핑
* **동적 타이핑(Dynamic Typing)**: 파이썬은 C나 Java와 달리 변수 선언 시 타입을 미리 명시하지 않아도 됩니다.
* **문자열-정수 결합 금지**: 파이썬은 문자열과 정수를 `+` 연산자로 직접 결합할 수 없습니다 (`TypeError: can only concatenate str (not "int") to str`).
* 출력을 결합하려면 숫자를 다시 문자열로 변환(`str()`)해야 합니다.

### 💡 실습 예제: 덧셈 프로그램 (Adder Program)
```python
# adder.py
print("************************")
print("*** Adder Program v2 ***")
print("************************")

# 사용자로부터 두 정수 입력 받기
x = input("Please enter your first number: ")
y = input("Please enter your second number: ")

# 문자열을 정수로 변환하여 덧셈 계산
total = int(x) + int(y)

# 결과를 문자열로 다시 변환하여 출력
print("The sum of those numbers is " + str(total))

# 콘솔 창 자동 종료 방지
input("Press enter to quit")
```

## 3. 불리언 로직과 관계 연산자 (Boolean Logic & Relations)

### 불리언(Boolean) 타입의 특성

- 정수나 실수와 같은 무한 집합과 달리, 불리언은 **`True`와 `False` 오직 2개의 유한한 값**만 가집니다.
    

### 관계 연산자 (Relations)

비-불리언 값(숫자 등)을 비교하여 결과로 불리언(`True`/`False`) 값을 반환합니다.

- 크기 비교: `<`, `>`, `<=`, `>=`
    
    [cite: 1]
    
- 동등 비교: `==` (값의 할당을 의미하는 단일 등호 `=`와 구별 필수)[cite: 1]
    
- 부정 비교: `!=`
    
    [cite: 1]
    

> [!warning] 부동소수점 비교 주의사항 컴퓨터의 부동소수점 오차로 인해 `0.1 + 0.1 + 0.1 == 0.3`은 파이썬에서 `False`가 되며, `0.1 + 0.1 + 0.1 != 0.3`은 `True`로 평가됩니다[cite: 1].
> 
> 실수를 비교할 때는 직접 등호(`==`)를 사용하지 않고, 두 값의 차이가 오차 한계값(Epsilon, $\epsilon$)보다 작은지(`abs(a - b) < epsilon`) 확인하는 방식을 사용합니다[cite: 1].

### 불리언 연산자 (Boolean Operators)

CS/논리학에서 다루는 기본 3대 연산자 (NAND, NOR, XOR 등은 이 3가지로 구성 가능)[cite: 1]:

- **`not`** (단항 연산자): 값을 반전시킵니다 (`not True` $\rightarrow$ `False`, `not False` $\rightarrow$ `True`)[cite: 1].
    
- **`or`**: 피연산자 중 하나라도 `True`이면 `True`, 둘 다 `False`일 때만 `False`[cite: 1].
    
- **`and`**: 피연산자 둘 다 `True`일 때만 `True`, 하나라도 `False`이면 `False`[cite: 1].
    

## 4. 불리언 식 단순화 (Boolean Simplification)

일반 대수학($x + 0 = x$, $x \times 0 = 0$)처럼 불리언 변수 $A$에 대해서도 식을 단순화할 수 있습니다[cite: 1].

|**불리언 식 (Expression)**|**단순화 결과**|**설명 및 대수적 성질**|
|---|---|---|
|`A or True`|`True`|$A$의 값에 관계없이 항상 참 (True는 OR의 Annihilator)[cite: 1]|
|`A or False`|`A`|$A$의 값에 따라 결정됨 (False는 OR의 Identity)[cite: 1]|
|`A and True`|`A`|$A$의 값에 따라 결정됨 (True는 AND의 Identity)[cite: 1]|
|`A and False`|`False`|$A$의 값에 관계없이 항상 거짓 (False는 AND의 Annihilator)[cite: 1]|
|`A or not A`|`True`|배중률(Law of Excluded Middle): 둘 중 하나는 반드시 참[cite: 1]|
|`A and not A`|`False`|모순율(Contradiction): 동시에 참일 수 없음[cite: 1]|