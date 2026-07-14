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
  | 'expensive'
  | 'scale'
  | 'checklist'
  | 'water-drop'
  | 'muscle'
  | 'no-pills'
  | 'coffee-cup'
  | 'heart-rate'
  | 'hand-heart';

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
    case 'scale':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
          <rect x="3" y="15" width="18" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="10" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <line x1="12" y1="10" x2="14" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'checklist':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
          <rect x="4" y="3" width="16" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7.5 8l1.3 1.3L11 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="13" y1="8" x2="17" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M7.5 13.5l1.3 1.3L11 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="13" y1="13.5" x2="17" y2="13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'water-drop':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
          <path
            d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'muscle':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
          <path
            d="M3 13c1.5-1.5 2-3 5-3 1.5 0 2 1 3 1s1.5-1 3-1c2.5 0 4 1.5 5.5 3.5.8 1 .3 2.3-1 2.2-.8 0-1-.7-1.5-1.2-.3 1.5-1 2.7-2.5 3.2-2 .7-4.5.5-6-1-1-1-1-2.5-1-3.7-.7.3-1.5.3-2 1-.6.8-1.8.7-2-.3-.2-.7 0-.7.5-.9z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'no-pills':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
          <rect x="8" y="2" width="8" height="19" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <line x1="8" y1="11" x2="16" y2="11" stroke="currentColor" strokeWidth="1.5" />
          <line x1="5" y1="20" x2="19" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'coffee-cup':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
          <path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M17 9h1.5a2.5 2.5 0 0 1 0 5H17" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 5.5c0-1 1-1 1-2M11 5.5c0-1 1-1 1-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'heart-rate':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
          <circle cx="10.5" cy="10.5" r="7.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6 10.5h2l1.2-3 1.6 5 1.2-2h2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="16" y1="16" x2="21" y2="21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'hand-heart':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
          <path d="M3 15c2-2 3-1 5 0l3 1.3c1 .4 2 .3 3-.1l5-2.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 15.5l3.3 1.5c1 .5 2.2.4 3.1-.3l4.1-3.1c.6-.5.6-1.4 0-1.8-.5-.4-1.2-.4-1.8 0l-3.2 2.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M14 6.5c0-1.2-1-2-2-2-.7 0-1.3.3-1.7.9-.4-.6-1-.9-1.7-.9-1 0-2 .8-2 2 0 1.8 2.2 3 3.7 4 1.5-1 3.7-2.2 3.7-4z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
}
