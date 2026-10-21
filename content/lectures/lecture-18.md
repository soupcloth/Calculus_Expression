---
course: MATH 1X03
lecture_date: 2026-10-21
instructor: Carlos Miguel Cordoba Caycedo
topic: Sigma Notation, Summation Formulas, Area under a Curve (Riemann Sums)
tags:
  - math1x03
  - calculus
  - integration
  - sigma-notation
  - riemann-sum
  - lecture-note
---

# [[MATH 1X03]] 4.2 Sigma Notation (시그마 기호와 리만 합, 10월 21일 강의)

## 1. 시그마 기호 (Definition 4.2.1)

> [!tip] 쉽게 풀어보기
> - 항이 아주 많은 합을 다루려면 **효율적인 기호**와 **엄밀하게 증명된 공식들**이 필요합니다. 그것이 시그마($\sum$) 기호입니다.
> - $\sum_{i=m}^{n} a_i$ 는 "$i$ 를 $m$ 부터 $n$ 까지 바꿔 가며 $a_i$ 를 **전부 더해라**" 입니다.
>   - $m$ = 시작, $n$ = 끝, $i$ = **인덱스**(합 **밖에서는 쓸 수 없는** 가짜 변수), $a_i$ = $i$ 번째 항(그 안에 $i$ 가 들어 있을 수 있음).

> [!abstract] Definition 4.2.1 (Sigma Notation)
> 정수 $m \le n$ 과 실수 $a_m, a_{m+1}, \dots, a_n$ 에 대해
> $$\sum_{i=m}^{n} a_i = a_m + a_{m+1} + \cdots + a_n$$
> 여기서 $n$ 은 합의 **끝(end)**, $m$ 은 **시작(start)**, $i$ 는 **인덱스(index)** 이며 합 바깥에서는 나타날 수 없고, $a_i$ 는 $i$ 번째 항으로 $i$ 에 의존할 수 있다.

---

## 2. 합의 선형성과 망원합 (Linearity · Telescoping)

> [!tip] 쉽게 풀어보기
> - **선형성**: 상수는 시그마 **밖으로 빼도** 되고, 합·차의 시그마는 **시그마의 합·차**로 쪼갤 수 있습니다. (분배법칙의 다른 표현)
> - **망원합(Telescoping)**: $(a_2 - a_1) + (a_3 - a_2) + \cdots$ 처럼 이웃한 항들이 **쌍으로 소거**되어 **처음과 끝만 남는** 합. 접었다 펴는 망원경처럼요.

### (1) 선형성 (Proposition 4.2.2: Linearity of Summation)
$a_m, \dots, a_n$ 과 $b_m, \dots, b_n$ 이 실수이고 $c \in \mathbb{R}$ 가 인덱스 $i$ 에 의존하지 않는 상수라 하자. 그러면
$$\sum_{i=m}^{n} c\,a_i = c\sum_{i=m}^{n} a_i, \qquad \sum_{i=m}^{n}(a_i \pm b_i) = \sum_{i=m}^{n} a_i \pm \sum_{i=m}^{n} b_i$$

* **증명**: 둘 다 **분배법칙**과 덧셈의 **결합·교환법칙**을 항이 유한한 합에 적용한 것일 뿐입니다. 각 합을 풀어 쓰면
  $$\sum_{i=m}^{n} c\,a_i = ca_m + ca_{m+1} + \cdots + ca_n = c\left(a_m + a_{m+1} + \cdots + a_n\right) = c\sum_{i=m}^{n} a_i,$$
  $$\sum_{i=m}^{n}(a_i \pm b_i) = (a_m \pm b_m) + \cdots + (a_n \pm b_n) = (a_m + \cdots + a_n) \pm (b_m + \cdots + b_n) = \sum_{i=m}^{n} a_i \pm \sum_{i=m}^{n} b_i.$$

### (2) 망원합 (Lemma 4.2.3: Telescoping Sums)
$a_1, a_2, \dots, a_{n+1}$ 이 실수이면
$$\sum_{i=1}^{n}(a_{i+1} - a_i) = a_{n+1} - a_1$$

* **증명**: 합을 풀어 쓰면 이웃한 항이 쌍으로 소거됩니다.
  $$\sum_{i=1}^{n}(a_{i+1} - a_i) = (a_2 - a_1) + (a_3 - a_2) + \cdots + (a_n - a_{n-1}) + (a_{n+1} - a_n).$$
  $a_2, a_3, \dots, a_n$ 은 각각 **정확히 한 번 $+$ 부호로** (바로 왼쪽 괄호에서), **정확히 한 번 $-$ 부호로** (바로 오른쪽 괄호에서) 나타나 모두 소거되고, 마지막 괄호의 $a_{n+1}$ 과 첫 괄호의 $-a_1$ 만 남습니다.

---

## 3. 합 공식 (Proposition 4.2.4: Summation Formulas)

> [!tip] 쉽게 풀어보기
> - 외워 두면 편한 세 공식입니다: $\sum 1 = n$, $\sum i = \frac{n(n+1)}{2}$, $\sum i^2 = \frac{n(n+1)(2n+1)}{6}$.
> - **증명 요령**: $(i+1)^2 - i^2 = 2i + 1$ 처럼 **차의 꼴이 쉬운 식**에 망원합을 적용하면 좌변이 $(n+1)^2 - 1$ 로 한 번에 계산되고, 같은 합을 선형성으로 **다른 방식으로** 풀어 써서 둘을 같다고 놓으면 $\sum i$ 가 풀립니다. $\sum i^2$ 은 $(i+1)^3 - i^3$ 으로 같은 방법.

> [!info] Proposition 4.2.4
> 모든 $n \in \mathbb{N}$ 에 대해
> $$\sum_{i=1}^{n} 1 = n, \qquad \sum_{i=1}^{n} i = \frac{n(n+1)}{2}, \qquad \sum_{i=1}^{n} i^2 = \frac{n(n+1)(2n+1)}{6}$$

* **증명 (첫째)**: $1$ 이 $n$ 개 더해진 것이므로 자명.
* **증명 (둘째)**: $a_i = i^2$ 에 망원합 보조정리를 적용. $(i+1)^2 - i^2 = 2i + 1$ 이므로
  $$\sum_{i=1}^{n}(2i+1) = \sum_{i=1}^{n}\left[(i+1)^2 - i^2\right] = (n+1)^2 - 1^2 = n^2 + 2n.$$
  한편 선형성과 첫째 공식에 의해
  $$\sum_{i=1}^{n}(2i+1) = 2\sum_{i=1}^{n} i + \sum_{i=1}^{n} 1 = 2\sum_{i=1}^{n} i + n.$$
  같은 합의 두 표현을 같다고 놓으면
  $$2\sum_{i=1}^{n} i + n = n^2 + 2n \implies \sum_{i=1}^{n} i = \frac{n^2 + n}{2} = \frac{n(n+1)}{2}.$$
* **증명 (셋째)**: $a_i = i^3$ 에 적용. $(i+1)^3 - i^3 = 3i^2 + 3i + 1$ 이므로
  $$\sum_{i=1}^{n}(3i^2 + 3i + 1) = \sum_{i=1}^{n}\left[(i+1)^3 - i^3\right] = (n+1)^3 - 1^3 = n^3 + 3n^2 + 3n.$$
  한편 선형성과 앞의 두 공식에 의해
  $$\sum_{i=1}^{n}(3i^2 + 3i + 1) = 3\sum_{i=1}^{n} i^2 + 3\sum_{i=1}^{n} i + \sum_{i=1}^{n} 1 = 3\sum_{i=1}^{n} i^2 + \frac{3n(n+1)}{2} + n.$$
  두 식을 같다고 놓고 $\sum i^2$ 에 대해 풀면
  $$3\sum_{i=1}^{n} i^2 = n^3 + 3n^2 + 3n - n - \frac{3n(n+1)}{2} = n^3 + 3n^2 + 2n - \frac{3n^2 + 3n}{2} = \frac{2n^3 + 3n^2 + n}{2},$$
  따라서
  $$\sum_{i=1}^{n} i^2 = \frac{2n^3 + 3n^2 + n}{6} = \frac{n(2n^2 + 3n + 1)}{6} = \frac{n(n+1)(2n+1)}{6} \quad (\because 2n^2 + 3n + 1 = (n+1)(2n+1)).$$

---

## 4. 합을 극한으로: 예제들

> [!tip] 쉽게 풀어보기
> - 합의 극한을 구하는 **순서**: ① 고정된 $n$ 에 대해 **합을 닫힌 꼴**(공식)로 만든다 → ② 그 식에서 $n \to \infty$ 의 극한을 취한다.
> - ⚠️ **합을 닫힌 꼴로 줄이기 전에 극한을 취하면 안 됩니다.** $n \to \infty$ 이면 합의 항이 점점 많아져서 "항별 극한"이라는 것이 없고, 무한히 많은 (영이 아닌) 수를 더하면 **수렴하지 않을 수도** 있기 때문입니다.

### [예제 4.2.5] $\displaystyle\lim_{n \to \infty}\sum_{i=1}^{n}\frac{3}{n}\left[\left(\frac{i}{n}\right)^2 + 1\right]$
* 고정된 $n$ 에서 합을 정리: 전개하고 선형성을 쓰면
  $$\sum_{i=1}^{n}\frac{3}{n}\left[\left(\frac{i}{n}\right)^2 + 1\right] = \sum_{i=1}^{n}\left(\frac{3i^2}{n^3} + \frac{3}{n}\right) = \sum_{i=1}^{n}\frac{3i^2}{n^3} + \sum_{i=1}^{n}\frac{3}{n}.$$
* $\frac{3}{n^3}$ 과 $\frac{3}{n}$ 은 $i$ 에 의존하지 않으므로 합 밖으로 나갑니다:
  $$= \frac{3}{n^3}\sum_{i=1}^{n} i^2 + \frac{3}{n}\sum_{i=1}^{n} 1.$$
* 합 공식(Proposition 4.2.4)에 의해
  $$= \frac{3}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} + \frac{3}{n}\cdot n = \frac{(n+1)(2n+1)}{2n^2} + 3 = \frac{2n^2 + 3n + 1}{2n^2} + 3.$$
* 따라서
  $$\lim_{n \to \infty}\sum_{i=1}^{n}\frac{3}{n}\left[\left(\frac{i}{n}\right)^2 + 1\right] = \lim_{n \to \infty}\left(\frac{2n^2 + 3n + 1}{2n^2} + 3\right) = 1 + 3 = 4,$$
  ($\frac{2n^2 + 3n + 1}{2n^2} = 1 + \frac{3}{2n} + \frac{1}{2n^2} \to 1$ 이므로.)

### [예제 4.2.7] $\displaystyle\sum_{i=1}^{n}\left[(1+i)^3 - i^3\right]$ 의 값 (두 가지 방법)
같은 값을 **두 방법**으로 구해서 합 공식과 망원합 보조정리를 서로 검산합니다.

* **직접 계산**: 이항정리로 $(1+i)^3 - i^3 = (1 + 3i + 3i^2 + i^3) - i^3 = 1 + 3i + 3i^2$. 선형성과 합 공식으로
  $$\sum_{i=1}^{n}(1 + 3i + 3i^2) = n + 3\cdot\frac{n(n+1)}{2} + 3\cdot\frac{n(n+1)(2n+1)}{6} = n + \frac{3n(n+1)}{2} + \frac{n(n+1)(2n+1)}{2}.$$
  통분하면 $\frac{2n + 3n(n+1) + n(n+1)(2n+1)}{2}$. 분자를 전개: $3n(n+1) = 3n^2 + 3n$, $n(n+1)(2n+1) = 2n^3 + 3n^2 + n$ 이므로 분자는 $2n + (3n^2 + 3n) + (2n^3 + 3n^2 + n) = 2n^3 + 6n^2 + 6n$. $2$ 로 나누면
  $$\sum_{i=1}^{n}(1 + 3i + 3i^2) = n^3 + 3n^2 + 3n.$$
* **망원합**: Lemma 4.2.3 에 $a_i = i^3$ 을 적용하면
  $$\sum_{i=1}^{n}\left[(1+i)^3 - i^3\right] = (n+1)^3 - 1^3 = (n^3 + 3n^2 + 3n + 1) - 1 = n^3 + 3n^2 + 3n.$$
* 두 방법의 결과가 **일치**합니다.

---

## 5. 곡선 아래 넓이의 정의: 리만 합 (Definition 4.2.8)

> [!tip] 쉽게 풀어보기
> - 유한한 합을 다루는 도구가 준비됐으니 일반 곡선으로 돌아갑니다.
> - $[a, b]$ 를 폭 $\Delta x = \frac{b-a}{n}$ 인 $n$ 조각으로 나누고, 각 조각에서 **표본점**(높이를 재는 위치)을 하나 고른 뒤 **(높이 × 폭)을 모두 더한 것**이 **리만 합**입니다. $n \to \infty$ 의 극한이 곡선 아래 넓이입니다.
> - 이 극한이 존재하고 **표본점을 어떻게 골라도 같은 값**이어야 합니다. 보통의 얌전한 함수는 오른쪽 끝점, 왼쪽 끝점, 중점 어느 것을 써도 똑같은 극한이 나옵니다 (Remark 4.2.9).

> [!abstract] Definition 4.2.8 (Area Under a Curve)
> $[a, b]$ 에서 $f(x) \ge 0$ 이라 하자. $n \in \mathbb{N}$ 을 고정하고 $[a, b]$ 를 폭 $\Delta x = \frac{b-a}{n}$ 인 $n$ 개의 부분구간으로 나누는 점 $x_i = a + i\,\Delta x$ ($i = 0, 1, \dots, n$, 즉 $x_0 = a$, $x_n = b$) 를 잡고, 각 부분구간 $[x_{i-1}, x_i]$ 에서 **표본점(sample point)** $x_i^* \in [x_{i-1}, x_i]$ 를 고른다. $[a, b]$ 에서 $f$ 의 그래프 아래 **넓이**는
> $$A = \lim_{n \to \infty}\left(\sum_{i=1}^{n} f(x_i^*)\,\Delta x\right)$$
> (이 극한이 존재하고 표본점 $x_i^*$ 의 선택에 의존하지 않을 때). 이런 합을 **리만 합(Riemann Sum)** 이라 한다.

> [!note] Remark 4.2.9
> $f$ 가 $[a, b]$ 에서 "얌전하면" 표본점 $x_i^*$ 의 선택은 상관없는 것으로 밝혀집니다: 오른쪽 끝점, 왼쪽 끝점, 중점 등 **어떤 선택도 같은 극한**을 줍니다. 아래 예제 4.2.10 에서 두 끝점에 대해 직접 확인합니다.

### [예제 4.2.10] $f(x) = x^2$ 의 $[0, 1]$ 아래 넓이: (a) 오른쪽 끝점, (b) 왼쪽 끝점
* $a = 0$, $b = 1$ 이므로 $\Delta x = \frac{1-0}{n} = \frac1n$ 이고 $x_i = 0 + i\cdot\frac1n = \frac in$.

**(a) 오른쪽 끝점** ($x_i^* = x_i = \frac in$):
$$R_n = \sum_{i=1}^{n} f(x_i)\Delta x = \sum_{i=1}^{n}\left(\frac in\right)^2\cdot\frac1n = \frac{1}{n^3}\sum_{i=1}^{n} i^2 = \frac{1}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} = \frac{(n+1)(2n+1)}{6n^2}$$
(합 공식 사용). 분자를 전개하면
$$R_n = \frac{2n^2 + 3n + 1}{6n^2} = \frac13 + \frac{1}{2n} + \frac{1}{6n^2}, \quad \text{따라서} \quad \lim_{n \to \infty} R_n = \frac13.$$

**(b) 왼쪽 끝점** ($x_i^* = x_{i-1} = \frac{i-1}{n}$):
$$L_n = \sum_{i=1}^{n} f(x_{i-1})\Delta x = \sum_{i=1}^{n}\left(\frac{i-1}{n}\right)^2\cdot\frac1n = \frac{1}{n^3}\sum_{i=1}^{n}(i-1)^2.$$
$(i-1)^2 = i^2 - 2i + 1$ 을 전개하고 선형성을 쓰면
$$L_n = \frac{1}{n^3}\left[\sum_{i=1}^{n} i^2 - 2\sum_{i=1}^{n} i + \sum_{i=1}^{n} 1\right] = \frac{1}{n^3}\left[\frac{n(n+1)(2n+1)}{6} - 2\cdot\frac{n(n+1)}{2} + n\right].$$
뒤의 두 항은 $-n(n+1) + n = -n^2 - n + n = -n^2$ 으로 합쳐지므로
$$L_n = \frac{1}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} - \frac{n^2}{n^3} = R_n - \frac1n.$$
따라서
$$\lim_{n \to \infty} L_n = \lim_{n \to \infty}\left(R_n - \frac1n\right) = \frac13 - 0 = \frac13.$$

* **두 끝점 선택이 같은 넓이 $A = \frac13$** 을 줍니다. 정의 4.2.8 과 일치합니다 ($f(x) = x^2$ 은 연속이므로).
* (Figure 4.8: $n = 5$ 일 때, **오른쪽 끝점**이면 모든 직사각형이 곡선 **위**에 있고, **왼쪽 끝점**이면 모든 직사각형이 곡선 **아래**에 있습니다. 왼쪽 끝점의 첫 직사각형은 높이 $f(0) = 0$ 이라 선분으로 퇴화합니다.)

> [!summary] 10월 21일 강의 결론
> 시그마 기호의 **선형성**과 **망원합**으로 $\sum 1, \sum i, \sum i^2$ 공식을 증명하고, 이를 이용해 **리만 합을 닫힌 꼴로 만든 뒤 극한**을 취해 $\int_0^1 x^2\,dx$ 에 해당하는 넓이 $\frac13$ 을 구했습니다. (강의 노트 p. 96 종료: "This is where we ended on October 21st, 2026")
