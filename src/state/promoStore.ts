import { create } from 'zustand';

const PROMO_KEY = 'wellora-spin-promo';
const VALID_MS = 15 * 60 * 1000; // matches the modal's "valid for 15 minutes only" claim

interface StoredPromo {
  pct: number;
  expiresAt: number;
}

function load(): StoredPromo | null {
  try {
    const raw = localStorage.getItem(PROMO_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredPromo;
    if (!parsed.pct || !parsed.expiresAt) return null;
    return parsed;
  } catch {
    return null;
  }
}

interface PromoState {
  promo: StoredPromo | null;
  win: (pct: number) => void;
}

// Holds whatever discount the spin wheel awarded, so it survives navigation
// from the quiz through to checkout (the modal itself is only mounted while
// its own screen is showing). `activePromoPct()` is the read side other
// modules should use — it re-checks the expiry every call instead of
// trusting a snapshot, since a checkout session can outlive the 15-minute
// window.
export const usePromoStore = create<PromoState>((set) => ({
  promo: load(),
  win: (pct) => {
    const promo: StoredPromo = { pct, expiresAt: Date.now() + VALID_MS };
    localStorage.setItem(PROMO_KEY, JSON.stringify(promo));
    set({ promo });
  },
}));

export function activePromoPct(): number {
  const promo = usePromoStore.getState().promo;
  if (!promo || promo.expiresAt < Date.now()) return 0;
  return promo.pct;
}
