import { brandLogo, creative } from '../assets/index.js';
import { useInView } from '../hooks/useInView.js';
import { cx } from '../lib/fx.js';
import Band from './ui/Band.jsx';
import ChapterLabel from './ui/ChapterLabel.jsx';
import Reveal, { revealClass } from './ui/Reveal.jsx';
import { C, Hn, K, Lede } from './ui/Text.jsx';

const Photo = 'img';

// ── Shark Tank India deals ───────────────────────────────────────────────
// `photos`: file names (any folder under src/assets/images) for the three polaroids.
//   Leave a name as '' and that polaroid is simply not shown.
//   With no photos at all, the card shows one polaroid with the brand logo.
// `season` and `deal`: fill them in to show them on the card, e.g. season: '3', deal: '₹50L for 2% equity'.
//   Left empty, the line is hidden.
export const SHARKS = [
  {
    brand: 'Burger Bay',
    photos: { pitch: '', handshake: '', deal: 'market-img1' },
    season: '',
    deal: '',
  },
  {
    brand: 'Sneakare',
    photos: { pitch: '', handshake: '', deal: '' },
    season: '',
    deal: '',
  },
];

const SLOTS = [
  ['pitch', 'The pitch', 'p1'],
  ['handshake', 'The handshake', 'p2'],
  ['deal', 'The deal', 'p3'],
];

function Stamp({ id }) {
  return (
    <svg className="dstamp" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <path id={id} d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
      </defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="60" cy="60" r="32" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text fontFamily="Inter Tight, sans-serif" fontSize="11" fontWeight="800" letterSpacing="2" fill="currentColor">
        <textPath href={`#${id}`}>SHARK TANK INDIA · DEAL CLOSED ·</textPath>
      </text>
      <text x="60" y="68" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="22" fill="currentColor">
        DEAL
      </text>
    </svg>
  );
}

function Polaroid({ cls, caption, src, alt, logo }) {
  return (
    <figure className={cx('pol', cls)}>
      <span className="tape" />
      <div className={cx('shot', logo && 'logo')}>
        <Photo src={src} alt={alt} loading="lazy" />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function TankCard({ s, i }) {
  const [ref, inView] = useInView();
  const logo = brandLogo(s.brand);
  const shots = SLOTS.map(([key, caption, cls]) => ({ caption, cls, src: creative(s.photos[key] || '') })).filter(
    (x) => x.src,
  );

  let collage;
  if (shots.length === 0) {
    collage = logo ? <Polaroid cls="solo" caption="Deal closed" src={logo} alt={s.brand} logo /> : null;
  } else if (shots.length === 1) {
    collage = <Polaroid cls="solo" caption={shots[0].caption} src={shots[0].src} alt={`${s.brand} on Shark Tank India`} />;
  } else {
    collage = shots.map((x) => (
      <Polaroid key={x.cls} cls={x.cls} caption={x.caption} src={x.src} alt={`${s.brand} on Shark Tank India: ${x.caption}`} />
    ));
  }

  return (
    <article ref={ref} className={cx('tank-card', revealClass(inView, i === 0 ? 1 : 3))}>
      {collage && (
        <div className="collage">
          {collage}
          <Stamp id={`ds${i}`} />
        </div>
      )}
      <div className="tank-meta">
        {logo && (
          <div className="tlogo">
            <Photo src={logo} alt={s.brand} />
          </div>
        )}
        <div className="tinfo">
          <h3>{s.brand}</h3>
          <p className="tdeal">
            <span className="font-bold text-lime">✓ Deal closed</span> on Shark Tank India
          </p>
          {(s.season || s.deal) && (
            <dl>
              {s.season && (
                <div>
                  <dt>Season</dt>
                  <dd>{s.season}</dd>
                </div>
              )}
              {s.deal && (
                <div>
                  <dt>The deal</dt>
                  <dd>{s.deal}</dd>
                </div>
              )}
            </dl>
          )}
        </div>
      </div>
    </article>
  );
}

const WAVES = [
  ['w1', 'M0 20 Q 75 15 150 20 T 300 20 T 450 20 T 600 20 T 750 20 T 900 20 T 1050 20 T 1200 20 T 1350 20 T 1500 20 T 1650 20 T 1800 20 T 1950 20 T 2100 20 T 2250 20 T 2400 20'],
  ['w2', 'M0 20 Q 100 17 200 20 T 400 20 T 600 20 T 800 20 T 1000 20 T 1200 20 T 1400 20 T 1600 20 T 1800 20 T 2000 20 T 2200 20 T 2400 20'],
  ['w3', 'M0 20 Q 60 18 120 20 T 240 20 T 360 20 T 480 20 T 600 20 T 720 20 T 840 20 T 960 20 T 1080 20 T 1200 20 T 1320 20 T 1440 20 T 1560 20 T 1680 20 T 1800 20 T 1920 20 T 2040 20 T 2160 20 T 2280 20 T 2400 20'],
];

function Sea() {
  return (
    <div className="sea" aria-hidden="true">
      {WAVES.map(([cls, d]) => (
        <svg key={cls} className={cx('wl', cls)} viewBox="0 0 2400 40" preserveAspectRatio="none">
          <path d={d} />
        </svg>
      ))}
      <div className="swimmer">
        <svg className="wake" viewBox="0 0 260 30" preserveAspectRatio="none">
          <defs>
            <linearGradient id="wk" x1="1" x2="0">
              <stop offset="0" stopColor="#CFE0FF" stopOpacity=".85" />
              <stop offset="1" stopColor="#CFE0FF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M250 15 Q 150 13 0 4" fill="none" stroke="url(#wk)" strokeWidth="1.4" />
          <path d="M250 15 Q 150 17 0 26" fill="none" stroke="url(#wk)" strokeWidth="1.4" />
          <path d="M252 15 Q 160 15 30 15" fill="none" stroke="url(#wk)" strokeWidth=".8" opacity=".6" />
        </svg>
        <div className="finclip">
          <svg className="finsvg" viewBox="0 0 92 64">
            <defs>
              <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2A3B63" />
                <stop offset="1" stopColor="#0A1126" />
              </linearGradient>
            </defs>
            <path d="M90 64 C 72 52 50 30 30 0 C 40 24 38 46 18 64 Z" fill="url(#fg)" />
            <path d="M90 64 C 72 52 50 30 30 0" fill="none" stroke="rgba(170,200,255,.75)" strokeWidth="1.2" />
          </svg>
        </div>
        <span className="bow" />
      </div>
    </div>
  );
}

export default function SharkTank() {
  if (!SHARKS.length) return null;
  const n = SHARKS.length;
  const names = SHARKS.map((s) => s.brand);
  const list = n > 1 ? `${names.slice(0, -1).join(', ')} and ${names[n - 1]}` : names[0];

  return (
    <Band id="sharks" tone="blue" className="tank">
      <Sea />
      <ChapterLabel section="sharks" />
      <div className="tank-hd">
        <Reveal as="h2">
          We marketed. They pitched. <K>The sharks bit.</K>
        </Reveal>
        <Reveal as={Lede} d={2}>
          {n === 2 ? 'Two' : n} Apex brands, {list}, walked into the Tank and walked out with deals.
          <C>We'd say it was the ads. The sharks would say it was the founders. Everyone's right.</C>
        </Reveal>
      </div>
      <div className="tank-grid">
        {SHARKS.map((s, i) => (
          <TankCard key={s.brand} s={s} i={i} />
        ))}
      </div>
      <Reveal as="p" className="tank-foot">
        <span className="bite">
          {n} for {n}.
        </span>{' '}
        Every Apex brand that went into the Tank came out with a deal. <Hn>No pressure, next one.</Hn>
      </Reveal>
    </Band>
  );
}
