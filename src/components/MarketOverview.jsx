import { useState } from 'react';
import { useInView } from '../hooks/useInView.js';
import { cx } from '../lib/fx.js';
import Band from './ui/Band.jsx';
import Reveal, { revealClass } from './ui/Reveal.jsx';
import ChapterLabel from './ui/ChapterLabel.jsx';
import { ApexLogo, XMark } from './ui/ApexLogo.jsx';
import { AgencyIcon } from './ui/Icons.jsx';
import { C, K, Lede, M, Pl } from './ui/Text.jsx';

const AGENCIES = [
  {
    icon: 'tag',
    dot: 'The ₹15K agency',
    x: 86,
    y: 16,
    flip: true,
    title: 'The ₹15K agency.',
    fake: '₹15K Digital™',
    text: 'Onboards you in 10 minutes.',
    punch: 'Forgets you in 10 days.',
  },
  {
    icon: 'screenshot',
    dot: 'The screenshot agency',
    x: 70,
    y: 36,
    flip: true,
    title: 'The screenshot agency.',
    fake: 'Impressions & Co.',
    text: 'Beautiful weekly reports.',
    punch: "Revenue isn't in them.",
  },
  {
    icon: 'guru',
    dot: 'The guru',
    x: 28,
    y: 20,
    flip: false,
    title: 'The guru.',
    fake: 'HustleGuru Academy',
    text: 'Has a course and a podcast.',
    punch: "Has never spent ₹10 lakh of anyone else's money.",
  },
  {
    icon: 'rocket',
    dot: 'The "we\'ll go viral" agency',
    x: 56,
    y: 24,
    flip: true,
    title: 'The "we\'ll go viral" agency.',
    fake: 'GoViral™ Media',
    text: 'Strategy: hope.',
    punch: 'Backup strategy: also hope.',
  },
];

export default function MarketOverview() {
  const [hl, setHl] = useState(null);
  const [mxRef, mxIn] = useInView();

  return (
    <Band id="market" tone="mist">
      <ChapterLabel section="market" />
      <Reveal as="h2">
        You've probably met the <K>other agencies</K> already.
      </Reveal>
      <Reveal as={Lede}>
        No judgement. Most founders we talk to have tried <K>at least one of them.</K>
      </Reveal>

      <div className="mt-14 grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-start gap-14 tab:grid-cols-1 tab:gap-9">
        <div
          ref={mxRef}
          className={cx(
            'relative aspect-square overflow-hidden rounded-[22px] border border-line bg-white',
            revealClass(mxIn)
          )}
        >
          <div className="mx-grid absolute inset-0 opacity-70" />
          <div className="absolute left-0 top-0 h-1/2 w-1/2 bg-[linear-gradient(135deg,rgba(37,93,200,.12),rgba(37,93,200,.02))]" />
          <div className="absolute bottom-0 left-1/2 top-0 w-px bg-rule" />
          <div className="absolute left-0 right-0 top-1/2 h-px bg-rule" />
          <span className="absolute left-4 top-3.5 text-[13px] font-semibold text-blue">
            Where you want your agency
          </span>
          <span className="absolute bottom-10 left-3.5 origin-top-left -rotate-90 whitespace-nowrap text-[12.5px] font-medium text-slate">
            <Long>Obsessed with your revenue →</Long>
            <Short>Revenue focus →</Short>
          </span>
          <span className="absolute bottom-3 left-11 right-4 flex justify-between gap-2 text-[12.5px] font-medium text-slate">
            <span>
              <Long>Few brands per person</Long>
              <Short>Few brands</Short>
            </span>
            <span>
              <Long>Many brands per person →</Long>
              <Short>Many brands →</Short>
            </span>
          </span>

          <div
            className="absolute z-[2] flex items-center gap-2 transition-transform duration-[600ms] ease-bounce"
            style={{
              left: '18%',
              bottom: '80%',
              transformOrigin: '20px 50%',
              transform: `translate(-20px,50%) scale(${mxIn ? 1 : 0})`,
            }}
          >
            <b className="grid h-10 w-10 flex-none animate-glow place-items-center rounded-full border-2 border-blue bg-blue text-white">
              <XMark style={{ width: 20, height: 24 }} />
            </b>
            <span className="whitespace-nowrap rounded-[10px] border border-[rgba(28,93,201,.35)] bg-white px-2.5 py-1.5 shadow-[0_10px_24px_-12px_rgba(37,93,200,.6)]">
              <ApexLogo color="#1C5DC9" x="#000" className="h-8 w-[76px]" />
            </span>
          </div>

          {AGENCIES.map((a, i) => (
            <div
              key={a.dot}
              onMouseEnter={() => setHl(i)}
              onMouseLeave={() => setHl(null)}
              className={cx(
                'absolute z-[2] flex items-center gap-2 transition-transform duration-[600ms] ease-bounce',
                a.flip && 'flex-row-reverse'
              )}
              style={{ left: `${a.x}%`, bottom: `${a.y}%`, transform: `translate(-50%,50%) scale(${mxIn ? 1 : 0})` }}
            >
              <b
                className={cx(
                  'grid h-[30px] w-[30px] flex-none place-items-center rounded-full border-2 border-red transition-[transform,background] duration-300',
                  hl === i ? 'scale-125 bg-red text-white' : 'bg-white text-red'
                )}
              >
                <AgencyIcon name={a.icon} size={17} />
              </b>
              <span className="whitespace-nowrap rounded-md border border-line bg-white px-2 py-0.5 text-[13px] font-semibold mob:hidden">
                {a.dot}
              </span>
            </div>
          ))}
        </div>

        <div className="grid gap-3">
          {AGENCIES.map((a, i) => (
            <Reveal
              as="article"
              key={a.title}
              d={i + 1}
              tx="transition-[opacity,border-color,transform,box-shadow] duration-300"
              onMouseEnter={() => setHl(i)}
              onMouseLeave={() => setHl(null)}
              className={cx(
                'grid cursor-default grid-cols-[44px_minmax(0,1fr)] gap-3.5 rounded-[18px] border bg-white px-[22px] py-5 mob:grid-cols-[40px_minmax(0,1fr)] mob:gap-3 mob:p-4',
                hl === i ? 'translate-x-1 border-red shadow-[0_10px_30px_-18px_rgba(229,72,77,.6)]' : 'border-line'
              )}
            >
              <b
                className={cx(
                  'grid h-11 w-11 place-items-center rounded-xl border-2 border-red bg-[#FFF5F5] text-red transition-transform duration-300 mob:h-10 mob:w-10',
                  hl === i ? 'rotate-[4deg] scale-[1.06]' : '-rotate-[4deg]'
                )}
              >
                <AgencyIcon name={a.icon} />
              </b>
              <div>
                <h3 className="text-[19px] mob:text-[17.5px]">{a.title}</h3>
                <span className="mb-2 block font-mono text-xs text-[#7C8397]">{a.fake}</span>
                <p className="text-[16.5px] leading-normal text-slate mob:mt-0.5 mob:text-[15.5px]">
                  {a.text} <Pl>{a.punch}</Pl>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal
        as="p"
        className="mt-14 max-w-[34ch] text-[clamp(20px,2.2vw,28px)] font-medium leading-[1.4] tracking-[-.015em] mob:text-xl"
      >
        None of them are bad people. They just have too many clients and <M>not enough skin in the game.</M>{' '}
        <C>Our fix was simple: fewer clients, more people on each one.</C>
      </Reveal>
    </Band>
  );
}

const Long = ({ children }) => <span className="mob:hidden">{children}</span>;
const Short = ({ children }) => <span className="hidden mob:inline">{children}</span>;
