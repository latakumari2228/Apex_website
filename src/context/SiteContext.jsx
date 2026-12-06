import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { reduceMotion, track } from '../lib/fx.js';
import { SITE } from '../config/site.js';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    const onVis = () => {
      document.title = document.hidden ? SITE.awayTitle : SITE.title;
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    const onMsg = (e) => {
      if (e.data && e.data.event === 'calendly.event_scheduled') track('booked_call');
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const openBooking = useCallback((where) => {
    track('cta_click', { location: where });
    setBooking(true);
  }, []);
  const closeBooking = useCallback(() => setBooking(false), []);

  const value = { anim: !reduceMotion, booking, openBooking, closeBooking, track };
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside <SiteProvider>');
  return ctx;
}
