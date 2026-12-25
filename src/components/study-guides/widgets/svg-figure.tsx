type Pt = [number, number];
type Element =
  | { kind: "polyline"; points: Pt[]; color?: string; label?: string; dashed?: boolean }
  | { kind: "segment"; from: Pt; to: Pt; color?: string; label?: string; dashed?: boolean }
  | { kind: "point"; x: number; y: number; label?: string; open?: boolean; color?: string }
  | { kind: "vline"; x: number; label?: string; dashed?: boolean; color?: string }
  | { kind: "hline"; y: number; label?: string; dashed?: boolean; color?: string };

export type SvgFigureProps = {
  xRange: [number, number];
  yRange: [number, number];
  elements: Element[];
  showGrid?: boolean;
  /** axis tick step (data units) */
  step?: number;
};

/**
 * Config-driven coordinate-plane figure — a real plotted graph rendered as inline
 * SVG (no raster image, no external asset). Authors pass data-space coordinates;
 * the widget maps them to the viewport. Used for genuinely diagram-dependent
 * questions (parabolas, axis of symmetry, function/vertical-line-test, etc.).
 */
export function SvgFigure({ xRange, yRange, elements, showGrid = true, step = 1 }: SvgFigureProps) {
  const W = 480;
  const H = 340;
  const pad = 28;
  const [x0, x1] = xRange;
  const [y0, y1] = yRange;
  const sx = (x: number) => pad + ((x - x0) / (x1 - x0)) * (W - 2 * pad);
  const sy = (y: number) => H - pad - ((y - y0) / (y1 - y0)) * (H - 2 * pad);

  const accent = "var(--accent)";
  const gridColor = "var(--border)";
  const axisColor = "var(--border-strong)";
  const fg = "var(--muted-foreground)";

  const ticks = (a: number, b: number) => {
    const out: number[] = [];
    const start = Math.ceil(a / step) * step;
    for (let t = start; t <= b + 1e-9; t += step) out.push(Number(t.toFixed(6)));
    return out;
  };

  return (
    <div className="not-prose overflow-x-auto rounded-[--radius] border border-border bg-surface-1 p-4">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" className="mx-auto block max-w-[480px]">
        {/* grid */}
        {showGrid &&
          ticks(x0, x1).map((t, i) => (
            <line key={`gx${i}`} x1={sx(t)} y1={sy(y0)} x2={sx(t)} y2={sy(y1)} stroke={gridColor} strokeWidth={1} />
          ))}
        {showGrid &&
          ticks(y0, y1).map((t, i) => (
            <line key={`gy${i}`} x1={sx(x0)} y1={sy(t)} x2={sx(x1)} y2={sy(t)} stroke={gridColor} strokeWidth={1} />
          ))}

        {/* axes */}
        {y0 <= 0 && y1 >= 0 && <line x1={sx(x0)} y1={sy(0)} x2={sx(x1)} y2={sy(0)} stroke={axisColor} strokeWidth={1.5} />}
        {x0 <= 0 && x1 >= 0 && <line x1={sx(0)} y1={sy(y0)} x2={sx(0)} y2={sy(y1)} stroke={axisColor} strokeWidth={1.5} />}

        {/* axis tick labels */}
        {y0 <= 0 && y1 >= 0 &&
          ticks(x0, x1).filter((t) => t !== 0).map((t, i) => (
            <text key={`tx${i}`} x={sx(t)} y={sy(0) + 14} fontSize={9} fill={fg} textAnchor="middle">{t}</text>
          ))}
        {x0 <= 0 && x1 >= 0 &&
          ticks(y0, y1).filter((t) => t !== 0).map((t, i) => (
            <text key={`ty${i}`} x={sx(0) - 6} y={sy(t) + 3} fontSize={9} fill={fg} textAnchor="end">{t}</text>
          ))}

        {/* elements */}
        {elements.map((el, i) => {
          const color = "color" in el && el.color ? el.color : accent;
          const dash = "dashed" in el && el.dashed ? "5 4" : undefined;
          if (el.kind === "polyline") {
            const d = el.points.map((p) => `${sx(p[0])},${sy(p[1])}`).join(" ");
            return (
              <g key={i}>
                <polyline points={d} fill="none" stroke={color} strokeWidth={2.5} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round" />
                {el.label && <text x={sx(el.points[el.points.length - 1]![0])} y={sy(el.points[el.points.length - 1]![1]) - 6} fontSize={10} fill={color}>{el.label}</text>}
              </g>
            );
          }
          if (el.kind === "segment") {
            return (
              <g key={i}>
                <line x1={sx(el.from[0])} y1={sy(el.from[1])} x2={sx(el.to[0])} y2={sy(el.to[1])} stroke={color} strokeWidth={2.5} strokeDasharray={dash} strokeLinecap="round" />
                {el.label && <text x={(sx(el.from[0]) + sx(el.to[0])) / 2} y={(sy(el.from[1]) + sy(el.to[1])) / 2 - 6} fontSize={10} fill={color}>{el.label}</text>}
              </g>
            );
          }
          if (el.kind === "vline") {
            return (
              <g key={i}>
                <line x1={sx(el.x)} y1={sy(y0)} x2={sx(el.x)} y2={sy(y1)} stroke={color} strokeWidth={2} strokeDasharray={dash ?? "5 4"} />
                {el.label && <text x={sx(el.x) + 4} y={sy(y1) + 12} fontSize={10} fill={color}>{el.label}</text>}
              </g>
            );
          }
          if (el.kind === "hline") {
            return (
              <g key={i}>
                <line x1={sx(x0)} y1={sy(el.y)} x2={sx(x1)} y2={sy(el.y)} stroke={color} strokeWidth={2} strokeDasharray={dash ?? "5 4"} />
                {el.label && <text x={sx(x1) - 4} y={sy(el.y) - 5} fontSize={10} fill={color} textAnchor="end">{el.label}</text>}
              </g>
            );
          }
          // point
          return (
            <g key={i}>
              <circle cx={sx(el.x)} cy={sy(el.y)} r={4.5} fill={el.open ? "var(--surface-1)" : color} stroke={color} strokeWidth={2} />
              {el.label && <text x={sx(el.x) + 7} y={sy(el.y) - 6} fontSize={10} fill={fg}>{el.label}</text>}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
