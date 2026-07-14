import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { usePromoStore } from '../state/promoStore';

// Exit-intent discount wheel, matching the reference funnel's behavior:
// triggers once per session when the mouse leaves via the top of the
// viewport, spins to a guaranteed outcome, then shows a claim CTA. Only
// armed on the results page — that's "the end" of the funnel, where a
// visitor who's about to leave without picking a plan is worth catching.
// It must never fire mid-quiz, before there's even a plan to discount.
//
// The big slices (-50%/-30%/-20%) and the sad-face slices are bait — real,
// visible on the wheel to make spinning worth it — but the actual outcome
// is capped at -15% and weighted so -5% is by far the most common result.
// Only the discount actually offered ever gets treated as a winning index.
const SLICES = ['😢', '-50%', '-10%', '-20%', '-30%', '-5%', '😢', '-30%', '-10%', '-5%', '-20%', '-15%'];
const SLICE_DEG = 360 / SLICES.length;

// index -> relative weight, restricted to -5%/-10%/-15% slices only.
const WIN_WEIGHTS: Record<number, number> = { 5: 5, 9: 5, 2: 3, 8: 3, 11: 2 };
const WEIGHTED_INDICES = Object.entries(WIN_WEIGHTS).flatMap(([index, weight]) =>
  Array(weight).fill(Number(index))
);

function pickWinIndex(): number {
  return WEIGHTED_INDICES[Math.floor(Math.random() * WEIGHTED_INDICES.length)];
}

// The pointer sits fixed at the top (0deg). A conic-gradient slice i spans
// [i*SLICE_DEG, (i+1)*SLICE_DEG) clockwise from the top in the wheel's own
// (unrotated) frame, so its center sits at i*SLICE_DEG + SLICE_DEG/2. To
// bring that center under the pointer, the wheel must rotate by
// (360 - center) degrees, plus full turns so the spin actually looks like
// it travels rather than just resetting back to its start position. A
// small random jitter (well inside the slice's half-width) keeps every spin
// from looking identical without ever crossing into a neighboring slice.
function rotationFor(index: number): number {
  const center = index * SLICE_DEG + SLICE_DEG / 2;
  const jitter = (Math.random() - 0.5) * (SLICE_DEG - 6);
  return 5 * 360 + (360 - center) + jitter;
}

export function SpinWheelModal() {
  const [open, setOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [won, setWon] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [wonLabel, setWonLabel] = useState('');
  const shownRef = useRef(false);
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname !== '/results') return;

    function onMouseLeave(e: MouseEvent) {
      if (shownRef.current || e.clientY > 10) return;
      shownRef.current = true;
      setOpen(true);
    }
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    return () => document.documentElement.removeEventListener('mouseleave', onMouseLeave);
  }, [pathname]);

  function spin() {
    const index = pickWinIndex();
    const label = SLICES[index];
    setWonLabel(label);
    setRotation(rotationFor(index));
    setSpinning(true);
    setTimeout(() => {
      setWon(true);
      usePromoStore.getState().win(Number(label.replace(/[^0-9]/g, '')));
    }, 5000);
  }

  function close() {
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="relative w-full max-w-sm rounded-xl bg-white p-6 text-center shadow-lg">
        <button
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-2 text-2xl leading-none text-muted-light hover:text-ink"
        >
          ×
        </button>

        {!won ? (
          <>
            <h3 className="mb-2 text-lg font-bold text-ink">Wait!</h3>
            <p className="mb-1 font-semibold text-ink">Don’t miss your chance at a healthier shape!</p>
            <p className="mb-4 text-sm text-muted">
              Spin the wheel for an <strong>extra discount</strong> on your Wellora plan!
            </p>

            <div className="relative mx-auto mb-4 h-[220px] w-[220px]">
              <div
                className="h-full w-full rounded-full border-4 border-white shadow-md"
                style={{
                  background: `conic-gradient(${SLICES.map(
                    (_, i) => `${i % 2 === 0 ? 'var(--color-brand)' : 'var(--color-navy)'} ${i * SLICE_DEG}deg ${(i + 1) * SLICE_DEG}deg`
                  ).join(', ')})`,
                  transform: spinning ? `rotate(${rotation}deg)` : 'rotate(0deg)',
                  transitionProperty: 'transform',
                  transitionDuration: spinning ? '5s' : '0s',
                  transitionTimingFunction: 'cubic-bezier(0.44, -0.2, 0, 1.1)',
                }}
              >
                {SLICES.map((label, i) => {
                  const angle = i * SLICE_DEG + SLICE_DEG / 2;
                  return (
                    <span
                      key={i}
                      // Fixed width + negative margins center the span on the
                      // anchor point *before* the rotate/translate below runs,
                      // so the rotate-out-rotate-back only has to handle
                      // orientation, not also recentering the box. Without
                      // this, longer labels ("-20%", "-30%") drift off-center
                      // and their trailing characters land outside the wheel,
                      // over the white modal background, where white text is
                      // invisible — reading as "cut off".
                      className="absolute left-1/2 top-1/2 -ml-5 -mt-2 w-10 text-center text-xs font-bold text-white"
                      style={{ transform: `rotate(${angle}deg) translate(0, -85px) rotate(${-angle}deg)` }}
                    >
                      {label}
                    </span>
                  );
                })}
              </div>
              <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-lg shadow">
                🎯
              </div>
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 text-2xl leading-none text-ink">▼</div>
            </div>

            <button
              onClick={spin}
              disabled={spinning}
              className="w-full rounded border border-brand bg-brand px-3 py-2 text-base font-semibold text-white transition hover:bg-brand-dark disabled:opacity-60"
            >
              {spinning ? 'Spinning…' : 'Spin the wheel'}
            </button>
          </>
        ) : (
          <>
            <h3 className="mb-3 text-xl font-bold text-ink">Congratulations!</h3>
            <p className="mb-4 text-ink">
              You’ve won an extra <strong className="text-brand">{wonLabel.replace('-', '')} discount</strong> on
              your Wellora plan!
            </p>
            <button
              onClick={close}
              className="mb-3 w-full rounded border border-brand bg-brand px-3 py-2 text-base font-semibold text-white transition hover:bg-brand-dark"
            >
              Claim my discount
            </button>
            <p className="text-xs text-muted">Discount valid for 15 minutes only!</p>
          </>
        )}
      </div>
    </div>
  );
}
