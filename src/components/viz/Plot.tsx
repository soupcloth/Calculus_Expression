import { useId, type PointerEvent, type ReactNode } from 'react';
import { scaleLinear, type ScaleLinear } from 'd3-scale';
import { line } from 'd3-shape';
import type { Viewport } from '../../types/visualization';
import type { Pt } from '../../lib/sampling';

export interface Tick {
  value: number;
  label: string;
}

export interface PlotRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** children 렌더 함수가 받는 좌표 변환 도구 */
export interface PlotScales {
  x: ScaleLinear<number, number>;
  y: ScaleLinear<number, number>;
  inner: PlotRect;
  /** 데이터 좌표 점 배열 → SVG path d */
  path: (pts: Pt[]) => string;
  /** 여러 segment → 하나의 path d */
  paths: (segments: Pt[][]) => string;
  /** 위·아래 경계선 사이를 채우는 닫힌 path d */
  band: (upper: Pt[], lower: Pt[]) => string;
}

export type PlotPointerKind = 'down' | 'move' | 'up';

interface PlotProps {
  viewport: Viewport;
  ariaLabel: string;
  width?: number;
  height?: number;
  xTicks?: Tick[];
  yTicks?: Tick[];
  /** 지정하면 그래프 위에서 포인터(마우스/터치) 입력을 데이터 좌표로 받는다 */
  onPlotPointer?: (kind: PlotPointerKind, p: { x: number; y: number }) => void;
  children: (s: PlotScales) => ReactNode;
}

const MARGIN = { top: 12, right: 14, bottom: 26, left: 40 };
const tickLabel = (v: number) => String(Number(v.toFixed(2)));

/**
 * D3 는 스케일·path 계산만 담당하고 DOM 은 React 가 그린다.
 * 모든 시각화가 이 컴포넌트 위에 레이어를 얹는 구조.
 */
export function Plot({
  viewport,
  ariaLabel,
  width = 560,
  height = 340,
  xTicks,
  yTicks,
  onPlotPointer,
  children,
}: PlotProps) {
  const clipId = `clip-${useId().replace(/:/g, '')}`;
  const inner: PlotRect = {
    left: MARGIN.left,
    top: MARGIN.top,
    width: width - MARGIN.left - MARGIN.right,
    height: height - MARGIN.top - MARGIN.bottom,
  };
  const bottom = inner.top + inner.height;
  const right = inner.left + inner.width;

  const x = scaleLinear().domain(viewport.x).range([inner.left, right]);
  const y = scaleLinear().domain(viewport.y).range([bottom, inner.top]);
  const lineGen = line<Pt>()
    .x((p) => x(p[0]))
    .y((p) => y(p[1]));
  const path = (pts: Pt[]) => lineGen(pts) ?? '';
  const scales: PlotScales = {
    x,
    y,
    inner,
    path,
    paths: (segments) => segments.map(path).join(''),
    band: (upper, lower) =>
      upper.length && lower.length ? `${path(upper)}L${path([...lower].reverse()).slice(1)}Z` : '',
  };

  const xt = xTicks ?? x.ticks(8).map((v) => ({ value: v, label: tickLabel(v) }));
  const yt = yTicks ?? y.ticks(6).map((v) => ({ value: v, label: tickLabel(v) }));
  const xAxisY = viewport.y[0] <= 0 && viewport.y[1] >= 0 ? y(0) : bottom;
  const yAxisX = viewport.x[0] <= 0 && viewport.x[1] >= 0 ? x(0) : inner.left;

  const handle = (kind: PlotPointerKind) => (e: PointerEvent<SVGSVGElement>) => {
    if (!onPlotPointer) return;
    const svg = e.currentTarget;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    if (kind === 'down') svg.setPointerCapture(e.pointerId);
    onPlotPointer(kind, { x: x.invert(p.x), y: y.invert(p.y) });
  };

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={ariaLabel}
      className={`h-auto w-full select-none ${onPlotPointer ? 'cursor-crosshair touch-none' : ''}`}
      onPointerDown={handle('down')}
      onPointerMove={handle('move')}
      onPointerUp={handle('up')}
      onPointerCancel={handle('up')}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={inner.left} y={inner.top} width={inner.width} height={inner.height} />
        </clipPath>
      </defs>

      <rect x={inner.left} y={inner.top} width={inner.width} height={inner.height} className="fill-white" />

      {/* grid */}
      <g className="stroke-slate-100">
        {xt.map((t) => (
          <line key={`gx${t.value}`} x1={x(t.value)} x2={x(t.value)} y1={inner.top} y2={bottom} />
        ))}
        {yt.map((t) => (
          <line key={`gy${t.value}`} x1={inner.left} x2={right} y1={y(t.value)} y2={y(t.value)} />
        ))}
      </g>

      {/* axes */}
      <g className="stroke-slate-400">
        <line x1={inner.left} x2={right} y1={xAxisY} y2={xAxisY} />
        <line x1={yAxisX} x2={yAxisX} y1={inner.top} y2={bottom} />
      </g>

      <g clipPath={`url(#${clipId})`}>{children(scales)}</g>

      {/* tick labels */}
      <g className="fill-slate-500 text-[10px]">
        {xt.map((t) => (
          <text key={`lx${t.value}`} x={x(t.value)} y={bottom + 16} textAnchor="middle">
            {t.label}
          </text>
        ))}
        {yt.map((t) => (
          <text key={`ly${t.value}`} x={inner.left - 6} y={y(t.value) + 3} textAnchor="end">
            {t.label}
          </text>
        ))}
      </g>
    </svg>
  );
}
