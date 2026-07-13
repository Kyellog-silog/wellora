import { useState } from 'react';

interface Props {
  onSubmit: (name: string, email: string) => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LeadCaptureStep({ onSubmit }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);

  const nameValid = name.trim().length > 0;
  const emailValid = EMAIL_RE.test(email);

  function handleSubmit() {
    setTouched(true);
    if (nameValid && emailValid) onSubmit(name.trim(), email.trim());
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="text-left">
        <label className="mb-1 block text-sm font-medium text-ink/80">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border-2 border-brand/30 bg-white px-4 py-3 text-ink outline-none focus:border-brand"
        />
        {touched && !nameValid && <p className="mt-1 text-xs text-accent">Please enter your name</p>}
      </div>
      <div className="text-left">
        <label className="mb-1 block text-sm font-medium text-ink/80">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border-2 border-brand/30 bg-white px-4 py-3 text-ink outline-none focus:border-brand"
        />
        {touched && !emailValid && <p className="mt-1 text-xs text-accent">Please enter a valid email</p>}
      </div>
      <button
        onClick={handleSubmit}
        className="mt-2 w-full rounded-xl bg-brand px-5 py-4 font-semibold text-white shadow-sm transition hover:bg-brand-dark"
      >
        Create my plan
      </button>
    </div>
  );
}
