import { useEffect, useRef, useState } from 'react';

// Exit-intent discount wheel, matching the reference funnel's behavior:
// triggers once per session when the mouse leaves via the top of the
// viewport, spins to a guaranteed outcome, then shows a claim CTA.
const SLICES = ['😢', '-50%', '-10%', '-20%', '-30%', '-5%', '😢', '-30%', '-10%', '-5%', '-20%', '-15%'];
const SLICE_DEG = 360 / SLICES.length;
const WIN_LABEL = '-50%';
const WIN_INDEX = SLICES.indexOf(WIN_LABEL);
// The pointer sits fixed at the top (0deg). A conic-gradient slice i spans
// [i*SLICE_DEG, (i+1)*SLICE_DEG) clockwise from the top in the wheel's own
// (unrotated) frame, so its center sits at i*SLICE_DEG + SLICE_DEG/2. To
// bring that center under the pointer, the wheel must rotate by
// (360 - center) degrees, plus full turns so the spin actually looks like
// it travels rather than just resetting back to its start position.
const WIN_SLICE_CENTER = WIN_INDEX * SLICE_DEG + SLICE_DEG / 2;
const FINAL_ROTATION = 5 * 360 + (360 - WIN_SLICE_CENTER);

export function SpinWheelModal() {
  const [open, setOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [won, setWon] = useState(false);
  const shownRef = useRef(false);

  useEffect(() => {
    function onMouseLeave(e: MouseEvent) {
      if (shownRef.current || e.clientY > 10) return;
      shownRef.current = true;
      setOpen(true);
    }
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    return () => document.documentElement.removeEventListener('mouseleave', onMouseLeave);
  }, []);

  function spin() {
    setSpinning(true);
    setTimeout(() => setWon(true), 5000);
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
                  transform: spinning ? `rotate(${FINAL_ROTATION}deg)` : 'rotate(0deg)',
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
              You’ve won a <strong className="text-brand">50% discount</strong> on a Wellora diet plan!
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
