// 8. WHO WE BUILD FOR
export default function WhoWeBuildFor({ v }) {
  return (
    <>
      <section className="band white grid-bg">
        <div className="wrap">
          <div className="lbl">
            <span className="x">
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="num">08</span>
            <span>— Who we build for</span>
            <span className="rule" />
          </div>
          <h2 className="h2 lit" style={{ maxWidth: '15em' }}>
            {'Mostly D2C brands. Increasingly, '}
            <span className="it">people who sell their brains.</span>
          </h2>
          <div
            className="seg who-tabs"
            role="tablist"
            aria-label="Who we build for"
            style={{ flexWrap: 'wrap', borderRadius: '28px' }}
          >
            <button role="tab" className={v.whoCls0} aria-selected={v.who0} onClick={v.setWho0} data-track="tab">
              D2C and e-commerce
            </button>
            <button role="tab" className={v.whoCls1} aria-selected={v.who1} onClick={v.setWho1} data-track="tab">
              Coaches and consultants
            </button>
            <button role="tab" className={v.whoCls2} aria-selected={v.who2} onClick={v.setWho2} data-track="tab">
              AI and software
            </button>
          </div>
          <div className="g2" role="tabpanel">
            {v.who0 && (
              <>
                <div className="stack snap" style={{ gap: '18px' }}>
                  <span className="mono" style={{ fontSize: '13px', color: '#255DC8' }}>
                    OUR HOME TURF · ABOUT 70% OF WHAT WE BUILD
                  </span>
                  <h3 className="h3" style={{ fontSize: '30px' }}>
                    Stores that sell, not just stores that load.
                  </h3>
                  <div className="stack" style={{ gap: '14px', marginTop: '6px' }}>
                    <p style={{ display: 'flex', gap: '12px' }}>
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
                      A homepage that sells the brand in 5 seconds.
                    </p>
                    <p style={{ display: 'flex', gap: '12px' }}>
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
                      Product pages built around the questions customers actually ask before buying.
                    </p>
                    <p style={{ display: 'flex', gap: '12px' }}>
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
                      Cart and checkout flows tested on real ad traffic.
                    </p>
                    <p style={{ display: 'flex', gap: '12px' }}>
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
                      Fast on phones, because that's where your customers are.
                    </p>
                  </div>
                  <p className="note" style={{ marginTop: '10px' }}>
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
                    We've watched more abandoned carts than anyone should have to.
                  </p>
                </div>
                <div className="bf">
                  <div className="bf-bar">
                    <span className="bf-dot" />
                    <span className="bf-dot" />
                    <span className="bf-dot" />
                    <span className="bf-url">yourbrand.com</span>
                  </div>
                  <div className="mock">
                    <div className="mock-nav">
                      <span>YOURBRAND</span>
                      <span className="links">
                        <span>Shop</span>
                        <span>Bestsellers</span>
                        <span>Cart (1)</span>
                      </span>
                    </div>
                    <div
                      style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '18px', alignItems: 'center' }}
                    >
                      <div className="mock-img" style={{ height: '210px' }}>
                        Your hero product
                      </div>
                      <div className="stack" style={{ gap: '10px' }}>
                        <span className="mono" style={{ fontSize: '11px', color: '#255DC8' }}>
                          ★★★★★ Reviews up front
                        </span>
                        <span
                          style={{ fontSize: '22px', fontWeight: '600', letterSpacing: '-.02em', lineHeight: '1.1' }}
                        >
                          The one product your customers come back for.
                        </span>
                        <span className="mono" style={{ fontSize: '15px' }}>
                          ₹1,499
                        </span>
                        <span className="mock-btn">Add to cart</span>
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '12px' }}>
                      <div className="mock-img" style={{ height: '90px' }} />
                      <div className="mock-img" style={{ height: '90px' }} />
                      <div className="mock-img" style={{ height: '90px' }} />
                    </div>
                  </div>
                  <div className="skel flash" />
                </div>
              </>
            )}
            {v.who1 && (
              <>
                <div className="stack snap" style={{ gap: '18px' }}>
                  <span className="mono" style={{ fontSize: '13px', color: '#255DC8' }}>
                    COACHES AND CONSULTANTS
                  </span>
                  <h3 className="h3" style={{ fontSize: '30px' }}>
                    You're the expert. Your website shouldn't look like your first draft.
                  </h3>
                  <div className="stack" style={{ gap: '14px', marginTop: '6px' }}>
                    <p style={{ display: 'flex', gap: '12px' }}>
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
                      Landing pages for webinars, courses and discovery calls.
                    </p>
                    <p style={{ display: 'flex', gap: '12px' }}>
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
                      Your story and proof up front, so people trust you before the call.
                    </p>
                    <p style={{ display: 'flex', gap: '12px' }}>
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
                      Booking flows that fill your calendar with people who can actually pay.
                    </p>
                  </div>
                  <p className="note" style={{ marginTop: '10px' }}>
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
                    Your Canva PDF had a good run. Let it retire.
                  </p>
                </div>
                <div className="bf">
                  <div className="bf-bar">
                    <span className="bf-dot" />
                    <span className="bf-dot" />
                    <span className="bf-dot" />
                    <span className="bf-url">yourname.com/webinar</span>
                  </div>
                  <div className="mock">
                    <div className="mock-nav">
                      <span>Your Name</span>
                      <span className="links">
                        <span>About</span>
                        <span>Programs</span>
                        <span>Book a call</span>
                      </span>
                    </div>
                    <div
                      style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '20px', alignItems: 'center' }}
                    >
                      <div className="stack" style={{ gap: '12px' }}>
                        <span className="mono" style={{ fontSize: '11px', color: '#255DC8' }}>
                          FREE LIVE WEBINAR · THIS SATURDAY
                        </span>
                        <span
                          style={{ fontSize: '24px', fontWeight: '600', letterSpacing: '-.02em', lineHeight: '1.1' }}
                        >
                          The framework behind your clients' best results.
                        </span>
                        <span className="muted" style={{ fontSize: '12px' }}>
                          60 minutes. Live Q&A. Replay for registrants.
                        </span>
                        <span className="mock-btn">Save my seat</span>
                      </div>
                      <div className="mock-img" style={{ height: '200px', borderRadius: '50% 50% 14px 14px' }}>
                        Your photo
                      </div>
                    </div>
                    <div
                      style={{
                        borderTop: '1px solid #E2E6F2',
                        paddingTop: '14px',
                        display: 'flex',
                        gap: '12px',
                        alignItems: 'center',
                      }}
                    >
                      <span className="mock-img" style={{ width: '34px', height: '34px', borderRadius: '50%' }} />
                      <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: '16px' }}>
                        "Your best client story, front and centre."
                      </span>
                    </div>
                  </div>
                  <div className="skel flash" />
                </div>
              </>
            )}
            {v.who2 && (
              <>
                <div className="stack snap" style={{ gap: '18px' }}>
                  <span className="mono" style={{ fontSize: '13px', color: '#255DC8' }}>
                    AI AND SOFTWARE COMPANIES
                  </span>
                  <h3 className="h3" style={{ fontSize: '30px' }}>
                    Your product is the future. Your website looks like 2014.
                  </h3>
                  <div className="stack" style={{ gap: '14px', marginTop: '6px' }}>
                    <p style={{ display: 'flex', gap: '12px' }}>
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
                      One screen that explains what your product does, without "leveraging synergies".
                    </p>
                    <p style={{ display: 'flex', gap: '12px' }}>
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
                      Demo, trial and sign-up pages built to convert.
                    </p>
                    <p style={{ display: 'flex', gap: '12px' }}>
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
                      A site that looks as advanced as what you've built.
                    </p>
                  </div>
                  <p className="note" style={{ marginTop: '10px' }}>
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
                    If visitors need a whitepaper to understand your homepage, they won't sign up.
                  </p>
                </div>
                <div className="bf dark">
                  <div className="bf-bar">
                    <span className="bf-dot" />
                    <span className="bf-dot" />
                    <span className="bf-dot" />
                    <span className="bf-url">yourproduct.ai</span>
                  </div>
                  <div className="mock" style={{ color: '#fff' }}>
                    <div className="mock-nav">
                      <span>yourproduct</span>
                      <span className="links" style={{ color: '#98A1B8' }}>
                        <span>Product</span>
                        <span>Pricing</span>
                        <span>Docs</span>
                      </span>
                    </div>
                    <div
                      className="stack"
                      style={{ gap: '12px', alignItems: 'center', textAlign: 'center', padding: '8px 0' }}
                    >
                      <span
                        style={{
                          fontSize: '26px',
                          fontWeight: '600',
                          letterSpacing: '-.03em',
                          lineHeight: '1.08',
                          maxWidth: '360px',
                        }}
                      >
                        {'What your product does, '}
                        <span
                          style={{
                            fontFamily: "'Instrument Serif', serif",
                            fontStyle: 'italic',
                            fontWeight: '400',
                            color: '#8FB0FF',
                          }}
                        >
                          in one sentence.
                        </span>
                      </span>
                      <span style={{ display: 'flex', gap: '10px' }}>
                        <span className="mock-btn">Start free trial</span>
                        <span
                          className="mock-btn"
                          style={{ background: 'transparent', border: '1px solid rgba(255,255,255,.25)' }}
                        >
                          Book a demo
                        </span>
                      </span>
                    </div>
                    <div
                      className="mock-img"
                      style={{
                        height: '150px',
                        background: '#0B0D12',
                        border: '1px solid rgba(255,255,255,.1)',
                        color: '#98A1B8',
                      }}
                    >
                      Your product, in action
                    </div>
                  </div>
                  <div className="skel flash" />
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
