import { useState } from 'react';
import { cx } from '../lib/fx.js';
import Band from './ui/Band.jsx';
import Reveal from './ui/Reveal.jsx';
import ChapterLabel from './ui/ChapterLabel.jsx';
import Button, { Cta, Small } from './ui/Button.jsx';
import { C, Hn, K, Lede, M } from './ui/Text.jsx';

const MAXL = 200;
const toL = (v) => Math.pow(MAXL, v / 1000);
const fromL = (l) => Math.round((1000 * Math.log(l)) / Math.log(MAXL));
const fmt = (l) =>
  l >= 100
    ? `₹${(l / 100).toFixed(l >= 1000 ? 0 : 1).replace('.0', '')} Cr`
    : `₹${l < 10 ? l.toFixed(1).replace('.0', '') : Math.round(l)}L`;
const phaseOf = (l) => (l < 10 ? 0 : l < 50 ? 1 : 2);

const PHASES = [
  {
    seg: ['Phase 1', 'Under ₹10L'],
    flex: '0 0 43.5%',
    mid: 5,
    title: 'The "fight or die trying" phase.',
    desc: "You're still working out who buys, why they buy and whether that ad was luck. Every rupee feels important, and the data isn't clear yet.",
    approach: 'paid-ads heavy. Find what works, fast.',
    list: [
      'Who your customers really are, and which channels reach them cheapest',
      'What your brand stands for, beyond "premium quality"',
      'Your real numbers: ideal ROAS, a healthy CAC and the KPIs that matter',
      "Which creatives work for your product (we test, so you don't guess)",
      "Website conversion basics, so traffic doesn't leak",
      'Proper tracking, so every decision is based on real data',
    ],
  },
  {
    seg: ['Phase 2', '₹10–50L'],
    flex: '0 0 30%',
    mid: 22,
    title: 'The "it works, now why is everything breaking?" phase.',
    desc: 'The product works. Now inventory, returns and repeat customers are the bottleneck, and scaling ads alone stops working.',
    approach: 'profitable growth. Scale what works, and fix what breaks as you grow.',
    list: [
      'Will your unit economics get better or worse as you scale?',
      <>
        Cutting RTOs and cancellations <Hn>COD is a lifestyle, apparently</Hn>
      </>,
      'Retention systems: email, WhatsApp and CRM that bring buyers back',
      'LTV:CAC, CAC payback and whether to launch new products',
      'Creative analytics: testing editing styles to keep lowering CAC',
      'UX and conversion become the priority, because small gains are now big money',
    ],
  },
  {
    seg: ['Phase 3', '₹50L+'],
    flex: '1',
    mid: 100,
    title: 'The "customers love you, now don\'t mess it up" phase.',
    desc: 'You\'re a real brand now. The question changes from "how do we grow?" to "how do we grow without just spending more?"',
    approach: 'compound growth. Build the brand people search for by name.',
    list: [
      'Increasing revenue without increasing ad spend',
      'Community and loyalty programmes',
      'Affiliates, whitelisting and creator partnerships',
      'Product and brand integration partnerships',
      'Paid PR and SEO',
      <>
        Hiring your in-house brand and marketing team <Hn>yes, we'll help you need us less</Hn>
      </>,
    ],
  },
];

export default function Phases() {
  const [v, setV] = useState(511);
  const l = toL(v);
  const f = fmt(l);
  const ph = phaseOf(l);
  const P = PHASES[ph];

  return (
    <Band id="phases" tone="mist">
      <ChapterLabel section="phases" />
      <Reveal as="h2">
        Every brand is in one of three phases. Which one's <K>keeping you up at night?</K>
      </Reveal>
      <Reveal as={Lede}>
        Different revenue, different problems.{' '}
        <C>A ₹5L brand and an ₹80L brand shouldn't get the same strategy. You'd be surprised how often they do.</C>
      </Reveal>

      <Reveal className="mt-[52px] rounded-[26px] border border-line bg-white p-[clamp(22px,3vw,40px)] mob:rounded-[20px] mob:p-[18px]">
        <div className="flex flex-wrap items-baseline justify-between gap-2.5">
          <label htmlFor="rev" className="text-base font-medium text-slate">
            Drag to your monthly revenue
          </label>
          <output
            htmlFor="rev"
            className="font-mono text-[clamp(38px,5vw,64px)] font-medium leading-none tracking-[-.04em] text-blue"
          >
            {f} <small className="text-[.38em] tracking-normal text-slate">/ month</small>
          </output>
        </div>
        <input
          id="rev"
          type="range"
          min="0"
          max="1000"
          value={v}
          onChange={(e) => setV(+e.target.value)}
          aria-label="Your monthly revenue"
          className="range"
          style={{ '--p': `${v / 10}%` }}
        />
        <div className="mt-1.5 flex gap-1.5">
          {PHASES.map((p, i) => (
            <button
              key={p.seg[0]}
              type="button"
              aria-pressed={i === ph}
              onClick={() => setV(fromL(p.mid))}
              style={{ flex: p.flex }}
              className={cx(
                'min-h-[56px] cursor-pointer rounded-xl border-0 px-3.5 py-3 text-left transition-colors duration-300 mob:!flex-[1_1_0] mob:min-h-[52px] mob:px-2 mob:py-2.5',
                i === ph ? 'bg-ink text-white' : 'bg-mist'
              )}
            >
              <b className="block text-[15px] mob:text-[13.5px]">{p.seg[0]}</b>
              <span className={cx('text-[13px] mob:text-[11px]', i === ph ? 'text-slate2' : 'text-slate')}>
                {p.seg[1]}
              </span>
            </button>
          ))}
        </div>

        <div
          key={ph}
          className="mt-10 grid animate-fade-fast grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] gap-11 tab:grid-cols-1 tab:gap-9 mob:mt-[26px] mob:gap-5"
        >
          <div>
            <p className="font-serif text-[clamp(28px,3vw,40px)] italic leading-[1.12] tracking-[-.01em] text-blue mob:text-[26px]">
              {P.title}
            </p>
            <p className="mt-3.5 text-[17px] text-slate">{P.desc}</p>
            <p className="mt-[22px] text-[17px]">
              <b>Approach:</b> <M>{P.approach}</M>
            </p>
          </div>
          <ul className="m-0 grid list-none gap-0.5 p-0">
            {P.list.map((t, i) => (
              <li
                key={i}
                className="grid animate-rise grid-cols-[28px_minmax(0,1fr)] gap-2.5 border-b border-line py-3 text-base leading-[1.45]"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <i className="mt-px grid h-[22px] w-[22px] place-items-center rounded-[7px] bg-blue/[.12] not-italic text-blue">
                  ✓
                </i>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal as={Cta}>
        <Button book where="phases" block>
          Book my audit for a {f} brand
        </Button>
        <Small>Not sure which phase you're in? We'll work it out together on the call.</Small>
      </Reveal>
    </Band>
  );
}
