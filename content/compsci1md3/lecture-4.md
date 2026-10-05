---
course: COMPSCI 1MD3
lecture_date: 2026-09-15
instructor: Vincent Maccio
topic: Boolean Simplification, Lazy Evaluation, Truthiness, Logic Gates
tags:
  - compsci1md3
  - python
  - boolean-logic
  - short-circuit
  - lecture-note
---
## 1. 공지사항 (Admin Announcements)
* **연습 문제 (Practice problems)**: Avenue(학습 시스템)에 주차별 연습 문제와 과거 TA들이 만들었던 문제들이 업로드되었습니다.
* **Assignment 0 (과제 0)**:
  * 다음 주 수요일 자정(Midnight)까지 제출해야 합니다.
  * 프로그래밍 실력을 평가하는 것이 아니라 **파일 제출(File submission) 방식을 숙지하고 테스트하기 위한 목적**이므로 스트레스받을 필요가 없습니다.
  * 이번 주 강의가 끝나면 과제를 수행하는 데 필요한 모든 지식을 갖추게 됩니다.

---

## 2. 불리언 식 단순화 및 논리 용어 (Boolean Simplification)

### (1) 교환 법칙을 활용한 단순화 (Commutative Property)
* 복잡한 불리언 식을 풀 때, `or` 연산자는 **교환 법칙(Commutative)**이 성립하므로 항의 위치를 바꾸어 계산할 수 있습니다.
* 예: 수식 내에 `B or not B`가 포함되도록 자리를 바꾸면, 이 부분은 항상 `True`로 단순화됩니다.
* 또한 식 내부에 있는 `not False`는 `True`로 곧바로 단순화할 수 있습니다.

### (2) 항진명제와 모순 (Tautology & Contradiction)
* **항진명제 (Tautology)**: 변수의 참/거짓 값에 상관없이 **항상 `True`로 평가되는 불리언 식**을 의미합니다 (예: `A or not A`).
* **모순 (Contradiction)**: 변수의 값에 상관없이 **항상 `False`로 평가되는 불리언 식**을 의미합니다.

---

## 3. 단축 평가 / 지연 평가 (Short-Circuit / Lazy Evaluation) ⭐

> [!important] Python의 게으른 평가 (Lazy Evaluation)
> Python은 불리언 식을 평가할 때 불필요한 연산을 피하기 위해 **최소한의 코드만 실행(단축 평가)**합니다.

### (1) `or` 연산자의 지연 평가 (Lazy OR)
* `or`는 첫 번째(왼쪽) 매개변수가 `True`이면, 두 번째 매개변수를 아예 쳐다보지도 않고 전체 결과를 `True`로 반환합니다.
* **예시 (ZeroDivisionError 회피)**:
  * `(5 > 3/2) or (3/0 > 8)`을 실행하면 어떻게 될까?
  * `3/0`은 0으로 나누기 에러(Division by zero)를 발생시켜야 정상입니다.
  * 하지만 왼쪽의 `5 > 3/2`가 `True`이므로, Python은 오른쪽의 에러 발생 코드를 아예 실행하지 않고 전체 결과를 `True`로 평가합니다.
  * 반대로 에러가 나는 코드를 왼쪽에 두면(예: `(3/0 > 8) or ...`), 왼쪽부터 실행하므로 프로그램이 에러를 뿜고 크래시(Crash)됩니다.

### (2) `and` 연산자의 지연 평가 (Lazy AND)
* `and`는 첫 번째(왼쪽) 매개변수가 `False`이면, 오른쪽 매개변수를 평가하지 않고 전체 결과를 `False`로 반환합니다.
* 왼쪽이 `False`이면 어차피 전체가 참이 될 수 없기 때문입니다.

### (3) 지연 평가를 활용한 코드 최적화 (Efficiency)
* **Fast Code vs Slow Code**:
  * 복잡한 데이터베이스 쿼리 같은 느린 코드(Slow code)와 단순 비교 같은 빠른 코드(Fast code)가 있을 때, 배치 순서가 성능을 좌우합니다.
  * `Fast or Slow`: 빠른 코드가 `True`를 반환하면 느린 코드는 아예 실행되지 않으므로 **성능이 크게 향상(Massive speedup)**됩니다.
  * 효율성 자체는 이 과목의 채점 대상은 아니지만, 시험에서 특정 식의 반환값(혹은 에러 여부)을 묻는 형태로 출제될 수 있습니다.

---

## 4. 비-불리언 값의 참/거짓 평가 (Truthiness of Non-Booleans)

> [!warning] 범용 평가 (Dynamic Typing Consequences)
> Python은 `True`/`False`가 아닌 숫자나 문자열에 대해서도 논리 평가를 수행합니다 (과목 범위를 벗어나지만 실무/디버깅 시 흔히 마주침).

* **숫자 (Numbers)**: `0`은 `False`로 취급되며, `0`이 아닌 모든 숫자(예: `1`, `6`)는 `True`로 취급됩니다.
* **문자열 (Strings)**: 빈 문자열(Empty string)은 `False`이며, 비어 있지 않은 문자열(`"hi"`, `"hello"` 등)은 모두 `True`입니다.
* **기타 객체**: 모든 객체(Objects)는 기본적으로 `True`이며, `None`(Java의 Null에 해당)은 `False`입니다.

---

## 5. 논리 게이트와 연산자 (XOR, NAND, NOR)

### (1) 배타적 논리합 (XOR)과 부정 비교 연산자 (`!=`)
* `XOR`는 두 매개변수가 서로 다를 때만 `True`를 반환하며, 둘 다 참이거나 둘 다 거짓이면 `False`를 반환합니다 (상호 배타적, Mutually exclusive).
* **핵심**: 수학적/논리적 관점에서 볼 때, **`XOR` 연산은 Python의 `!=` (Not equals) 연산자와 완벽하게 동일하게 동작**합니다.
  * `True != True` $\rightarrow$ `False` (XOR와 동일)
  * `True != False` $\rightarrow$ `True` (XOR와 동일)
* Python에 명시적인 `XOR` 불리언 연산자 키워드가 없는 이유는 `!=`가 그 역할을 완벽히 대체하기 때문입니다.

### (2) 하드웨어와 소프트웨어의 관점 차이 (NAND / NOR)
* 컴퓨터 엔지니어링(Computer Engineering)이나 하드웨어 칩(Chip/Breadboard) 레벨에서는 **NAND 게이트가 트랜지스터로 만들기 가장 저렴(Cheapest to make)**하므로 이를 기반으로 모든 회로를 설계합니다.
* 반면 소프트웨어(Python 등 프로그래밍 환경)에서는 칩의 물리적 비용을 신경 쓸 필요가 없으므로, 사람이 읽고 이해하기 편한(Readable) `and`, `or`, `not`을 기본 논리 연산자로 사용합니다.