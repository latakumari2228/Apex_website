// 6. WHAT MAKES IT DIFFERENT
export default function WhatMakesItDifferent({ v }) {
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
            <span className="num">06</span>
            <span>— The difference</span>
            <span className="rule" />
          </div>
          <h2 className="h2" style={{ maxWidth: '15em' }}>
            {'Designers make it pretty. We make it '}
            <span className="sel">
              <span className="it">pretty profitable.</span>
              <span className="selbox sv" aria-hidden="true">
                <i className="hd tl" />
                <i className="hd tr" />
                <i className="hd bl" />
                <i className="hd br" />
              </span>
              <span className="cursor cv not-hero" aria-hidden="true">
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
          </h2>
          <div className="g3" style={{ marginTop: '64px' }}>
            <article className="card lift rv" style={{ overflow: 'hidden' }}>
              <div className="bf small" style={{ margin: '14px', borderRadius: '14px' }}>
                <div className="bf-bar">
                  <span className="bf-dot" />
                  <span className="bf-dot" />
                  <span className="bf-dot" />
                </div>
                <div className="demo">
                  <div className="blk" style={{ left: '16px', top: '16px', width: '44%', height: '110px' }} />
                  <div className="blk" style={{ left: '54%', top: '18px', width: '38%', height: '14px' }} />
                  <div className="blk" style={{ left: '54%', top: '42px', width: '26%', height: '10px' }} />
                  <div
                    className="blk"
                    style={{ left: '54%', top: '92px', width: '30%', height: '28px', background: '#255DC8' }}
                  />
                  <div className="blob" style={{ left: '52%', top: '76px', width: '90px', height: '60px' }} />
                  <div className="blob" style={{ left: '14%', top: '36px', width: '80px', height: '70px' }} />
                  <div
                    className="blob"
                    style={{ left: '52%', top: '6px', width: '70px', height: '44px', opacity: '.7' }}
                  />
                </div>
              </div>
              <div style={{ padding: '10px 28px 30px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <span className="mono" style={{ fontSize: '13px', color: '#255DC8' }}>
                  01
                </span>
                <h3 className="h3">Data first, design second.</h3>
                <p className="muted">
                  Before a single pixel, we study your ads, your traffic and how your customers actually behave. The
                  design comes from that.
                </p>
                <p className="note" style={{ fontSize: '21px' }}>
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
                  Designers pick fonts. Data picks layouts.
                </p>
              </div>
            </article>
            <article className="card lift rv" style={{ overflow: 'hidden' }}>
              <div className="bf small" style={{ margin: '14px', borderRadius: '14px' }}>
                <div className="bf-bar">
                  <span className="bf-dot" />
                  <span className="bf-dot" />
                  <span className="bf-dot" />
                </div>
                <div className="demo">
                  <div className="flow">
                    <span className="dot" />
                    <span className="dot d2" />
                    <span className="dot d3" />
                  </div>
                  <span className="node" style={{ left: '10px' }}>
                    Ad
                  </span>
                  <span className="node" style={{ left: 'calc(50% - 22px)' }}>
                    Cart
                  </span>
                  <span
                    className="node"
                    style={{ right: '10px', background: '#255DC8', color: '#fff', borderColor: '#255DC8' }}
                  >
                    Checkout
                  </span>
                </div>
              </div>
              <div style={{ padding: '10px 28px 30px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <span className="mono" style={{ fontSize: '13px', color: '#255DC8' }}>
                  02
                </span>
                <h3 className="h3">Converts from day one.</h3>
                <p className="muted">
                  Every page is built like a good ad: a hook, a reason to stay, proof, and one clear next step. No
                  "we'll optimise it after launch."
                </p>
                <p className="note" style={{ fontSize: '21px' }}>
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
                  It launches optimised. That's the whole point.
                </p>
              </div>
            </article>
            <article className="card lift rv" style={{ overflow: 'hidden' }}>
              <div className="bf small" style={{ margin: '14px', borderRadius: '14px' }}>
                <div className="bf-bar">
                  <span className="bf-dot" />
                  <span className="bf-dot" />
                  <span className="bf-dot" />
                </div>
                <div className="demo">
                  <div className="tpl" style={{ position: 'absolute', inset: '0' }}>
                    <div className="blk" style={{ left: '16px', right: '16px', top: '14px', height: '40px' }} />
                    <div className="blk" style={{ left: '16px', width: '28%', top: '66px', height: '80px' }} />
                    <div className="blk" style={{ left: '36%', width: '28%', top: '66px', height: '80px' }} />
                    <div className="blk" style={{ right: '16px', width: '28%', top: '66px', height: '80px' }} />
                  </div>
                  <div className="uniq" style={{ position: 'absolute', inset: '0' }}>
                    <div className="blk k" style={{ left: '16px', width: '58%', top: '14px', height: '74px' }} />
                    <div className="blk l" style={{ right: '16px', width: '28%', top: '14px', height: '30px' }} />
                    <div className="blk" style={{ right: '16px', width: '28%', top: '52px', height: '94px' }} />
                    <div
                      className="blk"
                      style={{ left: '16px', width: '26%', top: '98px', height: '48px', background: '#E2E6F2' }}
                    />
                    <div
                      className="blk"
                      style={{ left: '34%', width: '24%', top: '98px', height: '48px', background: '#E2E6F2' }}
                    />
                  </div>
                </div>
              </div>
              <div style={{ padding: '10px 28px 30px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <span className="mono" style={{ fontSize: '13px', color: '#255DC8' }}>
                  03
                </span>
                <h3 className="h3">Yours, and only yours.</h3>
                <p className="muted">
                  No templates. No theme with your logo swapped in. A site that looks like your brand and nobody else's.
                </p>
                <p className="note" style={{ fontSize: '21px' }}>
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
                  Copy it if you like. You'll be copying last quarter's version.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
