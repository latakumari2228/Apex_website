import { useEffect, useState } from 'react';
import { cx } from '../../lib/fx.js';
import Button from '../ui/Button.jsx';

export default function StickyCta() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const visible = new Set();
    const hero = document.getElementById('heroBtn');
    const update = () => {
      const heroGone = hero ? hero.getBoundingClientRect().bottom < 0 : true;
      setOn(heroGone && visible.size === 0);
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        update();
      },
      { threshold: 0.4 }
    );
    document.querySelectorAll('[data-book]').forEach((b) => {
      if (!b.closest('[data-overlay]')) io.observe(b);
    });
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', update);
    };
  }, []);

  return (
    <div
      data-overlay
      className={cx(
        'fixed bottom-3 left-3 right-3 z-40 hidden transition-transform duration-[400ms] ease-reveal mob:bottom-2.5 mob:left-2.5 mob:right-2.5 mob:block',
        on ? 'translate-y-0' : 'translate-y-[140%]'
      )}
    >
      <Button
        book
        where="sticky"
        tabIndex={on ? 0 : -1}
        className="w-full justify-center mob:!min-h-[52px] mob:!px-[18px] mob:!py-[13px] mob:!text-base mob:!shadow-[0_10px_30px_-8px_rgba(11,13,18,.55)]"
      >
        Book my free growth audit
      </Button>
    </div>
  );
}
