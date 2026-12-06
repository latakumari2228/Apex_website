import { useEffect, useState } from 'react';
import { HEADER, PAGES } from '../config/navigation.js';
import { cx } from '../lib/fx.js';
import { HeroLogo } from './ui/ApexLogo.jsx';
import Button from './ui/Button.jsx';

// Links to the other pages. The home page itself is left out of the list here.
const LINKS = PAGES.filter((p) => p.key !== 'home');

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav
      aria-label="Apex"
      className="relative z-[20] mb-[70px] flex items-center gap-4 pt-[22px] mob:mb-11 mob:gap-2.5 mob:pt-4"
    >
      <a href={HEADER.logoHref} aria-label="Apex Consulting" className="flex items-baseline no-underline">
        <HeroLogo className="h-[38px] w-[92px] mob:h-8 mob:w-[78px]" />
      </a>

      {/* Desktop and tablet: links sit in the bar */}
      <ul className="m-0 ml-auto flex list-none items-center gap-1 p-0 mob:hidden">
        {LINKS.map((p) => (
          <li key={p.key}>
            <a
              href={p.href}
              className="inline-flex min-h-[44px] items-center rounded-full px-4 text-[15px] font-medium text-white/80 no-underline transition-colors hover:bg-white/10 hover:text-white"
            >
              {p.label}
            </a>
          </li>
        ))}
      </ul>

      <Button
        book
        where="header"
        className="hbtn !min-h-[44px] border border-white/[.18] !bg-white/[.08] !px-5 !py-[11px] !text-[15px] !shadow-none hover:!border-blue hover:!bg-blue mob:ml-auto mob:!min-h-[40px] mob:!px-3.5 mob:!py-[9px] mob:!text-sm"
      >
        {HEADER.cta}
      </Button>

      {/* Phones: a menu button opens the page links */}
      <button
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="page-menu"
        onClick={() => setOpen((v) => !v)}
        className="hidden h-10 w-10 flex-none cursor-pointer place-items-center rounded-full border border-white/[.18] bg-white/[.08] p-0 text-white mob:grid"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          {open ? (
            <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          ) : (
            <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          )}
        </svg>
      </button>

      <div
        id="page-menu"
        className={cx(
          'absolute right-0 top-[calc(100%+10px)] hidden w-[min(280px,calc(100vw-36px))] rounded-2xl border border-white/10 bg-ink-2 p-2 shadow-[0_24px_50px_-20px_rgba(0,0,0,.8)]',
          open && 'mob:block animate-fade-modal',
        )}
      >
        {PAGES.map((p) => (
          <a
            key={p.key}
            href={p.href}
            onClick={() => setOpen(false)}
            aria-current={p.key === 'home' ? 'page' : undefined}
            className={cx(
              'flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-medium no-underline',
              p.key === 'home' ? 'bg-white/[.06] text-lime' : 'text-white hover:bg-white/[.06]',
            )}
          >
            {p.label}
            <span aria-hidden="true" className="opacity-60">
              {p.key === 'home' ? '•' : '→'}
            </span>
          </a>
        ))}
      </div>
    </nav>
  );
}
