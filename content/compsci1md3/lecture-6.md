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

# [[COMPSCI 1MD3]] Lecture - Python Functions & Maintainability (9월 17일 강의)

이전 강의에 이어 이번 강의에서도 **함수(Functions)**의 중요성과 동작 원리에 대해 심도 있게 다룹니다. 남은 학기 동안 다루게 될 핵심 주제입니다.

## 1. 함수 복습 및 `return`의 특성

* **함수의 정의**: 파이썬에서 함수는 `def` 키워드, 함수명, 매개변수(Parameters)로 구성된 헤더(Header)를 가지며, 콜론(`:`) 이후에 들여쓰기(Indentation)를 통해 본문(Body)을 작성합니다.
* **`return`의 2가지 핵심 역할**:
  1. 평가된 결과값을 함수가 호출된 위치로 반환(Throw back)합니다.
  2. **함수 즉시 종료(Stop executing)**: `return` 문을 만나는 즉시 함수는 종료되며, 그 아래에 작성된 코드(예: `print` 등)는 절대 실행되지 않고 무시됩니다.

## 2. 주석 (Comments)의 활용

* **단일 줄 주석 (Single-line comment)**: `#` (해시태그)를 사용합니다.
* **여러 줄 주석 (Multi-line comment)**: 세 개의 따옴표(`""" ... """`)로 묶어 작성합니다.
* 주석은 파이썬 인터프리터가 무시하며 오직 사람의 가독성을 위해 존재합니다.
* 특정 코드를 임시로 비활성화하고 싶을 때 주석 처리(Commenting out)를 활용할 수 있습니다.
* **참고**: 이 과목의 과제나 시험에서 주석 작성 여부는 채점 대상(Grade)이 아닙니다.

## 3. 함수를 사용하는 3가지 핵심 이유 ⭐

단순한 수식을 직접 작성하지 않고 함수로 만들어 사용하는 이유는 다음과 같습니다.

1. **재사용성 (Reusability)**: 
   * 똑같은 코드를 여러 번 반복해서 작성할 필요 없이, 함수로 한 번 묶어두면 필요할 때마다 호출해서 쓸 수 있습니다. (DRY 원칙)
1. **가독성 (Readability)**: 
   * 함수명과 매개변수명을 직관적으로 지으면(예: `f(x)` 대신 `calc_tax(income)`), 코드 자체가 영단어처럼 읽혀 별도의 주석 없이도 스스로를 설명하는 **Self-commenting** 코드가 됩니다.
1. **유지보수성 (Maintainability)** (가장 중요한 이유): 
   * 예컨대 세금 제도가 단일 세율(Flat tax)에서 누진세(Progressive tax)로 바뀌었을 때, 수식을 전체 코드에 하드코딩(Hard-coding)해 두었다면 수백 개의 코드를 찾아 일일이 고쳐야 하고 버그가 발생할 위험이 높습니다.
   * 반면 함수를 사용했다면, **함수 내부의 로직 한 곳만 수정**하면 전체 애플리케이션에 자동으로 변경 사항이 적용(Propagate)되어 업데이트가 매우 빠르고 안전합니다.

## 4. `print` vs `return` (시험 단골 유형)

학생들이 시험 긴장 상태에서 가장 많이 헷갈리는 부분입니다. 

* **`None` 반환**: 함수에 `return` 문이 없거나 단독으로 `return` 키워드만 쓰인 경우, 파이썬은 아무것도 없음을 의미하는 **`None`** (NoneType, 타 언어의 Null과 유사)을 반환합니다.
* **동작 차이 예시**:
  * `print`가 `return` 앞에 있으면 함수 실행 시 콘솔에 출력됩니다.
  * `print`가 `return` 뒤에 있으면, 함수가 이미 종료되었으므로 무시됩니다.
  * `X = F1(1)` 처럼 `print`만 하고 `return` 값이 없는 함수를 변수에 할당하면, 화면에 출력은 되지만 변수 `X`에는 아무 값도 없는 `None`이 저장됩니다.

## 5. 하드코딩 지양과 스코프(Scope) 도입

* `0.53`과 같은 특정 세율을 함수 내부에 직접 하드코딩하는 것은 좋은 습관이 아닙니다. 
* 향후 유지보수를 위해 함수 외부에 `tax_rate = 0.53`과 같이 변수를 선언하여 재사용하는 것이 바람직하며, 이는 다음 강의 주제인 **함수 스코프(Function Scope)**로 이어집니다.