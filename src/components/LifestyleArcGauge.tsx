// Semicircle "speedometer" gauge for the healthy-lifestyle score out of 10.
const CX = 60;
const CY = 60;
const R = 48;

function pointOnArc(fraction: number) {
  const angleDeg = 180 - fraction * 180;
  const angleRad = (angleDeg * Math.PI) / 180;
  return { x: CX + R * Math.cos(angleRad), y: CY - R * Math.sin(angleRad) };
}

export function LifestyleArcGauge({ score }: { score: number }) {
  const fraction = Math.min(Math.max(score / 10, 0), 1);
  const end = pointOnArc(fraction);
  const largeArc = fraction > 0.5 ? 1 : 0;

  return (
    <svg viewBox="0 0 120 70" className="mx-auto h-auto w-32">
      <path
        d={`M ${CX - R} ${CY} A ${R} ${R} 0 1 1 ${CX + R} ${CY}`}
        fill="none"
        stroke="#e5e7eb"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {fraction > 0 && (
        <path
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 ${largeArc} 1 ${end.x} ${end.y}`}
          fill="none"
          stroke="#dc2626"
          strokeWidth="10"
          strokeLinecap="round"
        />
      )}
      <text x={CX} y={CY - 4} textAnchor="middle" fontSize="20" fontWeight="700" fill="#1f2937">
        {score}/10
      </text>
    </svg>
  );
}
