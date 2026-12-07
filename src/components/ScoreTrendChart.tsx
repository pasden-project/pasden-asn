import { AttemptResult } from "../types/cat";

export function ScoreTrendChart({ attempts }: { attempts: AttemptResult[] }) {
  const standardAttempts = [...attempts]
    .filter((a) => a.subtests.every((s) => s.questionCount > 0))
    .sort((a, b) => a.finishedAt - b.finishedAt)
    .slice(-12);

  if (standardAttempts.length < 2) {
    return (
      <div className="empty-state">
        <h3>Grafik perkembangan skor SKD belum terbentuk</h3>
        <p>
          Selesaikan minimal 2 kali simulasi lengkap (memuat TWK, TIU, dan TKP) untuk
          melihat tren perubahan skor Anda dari waktu ke waktu.
        </p>
      </div>
    );
  }

  const width = 640;
  const height = 240;
  const padLeft = 44;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 36;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const maxY = 550;
  const minY = 0;

  const toX = (idx: number) =>
    padLeft + (idx / (standardAttempts.length - 1)) * plotW;
  const toY = (val: number) =>
    padTop + plotH - ((Math.min(maxY, Math.max(minY, val)) - minY) / (maxY - minY)) * plotH;

  const points = standardAttempts.map((a, idx) => ({
    x: toX(idx),
    y: toY(a.projectedTotalScore),
    score: a.projectedTotalScore,
    passed: a.passed,
    label: `#${idx + 1}`,
  }));

  const polyline = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const thresholdY = toY(311);

  return (
    <div className="card">
      <div className="info-card__head">
        <h3 className="info-card__title">
          Bagaimana tren total skor proyeksi SKD Anda pada 12 percobaan terakhir?
        </h3>
        <span className="badge badge--info">Garis putus-putus = total 311</span>
      </div>

      <div className="table-scroll">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          style={{ width: "100%", minWidth: "24rem", height: "auto" }}
          role="img"
          aria-label="Grafik garis perkembangan skor total proyeksi SKD"
        >
          {[0, 150, 311, 450, 550].map((tick) => {
            const y = toY(tick);
            const isRef = tick === 311;
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke={isRef ? "var(--color-gold-2)" : "var(--color-rule)"}
                  strokeDasharray={isRef ? "5 4" : undefined}
                  strokeWidth={isRef ? 1.5 : 1}
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="11"
                  fill="var(--color-muted)"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          <line
            x1={padLeft}
            y1={thresholdY}
            x2={width - padRight}
            y2={thresholdY}
            stroke="var(--color-gold-2)"
            strokeDasharray="5 4"
            strokeWidth="1.5"
          />

          <polyline
            fill="none"
            stroke="var(--color-link)"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
            points={polyline}
          />

          {points.map((p, i) => (
            <g key={i}>
              <circle
                cx={p.x}
                cy={p.y}
                r="5.5"
                fill={p.passed ? "var(--color-pass)" : "var(--color-fail)"}
                stroke="var(--color-surface)"
                strokeWidth="2"
              />
              <text
                x={p.x}
                y={p.y - 10}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="var(--color-ink)"
              >
                {p.score}
              </text>
              <text
                x={p.x}
                y={height - 10}
                textAnchor="middle"
                fontSize="11"
                fill="var(--color-muted)"
              >
                {p.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
