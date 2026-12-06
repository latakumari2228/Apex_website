import { SITE } from '../config/site.js';
import { linkProps } from '../lib/links.js';

// FOOTER
export default function Footer({ v }) {
  return (
    <>
      <footer className="foot">
        <div
          className="wrap"
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '40px' }}
        >
          <div className="stack" style={{ gap: '14px', maxWidth: '520px' }}>
            <span style={{ fontWeight: '700', fontSize: '24px', letterSpacing: '-.03em', color: '#fff' }}>
              Pages That Sell
            </span>
            <span className="mono" style={{ fontSize: '13px' }}>
              {`by Apex Consulting · Since ${SITE.since}`}
            </span>
            <p style={{ fontSize: '15px' }}>
              {`Built by the team that has spent ${SITE.adSpend} on ads.`} Sister brands: Apex Consulting (performance
              marketing) and Hook House (UGC and influencers).
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', fontSize: '15px', fontWeight: '500' }}>
              <a {...linkProps(SITE.apexUrl)}>Apex Consulting</a>
              <a {...linkProps(SITE.hookHouseUrl)}>Hook House</a>
              <a {...linkProps(SITE.instagramUrl)}>Instagram</a>
              <a {...linkProps(SITE.linkedinUrl)}>LinkedIn</a>
              <a {...linkProps(SITE.youtubeUrl)}>YouTube</a>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '13px' }}>
              <a {...linkProps(SITE.privacyUrl)}>Privacy policy</a>
              <a {...linkProps(SITE.refundUrl)}>Refund policy</a>
              <a {...linkProps(SITE.termsUrl)}>Terms of service</a>
            </div>
          </div>
          <div className="stack" style={{ gap: '14px', alignItems: 'flex-start' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                font: "500 13px 'JetBrains Mono', monospace",
                color: '#fff',
                border: '1px solid rgba(255,255,255,.12)',
                borderRadius: '999px',
                padding: '8px 14px',
              }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#C6FF3D' }} />
              {'This page loaded in '}
              {v.speed}s
            </span>
            <p className="note" style={{ color: '#C6FF3D', fontSize: '20px' }}>
              We'd make yours this fast too.
            </p>
            <p className="note" style={{ color: '#C6FF3D', marginTop: '18px' }}>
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
              Yes, we built this page too. Obviously.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
