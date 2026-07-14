// Original tear-off calendar illustration showing the projected goal date,
// including the reference funnel's handwritten-note detail (its own
// "Delicious Handrawn" Google Font, rotated, in its exact red).
export function CalendarIllustration({ date, note }: { date: Date; note: string }) {
  const month = date.toLocaleDateString('en-US', { month: 'long' }).toUpperCase();
  const day = date.getDate();
  const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <svg viewBox="0 0 140 160" className="mx-auto h-auto w-28">
      {/* spiral rings */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={20 + i * 20} cy="14" r="6" fill="none" stroke="#94a3b8" strokeWidth="3" />
      ))}
      {/* body */}
      <rect x="6" y="10" width="128" height="134" rx="4" fill="white" stroke="#cbd5e1" strokeWidth="2" />
      {/* header */}
      <rect x="6" y="20" width="128" height="30" fill="#28A745" />
      <text x="70" y="40" textAnchor="middle" fontSize="14" fontWeight="700" fill="white">
        {month}
      </text>
      <text x="70" y="80" textAnchor="middle" fontSize="12" fill="#475569">
        {weekday}
      </text>
      <text x="70" y="112" textAnchor="middle" fontSize="34" fontWeight="800" fill="#1f2937">
        {day}
      </text>
      <text
        x="70"
        y="135"
        textAnchor="middle"
        fontSize="13"
        fill="#D7263D"
        transform="rotate(-18 70 135)"
        style={{ fontFamily: "'Delicious Handrawn', cursive" }}
      >
        {note}
      </text>
    </svg>
  );
}
