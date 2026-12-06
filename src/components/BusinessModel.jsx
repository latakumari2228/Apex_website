import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView.js';
import { cx } from '../lib/fx.js';
import Band from './ui/Band.jsx';
import Reveal, { revealClass } from './ui/Reveal.jsx';
import ChapterLabel from './ui/ChapterLabel.jsx';
import Button, { Cta } from './ui/Button.jsx';
import CountUp from './ui/CountUp.jsx';
import { C, Hn, K, Lede, M } from './ui/Text.jsx';

const ROLES = [
  'Meta strategist',
  'Meta ads executive',
  'Copywriter',
  '2 graphic designers',
  'Video editor',
  'Retention marketer',
  'Operations manager',
  'PR & influencers',
];

const ORBIT = Array.from({ length: 15 }, (_, i) => {
  const a = (i / 15) * Math.PI * 2;
  return { i, x: 50 + 41 * Math.cos(a), y: 50 + 41 * Math.sin(a), you: i === 4, n: i < 4 ? i + 1 : i };
});

const teamLayout = (narrow) =>
  ROLES.map((r, i) => {
    const a = -Math.PI / 2 + (i / ROLES.length) * Math.PI * 2;
    return {
      r,
      x: 50 + (narrow ? 32 : 41) * Math.cos(a),
      y: 50 + (narrow ? 41 : 42) * Math.sin(a),
      delay: 0.15 + i * 0.12,
    };
  });

const NARROW = '(max-width: 699px)';

function useNarrow() {
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia(NARROW).matches);
  useEffect(() => {
    const mq = window.matchMedia(NARROW);
    const on = () => setNarrow(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return narrow;
}

const PILLARS = [
  {
    fig: { to: 4 },
    small: "new brands a quarter. That's it.",
    title: 'Quality over quantity',
    body: (
      <>
        We can get more clients any time we want. <Hn>that's the humble part.</Hn> But one brand we can grow properly is
        worth more to us than three we can only manage. So we're picky, and once you're in, you get all of us.
      </>
    ),
  },
  {
    fig: { to: 9 },
    small: 'specialists on your brand',
    title: 'A real team on every brand',
    sub: 'Not one overworked "account manager".',
    body: (
      <>
        A Meta strategist, a Meta ads executive, a copywriter, two graphic designers, a video editor, a retention
        marketer, an operations manager and a PR &amp; influencer manager. You'll know their names.{' '}
        <M>They'll know your SKUs better than your warehouse does.</M>
      </>
    ),
  },
  {
    fig: { to: 78, pre: '₹', suf: ' Cr+' },
    title: 'Seven years of lessons',
    sub: 'Seven years, which is a geological age in Indian D2C.',
    body: (
      <>
        We've lived through iOS 14, three Meta algorithm "updates", COD return chaos and every "Meta ads are dead"
        LinkedIn post. They aren't. We've just spent ₹78 Cr+ learning exactly when they work.{' '}
        <M>Most of it in the last four years, so the lessons are fresh.</M>
      </>
    ),
  },
  {
    fig: { to: 1, pre: '₹', suf: ' Cr+' },
    small: 'a month, from a store we built ourselves',
    title: 'We run our own brands too',
    body: (
      <>
        Every strategy we sell you, we've already tested with our own money. Most agencies give advice.{' '}
        <M>We give advice that has already paid our rent.</M>
      </>
    ),
  },
];

const Core = ({ className, children }) => (
  <div
    className={cx(
      'absolute inset-0 m-auto grid h-[34%] w-[34%] place-items-center rounded-full p-2.5 text-center text-[13px] font-semibold leading-tight',
      className
    )}
  >
    {children}
  </div>
);

function Panel({ d, title, children, caption, wide }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={cx(
        'pan flex flex-col items-center rounded-3xl border border-line2 bg-ink-2 p-7 text-center mob:px-3.5 mob:py-5',
        revealClass(inView, d)
      )}
    >
      <h3 className="text-base font-medium tracking-normal text-slate2">{title}</h3>
      <div className={cx('relative mb-[18px] mt-[26px] aspect-square w-[min(390px,82vw)]', wide && 'mob:w-full')}>
        {children(inView)}
      </div>
      <p className="mt-auto text-base text-frost">{caption}</p>
    </div>
  );
}

export default function BusinessModel() {
  const team = teamLayout(useNarrow());

  return (
    <Band id="why" tone="dark" className="overflow-hidden">
      <ChapterLabel section="why" />
      <Reveal as="h2">
        We could take on 3x more brands. We <K>just don't want to.</K>
      </Reveal>
      <Reveal as={Lede}>
        Most agencies grow by adding clients. We grow by growing the clients we already have. It's a slower way to build
        an agency, and a much better deal for you.
      </Reveal>

      <div className="mt-14 grid grid-cols-2 gap-5 mob:grid-cols-1">
        <Panel
          title={
            <>
              Your brand at a <b className="font-semibold text-white">typical agency</b>
            </>
          }
          caption={
            <>
              One account manager. Fifteen brands.{' '}
              <span className="ml-1 inline-block rounded-full bg-red px-3 py-[3px] font-semibold text-white">
                You're the red one.
              </span>
              <C className="!mt-2">Your WhatsApp message is 47th in the queue.</C>
            </>
          }
        >
          {() => (
            <>
              <div className="absolute inset-0 animate-orbit">
                {ORBIT.map((o) => (
                  <i
                    key={o.i}
                    className={cx('absolute -translate-x-1/2 -translate-y-1/2 not-italic', o.you && 'z-[3]')}
                    style={{ left: `${o.x}%`, top: `${o.y}%` }}
                  >
                    {o.you ? (
                      <span className="block animate-orbit-you whitespace-nowrap rounded-full border border-red bg-red px-3 py-1.5 text-[12.5px] font-semibold text-white">
                        Your brand
                      </span>
                    ) : (
                      <span className="block animate-orbit-rev whitespace-nowrap rounded-full border border-white/[.07] bg-steel px-[9px] py-1 text-[11px] font-semibold text-[#8E97AD] sm6:px-[7px] sm6:py-[3px] sm6:text-[10.5px]">
                        <b className="font-semibold sm6:hidden">Brand {o.n}</b>
                        <b className="hidden font-semibold sm6:inline">#{o.n}</b>
                      </span>
                    )}
                  </i>
                ))}
              </div>
              <Core className="bg-steel text-frost">1 account manager</Core>
            </>
          )}
        </Panel>

        <Panel
          d={2}
          wide
          title={
            <>
              Your brand at <b className="font-semibold text-white">Apex</b>
            </>
          }
          caption={
            <>
              9 specialists. One brand.{' '}
              <span className="ml-1 inline-block rounded-full bg-blue px-3 py-[3px] font-semibold text-white">
                Yours.
              </span>
              <C className="!mt-2">And yes, they reply on WhatsApp.</C>
            </>
          }
        >
          {(inView) => (
            <>
              <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
                {team.map((t) => (
                  <line
                    key={t.r}
                    x1="50%"
                    y1="50%"
                    x2={`${t.x}%`}
                    y2={`${t.y}%`}
                    stroke="rgba(143,176,255,.35)"
                    strokeWidth="1.5"
                    strokeDasharray="4 5"
                  />
                ))}
              </svg>
              <Core className="bg-blue text-white shadow-[0_0_60px_rgba(37,93,200,.7)] mob:h-[26%] mob:w-[26%] mob:text-[11.5px]">
                Your brand
              </Core>
              {team.map((t) => (
                <span
                  key={t.r}
                  className="absolute whitespace-nowrap rounded-full bg-white px-2.5 py-1.5 text-xs font-semibold text-ink shadow-[0_10px_24px_-10px_rgba(0,0,0,.5)] transition-[transform,opacity] duration-[600ms] ease-pop mob:px-2 mob:py-[5px] mob:text-[10.5px]"
                  style={{
                    left: `${t.x}%`,
                    top: `${t.y}%`,
                    transitionDelay: `${t.delay}s`,
                    opacity: inView ? 1 : 0,
                    transform: `translate(-50%,-50%) scale(${inView ? 1 : 0.4})`,
                  }}
                >
                  {t.r}
                </span>
              ))}
            </>
          )}
        </Panel>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-5 mob:grid-cols-1">
        {PILLARS.map((p, i) => (
          <Reveal
            key={p.title}
            d={i % 2 ? 2 : 1}
            tx="transition-[opacity,border-color,transform] duration-300"
            className="rounded-3xl border border-line2 bg-ink-2 p-8 hover:-translate-y-[3px] hover:border-sky/40 mob:p-6"
          >
            <div className="flex flex-wrap items-baseline gap-2 text-[clamp(40px,4.6vw,62px)] font-semibold leading-none tracking-[-.04em] text-white mob:text-[46px]">
              <CountUp {...p.fig} className="!font-sans font-semibold tracking-[-.035em] tabular-nums" />
              {p.small && (
                <small className="font-sans text-lg font-medium leading-[1.3] tracking-normal text-slate2 mob:text-base">
                  {p.small}
                </small>
              )}
            </div>
            <h3 className="mt-[18px] text-[21px]">{p.title}</h3>
            {p.sub && <p className="mt-1 font-serif text-[19px] italic leading-[1.35] text-sky">{p.sub}</p>}
            <p className="mt-3 text-base text-haze">{p.body}</p>
          </Reveal>
        ))}
      </div>

      <Reveal
        as="p"
        className="mt-12 max-w-[32ch] text-[clamp(22px,2.4vw,30px)] font-medium leading-[1.35] tracking-[-.02em] mob:text-[21px]"
      >
        So no, we're not the cheapest. We're just <M>the ones you won't have to replace in 6 months.</M>
      </Reveal>
      <Reveal as={Cta}>
        <Button book where="business-model" block>
          See if we're a fit
        </Button>
      </Reveal>
    </Band>
  );
}
