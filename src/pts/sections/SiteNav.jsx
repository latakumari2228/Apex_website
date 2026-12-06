import { useEffect, useState } from 'react';
import { PAGES } from '../../config/navigation.js';

// Top bar of the Pages That Sell page: wordmark, links to the other pages, booking button,
// and a menu button on phones. The page list comes from src/config/navigation.js (shared with the home page).
export default function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav className="top" aria-label="Main">
      <a className="wm" href="#top">
        {'Pages That Sell '}
        <small>by</small>{' '}
        <span className="apex">
          <span className="xm">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
            </svg>
          </span>
          Apex
        </span>
      </a>
      <div className="nav-r">
        <ul className="nav-links">
          {PAGES.filter((p) => p.key !== 'pages-that-sell').map((p) => (
            <li key={p.key}>
              <a href={p.href}>{p.key === 'home' ? 'Apex home' : p.label}</a>
            </li>
          ))}
        </ul>
        <a className="btn2" href="#book" data-book="nav" data-track="book" data-section="nav">
          Book a call
        </a>
        <button
          type="button"
          className="nav-burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="pts-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            {open ? (
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
        <div id="pts-menu" className={open ? 'nav-menu on' : 'nav-menu'}>
          {PAGES.map((p) => (
            <a
              key={p.key}
              href={p.key === 'pages-that-sell' ? '#top' : p.href}
              aria-current={p.key === 'pages-that-sell' ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {p.key === 'home' ? 'Apex home' : p.label}
              <span aria-hidden="true">{p.key === 'pages-that-sell' ? '•' : '→'}</span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
