# Calculus_Expression

Helping students to understand calculus with visualization.

MATH 1X03 (Calculus for Math and Stats I, Carlos Miguel Cordoba Caycedo) 강의 노트를 읽어 내려가다가,
핵심 개념 옆의 **▶ 시각화 실행** 버튼을 누르면 조작 가능한 그래프가 본문 위에 뜨는 인터랙티브 교재입니다.

## 실행

```bash
npm install
npm run dev
```

Node.js 18+ 필요. 스택: React 18 + TypeScript, Vite, Tailwind CSS v4, D3 (`d3-scale`, `d3-shape`),
`react-markdown` + `remark-math` + `rehype-katex`.

## 구조

```
src/
├─ types/
│  ├─ course.ts          Course → Lecture → Section (마크다운)
│  └─ visualization.ts   VisualizationInfo (vizType 별 판별 유니온), VizLaunch
├─ data/
│  ├─ course.ts          강의 1–9 더미 데이터
│  └─ visualizations.ts  vizId → 시각화 메타데이터 (초기 파라미터)
├─ lib/                  함수 라이브러리, 샘플링, 수치해석(이분법·δ 탐색), viz: 링크 파서
├─ hooks/usePlayback.ts  0→1 애니메이션 타임라인
└─ components/
   ├─ layout/            Sidebar · ContentArea · VizOverlay (드래그 창 / 슬라이드 패널)
   ├─ markdown/          LectureMarkdown · VizButton
   ├─ viz/               Plot(D3 스케일 + React SVG) · EpsilonDelta · Squeeze · Discontinuity · IVT
   └─ common/            Slider · PlaybackBar · Tex · Legend
```

## 본문에 시각화 연결하기

섹션 마크다운 안에 `viz:` 스킴 링크를 쓰면 그 자리에 인라인 버튼이 생깁니다.

```md
... 적절한 δ 를 찾을 수 있다는 뜻입니다. [ε 띠를 좁히며 δ 찾기](viz:epsilon-delta-2x)
[좌우 극한 비교](viz:discontinuity-types?example=jump)   ← 쿼리로 초기 상태 지정
```

## 시각화 추가하기

1. `types/visualization.ts` 에 `vizType` 과 `XxxParams` 를 추가하고 `VisualizationInfo` 유니온에 넣기
2. `components/viz/XxxViz.tsx` 작성 (`Plot` 위에 레이어를 그리는 방식)
3. `VizRenderer.tsx` 에 case 추가 — 빠뜨리면 타입 에러로 알려줌
4. `data/visualizations.ts` 에 항목 추가 후 본문에서 `viz:<vizId>` 로 링크

## 과목 추가하기

사이드바 위쪽의 탭(MATH 1X03 / MATH 1B03)에서 과목을 고릅니다.

1. 노트를 `content/<과목>/lecture-N.md` 에 마크다운으로 쓴다 (수식은 KaTeX, 콜아웃은 `> [!note]` 형식).
2. `src/data/<과목>/course.ts` 에 강의 메타데이터와 시각화 버튼 위치(`vizAnchors`)를 쓴다.
3. `src/data/<과목>/visualizations.ts` 에 시각화 메타데이터를 쓴다.
4. `src/data/index.ts` 의 `courses` 배열에 과목을 추가한다.

MATH 1B03 노트는 강의 슬라이드 PDF(1.1, 1.2, 1.3, 1.4, 1.5, 1.7, 1.8, 1.9)의 순서와 정의를 따라 정리한 것입니다. 슬라이드의 빈 "Example:" 칸은 제작 예제로 채우고 노트에 [슬라이드 빈칸 → 제작 예제] 로 표시했습니다. 1.6, 1.10 은 슬라이드가 없어 "보충" 노트입니다.
