import { useEffect, useRef } from 'react';
import { CALENDAR_URL, SITE } from '../../config/site.js';
import { useSite } from '../../context/SiteContext.jsx';
import { toCalendarEmbed } from '../../lib/links.js';
import { ApexLogo } from '../ui/ApexLogo.jsx';
import Button, { Cta } from '../ui/Button.jsx';

const EMBED = toCalendarEmbed(CALENDAR_URL);

export default function BookingModal() {
  const { booking, closeBooking, track } = useSite();
  const closeBtn = useRef(null);

  useEffect(() => {
    if (!booking) return undefined;
    const lastFocus = document.activeElement;
    closeBtn.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') closeBooking();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };
  }, [booking, closeBooking]);

  if (!booking) return null;

  return (
    <div
      data-overlay
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
      onClick={(e) => e.target === e.currentTarget && closeBooking()}
      className="fixed inset-0 z-[100] flex animate-fade-modal items-center justify-center bg-[rgba(5,7,12,.7)] p-[18px] backdrop-blur-sm"
    >
      <div
        className={`relative max-h-[calc(100vh-36px)] w-full overflow-y-auto rounded-3xl bg-white p-8 text-ink ${EMBED ? 'max-w-[760px]' : 'max-w-[560px]'}`}
      >
        <button
          ref={closeBtn}
          type="button"
          aria-label="Close"
          onClick={closeBooking}
          className="absolute right-3.5 top-3.5 h-11 w-11 cursor-pointer rounded-full border-0 bg-mist text-[22px]"
        >
          ×
        </button>
        <ApexLogo color="#1C5DC9" x="#000" label="Apex" className="mb-3.5 h-10 w-24" />
        <h3 id="booking-title" className="text-[26px]">
          Book your free growth audit
        </h3>
        <p className="mt-2.5 text-slate">
          30 minutes with {SITE.founder}. You'll leave with the 3 things we'd fix first.
        </p>
        {EMBED && (
          <iframe
            src={EMBED}
            title="Book a call with Apex Consulting"
            className="mt-5 h-[600px] w-full rounded-2xl border border-line mob:h-[520px]"
          />
        )}
        {!CALENDAR_URL && import.meta.env.DEV && (
          <div className="mt-5 rounded-2xl border border-dashed border-rule bg-mist p-[22px] text-[15px] text-slate">
            Dev note (hidden on the live site): set <b>CALENDAR_URL</b> in <b>src/config/site.js</b>.
          </div>
        )}
        <Cta className="!mt-5">
          <Button
            href={CALENDAR_URL || '#'}
            target={CALENDAR_URL ? '_blank' : undefined}
            rel="noopener noreferrer"
            onClick={(e) => {
              if (!CALENDAR_URL) e.preventDefault();
              else track('calendar_open');
            }}
          >
            Open the calendar
          </Button>
        </Cta>
      </div>
    </div>
  );
}
