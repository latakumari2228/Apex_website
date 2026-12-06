import { useCallback, useEffect, useRef, useState } from 'react';
import { creative, reel } from '../assets/index.js';
import { useInView } from '../hooks/useInView.js';
import { cx, reduceMotion } from '../lib/fx.js';
import Band from './ui/Band.jsx';
import Button from './ui/Button.jsx';
import ChapterLabel from './ui/ChapterLabel.jsx';
import Reveal from './ui/Reveal.jsx';
import { C, K, Lede } from './ui/Text.jsx';

const Photo = 'img';
const NEED = 'Brand name needed';

// ── Stories (9:16 videos) ────────────────────────────────────────────────
// `files`: video names in src/assets/video/reels/. The first one found is used.
// `brand: null` shows "Brand name needed" until you fill it in.
// `note` is the line under the phone. Put a result there if you have one, e.g. 'Hook rate 41%'.
export const STORIES = [
  { brand: 'Aureva Jewels', note: 'Model showcase · Jewellery', files: ['aureva-jewels-3', 'Aureva Jewels 3'] },
  { brand: 'Versaga', note: 'Skit · Fragrance', files: ['versaga-9', 'Copy of Versaga 9'] },
  { brand: 'White Chalk', note: 'Lookbook · Fashion', files: ['white-chalk-1', 'White Chalk 1'] },
  { brand: null, note: 'Outfit styling · Fashion', files: ['g-6', 'Copy of G 6'] },
  { brand: 'Wabi Sabi', note: 'Lookbook · Fashion', files: ['video-2889'] },
  { brand: 'Laani', note: 'Unboxing · Fashion', files: ['video-44569'] },
  { brand: null, note: 'Lookbook · Fashion', files: ['video-70091'] },
  { brand: 'Nuuk', note: 'Product demo · Home', files: ['video-94867'] },
  { brand: null, note: 'Street interview · D2C', files: ['video-93978'] },
  { brand: null, note: 'UGC · Lifestyle', files: ['video-55256'], wide: true },
]
  .map((s) => ({ ...s, ...reel(...s.files) }))
  .filter((s) => s.video);

// ── Feed posts (1:1 statics) ─────────────────────────────────────────────
// `files`: image names anywhere in src/assets/images.
export const FEED = [
  { brand: 'Burger Bay', note: 'Irish Track Pants · Price-drop static', files: ['01-burger-bay-irish-track-pants', 'irish'] },
  { brand: 'Burger Bay', note: 'Bomber Sets · Sale static', files: ['02-burger-bay-bomber-sets', 'Artboard_2_5'] },
  { brand: 'Wabi Sabi', note: 'Zoraida Blazer · Celebrity look static', files: ['03-wabi-sabi-zoraida-blazer', 'Artboard_2_1'] },
  { brand: 'Burger Bay', note: 'Rachel Tank · Product launch static', files: ['04-burger-bay-rachel-tank', 'RachelF'] },
  { brand: 'Supervintage', note: 'Winter Collection · Collection drop', files: ['05-supervintage-winter-collection', '2_1'] },
  { brand: 'Musk Have', note: 'Satin Kiss Dress · Party collection static', files: ['06-musk-have-satin-kiss-dress', 'Artboard_4'] },
  { brand: null, note: 'Foil Collection · Offer static', files: ['07-foil-collection', '5 (1)'] },
  { brand: 'Mids & Lows', note: 'These Shades · Product hero', files: ['08-mids-and-lows-shades', '2_2'] },
  { brand: 'Sneakare', note: 'Complete Shoe Cleaning Kit · Product explainer', files: ['09-sneakare-shoe-cleaning-kit'] },
]
  .map((f) => ({ ...f, src: creative(...f.files) }))
  .filter((f) => f.src);

const pad = (n) => String(n).padStart(2, '0');

function useMedia(query) {
  const get = () => (typeof window !== 'undefined' ? window.matchMedia(query).matches : false);
  const [on, setOn] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const fn = () => setOn(mq.matches);
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, [query]);
  return on;
}

// ── Story player ─────────────────────────────────────────────────────────
function Stories() {
  const [i, setI] = useState(0);
  const [muted, setMuted] = useState(true);
  const [held, setHeld] = useState(false);
  const [boxRef, inView] = useInView({ threshold: 0.35, once: false });
  const vid = useRef(null);
  const bar = useRef(null);
  const n = STORIES.length;
  const go = useCallback((d) => setI((x) => (x + d + n) % n), [n]);

  const playing = inView && !held && !reduceMotion;

  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (playing) v.play().catch(() => {});
    else v.pause();
  }, [playing, i]);

  // progress bar follows the video
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const v = vid.current;
      if (v && bar.current && v.duration) bar.current.style.width = `${(v.currentTime / v.duration) * 100}%`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [i]);

  if (!n) return null;
  const s = STORIES[i];
  const prev = STORIES[(i - 1 + n) % n];
  const next = STORIES[(i + 1) % n];

  const onKey = (e) => {
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  };

  return (
    <Reveal className="stage">
      <p className="fmt">
        <span className="fdot" />
        Stories · 9:16
      </p>
      <div className="deck" ref={boxRef}>
        {n > 1 && (
          <button
            type="button"
            className="peek prev"
            aria-label="Previous story"
            onClick={() => go(-1)}
            style={prev.poster ? { backgroundImage: `url(${prev.poster})` } : undefined}
          />
        )}
        <div
          className="phone"
          tabIndex={0}
          role="group"
          aria-roledescription="story player"
          aria-label="Story ads. Tap left or right to move."
          onKeyDown={onKey}
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onPointerDown={(e) => e.pointerType === 'touch' && setHeld(true)}
          onPointerUp={(e) => e.pointerType === 'touch' && setHeld(false)}
          onPointerCancel={() => setHeld(false)}
        >
          <div className="bars">
            {STORIES.map((_, j) => (
              <i key={j} className={cx(j < i && 'done')}>
                <b ref={j === i ? bar : undefined} />
              </i>
            ))}
          </div>
          <div className="shead">
            <span className="sav">{(s.brand || 'A').charAt(0)}</span>
            <span>
              <b className={cx(!s.brand && 'text-[#FF8A8D]')}>{s.brand || NEED}</b>
              <small>Sponsored</small>
            </span>
          </div>
          <div className="slides">
            <div key={i} className={cx('slide on', s.wide && 'wide')}>
              <video
                ref={vid}
                src={s.video}
                poster={s.poster || undefined}
                muted={muted}
                playsInline
                preload="metadata"
                onEnded={() => go(1)}
                aria-label={`${s.brand || 'Story ad'}: ${s.note}`}
              />
            </div>
          </div>
          <button type="button" className="tap l" aria-label="Previous story" onClick={() => go(-1)} />
          <button type="button" className="tap r" aria-label="Next story" onClick={() => go(1)} />
          <button
            type="button"
            className="snd"
            aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
            aria-pressed={!muted}
            onClick={() => {
              setMuted((m) => !m);
              vid.current?.play().catch(() => {});
            }}
          >
            {muted ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M11 5 6 9H2v6h4l5 4V5z" />
                <path d="m23 9-6 6M17 9l6 6" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M11 5 6 9H2v6h4l5 4V5z" />
                <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
              </svg>
            )}
          </button>
          <span className="scta">Shop now</span>
        </div>
        {n > 1 && (
          <button
            type="button"
            className="peek next"
            aria-label="Next story"
            onClick={() => go(1)}
            style={next.poster ? { backgroundImage: `url(${next.poster})` } : undefined}
          />
        )}
      </div>
      <div className="scap">
        <span className="num font-mono">
          {pad(i + 1)} / {pad(n)}
        </span>
        <span>{s.note}</span>
      </div>
    </Reveal>
  );
}

// ── Feed wall ────────────────────────────────────────────────────────────
const SPEEDS = ['46s', '54s', '50s'];

function Wall({ onOpen }) {
  const phone = useMedia('(max-width: 700px)');
  const [paused, setPaused] = useState(false);
  const cols = phone ? 2 : 3;
  const columns = Array.from({ length: cols }, (_, c) => FEED.map((f, k) => ({ f, k })).filter((x) => x.k % cols === c));

  return (
    <Reveal d={2} className="wallbox">
      <p className="fmt">
        <span className="fdot" />
        Feed posts · 1:1
      </p>
      <div
        className={cx('wall', paused && 'paused')}
        aria-label="Feed post ads"
        onClick={(e) => {
          if (!e.target.closest('.tile1')) setPaused((p) => !p);
        }}
      >
        {columns.map((items, c) => (
          <div key={c} className={cx('wcol', c % 2 === 1 && 'rev')} style={{ '--d': phone ? `${parseInt(SPEEDS[c], 10) * 0.8}s` : SPEEDS[c] }}>
            {[0, 1].map((copy) =>
              items.map(({ f, k }) => (
                <button
                  key={`${copy}-${k}`}
                  type="button"
                  className="tile1"
                  aria-hidden={copy === 1 ? 'true' : undefined}
                  tabIndex={copy === 1 ? -1 : undefined}
                  aria-label={copy === 0 ? `View ad: ${f.brand || NEED}, ${f.note}` : undefined}
                  onClick={() => onOpen(k)}
                >
                  <Photo src={f.src} alt="" loading="lazy" />
                  <span className="tc">
                    <span className={cx('tb', !f.brand && 'need')}>{f.brand || NEED}</span>
                    {f.note}
                  </span>
                </button>
              )),
            )}
          </div>
        ))}
        <span className="stopped" aria-hidden="true">
          Scroll stopped. That's the job.
        </span>
      </div>
    </Reveal>
  );
}

// ── Lightbox for feed posts ──────────────────────────────────────────────
function Lightbox({ index, onClose, onMove }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onMove(1);
      if (e.key === 'ArrowLeft') onMove(-1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onMove]);

  const f = FEED[index];
  return (
    <div className="lbx on" role="dialog" aria-modal="true" aria-label={`${f.brand || NEED}: ${f.note}`} onClick={onClose}>
      <figure className="lx-f" onClick={(e) => e.stopPropagation()}>
        <div className="lx-m r1">
          <Photo src={f.src} alt={`${f.brand || 'Ad'}: ${f.note}`} />
        </div>
        <figcaption>
          <b className={cx(!f.brand && '!text-[#FF8A8D]')}>{f.brand || NEED}</b> · {f.note}
        </figcaption>
      </figure>
      <button type="button" className="lx-c" aria-label="Close" onClick={onClose}>
        ×
      </button>
      {FEED.length > 1 && (
        <>
          <button
            type="button"
            className="lx-n p"
            aria-label="Previous ad"
            onClick={(e) => {
              e.stopPropagation();
              onMove(-1);
            }}
          >
            ‹
          </button>
          <button
            type="button"
            className="lx-n n"
            aria-label="Next ad"
            onClick={(e) => {
              e.stopPropagation();
              onMove(1);
            }}
          >
            ›
          </button>
        </>
      )}
    </div>
  );
}

export default function CreativeArchive() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const move = useCallback((d) => setOpen((x) => (x + d + FEED.length) % FEED.length), []);
  if (!STORIES.length && !FEED.length) return null;

  return (
    <Band id="creatives" tone="dark" className="crea">
      <ChapterLabel section="creatives" />
      <div className="crea-hd">
        <Reveal as="h2">
          These stopped the scroll. Then they <K>paid the rent.</K>
        </Reveal>
        <Reveal as={Lede} d={2}>
          A few of the statics and stories we've made for our brands. Every one was briefed from ad data, not a mood
          board.
          <C>
            <span>
              <span className="hv">Hover the wall to stop the scroll.</span>
              <span className="tp">Tap the wall to stop the scroll.</span> That's literally the job.
            </span>
          </C>
        </Reveal>
      </div>

      <div className={cx('crea-grid', !(STORIES.length && FEED.length) && '!grid-cols-1')}>
        {STORIES.length > 0 && <Stories />}
        {FEED.length > 0 && <Wall onOpen={setOpen} />}
      </div>

      <Reveal className="cta mt-12 flex justify-center">
        <Button book where="creatives">
          I want ads like these
        </Button>
      </Reveal>

      {open !== null && <Lightbox index={open} onClose={close} onMove={move} />}
    </Band>
  );
}
