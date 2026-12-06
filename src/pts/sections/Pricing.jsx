import { SITE } from '../config/site.js';

// 7. PRICING
export default function Pricing({ v }) {
  return (
    <>
      <section id="pricing" className="band ink glow-b">
        <div className="wrap">
          <div className="lbl">
            <span className="x">
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="num">07</span>
            <span>— Pricing</span>
            <span className="rule" />
          </div>
          <div className="g2" style={{ alignItems: 'center' }}>
            <div className="stack" style={{ gap: '24px' }}>
              <h2 className="h2 lit">
                {'It looks like ₹5 lakh. '}
                <span className="it">It doesn't cost that.</span>
              </h2>
              <p className="lede">
                {"Here's an industry secret: a good-looking website is usually quoted at "}
                <span className="mono" style={{ color: '#fff' }}>
                  ₹2 lakh
                </span>
                {" and up. A lot of that pays for the agency's office."}
              </p>
              <p style={{ color: '#fff', fontSize: '19px' }}>
                {'We build sites that look like '}
                <span className="mono">₹3–5 lakh</span>
                {', for '}
                <span className="hl sw">under ₹1 lakh</span>, depending on what you need.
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
                We're not cheap. We're just not inefficient.
              </p>
            </div>
            <div className="receipt rv">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                <span className="mono" style={{ fontSize: '12px', letterSpacing: '.06em', color: '#255DC8' }}>
                  THE MATHS
                </span>
                <span className="mono muted" style={{ fontSize: '11px' }}>
                  pagesthatsell.in
                </span>
              </div>
              <div className="tier">
                <span className="o">
                  <span className="strike sw">₹3,00,000</span>
                </span>
                <span className="nw">₹50,000</span>
                <span className="d">A ₹50K site that looks like ₹3 lakh.</span>
              </div>
              <div className="tier">
                <span className="o">
                  <span className="strike sw">₹5,00,000</span>
                </span>
                <span className="nw">under ₹1,00,000</span>
                <span className="d">A full store that looks like ₹5 lakh.</span>
              </div>
              <div className="rb">
                <div className="rb-top">
                  <span>What it looks like</span>
                  <b>₹5,00,000</b>
                </div>
                <div className="rb-bar">
                  <i style={{ width: '100%', background: '#0B0D12' }} />
                </div>
              </div>
              <div className="rb">
                <div className="rb-top">
                  <span>What agencies quote</span>
                  <b>₹2,00,000+</b>
                </div>
                <div className="rb-bar">
                  <i
                    style={{
                      width: '40%',
                      background: 'repeating-linear-gradient(135deg, #C9CFDF 0 6px, #DDE2EE 6px 12px)',
                    }}
                  />
                </div>
              </div>
              <div className="rb">
                <div className="rb-top">
                  <span>What you pay</span>
                  <b style={{ color: '#255DC8' }}>under ₹1,00,000</b>
                </div>
                <div className="rb-bar">
                  <i style={{ width: '20%', background: '#255DC8' }} />
                </div>
              </div>
              <p className="note" style={{ fontSize: '21px', marginTop: '-4px' }}>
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
                The difference stays with you.
              </p>
              <div className="payback">
                <span className="mono" style={{ fontSize: '12px', letterSpacing: '.06em', color: '#98A1B8' }}>
                  PAYS FOR ITSELF IN
                </span>
                <span className="d">{v.paybackFmt}</span>
                <span style={{ fontSize: '15px', color: '#C9CEDB' }}>
                  {'After that, '}
                  <span
                    className="hl"
                    style={{ color: '#0B0D12', backgroundImage: 'linear-gradient(#C6FF3D,#C6FF3D)' }}
                  >
                    every sale is profit.
                  </span>
                </span>
                <span className="mono" style={{ fontSize: '11px', lineHeight: '1.6', color: '#98A1B8' }}>
                  {"At ₹1,00,000, the top of our range, and the calculator's numbers: "}
                  {v.visFmt}
                  {' visitors, '}
                  {v.rateFmt}% conversion, ₹{v.aovFmt}
                  {' average order. '}
                  <a href="#calculator" style={{ color: '#8FB0FF' }}>
                    Try yours
                  </a>
                </span>
              </div>
              <a className="btn" href="#book" data-book="pricing" data-track="book" data-section="pricing">
                {'Book my free website audit '}
                <span className="arr" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
          <p style={{ marginTop: '56px', fontSize: '14px', color: '#98A1B8', maxWidth: '760px' }}>
            The final price depends on the number of pages, features and platform. You get an exact quote on the call,
            before anything starts.{SITE.landingPagesFrom ? ` Landing pages from ${SITE.landingPagesFrom}.` : ''}
          </p>
        </div>
      </section>
    </>
  );
}
