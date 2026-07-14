// Original flat-style decorative illustrations (brand palette), used above a
// handful of quiz questions and on the results page the same way the
// reference funnel pairs hero images with certain steps/sections.
export type IllustrationKey = 'restaurant' | 'on-scale' | 'at-mirror' | 'with-friends';

function PersonSilhouette({ cx, cy, r, color }: { cx: number; cy: number; r: number; color: string }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={r} fill={color} />
      <path d={`M${cx - r * 1.7} ${cy + r * 2.4}c0-${r * 1.7} ${r * 1.7} -${r * 2.6} ${r * 1.7}-${r * 2.6}s${r * 1.7} ${r * 0.9} ${r * 1.7} ${r * 2.6}`} fill={color} />
    </>
  );
}

export function Illustration({ name }: { name: IllustrationKey }) {
  if (name === 'restaurant') {
    return (
      <svg viewBox="0 0 320 160" className="mx-auto mb-4 h-auto w-full max-w-xs">
        <path
          d="M0 130C0 80 40 30 160 30S320 80 320 130 260 160 160 160 0 180 0 130Z"
          fill="var(--color-brand-light)"
        />
        {/* table */}
        <rect x="30" y="112" width="260" height="10" rx="3" fill="#0B7A5A" opacity="0.25" />
        {/* diner 1 */}
        <circle cx="90" cy="70" r="16" fill="#F4623A" />
        <path d="M62 112c0-18 12-30 28-30s28 12 28 30" fill="#F4623A" opacity="0.85" />
        {/* diner 2 */}
        <circle cx="160" cy="64" r="17" fill="#28A745" />
        <path d="M129 112c0-19 13-32 31-32s31 13 31 32" fill="#28A745" opacity="0.85" />
        {/* diner 3 */}
        <circle cx="232" cy="72" r="15" fill="#0C4D85" />
        <path d="M206 112c0-17 11-28 26-28s26 11 26 28" fill="#0C4D85" opacity="0.85" />
        {/* plates */}
        <circle cx="90" cy="115" r="9" fill="white" stroke="#28A745" strokeWidth="1.5" />
        <circle cx="160" cy="115" r="9" fill="white" stroke="#28A745" strokeWidth="1.5" />
        <circle cx="232" cy="115" r="9" fill="white" stroke="#28A745" strokeWidth="1.5" />
      </svg>
    );
  }

  if (name === 'on-scale') {
    return (
      <svg viewBox="0 0 120 140" className="mx-auto h-auto w-full max-w-[110px]">
        <ellipse cx="60" cy="70" rx="55" ry="55" fill="var(--color-brand-light)" />
        <PersonSilhouette cx={60} cy={55} r={14} color="#F4623A" />
        <rect x="30" y="100" width="60" height="18" rx="6" fill="#28A745" />
        <circle cx="60" cy="109" r="5" fill="white" />
      </svg>
    );
  }

  if (name === 'at-mirror') {
    return (
      <svg viewBox="0 0 120 140" className="mx-auto h-auto w-full max-w-[110px]">
        <ellipse cx="60" cy="70" rx="55" ry="55" fill="var(--color-brand-light)" />
        <ellipse cx="85" cy="70" rx="20" ry="38" fill="none" stroke="#0C4D85" strokeWidth="4" />
        <PersonSilhouette cx={45} cy={60} r={12} color="#F4623A" />
        <PersonSilhouette cx={86} cy={62} r={10} color="#28A745" />
      </svg>
    );
  }

  if (name === 'with-friends') {
    // Side figures drawn first (smaller, set back); the lead figure drawn
    // last so it reads clearly in front instead of all three merging
    // into one indistinct shape.
    return (
      <svg viewBox="0 0 120 140" className="mx-auto h-auto w-full max-w-[110px]">
        <ellipse cx="60" cy="70" rx="55" ry="55" fill="var(--color-brand-light)" />
        <PersonSilhouette cx={26} cy={64} r={9} color="#0C4D85" />
        <PersonSilhouette cx={94} cy={64} r={9} color="#28A745" />
        <PersonSilhouette cx={60} cy={50} r={13} color="#F4623A" />
      </svg>
    );
  }

  return null;
}
