import { useState } from 'react';

export interface NumbersValue {
  age: number;
  height: number;
  weight: number;
  targetWeight: number;
}

interface Props {
  onContinue: (values: NumbersValue) => void;
}

const fields = [
  { key: 'age', label: 'Age', unit: 'years', min: 15, max: 99 },
  { key: 'height', label: 'Height (cm)', unit: 'cm', min: 120, max: 250 },
  { key: 'weight', label: 'Weight (kg)', unit: 'kg', min: 30, max: 200 },
  { key: 'targetWeight', label: 'Target weight (kg)', unit: 'kg', min: 30, max: 200 },
] as const;

export function NumbersStep({ onContinue }: Props) {
  const [values, setValues] = useState<Record<string, string>>({});

  const isValid = fields.every((f) => {
    const v = Number(values[f.key]);
    return values[f.key] && v >= f.min && v <= f.max;
  });

  return (
    <div className="flex flex-col gap-4">
      {fields.map((f) => (
        <div key={f.key} className="text-left">
          <label className="mb-1 block text-sm font-medium text-ink/80">{f.label}</label>
          <input
            type="number"
            inputMode="numeric"
            placeholder={f.unit}
            value={values[f.key] ?? ''}
            onChange={(e) => setValues((prev) => ({ ...prev, [f.key]: e.target.value }))}
            className="w-full rounded border border-brand/40 bg-white px-3 py-1.5 text-base text-ink outline-none focus:border-brand"
          />
        </div>
      ))}
      <button
        disabled={!isValid}
        onClick={() =>
          onContinue({
            age: Number(values.age),
            height: Number(values.height),
            weight: Number(values.weight),
            targetWeight: Number(values.targetWeight),
          })
        }
        className="mt-2 w-full rounded-[5px] border border-brand bg-brand px-4 py-2 text-xl font-normal leading-[30px] text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
      >
        Continue
      </button>
    </div>
  );
}
