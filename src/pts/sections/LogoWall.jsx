import { HERO_BRANDS, WALL_BRANDS } from '../assets/index.js';
import { RESULTS } from '../config/site.js';

const TICKER = RESULTS.flatMap((r) => (r.ticker || []).map((text) => ({ brand: r.brand, text })));

// 3. LOGO WALL
export default function LogoWall({ v }) {
  return (
    <>
      <section className="band mist">
        <div className="wrap">
          <div className="lbl">
            <span className="x">
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="num">03</span>
            <span>— Portfolio</span>
            <span className="rule" />
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '20px 40px',
              marginBottom: '44px',
            }}
          >
            <h2 className="h2 lit">
              {'Brands that sell on '}
              <span className="it">sites we built.</span>
            </h2>
            <p className="note" style={{ maxWidth: '320px' }}>
              <span className="pin">1</span>
              We'd show them all, but this page would need a second page.
            </p>
          </div>
          <div className="logos-hero rv">
            {HERO_BRANDS.map((b) => (
              <div className="lh" key={b.name}>
                <span className="tag">Hero brand</span>
                <div>
                  <img src={b.src} alt={b.name} className="logo-img logo-img-hero" />
                </div>
              </div>
            ))}
          </div>
          <div className="logos-sm rv">
            {WALL_BRANDS.map((b) => (
              <div className="ls" key={b.name}>
                <img src={b.src} alt={b.name} loading="lazy" className="logo-img" />
              </div>
            ))}
            <a className="ls empty" href="#book" data-track="book" data-section="logos">
              Your brand?
            </a>
          </div>
          {TICKER.length > 0 && (
            <div className="ticker" aria-label="Client results">
              <div className="ticker-track">
                {[...TICKER, ...TICKER].map((t, i) => (
                  <span className="ticker-item" key={i} aria-hidden={i >= TICKER.length || undefined}>
                    {t.brand} <b>{t.text}</b>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
