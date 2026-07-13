interface Props {
  onBack?: () => void;
}

export function Header({ onBack }: Props) {
  return (
    <header className="relative flex items-center justify-center bg-white px-4 py-2 shadow-sm">
      <div className="absolute left-4 flex h-[30px] w-[43px] items-center justify-center">
        {onBack && (
          <button
            onClick={onBack}
            aria-label="Go back"
            className="flex h-full w-full items-center justify-center rounded border border-black/10 text-xl leading-5 text-black/50 hover:bg-black/5"
          >
            ←
          </button>
        )}
      </div>
      <div className="flex items-center gap-1.5 py-2 text-2xl font-extrabold tracking-tight text-ink">
        wellora
        <span className="mb-2 h-1.5 w-1.5 rounded-full bg-brand" />
      </div>
    </header>
  );
}
