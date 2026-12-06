import { SITE } from '../config/site.js';

// 9. PROCESS
export default function Process({ v }) {
  return (
    <>
      <section id="process" className="band ink glow-b">
        <div className="wrap">
          <div className="lbl">
            <span className="x">
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="num">09</span>
            <span>— Process</span>
            <span className="rule" />
          </div>
          <h2 className="h2 lit" style={{ maxWidth: '14em' }}>
            {'How we build it. '}
            <span className="it">It's not "send us your logo".</span>
          </h2>
          <div className="proc">
            <div className="proc-frame">
              <div className="bf">
                <div className="bf-bar">
                  <span className="bf-dot" />
                  <span className="bf-dot" />
                  <span className="bf-dot" />
                  <span className="bf-url">samplebrand.com</span>
                </div>
                <div className="stage">
                  {v.f0 && (
                    <>
                      <div
                        className="snap"
                        style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '14px' }}
                      >
                        <div
                          style={{
                            background: '#C6FF3D',
                            color: '#0B0D12',
                            borderRadius: '10px',
                            padding: '14px',
                            transform: 'rotate(-1.5deg)',
                            fontFamily: "'Caveat', cursive",
                            fontWeight: '600',
                            fontSize: '20px',
                            lineHeight: '1.15',
                          }}
                        >
                          Customers ask about sizing before they buy
                        </div>
                        <div
                          style={{
                            background: '#F8F9FF',
                            color: '#0B0D12',
                            borderRadius: '10px',
                            padding: '14px',
                            transform: 'rotate(1.2deg)',
                            fontFamily: "'Caveat', cursive",
                            fontWeight: '600',
                            fontSize: '20px',
                            lineHeight: '1.15',
                          }}
                        >
                          Most ad traffic lands on phones
                        </div>
                        <div
                          style={{
                            background: '#F8F9FF',
                            color: '#0B0D12',
                            borderRadius: '10px',
                            padding: '14px',
                            transform: 'rotate(.8deg)',
                            fontFamily: "'Caveat', cursive",
                            fontWeight: '600',
                            fontSize: '20px',
                            lineHeight: '1.15',
                          }}
                        >
                          Competitors all use the same theme
                        </div>
                        <div
                          style={{
                            background: '#8FB0FF',
                            color: '#0B0D12',
                            borderRadius: '10px',
                            padding: '14px',
                            transform: 'rotate(-1deg)',
                            fontFamily: "'Caveat', cursive",
                            fontWeight: '600',
                            fontSize: '20px',
                            lineHeight: '1.15',
                          }}
                        >
                          Best ad hook: the before/after
                        </div>
                        <span className="mono" style={{ gridColumn: '1 / -1', fontSize: '12px', color: '#98A1B8' }}>
                          01 · RESEARCH NOTES (SAMPLE)
                        </span>
                      </div>
                    </>
                  )}
                  {v.f1 && (
                    <>
                      <div
                        className="snap"
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '18px',
                          height: '100%',
                          justifyContent: 'center',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px',
                            font: "600 13px 'JetBrains Mono', monospace",
                          }}
                        >
                          <span
                            style={{
                              border: '1px solid rgba(255,255,255,.2)',
                              borderRadius: '10px',
                              padding: '12px 14px',
                            }}
                          >
                            Land
                          </span>
                          <span style={{ color: '#8FB0FF' }}>→</span>
                          <span
                            style={{
                              border: '1px solid rgba(255,255,255,.2)',
                              borderRadius: '10px',
                              padding: '12px 14px',
                            }}
                          >
                            Product
                          </span>
                          <span style={{ color: '#8FB0FF' }}>→</span>
                          <span
                            style={{
                              border: '1px solid #C6FF3D',
                              color: '#C6FF3D',
                              borderRadius: '10px',
                              padding: '12px 14px',
                            }}
                          >
                            Shipping ?
                          </span>
                          <span style={{ color: '#8FB0FF' }}>→</span>
                          <span style={{ background: '#255DC8', borderRadius: '10px', padding: '12px 14px' }}>Pay</span>
                        </div>
                        <p className="note" style={{ color: '#C6FF3D', alignSelf: 'center' }}>
                          people hesitate here. Fix it.
                        </p>
                        <span className="mono" style={{ fontSize: '12px', color: '#98A1B8' }}>
                          02 · BEHAVIOUR MAP
                        </span>
                      </div>
                    </>
                  )}
                  {v.f2 && (
                    <>
                      <div className="snap" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div
                          style={{
                            height: '26px',
                            width: '40%',
                            border: '1.5px dashed rgba(255,255,255,.3)',
                            borderRadius: '6px',
                          }}
                        />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                          <div
                            style={{
                              height: '150px',
                              border: '1.5px dashed rgba(255,255,255,.3)',
                              borderRadius: '10px',
                            }}
                          />
                          <div className="stack" style={{ gap: '10px' }}>
                            <div
                              style={{
                                height: '18px',
                                border: '1.5px dashed rgba(255,255,255,.3)',
                                borderRadius: '6px',
                              }}
                            />
                            <div
                              style={{
                                height: '18px',
                                width: '70%',
                                border: '1.5px dashed rgba(255,255,255,.3)',
                                borderRadius: '6px',
                              }}
                            />
                            <div
                              style={{
                                height: '40px',
                                width: '50%',
                                border: '1.5px dashed rgba(255,255,255,.3)',
                                borderRadius: '999px',
                                marginTop: '30px',
                              }}
                            />
                          </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '12px' }}>
                          <div
                            style={{
                              height: '70px',
                              border: '1.5px dashed rgba(255,255,255,.3)',
                              borderRadius: '10px',
                            }}
                          />
                          <div
                            style={{
                              height: '70px',
                              border: '1.5px dashed rgba(255,255,255,.3)',
                              borderRadius: '10px',
                            }}
                          />
                          <div
                            style={{
                              height: '70px',
                              border: '1.5px dashed rgba(255,255,255,.3)',
                              borderRadius: '10px',
                            }}
                          />
                        </div>
                        <span className="mono" style={{ fontSize: '12px', color: '#98A1B8' }}>
                          03 · BLUEPRINT (WALLS BEFORE PAINT)
                        </span>
                      </div>
                    </>
                  )}
                  {v.f3 && (
                    <>
                      <div className="snap" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontWeight: '700',
                            fontSize: '14px',
                          }}
                        >
                          <span>SAMPLEBRAND</span>
                          <span style={{ color: '#98A1B8', fontWeight: '500', fontSize: '12px' }}>
                            Shop · Story · Cart
                          </span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                          <div
                            style={{
                              height: '150px',
                              borderRadius: '12px',
                              background: 'linear-gradient(160deg, #2F6BE0, #14306E)',
                            }}
                          />
                          <div className="stack" style={{ gap: '8px' }}>
                            <span
                              style={{
                                fontSize: '20px',
                                fontWeight: '600',
                                letterSpacing: '-.02em',
                                lineHeight: '1.1',
                              }}
                            >
                              {'Made to look '}
                              <span
                                style={{
                                  fontFamily: "'Instrument Serif', serif",
                                  fontStyle: 'italic',
                                  fontWeight: '400',
                                  color: '#8FB0FF',
                                }}
                              >
                                expensive.
                              </span>
                            </span>
                            <span style={{ color: '#98A1B8', fontSize: '12px' }}>Your brand, fully dressed.</span>
                            <span
                              style={{
                                alignSelf: 'flex-start',
                                background: '#255DC8',
                                borderRadius: '999px',
                                padding: '9px 16px',
                                fontSize: '12px',
                                fontWeight: '600',
                                marginTop: '10px',
                              }}
                            >
                              Shop now
                            </span>
                          </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '12px' }}>
                          <div style={{ height: '70px', borderRadius: '10px', background: '#C6FF3D' }} />
                          <div style={{ height: '70px', borderRadius: '10px', background: '#8FB0FF' }} />
                          <div style={{ height: '70px', borderRadius: '10px', background: '#F8F9FF' }} />
                        </div>
                        <span className="mono" style={{ fontSize: '12px', color: '#98A1B8' }}>
                          04 · DESIGN
                        </span>
                      </div>
                    </>
                  )}
                  {v.f4 && (
                    <>
                      <div
                        className="snap"
                        style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '16px', height: '100%' }}
                      >
                        <div
                          style={{
                            background: '#0B0D12',
                            borderRadius: '12px',
                            padding: '16px',
                            font: "500 12px/1.8 'JetBrains Mono', monospace",
                            color: '#98A1B8',
                          }}
                        >
                          <span style={{ color: '#8FB0FF' }}>{'<section'}</span>
                          {' class="hero"'}
                          <span style={{ color: '#8FB0FF' }}>{'>'}</span>
                          <br /> <span style={{ color: '#8FB0FF' }}>{'<h1>'}</span>
                          Made to look expensive
                          <span style={{ color: '#8FB0FF' }}>{'</h1>'}</span>
                          <br /> <span style={{ color: '#8FB0FF' }}>{'<a'}</span>
                          {' data-event="add_to_cart"'}
                          <span style={{ color: '#8FB0FF' }}>{'>'}</span>
                          <br />
                          <span style={{ color: '#C6FF3D' }}>// Meta Pixel ✓ GA4 ✓</span>
                          <br />
                          <span style={{ color: '#C6FF3D' }}>// mobile-first ✓</span>
                        </div>
                        <div style={{ display: 'grid', placeItems: 'center', textAlign: 'center' }}>
                          <div
                            style={{
                              width: '132px',
                              height: '132px',
                              borderRadius: '50%',
                              border: '8px solid #C6FF3D',
                              display: 'grid',
                              placeItems: 'center',
                              font: "600 44px 'JetBrains Mono', monospace",
                            }}
                          >
                            98
                          </div>
                          <span className="mono" style={{ fontSize: '12px', color: '#98A1B8', marginTop: '10px' }}>
                            SPEED SCORE (TARGET)
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                  {v.f5 && (
                    <>
                      <div className="snap" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontWeight: '700',
                            fontSize: '14px',
                          }}
                        >
                          <span>SAMPLEBRAND</span>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '8px',
                              font: "500 12px 'JetBrains Mono', monospace",
                              color: '#C6FF3D',
                              border: '1px solid rgba(198,255,61,.35)',
                              borderRadius: '999px',
                              padding: '5px 11px',
                            }}
                          >
                            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#C6FF3D' }} />
                            Live · visitors online
                          </span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                          <div
                            style={{
                              height: '150px',
                              borderRadius: '12px',
                              background: 'linear-gradient(160deg, #2F6BE0, #14306E)',
                            }}
                          />
                          <div className="stack" style={{ gap: '8px' }}>
                            <span
                              style={{
                                fontSize: '20px',
                                fontWeight: '600',
                                letterSpacing: '-.02em',
                                lineHeight: '1.1',
                              }}
                            >
                              {'Made to look '}
                              <span
                                style={{
                                  fontFamily: "'Instrument Serif', serif",
                                  fontStyle: 'italic',
                                  fontWeight: '400',
                                  color: '#8FB0FF',
                                }}
                              >
                                expensive.
                              </span>
                            </span>
                            <span style={{ color: '#98A1B8', fontSize: '12px' }}>Live, tracked, watched.</span>
                            <span
                              style={{
                                alignSelf: 'flex-start',
                                background: '#255DC8',
                                borderRadius: '999px',
                                padding: '9px 16px',
                                fontSize: '12px',
                                fontWeight: '600',
                                marginTop: '10px',
                              }}
                            >
                              Shop now
                            </span>
                          </div>
                        </div>
                        <svg viewBox="0 0 300 60" width="100%" height="60" aria-hidden="true">
                          <path
                            d="M0 50 L30 44 L60 46 L90 36 L120 38 L150 28 L180 30 L210 20 L240 22 L270 12 L300 8"
                            fill="none"
                            stroke="#C6FF3D"
                            strokeWidth="2"
                          />
                        </svg>
                        <span className="mono" style={{ fontSize: '12px', color: '#98A1B8' }}>
                          06 · LAUNCH AND WATCH (SAMPLE)
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="steps">
              <div className="steps-line">
                <div className="steps-fill" style={{ transform: `scaleY(${v.lineScale})` }} />
              </div>
              <div id="step-0" className={v.st0}>
                <span className="step-dot">1</span>
                <h3 className="h3">The deep dive.</h3>
                <p style={{ color: '#C9CEDB', marginTop: '8px' }}>
                  We study your brand, your customers, your competitors and your numbers. If you run ads, we look at
                  those too.
                </p>
                <p className="note" style={{ marginTop: '12px' }}>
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
                  Yes, homework. We actually do it.
                </p>
              </div>
              <div id="step-1" className={v.st1}>
                <span className="step-dot">2</span>
                <h3 className="h3">The behaviour map.</h3>
                <p style={{ color: '#C9CEDB', marginTop: '8px' }}>
                  We map how a customer moves through your site: where they land, what they need to see, and what makes
                  them hesitate.
                </p>
              </div>
              <div id="step-2" className={v.st2}>
                <span className="step-dot">3</span>
                <h3 className="h3">The blueprint.</h3>
                <p style={{ color: '#C9CEDB', marginTop: '8px' }}>
                  The page structure and the copy plan, before any design. You approve it first.
                </p>
                <p className="note" style={{ marginTop: '12px' }}>
                  <span className="pin">3</span>
                  Walls before paint.
                </p>
              </div>
              <div id="step-3" className={v.st3}>
                <span className="step-dot">4</span>
                <h3 className="h3">The design.</h3>
                <p style={{ color: '#C9CEDB', marginTop: '8px' }}>
                  Your brand, made to look expensive. You approve every page.
                </p>
              </div>
              <div id="step-4" className={v.st4}>
                <span className="step-dot">5</span>
                <h3 className="h3">The build.</h3>
                <p style={{ color: '#C9CEDB', marginTop: '8px' }}>
                  Fast, mobile-first, with tracking (Meta Pixel, GA4) set up properly, so your ads get clean data.
                </p>
              </div>
              <div id="step-5" className={v.st5}>
                <span className="step-dot">6</span>
                <h3 className="h3">Launch and watch.</h3>
                <p style={{ color: '#C9CEDB', marginTop: '8px' }}>
                  {SITE.watchWeeks
                    ? `We go live, watch real visitors for ${SITE.watchWeeks} weeks, and fix whatever they tell us.`
                    : 'We go live, watch real visitors, and fix whatever they tell us.'}
                </p>
              </div>
            </div>
          </div>
          <div
            style={{
              marginTop: '64px',
              paddingTop: '28px',
              borderTop: '1px solid rgba(255,255,255,.1)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'baseline',
              gap: '12px 20px',
            }}
          >
            <span className="mono" style={{ fontSize: '13px', letterSpacing: '.06em', color: '#8FB0FF' }}>
              TIMELINE
            </span>
            <p style={{ fontSize: '20px', color: '#fff' }}>
              {SITE.timelineWeeks
                ? `Usually ${SITE.timelineWeeks} weeks from the first call to launch.`
                : 'Usually a few weeks from the first call to launch, depending on the number of pages.'}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
