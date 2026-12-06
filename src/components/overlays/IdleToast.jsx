import { useEffect, useRef, useState } from 'react';
import { useSite } from '../../context/SiteContext.jsx';
import { cx } from '../../lib/fx.js';

const IDLE_MS = 12000;
const MESSAGE = 'Psst. Your ROAS called. It misses you.';

export default function IdleToast() {
  const { booking } = useSite();
  const [on, setOn] = useState(false);
  const bookingRef = useRef(booking);
  bookingRef.current = booking;

  useEffect(() => {
    let idle = null;
    let hide = null;
    let done = false;
    const reset = () => {
      if (done) return;
      clearTimeout(idle);
      idle = setTimeout(() => {
        if (bookingRef.current) return;
        done = true;
        setOn(true);
        hide = setTimeout(() => setOn(false), 4200);
      }, IDLE_MS);
    };
    const events = ['scroll', 'pointermove', 'keydown', 'touchstart'];
    events.forEach((ev) => window.addEventListener(ev, reset, { passive: true }));
    reset();
    return () => {
      events.forEach((ev) => window.removeEventListener(ev, reset));
      clearTimeout(idle);
      clearTimeout(hide);
    };
  }, []);

  return (
    <div
      role="status"
      className={cx(
        'fixed bottom-6 left-1/2 z-[60] max-w-[calc(100%-24px)] -translate-x-1/2 rounded-[14px] border border-line2 bg-ink px-[18px] py-3 font-hand text-[22px] font-semibold leading-tight text-lime transition-transform duration-500 ease-reveal',
        on ? 'translate-y-0' : 'translate-y-[160%]'
      )}
    >
      {MESSAGE}
    </div>
  );
}
