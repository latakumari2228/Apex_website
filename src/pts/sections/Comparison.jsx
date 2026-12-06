// 11. COMPARISON
export default function Comparison({ v }) {
  return (
    <>
      <section className="band white" style={{ paddingTop: '24px' }}>
        <div className="wrap">
          <div className="lbl">
            <span className="x">
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="num">11</span>
            <span>— Comparison</span>
            <span className="rule" />
          </div>
          <h2 className="h2 lit">
            {"You've got options. "}
            <span className="it">We've seen all of them.</span>
          </h2>
          <div className="cmp" role="table" aria-label="Comparison of freelancer, big agency and Pages That Sell">
            <div className="cmp-col cmp-labels" role="rowgroup">
              <div className="cmp-cell cmp-head" />
              <div className="cmp-cell">Price</div>
              <div className="cmp-cell">Looks like</div>
              <div className="cmp-cell">Built to sell?</div>
              <div className="cmp-cell">Understands your ads?</div>
              <div className="cmp-cell">After launch</div>
              <div className="cmp-cell">Humility</div>
            </div>
            <div className="cmp-col cmp-them">
              <div className="cmp-cell cmp-head" style={{ color: '#0B0D12' }}>
                Freelancer
              </div>
              <div className="cmp-cell">
                <span className="cl">Price</span>
                <span className="mono">₹15–30K</span>
              </div>
              <div className="cmp-cell">
                <span className="cl">Looks like</span>A template
              </div>
              <div className="cmp-cell">
                <span className="cl">Built to sell?</span>
                It's "clean"
              </div>
              <div className="cmp-cell">
                <span className="cl">Understands your ads?</span>
                No
              </div>
              <div className="cmp-cell">
                <span className="cl">After launch</span>
                Seen, not replied
              </div>
              <div className="cmp-cell">
                <span className="cl">Humility</span>
                Some
              </div>
            </div>
            <div className="cmp-col cmp-them">
              <div className="cmp-cell cmp-head" style={{ color: '#0B0D12' }}>
                Big agency
              </div>
              <div className="cmp-cell">
                <span className="cl">Price</span>
                <span className="mono">₹2–5 lakh+</span>
              </div>
              <div className="cmp-cell">
                <span className="cl">Looks like</span>
                An award entry
              </div>
              <div className="cmp-cell">
                <span className="cl">Built to sell?</span>
                It's "on-brand"
              </div>
              <div className="cmp-cell">
                <span className="cl">Understands your ads?</span>
                Different department
              </div>
              <div className="cmp-cell">
                <span className="cl">After launch</span>A support ticket
              </div>
              <div className="cmp-cell">
                <span className="cl">Humility</span>
                None
              </div>
            </div>
            <div className="cmp-col cmp-us">
              <span className="selbox sv" aria-hidden="true" style={{ inset: '-8px', borderRadius: '22px' }}>
                <i className="hd tl" />
                <i className="hd tr" />
                <i className="hd bl" />
                <i className="hd br" />
              </span>
              <span className="cursor buyer cv not-hero" aria-hidden="true" style={{ right: '-24px', bottom: '-44px' }}>
                <svg viewBox="0 0 20 22" width="20" height="22">
                  <path
                    d="M3 2l13.5 8.2-6.3 1.4L7.4 18z"
                    fill="#255DC8"
                    stroke="#fff"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="ctag">Apex · Media buyer</span>
              </span>
              <div className="cmp-cell cmp-head">Pages That Sell</div>
              <div className="cmp-cell">
                <span className="cl">Price</span>
                <span className="mono">Under ₹1 lakh, depending on scope</span>
              </div>
              <div className="cmp-cell">
                <span className="cl">Looks like</span>
                <span className="mono">₹5 lakh</span>
              </div>
              <div className="cmp-cell">
                <span className="cl">Built to sell?</span>
                Built on ₹78 Cr+ of ad data
              </div>
              <div className="cmp-cell">
                <span className="cl">Understands your ads?</span>
                Same company, same table
              </div>
              <div className="cmp-cell">
                <span className="cl">After launch</span>
                We watch your numbers
              </div>
              <div className="cmp-cell">
                <span className="cl">Humility</span>
                <span
                  style={{
                    fontFamily: "'Caveat', cursive",
                    fontWeight: '600',
                    fontSize: '24px',
                    color: '#C6FF3D',
                    transform: 'rotate(-1.2deg)',
                    display: 'inline-block',
                  }}
                >
                  Excessive, obviously
                </span>
              </div>
            </div>
          </div>
          <p className="mono muted" style={{ fontSize: '12px', marginTop: '28px' }}>
            Freelancer and big-agency prices are general market ranges, not quotes from named competitors.
          </p>
        </div>
      </section>
    </>
  );
}
