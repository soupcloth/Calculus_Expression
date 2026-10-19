---
course: MATH 1X03
lecture_date: 2026-10-07
instructor: Carlos Miguel Cordoba Caycedo
topic: Indeterminate Forms and L'Hospital's Rule
tags:
  - math1x03
  - calculus
  - lhospital
  - indeterminate-forms
  - lecture-note
---

# [[MATH 1X03]] 3.6 부정형과 로피탈의 정리 (10월 7일 강의)

## 1. 부정형과 로피탈의 정리 (Definition 3.6.1, Theorem 3.6.2)

> [!tip] 쉽게 풀어보기
> - 극한 법칙의 **나눗셈 법칙**은 분모의 극한이 $0$ 이 아닐 때만 썼습니다. 그런데 $\frac{f}{g}$ 에서 **분자와 분모가 동시에 $0$ 으로** 가거나 **동시에 $\pm\infty$ 로** 가면, 극한값만으로는 결과를 알 수 없습니다. 이런 모양을 **부정형(indeterminate form)** 이라 하고 $\frac{0}{0}$, $\frac{\infty}{\infty}$ 로 씁니다.
> - 이때 중요한 것은 **누가 더 빨리 $0$(또는 $\infty$)으로 가는가**이고, 그 "속도"를 재는 도구가 **도함수**입니다.
> - **로피탈의 정리**: 부정형이면 **분자와 분모를 각각 따로 미분**해서(몫의 미분법이 아닙니다!) 극한을 다시 구해 봅니다. 그 극한이 존재하면 원래 극한과 같습니다.
> - 🚨 **반드시 먼저 부정형($\frac{0}{0}$ 또는 $\frac{\infty}{\infty}$)인지 확인**하세요. 부정형이 아닌데 쓰면 틀린 답이 나옵니다.

### (1) 부정형의 정의 (Definition 3.6.1)
* $\lim_{x \to a} f(x) = \lim_{x \to a} g(x) = 0$ 이면 $\lim_{x \to a} \frac{f(x)}{g(x)}$ 는 **$\frac{0}{0}$ 형 부정형**.
* $f(x) \to \pm\infty$, $g(x) \to \pm\infty$ ($x \to a$) 이면 **$\frac{\infty}{\infty}$ 형 부정형**.
* 어느 경우든 $f$ 와 $g$ 의 극한값만으로는 몫의 극한을 알 수 없습니다.

### (2) 로피탈의 정리 (Theorem 3.6.2: L'Hospital's Rule)
$f, g$ 가 $a$ 를 포함한 열린 구간에서 (아마 $a$ 자신만 제외하고) 미분가능하고, 그 구간에서 (아마 $a$ 제외) $g'(x) \ne 0$ 이며, $\lim_{x \to a} \frac{f(x)}{g(x)}$ 가 $\frac{0}{0}$ 또는 $\frac{\infty}{\infty}$ 형이라 하자. $\lim_{x \to a} \frac{f'(x)}{g'(x)}$ 가 **존재하면** (유한한 수이거나 $\pm\infty$), 
$$\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}$$

> [!note] Remark 3.6.3
> * 증명에는 MVT 를 일반화한 **코시 평균값 정리(Cauchy MVT)** 가 필요하며 이 강의 범위를 넘습니다.
> * 일방 극한과 $x \to \pm\infty$ 극한에서도 똑같이 성립합니다.
> * ⚠️ **규칙을 적용하기 전에 극한이 정말 $\frac{0}{0}$ 또는 $\frac{\infty}{\infty}$ 인지 반드시 확인**해야 합니다. 부정형이 아닌 극한에서 분자와 분모를 따로 미분하는 것은 **그냥 틀렸습니다**.

---

## 2. 기본 예제: $\frac{\infty}{\infty}$ 와 $\frac{0}{0}$

### [예제 3.6.4] $\lim_{x \to \infty} \frac{\sqrt{x}}{1 + e^x}$
* $x \to \infty$ 에서 $\sqrt{x} \to \infty$, $1 + e^x \to \infty$ → **$\frac{\infty}{\infty}$ 형**.
* $f(x) = \sqrt{x}$, $g(x) = 1 + e^x$: $f'(x) = \frac{1}{2\sqrt{x}}$, $g'(x) = e^x$.
* 로피탈:
  $$\lim_{x \to \infty} \frac{\sqrt{x}}{1 + e^x} = \lim_{x \to \infty} \frac{1/(2\sqrt{x})}{e^x} = \lim_{x \to \infty} \frac{1}{2\sqrt{x}\,e^x} = 0$$
  (분모 $2\sqrt{x}\,e^x \to \infty$ 이므로)

### [예제 3.6.5] $\lim_{x \to \pi/4} \frac{\sin(x) - \cos(x)}{\tan(x) - 1}$
* $x = \frac{\pi}{4}$ 에서 분자 $\frac{\sqrt{2}}{2} - \frac{\sqrt{2}}{2} = 0$, 분모 $1 - 1 = 0$ → **$\frac{0}{0}$ 형**.
* $f' = \cos(x) + \sin(x)$, $g' = \sec^2(x)$.
* 로피탈:
  $$\lim_{x \to \pi/4} \frac{\cos(x) + \sin(x)}{\sec^2(x)} = \frac{\cos(\pi/4) + \sin(\pi/4)}{\sec^2(\pi/4)}$$
  * 분자: $\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2} = \sqrt{2}$
  * 분모: $\sec(\pi/4) = \frac{1}{\cos(\pi/4)} = \frac{2}{\sqrt{2}} = \sqrt{2}$ 이므로 $\sec^2(\pi/4) = 2$
  * 따라서 극한은 $\frac{\sqrt{2}}{2}$.

---

## 3. 변형이 필요한 부정형: $\infty - \infty$, $\infty \cdot 0$, $1^\infty$

> [!tip] 쉽게 풀어보기
> 로피탈은 **오직 분수 꼴**($\frac{0}{0}$, $\frac{\infty}{\infty}$)에만 쓸 수 있습니다. 다른 부정형은 **먼저 분수 꼴로 바꾼 다음** 씁니다.
> - $\infty - \infty$ → **통분**해서 하나의 분수로.
> - $\infty \cdot 0$ → 한쪽을 분모로 내려서 ($x = \frac{1}{1/x}$ 처럼) 분수로.
> - $1^\infty$, $0^0$, $\infty^0$ → **양변에 $\ln$ 을 취해** 곱($\infty \cdot 0$)으로 만든 뒤 분수로 바꾸고, 마지막에 **$e^{(\cdot)}$ 로 되돌립니다.**

### [예제 3.6.6] $\lim_{x \to 0^+}\left(\frac{1}{x} - \frac{1}{e^x - 1}\right)$ — $\infty - \infty$ 형
1. 로피탈을 직접 못 쓰므로 **통분**:
   $$\frac{1}{x} - \frac{1}{e^x - 1} = \frac{(e^x - 1) - x}{x(e^x - 1)} = \frac{e^x - x - 1}{xe^x - x}$$
2. $x \to 0^+$ 에서 분자, 분모 모두 $0$ → **$\frac{0}{0}$ 형**.
3. $f = e^x - x - 1$, $g = xe^x - x$ 이면 $f' = e^x - 1$, $g' = e^x + xe^x - 1 = e^x(1 + x) - 1$ (곱의 미분법). 로피탈 1번:
   $$\lim_{x \to 0^+} \frac{e^x - 1}{e^x(1+x) - 1}$$
4. $x = 0$ 대입하면 $\frac{1-1}{1\cdot 1 - 1} = \frac{0}{0}$ → **한 번 더 로피탈**. $f_2 = e^x - 1 \Rightarrow f_2' = e^x$, $g_2 = e^x(1+x) - 1 \Rightarrow g_2' = e^x(1+x) + e^x = e^x(2 + x)$.
   $$\lim_{x \to 0^+} \frac{e^x}{e^x(2 + x)} = \lim_{x \to 0^+} \frac{1}{2 + x} = \frac{1}{2}$$

### [예제 3.6.7] $\lim_{x \to \infty} x\sin\left(\frac{\pi}{x}\right)$ — $\infty \cdot 0$ 형
1. $x \to \infty$ 에서 $x \to \infty$, $\sin(\pi/x) \to \sin 0 = 0$ → $\infty \cdot 0$ 형.
2. $x = \frac{1}{1/x}$ 로 써서 분수로:
   $$x\sin\left(\frac{\pi}{x}\right) = \frac{\sin(\pi/x)}{1/x}$$
3. 분자, 분모 모두 $\to 0$: **$\frac{0}{0}$ 형**. $f = \sin(\pi/x)$, $g = 1/x$ 이면 연쇄 법칙으로 $f' = \cos(\pi/x)\cdot\left(-\frac{\pi}{x^2}\right)$, $g' = -\frac{1}{x^2}$.
4. 로피탈:
   $$\lim_{x \to \infty} \frac{\cos(\pi/x)\cdot(-\pi/x^2)}{-1/x^2} = \lim_{x \to \infty} \pi\cos\left(\frac{\pi}{x}\right) = \pi\cos(0) = \pi$$

### [예제 3.6.8] $\lim_{x \to 0^+} (4x + 1)^{\cot(x)}$ — $1^\infty$ 형
1. $x \to 0^+$ 에서 밑 $4x + 1 \to 1$, 지수 $\cot(x) \to \infty$ → **$1^\infty$ 형**.
2. $y = (4x+1)^{\cot(x)}$ 로 놓고 **양변에 $\ln$**:
   $$\ln(y) = \cot(x)\cdot\ln(4x + 1)$$
3. 이는 $\infty \cdot 0$ 형. $\cot(x) = \frac{1}{\tan(x)}$ 로 써서
   $$\lim_{x \to 0^+} \ln(y) = \lim_{x \to 0^+} \frac{\ln(4x+1)}{\tan(x)}$$
   → $x = 0$ 에서 분자, 분모 모두 $0$: **$\frac{0}{0}$ 형**.
4. 로피탈: $f = \ln(4x+1) \Rightarrow f' = \frac{4}{4x+1}$, $g = \tan(x) \Rightarrow g' = \sec^2(x)$.
   $$\lim_{x \to 0^+} \frac{4/(4x+1)}{\sec^2(x)} = \frac{4/1}{\sec^2(0)} = \frac{4}{1} = 4$$
5. 따라서 $\lim \ln(y) = 4$. $e^x$ 가 연속이므로 극한을 안으로 넣을 수 있어:
   $$\lim_{x \to 0^+} y = \lim_{x \to 0^+} e^{\ln(y)} = e^{\lim \ln(y)} = e^4$$

> [!note] Remark 3.6.9: 부정형의 세 부류
> 1. **몫 (Quotients)**: $\frac{0}{0}$, $\pm\frac{\infty}{\infty}$ → 로피탈을 **직접** 적용.
> 2. **곱과 차 (Products and differences)**: $0 \cdot \infty$, $\infty - \infty$ → 분수로 **변형**한 뒤 적용.
> 3. **지수 (Exponentials)**: $0^0$, $\infty^0$, $1^\infty$ → $\ln$ 을 취해 곱으로 만든 뒤 변형하고, 마지막에 $e^{(\cdot)}$.

> [!summary] 10월 7일 강의 결론 (노트 p. 70 종료)
> 부정형이 분수 꼴 ($\frac{0}{0}$, $\frac{\infty}{\infty}$) 이면 분자·분모를 각각 미분해서 극한을 구한다 (한 번으로 안 끝나면 반복 가능). 다른 부정형은 통분, 역수 이용, $\ln$ 취하기로 분수 꼴로 바꾼다. **적용 전에 부정형인지 반드시 확인.**
