import SiteNav from './SiteNav.jsx';
import { SITE } from '../config/site.js';

// 1. HERO
export default function Hero({ v }) {
  return (
    <>
      <header id="top" className="band white grid-bg glow-t hero" style={{ paddingTop: '28px' }}>
        <div className="wrap">
          <SiteNav />
          <div
            className="rise"
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px', marginBottom: '36px' }}
          >
            <span
              className="mono"
              style={{ fontSize: '13px', letterSpacing: '.06em', textTransform: 'uppercase', color: '#5B6275' }}
            >
              Show this page at:
            </span>
            <div className="seg" role="group" aria-label="Show this page at">
              <button className={v.cheapBtnCls} aria-pressed={v.cheap} onClick={v.setCheap} data-track="price-switch">
                <span className="mono">₹15K</span>
              </button>
              <button
                className={v.premBtnCls}
                aria-pressed={v.premium}
                onClick={v.setPremium}
                data-track="price-switch"
              >
                <span className="mono">₹5L</span>
              </button>
            </div>
          </div>
          {v.cheap && (
            <>
              <div className="cheap">
                <div
                  className="cheap-row"
                  style={{ display: 'flex', gap: '28px', alignItems: 'center', justifyContent: 'center' }}
                >
                  <svg viewBox="0 0 100 100" width="110" height="110" role="img" aria-label="Clip-art star">
                    <path
                      d="M50 6l12 30 32 2-25 20 9 32-28-18-28 18 9-32L6 38l32-2z"
                      fill="#ffd700"
                      stroke="#000"
                      strokeWidth="3"
                    />
                    <circle cx="40" cy="48" r="4" />
                    <circle cx="60" cy="48" r="4" />
                    <path d="M38 60c6 8 18 8 24 0" fill="none" stroke="#000" strokeWidth="3" />
                  </svg>
                  <div style={{ flex: '1 1 420px', minWidth: '0', textAlign: 'center' }}>
                    <h1 className="cheap-h">Your product is premium. Your website didn't get the memo.</h1>
                    <p className="cheap-p">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. WELCOME TO OUR WEBSITE!!! We are a
                      leading provider of solutions.
                    </p>
                    <a className="cheap-btn" href="#book">
                      BUY NOW!!
                    </a>
                  </div>
                  <div className="cheap-photo">STOCK PHOTO</div>
                </div>
              </div>
              <p className="note" style={{ marginTop: '22px' }}>
                <svg viewBox="0 0 36 28" aria-hidden="true">
                  <path
                    d="M3 6c7-4 15-1 13 6-1.5 5-8 4-6-1 2.5-6 13-5 22 9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M27.5 15.5l4.5 4-5.8 1.6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                This is what ₹15K gets you. Please switch it back.
              </p>
            </>
          )}
          {v.premium && (
            <>
              <div className="snap">
                <p
                  className="mono rise"
                  style={{
                    fontSize: '13px',
                    letterSpacing: '.06em',
                    textTransform: 'uppercase',
                    color: '#255DC8',
                    marginBottom: '20px',
                  }}
                >
                  Pages That Sell · by Apex
                </p>
                <h1 className="h1 hero-h">
                  Your product is premium.
                  <span className="l2">
                    {'Your website '}
                    <span className="sel">
                      <span className="hl hl-hero">didn't get the memo.</span>
                      <span className="selbox" aria-hidden="true">
                        <i className="hd tl" />
                        <i className="hd tr" />
                        <i className="hd bl" />
                        <i className="hd br" />
                      </span>
                      <span className="cursor" aria-hidden="true">
                        <svg viewBox="0 0 20 22" width="20" height="22">
                          <path
                            d="M3 2l13.5 8.2-6.3 1.4L7.4 18z"
                            fill="#7C5CFF"
                            stroke="#fff"
                            strokeWidth="1.6"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="ctag">Apex · Designer</span>
                      </span>
                    </span>
                  </span>
                </h1>
                <p className="lede rise d1" style={{ maxWidth: '720px', marginTop: '32px' }}>
                  {'Websites and landing pages built by a performance marketing team that has spent '}
                  <span className="mono" style={{ color: '#0B0D12' }}>
                    ₹78 Cr+
                  </span>
                  {
                    " on ads, and watched exactly where customers click, stall and leave. So your site sells from day one, and looks like nobody else's."
                  }
                </p>
                <div
                  className="rise d2"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '20px 36px',
                    marginTop: '36px',
                  }}
                >
                  <a className="btn" href="#book" data-book="hero" data-track="book" data-section="hero">
                    {'Get my free website audit '}
                    <span className="arr" aria-hidden="true">
                      →
                    </span>
                  </a>
                  <p className="note" style={{ maxWidth: '400px' }}>
                    <svg viewBox="0 0 36 28" aria-hidden="true">
                      <path
                        d="M3 6c7-4 15-1 13 6-1.5 5-8 4-6-1 2.5-6 13-5 22 9"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M27.5 15.5l4.5 4-5.8 1.6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Worst case, you find out why your site isn't converting. Most agencies charge ₹2 lakh to not tell
                    you that.
                  </p>
                </div>
              </div>
            </>
          )}
          <div className="proof rise d3">
            <div className="pc">
              <span className="pn">7</span>
              <span className="pl">years</span>
            </div>
            <div className="pc">
              <span className="pn">₹78 Cr+</span>
              <span className="pl">ad spend</span>
            </div>
            <div className="pc">
              <span className="pn">{SITE.brands}</span>
              <span className="pl">D2C brands</span>
            </div>
            <div className="pc">
              <span className="pn">{SITE.websitesBuilt || '3–4 yrs'}</span>
              <span className="pl">
                {SITE.websitesBuilt ? 'websites built in-house' : 'building websites in-house'}
              </span>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
