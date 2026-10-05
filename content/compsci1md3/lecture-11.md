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
이전 시간에 배운 슬라이싱을 실제 함수 구현에 어떻게 응용하는지 학습하고, 코드의 제어 흐름을 다루는 첫 번째 개념인 `if/else` 조건문의 기초를 도입했습니다.

## 1. 슬라이싱 응용 (String Slicing in Functions)

문자열은 불변(Immutable)하므로, 특정 문자를 수정하거나 삭제하려면 슬라이싱을 활용해 **Prefix(접두사)**와 **Suffix(접미사)**를 분리한 뒤 새로 결합(Concatenate)해야 합니다.

### 응용 1: 특정 인덱스의 문자 교체하기
문자열 `S`에서 인덱스 `i`의 문자를 `char`로 바꾸고 싶을 때:
* **Prefix**: 처음부터 `i` 바로 앞까지 $\rightarrow$ `S[:i]`
* **Suffix**: `i` 바로 다음부터 끝까지 $\rightarrow$ `S[i+1:]`
* **조립**: `return prefix + char + suffix`
> *경계값 검증*: `i = 0`이거나 `i = 마지막 인덱스`일 때도 이 코드는 잘 작동합니다. `S[:0]` 등은 빈 문자열(`""`)을 반환하여 결합 시 자연스럽게 소거되기 때문입니다. 만약 범위를 벗어나는 `i`가 주어질 경우의 에러 처리는 독스트링의 Type Contract(입력 조건) 밖의 일이므로 함수 구현자가 신경 쓸 필요 없습니다.

### 응용 2: 특정 구간 삭제하기
문자열 `S`에서 인덱스 `i`부터 `j`까지(inclusive)를 삭제하고 싶을 때:
* **Prefix**: `S[:i]`
* **Suffix**: `S[j+1:]` (인덱스 `j`까지 삭제되어야 하므로 `j+1`부터 시작)
* **조립**: `return prefix + suffix`

---

## 2. 조건문(If Statements) 맛보기

"두 문자열 중 더 짧은 문자열을 반환하되, 길이가 같으면 두 번째 문자열을 반환하라"는 함수를 설계할 때, 조건문 없이는 구현이 불가능에 가깝습니다. 이를 위해 `if` 문이 도입되었습니다.

### 기본 구조 및 동작
```python
if x == 1:
    # 조건(Boolean)이 True일 때만 이 블록 안으로 점프해 실행함
    print("x is 1")
else:
    # 조건이 False일 때만 이 블록을 실행함
    print("x is not 1")