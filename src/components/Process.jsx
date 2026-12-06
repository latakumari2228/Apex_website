import { useEffect, useRef, useState } from 'react';
import { cx } from '../lib/fx.js';
import Band, { Wrap } from './ui/Band.jsx';
import Reveal from './ui/Reveal.jsx';
import ChapterLabel from './ui/ChapterLabel.jsx';
import { C, K, M, X } from './ui/Text.jsx';

const STEPS = [
  {
    title: 'Find the USP.',
    body: (
      <>
        We dig until we find the real reason people should buy from you, and the pain it solves.
        <C>Spoiler: "premium quality" isn't one.</C>
      </>
    ),
  },
  {
    title: 'Find the story.',
    body: (
      <>Every founder has a reason they started. We find yours and turn it into ads people actually watch to the end.</>
    ),
  },
  {
    title: 'Educate the founder.',
    body: (
      <>
        We show you where your money is leaking and what to stop paying for.{' '}
        <M>We'd rather you understand your own numbers.</M>
        <C>Some agencies hide this.</C>
      </>
    ),
  },
  {
    title: 'Play the long game.',
    body: (
      <>
        Low risk, high profit, <X>no "let's burn ₹5 lakh and see".</X> Good brands take years, not weeks.
      </>
    ),
  },
  {
    title: 'Apply the 80/20 rule.',
    body: <>20% of products and ads drive 80% of results. We find that 20% and put the budget there.</>,
  },
  {
    title: 'Go all in.',
    body: (
      <>
        Once we hit product-market fit and the numbers hold, we scale hard.<C>That's the fun part.</C>
      </>
    ),
  },
];

export default function Process() {
  const box = useRef(null);
  const stepRefs = useRef([]);
  const [fill, setFill] = useState(0);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const vh = window.innerHeight;
      const r = box.current.getBoundingClientRect();
      setFill(Math.max(0, Math.min(r.height - 16, vh * 0.6 - r.top)));
      let n = 0;
      stepRefs.current.forEach((s, i) => {
        if (s && s.getBoundingClientRect().top < vh * 0.62) n = i + 1;
      });
      setLit(n);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <Band id="process" tone="dark" wrap={false}>
      <Wrap className="mt-2.5 grid grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] gap-16 tab:grid-cols-1 tab:gap-9">
        <div className="sticky top-[120px] self-start tab:static">
          <ChapterLabel section="process" reveal={false} />
          <h2>
            Our 6-step process. Yes, it has steps. No, none of them is <K>"boost the post".</K>
          </h2>
          <div className="mt-[30px] font-mono text-[15px] text-slate2 mob:hidden">
            <b className="mb-1.5 block text-[44px] font-medium leading-none tracking-[-.04em] text-white">
              {Math.max(1, lit)}/6
            </b>
            steps lit up as you scroll
          </div>
        </div>

        <div ref={box} className="relative pl-10 mob:pl-[34px]">
          <span className="absolute bottom-2 left-[11px] top-2 w-0.5 rounded-sm bg-line2" />
          <span
            className="absolute left-[11px] top-2 w-0.5 rounded-sm bg-gradient-to-b from-sky to-blue"
            style={{ height: fill }}
          />
          {STEPS.map((s, i) => {
            const on = i < lit;
            return (
              <div
                key={s.title}
                ref={(el) => (stepRefs.current[i] = el)}
                className={cx(
                  'relative pb-14 pt-2 transition-opacity duration-500 last:pb-0 mob:pb-10 mob:last:pb-0',
                  on ? 'opacity-100' : 'opacity-[.38]'
                )}
              >
                <span
                  className={cx(
                    'absolute -left-9 top-3 h-4 w-4 rounded-full border-2 transition-all duration-[400ms]',
                    on ? 'border-sky bg-blue shadow-[0_0_18px_rgba(143,176,255,.7)]' : 'border-[#3A4357] bg-ink'
                  )}
                />
                <span className="text-sm font-semibold text-sky">Step {i + 1}</span>
                <h3 className="mt-1 text-[clamp(24px,2.4vw,32px)]">{s.title}</h3>
                <p className="mt-2.5 max-w-[50ch] text-haze">{s.body}</p>
              </div>
            );
          })}
        </div>
      </Wrap>
      <Wrap>
        <Reveal
          as="p"
          className="mt-12 max-w-[32ch] text-[clamp(22px,2.4vw,30px)] font-medium leading-[1.35] tracking-[-.02em] mob:text-[21px]"
        >
          And a dedicated team runs all six steps, not <X>one person juggling 15 brands</X> and a nervous breakdown.
        </Reveal>
      </Wrap>
    </Band>
  );
}
