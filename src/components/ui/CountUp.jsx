import { useEffect, useRef, useState } from 'react';
import { reduceMotion } from '../../lib/fx.js';

export default function CountUp({ to, pre = '', suf = '', className, as: Tag = 'span' }) {
  const ref = useRef(null);
  const final = `${pre}${to}${suf}`;
  const [text, setText] = useState(final);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion || to < 10 || !('IntersectionObserver' in window)) return undefined;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const d = 1400;
        const step = (t) => {
          const p = Math.min(1, (t - t0) / d);
          const v = to * (1 - Math.pow(1 - p, 3));
          setText(p < 1 ? `${pre}${Math.round(v)}${suf}` : final);
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, pre, suf, final]);

  return (
    <Tag ref={ref} className={`num ${className || ''}`}>
      {text}
    </Tag>
  );
}
