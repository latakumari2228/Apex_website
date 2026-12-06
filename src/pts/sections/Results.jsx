import { RESULTS, RESULTS_SESSIONS } from '../config/site.js';

// 10. RESULTS
export default function Results({ v }) {
  const R = RESULTS[v.resIdx] || RESULTS[0];
  if (!R) return null;
  const now = v.after ? R.after : R.before;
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
            <span className="num">10</span>
            <span>— Results</span>
            <span className="rule" />
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '20px 40px',
            }}
          >
            <h2 className="h2 lit">
              {"Don't take our word for it. "}
              <span className="it">Take our spreadsheet's.</span>
            </h2>
          </div>
          {RESULTS.length > 1 && (
            <div className="seg" role="tablist" aria-label="Case studies" style={{ margin: '40px 0 44px' }}>
              {v.resTabs.map((t, tIdx) => (
                <button key={tIdx} role="tab" className={t.cls} aria-selected={t.on} onClick={t.pick} data-track="tab">
                  {t.label}
                </button>
              ))}
            </div>
          )}
          <div className="res-grid" style={RESULTS.length > 1 ? undefined : { marginTop: '40px' }}>
            <div className="phone" aria-label={`${R.brand} website`}>
              <div className="shot" style={R.screenshot ? { padding: 0 } : undefined}>
                {R.screenshot ? (
                  <img src={R.screenshot} alt={`${R.brand} website`} style={{ display: 'block', width: '100%' }} />
                ) : (
                  <div
                    style={{
                      height: '100%',
                      minHeight: '400px',
                      display: 'grid',
                      placeItems: 'center',
                      color: '#98A1B8',
                      font: "500 13px 'Inter Tight', sans-serif",
                    }}
                  >
                    {R.brand}
                  </div>
                )}
              </div>
            </div>
            <div className="stack snap" style={{ gap: '24px' }}>
              <h3 className="h3" style={{ fontSize: 'clamp(24px, 2.6vw, 32px)', lineHeight: '1.15' }}>
                {R.brand}: {R.headline}
              </h3>
              <div className="seg" role="group" aria-label="Before or after" style={{ alignSelf: 'flex-start' }}>
                <button className={v.beforeCls} aria-pressed={v.before} onClick={v.showBefore}>
                  Before
                </button>
                <button className={v.afterCls} aria-pressed={v.after} onClick={v.showAfter}>
                  After
                </button>
              </div>
              <div className="tiles">
                <div className="tile">
                  <span className="v">{now.cr}</span>
                  <span className="k">Conversion rate</span>
                </div>
                <div className="tile">
                  <span className="v">{now.aov}</span>
                  <span className="k">Average order value</span>
                </div>
                <div className="tile">
                  <span className="v">{now.rpv}</span>
                  <span className="k">Revenue per visitor</span>
                </div>
              </div>
              <div className="stack" style={{ gap: '10px' }}>
                <span className="mono" style={{ fontSize: '13px', letterSpacing: '.06em', color: '#5B6275' }}>
                  WHAT WE DID
                </span>
                {R.changes.map((c) => (
                  <p key={c} style={{ display: 'flex', gap: '12px' }}>
                    <svg className="ck" viewBox="0 0 20 20" aria-hidden="true">
                      <circle cx="10" cy="10" r="9" fill="#255DC8" />
                      <path
                        d="M6 10.5l2.6 2.5L14 7.5"
                        fill="none"
                        stroke="#fff"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {c}
                  </p>
                ))}
              </div>
              {R.quote && (
                <blockquote style={{ margin: '8px 0 0', paddingLeft: '20px', borderLeft: '0' }}>
                  <p
                    style={{
                      fontFamily: "'Instrument Serif', serif",
                      fontStyle: 'italic',
                      fontSize: 'clamp(24px, 2.4vw, 30px)',
                      lineHeight: '1.25',
                      color: '#0B0D12',
                    }}
                  >
                    "{R.quote}"
                  </p>
                  <p className="muted" style={{ fontSize: '15px', marginTop: '8px' }}>
                    {R.founder}, {R.brand}
                  </p>
                </blockquote>
              )}
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '20px',
              marginTop: '56px',
              paddingTop: '24px',
              borderTop: '1px solid #E2E6F2',
            }}
          >
            <p className="mono" style={{ fontSize: '13px', color: '#5B6275' }}>
              {RESULTS_SESSIONS
                ? `Every number here is from ${RESULTS_SESSIONS}+ real sessions, measured in Shopify or GA4.`
                : 'Every number here is measured in Shopify or GA4.'}
            </p>
            <p className="note">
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
              The numbers are real. The modesty is not.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
