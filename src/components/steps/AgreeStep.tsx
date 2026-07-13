interface Props {
  onSelect: (value: number) => void;
}

const RATING_ICONS = ['👎', '👎', '🤔', '👍', '👍'];

export function AgreeStep({ onSelect }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-center gap-2">
        {RATING_ICONS.map((icon, i) => {
          const value = i + 1;
          const faded = value === 2 || value === 4;
          return (
            <button
              key={value}
              onClick={() => onSelect(value)}
              aria-label={`Rate ${value} of 5`}
              className={`flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand bg-brand text-2xl text-white shadow-sm transition hover:scale-105 ${
                faded ? 'opacity-60' : ''
              }`}
            >
              {icon}
            </button>
          );
        })}
      </div>
      <div className="mt-1 flex justify-between text-xs text-muted">
        <span>Strongly disagree</span>
        <span>Strongly agree</span>
      </div>
    </div>
  );
}
