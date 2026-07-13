// Original flat-style decorative illustrations (brand palette), used above a
// handful of quiz questions the same way the reference funnel pairs a single
// hero image with certain steps.
export type IllustrationKey = 'restaurant';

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
  return null;
}
