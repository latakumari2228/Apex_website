// 5. WHY NOW
export default function WhyNow({ v }) {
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
            <span className="num">05</span>
            <span>— Why now</span>
            <span className="rule" />
          </div>
          <h2 className="h2 lit" style={{ maxWidth: '15em' }}>
            {"We've built websites for years. We just "}
            <span className="it">didn't sell them.</span>
          </h2>
          <p className="lede" style={{ maxWidth: '760px', marginTop: '20px' }}>
            For the last 3–4 years, we've built websites in-house: for our own D2C brands and for the brands we scale.
            We never sold it as a service. Not because we couldn't. Because we were still learning.
          </p>
          <div className="lab">
            <div className="card lab-col rv">
              <span className="lab-k">1 · On our own money</span>
              <h3 className="h3">Every week, we tested.</h3>
              <p className="muted" style={{ fontSize: '15px' }}>
                Layouts. Product pages. Checkout flows. What made someone add to cart. What made them leave at the
                shipping page.
              </p>
              <div className="tests" aria-label="Example tests, illustrative">
                <span className="tst lost">
                  <span className="l">Layout A</span>
                  <span className="m">✕</span>
                </span>
                <span className="tst won">
                  <span>Layout B</span>
                  <span className="m">✓</span>
                </span>
                <span className="tst won">
                  <span>Product page A</span>
                  <span className="m">✓</span>
                </span>
                <span className="tst lost">
                  <span className="l">Product page B</span>
                  <span className="m">✕</span>
                </span>
                <span className="tst lost">
                  <span className="l">Checkout A</span>
                  <span className="m">✕</span>
                </span>
                <span className="tst won">
                  <span>Checkout B</span>
                  <span className="m">✓</span>
                </span>
                <span className="tst lost">
                  <span className="l">Add to cart A</span>
                  <span className="m">✕</span>
                </span>
                <span className="tst won">
                  <span>Add to cart B</span>
                  <span className="m">✓</span>
                </span>
                <span className="tst lost">
                  <span className="l">Shipping page A</span>
                  <span className="m">✕</span>
                </span>
                <span className="tst won">
                  <span>Shipping page B</span>
                  <span className="m">✓</span>
                </span>
              </div>
            </div>
            <div className="lab-arrow" aria-hidden="true">
              <svg viewBox="0 0 40 16" width="40" height="16">
                <path
                  d="M2 8h34M30 2l6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>
                Losers
                <br />
                out
              </span>
            </div>
            <div className="card lab-col rv">
              <span className="lab-k">2 · Only the winners</span>
              <h3 className="h3">We'd change one button and watch what the money did.</h3>
              <div className="wins">
                <span>✓ Layout B</span>
                <span>✓ Product page A</span>
                <span>✓ Checkout B</span>
                <span>✓ Add to cart B</span>
                <span>✓ Shipping page B</span>
              </div>
            </div>
            <div className="lab-arrow" aria-hidden="true">
              <svg viewBox="0 0 40 16" width="40" height="16">
                <path
                  d="M2 8h34M30 2l6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>
                Built
                <br />
                in
              </span>
            </div>
            <div className="card lab-col now rv">
              <span className="lab-k">3 · Your site, day one</span>
              <h3 className="h3">So we're finally confident enough to build yours.</h3>
              <div
                className="stack"
                style={{
                  gap: '6px',
                  marginTop: 'auto',
                  padding: '10px',
                  borderRadius: '12px',
                  background: '#131824',
                  border: '1px solid rgba(255,255,255,.1)',
                }}
              >
                <span className="mono" style={{ fontSize: '10px', color: '#98A1B8', padding: '0 2px 4px' }}>
                  yourbrand.com
                </span>
                <span className="site-blk" style={{ background: '#255DC8', color: '#fff' }}>
                  <span>Hero</span>
                  <span>Layout B ✓</span>
                </span>
                <span className="site-blk" style={{ background: 'rgba(143,176,255,.16)', color: '#fff' }}>
                  <span>Product</span>
                  <span>Page A ✓</span>
                </span>
                <span className="site-blk" style={{ background: 'rgba(143,176,255,.16)', color: '#fff' }}>
                  <span>Cart</span>
                  <span>Add to cart B ✓</span>
                </span>
                <span className="site-blk" style={{ background: '#C6FF3D', color: '#0B0D12' }}>
                  <span>Checkout</span>
                  <span>Checkout B ✓</span>
                </span>
              </div>
            </div>
          </div>
          <p className="mono muted" style={{ fontSize: '11px', letterSpacing: '.06em', marginTop: '12px' }}>
            TESTS SHOWN ARE ILLUSTRATIVE
          </p>
          <div className="vs rv" aria-label="How most agencies work compared with us">
            <div className="vs-row them">
              <span className="vs-k">Most agencies</span>
              <span className="vs-s">Launch your site</span>
              <span className="vs-s">Test on your ad budget</span>
              <span className="vs-s">"We'll optimise it after launch"</span>
            </div>
            <div className="vs-row us">
              <span className="vs-k" style={{ color: '#255DC8' }}>
                Pages That Sell
              </span>
              <span className="vs-s">Tested for years on ours</span>
              <span className="vs-s">Launch with the winners</span>
              <span className="vs-s last">The only thing left to grow is the ad budget</span>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '24px',
              marginTop: '56px',
            }}
          >
            <p
              style={{
                fontSize: 'clamp(22px,2.2vw,28px)',
                lineHeight: '1.35',
                fontWeight: '600',
                letterSpacing: '-.02em',
                maxWidth: '720px',
              }}
            >
              {'We were our own guinea pigs for years. '}
              <span className="hl sw">You get the results, not the experiments.</span>
            </p>
            <p className="note">
              <span className="pin">2</span>
              Most agencies learn on your money. We learnt on ours.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
