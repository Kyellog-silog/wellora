interface Props {
  onContinue: () => void;
}

export function InfoStep({ onContinue }: Props) {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-light text-3xl">
        💡
      </div>
      <button
        onClick={onContinue}
        className="w-full rounded-xl bg-brand px-5 py-4 font-semibold text-white shadow-sm transition hover:bg-brand-dark"
      >
        Continue
      </button>
    </div>
  );
}
