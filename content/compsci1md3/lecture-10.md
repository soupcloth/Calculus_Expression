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
문자열을 다루는 강력한 도구들인 인덱싱(Indexing), 슬라이싱(Slicing), 그리고 문자열의 불변성(Immutability)에 대해 학습했습니다.

## 1. 문자열 연산 (String Operations)
* **결합 (Concatenation, `+`)**: 두 문자열을 이어 붙입니다.
* **반복 (Multiplication, `*`)**: 문자열에 정수(스칼라)를 곱하면 해당 횟수만큼 문자열이 반복해서 이어 붙습니다. (예: `"A" * 3` $\rightarrow$ `"AAA"`)

## 2. 인덱싱과 불변성 (Indexing & Immutability)

### 0-기반 인덱싱 (0-based Indexing)
* 파이썬의 문자열은 무조건 **인덱스 0부터 시작**합니다. (예: $n$번째 문자는 인덱스 $n-1$에 위치함)
* **음수 인덱싱 (Negative Indexing)**:
  * 인덱스 `-1`은 문자열의 **마지막 문자**를 가리킵니다.
  * 굳이 `len(S) - 1`과 같이 복잡하게 쓸 필요 없이 `S[-1]`, `S[-2]`(뒤에서 두 번째) 처럼 우아하게 접근할 수 있습니다.

> [!danger] Out of Range Error
> 문자열의 실제 길이를 벗어나는 인덱스(예: 길이가 9인데 `S[10]`)에 접근하려고 하면 `IndexError: string index out of range` 에러가 발생합니다. 이는 양수와 음수 인덱스 모두에 적용됩니다.

### 불변성 (Immutability) ⭐
파이썬의 문자열은 한 번 생성되면 그 값을 절대 수정할 수 없습니다 (읽기 전용).
* 리스트/배열처럼 특정 인덱스의 값을 직접 바꾸려는 시도(`S[1] = "Z"`)는 **허용되지 않으며 에러를 발생**시킵니다.
* 값을 바꾸고 싶다면 기존 문자열의 조각들을 이용해 **새로운 문자열**을 만들어내야 합니다.

---

## 3. 문자열 슬라이싱 (String Slicing)

문자열의 일부분(Substring)을 잘라내는 파이썬의 강력한 문법입니다.
* **기본 문법**: `S[start:stop:step]`
  * `start`: 추출을 시작할 인덱스 (포함, Inclusive)
  * `stop`: 추출을 멈출 인덱스 (**미포함, Exclusive**)
  * `step`: 건너뛰는 간격 (기본값: 1)

### 슬라이싱 주요 패턴 및 예시
* `S[1:4]`: 인덱스 1, 2, 3 추출
* `S[1:]`: 인덱스 1부터 문자열 끝까지 모두 추출
* `S[:5]`: 처음부터 인덱스 4까지 추출 (`S[0:5]`와 동일)
* **Out of range 처리의 유연함**: 단일 인덱싱과 달리, 슬라이싱에서는 `S[1:77]`처럼 범위를 크게 벗어나도 에러가 나지 않고 문자열 끝까지만 깔끔하게 추출해 줍니다.
* **빈 문자열 반환 케이스**: 수학에서 $x \ge 5$ 이면서 $x < 1$인 조건이 성립하지 않듯, `S[5:1]` 처럼 불가능한 제약이 걸리면 파이썬은 에러 대신 **빈 문자열(`""`)**을 반환합니다.

### Step 매개변수 활용하기
* `S[2:-2:2]`: 인덱스 2부터 끝에서 세 번째 문자까지 **2칸씩 건너뛰며** 추출합니다.
* `S[::-1]`: **문자열 전체를 거꾸로 뒤집어(Reverse)** 줍니다. 음수 step(`-1`)은 문자열을 뒤에서부터 앞으로 읽어옵니다.