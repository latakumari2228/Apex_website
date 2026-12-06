import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { cx, reduceMotion, smooth } from '../lib/fx.js';
import { RESULT_SHOTS } from '../assets/index.js';
import Band from './ui/Band.jsx';
import Reveal from './ui/Reveal.jsx';
import ChapterLabel from './ui/ChapterLabel.jsx';
import Button from './ui/Button.jsx';
import { Check } from './ui/Icons.jsx';
import { C, Ci, K, Lede, M } from './ui/Text.jsx';

const CASES = [
  {
    tab: "Women's Wear",
    big: (
      <>
        $100K in sales in <K className="!text-[1em]">100 days.</K>
      </>
    ),
    tiles: [
      ['2.1x', '4.7x', 'ROAS'],
      ['1x', '2.5x', 'Returning customers'],
      ['—', '+15K', 'Organic followers in 100 days'],
    ],
    chart: { from: 2.1, to: 4.7, unit: 'x', cap: 'ROAS, start to day 100' },
    challenge: 'Ad fatigue, 300+ variants to manage and a brand that had to stay premium while selling hard.',
    did: [
      'Built a buying journey instead of shouting "SALE" at people',
      'Organised a 300+ variant catalogue so customers could actually find things',
      'Used influencers to create a steady stream of organic content for ads',
      'Set up WhatsApp and email retention, which is where the returning customers came from',
    ],
    quote: null,
    proof: { src: RESULT_SHOTS.salesDashboard, caption: 'Sales dashboard, October 2024' },
  },
  {
    tab: 'Tech Accessories',
    big: (
      <>
        ₹2.5L → ₹45L MRR in <K className="!text-[1em]">11 months.</K>
      </>
    ),
    note: 'That works out to 18x. We checked the maths twice.',
    tiles: [
      ['₹2.5L', '₹45L', 'Monthly revenue'],
      ['—', '4.5x', 'ROAS, consistently'],
      ['—', '+45%', 'Organic sales'],
    ],
    chart: { from: 2.5, to: 45, unit: 'L', pre: '₹', cap: 'Monthly revenue, month 0 to month 11' },
    challenge: "Buyers didn't trust the brand yet, inventory was a guessing game and sales came in waves.",
    did: [
      'Made 50+ UGC pieces to build trust before asking for the sale',
      'Found the 20% of products driving 80% of sales and put the budget there',
      'Gave the brand a clear USP, so it stopped competing on price',
      'Built a WhatsApp and email retention system',
    ],
    quote: null,
    proof: null,
  },
  {
    tab: 'Our Own Store',
    big: (
      <>
        ₹1 Cr+ a month. <K className="!text-[1em]">Our money, our risk, our results.</K>
      </>
    ),
    tiles: [
      [null, null, 'Months to ₹1 Cr'],
      [null, null, 'ROAS'],
      [null, null, 'Orders a month'],
    ],
    side: {
      title: "Why it's here",
      text: (
        <span className="text-[19px]">
          This is where we test things before we suggest them to you. If it doesn't work on our store, you never hear
          about it. <M>If it does, you get it first.</M>
        </span>
      ),
    },
  },
];

function Chart({ from, to, unit = '', pre = '', cap }) {
  const box = useRef(null);
  const line = useRef(null);
  const gid = `ga${useId().replace(/:/g, '')}`;
  const [size, setSize] = useState({ W: 0, H: 0 });

  useEffect(() => {
    const el = box.current;
    const ro = new ResizeObserver(() => setSize({ W: el.clientWidth, H: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { W, H } = size;
  const pad = { l: 18, r: 70, t: 44, b: 26 };
  const n = 24;
  const pts = W
    ? Array.from({ length: n + 1 }, (_, i) => {
        const p = i / n;
        const v = from + (to - from) * smooth(p);
        return [
          pad.l + p * (W - pad.l - pad.r),
          H - pad.b - ((v - from) / (to - from)) * (H - pad.t - pad.b) * 0.92 - 6,
        ];
      })
    : [];
  const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ');

  useLayoutEffect(() => {
    const ln = line.current;
    if (!ln || !W || reduceMotion) return;
    const L = ln.getTotalLength();
    ln.style.transition = 'none';
    ln.style.strokeDasharray = L;
    ln.style.strokeDashoffset = L;
    ln.getBoundingClientRect();
    ln.style.transition = 'stroke-dashoffset 1.6s cubic-bezier(.3,.7,.2,1)';
    ln.style.strokeDashoffset = 0;
  }, [W, H]);

  return (
    <div
      ref={box}
      className="relative mt-4 h-[210px] overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-white to-mist mob:h-[180px]"
    >
      <span className="absolute left-3.5 top-2.5 text-[12.5px] text-slate">{cap}</span>
      {W > 0 && (
        <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#255DC8" stopOpacity=".22" />
              <stop offset="1" stopColor="#255DC8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${d} L${pts[n][0].toFixed(1)} ${H - pad.b} L${pad.l} ${H - pad.b} Z`} fill={`url(#${gid})`} />
          <path ref={line} d={d} fill="none" stroke="#255DC8" strokeWidth="3" strokeLinecap="round" />
          <circle cx={pts[0][0]} cy={pts[0][1]} r="5" fill="#fff" stroke="#98A1B8" strokeWidth="2" />
          <circle cx={pts[n][0]} cy={pts[n][1]} r="7" fill="#255DC8" stroke="#fff" strokeWidth="3" />
          <text
            x={pts[0][0] + 10}
            y={pts[0][1] - 10}
            fontFamily="JetBrains Mono, monospace"
            fontSize="13"
            fill="#5B6275"
          >
            {pre}
            {from}
            {unit}
          </text>
          <text
            x={pts[n][0] + 12}
            y={pts[n][1] + 5}
            fontFamily="JetBrains Mono, monospace"
            fontSize="15"
            fontWeight="500"
            fill="#255DC8"
          >
            {pre}
            {to}
            {unit}
          </text>
        </svg>
      )}
    </div>
  );
}

const Block = ({ last, title, children }) => (
  <div className={cx('py-[22px] first:pt-0', !last && 'border-b border-line')}>
    {title && <h4 className="m-0 mb-2 text-[13px] font-semibold text-slate">{title}</h4>}
    {children}
  </div>
);

function CasePanel({ c, active, onTouch }) {
  const [after, setAfter] = useState(true);
  const tiles = c.tiles.filter((t) => t[1] !== null);
  const hasSwitch = tiles.some((t) => t[0] !== null);

  return (
    <div
      role="tabpanel"
      className={cx(
        'mt-10 grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-12 tab:grid-cols-1 tab:gap-9 mob:mt-7 mob:gap-7',
        active ? 'grid animate-fade' : 'hidden',
      )}
    >
      <div>
        <p className="text-[clamp(36px,4.6vw,60px)] font-semibold leading-[1.02] tracking-[-.04em] mob:text-[32px]">
          {c.big}
        </p>
        {c.note && <C>{c.note}</C>}
        {hasSwitch && (
          <div
            role="group"
            aria-label="Before or after Apex"
            className="mt-[26px] inline-flex rounded-full border border-line bg-mist p-1 mob:flex mob:w-full"
          >
            {[
              ['Before Apex', false],
              ['After Apex', true],
            ].map(([label, val]) => (
              <button
                key={label}
                type="button"
                aria-pressed={after === val}
                onClick={() => {
                  onTouch();
                  setAfter(val);
                }}
                className={cx(
                  'min-h-[44px] cursor-pointer rounded-full border-0 px-[18px] py-2.5 text-[15px] font-semibold mob:flex-1',
                  after === val ? 'bg-ink text-white' : 'bg-transparent text-slate',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        )}
        {tiles.length > 0 && (
          <div className={cx('grid grid-cols-3 gap-3 mob:gap-2 xxs:grid-cols-1', hasSwitch ? 'mt-4' : 'mt-7')}>
            {tiles.map(([b, a, label]) => {
              const up = hasSwitch && (after || b === null);
              return (
                <div key={label} className="rounded-2xl border border-line bg-white px-[18px] py-4 mob:px-4 mob:py-3.5">
                  <span
                    className={cx(
                      'block font-mono text-[clamp(22px,2.2vw,28px)] font-medium tracking-[-.03em] transition-colors duration-300 mob:text-xl',
                      up && 'text-blue',
                    )}
                  >
                    {after || b === null ? a : b}
                  </span>
                  <span className="mt-1 block text-sm leading-[1.35] text-slate mob:text-[12.5px]">{label}</span>
                </div>
              );
            })}
          </div>
        )}
        {c.chart && <Chart {...c.chart} />}
      </div>

      <div>
        {c.side ? (
          <Block last title={c.side.title}>
            <p>{c.side.text}</p>
          </Block>
        ) : (
          <>
            <Block title="The challenge">
              <p>{c.challenge}</p>
            </Block>
            <Block last={!c.quote && !c.proof} title="What we did">
              <ul className="m-0 grid list-none gap-2.5 p-0">
                {c.did.map((t, i) => (
                  <li
                    key={t}
                    className="grid animate-slidein grid-cols-[24px_minmax(0,1fr)] gap-2.5 text-base leading-[1.45]"
                    style={{ animationDelay: `${i * 0.12}s` }}
                  >
                    <Check className="mt-0.5 text-blue" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </Block>
            {c.quote && (
              <Block last={!c.proof}>
                <p className="font-serif text-[22px] italic leading-[1.35]">"{c.quote.text}"</p>
                <Ci>{c.quote.by}</Ci>
              </Block>
            )}
            {c.proof && (
              <Block last title="The proof">
                <a href={c.proof.src} target="_blank" rel="noopener noreferrer" className="block">
                  <img
                    src={c.proof.src}
                    alt={`${c.proof.caption} for ${c.tab}`}
                    loading="lazy"
                    className="w-full rounded-[14px] border border-line transition-transform duration-300 hover:scale-[1.01]"
                  />
                </a>
                <p className="mt-2 text-[13px] text-slate">{c.proof.caption}. Click to open full size.</p>
              </Block>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function Results() {
  const [active, setActive] = useState(0);
  const section = useRef(null);
  const tabRefs = useRef([]);
  const auto = useRef(null);

  const stopAuto = () => {
    clearInterval(auto.current);
    auto.current = null;
  };

  useEffect(() => {
    if (reduceMotion) return undefined;
    let cur = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !auto.current) {
          auto.current = setInterval(() => {
            cur = (cur + 1) % 2;
            setActive(cur);
          }, 8000);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(section.current);
    return () => {
      io.disconnect();
      stopAuto();
    };
  }, []);

  const go = (i, focus) => {
    stopAuto();
    setActive(i);
    if (focus) tabRefs.current[i]?.focus();
  };

  return (
    <Band id="results" ref={section}>
      <div onPointerDown={stopAuto}>
        <ChapterLabel section="results" />
        <Reveal as="h2">
          Results. The only part of an agency website anyone <K>actually believes.</K>
        </Reveal>
        <Reveal as={Lede}>
          Pick a brand. Each tab shows where they started, where they are now and what we actually did.{' '}
          <C>You won't find the word "impressions" anywhere.</C>
        </Reveal>

        <Reveal
          role="tablist"
          className="mt-11 flex flex-wrap gap-2 border-b border-line mob:grid mob:grid-cols-2 mob:border-b-0"
        >
          {CASES.map((c, i) => {
            const on = i === active;
            return (
              <button
                key={c.tab}
                ref={(el) => (tabRefs.current[i] = el)}
                role="tab"
                type="button"
                aria-selected={on}
                onClick={() => go(i)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') go((i + 1) % CASES.length, true);
                  if (e.key === 'ArrowLeft') go((i + CASES.length - 1) % CASES.length, true);
                }}
                className={cx(
                  '-mb-px flex min-h-[48px] flex-none cursor-pointer items-center gap-2 border-0 border-b-2 bg-transparent px-[18px] py-3.5 text-base font-semibold mob:m-0 mob:min-h-[46px] mob:justify-center mob:rounded-xl mob:border mob:px-2 mob:py-2.5 mob:text-[14.5px]',
                  on
                    ? 'border-blue text-ink mob:border-ink mob:bg-ink mob:text-white'
                    : 'border-transparent text-slate mob:border-line',
                )}
              >
                <span className={cx('h-2 w-2 rounded-full', on ? 'bg-blue mob:bg-lime' : 'bg-rule')} />
                {c.tab}
              </button>
            );
          })}
        </Reveal>

        {CASES.map((c, i) => (
          <CasePanel key={c.tab} c={c} active={i === active} onTouch={stopAuto} />
        ))}

        <Reveal className="mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-3xl bg-ink px-8 py-7 text-white mob:flex-col mob:items-start mob:p-[22px]">
          <p className="text-[clamp(20px,2vw,26px)] font-medium tracking-[-.02em]">Want your brand in the next tab?</p>
          <Button book where="results" className="mob:w-full mob:justify-center">
            Book my free growth audit
          </Button>
        </Reveal>
      </div>
    </Band>
  );
}
