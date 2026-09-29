interface ArrowProps {
  /** SVG(픽셀) 좌표 */
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  className?: string;
  width?: number;
  dashed?: boolean;
}

/** 끝에 삼각형 화살촉이 있는 선분 (색은 stroke-* / fill-* 대신 currentColor 사용: text-* 클래스로 지정) */
export function Arrow({ x1, y1, x2, y2, className = 'text-slate-700', width = 2.4, dashed = false }: ArrowProps) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 1) return null;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const head = Math.min(11, len * 0.5);
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  return (
    <g className={className}>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke="currentColor" strokeWidth={width} strokeDasharray={dashed ? '5 4' : undefined} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${bx - uy * head * 0.45},${by + ux * head * 0.45} ${bx + uy * head * 0.45},${by - ux * head * 0.45}`} fill="currentColor" />
    </g>
  );
}
