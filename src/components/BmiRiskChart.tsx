// Original illustrative "health risk vs BMI" chart. The curve shape is a
// generic, universally-recognized U (risk rises at both low and high BMI) —
// not traced from the reference site's static image. Unlike the reference's
// fixed example markers, this one places a single marker at the *user's own*
// computed BMI.
const CURVE: [number, number][] = [
  [15, 1.5],
  [17, 1.25],
  [19, 1.08],
  [21, 1.0],
  [23, 1.05],
  [25, 1.2],
  [28, 1.55],
  [31, 2.0],
  [35, 2.45],
  [40, 2.85],
  [45, 3.1],
];

const X_MIN = 15;
const X_MAX = 45;
const Y_MIN = 1.0;
const Y_MAX = 3.0;

const W = 320;
const H = 220;
const PAD_L = 40;
const PAD_R = 16;
const PAD_T = 16;
const PAD_B = 28;
const PLOT_W = W - PAD_L - PAD_R;
const PLOT_H = H - PAD_T - PAD_B;

function xScale(bmi: number) {
  const clamped = Math.min(Math.max(bmi, X_MIN), X_MAX);
  return PAD_L + ((clamped - X_MIN) / (X_MAX - X_MIN)) * PLOT_W;
}

function yScale(risk: number) {
  const clamped = Math.min(Math.max(risk, Y_MIN), Y_MAX + 0.2);
  return PAD_T + PLOT_H - ((clamped - Y_MIN) / (Y_MAX - Y_MIN)) * PLOT_H;
}

function riskAt(bmi: number): number {
  const clamped = Math.min(Math.max(bmi, X_MIN), X_MAX);
  for (let i = 0; i < CURVE.length - 1; i++) {
    const [x1, y1] = CURVE[i];
    const [x2, y2] = CURVE[i + 1];
    if (clamped >= x1 && clamped <= x2) {
      const t = (clamped - x1) / (x2 - x1);
      return y1 + t * (y2 - y1);
    }
  }
  return CURVE[CURVE.length - 1][1];
}

// Smooth-ish path via quadratic segments through midpoints (no external deps).
function buildSmoothPath(points: [number, number][]): string {
  const pts = points.map(([bmi, risk]) => [xScale(bmi), yScale(risk)] as const);
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [cx, cy] = pts[i];
    const [nx, ny] = pts[i + 1];
    const mx = (cx + nx) / 2;
    const my = (cy + ny) / 2;
    d += ` Q ${cx} ${cy} ${mx} ${my}`;
  }
  const last = pts[pts.length - 1];
  d += ` T ${last[0]} ${last[1]}`;
  return d;
}

const X_TICKS = [15, 20, 25, 30, 35, 40, 45];
const Y_TICKS = [1.0, 1.5, 2.0, 2.5, 3.0];

export function BmiRiskChart({ bmi }: { bmi: number }) {
  const path = buildSmoothPath(CURVE);
  const markerX = xScale(bmi);
  const markerY = yScale(riskAt(bmi));
  const riskPct = Math.round((riskAt(bmi) - 1) * 100);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto w-full max-w-xs">
      <defs>
        <linearGradient id="bmi-risk-gradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#eab308" />
          <stop offset="20%" stopColor="#22c55e" />
          <stop offset="35%" stopColor="#22c55e" />
          <stop offset="55%" stopColor="#eab308" />
          <stop offset="75%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>

      {/* axes */}
      <line x1={PAD_L} y1={PAD_T} x2={PAD_L} y2={PAD_T + PLOT_H} stroke="#cbd5e1" strokeWidth="1" />
      <line
        x1={PAD_L}
        y1={PAD_T + PLOT_H}
        x2={PAD_L + PLOT_W}
        y2={PAD_T + PLOT_H}
        stroke="#cbd5e1"
        strokeWidth="1"
      />

      {Y_TICKS.map((t) => (
        <text key={t} x={PAD_L - 6} y={yScale(t) + 3} textAnchor="end" fontSize="9" fill="#64748b">
          {t.toFixed(1)}x
        </text>
      ))}
      <text x={PAD_L - 6} y={PAD_T + PLOT_H + 3} textAnchor="end" fontSize="9" fill="#64748b">
        RISK
      </text>

      {X_TICKS.map((t) => (
        <text key={t} x={xScale(t)} y={PAD_T + PLOT_H + 14} textAnchor="middle" fontSize="9" fill="#64748b">
          {t}
        </text>
      ))}
      <text x={PAD_L} y={PAD_T + PLOT_H + 14} textAnchor="middle" fontSize="9" fill="#64748b">
        BMI
      </text>

      <path d={path} fill="none" stroke="url(#bmi-risk-gradient)" strokeWidth="3" strokeLinecap="round" />

      {/* dynamic marker at the user's own BMI */}
      <line x1={markerX} y1={markerY} x2={markerX} y2={PAD_T + PLOT_H} stroke="#0F9D74" strokeWidth="1" strokeDasharray="2 2" />
      <circle cx={markerX} cy={markerY} r="5" fill="#0F9D74" stroke="white" strokeWidth="2" />
      <text
        x={Math.min(Math.max(markerX, PAD_L + 30), W - PAD_R - 30)}
        y={Math.max(markerY - 12, PAD_T + 10)}
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fill="#0F9D74"
      >
        You: {bmi.toFixed(1)} ({riskPct >= 0 ? '+' : ''}
        {riskPct}%)
      </text>
    </svg>
  );
}
