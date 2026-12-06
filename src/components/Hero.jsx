import { useEffect, useState } from 'react';
import { reduceMotion } from '../lib/fx.js';
import { toEmbedUrl } from '../lib/links.js';
import { VIDEO } from '../config/site.js';
import { VIDEO_FILE } from '../assets/index.js';
import Band, { Wrap } from './ui/Band.jsx';
import Button, { Cta, Small } from './ui/Button.jsx';
import { C, K, Lede } from './ui/Text.jsx';
import { Play } from './ui/Icons.jsx';
import Header from './Header.jsx';

const EMBED = toEmbedUrl(VIDEO.url);
const FILE = VIDEO_FILE || (/\.(mp4|webm|mov)(\?|$)/i.test(VIDEO.url) ? VIDEO.url : '');
const HAS_VIDEO = Boolean(EMBED || FILE);

const HEADLINE = "We've been scaling D2C brands for 7 years.";

export default function Hero() {
  const [go, setGo] = useState(reduceMotion);
  const [punch, setPunch] = useState(reduceMotion);
  const [playing, setPlaying] = useState(false);
  const [pct, setPct] = useState(0);
  const [mins, setMins] = useState(null);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const a = setTimeout(() => setGo(true), 500);
    const b = setTimeout(() => setPunch(true), 1500);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    if (HAS_VIDEO) {
      const n = setTimeout(() => setPct(100), 30000);
      return () => clearTimeout(n);
    }
    const t = setInterval(() => {
      setPct((p) => {
        const n = Math.min(100, p + 2);
        if (n >= 100) clearInterval(t);
        return n;
      });
    }, 70);
    return () => clearInterval(t);
  }, [playing]);

  const words = HEADLINE.split(' ');

  return (
    <Band id="top" tone="dark" wrap={false} className="hero overflow-hidden pb-[110px] pt-0 mob:pb-[72px] mob:pt-0">
      <Header />
      <Wrap className="relative flex flex-col items-center text-center">
        <h1 className="max-w-[16ch]">
          {words.map((w, i) => (
            <span key={i}>
              <span
                className={`inline-block transition-[opacity,transform] duration-700 ease-reveal ${
                  go ? 'translate-y-0 opacity-100' : 'translate-y-[.35em] opacity-0'
                }`}
                style={{ transitionDelay: `${i * 0.07}s` }}
              >
                {w}
              </span>
              {i < words.length - 1 && ' '}
            </span>
          ))}
        </h1>
        <p className="mt-3 font-serif text-[clamp(32px,4.6vw,62px)] italic leading-[1.12] tracking-[-.015em] text-white mob:text-[clamp(28px,8vw,34px)]">
          In agency years, that's <span className={`pm ${punch ? 'in' : ''}`}>basically a century.</span>
        </p>
        <Lede className="mx-auto mt-7 text-center mob:[text-wrap:balance]">
          We take on fewer brands than we could, put a full team on each one, and <K>grow it like it's our own.</K>
          <C>Not the most efficient way to run an agency. It has worked for seven years, though.</C>
        </Lede>

        <p className="mt-[60px] max-w-[60ch] text-[15px] text-haze mob:mt-10 mob:text-sm">
          Watch this before you book. {mins ? `It's ${mins} minute${mins > 1 ? 's' : ''}, and it's` : "It's"} the
          closest thing to an audit you'll get without getting on a call.
        </p>

        <div
          id="vsl"
          className="vsl relative mt-4 aspect-video w-full max-w-[980px] overflow-hidden rounded-3xl mob:rounded-[18px]"
        >
          <span className="absolute left-6 top-5 text-left text-sm text-ice xs:hidden">Vol. 07 · The cover story</span>
          <button
            type="button"
            aria-label="Play the video"
            onClick={() => setPlaying(true)}
            className="absolute inset-0 z-[5] m-auto grid h-[104px] w-[104px] cursor-pointer place-items-center rounded-full border-0 bg-white text-blue shadow-[0_0_0_14px_rgba(255,255,255,.14),0_20px_50px_rgba(0,0,0,.35)] transition-transform duration-300 hover:scale-[1.06] xs:h-[76px] xs:w-[76px]"
          >
            <Play />
          </button>
          {VIDEO.poster && !playing && (
            <img src={VIDEO.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
          )}
          {FILE && !EMBED && !playing && !VIDEO.poster && (
            <video
              src={`${FILE}#t=0.5`}
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              onLoadedMetadata={(e) => setMins(Math.max(1, Math.round(e.currentTarget.duration / 60)))}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-60"
            />
          )}
          {playing && EMBED && (
            <iframe
              src={EMBED}
              title="Apex Consulting video"
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
              className="absolute inset-0 z-10 h-full w-full border-0"
            />
          )}
          {playing && !EMBED && FILE && (
            <video
              src={FILE}
              poster={VIDEO.poster || undefined}
              autoPlay
              controls
              playsInline
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                if (v.duration) setPct(Math.round((v.currentTime / v.duration) * 100));
              }}
              className="absolute inset-0 z-10 h-full w-full bg-black object-cover"
            />
          )}
          {!HAS_VIDEO && (
            <>
              <p
                className={`absolute bottom-16 left-6 right-6 text-[15px] text-white transition-opacity duration-[400ms] ${playing ? 'opacity-100' : 'opacity-0'}`}
              >
                The full video is coming soon. Book the call and we'll walk you through it live.
              </p>
              <div className="absolute bottom-[22px] left-6 right-6 flex items-center gap-3.5 font-mono text-[13px] text-ice">
                <span>audit loading</span>
                <span className="h-1 flex-1 overflow-hidden rounded bg-white/[.18]">
                  <i
                    className="block h-full bg-lime transition-[width] duration-300 ease-linear"
                    style={{ width: `${pct}%` }}
                  />
                </span>
                <span>{pct}%</span>
              </div>
            </>
          )}
        </div>

        <Cta center className="!mt-[34px]">
          <Button book where="hero" size="big" block id="heroBtn" nudge={pct >= 76}>
            Book my free growth audit
          </Button>
          <Small>
            30 minutes. You'll know what to fix next, whether or not you work with us.
            <C>Honestly, it's also our best sales pitch.</C>
          </Small>
        </Cta>
      </Wrap>
    </Band>
  );
}
