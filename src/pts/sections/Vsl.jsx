import { useState } from 'react';
import VslPlayer from './VslPlayer.jsx';

// 2. VSL
export default function Vsl({ v }) {
  const [mins, setMins] = useState(0);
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
            <span className="num">02</span>
            <span>— Watch first</span>
            <span className="rule" />
          </div>
          <h2 className="h2 lit" style={{ maxWidth: '16em' }}>
            {'Watch this before you pay someone ₹2 lakh '}
            <span className="it">for a template.</span>
          </h2>
          <div className="bf paint rv" style={{ marginTop: '40px' }}>
            <div className="bf-bar">
              <span className="bf-dot" />
              <span className="bf-dot" />
              <span className="bf-dot" />
              <span className="bf-url">pagesthatsell.in/watch-this</span>
            </div>
            <VslPlayer onMinutes={setMins} />
            <div className="skel sk" />
          </div>
          <p className="muted" style={{ marginTop: '18px', fontSize: '15px' }}>
            {mins ? `${mins} minute${mins === 1 ? '' : 's'}. ` : ''}
            Aditya explains why most websites quietly lose sales, and what we build instead.
          </p>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px',
              marginTop: '32px',
              textAlign: 'center',
            }}
          >
            <a className="btn" href="#book" data-book="vsl" data-track="book" data-section="vsl">
              {'Book my free website audit '}
              <span className="arr" aria-hidden="true">
                →
              </span>
            </a>
            <p className="muted" style={{ fontSize: '15px' }}>
              30 minutes. No pitch deck. Just your site, our data and some uncomfortable honesty.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
