import { useEffect, useRef, useState } from 'react';
import { reduceMotion } from '../lib/fx.js';

// once: true (default) flips to true the first time the element is seen and stays there (used for reveals).
// once: false keeps tracking, so it goes back to false when the element leaves the screen (used to pause video).
export function useInView({ threshold = 0.18, rootMargin = '0px 0px -6% 0px', once = true } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(once ? reduceMotion : false);

  useEffect(() => {
    if (once && inView) return undefined;
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.some((e) => e.isIntersecting);
        if (once) {
          if (hit) {
            setInView(true);
            io.disconnect();
          }
        } else {
          setInView(hit);
        }
      },
      { threshold, rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, once && inView, threshold, rootMargin]);

  return [ref, inView];
}
