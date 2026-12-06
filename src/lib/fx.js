export function track(name, data = {}) {
  try {
    if (window.fbq) window.fbq('trackCustom', name, data);
    if (window.gtag) window.gtag('event', name, data);
    if (window.dataLayer) window.dataLayer.push({ event: name, ...data });
  } catch {}
}

export const cx = (...c) => c.filter(Boolean).join(' ');

export const reduceMotion = (() => {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
})();

export const smooth = (t) => t * t * (3 - 2 * t);
