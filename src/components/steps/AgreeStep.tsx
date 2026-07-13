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
              className={`rounded-[10px] border border-brand bg-brand px-3.5 py-5 text-2xl text-white transition hover:bg-brand-dark ${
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
