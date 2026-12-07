import { useId } from "react";
import { FiguralCell, FiguralElement, FiguralShape, FiguralSpec } from "../types/cat";

function renderShapePath(shape: FiguralShape, r: number): string {
  switch (shape) {
    case "square":
      return `M ${-r} ${-r} L ${r} ${-r} L ${r} ${r} L ${-r} ${r} Z`;
    case "triangle":
      return `M 0 ${-r * 1.15} L ${r} ${r * 0.85} L ${-r} ${r * 0.85} Z`;
    case "diamond":
      return `M 0 ${-r * 1.15} L ${r * 0.9} 0 L 0 ${r * 1.15} L ${-r * 0.9} 0 Z`;
    case "arrow":
      return `M 0 ${-r * 1.15} L ${r * 0.85} ${-r * 0.1} L ${r * 0.35} ${-r * 0.1} L ${r * 0.35} ${r} L ${-r * 0.35} ${r} L ${-r * 0.35} ${-r * 0.1} L ${-r * 0.85} ${-r * 0.1} Z`;
    case "cross": {
      const a = r * 0.38;
      return `M ${-a} ${-r} L ${a} ${-r} L ${a} ${-a} L ${r} ${-a} L ${r} ${a} L ${a} ${a} L ${a} ${r} L ${-a} ${r} L ${-a} ${a} L ${-r} ${a} L ${-r} ${-a} L ${-a} ${-a} Z`;
    }
    case "pentagon": {
      const pts: string[] = [];
      for (let i = 0; i < 5; i++) {
        const ang = (-90 + i * 72) * (Math.PI / 180);
        pts.push(`${i === 0 ? "M" : "L"} ${(Math.cos(ang) * r * 1.05).toFixed(2)} ${(Math.sin(ang) * r * 1.05).toFixed(2)}`);
      }
      return `${pts.join(" ")} Z`;
    }
    case "circle":
    default:
      return "";
  }
}

function getOffsetForPosition(pos?: FiguralElement["position"]): [number, number] {
  switch (pos) {
    case "tl":
      return [18, 18];
    case "tr":
      return [62, 18];
    case "bl":
      return [18, 62];
    case "br":
      return [62, 62];
    case "center":
    default:
      return [40, 40];
  }
}

function renderDots(count: number) {
  if (count <= 0) return null;
  const positions: Record<number, [number, number][]> = {
    1: [[40, 68]],
    2: [[31, 68], [49, 68]],
    3: [[24, 68], [40, 68], [56, 68]],
  };
  const coords = positions[Math.min(3, count)] ?? positions[1];
  return coords.map(([cx, cy], idx) => (
    <circle key={idx} cx={cx} cy={cy} r={3.6} fill="currentColor" />
  ));
}

export function FiguralCellSvg({
  cell,
  size = 76,
  label,
}: {
  cell: FiguralCell;
  size?: number;
  label?: string;
}) {
  const rawId = useId();
  const patternId = `stripe-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      role="img"
      aria-label={label ?? "Diagram figural"}
      style={{ color: "var(--color-ink)", flex: "none" }}
    >
      <defs>
        <pattern
          id={patternId}
          width="6"
          height="6"
          patternTransform="rotate(45 0 0)"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" strokeWidth="2.5" />
        </pattern>
      </defs>
      <rect
        x="2"
        y="2"
        width="76"
        height="76"
        rx="6"
        fill="var(--color-surface)"
        stroke="var(--color-rule)"
        strokeWidth="2"
      />
      {cell.elements.map((el, idx) => {
        const [cx, cy] = getOffsetForPosition(el.position);
        const radius = 20 * (el.scale ?? 1);
        const fill =
          el.fill === "solid"
            ? "currentColor"
            : el.fill === "striped"
            ? `url(#${patternId})`
            : "none";

        return (
          <g key={idx}>
            <g transform={`translate(${cx} ${cy}) rotate(${el.rotation ?? 0})`}>
              {el.shape === "circle" ? (
                <circle
                  cx={0}
                  cy={0}
                  r={radius}
                  fill={fill}
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
              ) : (
                <path
                  d={renderShapePath(el.shape, radius)}
                  fill={fill}
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              )}

              {el.innerShape && (
                <g>
                  {el.innerShape === "circle" ? (
                    <circle
                      cx={0}
                      cy={0}
                      r={radius * 0.44}
                      fill="var(--color-surface)"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  ) : (
                    <path
                      d={renderShapePath(el.innerShape, radius * 0.48)}
                      fill="var(--color-surface)"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  )}
                </g>
              )}
            </g>
            {el.dots ? renderDots(el.dots) : null}
          </g>
        );
      })}
    </svg>
  );
}

export function FiguralPromptView({ spec }: { spec: FiguralSpec }) {
  if (spec.mode === "matrix") {
    return (
      <div className="figural-box" aria-label="Matriks gambar 3 kali 3">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, auto)",
            gap: "0.5rem",
          }}
        >
          {spec.cells.slice(0, 8).map((cell, idx) => (
            <FiguralCellSvg
              key={idx}
              cell={cell}
              size={72}
              label={`Sel matriks ${idx + 1}`}
            />
          ))}
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 6,
              border: "2px dashed var(--color-link)",
              display: "grid",
              placeItems: "center",
              fontWeight: 800,
              fontSize: "1.5rem",
              color: "var(--color-link)",
              background: "var(--color-tint)",
            }}
            aria-label="Sel yang dicari (tanda tanya)"
          >
            ?
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="figural-box" aria-label="Deretan atau analogi gambar">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        {spec.cells.map((cell, idx) => (
          <FiguralCellSvg
            key={idx}
            cell={cell}
            size={72}
            label={`Gambar ${idx + 1}`}
          />
        ))}
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 6,
            border: "2px dashed var(--color-link)",
            display: "grid",
            placeItems: "center",
            fontWeight: 800,
            fontSize: "1.5rem",
            color: "var(--color-link)",
            background: "var(--color-tint)",
          }}
          aria-label="Gambar yang dicari (tanda tanya)"
        >
          ?
        </div>
      </div>
    </div>
  );
}
