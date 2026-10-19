---
course: MATH 1B03
topic: Section 2.4 - Partitioned Matrices
source: 1B03_section2.4.pdf
tags:
  - math1b03
  - linear-algebra
  - partitioned-matrices
  - block-multiplication
  - lecture-note
---

# Section 2.4 Partitioned Matrices (강의 슬라이드 정리)

> [!warning] 이 노트에 대하여
> 슬라이드 `1B03_section2.4.pdf`(8장)의 순서를 따랐습니다. 슬라이드의 **"Example:" 두 칸(분할의 예, 블록 곱셈의 예)은 PDF 에 내용이 비어 있어서** 제가 예제를 직접 만들었습니다 (계산은 검산했습니다). 실제 수업의 예제와는 다를 수 있습니다.

## 1. 행렬의 분할 (Partitions of a Matrix A)

> [!note] 복습 (Recall)
> $A$ 가 $m \times n$ 행렬이면, $A$ 를 **열벡터들의 모임**으로 볼 수 있습니다:
> $$A = [\,\mathbf{a}_1\ \ \mathbf{a}_2\ \ \cdots\ \ \mathbf{a}_n\,], \qquad \mathbf{a}_i \in \mathbb{R}^m$$
> 이것은 $A$ 를 **열 블록(column blocks)** 으로 분할한 것입니다.

> [!abstract] Definition
> **분할 행렬(partitioned matrix, 또는 블록 행렬)** 은 구조를 드러내기 위해 **블록(block)** 들로 나눈 행렬입니다. 블록은 **열, 행, 또는 더 큰 부분행렬**일 수 있습니다.

> [!warning] 올바른 분할의 조건
> * **같은 행(가로줄)에 있는 블록들은 행의 수가 같아야** 한다.
> * **같은 열(세로줄)에 있는 블록들은 열의 수가 같아야** 한다.
> (한마디로 **직사각형 격자 모양으로 깔끔하게 잘라야** 합니다.)

> [!example] 예제 (제가 만든 예제)
> $A = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 3 \end{bmatrix}$ 를 **행 $2 + 1$, 열 $2 + 1$** 로 분할하면
> $$A = \left[\begin{array}{cc|c} 1 & 0 & 1 \\ 0 & 1 & 2 \\ \hline 0 & 0 & 3 \end{array}\right] = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}$$
> $A_{11} = I_2$, $A_{12} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$, $A_{21} = \begin{bmatrix} 0 & 0 \end{bmatrix}$, $A_{22} = [\,3\,]$.
> 블록 $A_{11}, A_{12}$ 는 둘 다 2 행, $A_{21}, A_{22}$ 는 둘 다 1 행이고, $A_{11}, A_{21}$ 은 둘 다 2 열, $A_{12}, A_{22}$ 는 둘 다 1 열이라서 올바른 분할입니다.

## 2. 덧셈과 스칼라배 (Addition and Scalar Multiplication)

* **덧셈**: $A$ 와 $B$ 가 **같은 크기이고 똑같이 분할**되어 있으면, $A + B$ 는 **대응하는 블록끼리 더해서** 얻습니다.
* **스칼라배**: $A$ 가 블록으로 분할되어 있으면, $cA$ 는 **각 블록에 $c$ 를 곱해서** 얻습니다.

## 3. 분할 행렬의 곱셈 (Multiplication of Partitioned Matrices)

> [!summary] 규칙
> 분할 행렬은 **평소의 행-열 규칙(row-column rule)을 쓰되, 각 블록을 하나의 성분처럼 취급해서** 곱할 수 있습니다.
> $$\begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}\begin{bmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{bmatrix} = \begin{bmatrix} A_{11}B_{11} + A_{12}B_{21} & A_{11}B_{12} + A_{12}B_{22} \\ A_{21}B_{11} + A_{22}B_{21} & A_{21}B_{12} + A_{22}B_{22} \end{bmatrix}$$

> [!warning] 조건 (conformable)
> **$A$ 의 열 분할이 $B$ 의 행 분할과 일치해야** 합니다 (블록 곱 $A_{ik}B_{kj}$ 가 모두 정의되어야 하니까요). 이를 "블록 분할이 **conformable** 하다"고 합니다. **블록의 곱 순서는 바꾸면 안 됩니다** ($A_{ik}B_{kj}$ 이지 $B_{kj}A_{ik}$ 가 아님).

> [!example] 예제 (제가 만든 예제)
> 위의 $A$ 와 $B = \left[\begin{array}{cc|c} 2 & 1 & 0 \\ -1 & 3 & 1 \\ \hline 4 & 0 & 2 \end{array}\right]$ ($B_{11} = \begin{bmatrix} 2 & 1 \\ -1 & 3 \end{bmatrix}$, $B_{12} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$, $B_{21} = [\,4\ \ 0\,]$, $B_{22} = [\,2\,]$) 를 곱한다. $A$ 의 열 분할 ($2 + 1$) 과 $B$ 의 행 분할 ($2 + 1$) 이 일치합니다.
> * $A_{11}B_{11} + A_{12}B_{21} = \begin{bmatrix} 2 & 1 \\ -1 & 3 \end{bmatrix} + \begin{bmatrix} 1 \\ 2 \end{bmatrix}[\,4\ \ 0\,] = \begin{bmatrix} 2 & 1 \\ -1 & 3 \end{bmatrix} + \begin{bmatrix} 4 & 0 \\ 8 & 0 \end{bmatrix} = \begin{bmatrix} 6 & 1 \\ 7 & 3 \end{bmatrix}$
> * $A_{11}B_{12} + A_{12}B_{22} = \begin{bmatrix} 0 \\ 1 \end{bmatrix} + \begin{bmatrix} 1 \\ 2 \end{bmatrix}[\,2\,] = \begin{bmatrix} 2 \\ 5 \end{bmatrix}$
> * $A_{21}B_{11} + A_{22}B_{21} = [\,0\ \ 0\,] + 3\,[\,4\ \ 0\,] = [\,12\ \ 0\,]$
> * $A_{21}B_{12} + A_{22}B_{22} = 0 + 3\cdot 2 = 6$
>
> $$AB = \begin{bmatrix} 6 & 1 & 2 \\ 7 & 3 & 5 \\ 12 & 0 & 6 \end{bmatrix}$$
> 검산: 분할하지 않고 행-열 규칙으로 직접 곱해도 같은 행렬이 나옵니다 ✓.

> [!tip] 왜 쓰나?
> $A_{11} = I$, $A_{21} = 0$ 처럼 **단위행렬이나 영행렬 블록이 있으면** 계산이 크게 줄어듭니다. 큰 행렬을 **의미 있는 덩어리**로 나누어 다루는 도구입니다. 2.1절의 "$AB$ 는 $A$ 에 $B$ 의 각 열을 곱한 것" 도 **$B$ 를 열 블록으로 분할**한 블록 곱셈의 한 경우입니다.

## 4. 응용: 공공요금 데이터 정리 (Application: Organizing Utility Data)

> [!abstract] 응용
> 어떤 공공서비스 회사는 여러 서비스와 관련된 **방대한 데이터**를 관리합니다. 모든 정보를 하나의 큰 행렬에 넣는 대신, **의미 있는 블록**으로 데이터를 정리할 수 있습니다:
> $$A = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}$$
> * $A_{11}$ : **수도(water)** 사용 데이터
> * $A_{12}$ : **난방(heating)** 데이터
> * $A_{21}$ : **전기(electricity)** 데이터
> * $A_{22}$ : **천연가스(natural gas)** 데이터

> [!note] 해석 (제가 덧붙인 설명)
> 이렇게 서비스별로 나눠 두면 **같은 분할로 정리된 두 달치 데이터를 블록끼리 더해서** 합계를 구하거나, 요금 단가 행렬을 블록 곱셈으로 곱해 **서비스별 요금**을 한꺼번에 계산할 수 있습니다 (위 2·3 절의 규칙을 그대로 사용). 슬라이드는 응용의 **아이디어만** 소개하고 숫자는 주지 않았습니다.
