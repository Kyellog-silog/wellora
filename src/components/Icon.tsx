// Small original line-art icon set (not sourced from the reference funnel) for
// options that pair a label with a visual — wine-fill level, sweet/savory food,
// speed, and cost. All use currentColor so they inherit the option's text color.
export type IconKey =
  | 'wine-empty'
  | 'wine-half'
  | 'wine-full'
  | 'sweet'
  | 'no-sweet'
  | 'salty'
  | 'no-salty'
  | 'fast'
  | 'slow'
  | 'cheap'
  | 'expensive';

const GLASS_PATH = 'M8 2h8l-1.2 9.5a3 3 0 0 1-3 2.5h-.6a3 3 0 0 1-3-2.5L8 2z';

function WineGlass({ fill }: { fill: number }) {
  const clipY = 2 + (14 - 2) * (1 - fill);
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
      <path d={GLASS_PATH} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      {fill > 0 && (
        <clipPath id={`clip-${fill}`}>
          <path d={GLASS_PATH} />
        </clipPath>
      )}
      {fill > 0 && (
        <rect x="6" y={clipY} width="12" height="14" fill="currentColor" opacity="0.55" clipPath={`url(#clip-${fill})`} />
      )}
      <line x1="12" y1="16" x2="12" y2="21" stroke="currentColor" strokeWidth="1.5" />
      <line x1="8.5" y1="21.5" x2="15.5" y2="21.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function Icon({ name }: { name: IconKey }) {
  switch (name) {
    case 'wine-empty':
      return <WineGlass fill={0} />;
    case 'wine-half':
      return <WineGlass fill={0.5} />;
    case 'wine-full':
      return <WineGlass fill={1} />;
    case 'sweet':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-9 w-9">
          <path d="M6 11h12l-1.3 8.2a2 2 0 0 1-2 1.8H9.3a2 2 0 0 1-2-1.8L6 11z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M5 11c0-3 3-5 7-5s7 2 7 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="4.5" r="1.3" fill="currentColor" />
        </svg>
      );
    case 'no-sweet':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-9 w-9">
          <path d="M6 11h12l-1.3 8.2a2 2 0 0 1-2 1.8H9.3a2 2 0 0 1-2-1.8L6 11z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" opacity="0.5" />
          <path d="M5 11c0-3 3-5 7-5s7 2 7 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
          <line x1="4" y1="20" x2="20" y2="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'salty':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-9 w-9">
          <path
            d="M12 3c-2.5 2-3 3.5-1.5 5 1.5-1 2.5-1 3 0-2 1-2.5 2.5-1 4 1.2-1.2 2.5-1 3 .3-1.5 1.3-4.5 4-6.5 6.7-1-.7-1.7-1.5-1.5-2.7-2 .3-3-.5-2.7-2-2 0-2.7-1-2-2.7 1.3.2 2-.5 1.5-1.8-1.5.2-2.5-1-2-2.7C4.5 8.5 8 4.5 12 3z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'no-salty':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-9 w-9">
          <path
            d="M12 3c-2.5 2-3 3.5-1.5 5 1.5-1 2.5-1 3 0-2 1-2.5 2.5-1 4 1.2-1.2 2.5-1 3 .3-1.5 1.3-4.5 4-6.5 6.7-1-.7-1.7-1.5-1.5-2.7-2 .3-3-.5-2.7-2-2 0-2.7-1-2-2.7 1.3.2 2-.5 1.5-1.8-1.5.2-2.5-1-2-2.7C4.5 8.5 8 4.5 12 3z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
            opacity="0.5"
          />
          <line x1="4" y1="20" x2="20" y2="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'fast':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-9 w-9">
          <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="currentColor" fillOpacity="0.15" />
        </svg>
      );
    case 'slow':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-9 w-9">
          <path d="M7 3h10M7 21h10M8 3c0 5 2 6 4 8-2 2-4 3-4 8M16 3c0 5-2 6-4 8 2 2 4 3 4 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'cheap':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-9 w-9">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
          <text x="12" y="16" textAnchor="middle" fontSize="10" fill="currentColor" stroke="none">
            ¢
          </text>
        </svg>
      );
    case 'expensive':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-9 w-9">
          <rect x="3" y="7" width="18" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="12.5" r="3" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    default:
      return null;
  }
}
