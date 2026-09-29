# 기초 단계: 기호 · 증명 · 사고방식

## 0. 이 탭을 어떻게 쓰나

> [!abstract] 목적
> MATH 1X03 은 "공식을 외워 계산하는" 고등학교 미적분과 다릅니다. 시험에서는 **정의를 정확히 쓰고, 정리의 조건을 확인하고, 왜 그런지를 문장으로 설명하는 것**이 점수의 대부분입니다. 이 탭은 Lecture 1 을 읽기 전에 알아야 할 (1) 기호, (2) 논리, (3) 증명 답안 쓰는 법, (4) 사고방식의 변화를 한곳에 모은 것입니다.

* **순서대로 읽을 필요는 없습니다.** 처음에는 §1 (기호)과 §6 (달라진 사고방식)만 읽고, 강의를 들으면서 §4 (증명 유형 카탈로그)를 사전처럼 펼쳐 보세요.
* 본문의 ▶ 버튼은 해당 개념을 직접 만져볼 수 있는 시각화를 엽니다.
* 이 탭의 예제 중 **"노트에 있는 예제"** 라고 표시한 것은 강의 노트에서 가져온 것이고, 표시가 없는 것은 같은 기법을 익히도록 제가 덧붙인 것입니다. 교수님이 요구하는 답안 형식이 다르면 **교수님 형식이 우선**입니다.

---

## 1. 수학 기호 사전

### (1) 수 체계와 집합

| 기호 | 읽는 법 | 의미 · 예 |
| :--- | :--- | :--- |
| $\mathbb{N}$ | 자연수 | $\{1, 2, 3, \dots\}$ (교재에 따라 $0$ 포함 여부가 다름 — 노트의 정의를 따르세요) |
| $\mathbb{Z}$ | 정수 | $\{\dots, -2, -1, 0, 1, 2, \dots\}$ (독일어 *Zahlen*) |
| $\mathbb{Q}$ | 유리수 | $\frac{p}{q}$ ($p, q \in \mathbb{Z},\ q \ne 0$) 꼴의 수 (*Quotient*) |
| $\mathbb{R}$ | 실수 | 수직선 위의 모든 수. **빈틈이 없다(완비성)** — 중간값 정리가 성립하는 이유 |
| $\mathbb{R}^{\ge 0}$ | 음이 아닌 실수 | $\{x \in \mathbb{R} : x \ge 0\}$ (노트 Example 1.1.5) |
| $\infty$ | 무한대 | **수가 아닙니다.** "한없이 커진다"는 상태를 나타내는 기호 |
| $\in$, $\notin$ | 속한다 / 속하지 않는다 | $\sqrt{2} \in \mathbb{R}$, $\sqrt{2} \notin \mathbb{Q}$ |
| $\subseteq$, $\subset$ | 부분집합 | $\mathbb{Z} \subseteq \mathbb{Q} \subseteq \mathbb{R}$ |
| $\cup$, $\cap$ | 합집합, 교집합 | $(-\infty, 0) \cup (0, \infty) = \mathbb{R} \setminus \{0\}$ |
| $A \setminus B$ | 차집합 | $A$ 에는 속하지만 $B$ 에는 속하지 않는 원소 |
| $\emptyset$ | 공집합 | 원소가 하나도 없는 집합 |
| $\{x \in A : P(x)\}$ | 집합 만들기 | "$A$ 의 원소 $x$ 중 $P(x)$ 를 만족하는 것들" |
| $[a, b]$ | 닫힌구간 | $\{x : a \le x \le b\}$, 끝점 **포함** |
| $(a, b)$ | 열린구간 | $\{x : a < x < b\}$, 끝점 **제외** (좌표 $(a, b)$ 와 혼동 주의) |
| $[a, b)$, $(a, b]$ | 반열린구간 | 한쪽 끝점만 포함 |
| $\mathbb{R}^2$ | 평면 | 순서쌍 $(x, y)$ 전체 |

### (2) 논리 기호

| 기호 | 읽는 법 | 의미 · 예 |
| :--- | :--- | :--- |
| $\forall$ | 모든 (for all) | $\forall \epsilon > 0$ : 양수인 **모든** $\epsilon$ 에 대해 |
| $\exists$ | 존재한다 (there exists) | $\exists \delta > 0$ : 조건을 만족하는 양수 $\delta$ 가 **적어도 하나** 있다 |
| $\exists!$ | 유일하게 존재한다 | 조건을 만족하는 것이 **정확히 하나** |
| $\wedge$, $\vee$ | 그리고 / 또는 | $\vee$ 는 수학에서 **포함적 또는**(둘 다여도 참) |
| $\neg$ | 부정 (not) | $\neg (x > 0) \iff x \le 0$ |
| $P \implies Q$ | $P$ 이면 $Q$ | $P$ 가 참일 때 $Q$ 도 참. **$P$ 가 거짓이면 아무것도 주장하지 않음** |
| $P \iff Q$ | $P$ 일 필요충분조건 | $P \implies Q$ 와 $Q \implies P$ 가 **모두** 성립 (iff) |
| $\therefore$ | 그러므로 (therefore) | 결론을 이끄는 표시 |
| $\because$ | 왜냐하면 (because) | 이유를 밝히는 표시 |
| such that / s.t. | ~를 만족하는 | $\exists \delta > 0$ such that $\dots$ 는 "…를 만족하는 $\delta > 0$ 가 존재" |
| $:=$ | 정의한다 | $f(x) := e^x + x^2 \cos x$ ("오른쪽 식으로 $f$ 를 **정의**한다") |
| $\blacksquare$ , $\square$ , QED | 증명 끝 | 증명의 마지막 줄 끝에 붙임 |
| $\text{WLOG}$ | 일반성을 잃지 않고 | "다른 경우도 똑같이 되므로 한 경우만 다룬다" |
| $\text{iff}$ | if and only if | $\iff$ 와 같은 뜻 |

### (3) 함수 · 극한 · 부등식 기호

| 기호 | 의미 · 주의점 |
| :--- | :--- |
| $f : A \to B$ | $A$ 의 각 원소를 $B$ 의 원소 하나에 대응시키는 함수. $A$ = 정의역(domain) |
| $x \mapsto f(x)$ | "$x$ 를 $f(x)$ 로 보낸다" ($\to$ 는 집합 사이, $\mapsto$ 는 원소 사이) |
| $f \circ g$ | 합성함수 $(f \circ g)(x) = f(g(x))$. **안쪽 $g$ 를 먼저 적용** |
| $f^{-1}$ | 역함수. $\frac{1}{f}$ 이 아닙니다 (예: $\tan^{-1}$ = arctan) |
| $\lim_{x \to a} f(x) = L$ | $x \ne a$ 인 $x$ 가 $a$ 에 다가갈 때 $f(x)$ 가 $L$ 에 다가감. **$f(a)$ 와 무관** |
| $\lim_{x \to a^{+}}$, $\lim_{x \to a^{-}}$ | 우극한 / 좌극한 ($x > a$ 쪽 / $x < a$ 쪽에서만 접근) |
| $\lim_{x \to \infty}$ | $x$ 가 한없이 커질 때. $x = \infty$ 라는 점은 없습니다 |
| $\lvert x \rvert$ | 절댓값. $\lvert x - a \rvert$ 는 **수직선 위에서 $x$ 와 $a$ 사이의 거리** |
| $\lvert x - a \rvert < \delta$ | $a - \delta < x < a + \delta$ ($a$ 를 중심으로 반지름 $\delta$ 인 구간) |
| $\epsilon$ , $\delta$ | 임의로 작은 양수를 뜻하는 관용 기호 (ε = 출력 허용 오차, δ = 입력 제어 반경) |
| $\min\{a, b\}$ , $\max\{a, b\}$ | 둘 중 작은 값 / 큰 값. 증명에서 $\delta = \min\{1, \frac{\epsilon}{5}\}$ 꼴로 자주 등장 |
| $f'(a)$ , $\frac{df}{dx}$ , $\frac{d}{dx}$ | 도함수 (같은 대상의 다른 표기) |
| $f'_{+}(a)$ , $f'_{-}(a)$ | 우미분계수 / 좌미분계수 |
| $\approx$ vs $=$ | $\approx$ 는 근사(증명에서는 쓰지 않음). 극한값은 근사가 아니라 **등호**입니다 |
| $\ne$ , $\le$ , $\ge$ | 같지 않다 / 이하 / 이상. **≤ 와 < 를 구별**해서 쓰세요 |
| $\lfloor x \rfloor$ | 바닥함수 (해당 강의에서 나오면 노트 정의를 따르세요) |

> [!tip] 삼각부등식 (Triangle Inequality) — 증명에서 가장 자주 쓰는 부등식
> $$\lvert a + b \rvert \le \lvert a \rvert + \lvert b \rvert, \qquad \lvert a - c \rvert \le \lvert a - b \rvert + \lvert b - c \rvert$$
> 두 번째 꼴은 "$a$ 에서 $c$ 까지의 거리는, 중간에 $b$ 를 들르는 거리보다 길 수 없다"는 뜻입니다. 극한의 유일성, 합 법칙 증명 등에서 **중간에 무언가를 더하고 빼서** 두 조각으로 나눌 때 씁니다.

### (4) 시험 답안에서 자주 쓰는 영어 표현

| 표현 | 뜻 |
| :--- | :--- |
| Let $\epsilon > 0$ be arbitrary. | 임의의 $\epsilon > 0$ 을 잡자. (이 뒤로 $\epsilon$ 의 구체적 값은 쓰지 않음) |
| Choose $\delta = \dots$ | $\delta$ 를 …로 **선택**한다 |
| Suppose / Assume … | …라고 가정하자 |
| Then … / It follows that … | 그러면 … / 따라서 … |
| By definition / By Theorem … | 정의에 의해 / 정리 …에 의해 |
| Since … , we have … | …이므로 …가 성립한다 |
| Hence / Therefore / Thus | 그러므로 |
| Without loss of generality | 일반성을 잃지 않고 |
| Contradiction. | 모순이다 |
| This completes the proof. | 증명 끝 |
| counterexample | 반례 |
| if and only if | 필요충분조건 |
| there exists at least one | 적어도 하나 존재한다 |

---

## 2. 논리 문장 읽고 쓰기

### (1) $\forall$ 와 $\exists$ — 순서가 의미를 바꾼다

* "모든 사람에게는 **어떤** 자기 생일이 있다" — $\forall$ 사람 $\exists$ 생일. 사람마다 다른 생일이어도 됩니다.
* "**어떤** 하나의 날이 **모든** 사람의 생일이다" — $\exists$ 날 $\forall$ 사람. 전부 같은 날이어야 하므로 훨씬 강한 주장입니다.

**양화사의 순서를 바꾸면 다른 문장이 됩니다.** ε-δ 정의에서

$$\forall \epsilon > 0,\ \exists \delta > 0 \ \text{s.t.}\ \lvert x - a \rvert < \delta \implies \lvert f(x) - L \rvert < \epsilon$$

* $\delta$ 는 $\epsilon$ **보다 나중에** 등장하므로 **$\epsilon$ 에 따라 달라져도 됩니다** ($\delta$ 는 $\epsilon$ 의 함수: $\delta = \frac{\epsilon}{2}$ 처럼).
* 만약 $\exists \delta\ \forall \epsilon$ 이었다면 "하나의 $\delta$ 가 모든 $\epsilon$ 에 통한다"는 뜻이 되어 상수함수 말고는 거의 불가능합니다.

> [!note] 노트의 표기에 대해
> 노트의 Definition 1.1.1 은 $\lvert x - a \rvert < \delta$ 로 적혀 있지만, 같은 노트의 "핵심 주의점"처럼 **극한은 $f(a)$ 와 무관**합니다. 그래서 $x \ne a$ 인 점만 고려한다는 뜻으로 $0 < \lvert x - a \rvert < \delta$ 라고 쓰기도 합니다. 시험에서 어느 쪽으로 쓸지는 강의에서 쓴 형태를 따르되, **극한 문제에서 $x = a$ 를 대입하는 논리에 빠지지 않도록** 항상 기억하세요.

### (2) 부정(Negation) — 시험에 자주 나오는 규칙

$$\neg(\forall x,\ P(x)) \iff \exists x,\ \neg P(x) \qquad\qquad \neg(\exists x,\ P(x)) \iff \forall x,\ \neg P(x)$$

즉 **$\forall$ 는 $\exists$ 로, $\exists$ 는 $\forall$ 로 뒤집고, 마지막 조건을 부정**합니다. $P \implies Q$ 의 부정은 "$P$ 이면서 $Q$ 가 아니다" ($P \wedge \neg Q$) 입니다.

**"$\lim_{x \to a} f(x) = L$ 이 아니다" 를 쓰면:**

$$\exists \epsilon > 0\ \text{s.t.}\ \forall \delta > 0,\ \exists x\ \text{with}\ \lvert x - a \rvert < \delta\ \text{and}\ \lvert f(x) - L \rvert \ge \epsilon$$

말로 하면 "어떤 오차 $\epsilon$ 이 있어서, $\delta$ 를 아무리 작게 잡아도 그 안에 오차를 벗어나는 $x$ 가 꼭 있다". (뒤의 부등호가 $<$ 에서 $\ge$ 로 바뀐 것에 주의)

### (3) $P \implies Q$ 의 진짜 의미: 역 · 이 · 대우

| 이름 | 형태 | 원래 명제와의 관계 |
| :--- | :--- | :--- |
| 원 명제 | $P \implies Q$ | — |
| **역 (converse)** | $Q \implies P$ | **참 거짓이 무관** (따로 증명 필요) |
| 이 (inverse) | $\neg P \implies \neg Q$ | 역의 대우이므로 역과 같은 운명 |
| **대우 (contrapositive)** | $\neg Q \implies \neg P$ | **원 명제와 항상 참/거짓이 같다** |

* 이 수업의 대표적인 "역은 거짓" 사례:
  * 미분가능 $\implies$ 연속 은 참, **연속 $\implies$ 미분가능은 거짓** ($\lvert x \rvert$, Example 2.2.1)
  * 곱 $fg$ 가 연속 $\implies$ $f, g$ 가 각각 연속은 거짓 (Examples 1.3.9, 1.3.11)
  * $f'(c) = 0$ $\implies$ 극값은 거짓 ($x^3$, Fermat 정리의 역)
* **대우가 유용한 이유**: "미분가능 $\implies$ 연속" 의 대우는 "**불연속이면 미분 불가능**" 입니다. 불연속 함수가 미분 가능한지 계산할 필요 없이 바로 결론이 납니다.
* $P$ 가 거짓인 명제 "$P \implies Q$" 는 **항상 참**입니다 (vacuous truth). "$1 = 2$ 이면 내가 대통령이다" 는 참입니다. 따라서 **가정이 성립하는지 먼저 확인**하는 습관이 중요합니다.

### (4) ε-δ 를 '게임'으로 읽기

$\forall \epsilon\ \exists \delta$ 는 두 사람의 게임입니다.

* **게임 규칙**: 도전자가 아무리 작은 양수 $\epsilon$ 을 외쳐도, 응답자는 그에 맞는 $\delta > 0$ 를 찾아 "$x$ 가 $a$ 에서 $\delta$ 이내면 $f(x)$ 는 $L$ 에서 $\epsilon$ 이내"를 보장해야 합니다. 응답자가 **모든 $\epsilon$ 에 대해** 대답할 수 있으면 극한이 $L$ 입니다.
* 도전자는 $\epsilon$ 을 **내 맘대로 고를 수 없는** 상대이므로 증명은 항상 "Let $\epsilon > 0$ be arbitrary" 로 시작합니다.
* 이 게임을 직접 해보고 싶다면 슬라이더로 $\epsilon$ 을 줄여 보며 $\delta$ 가 얼마나 작아져야 하는지 확인하세요.

---

## 3. 증명이란 무엇이고, 시험 답안은 어떻게 쓰나

### (1) 증명의 기본 뼈대

모든 증명은 다음 세 덩어리로 이루어집니다.

1. **Given (주어진 것)** — 문제에서 가정하는 조건. (예: "$f$ 는 $[a, b]$ 에서 연속이다")
2. **Claim (보일 것)** — 결론. 이것을 **정확한 수학 문장**으로 다시 씁니다. (예: "$\exists x_0 \in [a, b]$ s.t. $f(x_0) = C$")
3. **Argument (논증)** — Given 에서 출발해 정의와 정리만을 이용하여 Claim 에 도달하는 단계별 추론. 각 줄이 **바로 앞 줄이나 이미 알려진 사실로부터 따라 나와야** 합니다.

> [!question] 증명과 계산의 차이
> **계산**은 "값이 얼마인가"에 답하고, **증명**은 "왜 그것이 반드시 참인가"에 답합니다. 시험에서 "prove / show / justify / verify" 라는 단어가 보이면 **답만 쓰면 0점에 가깝습니다.** 이유가 답안의 본체입니다.

### (2) 초안(scratch work)과 정서(final proof)를 분리하라

ε-δ 증명을 예로 들면, 사람은 보통 **결론에서 거꾸로** 생각해서 $\delta$ 를 찾습니다. 하지만 **답안(정서)은 순서를 뒤집어 앞에서부터 논증**해야 합니다.

| | 초안 (시험지 여백 · 답안에는 쓰지 않아도 됨) | 정서 (답안에 쓰는 것) |
| :--- | :--- | :--- |
| 방향 | 결론에서 거꾸로: "$\lvert f(x) - L \rvert < \epsilon$ 이려면 $\lvert x - a \rvert$ 가 얼마여야 하지?" | 앞에서 뒤로: "$\delta$ 를 이렇게 **선택**했으니 $\lvert x - a \rvert < \delta$ 이면 …" |
| 내용 | 시행착오, 부등식 역산 | 깔끔한 논리 사슬 |
| 기호 | $\Leftarrow$ 를 마구 사용해도 됨 | 방향이 정확한 $\implies$ 만 사용 |

> [!danger] 가장 흔한 치명적 실수
> 초안의 "$\lvert f(x) - L \rvert < \epsilon \iff \lvert x - a \rvert < \dots$" 를 그대로 정서로 옮기면서 **결론을 가정한 채로 시작**하는 것. 정서는 반드시 "$\delta$ 를 선택 → $\lvert x - a \rvert < \delta$ 를 **가정** → 그러면 $\lvert f(x) - L \rvert < \epsilon$" 순서여야 합니다.

### (3) 문장으로 쓴다 — 수식만 나열하지 않는다

나쁜 답안:

$$\lvert 2x - 2 \rvert = 2\lvert x - 1 \rvert < \epsilon \qquad \delta = \frac{\epsilon}{2}$$

좋은 답안:

> Let $\epsilon > 0$ be arbitrary. Choose $\delta = \frac{\epsilon}{2} > 0$. Suppose $\lvert x - 1 \rvert < \delta$. Then $\lvert 2x - 2 \rvert = 2\lvert x - 1 \rvert < 2\delta = \epsilon$. Hence $\lim_{x \to 1} 2x = 2$. $\blacksquare$

* 각 등호와 부등호 앞뒤에 **왜 그런지**(정의, 정리 이름, 산술)를 짧게라도 적습니다.
* **모든 변수는 처음 등장할 때 소개**합니다 ("Let $\epsilon > 0$ …", "Define $f(x) = \dots$").
* 한 줄에 하나의 논리 단계만 담습니다.
* 한국어로 써도 되지만 (교수님이 허용할 때), **기호 문장은 같은 순서**(Let → Choose → Suppose → Then → Hence)를 지키면 채점이 쉬워집니다.

### (4) 채점자가 감점하는 전형적 실수

| 실수 | 왜 틀렸나 | 올바른 처방 |
| :--- | :--- | :--- |
| **예 하나로 "모든 경우"를 증명** | $\forall$ 명제는 예로 증명할 수 없음 | 임의의 원소를 잡아서(Let $\epsilon > 0$ be arbitrary) 논증 |
| **결론을 가정하고 시작** | 순환논증 | 정서는 앞에서 뒤로 |
| **정리의 조건 확인 생략** | 조건이 안 맞으면 정리를 못 씀 | "$f$ 는 $[a, b]$ 에서 연속이므로 IVT 를 쓸 수 있다"를 **명시** |
| **극한이 존재하는지 확인하지 않고 극한 법칙 적용** | 법칙은 "두 극한이 모두 존재할 때"만 성립 | 각 극한의 존재를 먼저 보이거나, 조임 정리 같은 다른 도구 사용 |
| **$0/0$ 에 그대로 대입하여 "정의되지 않음"이라고 결론** | 극한은 대입값이 아님 | 인수분해·약분·조임 등으로 형태를 바꾼 뒤 극한을 취함 ($x \ne a$ 이므로 약분 가능) |
| **$\implies$ 와 $\iff$ 혼동** | 한 방향만 증명하고 양방향을 주장 | 방향을 명시. $\iff$ 는 두 방향을 따로 증명 |
| **$\delta$ 가 $x$ 에 의존** | $\delta$ 는 $\epsilon$ (과 $a$) 에만 의존해야 함 | $\lvert x + 2 \rvert$ 같은 항은 $\delta \le 1$ 로 상수로 위에서 눌러 처리 |
| **그래프로 증명** | 그림은 힌트일 뿐 증명이 아님 | 그림에서 얻은 아이디어를 정의로 논증 |
| **$\infty$ 를 수처럼 계산** | $\infty - \infty$, $0 \cdot \infty$ 는 정의되지 않음 | 극한의 언어(발산)로 서술 |
| **최종 결론 문장 누락** | 무엇을 증명했는지 불명 | 마지막에 Claim 을 다시 쓰고 $\blacksquare$ |

---

## 4. 이번 학기 증명 유형 카탈로그

아래는 이 수업에서 만나게 될 증명·서술 유형입니다. **[템플릿]** 을 외우기보다 각 줄이 왜 필요한지 이해하세요.

### A. ε-δ 로 극한 증명하기

**[템플릿]**

1. Let $\epsilon > 0$ be arbitrary.
2. Choose $\delta = (\epsilon \text{ 로 표현된 양수})$.
3. Suppose $0 < \lvert x - a \rvert < \delta$.
4. Then $\lvert f(x) - L \rvert = \dots < \epsilon$ (부등식 사슬).
5. Hence $\lim_{x \to a} f(x) = L$. $\blacksquare$

**A-1. 선형 함수 (노트 Example 1.1.2)** — $\lim_{x \to 1} 2x = 2$

* 초안: $\lvert 2x - 2 \rvert = 2\lvert x - 1 \rvert < \epsilon \iff \lvert x - 1 \rvert < \frac{\epsilon}{2}$.
* 정서: $\delta = \frac{\epsilon}{2}$ 로 선택. $\lvert x - 1 \rvert < \delta$ 이면 $\lvert 2x - 2 \rvert = 2\lvert x - 1 \rvert < 2\delta = \epsilon$. $\blacksquare$
* **패턴**: $f(x) = mx + b$ 이면 $\lvert f(x) - f(a) \rvert = \lvert m \rvert \lvert x - a \rvert$ 이므로 $\delta = \frac{\epsilon}{\lvert m \rvert}$.
* 슬라이더로 $\epsilon$ 을 바꾸며 $\delta$ 가 정확히 $\frac{\epsilon}{2}$ 인지 확인해 보세요.

**A-2. 비선형 함수 — "δ 를 두 개의 상한의 최소로" (같은 기법을 익히는 예제)** — $\lim_{x \to 2} x^2 = 4$

* 초안: $\lvert x^2 - 4 \rvert = \lvert x - 2 \rvert \cdot \lvert x + 2 \rvert$. 문제는 $\lvert x + 2 \rvert$ 가 $x$ 에 의존한다는 것.
  * 해결: $\delta \le 1$ 이라고 **먼저 제한**하면 $\lvert x - 2 \rvert < 1$, 즉 $1 < x < 3$, 따라서 $3 < x + 2 < 5$, $\lvert x + 2 \rvert < 5$.
  * 그러면 $\lvert x^2 - 4 \rvert < 5 \lvert x - 2 \rvert$. 이것이 $\epsilon$ 이하이려면 $\lvert x - 2 \rvert < \frac{\epsilon}{5}$ 이면 충분.
* 정서:
  1. Let $\epsilon > 0$ be arbitrary. Choose $\delta = \min\{1, \frac{\epsilon}{5}\} > 0$.
  2. Suppose $0 < \lvert x - 2 \rvert < \delta$. Since $\delta \le 1$, we have $1 < x < 3$, so $\lvert x + 2 \rvert < 5$.
  3. Since $\delta \le \frac{\epsilon}{5}$, $\lvert x - 2 \rvert < \frac{\epsilon}{5}$.
  4. Therefore $\lvert x^2 - 4 \rvert = \lvert x - 2 \rvert \lvert x + 2 \rvert < \frac{\epsilon}{5} \cdot 5 = \epsilon$. $\blacksquare$
* **패턴**: $x$ 에 의존하는 인자가 나오면 → "$\delta \le 1$" 로 그 인자를 **상수로 위에서 눌러라** → $\delta = \min\{1, \frac{\epsilon}{\text{상수}}\}$.
* $\delta$ 는 **유일하지 않습니다.** 더 작은 $\delta$ 도 항상 성립하므로 "가장 큰 $\delta$" 를 찾을 필요는 없고 **하나만 찾으면** 됩니다.

**A-3. 극한값 $f(a)$ 와 무관함을 활용 (노트 Example 1.1.3)** — 극한을 정의할 때 $x = a$ 는 제외합니다. $x \ne 1$ 이면 $\frac{x^2 - 1}{x - 1} = x + 1$ 로 약분되므로 $\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = 2$ 입니다. 이때 $x = 1$ 에서의 함숫값을 $3$ 으로 정해도 극한은 그대로 $2$ 입니다.

### B. 극한이 존재하지 **않음** 보이기

**[템플릿] 좌극한과 우극한이 다르다 (노트 Example 1.1.5, Prop 1.1.9)**

1. $\lim_{x \to a^{-}} f(x) = L_1$ 을 계산한다 (왼쪽에서 접근하는 식으로).
2. $\lim_{x \to a^{+}} f(x) = L_2$ 를 계산한다.
3. $L_1 \ne L_2$ 이므로 Prop 1.1.9 ($\lim_{x \to a} f(x) = L \iff$ 좌극한 $= L =$ 우극한) 의 **대우**에 의해 $\lim_{x \to a} f(x)$ 는 존재하지 않는다 (DNE). $\blacksquare$

* 예: $\chi_{\mathbb{R}^{\ge 0}}$ 는 $0$ 의 왼쪽에서 $0$, 오른쪽에서 $1$. 좌우 비교로 DNE 를 보입니다.
* 다른 유형: **진동** ($\sin(1/x)$ — 접근하는 서로 다른 두 수열에서 $1$ 과 $-1$ 을 얻음), **발산** ($1/x$ — $\pm\infty$).
* 좌우극한이 같은지 직접 눈으로 비교할 수 있습니다.

### C. 조임 정리 (Squeeze Theorem)

**[템플릿] 노트 Example 1.2.8** — $\lim_{x \to 0} x^2 \sin(1/x) = 0$

1. (**왜 다른 방법이 안 되는지**) 곱 법칙은 두 극한이 모두 존재해야 하는데 $\lim_{x \to 0} \sin(1/x)$ 는 DNE 라서 못 씁니다.
2. (**유계성**) 모든 $x \ne 0$ 에 대해 $-1 \le \sin(1/x) \le 1$.
3. (**부등식 유지**) 양변에 $x^2 \ge 0$ 을 곱하면 $-x^2 \le x^2 \sin(1/x) \le x^2$. *(음수를 곱했다면 부등호가 뒤집힙니다. 곱하는 수의 부호를 항상 확인!)*
4. (**양 끝의 극한**) $\lim_{x \to 0} (-x^2) = 0$, $\lim_{x \to 0} x^2 = 0$.
5. (**정리 적용**) 조임 정리에 의해 $\lim_{x \to 0} x^2 \sin(1/x) = 0$. $\blacksquare$

* 조임 정리 답안의 뼈대는 "**(1) 부등식 (2) 양 끝 극한이 같은 값 (3) 정리 인용**" 세 가지가 모두 있어야 합니다.
* 진동하는 함수가 경계 함수 사이에서 어떻게 눌리는지 애니메이션으로 보세요. 샌드위치가 조여지는 과정은 이 세 단계와 정확히 대응합니다.

### D. 연속성 확인하기

**[템플릿] $f$ 가 $x = a$ 에서 연속임을 보여라**

정의(Def 1.3.2)에 따라 **세 가지를 모두** 확인합니다.

1. $f(a)$ 가 정의되어 있다 (함수값 존재).
2. $\lim_{x \to a} f(x)$ 가 존재한다 (좌우극한 일치).
3. $\lim_{x \to a} f(x) = f(a)$.

또는 **알려진 연속함수로부터 조립**합니다: 다항함수·$e^x$·$\sin x$·$\cos x$ 는 연속 (Prop 1.3.4, Fact 1.3.5), 연속함수의 합·차·곱·몫(분모 $\ne 0$)·합성은 연속 (Prop 1.3.6, 1.3.7). 이때는 **"분모가 $0$ 이 되지 않음"과 같은 조건을 반드시 언급**합니다 (노트 Example 1.3.8: 분모 $6 - \cos\pi = 7 \ne 0$).

**불연속을 분류할 때** (Def 1.3.14):

* 극한이 존재하지만 $\ne f(a)$ → **제거 가능**
* 좌·우극한이 모두 존재하지만 다름 → **도약**
* 좌·우극한 중 하나라도 존재하지 않음 (발산·진동) → **본질적**
* 세 유형이 실제로 어떻게 생겼는지 불연속의 세 유형 (제거 가능·도약·본질적) 을 탭으로 비교해 보세요.

### E. 존재성 증명 — 중간값 정리 (IVT)

**[템플릿] 노트 Example 1.4.4** — $e^x + x^2 \cos x = 0$ 이 $[-\pi, 0]$ 에서 해를 가진다.

1. **함수를 정의**한다: $f(x) := e^x + x^2 \cos x$. (방정식을 "$f(x) = 0$" 으로 바꿈)
2. **연속성**: 각 항이 연속이므로 합·곱도 연속. → $f$ 는 $[-\pi, 0]$ 에서 연속. *(IVT 의 조건 1)*
3. **양 끝점의 부호**: $f(-\pi) = e^{-\pi} - \pi^2 < 0$, $f(0) = 1 > 0$. *(구체적인 계산 값을 반드시 쓴다. $e^{-\pi} \approx 0.043$, $\pi^2 \approx 9.87$)*
4. **정리 적용**: $f(-\pi) < 0 < f(0)$ 이므로 $0$ 은 두 함숫값 사이의 값이다. IVT 에 의해 $f(x_0) = 0$ 인 $x_0 \in [-\pi, 0]$ 이 **적어도 하나** 존재한다.
5. **결론**: 원래 방정식은 $[-\pi, 0]$ 에서 해를 가진다. $\blacksquare$

* IVT 가 하는 일은 근의 위치를 찾는 것이 아니라 **근이 존재한다는 사실**을 보장하는 것입니다. "해가 정확히 얼마인가"는 묻지 않습니다.
* **유일성은 별개**입니다. IVT 는 "적어도 하나"만 보장합니다 (하나뿐이라는 것은 다른 논증이 필요).
* 정리를 쓰기 전에 **닫힌구간 + 연속** 두 조건을 반드시 언급하세요. 이것을 빼먹으면 감점입니다.

### F. 반례 (Counterexample)

**[템플릿] "~이면 ~이다" 가 항상 성립하는 것은 아님을 보여라**

1. 주장을 부정하면 "$P$ 이지만 $Q$ 가 아닌 **예가 존재한다**" 입니다.
2. **구체적인 예 하나**를 제시합니다.
3. 그 예가 $P$ 를 만족함을 확인하고,
4. 그 예가 $Q$ 를 만족하지 **않음**을 확인합니다.
5. 따라서 주장은 거짓입니다. $\blacksquare$

* 노트 사례: 연속이지만 미분 불가능한 $f(x) = \lvert x \rvert$ 를 직접 확인하세요. $x = 0$ 에서 연속이지만 $\frac{\lvert h \rvert}{h}$ 의 좌극한 $-1$, 우극한 $+1$ 이라 $f'(0)$ 은 존재하지 않습니다.
* 노트 사례: $f(x) = x$ 는 연속, $g(x) = \chi_{\{0\}}(x)$ 는 $x = 0$ 에서 불연속인데 곱은 $\equiv 0$ 이라 연속입니다.
* 노트 사례: $f'(c) = 0$ 이어도 극값이 아닌 $x^3$ ($c = 0$).
* 반례에서는 **예 하나를 구체적으로 계산해서 보이는 것**이 전부입니다. 반대로 참인 주장은 예 몇 개로 증명할 수 **없습니다**.

### G. 귀류법(모순)과 대우

**[귀류법 템플릿]** 보이려는 명제를 부정한 것을 가정하고, 모순을 이끌어낸다.

* 예: 극한의 유일성 (Prop 1.1.6). $\lim_{x \to a} f(x) = L_1$ 이고 $= L_2$ 인데 $L_1 \ne L_2$ 라고 가정하자.
  * $\epsilon = \frac{\lvert L_1 - L_2 \rvert}{2} > 0$ 로 잡는다.
  * 각각의 극한 정의에서 $\delta_1, \delta_2$ 가 나오고, $\delta = \min\{\delta_1, \delta_2\}$ 를 잡아 $0 < \lvert x - a \rvert < \delta$ 인 $x$ 하나를 고른다.
  * 삼각부등식: $\lvert L_1 - L_2 \rvert \le \lvert L_1 - f(x) \rvert + \lvert f(x) - L_2 \rvert < \epsilon + \epsilon = \lvert L_1 - L_2 \rvert$.
  * $\lvert L_1 - L_2 \rvert < \lvert L_1 - L_2 \rvert$ 는 모순. 따라서 $L_1 = L_2$. $\blacksquare$

**[대우 템플릿]** "$P \implies Q$" 를 직접 증명하기 어려우면 "$\neg Q \implies \neg P$" 를 증명한다.

* 예: "불연속이면 미분 불가능" 이 "미분가능이면 연속" 과 같은 명제라는 사실을 이용하면, 불연속 함수를 만났을 때 **미분계수 극한을 계산하지 않고** 바로 결론을 낼 수 있습니다.

**[합 법칙의 $\frac{\epsilon}{2}$ 요령]** (노트 Lecture 2, 합 법칙 증명 아이디어) 두 극한이 모두 존재하면, 각각의 오차를 $\frac{\epsilon}{2}$ 로 잡고 삼각부등식으로 합치면 총 오차가 $\epsilon$ 미만이 됩니다.

### H. 정의로 도함수 계산 · 미분가능성 판별

**[템플릿] 정의(Def 2.1.3)로 $f'(a)$ 를 구하라**

$$f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$$

1. 정의의 식에 $f(a + h)$ 와 $f(a)$ 를 대입한다.
2. **대입하면 $\frac{0}{0}$ 꼴**이 되므로, 약분·공통인수 묶기 등으로 $h$ 를 소거한다 ($h \ne 0$ 이므로 가능).
3. 남은 식의 극한을 구한다 (연속성으로 직접 대입 가능한지 언급).
* 예 (노트 Example 2.1.6): $\frac{e^{a+h} - e^a}{h} = e^a \cdot \frac{e^h - 1}{h} \to e^a \cdot 1$ (Fact 2.1.5 사용).
* 예 (노트 Example 2.1.1): $\frac{x^2 - a^2}{x - a} = x + a \to 2a$.
* 할선이 접선으로 수렴하는 과정을 시각화로 확인해 보세요.

**[템플릿] 한 점에서 미분가능한가?**

* 조각함수·절댓값 → **좌미분계수와 우미분계수를 따로 계산**해서 비교 (Remark 2.3.3): 같고 유한하면 미분가능, 다르면 불가능.
* 실패하는 경우 세 가지: ① 불연속 ② 뾰족점(좌우 기울기 불일치) ③ 수직 접선 (Section 2.2).
* 노트 Example 2.3.1: $g$ 는 $x = 0$ 에서 좌·우 모두 $2$ 이므로 미분가능, $x = 2$ 에서 $-2 \ne -1$ 이므로 불가능.

### I. 미분가능 $\implies$ 연속 (Theorem 2.2.3) — "곱하고 나누기" 요령

$x \ne a$ 일 때

$$f(x) - f(a) = \frac{f(x) - f(a)}{x - a} \cdot (x - a)$$

양변에 $x \to a$ 를 취하면 (두 인자의 극한이 모두 존재하므로 곱 법칙 사용 가능)

$$\lim_{x \to a} \big(f(x) - f(a)\big) = f'(a) \cdot 0 = 0$$

따라서 $\lim_{x \to a} f(x) = f(a)$, 즉 $f$ 는 $a$ 에서 연속. $\blacksquare$

* 배울 점: 증명이 막히면 **"$1$ 을 곱하거나 $0$ 을 더해서"** 아는 형태(여기서는 도함수의 정의)를 만들어내라.
* 같은 요령: "빼고 더하기" (삼각부등식에서 중간항을 넣기), "분자를 유리화하기".

---

## 5. 계산 문제 답안 쓰는 법

계산 문제도 **각 등호를 정당화**해야 합니다. 정답만 쓴 답안은 부분점수를 거의 받지 못합니다.

### (1) 극한 계산

**[템플릿]**

* 연속함수 → "**$f$ 는 $a$ 에서 연속이므로 직접 대입**한다" (분모 $\ne 0$ 확인).
* $\frac{0}{0}$ 꼴 → 인수분해·약분 ("$x \ne a$ 이므로 약분 가능"), 유리화 후 극한.
* 진동 × 사라지는 함수 → 조임 정리.
* $x \to \pm\infty$ 유리식 → 분모·분자를 **분모의 최고차항**으로 나눈다 (노트 Example 1.5.8: $x^3$ 으로 나눔), Fact 1.5.7 ($\frac{1}{x^r} \to 0$) 사용.
* 극한 법칙을 쓸 때는 "$\lim$ 이 각각 존재하므로" 를 명시.

### (2) 접선의 방정식 (노트 Examples 2.2.9, 2.3.6)

1. **접점**: $x = a$ 에서 $f(a)$ 계산 → 점 $(a, f(a))$.
2. **기울기**: $f'(x)$ 를 구하고 (곱·몫·연쇄 법칙 중 **어느 규칙을 썼는지 밝힘**) $m = f'(a)$.
3. **접선**: $y - f(a) = m (x - a)$ 를 정리.

### (3) 관련 변화율 (Related Rates) — 5단계

문제 상황이 시간에 따라 변하는 양들로 이루어져 있을 때:

1. 그림을 그리고 변하는 양에 이름을 붙인다. 각각을 **$t$ 의 함수** $x(t), y(t)$ 로 취급한다.
2. **변하지 않는** 관계식을 세운다 (피타고라스, 닮음, 부피 공식). 예: $x^2 + y^2 = 100$.
3. 양변을 **$t$ 에 대해 음함수 미분**: $2x \frac{dx}{dt} + 2y \frac{dy}{dt} = 0$.
4. **미분한 후에** 문제에서 주어진 순간의 값을 대입한다. *(미분 전에 대입하면 상수가 되어 사라집니다!)*
5. 구하는 변화율을 풀고 **단위와 부호(증가/감소)**를 포함하여 답한다.

### (4) 닫힌구간에서 최댓값·최솟값 (EVT, 노트 Section 3.1) — 3단계

1. **정당화**: "$f$ 는 닫힌구간 $[a, b]$ 에서 연속이므로 최대·최소 정리에 의해 절대 최댓값·최솟값이 존재한다." *(이 문장이 없으면 존재 자체가 보장되지 않은 것)*
2. **후보 수집**: 열린구간 $(a, b)$ 안의 **임계점**($f'(c) = 0$ 또는 $f'(c)$ 가 정의되지 않는 점)과 **양 끝점**.
3. **비교**: 후보들의 $f$ 값을 모두 계산해 가장 큰 것이 최댓값, 가장 작은 것이 최솟값.
* 이 3단계를 표로 정리하는 연습을 하세요.
* 주의: 임계점은 극값의 **후보**일 뿐입니다 ($f'(c) = 0$ 이어도 극값이 아닌 경우가 있음).

### (5) 음함수 미분

1. $y$ 를 $x$ 의 함수로 취급하여 **양변을 $x$ 에 대해 미분**한다. $y$ 가 들어간 항은 연쇄 법칙 → $\frac{dy}{dx}$ 를 곱한다.
2. $\frac{dy}{dx}$ 가 들어 있는 항을 한쪽으로 모아 **묶어서 풀이**한다.
3. 접점 $(x_0, y_0)$ 를 대입한다. (접점이 곡선 위에 있는지 먼저 확인!)

---

## 6. 고등학교와 달라진 핵심 사고방식

> [!summary] 한 줄 요약
> 고등학교: "**어떻게 계산하는가**" → 대학: "**왜 그것이 참인가, 어떤 조건에서 참인가**"

**1. 직관은 출발점, 정의가 기준이다.**
"가까워진다", "그래프가 이어져 있다", "접선처럼 보인다"는 표현은 증명에서 쓸 수 없습니다. 모든 것은 정의($\epsilon$-$\delta$, 연속의 정의, 도함수의 정의)로 환원됩니다.

**2. "구하기"보다 "존재 보이기".**
IVT 는 근을 **찾지 않고** 근이 있다는 것만 보장합니다. EVT 는 최댓값이 **존재함**을 보장한 뒤에야 후보 비교가 의미를 갖습니다. "어떤 $x_0$ 가 존재한다"는 문장은 이 수업의 핵심 결론 형태입니다.

**3. 정리를 쓰기 전에 조건을 점검한다.**
정리는 "가정 → 결론" 구조입니다. 가정이 하나라도 빠지면 정리를 쓸 수 없습니다.

| 정리 | 반드시 확인할 조건 |
| :--- | :--- |
| 극한 법칙 (합·곱·몫) | 각 극한이 **존재**함 (몫은 분모 극한 $\ne 0$) |
| 조임 정리 | 부등식이 **$a$ 근방에서** 성립, 양 끝 극한이 **같음** |
| 직접 대입 | 함수가 그 점에서 **연속** |
| 중간값 정리 (IVT) | **닫힌구간**에서 **연속** |
| 최대·최소 정리 (EVT) | **닫힌구간**에서 **연속** |
| Fermat 정리 | 내부점에서 **미분가능** + 극값 |
| 역함수 미분 | $f'(f^{-1}(x)) \ne 0$ |

**4. 역(converse)은 공짜가 아니다.**
정리의 역은 별도로 증명해야 하고 대부분 거짓입니다. "미분가능 ⇒ 연속"이지만 그 반대는 아님, "$f'(c) = 0$" 이라고 극값은 아님.

**5. 극한은 "도달"이 아니라 "접근"이다.**
$\lim_{x \to a} f(x)$ 는 $x \ne a$ 인 점들만 본 결과입니다. $f(a)$ 가 없거나 달라도 극한은 존재할 수 있고, 반대로 $f(a)$ 가 정의되어 있어도 극한이 없을 수 있습니다. 이 사실이 "연속"이라는 개념을 따로 정의해야 하는 이유입니다.

**6. $\infty$ 는 수가 아니다.**
"$x = \infty$ 가 수직점근선"이라는 표현은 틀립니다. 수직점근선의 정의는 유한한 실수 $a$ 에 대해서만 쓸 수 있습니다. $\infty - \infty$, $\frac{\infty}{\infty}$ 를 수처럼 계산하지 마세요.

**7. 예 하나로 "증명"할 수 없고, 반례 하나로 "반증"할 수 있다.**
$\forall$ 주장을 여러 예로 확인해도 증명이 아니고, $\exists$ 반례 하나면 주장이 무너집니다.

**8. 부등식으로 생각한다 — "충분히 작다"를 정량화.**
$\epsilon$-$\delta$ 증명의 본질은 **부등식의 상한을 잡는 것**입니다. 정확한 값이 아니라 "얼마 이하"를 목표로 삼고 (예: $\lvert x + 2 \rvert < 5$), $\delta$ 는 유일하지 않고 더 작으면 항상 됩니다.

**9. 등호(=)와 화살표(⇒, ⇔)는 다른 물건이다.**
식 변형에는 $=$ 를, 논리적 함의에는 $\implies$ 를 씁니다. 방정식을 풀 때 양변을 제곱하면 $\implies$ 만 성립하고 $\iff$ 는 아닐 수 있습니다 (가짜 해).

**10. 정의역을 항상 의식한다.**
$\frac{1}{x}$, $\sqrt{x}$, $\ln x$, $\tan x$, $\tan^{-1}$ 등은 정의역이 제한됩니다. "그 점에서 함수가 정의되는가?"가 첫 질문입니다.

**11. 그래프는 힌트, 논증이 증명.**
시각화는 직관을 얻는 데 최고의 도구지만, 시험에서 "그래프를 보면 알 수 있다"는 정당화가 아닙니다. 그림에서 본 것을 **정의와 정리의 언어로 번역**하세요.

**12. 답안은 독자를 위한 글이다.**
채점자는 당신의 머릿속을 볼 수 없습니다. 변수 소개, 이유, 정리 이름, 결론 문장이 모두 있어야 합니다. "너무 당연해서 생략"한 부분이 보통 감점 지점입니다.

**13. 실수 체계의 완비성이 배경에 있다.**
IVT 는 $\mathbb{Q}$ 에서는 성립하지 않습니다 (Example 1.4.3). "수직선에 빈틈이 없다"는 사실이 미적분학의 큰 정리들을 지탱합니다.

---

## 7. 문제 유형 판별표 · 시험 전략

### (1) 문제의 키워드 → 쓸 도구

| 문제에 이런 말이 보이면 | 쓸 도구 | 시작 문장 |
| :--- | :--- | :--- |
| "Prove using the definition / $\epsilon$-$\delta$" | ε-δ 증명 (A) | Let $\epsilon > 0$ be arbitrary. Choose $\delta = \dots$ |
| "Evaluate $\lim$" | 대입·약분·최고차항 나누기·조임 | (연속이면) 직접 대입 / ($\frac{0}{0}$ 이면) 인수분해 |
| "$\sin(1/x)$ 같은 진동 × 0 으로 가는 것" | 조임 정리 (C) | Since $-1 \le \sin(1/x) \le 1$, … |
| "Does the limit exist?" | 좌·우극한 비교 (B) | Compute the one-sided limits. |
| "Show that … is continuous at $a$" | 연속의 세 조건 (D) | (1) $f(a)$ defined (2) limit exists (3) equal |
| "Classify the discontinuity" | 세 유형 (D) | Compute $\lim_{x \to a^{\pm}} f(x)$ and $f(a)$. |
| "Show that the equation has a solution / root" | IVT (E) | Define $f$. It is continuous on $[a, b]$. $f(a) < 0 < f(b)$. |
| "Find / justify the horizontal asymptote" | $x \to \pm\infty$ 극한 | Divide numerator and denominator by the highest power. |
| "Differentiate using the definition" | 정의 (H) | $f'(a) = \lim_{h \to 0} \dots$ |
| "Is $f$ differentiable at $a$?" | 좌·우 미분계수, 연속 여부 | Compute $f'_{-}(a)$ and $f'_{+}(a)$. |
| "Find the tangent line" | 접점 + 기울기 | Point $(a, f(a))$, slope $f'(a)$. |
| "Find $\frac{dy}{dx}$ / implicit" | 음함수 미분 | Differentiate both sides w.r.t. $x$. |
| "Find the rate of change of …" | 관련 변화율 | Differentiate the relation w.r.t. $t$. |
| "Find the maximum / minimum on $[a, b]$" | EVT 3단계 | $f$ is continuous on a closed interval, so… |

### (2) 시험장 체크리스트

1. **문제를 두 번 읽고 Given / Claim 을 구분**한다. "무엇을 보이라는 것인가?"를 한 문장으로 적는다.
2. **정의를 옆에 적는다.** 첫 줄에 정의를 쓰면 방향이 잡힙니다.
3. **여백에 초안**을 쓰고, 정서는 **앞에서부터** 쓴다.
4. 사용하는 **정리의 이름**과 **조건**을 문장에 넣는다.
5. **마지막 줄에 결론 문장**을 쓴다 ("Therefore … $\blacksquare$").
6. **검산**: (a) 부호와 부등호 방향, (b) 구간 끝점의 포함 여부, (c) 분모가 $0$ 이 되는지, (d) $\delta > 0$ 인지, (e) 극한값을 원래 식에 대입해도 모순이 없는지.
7. **막히면**: 부분 점수를 위해 정의를 쓰고, 아는 부분까지 쓰고, 어디서 막혔는지 밝힌다. **빈칸은 0점**입니다.
8. 시간이 남으면 각 정리의 **조건 확인 문장**이 빠지지 않았는지 다시 본다.

### (3) 자주 하는 계산 실수

* 부호: $\lvert x - a \rvert < \delta$ 는 $-\delta < x - a < \delta$ (음수 쪽도 포함).
* 부등식에 **음수를 곱하면 방향이 뒤집힌다.**
* $\frac{0}{0}$ 을 "정의되지 않음"으로 끝내기 — 극한은 형태를 바꿔서 다시 봐야 합니다.
* 제곱근·분수 약분 시 $\lvert x \rvert$ 와 $x$ 구별 (예: $\sqrt{x^2} = \lvert x \rvert$).
* 연쇄 법칙에서 **속미분을 빼먹기** ($\left(e^{\sin x}\right)' = e^{\sin x} \cos x$).
* 관련 변화율에서 **미분 전에 값을 대입**하기.
* 도함수 정의 계산에서 $h$ 를 약분하기 전에 $h = 0$ 을 대입하기.

---

## 8. 스스로 점검해 보기

각 문제를 종이에 풀어 본 뒤 정답을 열어 비교하세요.

**문제 1.** $\forall \epsilon > 0,\ \exists \delta > 0\ \text{s.t.}\ \lvert x - a \rvert < \delta \implies \lvert f(x) - L \rvert < \epsilon$ 의 **부정**을 쓰시오.

<details>
<summary>정답 보기</summary>

$\exists \epsilon > 0$ such that $\forall \delta > 0$, $\exists x$ with $\lvert x - a \rvert < \delta$ and $\lvert f(x) - L \rvert \ge \epsilon$.

$\forall \leftrightarrow \exists$ 를 뒤집고, 마지막 "$P \implies Q$" 는 "$P \wedge \neg Q$" 가 됩니다.

</details>

**문제 2.** "$f$ 가 $a$ 에서 미분가능하면 연속이다" 의 **역**과 **대우**를 쓰고, 각각 참인지 판단하시오.

<details>
<summary>정답 보기</summary>

* 역: "$f$ 가 $a$ 에서 연속이면 미분가능이다" — **거짓** (반례 $\lvert x \rvert$, $a = 0$).
* 대우: "$f$ 가 $a$ 에서 불연속이면 미분 불가능이다" — **참** (원 명제와 논리적으로 동치).

</details>

**문제 3.** $\lim_{x \to 3} (4x - 1) = 11$ 을 $\epsilon$-$\delta$ 로 증명하시오.

<details>
<summary>정답 보기</summary>

초안: $\lvert (4x - 1) - 11 \rvert = 4\lvert x - 3 \rvert < \epsilon \iff \lvert x - 3 \rvert < \frac{\epsilon}{4}$.

정서: Let $\epsilon > 0$ be arbitrary. Choose $\delta = \frac{\epsilon}{4}$. Suppose $0 < \lvert x - 3 \rvert < \delta$. Then $\lvert (4x - 1) - 11 \rvert = 4\lvert x - 3 \rvert < 4\delta = \epsilon$. Hence the limit is $11$. $\blacksquare$

</details>

**문제 4.** $\lim_{x \to 0} x \cos(1/x)$ 를 구하시오. 왜 곱 법칙을 쓸 수 없는가?

<details>
<summary>정답 보기</summary>

$\lim_{x \to 0} \cos(1/x)$ 가 존재하지 않으므로 곱 법칙 사용 불가. $-1 \le \cos(1/x) \le 1$ 이므로 $-\lvert x \rvert \le x\cos(1/x) \le \lvert x \rvert$. 양 끝의 극한이 모두 $0$ 이므로 조임 정리에 의해 극한은 $0$.

(주의: $x$ 는 음수일 수도 있어서 $\lvert x \rvert$ 를 곱해 부등식을 세워야 부호 실수가 없습니다.)

</details>

**문제 5.** $x^3 + x - 1 = 0$ 이 구간 $[0, 1]$ 에 해를 가짐을 보이시오.

<details>
<summary>정답 보기</summary>

$f(x) := x^3 + x - 1$ 은 다항함수이므로 $[0, 1]$ 에서 연속. $f(0) = -1 < 0$, $f(1) = 1 > 0$. $f(0) < 0 < f(1)$ 이므로 IVT 에 의해 $f(x_0) = 0$ 인 $x_0 \in [0, 1]$ 이 존재. $\blacksquare$

</details>

**문제 6.** $f(x) = x^2 - 4x$ 의 $[0, 5]$ 에서의 절대 최댓값과 최솟값을 구하시오.

<details>
<summary>정답 보기</summary>

$f$ 는 $[0, 5]$ 에서 연속이므로 최대·최소가 존재. $f'(x) = 2x - 4 = 0 \Rightarrow x = 2$ (임계점, $(0, 5)$ 안). 후보: $f(0) = 0$, $f(2) = -4$, $f(5) = 5$. 최댓값 $5$ (at $x = 5$), 최솟값 $-4$ (at $x = 2$).

</details>

**문제 7.** 다음 주장의 반례를 드시오. "$f'(c) = 0$ 이면 $f$ 는 $c$ 에서 극값을 가진다."

<details>
<summary>정답 보기</summary>

$f(x) = x^3$, $c = 0$. $f'(0) = 0$ 이지만 $f$ 는 실수 전체에서 증가하므로 $0$ 은 극값이 아님. (Fermat 정리의 역은 거짓)

</details>

**문제 8.** 사다리 문제: 길이 $10$ 의 사다리가 벽에 기대어 있고 바닥이 $1$ 의 속력으로 벽에서 멀어진다. 바닥이 벽에서 $6$ 떨어진 순간 꼭대기가 내려오는 속력은?

<details>
<summary>정답 보기</summary>

$x^2 + y^2 = 100$, $\frac{dx}{dt} = 1$, $x = 6 \Rightarrow y = 8$. $2x x' + 2y y' = 0 \Rightarrow y' = -\frac{x}{y} x' = -\frac{6}{8} \cdot 1 = -\frac{3}{4}$. 꼭대기는 $\frac{3}{4}$ 의 속력으로 **내려온다** (부호 $-$ 는 감소).

</details>
