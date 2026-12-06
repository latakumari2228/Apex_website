import { useEffect, useRef, useState } from 'react';
import { cx, reduceMotion } from '../lib/fx.js';
import Band from './ui/Band.jsx';
import Reveal from './ui/Reveal.jsx';
import ChapterLabel from './ui/ChapterLabel.jsx';
import Button, { Cta } from './ui/Button.jsx';
import { Search } from './ui/Icons.jsx';
import { C, K, Lede, M, X } from './ui/Text.jsx';

const FAQS = [
  {
    q: '"You\'re probably expensive."',
    a: (
      <>
        We're not the cheapest, and we don't try to be. A ₹15K agency costs ₹15K a month plus the sales it loses you. We
        cost more because a whole team works on your brand.{' '}
        <M>Most clients find that's the cheaper option by month three.</M>
      </>
    ),
  },
  {
    q: '"I\'ve been burned by agencies before."',
    a: (
      <>
        So have most of our clients. That's usually how they found us. On the audit call we'll show you exactly what
        we'd change, so you can judge the thinking before you pay for it.
      </>
    ),
  },
  {
    q: '"Will I end up talking to a junior?"',
    a: (
      <>
        You'll have a team of 9 specialists with names, faces and a WhatsApp group. Aditya stays involved in strategy.
        Nobody disappears after onboarding.
      </>
    ),
  },
  {
    q: '"How fast will I see results?"',
    a: (
      <>
        That depends on your numbers, not our mood. Before we start, we build your growth plan from your targets,
        margins and budget: how much goes in, when it goes in, and when it should pay back in ROAS. So your timeline is
        calculated for your brand. <M>We don't give you fake numbers. We build real ones around your business.</M>
        <C>Anyone promising 10x in 30 days without seeing your numbers is selling a course.</C>
      </>
    ),
  },
  {
    q: '"What are the contract terms?"',
    a: (
      <>
        We don't do 1- or 2-month projects. Two months of fees won't make you poor, and they won't make us rich either.
        Growth just takes longer than that. <M>We work on 3-, 6- or 12-month contracts, or on an ongoing basis.</M>
        <C>25 of our 46 brands are still with us, so the renewals seem to sort themselves out.</C>
      </>
    ),
  },
  {
    q: '"Do you work with brands in my category?"',
    a: (
      <>
        We've worked across fashion, tech accessories and plenty in between. If your category isn't one we know well,
        we'll tell you on the call.
      </>
    ),
  },
  {
    q: '"Who makes the creatives?"',
    a: (
      <>
        We do. We have an in-house creative team and our own UGC and influencer studio, Hook House by Apex. Your ads
        team and your content team sit in the same room.
      </>
    ),
  },
  {
    q: '"Can\'t I just run ads in-house?"',
    a: (
      <>
        You can. Some of our clients did, for a while. We'll even help you build that team in Phase 3. Until then,{' '}
        <M>we've spent ₹78 Cr+ learning things your new hire will learn with your money.</M>
      </>
    ),
  },
  {
    q: '"What actually happens on the audit call?"',
    a: (
      <>
        30 minutes. We look at your ads, website and numbers, and tell you the top 3 things to fix.{' '}
        <X>No pitch deck, and no "let me loop in my manager".</X>
      </>
    ),
  },
];

const CHIPS = [
  ['Too expensive', 0],
  ['Burned before', 1],
  ['Junior team?', 2],
  ['How fast?', 3],
  ['Contract terms', 4],
  ['Do it in-house', 7],
];

export default function Questions() {
  const [open, setOpen] = useState(() => FAQS.map(() => false));
  const [query, setQuery] = useState('');
  const [hits, setHits] = useState(null);
  const input = useRef(null);
  const items = useRef([]);

  const search = (value) => {
    setQuery(value);
    const t = value.trim().toLowerCase();
    if (!t) {
      setHits(null);
      return;
    }
    const h = items.current.map((el) => Boolean(el && el.textContent.toLowerCase().includes(t)));
    setHits(h);
    setOpen((o) => o.map((v, i) => v || h[i]));
  };

  const jump = (idx) => {
    search('');
    setOpen(FAQS.map((_, i) => i === idx));
    items.current[idx]?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  };

  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName || '';
      if (e.key === '/' && document.activeElement !== input.current && !/input|textarea/i.test(tag)) {
        e.preventDefault();
        input.current.focus();
        input.current.scrollIntoView({ block: 'center' });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const shown = hits ? hits.filter(Boolean).length : FAQS.length;

  return (
    <Band id="questions">
      <ChapterLabel section="questions" />
      <div className="mt-[52px] grid grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] items-start gap-14 tab:grid-cols-1 tab:gap-9">
        <div>
          <Reveal as="h2">
            Things you're <K>thinking right now.</K>
          </Reveal>
          <Reveal as={Lede}>We've had 7 years to hear them all.</Reveal>
          <Reveal className="relative mt-[30px]">
            <Search className="absolute left-[18px] top-1/2 -translate-y-1/2 text-slate" />
            <input
              ref={input}
              type="search"
              value={query}
              onChange={(e) => search(e.target.value)}
              placeholder="What's stopping you?"
              aria-label="Search founder questions"
              autoComplete="off"
              className="min-h-[60px] w-full rounded-[18px] border border-line bg-white py-[18px] pl-[52px] pr-5 text-lg text-ink shadow-[0_14px_40px_-24px_rgba(11,13,18,.35)] mob:text-base"
            />
            <kbd className="absolute right-3.5 top-1/2 mob:hidden -translate-y-1/2 rounded-md border border-line bg-mist px-[7px] py-0.5 font-mono text-xs text-slate">
              /
            </kbd>
          </Reveal>
          <Reveal className="mt-4 flex flex-wrap gap-2">
            {CHIPS.map(([label, idx]) => (
              <button
                key={label}
                type="button"
                onClick={() => jump(idx)}
                className="min-h-[40px] cursor-pointer rounded-full border border-line bg-white px-3.5 py-[9px] text-sm transition-all duration-200 hover:border-blue hover:text-blue"
              >
                {label}
              </button>
            ))}
          </Reveal>
        </div>

        <div>
          <div className="grid gap-2.5">
            {FAQS.map((f, i) => {
              const isOpen = open[i];
              return (
                <div
                  key={f.q}
                  ref={(el) => (items.current[i] = el)}
                  className={cx(
                    'overflow-hidden rounded-[18px] border bg-white transition-[border-color,box-shadow] duration-300',
                    isOpen ? 'border-blue shadow-[0_18px_40px_-26px_rgba(37,93,200,.6)]' : 'border-line',
                    hits && !hits[i] && 'hidden'
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen((o) => o.map((v, j) => (j === i ? !v : v)))}
                    className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-[22px] py-5 text-left text-lg font-semibold tracking-[-.01em] mob:px-[18px] mob:py-4 mob:text-[16.5px]"
                  >
                    {f.q}
                    <i
                      className={cx(
                        'grid h-7 w-7 flex-none place-items-center rounded-full text-lg not-italic leading-none transition-[transform,background] duration-300',
                        isOpen ? 'rotate-45 bg-blue text-white' : 'bg-mist text-blue'
                      )}
                    >
                      +
                    </i>
                  </button>
                  <div
                    className={cx(
                      'grid transition-[grid-template-rows] duration-[400ms] ease-in-out',
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-[22px] pb-[22px] text-[16.5px] text-slate mob:px-[18px] mob:pb-[18px] mob:text-[15.5px]">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
            {shown === 0 && (
              <p className="rounded-[18px] border border-dashed border-line p-[22px] text-slate">
                No match. Ask us on the call. That's what it's for.
              </p>
            )}
          </div>
          <Cta>
            <Button book where="questions" block>
              Okay, I'm convinced. Book my audit
            </Button>
          </Cta>
        </div>
      </div>
    </Band>
  );
}
