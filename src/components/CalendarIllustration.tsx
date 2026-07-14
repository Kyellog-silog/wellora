// Original tear-off calendar illustration showing the projected goal date.
export function CalendarIllustration({ date }: { date: Date }) {
  const month = date.toLocaleDateString('en-US', { month: 'long' }).toUpperCase();
  const day = date.getDate();
  const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <svg viewBox="0 0 140 150" className="mx-auto h-auto w-28">
      {/* spiral rings */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={20 + i * 20} cy="14" r="6" fill="none" stroke="#94a3b8" strokeWidth="3" />
      ))}
      {/* body */}
      <rect x="6" y="10" width="128" height="134" rx="4" fill="white" stroke="#cbd5e1" strokeWidth="2" />
      {/* header */}
      <rect x="6" y="20" width="128" height="30" fill="#0F9D74" />
      <text x="70" y="40" textAnchor="middle" fontSize="14" fontWeight="700" fill="white">
        {month}
      </text>
      <text x="70" y="95" textAnchor="middle" fontSize="12" fill="#475569">
        {weekday}
      </text>
      <text x="70" y="130" textAnchor="middle" fontSize="42" fontWeight="800" fill="#1f2937">
        {day}
      </text>
    </svg>
  );
}
